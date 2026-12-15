import { defineConfig } from "vite";
import { resolve } from "path";

// Multi-page: 2 halaman daftar+pencarian dan 2 halaman detail
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        film: resolve(__dirname, "index.html"),
        filmDetail: resolve(__dirname, "detail-film.html"),
        klub: resolve(__dirname, "klub.html"),
        klubDetail: resolve(__dirname, "detail-klub.html"),
      },
    },
  },
});
