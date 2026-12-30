import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import "./portfolio.css";
import Header from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PortfolioTelemetry } from "@/components/PortfolioTelemetry";
import copyData from "@/data/copy.json";

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};
export const metadata: Metadata = {
  metadataBase: new URL("https://naxe.dev"),
  title: copyData.site.title,
  description: copyData.site.description,
  openGraph: {
    title: copyData.site.ogTitle,
    description: copyData.site.ogDescription,
    url: "https://naxe.dev/",
    siteName: copyData.site.brand,
    locale: "en_US",
    type: "website",
    images: [{ url: "/cards/efvet-og.jpg", width: 1200, height: 750, alt: "efvet migration check by Aladdin Ali" }],
  },
  twitter: {
    card: "summary_large_image",
    title: copyData.site.ogTitle,
    description: copyData.site.ogDescription,
    site: "@NaxeDev",
    creator: "@NaxeDev",
    images: ["/cards/efvet-og.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <PortfolioTelemetry />
        <div id="app-root">
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
        <div
          id="modal-root"
          style={{ position: "relative", zIndex: 9999 }}
        ></div>
      </body>
    </html>
  );
}
