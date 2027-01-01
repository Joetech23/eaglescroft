/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Browser router cache. dynamic: pages you visited stay instant for 30s. static: the main
  // menu pages (Home, Messages, Tasks, Meetings) are fully prefetched in the background and
  // reused for up to 60s, so a tap opens them immediately. Saving anything (server actions)
  // clears the cache, and chat, notifications and tasks also update live over realtime.
  experimental: { staleTimes: { dynamic: 30, static: 60 } },
  async redirects() {
    return [
      // The December Retreat is over. Its old address, and two easy names for the answers.
      { source: '/dclmpresents/retreat', destination: '/dclmpresents', permanent: true },
      { source: '/dclmpresents/:name(help|faq)', destination: '/dclmpresents/questions', permanent: false },
    ]
  },
  async headers() {
    // DCLM Present pages only. They need no camera, microphone or place, and nobody else may show them in a frame.
    return [{
      source: '/dclmpresents/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
      ],
    }]
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'image.thum.io', pathname: '/**' },
      { protocol: 'https', hostname: 'api.microlink.io', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
  },
}

module.exports = nextConfig
