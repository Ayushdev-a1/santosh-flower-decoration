import fs from "node:fs";
import path from "node:path";
import Gallery from "./gallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Decoration Gallery in Patna",
  description:
    "Browse real floral stage, backdrop, entrance and wedding car decoration photos from Santosh Flower Decoration in Patna, Bihar.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Wedding Decoration Gallery in Patna | Santosh Flower Decoration",
    description:
      "Browse floral stages, backdrops, entrances and wedding car decoration from Patna, Bihar.",
    url: "/gallery",
    images: ["/WhatsApp%20Image%202026-11-28%20at%2020.16.56.jpeg"],
  },
};

export default function GalleryPage() {
  const root = path.join(process.cwd(), "public");
  const collect = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory()
        ? collect(full)
        : /\.(jpe?g|png|webp)$/i.test(entry.name)
          ? [`/${path.relative(root, full).split(path.sep).map(encodeURIComponent).join("/")}`]
          : [];
    });
  return <Gallery images={collect(root)} />;
}
