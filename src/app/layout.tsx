import type { Metadata } from "next";
import "./globals.css";

// Метаданные для SEO и красивых превью ссылок (Open Graph)
export const metadata: Metadata = {
  title: "Anton | Full-Stack Engineer",
  description: "High-performance web applications, e-commerce solutions, and intelligent automation bots. Next.js, Kotlin, Python.",
  openGraph: {
    title: "Anton | Full-Stack Engineering",
    description: "Bridging the gap between beautiful UI and complex backend logic. Available for freelance.",
    url: "https://your-portfolio-domain.com", // Сюда потом впишем твой реальный домен
    siteName: "Anton's Portfolio",
    images: [
      {
        url: "/og-image.jpg", // Эту картинку мы добавим позже в папку public
        width: 1200,
        height: 630,
        alt: "Anton | Full-Stack Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anton | Full-Stack Engineer",
    description: "High-performance web applications and intelligent automation bots.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning нужен для корректной работы расширений браузера с Next.js
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-[#0a0a0a] text-white">
        {children}
      </body>
    </html>
  );
}