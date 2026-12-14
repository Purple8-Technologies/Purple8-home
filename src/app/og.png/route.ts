import { join } from "node:path";
import sharp from "sharp";
import { OG_IMAGE } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const { width, height, type } = OG_IMAGE;
  const logo = await sharp(join(process.cwd(), "public", "purple8-logo.svg"))
    .resize(640)
    .png()
    .toBuffer();

  const png = await sharp({
    create: { width, height, channels: 3, background: "#0a0a0f" },
  })
    .composite([{ input: logo, gravity: "centre" }])
    .png()
    .toBuffer();

  return new Response(new Uint8Array(png), { headers: { "Content-Type": type } });
}
