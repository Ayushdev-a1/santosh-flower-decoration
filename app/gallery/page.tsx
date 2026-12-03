import fs from "node:fs";
import path from "node:path";
import Gallery from "./gallery";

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
