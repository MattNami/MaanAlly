import { removeBackground } from "@imgly/background-removal-node";
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const inputPath = resolve(
  root,
  "WhatsApp Image 2026-06-26 at 14.29.31.jpeg"
);
const outputPath = resolve(root, "public/images/maan-portrait.png");

console.log("Removing background...");
const input = readFileSync(inputPath);
const blob = new Blob([input], { type: "image/jpeg" });
const result = await removeBackground(blob);
const buffer = Buffer.from(await result.arrayBuffer());
writeFileSync(outputPath, buffer);
console.log(`Saved: ${outputPath}`);
