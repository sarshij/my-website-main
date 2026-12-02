import { defineConfig } from 'vite';

// Convert the main stylesheet link in index.html to non-render-blocking preload
// (above-the-fold critical CSS is inlined in <head> of index.html).
function nonBlockingCssPlugin() {
  return {
    name: 'non-blocking-css',
    transformIndexHtml(html, ctx) {
      if (!ctx || !ctx.path || !ctx.path.endsWith('index.html')) return html;
      return html.replace(
        /<link rel="stylesheet"([^>]*href="[^"]*\.css"[^>]*)>/g,
        (match, attrs) =>
          `<link rel="preload" as="style"${attrs} onload="this.onload=null;this.rel='stylesheet'">\n    <noscript>${match}</noscript>`
      );
    },
  };
}

export default defineConfig({
  plugins: [nonBlockingCssPlugin()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    assetsInlineLimit: 2048,
    // Target modern browsers only — saves ~11 KiB of legacy polyfills.
    // Safe: this site already uses CSS features (backdrop-filter, etc.)
    // that only work in modern browsers anyway.
    target: 'esnext',
    rollupOptions: {
      input: {
        main: './index.html',
        '404': './404.html',
      },
      output: {
        manualChunks(id) {
          // Split heavy libraries into separate async chunks
          // so the main JS bundle stays lean for fast FCP/LCP
          if (id.includes('node_modules/three/')) return 'three';
          if (id.includes('node_modules/gsap/')) return 'gsap';
          // lenis removed
          if (id.includes('node_modules/@upstash/') || id.includes('node_modules/axios/')) return 'api-vendor';
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
});

