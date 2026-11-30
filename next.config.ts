import type { NextConfig } from "next";

/**
 * Content-Security-Policy.
 *
 * The site loads: an inline theme-init script, Umami analytics
 * (cloud.umami.is), Google AdSense (googlesyndication / doubleclick), the
 * CleverHumanizer admin widget (widgets.cleverhumanizer.ai), and
 * images from Cloudinary, Spotify, GitHub/Google avatars. Fonts are
 * self-hosted by next/font at build time.
 *
 * 'unsafe-inline' is required for the inline theme script + Tailwind/editor
 * inline styles and for AdSense. XSS via injected inline scripts is separately
 * mitigated by server-side HTML sanitization of blog content (lib/sanitizeBlog).
 * The directives below still block clickjacking (frame-ancestors), base-tag
 * hijacking (base-uri), plugin/object injection (object-src) and exfiltration
 * to arbitrary origins (connect-src / img-src allowlists).
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cloud.umami.is https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://widgets.cleverhumanizer.ai",
  "style-src 'self' 'unsafe-inline'",
  // Images: 'self' + data/blob for app assets, plus any HTTPS host so Notion
  // book covers from arbitrary CDNs (Amazon, Goodreads, Google Books, publisher
  // sites) load without per-host allowlisting. Only img-src is broadened; every
  // other directive (script/connect/frame) stays strictly allowlisted.
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://cloud.umami.is https://api-gateway.umami.dev https://*.googlesyndication.com https://*.doubleclick.net https://*.cleverhumanizer.ai",
  "frame-src https://*.googlesyndication.com https://*.doubleclick.net https://*.cleverhumanizer.ai",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'sushanka.com.np',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'i.scdn.co', // Spotify album art
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com', // GitHub avatars (auth)
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // Google avatars (auth)
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com', // Facebook-style emoji images
      },
      {
        protocol: 'https',
        hostname: 'www.notion.so', // Notion-hosted page/book covers
      },
      {
        protocol: 'https',
        hostname: 's3.us-west-2.amazonaws.com', // Notion external file covers
      },
      {
        protocol: 'https',
        hostname: 'prod-files-secure.s3.us-west-2.amazonaws.com', // Notion signed file covers
      },
      {
        // Book covers in Notion can point to arbitrary image hosts (Amazon,
        // Goodreads, Google Books, publisher CDNs, etc.). Allow any HTTPS host
        // so new covers never 500. Scope is read-only next/image optimization;
        // CSP img-src (https:) still gates what the browser is allowed to load.
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
