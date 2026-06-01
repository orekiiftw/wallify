import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { routes } from "./api/routes";
import { bot } from "./bot";

const requiredEnvs = [
  "DATABASE_URL",
  "TELEGRAM_BOT_TOKEN",
  "GEMINI_API_KEY",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];

for (const env of requiredEnvs) {
  if (!process.env[env]) {
    console.error(`Error: Environment variable ${env} is required.`);
    process.exit(1);
  }
}

const app = new Elysia()
  .use(cors())
  .use(routes)
  .listen(process.env.PORT || 3000);

console.log(`Backend is running at ${app.server?.hostname}:${app.server?.port}`);

bot.start({
  onStart(botInfo) {
    console.log(`Bot started as @${botInfo.username}`);
  },
});
