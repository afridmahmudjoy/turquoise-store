"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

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
  instagramUrl: string;
  instagramLinkType?: "post" | "profile";
};

const instagram = "https://www.instagram.com/turquoise.official.bd/";
const products: Product[] = [
  { id: "sports-navy", name: "REDTAPE Sports Shoes · Navy", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports.jpg", imageAlt: "Navy REDTAPE sports shoes", instagramUrl: instagram },
  { id: "sports-white-grey", name: "REDTAPE Sports Shoes · White / Grey", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-grey.jpg", imageAlt: "White and grey REDTAPE sports shoes", instagramUrl: instagram },
  { id: "sports-white-blue", name: "REDTAPE Sports Shoes · White / Light Blue", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-blue.jpg", imageAlt: "White and light blue REDTAPE sports shoes", instagramUrl: instagram },
  { id: "sports-white-aqua", name: "REDTAPE Sports Shoes · White / Aqua", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-aqua.jpg", imageAlt: "White and aqua REDTAPE sports shoes", instagramUrl: instagram },
  { id: "sports-white-black", name: "REDTAPE Sports Shoes · White / Black", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-black.jpg", imageAlt: "White and black REDTAPE sports shoes", instagramUrl: instagram },
  { id: "redtape-casual-white", name: "REDTAPE Casual Shoes · White", category: "Footwear", sizes: "Ask us", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-casual.jpg", imageAlt: "White REDTAPE casual shoes", instagramUrl: instagram },
  { id: "redtape-casual-mix", name: "REDTAPE Casual Shoes · White / Black / Grey", category: "Footwear", sizes: "Ask us", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-mix.jpg", imageAlt: "White, black and grey REDTAPE casual shoes", instagramUrl: instagram },
  { id: "jeans-washed-black", name: "Straight-leg Jeans · Black Washed", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-washed.jpg", imageAlt: "Black washed straight-leg jeans", instagramUrl: instagram },
  { id: "jeans-black", name: "Straight-leg Jeans · Solid Black", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-black.jpg", imageAlt: "Solid black straight-leg jeans", instagramUrl: instagram },
  { id: "jeans-white", name: "Straight-leg Jeans · Solid White", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-white.jpg", imageAlt: "Solid white straight-leg jeans", instagramUrl: instagram },
  { id: "jeans-light-blue", name: "Straight-leg Jeans · Light Blue", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-blue.jpg", imageAlt: "Light blue straight-leg jeans", instagramUrl: instagram },
  { id: "henley-maroon", name: "Long-sleeve Henley · Maroon", category: "Essentials", price: 350, original: 700, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-maroon.jpg", imageAlt: "Maroon long-sleeve Henley T-shirt", instagramUrl: "https://www.instagram.com/p/DgWyyRpo0Hl/", instagramLinkType: "post" },
  { id: "henley-chocolate", name: "Long-sleeve Henley · Chocolate", category: "Essentials", price: 350, original: 700, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-chocolate.jpg", imageAlt: "Chocolate long-sleeve Henley T-shirt", instagramUrl: "https://www.instagram.com/p/DgWyrV2o3-B/", instagramLinkType: "post" },
  { id: "henley-black", name: "Long-sleeve Henley · Black", category: "Essentials", price: 350, original: 700, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-black.jpg", imageAlt: "Black long-sleeve Henley T-shirt", instagramUrl: instagram },
  { id: "chelsea", name: "Chelsea Boots", category: "Footwear", price: 1200, original: 2400, sizes: "40–44", note: "Classic Chelsea style", image: "/products/ig-shoe-wingtip.jpg", imageAlt: "Chelsea boots", instagramUrl: instagram },
  { id: "chelsea-matte-suede", name: "Matte Black Suede Chelsea Boots", category: "Premium footwear", sizes: "Ask us", note: "Matte suede · classic slip-on", image: "/products/ig-chelsea-suede.jpg", imageAlt: "Matte black suede Chelsea boots", instagramUrl: instagram },
  { id: "cow-leather-chelsea", name: "Premium Black Chelsea Boots", category: "Premium footwear", price: 1999, original: 3000, sizes: "40–46", note: "100% genuine cow leather · 6-month warranty", image: "/products/ig-chelsea-leather.jpg", imageAlt: "Premium black leather Chelsea boots", instagramUrl: instagram },
  { id: "hoodie", name: "Premium Minimal Hoodie", category: "Essentials", sizes: "Ask us", note: "Relaxed fit · streetwear style", image: "/products/ig-hoodie.jpg", imageAlt: "Premium minimal hoodie", instagramUrl: instagram },
  { id: "single-sole-one", name: "Single-sole Casual Shoes · Style 1", category: "Footwear", sizes: "Ask us", note: "Casual style for men & women", image: "/products/ig-shoe-casual.jpg", imageAlt: "Single-sole casual shoe style one", instagramUrl: instagram },
  { id: "single-sole-two", name: "Single-sole Casual Shoes · Style 2", category: "Footwear", sizes: "Ask us", note: "Casual style for men & women", image: "/products/ig-single-sole.jpg", imageAlt: "Single-sole casual shoe style two", instagramUrl: instagram },
];

const categories = ["All", "Footwear", "Denim", "Essentials", "Premium footwear"];
const money = (amount: number) => "৳" + amount.toLocaleString("en-BD");

function ChevronUp() {
  return <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none"><path d="m3.5 10 4.5-4 4.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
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
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Turquoise home">Turquoise<sup>®</sup></a>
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
          <div className="service-ticker" aria-label="Footwear, denim, essentials, nationwide delivery, easy exchange">
            <div className="ticker-track">{Array.from({ length: 4 }, (_, row) => <div className="ticker-group" key={row} aria-hidden={row > 0}>{["Footwear", "Denim", "Everyday essentials", "Nationwide delivery", "Easy exchange"].map((item) => <span className="ticker-item" key={`${row}-${item}`}>{item}</span>)}</div>)}</div>
          </div>
          <h1>Good style,<br /><span className="serif-italic">your way.</span></h1>
          <p className="hero-subtitle">Everyday pieces, thoughtfully chosen. Find your next favourite at Turquoise Bangladesh.</p>
          <div className="hero-ctas">
            <a className="button-primary" href="#collection">Shop the edit <span aria-hidden="true">↗</span></a>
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
            <a className="instagram-product-link" href={product.instagramUrl} target="_blank" rel="noreferrer">{product.instagramLinkType === "post" ? "See full post & photos on Instagram" : "Browse Turquoise on Instagram"} ↗</a>
            {product.price ? <button className="add-button" onClick={() => { add(product.id); setCartOpen(true); }}>Add to bag <span aria-hidden="true">＋</span></button> : <a className="add-button" href={`${instagram}direct/inbox/`} target="_blank" rel="noreferrer">Ask for price & sizes <span aria-hidden="true">↗</span></a>}
          </article>)}
        </div>
        <p className="catalog-note">Each colour and style has its own card. Open its Instagram post to browse the complete photo carousel. Message us to confirm size and availability before ordering.</p>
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
            <div><b>{product.name}</b><small>{product.note} · Available sizes: {product.sizes}</small><select aria-label={`Choose size for ${product.name}`} value={selectedSizes[product.id] || ""} onChange={(event) => setSelectedSizes({ ...selectedSizes, [product.id]: event.target.value })}><option value="">Choose size</option>{(product.category === "Essentials" ? ["S", "M", "L", "XL", "XXL"] : product.category === "Denim" ? ["30", "32", "34", "36", "38"] : ["40", "41", "42", "43", "44", "45", "46"]).map((size) => <option key={size}>{size}</option>)}</select><strong>{money(product.price || 0)}</strong></div>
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
