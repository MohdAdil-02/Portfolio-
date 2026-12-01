import "./globals.css";

export const metadata = {
  title: "Mohd Adil Ansari | Full-Stack Developer & AI Engineer",
  description:
    "Explore Mohd Adil Ansari’s work on AI-powered web applications, live visual editors, and search systems.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
