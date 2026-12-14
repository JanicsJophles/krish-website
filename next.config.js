// Pages removed in the simplified portfolio redirect home so old links keep working.
const retired = ['/experiences', '/projects', '/contact', '/wordle', '/youtube-mp3'];

const nextConfig = {
  output: 'standalone',
  outputFileTracingRoot: __dirname,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.krishanator.com' }],
        destination: 'https://krishanator.com/:path*',
        permanent: true,
      },
      ...retired.map(source => ({ source, destination: '/', permanent: false })),
    ];
  },
};

module.exports = nextConfig;
