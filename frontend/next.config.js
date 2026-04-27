/** @type {import('next').NextConfig} */
const nextConfig = {
  // standalone output makes docker image smaller
  output: 'standalone',
};

module.exports = nextConfig;
