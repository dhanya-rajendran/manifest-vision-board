import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Enable static export so the app can be packaged
   * as a Chrome extension popup/options page.
   */
  output: "export",
};

export default nextConfig;
