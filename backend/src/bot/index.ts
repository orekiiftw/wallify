import { Bot, Context } from "grammy";
import { db } from "../db";
import { wallpapers } from "../db/schema";
import { analyzeImage } from "./ai";
import { uploadBuffer, buildUrl } from "./cloudinary";

export const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN!);

async function processImage(fileId: string, ctx: Context, isPhoto: boolean) {
  const file = await ctx.api.getFile(fileId);

  if (file.file_size && file.file_size > 20 * 1024 * 1024) {
    await ctx.reply("Error: File exceeds the 20MB Telegram bot limit.");
    return;
  }

  const fileUrl = `https://api.telegram.org/file/bot${process.env.TELEGRAM_BOT_TOKEN}/${file.file_path}`;
  const imageResponse = await fetch(fileUrl);
  if (!imageResponse.ok) throw new Error(`Telegram download failed: ${imageResponse.statusText}`);
  const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());

  await ctx.reply("Uploading to Cloudinary...");
  const { publicId, secureUrl } = await uploadBuffer(imageBuffer, "wallpapers");

  await ctx.reply("Analyzing with AI...");
  const aiPreviewUrl = buildUrl(publicId, "w_512,c_scale,q_auto,f_jpg");
  const aiResponse = await fetch(aiPreviewUrl);
  if (!aiResponse.ok) throw new Error(`Cloudinary preview fetch failed: ${aiResponse.statusText}`);
  const aiBuffer = Buffer.from(await aiResponse.arrayBuffer());
  const aiResult = await analyzeImage(aiBuffer, "image/jpeg");

  const previewUrl = buildUrl(publicId, "w_400,c_scale,q_auto,f_auto");

  await db.insert(wallpapers).values({
    cloudinaryId: publicId,
    imageUrl: secureUrl,
    previewUrl,
    deviceType: aiResult.device_suitability,
    genres: aiResult.genres,
  });

  let msg = `Successfully uploaded!\nDevice: ${aiResult.device_suitability}\nGenres: ${aiResult.genres.join(", ")}`;
  if (isPhoto) msg += "\n\nTip: Send as a File/Document to preserve original quality!";
  await ctx.reply(msg);
}

bot.on("message:photo", async (ctx) => {
  try {
    const photo = ctx.message.photo[ctx.message.photo.length - 1];
    if (!photo) return;
    await ctx.reply("Downloading image...");
    await processImage(photo.file_id, ctx, true);
  } catch (error: any) {
    console.error(error);
    await ctx.reply(`Failed to process the image: ${error.message || error}`);
  }
});

bot.on("message:document", async (ctx) => {
  try {
    const doc = ctx.message.document;
    const mime = doc.mime_type || "";
    const name = doc.file_name || "";
    const isImage = mime.startsWith("image/") || /\.(jpg|jpeg|png|webp|heic|avif)$/i.test(name);

    if (!isImage) {
      await ctx.reply("Please send a valid image file as a document (PNG, JPG, WEBP, HEIC).");
      return;
    }

    await ctx.reply("Downloading image...");
    await processImage(doc.file_id, ctx, false);
  } catch (error: any) {
    console.error(error);
    await ctx.reply(`Failed to process the image: ${error.message || error}`);
  }
});
