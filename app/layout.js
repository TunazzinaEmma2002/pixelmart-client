import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";
import ClickBurst from "@/components/ClickBurst";
import ScrollBar from "@/components/ScrollBar";

export const metadata = {
  title: { default: "PixelMart – Digital Product Marketplace", template: "%s · PixelMart" },
  description: "Buy and sell UI kits, fonts, e-books, templates and more. Secure payment, instant private downloads.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <IntroLoader />
          <ScrollBar />
          <ClickBurst />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
