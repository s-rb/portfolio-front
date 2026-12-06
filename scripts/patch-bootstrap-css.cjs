// Bootstrap 5.1 ships the deprecated `color-adjust` property, and autoprefixer
// warns about it on every build, which fails CI builds because CRA treats
// warnings as errors. The replacement is rendering-equivalent, so patch the
// vendored CSS after install instead of forking bootstrap.
const fs = require("fs");
const path = require("path");

const files = [
    "bootstrap/dist/css/bootstrap.css",
    "bootstrap/dist/css/bootstrap.min.css",
];

for (const file of files) {
    const fullPath = path.resolve(__dirname, "../node_modules", file);
    if (!fs.existsSync(fullPath)) continue;

    const source = fs.readFileSync(fullPath, "utf8");
    const patched = source.replace(
        /-webkit-print-color-adjust:\s*exact;\s*color-adjust:\s*exact;?/g,
        "-webkit-print-color-adjust:exact;print-color-adjust:exact;"
    );

    if (patched !== source) {
        fs.writeFileSync(fullPath, patched);
        console.log(`Patched ${file}`);
    }
}
