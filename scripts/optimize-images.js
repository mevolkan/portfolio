const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const imagesDir = path.join(root, "public/images");
const data = JSON.parse(
  fs.readFileSync(path.join(root, "data/portfolio.json"), "utf8")
);

const keys = new Set();
for (const item of [...(data.works || []), ...(data.projects || [])]) {
  for (const src of [item.imageSrc, ...(item.gallery || [])]) {
    if (src && !/^(https?:)?\/\//.test(src)) keys.add(src);
  }
}

let totalBefore = 0;
let totalAfter = 0;

for (const key of keys) {
  const pngPath = path.join(imagesDir, `${key}.png`);
  if (!fs.existsSync(pngPath)) {
    console.log(`skip (missing): ${key}`);
    continue;
  }

  const tmpPng = path.join(imagesDir, `.${key}.tmp.png`);
  const webpPath = path.join(imagesDir, `${key}.webp`);

  const before = fs.statSync(pngPath).size;
  totalBefore += before;

  execSync(`sips -Z 1600 "${pngPath}" --out "${tmpPng}"`, { stdio: "ignore" });
  execSync(`/opt/homebrew/bin/cwebp -q 80 "${tmpPng}" -o "${webpPath}"`, {
    stdio: "ignore",
  });

  fs.renameSync(tmpPng, pngPath);

  const pngAfter = fs.statSync(pngPath).size;
  const webpSize = fs.statSync(webpPath).size;
  totalAfter += webpSize;

  console.log(
    `${key}: png ${(before / 1024).toFixed(0)}KB -> ${(
      pngAfter / 1024
    ).toFixed(0)}KB, webp ${(webpSize / 1024).toFixed(0)}KB`
  );
}

console.log(
  `\nTotal served (webp): ${(totalAfter / 1024 / 1024).toFixed(1)}MB (was ${(
    totalBefore / 1024 / 1024
  ).toFixed(1)}MB in png)`
);
