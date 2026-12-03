"use client";

import { FormEvent, useState } from "react";

const services = [
  {
    n: "01",
    icon: "✿",
    title: (
      <>
        Wedding stages
        <br />& mandaps
      </>
    ),
    text: "Floral stage and mandap decoration tailored to your celebration.",
    link: "Explore stage decor",
    tone: "peach",
    image: "/WhatsApp%20Image%202026-11-28%20at%2020.16.56.jpeg",
  },
  {
    n: "02",
    icon: "❀",
    title: (
      <>
        Backdrops
        <br />& entrances
      </>
    ),
    text: "Flower filled backdrops and welcoming entrances for special days.",
    link: "See floral details",
    tone: "lilac",
    image: "/WhatsApp%20Image%202026-11-28%20at%2020.17.34.jpeg",
  },
  {
    n: "03",
    icon: "♡",
    title: (
      <>
        Wedding car
        <br />decoration
      </>
    ),
    text: "A flower finished send off, styled to complement your wedding day.",
    link: "View car decor",
    tone: "mint",
    image: "/stage/WhatsApp%20Image%202026-11-28%20at%2020.15.43.jpeg",
  },
];

const moments = [
  {
    n: "01",
    title: "A GARDEN KIND OF YES",
    type: "Wedding · Full planning",
    image: "/WhatsApp%20Image%202026-11-28%20at%2020.16.56.jpeg",
  },
  {
    n: "02",
    title: "ALL AROUND THE TABLE",
    type: "Private dinner · Styling",
    image: "/WhatsApp%20Image%202026-11-28%20at%2020.17.34.jpeg",
  },
  {
    n: "03",
    title: "A NIGHT TO REMEMBER",
    type: "Brand event · Production",
    image: "/stage/WhatsApp%20Image%202026-11-28%20at%2020.15.43.jpeg",
  },
];

