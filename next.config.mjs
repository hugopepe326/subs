/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        serverComponentsExternalPackages: ['fluent-ffmpeg', '@ffmpeg-installer/ffmpeg'],
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: false,
    },
    // Optimizaciones para Vercel
    images: {
        domains: ['localhost'],
    },
    // Deshabilitar optimizaciones que puedan causar problemas con FFmpeg
    swcMinify: true,
};

export default nextConfig;
