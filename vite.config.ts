import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

const pkgRoot = path.resolve(__dirname, 'src/packages/fastinorganicchemistry');

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    worker: {
      format: 'es' as const,
    },
    resolve: {
      alias: [
        { find: 'fastinorganicchemistry/ir', replacement: path.resolve(pkgRoot, 'ir/index.ts') },
        { find: 'fastinorganicchemistry/svg', replacement: path.resolve(pkgRoot, 'drivers/svg/index.ts') },
        { find: 'fastinorganicchemistry/canvas', replacement: path.resolve(pkgRoot, 'drivers/canvas/index.ts') },
        { find: 'fastinorganicchemistry/themes', replacement: path.resolve(pkgRoot, 'themes/index.ts') },
        { find: 'fastinorganicchemistry/errors', replacement: path.resolve(pkgRoot, 'errors/index.ts') },
        { find: 'fastinorganicchemistry/serialization', replacement: path.resolve(pkgRoot, 'serialization/index.ts') },
        { find: 'fastinorganicchemistry/types', replacement: path.resolve(pkgRoot, 'types/index.ts') },
        { find: /^fastinorganicchemistry$/, replacement: path.resolve(pkgRoot, 'index.ts') },
        { find: '@', replacement: path.resolve(__dirname, '.') },
      ],
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
