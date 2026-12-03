import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://santosh-flower-decoration.vercel.app"),
  title: {
    default: "Santosh Flower Decoration | Wedding Decor in Patna",
    template: "%s | Santosh Flower Decoration",
  },
  description:
    "Wedding flower decoration in Patna, Bihar. Explore floral stages, wedding backdrops, venue entrances and car decoration by Santosh Flower Decoration.",
  alternates: { canonical: "/" },
  verification: { google: "w2ITo2YoVYhv_mfADfo5Xg2nkJVpdRVLJoNo1SbaCgo" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Santosh Flower Decoration",
    title: "Santosh Flower Decoration | Wedding Decor in Patna",
    description:
      "Floral stages, wedding backdrops, venue entrances and car decoration in Patna, Bihar.",
    images: [
      {
        url: "/WhatsApp%20Image%202026-11-28%20at%2020.16.56.jpeg",
        alt: "Floral wedding entrance and stage decoration by Santosh Flower Decoration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Santosh Flower Decoration | Wedding Decor in Patna",
    description:
      "Floral stages, wedding backdrops, venue entrances and car decoration in Patna, Bihar.",
    images: ["/WhatsApp%20Image%202026-11-28%20at%2020.16.56.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
