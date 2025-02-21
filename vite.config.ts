import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import qiankun from 'vite-plugin-qiankun';
import * as cheerio from 'cheerio';

const removeReactRefreshScript = () => {
  return {
    name: 'remove-react-refresh',
    transformIndexHtml(html: any) {
      const $ = cheerio.load(html);
      $('script[src="/@react-refresh"]').remove();
      return $.html();
    },
  };
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isQiankun = env.QIANKUN === 'true';

  return {
    base: isQiankun ? './' : 'http://38.242.208.242:5178/',
    plugins: [
      react({
        jsxRuntime: mode === 'development' ? 'automatic' : 'classic',
      }),
      qiankun('app5', {
        useDevMode: true,
      }),
      removeReactRefreshScript(),
    ],
    define: {
      'import.meta.env': env,
    },
    server: {
      port: 5178,
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
      hmr: false,
      fs: {
        strict: true,
      },
    },
    build: {
      target: 'esnext',
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          format: 'umd',
          name: 'app5',
          entryFileNames: 'index.js',
          chunkFileNames: 'chunk-[name].js',
          assetFileNames: (assetInfo) =>
            assetInfo.name.endsWith('.css') ? 'index.css' : '[name].[ext]',
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
  };
});

function __dirname(__dirname: any,arg1: string) {
throw new Error('Function not implemented.');
}
