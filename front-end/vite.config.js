// import { defineConfig } from 'vite';
// import reactRefresh from '@vitejs/plugin-react';
// import svgrPlugin from 'vite-plugin-svgr';

// export default defineConfig({
//   build: {
//     outDir: "build",
//   },
//   server: {
//     port: 5173,
//   },
//   plugins: [
//     reactRefresh(),
//     svgrPlugin({
//       svgrOptions: {
//         icon: true,
//       },
//     }),
//   ],
// });

import { defineConfig } from 'vite';
import reactRefresh from '@vitejs/plugin-react';
import svgrPlugin from 'vite-plugin-svgr';

export default defineConfig({
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 1000,
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
  server: {
    port: 5173,
  },
  plugins: [
    reactRefresh(),
    svgrPlugin({
      svgrOptions: {
        icon: true,
      },
    }),
  ],
});




