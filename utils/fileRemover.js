import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const fileRemover = (filename) => {
  if (!filename) return;
  const safeName = path.basename(filename);
  const filePath = path.join(__dirname, "../uploads/profile", safeName);

  fs.unlink(filePath, (err) => {
    if (err && err.code !== "ENOENT") {
      console.error(`Error removing profile file ${safeName}:`, err.message);
    }
  });
};