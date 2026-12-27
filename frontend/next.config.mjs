const apiPort = process.env.API_PORT || 4309

const nextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `http://127.0.0.1:${apiPort}/api/:path*`
      }
    ]
  }
}

export default nextConfig
