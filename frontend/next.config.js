/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BACKEND_URL: process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001',
  },
  // Allow Next.js to run on port 3000
  // The supervisor will handle the actual binding
}

module.exports = nextConfig
