// manifest.ts — Tells the browser this is a PWA (Progressive Web App).
// This is what allows "Add to Home Screen" on phones and makes
// the app look and feel like a native app (no browser address bar).

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Habitron",
    short_name: "Habitron",
    description: "A gamified habit tracker",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
