import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "public", "chinmai-resume.html");
const pdfPath = path.join(root, "public", "chinmai-resume.pdf");

if (!fs.existsSync(htmlPath)) {
  console.error("Missing", htmlPath);
  process.exit(1);
}

const fileUrl = `file://${htmlPath}`;

function tryChrome() {
  const chromePaths = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "google-chrome",
    "chromium",
  ];
  for (const bin of chromePaths) {
    const result = spawnSync(
      bin,
      [
        "--headless",
        "--disable-gpu",
        "--no-pdf-header-footer",
        `--print-to-pdf=${pdfPath}`,
        fileUrl,
      ],
      { encoding: "utf8" },
    );
    if (result.status === 0 && fs.existsSync(pdfPath)) {
      return true;
    }
  }
  return false;
}

if (tryChrome()) {
  console.log("Wrote", pdfPath);
  process.exit(0);
}

console.error(
  "Could not generate PDF (Chrome/Chromium headless not found). Open public/chinmai-resume.html and Print → Save as PDF.",
);
process.exit(1);