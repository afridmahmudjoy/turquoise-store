"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  category: string;
  price?: number;
  original?: number;
  sizes: string;
  note: string;
  image: string;
  imageAlt: string;
  instagramPostUrl?: string;
};

const instagram = "https://www.instagram.com/turquoise.official.bd/";
const products: Product[] = [
  { id: "sports-navy", name: "REDTAPE Sports Shoes · Navy", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports.jpg", imageAlt: "Navy REDTAPE sports shoes" },
  { id: "sports-white-grey", name: "REDTAPE Sports Shoes · White / Grey", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-grey.jpg", imageAlt: "White and grey REDTAPE sports shoes" },
  { id: "sports-white-blue", name: "REDTAPE Sports Shoes · White / Light Blue", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-blue.jpg", imageAlt: "White and light blue REDTAPE sports shoes" },
  { id: "sports-white-aqua", name: "REDTAPE Sports Shoes · White / Aqua", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-aqua.jpg", imageAlt: "White and aqua REDTAPE sports shoes" },
  { id: "sports-white-black", name: "REDTAPE Sports Shoes · White / Black", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-black.jpg", imageAlt: "White and black REDTAPE sports shoes" },
  { id: "redtape-casual-white", name: "REDTAPE Casual Shoes · White", category: "Footwear", price: 1300, original: 2600, sizes: "40–45", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-casual.jpg", imageAlt: "White REDTAPE casual shoes" },
  { id: "redtape-casual-mix", name: "REDTAPE Casual Shoes · White / Black / Grey", category: "Footwear", price: 1300, original: 2600, sizes: "40–45", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-mix.jpg", imageAlt: "White, black and grey REDTAPE casual shoes" },
  { id: "jeans-washed-black", name: "Straight-leg Jeans · Black Washed", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-washed.jpg", imageAlt: "Black washed straight-leg jeans" },
  { id: "jeans-black", name: "Straight-leg Jeans · Solid Black", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-black.jpg", imageAlt: "Solid black straight-leg jeans" },
  { id: "jeans-white", name: "Straight-leg Jeans · Solid White", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-white.jpg", imageAlt: "Solid white straight-leg jeans" },
  { id: "jeans-light-blue", name: "Straight-leg Jeans · Light Blue", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-blue.jpg", imageAlt: "Light blue straight-leg jeans" },
  { id: "henley-maroon", name: "Long-sleeve Henley · Maroon", category: "Essentials", price: 350, original: 700, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-maroon.jpg", imageAlt: "Maroon long-sleeve Henley T-shirt", instagramPostUrl: "https://www.instagram.com/p/DgWyyRpo0Hl/" },
  { id: "henley-chocolate", name: "Long-sleeve Henley · Chocolate", category: "Essentials", price: 350, original: 700, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-chocolate.jpg", imageAlt: "Chocolate long-sleeve Henley T-shirt", instagramPostUrl: "https://www.instagram.com/p/DgWyrV2o3-B/" },
  { id: "henley-black", name: "Long-sleeve Henley · Black", category: "Essentials", price: 350, original: 700, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-black.jpg", imageAlt: "Black long-sleeve Henley T-shirt" },
  { id: "chelsea", name: "Chelsea Boots", category: "Footwear", price: 1200, original: 2400, sizes: "40–44", note: "Classic Chelsea style", image: "/products/ig-shoe-wingtip.jpg", imageAlt: "Chelsea boots" },
  { id: "chelsea-matte-suede", name: "Matte Black Suede Chelsea Boots", category: "Premium footwear", price: 1200, original: 2400, sizes: "40–45", note: "Matte suede · classic slip-on", image: "/products/ig-chelsea-suede.jpg", imageAlt: "Matte black suede Chelsea boots" },
  { id: "cow-leather-chelsea", name: "Premium Black Chelsea Boots", category: "Premium footwear", price: 1999, original: 3000, sizes: "40–46", note: "100% genuine cow leather · 6-month warranty", image: "/products/ig-chelsea-leather.jpg", imageAlt: "Premium black leather Chelsea boots" },
  { id: "hoodie", name: "Premium Minimal Hoodie", category: "Essentials", price: 600, original: 1200, sizes: "S–XXL", note: "Relaxed fit · streetwear style", image: "/products/ig-hoodie.jpg", imageAlt: "Premium minimal hoodie" },
  { id: "single-sole-one", name: "Single-sole Casual Shoes · Style 1", category: "Footwear", price: 249, original: 498, sizes: "40–45", note: "Casual style for men & women", image: "/products/ig-shoe-casual.jpg", imageAlt: "Single-sole casual shoe style one" },
  { id: "single-sole-two", name: "Single-sole Casual Shoes · Style 2", category: "Footwear", price: 249, original: 498, sizes: "40–45", note: "Casual style for men & women", image: "/products/ig-single-sole.jpg", imageAlt: "Single-sole casual shoe style two" },
];

const categories = ["All", "Footwear", "Denim", "Essentials", "Premium footwear"];
const money = (amount: number) => "৳" + amount.toLocaleString("en-BD");
const sizeOptions = (product: Product) => {
  if (product.category === "Essentials") return ["S", "M", "L", "XL", "XXL"];
  if (product.category === "Denim") return ["30", "32", "34", "36", "38"];
  const range = product.sizes.match(/^(\d+)[–-](\d+)$/);
  return range ? Array.from({ length: Number(range[2]) - Number(range[1]) + 1 }, (_, index) => String(Number(range[1]) + index)) : [];
};

function ChevronUp() {
  return <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="m3.5 10 4.5-4 4.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function BowlAtmosphere() {
  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>("#bowl-glow");
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return;

    const width = 96;
    const height = 60;
    canvas.width = width;
    canvas.height = height;
    const stops = [
      [0, 0.3, 0.34, 0.22], [0.03, 0.45, 0.38, 0.26], [0.08, 0.65, 0.38, 0.22],
      [0.18, 0.8, 0.38, 0.22], [0.4, 0.95, 0.38, 0.19], [0.66, 1.05, 0.46, 0.16],
      [0.87, 1.05, 0.66, 0.13], [1.15, 1.1, 0.9, 0.1], [1.43, 1.3, 1.6, 0.1], [1.8, 2.4, 3, 0.1],
    ];
    const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const white = [255, 255, 255];
    const rim = [210, 218, 255];
    const cyan = [143, 213, 241];
    const statementAccent = [63, 124, 255];
    const statementFinal = [16, 33, 61];
    const statementLetters = Array.from(document.querySelectorAll<HTMLElement>(".statement-letter"));
    let frame = 0;
    let lastPaint = 0;
    let tip = -0.3;
    let half = 0.3;
    let softness = 0.1;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paint = (time: number) => {
      const viewportHeight = window.innerHeight || 1;
      const q = window.scrollY / viewportHeight;
      const intro = reducedMotion ? 1 : smooth((time - 120) / 1000);
      let targetTip = stops[0][1];
      let targetHalf = stops[0][2];
      let targetSoft = stops[0][3];
      for (let i = 0; i < stops.length - 1; i++) {
        const left = stops[i];
        const right = stops[i + 1];
        if (q >= left[0] && q <= right[0]) {
          const progress = (q - left[0]) / (right[0] - left[0]);
          targetTip = mix(left[1], right[1], progress);
          targetHalf = mix(left[2], right[2], progress);
          targetSoft = mix(left[3], right[3], progress);
          break;
        }
        if (q > stops[stops.length - 1][0]) {
          targetTip = stops[stops.length - 1][1];
          targetHalf = stops[stops.length - 1][2];
          targetSoft = stops[stops.length - 1][3];
        }
      }
      const drift = reducedMotion ? 0 : time;
      const desiredTip = mix(-0.3, targetTip + Math.sin(drift * 0.00033 + 1.3) * 0.02, intro);
      const desiredHalf = mix(0.3, targetHalf + Math.sin(drift * 0.0005) * 0.015, intro);
      tip += (desiredTip - tip) * (intro < 1 ? 0.045 : 0.12);
      half += (desiredHalf - half) * (intro < 1 ? 0.045 : 0.12);
      softness += (targetSoft - softness) * 0.12;
      const aspect = window.innerWidth / viewportHeight;
      const fadeOut = 1 - smooth((q - 3.05) / 0.55);
      const pixels = context.createImageData(width, height);

      const statementProgress = reducedMotion ? 1 : clamp((q - 0.56) / 2.03);
      statementLetters.forEach((letter, index) => {
        const reveal = clamp((statementProgress * 1.16 - index / Math.max(statementLetters.length, 1)) / 0.16);
        let color = [255, 255, 255];
        let blur = 8;
        let opacity = 0;
        if (reveal < 0.35) {
          opacity = reveal / 0.35;
          blur = mix(8, 1.5, reveal / 0.35);
        } else if (reveal < 0.7) {
          opacity = 1;
          blur = mix(1.5, 0, (reveal - 0.35) / 0.35);
          color = white.map((channel, channelIndex) => mix(channel, statementAccent[channelIndex], (reveal - 0.35) / 0.35));
        } else {
          opacity = 1;
          blur = 0;
          color = statementAccent.map((channel, channelIndex) => mix(channel, statementFinal[channelIndex], (reveal - 0.7) / 0.3));
        }
        letter.style.opacity = String(opacity);
        letter.style.color = `rgb(${color.map(Math.round).join(",")})`;
        letter.style.filter = `blur(${blur.toFixed(2)}px)`;
      });

      for (let y = 0; y < height; y++) {
        const py = y / (height - 1);
        const boundary = py < tip ? half * aspect * Math.pow(Math.max(0, 1 - py / Math.max(tip, 0.001)), 0.72) : 0;
        for (let x = 0; x < width; x++) {
          const px = Math.abs((x / (width - 1) - 0.5) * aspect);
          const distance = boundary - px;
          const inside = py < tip && distance > -softness;
          let fill = inside ? smooth(0.5 + distance / Math.max(softness * 2, 0.001)) * fadeOut : 0;
          fill = clamp(fill);
          const blend = fill < 0.38 ? smooth(fill / 0.38) : 0;
          const secondBlend = fill < 0.38 ? 0 : smooth((fill - 0.38) / 0.62);
          const color = fill < 0.38 ? white.map((channel, index) => mix(channel, rim[index], blend)) : rim.map((channel, index) => mix(channel, cyan[index], secondBlend));
          const offset = (y * width + x) * 4;
          pixels.data[offset] = color[0];
          pixels.data[offset + 1] = color[1];
          pixels.data[offset + 2] = color[2];
          pixels.data[offset + 3] = 255;
        }
      }
      context.putImageData(pixels, 0, 0);
    };

    const onScroll = () => {
      if (reducedMotion) paint(performance.now());
    };
    const animate = (time: number) => {
      if (time - lastPaint > 28) {
        lastPaint = time;
        paint(time);
      }
      frame = requestAnimationFrame(animate);
    };
    if (reducedMotion) paint(performance.now());
    else frame = requestAnimationFrame(animate);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
      else entry.target.classList.remove("is-visible");
    }), { threshold: 0.18 });
    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return <canvas id="bowl-glow" className="bowl-glow" aria-hidden="true" />;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", deliveryZone: "", payment: "Cash on Delivery" });
  const [copied, setCopied] = useState(false);

  const visibleProducts = useMemo(() => activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory), [activeCategory]);
  const cartItems = products.filter((product) => cart[product.id]);
  const cartQuantity = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const subtotal = cartItems.reduce((sum, product) => sum + (product.price || 0) * cart[product.id], 0);
  const cardTotal = Math.round(subtotal * 0.95);
  const delivery = customer.deliveryZone === "Inside Dhaka" ? 70 : 100;
  const total = (customer.payment === "Online card payment" ? cardTotal : subtotal) + (customer.deliveryZone ? delivery : 0);

  function add(id: string) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  }

  function change(id: string, amount: number) {
    setCart((current) => {
      const next = { ...current, [id]: (current[id] || 0) + amount };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  }

  const orderText = [
    "Hello TURQUOISE! I'd like to place an order:",
    ...cartItems.map((product) => `• ${product.name} | Size: ${selectedSizes[product.id] || "Not selected"} | Qty: ${cart[product.id]} | ${money((product.price || 0) * cart[product.id])}`),
    `Subtotal: ${money(subtotal)}`,
    customer.deliveryZone ? `Delivery (${customer.deliveryZone}): ${money(delivery)}` : "Delivery area: To be confirmed",
    customer.payment === "Online card payment" ? `Payment: Online card to be arranged with Turquoise (5% discount: -${money(subtotal - cardTotal)})` : "Payment: Cash on Delivery",
    customer.deliveryZone ? `Estimated total: ${money(total)}` : "Estimated total: To be confirmed after delivery area selection",
    `Customer: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    "Please confirm availability and the final delivery charge.",
  ].join("\n");

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <BowlAtmosphere />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Turquoise home">Turquoise<sup>®</sup></a>
        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#collection">Shop</a><a href="#delivery">Delivery</a><a href="#about">About</a>
        </nav>
        <div className="header-actions">
          <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Open shopping bag, ${cartQuantity} items`}>
            Bag <span>{cartQuantity}</span>
          </button>
          <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="site-menu">
            {menuOpen ? "Close" : "Menu"}<ChevronUp />
          </button>
        </div>
      </header>

      <div className={`menu-overlay${menuOpen ? " is-open" : ""}`} id="site-menu" aria-hidden={!menuOpen}>
        <nav className="menu-nav" aria-label="Main navigation">
          <a href="#collection" onClick={closeMenu}>Shop styles</a>
          <a href="#delivery" onClick={closeMenu}>Delivery</a>
          <a href="#exchange" onClick={closeMenu}>Exchange</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a href="#contact" onClick={closeMenu}>Get in touch</a>
        </nav>
        <div className="menu-footer"><span>© {new Date().getFullYear()} TURQUOISE BANGLADESH</span><a href={instagram} target="_blank" rel="noreferrer">Instagram ↗</a></div>
      </div>

      <section className="hero" id="home">
        <div className="hero-curves hero-curves-left" aria-hidden="true">{Array.from({ length: 20 }, (_, index) => <span className="curve-line" key={`left-${index}`} style={{ width: `${60 + index * 10}px`, left: `${index * 2.15}%`, animationDelay: `${index * 0.25}s` }} />)}</div>
        <div className="hero-curves hero-curves-right" aria-hidden="true">{Array.from({ length: 20 }, (_, index) => <span className="curve-line" key={`right-${index}`} style={{ width: `${60 + index * 10}px`, right: `${index * 2.15}%`, animationDelay: `${index * 0.25}s` }} />)}</div>
        <div className="hero-curves hero-curves-top" aria-hidden="true">{Array.from({ length: 20 }, (_, index) => <span className="curve-line" key={`top-${index}`} style={{ height: `${35 + index * 8}px`, top: `${index * 2}%`, animationDelay: `${index * 0.25}s` }} />)}</div>
        <div className="hero-content">
          <p className="eyebrow">THE TURQUOISE EDIT · BANGLADESH</p>
          <div className="hero-kicker"><span className="turquoise-mark" aria-hidden="true"><i /><i /></span>EVERYDAY STYLE · BANGLADESH</div>
          <h1>Good style,<br /><span className="serif-italic">your way.</span></h1>
          <p className="hero-trust">Everyday pieces, thoughtfully chosen.</p>
          <p className="hero-subtitle">Thoughtful footwear, denim and essentials, picked for the way you live.</p>
          <div className="hero-ctas">
            <a className="button-primary hero-button" href="#collection">Shop the edit <span aria-hidden="true">↗</span></a>
            <a className="social-cta" href={instagram} target="_blank" rel="noreferrer">
              <span className="instagram-mark" aria-hidden="true">◎</span>
              <span className="social-copy"><strong>See us on Instagram</strong><small>Browse colours & details</small></span>
              <span className="status-dot" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-bottom-fade" aria-hidden="true" />
        <div className="hero-index"><span>01 / EVERYDAY STYLE</span><span>DELIVERING NATIONWIDE</span></div>
      </section>

      <section className="bowl-statement" aria-label="Our approach">
        <div className="bowl-statement-pin">
          <div className="statement-copy" data-reveal>
            <p className="eyebrow">THE TURQUOISE EDIT</p>
            <h2 aria-label="Everyday pieces, chosen to move with you.">
              <span className="statement-line" aria-hidden="true">{["Everyday", "pieces,"].map((word) => <span className="statement-word" key={word}>{Array.from(word).map((letter, index) => <span className="statement-letter" key={`${word}-${index}`}>{letter}</span>)}{" "}</span>)}</span>
              <span className="statement-line" aria-hidden="true">{["chosen", "to", "move", "with", "you."].map((word) => <span className="statement-word" key={word}>{Array.from(word).map((letter, index) => <span className="statement-letter" key={`${word}-${index}`}>{letter}</span>)}{" "}</span>)}</span>
            </h2>
            <p>Easy-to-wear shoes, denim and wardrobe essentials for the days that make up your life.</p>
            <a className="button-primary" href="#collection">Explore the edit <span aria-hidden="true">↗</span></a>
          </div>
          <span className="statement-index">01 — STYLE, MADE YOURS</span>
        </div>
      </section>

      <section className="feature-split" aria-label="The Turquoise collection">
        <div className="feature-copy" data-reveal>
          <p className="eyebrow">MADE FOR EVERYDAY</p>
          <h2>Good things<br />go with you.</h2>
          <div className="feature-rule" />
          <div className="feature-detail"><strong>For the everyday</strong><p>From a reliable pair of shoes to pieces you reach for again and again, find your next favourite in the Turquoise edit.</p></div>
          <a className="button-primary" href="#collection">Find your fit <span aria-hidden="true">↗</span></a>
        </div>
        <div className="feature-image" data-reveal><Image src="/products/ig-hoodie.jpg" alt="Everyday essentials from the Turquoise collection" fill sizes="(max-width: 810px) 100vw, 42vw" priority={false} /></div>
      </section>

      <section className="trust-section" aria-label="Turquoise shopping details">
        <p className="trust-label">A little more ease, with every order.</p>
        <div className="trust-marquee"><div className="trust-track">{Array.from({ length: 4 }, (_, row) => <div className="trust-group" key={row} aria-hidden={row > 0}>{["50% OFF SELECTED STYLES", "CASH ON DELIVERY", "7-DAY EXCHANGE", "DELIVERY ACROSS BANGLADESH"].map((item) => <span className="trust-wordmark" key={`${row}-${item}`}>{item}<i>·</i></span>)}</div>)}</div></div>
      </section>

      <section className="collection section" id="collection">
        <div className="section-heading"><div><p className="eyebrow">CURATED FOR YOUR EVERYDAY</p><h2>Find your <span className="serif-italic">fit.</span></h2></div><p>Explore the styles currently available at Turquoise.</p></div>
        <div className="filters" aria-label="Filter products">{categories.map((category) => <button key={category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
        <div className="product-grid">
          {visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className="product-art"><Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 560px) 45vw, (max-width: 900px) 40vw, 24vw" className="product-photo"/>{product.price && product.original && <span className="sale-tag">{Math.round((1 - product.price / product.original) * 100)}% OFF</span>}</div>
            <div className="product-info"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3><p className="sizes">Sizes: {product.sizes}</p></div><div className="price-block">{product.price ? <><strong>{money(product.price)}</strong>{product.original && <del>{money(product.original)}</del>}</> : <strong>Ask for price</strong>}</div></div>
            <p className="product-note">{product.note}</p>
            {product.instagramPostUrl && <a className="instagram-product-link" href={product.instagramPostUrl} target="_blank" rel="noreferrer">See product post & photos on Instagram ↗</a>}
            {product.price ? <button className="add-button" onClick={() => { add(product.id); setCartOpen(true); }}>Add to bag <span aria-hidden="true">＋</span></button> : <a className="add-button" href={`${instagram}direct/inbox/`} target="_blank" rel="noreferrer">Ask for price & sizes <span aria-hidden="true">↗</span></a>}
          </article>)}
        </div>
        <p className="catalog-note">Each colour and style has its own card. Links open the product post and its photo carousel where available. Message us for more photos or to confirm size and availability.</p>
      </section>

      <section className="brand-note" id="about">
        <p className="eyebrow">STYLE, MADE YOURS</p>
        <h2>The pieces you reach for,<br /><span className="serif-italic">again and again.</span></h2>
        <a href={instagram} target="_blank" rel="noreferrer" className="text-link">Follow the Turquoise edit <span aria-hidden="true">↗</span></a>
      </section>

      <section className="delivery-section section" id="delivery">
        <div className="section-heading delivery-heading"><div><p className="eyebrow">FROM US TO YOU</p><h2>Delivered<br /><span className="serif-italic">to your door.</span></h2></div><p>Choose your area at checkout to see the delivery estimate.</p></div>
        <div className="delivery-cards">
          <article><span>01 / DHAKA</span><strong>৳70</strong><p>Delivery inside Dhaka</p></article>
          <article><span>02 / OUTSIDE DHAKA</span><strong>৳100</strong><p>Delivery across Bangladesh</p></article>
          <article><span>03 / PAYMENT</span><strong>COD</strong><p>Cash on Delivery available</p></article>
        </div>
      </section>

      <section className="exchange-section" id="exchange">
        <div><p className="eyebrow">A BETTER FIT, WITHOUT THE FUSS</p><h2>7-day<br /><span className="serif-italic">exchange.</span></h2></div>
        <div className="exchange-detail"><span className="exchange-number">07</span><p>Request an exchange within 7 days of receiving your order. Turquoise covers both delivery charges for an exchange.</p><a href="#faq" className="text-link">Read the details <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="faq-section section" id="faq">
        <div className="section-heading"><div><p className="eyebrow">GOOD TO KNOW</p><h2>A few <span className="serif-italic">answers.</span></h2></div><p>Need a hand? Message us on Instagram.</p></div>
        <div className="faq-list">
          <details><summary>How do I place an order?<span>＋</span></summary><p>Add your styles to the bag, choose sizes and delivery area, then copy your order details. Send them to Turquoise on Instagram so the team can confirm availability and your final total.</p></details>
          <details><summary>How much is delivery?<span>＋</span></summary><p>Delivery is ৳70 inside Dhaka and ৳100 outside Dhaka. Cash on Delivery is available.</p></details>
          <details><summary>Can I pay online?<span>＋</span></summary><p>An extra 5% discount is available for online card payment. Arrange payment with Turquoise in Instagram chat; this website does not process payments.</p></details>
          <details><summary>What is the exchange policy?<span>＋</span></summary><p>You can request an exchange within 7 days of receiving your product. Turquoise pays both delivery charges for the exchange. Ask us about product-condition requirements before ordering.</p></details>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-main"><div><a className="wordmark footer-wordmark" href="#home">Turquoise<sup>®</sup></a><p>Everyday style, thoughtfully chosen.<br />Made for the way you move.</p></div><div className="footer-links"><a href="#collection">Shop styles ↗</a><a href={instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/share/1AEGd9kFDD/" target="_blank" rel="noreferrer">Facebook ↗</a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} TURQUOISE BANGLADESH</span><span>Nationwide delivery · 7-day exchange</span></div>
      </footer>

      {cartOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title">
          <div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2 id="bag-title">Your bag <span>({cartQuantity})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close shopping bag">×</button></div>
          {cartItems.length === 0 ? <p className="empty-bag">Your bag is waiting for something good.</p> : <div className="bag-lines">{cartItems.map((product) => <div className="bag-line" key={product.id}>
            <div><b>{product.name}</b><small>{product.note} · Available sizes: {product.sizes}</small><select aria-label={`Choose size for ${product.name}`} value={selectedSizes[product.id] || ""} onChange={(event) => setSelectedSizes({ ...selectedSizes, [product.id]: event.target.value })}><option value="">Choose size</option>{sizeOptions(product).map((size) => <option key={size}>{size}</option>)}</select><strong>{money(product.price || 0)}</strong></div>
            <div className="quantity"><button onClick={() => change(product.id, -1)} aria-label={`Remove one ${product.name}`}>−</button><span>{cart[product.id]}</span><button onClick={() => change(product.id, 1)} aria-label={`Add one ${product.name}`}>＋</button></div>
          </div>)}</div>}
          <div className="drawer-total"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Delivery is calculated at checkout. Online card payments receive an extra 5% discount arranged with Turquoise.</small><button className="button-primary full" disabled={!cartItems.length} onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>Continue to checkout <span aria-hidden="true">↗</span></button></div>
        </aside>
      </div>}

      {checkoutOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}>
        <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
          <div className="drawer-head"><div><p className="eyebrow">ALMOST YOURS</p><h2 id="checkout-title">Order details</h2></div><button className="close-button" onClick={() => setCheckoutOpen(false)} aria-label="Close order details">×</button></div>
          <div className="form-grid">
            <label>Full name<input value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} placeholder="Your name" autoComplete="name" /></label>
            <label>Phone number<input value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" /></label>
            <label className="wide">Full delivery address<input value={customer.address} onChange={(event) => setCustomer({ ...customer, address: event.target.value })} placeholder="House, road, area, district" autoComplete="street-address" /></label>
            <label className="wide">Delivery area<select value={customer.deliveryZone} onChange={(event) => setCustomer({ ...customer, deliveryZone: event.target.value })}><option value="">Choose delivery area</option><option>Inside Dhaka</option><option>Outside Dhaka</option></select></label>
            <label className="wide">Payment method<select value={customer.payment} onChange={(event) => setCustomer({ ...customer, payment: event.target.value })}><option>Cash on Delivery</option><option value="Online card payment">Online card · arrange with Turquoise</option></select></label>
          </div>
          <div className="checkout-summary"><div><span>Items subtotal</span><b>{money(subtotal)}</b></div>{customer.payment === "Online card payment" && <div><span>Extra 5% card discount</span><b>−{money(subtotal - cardTotal)}</b></div>}<div><span>Estimated delivery</span><b>{customer.deliveryZone ? money(delivery) : "Choose area"}</b></div><div className="grand-total"><span>Estimated total</span><b>{customer.deliveryZone ? money(total) : "—"}</b></div></div>
          <p className="checkout-disclaimer">This page prepares your order details but does not submit an order or process payment. If you choose card, Turquoise will confirm how to pay and apply the extra 5% discount in Instagram chat. Sizes, stock and delivery are confirmed before the order is final.</p>
          <button className="button-primary full" disabled={!customer.name.trim() || !customer.phone.trim() || !customer.address.trim() || !customer.deliveryZone || !cartItems.length || cartItems.some((product) => !selectedSizes[product.id])} onClick={copyOrder}>{copied ? "Order details copied ✓" : "Copy order details"}</button>
          <a className="social-order" href={instagram} target="_blank" rel="noreferrer">Then message Turquoise on Instagram ↗</a>
        </section>
      </div>}
    </main>
  );
}
