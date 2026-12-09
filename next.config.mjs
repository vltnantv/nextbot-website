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
    // Old demo with outdated prices and dashboard references (not in BRAND.md).
    const outdated = ["/demo-live"];
    // Old addresses that now have a Bulgarian page (permanent: these are the final addresses).
    const moved = [
      ["/about", "/bg"],
      ["/book-demo", "/bg#kontakt"],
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
      // Old marketing pages (app/(marketing), deleted) now live as sections of the new BG site (308).
      // Only /poveritelnost, /usloviya and /biskvitki stay as their own pages (now in app/(v2), EN and BG).
      ...[
        ["/ceni", "/bg#ceni"],
        ...["/core", "/neo", "/echo", "/aria", "/izrabotka-na-sait"].map((s) => [s, "/bg#produkti"]),
        ...["/studio", "/razrabotka", "/razgovor", "/demo"].map((s) => [s, "/bg#kontakt"]),
        ["/za", "/bg"],
        ["/za/:path*", "/bg"],
        ["/za-nas", "/bg"],
        ...["/documentation", "/api-docs", "/learn-more"].flatMap((s) => [
          [s, "/bg"],
          [`${s}/:path*`, "/bg"],
        ]),
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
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
