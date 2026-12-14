const nextConfig = {
  output: 'standalone',
  async redirects() {
    return [{
      source: '/:path*',
      has: [{ type: 'host', value: 'www.krishanator.com' }],
      destination: 'https://krishanator.com/:path*',
      permanent: true,
    }]
  },
  images: {
    domains: [
      'lastfm.freetls.fastly.net'
    ],
  },
}

module.exports = nextConfig
