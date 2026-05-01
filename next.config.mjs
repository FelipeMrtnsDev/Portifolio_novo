/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  // === IMAGENS ===
  // Habilita o pipeline de otimização do next/image: serve AVIF/WebP,
  // gera srcsets responsivos automaticamente e cacheia agressivamente.
  // O retrato do Felipe (~260KB), o robô (~2.5MB) e o felipe-side
  // (~2.3MB) caem para frações do tamanho original em produção.
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 ano
  },

  // === BUNDLE ===
  // Tree-shake agressivo nos pacotes que mais pesam: lucide-react
  // exporta centenas de ícones e motion tem várias entries — o
  // Next só inclui no bundle as funções/ícones efetivamente usados.
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion', 'motion/react'],
  },

  // Compressão gzip/brotli no edge
  compress: true,

  // Sem source maps em produção (menor payload, mais segurança)
  productionBrowserSourceMaps: false,

  // Remove cabeçalho "X-Powered-By: Next.js" — economia mínima de bytes
  // por request e leve ganho de segurança.
  poweredByHeader: false,

  // Cache headers para assets estáticos servidos do /public
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff|woff2)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}

export default nextConfig
