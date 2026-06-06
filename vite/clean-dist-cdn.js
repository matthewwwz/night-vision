import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dirPath = path.resolve(__dirname, '../dist/cdn');
const filesToKeep = ['night-vision.min.js', 'night-vision.css'];

export default function cleanDist() {
  if (!fs.existsSync(dirPath)) {
    console.warn(`CDN dist dir not found: ${dirPath}, skipping cleanup`);
    return;
  }
  fs.readdirSync(dirPath).forEach(file => {
    if (!filesToKeep.includes(file)) {
      fs.unlinkSync(path.join(dirPath, file));
    }
  });
}
