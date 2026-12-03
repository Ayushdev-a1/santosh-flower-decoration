"use client";

import { useMemo, useState } from "react";

const groups = ["Everything", "Event decor", "Stage photos", "Wedding car"];
const titleFor = (src: string) => {
  const name = decodeURIComponent(src.split("/").pop() || "");
  if (name.includes("20.15")) return "A little ceremony magic";
  if (name.includes("20.16")) return "Flowers in full bloom";
  if (name.includes("20.17")) return "Made for the moment";
  if (name.includes("20.18")) return "A day to remember";
  return "The finishing touch";
};

export default function Gallery({ images }: { images: string[] }) {
  const [active, setActive] = useState("Everything");
  const entries = useMemo(() => images.map((src, index) => ({
    src,
    index,
    group: /20\.18\.45\.jpeg$/i.test(src)
      ? "Wedding car"
      : src.includes("/stage/")
        ? "Stage photos"
        : "Event decor",
  })), [images]);
  const visible = active === "Everything" ? entries : entries.filter((entry) => entry.group === active);

  return (
    <main className="gallery-page">
      <header className="gallery-header">
        <a className="gallery-brand" href="/" aria-label="Santosh Flower Decoration home">
          <img src="/santosh-flower-decoration-logo.svg" alt="Santosh Flower Decoration" />
        </a>
        <a className="gallery-back" href="/">← Back to home</a>
      </header>
      <section className="gallery-intro">
        <div className="gallery-kicker">✳ &nbsp; A COLLECTION OF OUR WORK</div>
        <h1>Little details.<br /><em>Lovely moments.</em></h1>
        <p>From flower filled stages to the little touches that make a celebration feel like yours.</p>
        <div className="gallery-count">{images.length} MOMENTS, MADE WITH LOVE</div>
      </section>
      <section className="gallery-content" aria-label="Photo album">
        <div className="gallery-filters" role="tablist" aria-label="Photo categories">
          {groups.map((group) => <button key={group} role="tab" aria-selected={active === group} className={active === group ? "selected" : ""} onClick={() => setActive(group)}>{group}</button>)}
        </div>
        <div className="gallery-grid">
          {visible.map(({ src, index }) => (
            <figure className={`gallery-tile tile-${index % 7}`} key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${titleFor(src)} — event floral decoration`} loading={index < 8 ? "eager" : "lazy"} />
              <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{titleFor(src)}<i>✳</i></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <footer className="gallery-footer"><span>✿ &nbsp; Santosh Flower Decoration</span><a href="/#contact">Let’s plan something lovely ↗</a></footer>
    </main>
  );
}
