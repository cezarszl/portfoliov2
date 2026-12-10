/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        // Avoid Next.js 16 RSC prefetch 404s for locale rewrites.
        // https://github.com/vercel/next.js/issues/100431
        optimisticRouting: false,
    },
    async headers() {
        return [
            {
                // Dotyczy wszystkich stron w aplikacji
                source: "/(.*)",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=0, must-revalidate",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
