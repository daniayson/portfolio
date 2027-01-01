import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Puts the built CSS in the page itself. Microsoft Clarity saves a <style> with
 * each recording, but only the address of a linked file, which it later fills
 * from its own stored copy: after a redesign, replays got the wrong styles.
 */
const inlineCss = () => ({
  name: 'inline-css',
  apply: 'build',
  enforce: 'post',
  transformIndexHtml: {
    order: 'post',
    handler: (html, { bundle }) =>
      html.replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g, (link, file) => {
        const css = bundle?.[file]?.source
        if (!css) throw new Error(`inline-css: ${file} is not in the build`)
        return `<style>${String(css).replace(/<\/style/gi, '<\\/style')}</style>`
      }),
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), inlineCss()],
  build: {
    rolldownOptions: {
      output: {
        // The CSS file is still published, always under the same name: Clarity
        // recordings made before the CSS was in the page (see above) link to it.
        // Everything else keeps its hash.
        assetFileNames: ({ names }) =>
          names.some((name) => name.endsWith('.css'))
            ? 'assets/[name][extname]'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
})
