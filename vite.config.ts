import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "three": path.resolve(__dirname, "node_modules/three"),
    },
  },
  optimizeDeps: {
    include: [
      '@emotion/is-prop-valid',
      'framer-motion',
      // react-router v7 内部依赖 CJS 包 cookie（import { parse } from 'cookie'）。
      // 必须预构建，否则 dev 模式浏览器直接加载裸 ESM 会报
      // "does not provide an export named 'parse'" 导致白屏。
      'react-router',
      'react-router/dom',
    ],
    // 不排除 react-router：exclude 会绕过 esbuild 转译，使 CJS 依赖无法被浏览器解析
    exclude: [],
  },
});
