import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Footer from "@/components/utils/Footer";
import Navbar from "@/components/utils/Navbar";

const geistMono = Space_Grotesk({
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://leaftv.fun"),

  // 1. Title: The first thing Google sees.
  // Template allows sub-pages to look like "Avatar | LeafTV" automatically.
  title: {
    default: "LeafTV | Watch Free Movies, Anime, TV Shows & Documentaries",
    template: "%s | Watch Free on LeafTV",
  },

  // 2. Description: The snippet shown under the link in Google.
  description:
    "Stream thousands of movies, trending anime, TV shows, and documentaries for free on LeafTV. Watch in HD with no subscription or registration required.",

  // 3. Keywords: vital for helping search engines understand your niche.
  keywords: [
    "watch free movies online",
    "free anime streaming",
    "watch tv shows free",
    "documentary streaming free",
    "leaftv",
    "leaftv.fun",
    "free movie website",
    "hd movies online",
    "watch anime english sub",
    "no sign up movie site",
  ],

  // 4. Open Graph: Controls how your link looks on Facebook/Discord/WhatsApp
  openGraph: {
    title: "LeafTV - Watch Free Movies, Anime & TV Shows",
    description:
      "Unlimited streaming of Movies, Anime, and Documentaries. No Ads. No Subscription. Just Play.",
    url: "https://leaftv.fun",
    siteName: "LeafTV",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/favicon.png", // Make sure to put an image named 'og-image.jpg' in your 'public' folder
        width: 1200,
        height: 630,
        alt: "LeafTV Free Streaming Website",
      },
    ],
  },

  // 5. Twitter Card: Controls how it looks on X (Twitter)
  twitter: {
    card: "summary_large_image",
    title: "LeafTV | Free Unlimited Streaming",
    description: "Watch Movies, Anime, and TV Shows for free in HD.",
    images: ["/favicon.png"], // Reuses the same image
  },

  // 6. Robots: Ensures Google knows it's allowed to index your site
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={` flex flex-col min-h-screen w-full${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
