import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const divineMp3Path = path.resolve(__dirname, 'public/audio/divine-tune.mp3');
const hasDivineMp3 = fs.existsSync(divineMp3Path);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __HAS_DIVINE_MP3__: JSON.stringify(hasDivineMp3),
  },
});
