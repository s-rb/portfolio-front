// Project screenshots are downloaded from GitHub at full resolution, up to
// ~3000px wide, while cards render them at a few hundred pixels. Resize on
// disk and keep the original whenever the result would be bigger.
// Usage: node scripts/optimize-images.js [maxWidth]
const fs = require("fs");
const os = require("os");
const path = require("path");
const {execFileSync} = require("child_process");

const MAX_WIDTH = Number(process.argv[2]) || 1200;
const IMAGES_DIR = path.resolve(__dirname, "../public/assets/images/projects");
const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-images-"));

if (process.platform !== "darwin") {
    console.error("This helper relies on macOS `sips`. Run it on macOS.");
    process.exit(1);
}

const widthOf = (file) => {
    const output = execFileSync("sips", ["-g", "pixelWidth", file]).toString();
    const match = output.match(/pixelWidth:\s*(\d+)/);
    return match ? Number(match[1]) : 0;
};

let saved = 0;

for (const name of fs.readdirSync(IMAGES_DIR)) {
    if (!/\.png$/i.test(name)) continue;

    const file = path.join(IMAGES_DIR, name);
    const originalSize = fs.statSync(file).size;

    if (widthOf(file) <= MAX_WIDTH) {
        console.log(`${name}: already narrow enough, skipped`);
        continue;
    }

    const resized = path.join(TMP_DIR, name);
    fs.copyFileSync(file, resized);
    execFileSync("sips", ["-Z", String(MAX_WIDTH), resized], {stdio: "ignore"});

    const resizedSize = fs.statSync(resized).size;
    if (resizedSize < originalSize) {
        fs.copyFileSync(resized, file);
        saved += originalSize - resizedSize;
        console.log(`${name}: ${originalSize} -> ${resizedSize}`);
    } else {
        console.log(`${name}: resize did not help, kept original`);
    }
}

fs.rmSync(TMP_DIR, {recursive: true, force: true});
console.log(`Saved ${(saved / 1024 / 1024).toFixed(2)} MB`);
