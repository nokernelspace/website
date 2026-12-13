import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'
import { createRequire } from "module";
// const require = createRequire(import.meta.url);
// const products = require('./products.json');
import products from './products.json' with { type: 'json' };


export default defineConfig({
        plugins: [
            react(),
            tailwindcss(),
        ],
        build: {
            minify: false,
            //cssMinify: false,
            devSourcemap: true,
            sourcemap: true,
        },
        css: {
            devSourcemap: true,
            postcss: {
                plugins: [{ postcssPlugin: 'noop' }],
            },
        }
    }
);