const contactEmail = "anandayush865@gmail.com";

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Florist",
  "@id": "https://santosh-flower-decoration.vercel.app/#business",
  name: "Santosh Flower Decoration",
  url: "https://santosh-flower-decoration.vercel.app/",
  image:
    "https://santosh-flower-decoration.vercel.app/WhatsApp%20Image%202026-11-28%20at%2020.16.56.jpeg",
  description:
    "Wedding flower decoration in Patna, Bihar, including floral stages, wedding backdrops, venue entrances and car decoration.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 3, Ashok Nagar Road, RMS Colony, Kankarbagh",
    addressLocality: "Patna",
    addressRegion: "Bihar",
    postalCode: "800020",
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Patna" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Wedding and event flower decoration",
    itemListElement: [
      "Floral wedding stages and mandaps",
      "Wedding backdrops and venue entrances",
      "Wedding car flower decoration",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span>✳</span>
      {children}
    </div>
  );
}
function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Santosh Flower Decoration home">
      <img src="/santosh-flower-decoration-logo.svg" alt="Santosh Flower Decoration" />
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const name = String(fields.get("name") ?? "");
    const email = String(fields.get("email") ?? "");
    const event = String(fields.get("event") ?? "");
    const details = String(fields.get("details") ?? "");
    const subject = `Website enquiry: ${event}`;
    const body = [
      `Name: ${name}`,
      `Reply email: ${email}`,
      `Event: ${event}`,
      "",
      "Details:",
      details || "(No extra details provided)",
    ].join("\n");
    setSent(true);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="site-header">
        <Brand />
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
          onClick={() => setMenuOpen(false)}
        >
          <a href="#services">What we do</a>
          <a href="#about">Our approach</a>
          <a href="#moments">Our moments</a>
          <a href="/gallery">Photo album</a>
          <a href="#location">Find us</a>
          <a className="nav-cta" href="#contact">
            Let’s talk <span>↗</span>
          </a>
        </nav>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <Eyebrow>YOUR DAY, YOUR KIND OF MAGIC</Eyebrow>
            <h1>
              Wedding flowers
              <br />
              made for
              <br />
              <em>your moment.</em>
            </h1>
            <p>
              Wedding stages, floral backdrops, venue entrances and car
              decoration by Santosh Flower Decoration in Patna, Bihar.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="button button-dark">
                Plan something lovely <span>↗</span>
              </a>
              <a href="#services" className="text-link">
                Explore our services <span>↓</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="avatar-stack">
                <i>♡</i>
                <i>✿</i>
                <i>✦</i>
              </span>
              <span>
                <b>Little details. Big feelings.</b>
                <small>Made with care, from first hello to last dance.</small>
              </span>
            </div>
          </div>
          <a
            className="hero-art"
            href="/gallery"
            aria-label="Explore the photo album"
          >
            <div className="art-photo" />
            <div className="photo-sticker">
              MADE
              <br />
              FOR YOUR
              <br />
              <em>MOMENT</em>
              <span>✳</span>
            </div>
            <div className="art-caption">
              <span>01 / 03</span>
              <span>THE ART OF A GOOD GATHERING</span>
            </div>
            <div className="floating-note">
              a little
              <br />
              more <b>joy</b> <span>♡</span>
            </div>
          </a>
          <div className="hero-deco deco-one">✳</div>
          <div className="hero-deco deco-two">✦</div>
        </section>
        <div className="marquee">
          <div>
            WEDDINGS <span>✳</span> CELEBRATIONS <span>✳</span> BRAND MOMENTS{" "}
            <span>✳</span> JUST BECAUSE <span>✳</span> WEDDINGS <span>✳</span>{" "}
            CELEBRATIONS <span>✳</span>
          </div>
        </div>
        <section className="services section" id="services">
          <div className="section-heading">
            <div>
              <Eyebrow>THE GOOD STUFF</Eyebrow>
              <h2>
                Big plans, or
                <br />
                <em>just the right</em> help.
              </h2>
            </div>
            <p>
              From the first “what if?” to the final goodbye, we bring the calm,
              the creativity and the clipboard.
            </p>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <article key={s.n} className={`service-card card-${s.tone}`}>
                <div className="service-icon">{s.icon}</div>
                <span className="card-number">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href="#contact">
                  {s.link} <span>↗</span>
                </a>
                <a className="service-cover" href="/gallery" aria-label={`See ${s.link.toLowerCase()} photos`}>
                  <img src={s.image} alt="" loading="lazy" />
                </a>
                <div className="card-blob" />
              </article>
            ))}
          </div>
        </section>
        <section className="about section" id="about">
          <div className="about-visual">
            <a className="about-photo" href="/gallery" aria-label="Explore floral event decoration photos" />
            <div className="round-stamp">
              KIND PEOPLE
              <br />
              GOOD PARTIES
              <br />
              <span>✳</span>
              <br />
              ALWAYS
            </div>
            <div className="tiny-note">
              the secret ingredient?
              <br />
              <b>you, obviously.</b>
            </div>
          </div>
          <div className="about-copy">
            <Eyebrow>HELLO, WE’RE SANTOSH FLOWER DECORATION</Eyebrow>
            <h2>
              We care about
              <br />
              the <em>feeling,</em> too.
            </h2>
            <p>
              We create flower filled wedding stages, mandaps, backdrops and
              entrances for celebrations in Patna. Every setup is shaped around
              your venue, flowers and the feeling you want your day to have.
            </p>
            <p>
              Explore real decoration photos in our gallery to see recent
              floral stage and celebration setups.
            </p>
            <a href="#contact" className="button button-light">
              A little more about us <span>↗</span>
            </a>
          </div>
        </section>
        <section className="moments section" id="moments">
          <div className="moments-top">
            <div>
              <Eyebrow>SOME RECENT FEEL-GOODS</Eyebrow>
              <h2>
                Made of <em>moments.</em>
              </h2>
            </div>
            <a href="#contact" className="text-link">
              Let’s make yours <span>↗</span>
            </a>
          </div>
          <div className="moment-grid">
            {moments.map((m, i) => (
              <a
                className={`moment ${i === 0 ? "moment-large" : ""}`}
                key={m.n}
                href="/gallery"
                aria-label={`Open photo album: ${m.title.toLowerCase()}`}
              >
                <img
                  src={m.image}
                  alt={m.title.toLowerCase()}
                  loading="lazy"
                />
                <div className="moment-label">
                  <span>{m.n}</span>
                  <span>{m.title}</span>
                  <b>{m.type}</b>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="patna-seo section" aria-labelledby="patna-seo-title">
          <Eyebrow>FLOWER DECORATION IN BIHAR</Eyebrow>
          <h2 id="patna-seo-title">Wedding decor in <em>Patna.</em></h2>
          <p className="patna-seo-intro">
            Santosh Flower Decoration creates floral stages, mandaps, wedding
            backdrops, venue entrances and flower decorated cars for celebrations
            in Patna, Bihar. Visit our shop in Kankarbagh or browse our photo
            gallery for examples of our decoration work.
          </p>
          <div className="patna-faq-grid">
            <article>
              <h3>What wedding decorations do you create?</h3>
              <p>Our portfolio features floral stages and mandaps, celebration backdrops, venue entrances and wedding car decoration.</p>
            </article>
            <article>
              <h3>Where is Santosh Flower Decoration?</h3>
              <p>Visit No. 3, Ashok Nagar Road, RMS Colony, Kankarbagh, Patna, Bihar 800020.</p>
            </article>
            <article>
              <h3>Where can I see examples?</h3>
              <p><a href="/gallery">Browse the photo gallery</a> to see floral decoration and event stage setups.</p>
            </article>
          </div>
        </section>
        <section className="location section" id="location">
          <div className="location-heading">
            <Eyebrow>COME SAY HELLO</Eyebrow>
            <h2>Find our <em>shop.</em></h2>
            <p>Find us in RMS Colony, Kankarbagh, Patna. Stop by and let’s talk about your next celebration.</p>
          </div>
          <div className="location-card">
            <div className="location-details">
              <span className="location-pin">⌖</span>
              <span className="location-kicker">VISIT US</span>
              <h3>Santosh Flower Decoration</h3>
              <p>No. 3, Ashok Nagar Road, RMS Colony,<br />Kankarbagh, Patna, Bihar 800020</p>
              <a className="button button-dark" href="https://www.google.com/maps/dir/?api=1&destination=Santosh+Flower+Decoration%2C+No+3+Ashok+Nagar+Road%2C+RMS+Colony%2C+Kankarbagh%2C+Patna+800020" target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
            </div>
            <iframe
              className="location-map"
              title="Map showing Santosh Flower Decoration in RMS Colony, Kankarbagh, Patna"
              src="https://maps.google.com/maps?q=Santosh+Flower+Decoration%2C+No+3+Ashok+Nagar+Road%2C+RMS+Colony%2C+Kankarbagh%2C+Patna+800020&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
        <section className="quote-band">
          <span className="quote-flower">✳</span>
          <blockquote>
            “They made the whole day feel
            <br />
            so <em>easy, warm and us.</em>”
          </blockquote>
          <div className="quote-by">
            A VERY HAPPY HUMAN <span>✦</span> 2025
          </div>
          <span className="quote-flower flower-right">✳</span>
        </section>
        <section className="contact section" id="contact">
          <div className="contact-copy">
            <Eyebrow>YOUR TURN</Eyebrow>
            <h2>
              Tell us what
              <br />
              you’re <em>dreaming.</em>
            </h2>
            <p>
              Have a date, a wild idea, or no idea where to start? We’d love to
              hear it.
            </p>
            <a href={`mailto:${contactEmail}`} className="contact-email">
              {contactEmail} <span>↗</span>
            </a>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>
              Your name
              <input
                name="name"
                placeholder="What should we call you?"
                required
              />
            </label>
            <label>
              Your email
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              What are you dreaming up?
              <select name="event" required defaultValue="">
                <option value="" disabled>
                  Choose a little something
                </option>
                <option>A wedding or celebration</option>
                <option>A work event</option>
                <option>Not sure yet — let’s chat</option>
              </select>
            </label>
            <label>
              A few more details
              <textarea
                name="details"
                rows={3}
                placeholder="Tell us anything you know so far..."
              />
            </label>
            <button className="button button-dark" type="submit">
              Send a little hello <span>↗</span>
            </button>
            <p className="form-message" aria-live="polite">
              {sent
                ? "Your email app should open with your message ready to send."
                : ""}
            </p>
          </form>
        </section>
      </main>
      <footer className="footer">
        <Brand />
        <div>GOOD PEOPLE. GOOD PLANS. GREAT STORIES.</div>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#contact">Say hello</a>
          <a href="#home">Back to top ↑</a>
        </div>
        <small>© 2026 Santosh Flower Decoration</small>
      </footer>
    </>
  );
}
