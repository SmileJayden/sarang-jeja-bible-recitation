const withPWA = require("next-pwa")({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

// '오늘의 묵상'은 별도 사이트로 옮겼다.
const MEDITATION_SITE = "https://oneul-muksang.vercel.app";

module.exports = withPWA({
  async redirects() {
    return [
      { source: "/daily-meditation", destination: `${MEDITATION_SITE}/`, permanent: true },
      { source: "/daily-meditation/:md", destination: `${MEDITATION_SITE}/:md`, permanent: true },
    ];
  },
});
