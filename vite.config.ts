import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { imagetools } from "vite-imagetools";
import sitemap from "vite-plugin-sitemap";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    imagetools({
      include: ["**/*.{jpeg,jpg,png,webp,avif}"],
    }),
    sitemap({
      hostname: "https://okurumi.com",
      dynamicRoutes: [
        "/",
        "/login",
        "/home",
        "/tasks",
        "/finances",
        "/calendar",
        "/transactions",
        "/goals",
        "/profile",
      ],
      robots: [
        {
          userAgent: "*",
          allow: "/",
        },
      ],
    }),

    // ✅ PWA
    VitePWA({
      registerType: "prompt",
      includeAssets: ["favicon.ico", "apple-touch-icon.png"],
      manifest: {
        name: "Kurumi",
        short_name: "Kurumi",
        description: "Kurumi",
        theme_color: "#111827",
        background_color: "#111827",
        display: "standalone",
        start_url: "/",
        scope: "/",
        icons: [
          {
            src: "/pwa-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/pwa-512-any.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/pwa-512-maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],

      },

      // Workbox (offline/cache)
      workbox: {
        navigateFallback: "/index.html",
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp,avif}"],
        runtimeCaching: [
          // páginas (navegação)
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: { cacheName: "pages" },
          },

          // assets
          {
            urlPattern: ({ request }) =>
              ["style", "script", "worker"].includes(request.destination),
            handler: "StaleWhileRevalidate",
            options: { cacheName: "assets" },
          },

          // imagens
          {
            urlPattern: ({ request }) => request.destination === "image",
            handler: "CacheFirst",
            options: {
              cacheName: "images",
              expiration: {
                maxEntries: 200,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },

          // API (ajuste o domínio/base da sua API)
          // IMPORTANTE: se API exige auth, cuidado com cache de respostas sensíveis.
          {
            urlPattern: ({ url }) =>
              url.origin.includes("api.okurumi.com") || url.pathname.startsWith("/api"),
            handler: "NetworkFirst",
            options: {
              cacheName: "api",
              networkTimeoutSeconds: 8,
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 5 },
            },
          },
        ],
      },

      // evita o SW em dev (pode ativar depois se quiser)
      devOptions: {
        enabled: false,
      },
    }),
  ],

  resolve: {
    alias: {
      "@src": path.resolve(__dirname, "./src"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@routes": path.resolve(__dirname, "./src/routes"),
      "@store": path.resolve(__dirname, "./@libs/redux"),
      "@axios": path.resolve(__dirname, "./@libs/axios"),
      "@business": path.resolve(__dirname, "./@business"),
      "@libs": path.resolve(__dirname, "./@libs"),
      "@services": path.resolve(__dirname, "./@business/service"),
      "@dtos": path.resolve(__dirname, "./@business/dto"),
      "@enums": path.resolve(__dirname, "./@business/enum"),
      "@interfaces": path.resolve(__dirname, "./@business/interface"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@extensions": path.resolve(__dirname, "./src/extensions"),
    },
  },
});
