import { createHash } from "crypto";

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME!;
const API_KEY = process.env.CLOUDINARY_API_KEY!;
const API_SECRET = process.env.CLOUDINARY_API_SECRET!;

function sign(params: Record<string, string | number>): string {
  const sorted = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(sorted + API_SECRET).digest("hex");
}

export function buildUrl(publicId: string, transforms: string): string {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${publicId}`;
}

export async function uploadBuffer(buffer: Buffer, folder: string): Promise<{ publicId: string; secureUrl: string }> {
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder, timestamp };
  const signature = sign(params);

  const form = new FormData();
  form.append("file", `data:image/jpeg;base64,${buffer.toString("base64")}`);
  form.append("api_key", API_KEY);
  form.append("timestamp", String(timestamp));
  form.append("folder", folder);
  form.append("signature", signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: form,
  });

  const json = await res.json() as any;

  if (!res.ok) {
    throw new Error(`Cloudinary upload failed: ${json?.error?.message || res.statusText}`);
  }

  return {
    publicId: json.public_id,
    secureUrl: json.secure_url,
  };
}
