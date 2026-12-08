import type { Metadata, Viewport } from "next";
import { Sora, Caveat, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sora",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-caveat",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#f9f8f3",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://breakthroughdesign.com"),
  title: "Breakthrough Design Group — Building Digital Growth Platforms",
  description:
    "Breakthrough is a web and digital agency based in Syracuse, NY. For over 20 years, we've helped hundreds of organizations grow with smarter websites, custom ecommerce, and lead generation systems.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Breakthrough Design Group",
    title: "Breakthrough Design Group — Building Digital Growth Platforms",
    description:
      "Web design, custom ecommerce, and digital growth platforms engineered in Syracuse, NY since 2003.",
    images: [
      {
        url: "/breakthrough/images/about-studio.webp",
        width: 1200,
        height: 630,
        alt: "Breakthrough Design Group — Digital Growth Platforms",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Breakthrough Design Group — Building Digital Growth Platforms",
    description:
      "Web design, custom ecommerce, and digital growth platforms engineered in Syracuse, NY since 2003.",
    images: ["/breakthrough/images/about-studio.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/breakthrough/seo/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${caveat.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#f9f8f3] text-[#151314] antialiased selection:bg-[#ff8b77] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
