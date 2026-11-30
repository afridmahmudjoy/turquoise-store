"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

type Product = { id: string; name: string; category: string; price: number; original: number; sizes: string; note: string; image: string; imageAlt: string };
const products: Product[] = [
  { id: "sports-shoes", name: "Sports Shoes", category: "Footwear", price: 1300, original: 2600, sizes: "40–44", note: "REDTAPE · White / Grey", image: "/products/sports-shoes.jpg", imageAlt: "White and grey REDTAPE sports shoe from Turquoise's Instagram" },
  { id: "henley", name: "Henley T-shirts", category: "Essentials", price: 350, original: 700, sizes: "S–XXL", note: "Long sleeve · Maroon", image: "/products/henley.jpg", imageAlt: "Maroon long-sleeve Henley shirt from Turquoise's Instagram" },
  { id: "straight-jeans", name: "Straight-cut Jeans", category: "Denim", price: 800, original: 1600, sizes: "30–38", note: "Black, light blue & white", image: "/products/jeans.jpg", imageAlt: "Straight-leg jeans in black, light blue and white from Turquoise's Instagram" },
  { id: "chelsea", name: "Chelsea Boots", category: "Footwear", price: 1200, original: 2400, sizes: "40–44", note: "A timeless wardrobe staple", image: "/products/chelsea.jpg", imageAlt: "Black Chelsea boot from Turquoise's Instagram" },
  { id: "cow-leather-chelsea", name: "Cow-leather Chelsea Boots", category: "Premium footwear", price: 2000, original: 4000, sizes: "40–44", note: "Genuine cow leather", image: "/products/cow-leather-chelsea.jpg", imageAlt: "Black genuine cow-leather Chelsea boots from Turquoise's Instagram" },
];
const categories = ["All", "Footwear", "Denim", "Essentials", "Premium footwear"];
const money = (amount: number) => "৳" + amount.toLocaleString("en-BD");

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", deliveryZone: "", payment: "Cash on Delivery" });
  const [copied, setCopied] = useState(false);

  const visibleProducts = useMemo(() => activeCategory === "All" ? products : products.filter(p => p.category === activeCategory), [activeCategory]);
  const cartItems = products.filter(p => cart[p.id]);
  const subtotal = cartItems.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const cardTotal = Math.round(subtotal * 0.95 * 100) / 100;
  const delivery = customer.deliveryZone === "Inside Dhaka" ? 70 : 100;
  const total = (customer.payment === "Online card payment" ? cardTotal : subtotal) + (customer.deliveryZone ? delivery : 0);

  function add(id: string) { setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 })); }
  function change(id: string, amount: number) { setCart(old => { const next = { ...old, [id]: (old[id] || 0) + amount }; if (next[id] <= 0) delete next[id]; return next; }); }
  const orderText = [
    "Hello TURQUOISE! I'd like to place an order:",
    ...cartItems.map(p => `• ${p.name} | Size: ${selectedSizes[p.id] || "Not selected"} | Qty: ${cart[p.id]} | ${money(p.price * cart[p.id])}`),
    `Subtotal: ${money(subtotal)}`,
    customer.deliveryZone ? `Delivery (${customer.deliveryZone}): ${money(delivery)}` : "Delivery area: To be confirmed",
    customer.payment === "Online card payment" ? `Payment: Online card to be arranged with Turquoise (5% discount: -${money(subtotal - cardTotal)})` : "Payment: Cash on Delivery",
    customer.deliveryZone ? `Estimated total: ${money(total)}` : "Estimated total: To be confirmed after delivery area selection",
    `Customer: ${customer.name}`, `Phone: ${customer.phone}`, `Address: ${customer.address}`,
    "Please confirm availability and the final delivery charge."
  ].join("\n");

  async function copyOrder() {
    try { await navigator.clipboard.writeText(orderText); setCopied(true); }
    catch { setCopied(false); }
  }

  return (
    <main>
      <div className="announcement">50% OFF selected styles · Nationwide delivery across Bangladesh</div>
      <header className="header">
        <a className="wordmark" href="#" aria-label="Turquoise home">TURQUOISE<span>®</span><small>STYLE, MADE YOURS</small></a>
        <nav><a href="#collection">Shop</a><a href="#why-us">Why Turquoise</a><a href="#help">Help & policies</a></nav>
        <button className="bag-button" onClick={() => setCartOpen(true)}>Bag <span>{Object.values(cart).reduce((a,b)=>a+b,0)}</span></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE TURQUOISE EDIT · BANGLADESH</p>
          <h1>Good style.<br/><em>Every day.</em></h1>
          <p className="hero-description">Thoughtful everyday picks, from easy essentials to shoes that finish the look. Find your next favourite.</p>
          <a className="primary-button" href="#collection">Explore the collection <span>↗</span></a>
          <div className="hero-footnote"><span>01 / EVERYDAY STYLE</span><span>DELIVERING NATIONWIDE</span></div>
        </div>
        <div className="hero-art" aria-label="Turquoise brand artwork">
          <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
          <div className="art-disc"><span>T</span></div>
          <div className="art-caption">THE NEW<br/>EVERYDAY</div>
          <div className="art-stamp">TQ<br/>BD</div>
        </div>
      </section>

      <section className="trust-strip"><div><b>50%</b><span>OFF listed styles</span></div><div><b>৳70</b><span>Dhaka delivery</span></div><div><b>7 DAYS</b><span>Easy exchange</span></div><div><b>5% EXTRA</b><span>Card discount arranged with Turquoise</span></div></section>

      <section className="collection section" id="collection">
        <div className="section-heading"><div><p className="eyebrow">CURATED FOR YOUR EVERYDAY</p><h2>Find your <em>fit.</em></h2></div><p>Explore the styles currently available at Turquoise.</p></div>
        <div className="filters" aria-label="Filter products">{categories.map(category => <button key={category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
        <div className="product-grid">
          {visibleProducts.map((product, index) => <article className="product-card" key={product.id}>
            <div className={"product-art product-art-" + index}><Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 560px) 45vw, (max-width: 900px) 40vw, 24vw" className="product-photo"/><span className="sale-tag">50% OFF</span><span className="art-index">TQ / 0{products.indexOf(product)+1}</span></div>
            <div className="product-info"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3><p className="sizes">Sizes: {product.sizes}</p></div><div className="price-block"><strong>{money(product.price)}</strong><del>{money(product.original)}</del></div></div>
            <p className="product-note">{product.note}</p>
            <button className="add-button" onClick={() => { add(product.id); setCartOpen(true); }}>Add to bag <span>＋</span></button>
          </article>)}
        </div>
        <p className="catalog-note">Photos are from Turquoise’s Instagram. Message us to confirm the exact colour, size and availability before ordering.</p>
      </section>

      <section className="promo-band" id="why-us"><div><p className="eyebrow">A LITTLE MORE VALUE</p><h2>More reasons<br/><em>to say yes.</em></h2></div><div className="promo-points"><p><b>50% off</b><span>Current listed styles</span></p><p><b>Extra 5% off</b><span>Card payment arranged with Turquoise</span></p><p><b>7-day exchange</b><span>Both-way delivery paid by Turquoise</span></p></div></section>

      <section className="delivery section"><div><p className="eyebrow">FROM US TO YOU</p><h2>Delivered<br/><em>to your door.</em></h2></div><div className="delivery-cards"><div><span>01 / DHAKA</span><strong>৳70</strong><p>Delivery inside Dhaka</p></div><div><span>02 / OUTSIDE DHAKA</span><strong>৳100</strong><p>Delivery across Bangladesh</p></div><div><span>03 / PAYMENT</span><strong>COD</strong><p>Cash on Delivery available</p></div></div></section>

      <footer id="help"><div className="footer-top"><a className="wordmark footer-mark" href="#">TURQUOISE<span>®</span><small>STYLE, MADE YOURS</small></a><p>Everyday style, thoughtfully chosen.<br/>Made for the way you move.</p><div className="social-links"><a href="https://www.instagram.com/turquoise_official_bd/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/share/1AEGd9kFDD/" target="_blank" rel="noreferrer">Facebook ↗</a></div></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} TURQUOISE BANGLADESH</span><span>Nationwide delivery · 7-day exchange</span></div></footer>

      {cartOpen && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setCartOpen(false); }}><aside className="drawer"><div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Your bag <span>({cartItems.length})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)}>×</button></div>
        {cartItems.length === 0 ? <p className="empty-bag">Your bag is waiting for something good.</p> : <div className="bag-lines">{cartItems.map(p => <div className="bag-line" key={p.id}><div><b>{p.name}</b><small>Available sizes: {p.sizes}</small><select aria-label={"Choose size for " + p.name} value={selectedSizes[p.id] || ""} onChange={e=>setSelectedSizes({...selectedSizes,[p.id]:e.target.value})}><option value="">Choose size</option>{(p.id === "henley" ? ["S","M","L","XL","XXL"] : p.id === "straight-jeans" ? ["30","32","34","36","38"] : ["40","41","42","43","44"]).map(size=><option key={size}>{size}</option>)}</select><strong>{money(p.price)}</strong></div><div className="quantity"><button onClick={() => change(p.id,-1)}>−</button><span>{cart[p.id]}</span><button onClick={() => change(p.id,1)}>＋</button></div></div>)}</div>}
        <div className="drawer-total"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Delivery is calculated at checkout. Online card payments receive an extra 5% discount.</small><button className="primary-button full" disabled={!cartItems.length} onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>Continue to checkout ↗</button></div>
      </aside></div>}

      {checkoutOpen && <div className="overlay" onMouseDown={e => { if (e.target === e.currentTarget) setCheckoutOpen(false); }}><section className="checkout-modal"><div className="drawer-head"><div><p className="eyebrow">ALMOST YOURS</p><h2>Order details</h2></div><button className="close-button" onClick={() => setCheckoutOpen(false)}>×</button></div>
        <div className="form-grid"><label>Full name<input value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})} placeholder="Your name"/></label><label>Phone number<input value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value})} placeholder="01XXXXXXXXX"/></label><label className="wide">Full delivery address<input value={customer.address} onChange={e=>setCustomer({...customer,address:e.target.value})} placeholder="House, road, area, district"/></label><label className="wide">Delivery area<select value={customer.deliveryZone} onChange={e=>setCustomer({...customer,deliveryZone:e.target.value})}><option value="">Choose delivery area</option><option>Inside Dhaka</option><option>Outside Dhaka</option></select></label><label className="wide">Payment method<select value={customer.payment} onChange={e=>setCustomer({...customer,payment:e.target.value})}><option>Cash on Delivery</option><option value="Online card payment">Online card · arrange with Turquoise</option></select></label></div>
        <div className="checkout-summary"><div><span>Items subtotal</span><b>{money(subtotal)}</b></div>{customer.payment === "Online card payment" && <div><span>Extra 5% card discount</span><b>−{money(subtotal-cardTotal)}</b></div>}<div><span>Estimated delivery</span><b>{customer.deliveryZone ? money(delivery) : "Choose area"}</b></div><div className="grand-total"><span>Estimated total</span><b>{customer.deliveryZone ? money(total) : "—"}</b></div></div>
        <p className="checkout-disclaimer">This page prepares your order details but does not submit an order or process payment. If you choose card, Turquoise will confirm how to pay and apply the extra 5% discount in Instagram chat. Sizes, stock and delivery are confirmed before the order is final.</p>
        <button className="primary-button full" disabled={!customer.name.trim() || !customer.phone.trim() || !customer.address.trim() || !customer.deliveryZone || !cartItems.length || cartItems.some(p => !selectedSizes[p.id])} onClick={copyOrder}>{copied ? "Order details copied ✓" : "Copy order details"}</button>
        <a className="social-order" href="https://www.instagram.com/turquoise_official_bd/" target="_blank" rel="noreferrer">Then message Turquoise on Instagram ↗</a>
      </section></div>}
    </main>
  );
}
