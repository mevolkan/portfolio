import path from "path";
import sharp from "sharp";

export async function getImageDims(src) {
  if (!src || /^(https?:)?\/\//.test(src)) {
    return { width: 1600, height: 900 };
  }
  const file = path.join(process.cwd(), "public", "images", `${src}.webp`);
  try {
    const meta = await sharp(file).metadata();
    return { width: meta.width || 1600, height: meta.height || 900 };
  } catch {
    return { width: 1600, height: 900 };
  }
}