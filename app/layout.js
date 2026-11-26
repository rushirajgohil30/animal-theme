import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });

export const metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "WildPaws | Discover The Wild Side",
    template: "%s | WildPaws",
  },
  description:
    "Explore the beauty, diversity, and incredible stories of the animal kingdom. WildPaws celebrates wildlife conservation, animal protection, and nature awareness.",
  keywords: ["wildlife", "animals", "conservation", "nature", "lion", "tiger", "elephant", "WildPaws"],
  openGraph: {
    title: "WildPaws | Discover The Wild Side",
    description: "Explore the beauty, diversity, and incredible stories of the animal kingdom.",
    type: "website",
    images: ["/images/lion.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#0B0B0B" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
