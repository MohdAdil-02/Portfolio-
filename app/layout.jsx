import "./globals.css";

export const metadata = {
  title: "Portfolio — Cinematic Hero",
  description:
    "A cinematic, immersive developer portfolio hero built with Next.js, Three.js and GSAP.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Display face for the huge stacked name — condensed, heavy, poster-like */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
