/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  async redirects() {
    // No login or accounts at this stage (BRAND.md): the dashboard and auth pages stay in the code
    // but are hidden. Temporary (307) so they can come back by deleting these lines.
    const hidden = [
      "/login",
      "/register",
      "/overview",
      "/conversations",
      "/leads",
      "/knowledge",
      "/automations",
      "/booking",
      "/analytics",
      "/channels",
      "/settings",
    ];
    // Old pages with outdated prices and dashboard references (not in BRAND.md). Temporary until
    // step 5 adds the final redirects of all old addresses.
    const outdated = ["/documentation", "/api-docs", "/learn-more", "/demo-live"];
    // Old addresses that now have a Bulgarian page (permanent: these are the final addresses).
    const moved = [
      ["/about", "/za-nas"],
      ["/book-demo", "/razgovor"],
      ["/privacy", "/poveritelnost"],
      ["/gdpr", "/poveritelnost"],
      ["/legal", "/poveritelnost"],
      ["/terms", "/usloviya"],
      ["/cookies", "/biskvitki"],
    ];
    return [
      ...[...hidden, ...outdated].flatMap((source) => [
        { source, destination: "/", permanent: false },
        { source: `${source}/:path*`, destination: "/", permanent: false },
      ]),
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
      // project pages renamed to the brand names (EN and BG)
      ...[
        ["sistema-za-prodazhbi-avtokashta", "7-cars"],
        ["premium-rali-klub", "premium-rally"],
      ].flatMap(([from, to]) => [
        { source: `/proekti/${from}`, destination: `/proekti/${to}`, permanent: true },
        { source: `/bg/proekti/${from}`, destination: `/bg/proekti/${to}`, permanent: true },
      ]),
    ];
  },
};

export default nextConfig;
