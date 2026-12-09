"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";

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
const whatsappBusinessNumber = "8801815699554";
const instagramInbox = "https://www.instagram.com/direct/inbox/";
const deliveryRates = { insideDhaka: 70, outsideDhaka: 120 };
const products: Product[] = [
  { id: "chunky-chelsea-boots-black-dec-2026", name: "Chunky Chelsea Boots · Black", category: "Premium footwear", price: 1950, original: 3900, sizes: "40–44", note: "100% genuine leather · 2-inch elevated heel · easy slip-on", image: "/products/chunky-chelsea-boots-black.jpg", imageAlt: "Black genuine leather chunky Chelsea boots with an elevated sole", instagramPostUrl: "https://www.instagram.com/p/DgdgVshkyLz/" },
  { id: "chunky-leather-loafers-black-dec-2026", name: "Chunky Leather Loafers · Black", category: "Premium footwear", price: 1690, original: 3380, sizes: "40–44", note: "100% genuine leather · 2-inch elevated heel · smart-casual to formal", image: "/products/chunky-leather-loafers-black.jpg", imageAlt: "Black genuine leather chunky loafers with an elevated sole", instagramPostUrl: "https://www.instagram.com/p/DgcW2pXkrif/" },
  { id: "italian-cuban-chelsea-1", name: "Italian-Cuban Chelsea Boots · Style 1", category: "Footwear", price: 2190, original: 4380, sizes: "40–44", note: "Genuine leather · Italian Cuban-inspired design · 1-year guarantee", image: "/products/italian-cuban-boot-1.jpg", imageAlt: "Italian-Cuban Chelsea boot from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgaJD0pkgQQ/" },
  { id: "italian-cuban-chelsea-2", name: "Italian-Cuban Chelsea Boots · Style 2", category: "Footwear", price: 2190, original: 4380, sizes: "40–44", note: "Genuine leather · Italian Cuban-inspired design · 1-year guarantee", image: "/products/italian-cuban-boot-2.jpg", imageAlt: "Italian-Cuban Chelsea boot from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgaInfkko88/" },
  { id: "cropped-henley-black", name: "Cropped Henley · Black", category: "Essentials", price: 349, original: 698, sizes: "S–XXL", note: "Long sleeves · V-neck · straight cut", image: "/products/cropped-henley-black.jpg", imageAlt: "Black long-sleeve cropped Henley with a V-neck", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DguN9fzA9ik/" },
  { id: "cropped-henley-off-white", name: "Cropped Henley · Off-white", category: "Essentials", price: 349, original: 698, sizes: "S–XXL", note: "Long sleeves · V-neck · straight cut", image: "/products/cropped-henley-off-white.jpg", imageAlt: "Off-white long-sleeve cropped Henley with a V-neck", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DguN4tJv22T/" },
  { id: "cropped-henley-maroon", name: "Cropped Henley · Maroon", category: "Essentials", price: 349, original: 698, sizes: "S–XXL", note: "Long sleeves · V-neck · straight cut", image: "/products/cropped-henley-maroon.jpg", imageAlt: "Maroon long-sleeve cropped Henley with a V-neck", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DguN2DVN0hp/" },
  { id: "cropped-henley-olive-grey", name: "Cropped Henley · Olive Grey", category: "Essentials", price: 349, original: 698, sizes: "S–XXL", note: "Long sleeves · V-neck · straight cut", image: "/products/cropped-henley-olive-grey.jpg", imageAlt: "Olive Grey long-sleeve cropped Henley with a V-neck", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DguNvN6tvaC/" },
  { id: "hoodie-black-dec-2026", name: "Premium Minimal Hoodie · Black", category: "Essentials", price: 590, original: 1180, sizes: "S–XXL", note: "Minimal design · relaxed fit · everyday comfort", image: "/products/minimal-hoodie-black.jpg", imageAlt: "Black premium minimal hoodie from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgaC0Grkg6M/" },
  { id: "hoodie-white-dec-2026", name: "Premium Minimal Hoodie · White", category: "Essentials", price: 590, original: 1180, sizes: "S–XXL", note: "Minimal design · relaxed fit · everyday comfort", image: "/products/minimal-hoodie-white.jpg", imageAlt: "White premium minimal hoodie from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgZ2QoHkqli/" },
  { id: "lacoste-jeans-ash", name: "Lacoste Denim Jeans · Light Grey / Ash", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Export leftover denim", image: "/products/lacoste-jeans-ash.jpg", imageAlt: "Back pocket and waistband of the light grey / ash Lacoste denim jeans", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrPIwIkjF0/" },
  { id: "lacoste-jeans-black", name: "Lacoste Denim Jeans · Black", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Export leftover denim", image: "/products/lacoste-jeans-black.jpg", imageAlt: "Back pocket and waistband of the black Lacoste denim jeans", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNfqLErBU/" },
  { id: "lacoste-jeans-light-blue", name: "Lacoste Denim Jeans · Light Blue", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Export leftover denim", image: "/products/lacoste-jeans-light-blue.jpg", imageAlt: "Back pocket and waistband of the light blue Lacoste denim jeans", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNZXmkvSI/" },
  { id: "lacoste-jeans-medium-blue", name: "Lacoste Denim Jeans · Medium Blue", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Export leftover denim", image: "/products/lacoste-jeans-medium-blue.jpg", imageAlt: "Back pocket and waistband of the medium blue Lacoste denim jeans", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNUG4En10/" },
  { id: "lacoste-jeans-off-white", name: "Lacoste Denim Jeans · Off-white", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Export leftover denim", image: "/products/lacoste-jeans-off-white.jpg", imageAlt: "Back pocket and waistband of the off-white Lacoste denim jeans", instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNNN6El4h/" },
  { id: "jeans-grey-dec-2026", name: "Straight-leg Jeans · Grey", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Grey straight-leg denim", image: "/products/straight-jeans-grey.jpg", imageAlt: "Grey straight-leg jeans from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgVg0QIkiFc/" },
  { id: "redtape-sports-white-grey-dec-2026", name: "REDTAPE Sports Shoes · White / Grey", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports · comfort-focused fit", image: "/products/redtape-sports-white-grey.jpg", imageAlt: "White and grey REDTAPE sports shoes from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgUmhKLo8xF/" },
  { id: "sports-navy", name: "REDTAPE Sports Shoes · Navy", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports.jpg", imageAlt: "Navy REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUeIZZo2VP/" },
  { id: "sports-white-grey", name: "REDTAPE Sports Shoes · White / Grey", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-grey.jpg", imageAlt: "White and grey REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUwWReo4tl/" },
  { id: "sports-white-blue", name: "REDTAPE Sports Shoes · White / Light Blue", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-blue.jpg", imageAlt: "White and light blue REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUilnqo2la/" },
  { id: "sports-white-aqua", name: "REDTAPE Sports Shoes · White / Aqua", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-aqua.jpg", imageAlt: "White and aqua REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUiA3mox7-/" },
  { id: "sports-white-black", name: "REDTAPE Sports Shoes · White / Black", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-black.jpg", imageAlt: "White and black REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUhACLI9QR/" },
  { id: "redtape-casual-white", name: "REDTAPE Casual Shoes · White", category: "Footwear", price: 1299, original: 2598, sizes: "40–45", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-casual.jpg", imageAlt: "White REDTAPE casual shoes", instagramPostUrl: "https://www.instagram.com/p/DgUn2dhI0LR/" },
  { id: "redtape-casual-mix", name: "REDTAPE Casual Shoes · White / Black / Grey", category: "Footwear", price: 1299, original: 2598, sizes: "40–45", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-mix.jpg", imageAlt: "White, black and grey REDTAPE casual shoes", instagramPostUrl: "https://www.instagram.com/p/DgUm-W3I9FP/" },
  { id: "jeans-washed-black", name: "Straight-leg Jeans · Black Washed", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-washed.jpg", imageAlt: "Black washed straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWtER6o-ew/" },
  { id: "jeans-black", name: "Straight-leg Jeans · Solid Black", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-black.jpg", imageAlt: "Solid black straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWt0SMI2_G/" },
  { id: "jeans-white", name: "Straight-leg Jeans · Solid White", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-white.jpg", imageAlt: "Solid white straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWuTykI_n3/" },
  { id: "jeans-light-blue", name: "Straight-leg Jeans · Light Blue", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Straight cut", image: "/products/ig-jeans-blue.jpg", imageAlt: "Light blue straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWsk0Cox91/" },
  { id: "henley-maroon", name: "Long-sleeve Henley · Maroon", category: "Essentials", price: 349, original: 698, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-maroon.jpg", imageAlt: "Maroon long-sleeve Henley T-shirt", instagramPostUrl: "https://www.instagram.com/p/DgWyyRpo0Hl/" },
  { id: "henley-chocolate", name: "Long-sleeve Henley · Chocolate", category: "Essentials", price: 349, original: 698, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-chocolate.jpg", imageAlt: "Chocolate long-sleeve Henley T-shirt", instagramPostUrl: "https://www.instagram.com/p/DgWyrV2o3-B/" },
  { id: "henley-black", name: "Long-sleeve Henley · Black", category: "Essentials", price: 349, original: 698, sizes: "S–XXL", note: "Long-sleeve Henley T-shirt", image: "/products/ig-henley-black.jpg", imageAlt: "Black long-sleeve Henley T-shirt", instagramPostUrl: "https://www.instagram.com/p/DgWxqqeIzg0/" },
  { id: "chelsea", name: "Chelsea Boots", category: "Footwear", price: 1199, original: 2398, sizes: "40–44", note: "Classic Chelsea style", image: "/products/ig-shoe-wingtip.jpg", imageAlt: "Chelsea boots", instagramPostUrl: "https://www.instagram.com/p/DgUvj2oo4EQ/" },
  { id: "chelsea-matte-suede", name: "Matte Black Suede Chelsea Boots", category: "Premium footwear", price: 1199, original: 2398, sizes: "40–45", note: "Matte suede · classic slip-on", image: "/products/ig-chelsea-suede.jpg", imageAlt: "Matte black suede Chelsea boots", instagramPostUrl: "https://www.instagram.com/p/DgVZUl1kkTO/" },
  { id: "cow-leather-chelsea", name: "Premium Black Chelsea Boots", category: "Premium footwear", price: 1999, original: 3998, sizes: "40–46", note: "100% genuine cow leather · 6-month warranty", image: "/products/ig-chelsea-leather.jpg", imageAlt: "Premium black leather Chelsea boots", instagramPostUrl: "https://www.instagram.com/p/DgUSp_wozpx/" },
  { id: "hoodie", name: "Premium Minimal Hoodie", category: "Essentials", price: 599, original: 1198, sizes: "S–XXL", note: "Relaxed fit · streetwear style", image: "/products/ig-hoodie.jpg", imageAlt: "Premium minimal hoodie", instagramPostUrl: "https://www.instagram.com/p/DgU0JWroxFO/" },
  { id: "single-sole-one", name: "Single-sole Casual Shoes · Style 1", category: "Footwear", price: 249, original: 498, sizes: "40–45", note: "Casual style for men & women", image: "/products/ig-shoe-casual.jpg", imageAlt: "Single-sole casual shoe style one", instagramPostUrl: "https://www.instagram.com/p/DgUucBiI9ov/" },
  { id: "single-sole-two", name: "Single-sole Casual Shoes · Style 2", category: "Footwear", price: 249, original: 498, sizes: "40–45", note: "Casual style for men & women", image: "/products/ig-single-sole.jpg", imageAlt: "Single-sole casual shoe style two", instagramPostUrl: "https://www.instagram.com/p/DgUuUsTo7cH/" },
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
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    const stops = [[0, 76, 48], [0.08, 82, 66], [0.4, 90, 90], [0.87, 145, 115], [1.43, 230, 160], [1.8, 340, 220]];
    const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const white = [255, 255, 255];
    const statementAccent = [63, 124, 255];
    const statementFinal = [16, 33, 61];
    const statementLetters = Array.from(document.querySelectorAll<HTMLElement>(".statement-letter"));
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight || 1;
      const q = window.scrollY / viewportHeight;
      let width = stops[0][1];
      let height = stops[0][2];
      for (let i = 0; i < stops.length - 1; i++) {
        const left = stops[i];
        const right = stops[i + 1];
        if (q >= left[0] && q <= right[0]) {
          const progress = (q - left[0]) / (right[0] - left[0]);
          width = mix(left[1], right[1], progress);
          height = mix(left[2], right[2], progress);
          break;
        }
        if (q > stops[stops.length - 1][0]) {
          width = stops[stops.length - 1][1];
          height = stops[stops.length - 1][2];
        }
      }
      const intro = reducedMotion ? 1 : smooth(performance.now() / 900);
      glow.style.setProperty("--bowl-width", `${mix(0, width, intro)}vw`);
      glow.style.setProperty("--bowl-height", `${mix(0, height, intro)}vh`);
      glow.style.setProperty("--bowl-opacity", String(1 - smooth((q - 3.05) / 0.55)));

      const statementSection = document.querySelector<HTMLElement>(".bowl-statement");
      const statementBounds = statementSection?.getBoundingClientRect();
      const statementRange = Math.max((statementBounds?.height ?? viewportHeight) - viewportHeight, 1);
      const statementProgress = reducedMotion ? 1 : clamp(-(statementBounds?.top ?? 0) / statementRange);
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
    };

    const scheduleUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    }), { threshold: 0.08, rootMargin: "-4% 0px -8% 0px" });
    document.documentElement.classList.add("reveal-ready");
    const observeReveals = (root: ParentNode) => root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((target) => observer.observe(target));
    observeReveals(document);
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => {
      if (node instanceof HTMLElement) {
        if (node.matches("[data-reveal]")) observer.observe(node);
        observeReveals(node);
      }
    })));
    mutations.observe(document.querySelector("#collection .product-grid") ?? document.body, { childList: true });
    return () => { observer.disconnect(); mutations.disconnect(); document.documentElement.classList.remove("reveal-ready"); };
  }, []);

  return <div ref={glowRef} className="bowl-glow" aria-hidden="true" />;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const offerCloseRef = useRef<HTMLButtonElement>(null);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", deliveryZone: "", payment: "Cash on Delivery" });
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [suggestion, setSuggestion] = useState({ product: "", details: "", method: "email", contact: "" });
  const [suggestionHref, setSuggestionHref] = useState("");

  useEffect(() => {
    const dismissed = window.sessionStorage.getItem("turquoise-offer-dismissed");
    if (!dismissed) setOfferOpen(true);
  }, []);

  function closeOffer() {
    window.sessionStorage.setItem("turquoise-offer-dismissed", "1");
    setOfferOpen(false);
  }

  useEffect(() => {
    if (!offerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    offerCloseRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOffer();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [offerOpen]);

  const visibleProducts = useMemo(() => activeCategory === "All" ? products : products.filter((product) => product.category === activeCategory), [activeCategory]);
  const cartItems = products.filter((product) => cart[product.id]);
  const cartQuantity = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const subtotal = cartItems.reduce((sum, product) => sum + (product.price || 0) * cart[product.id], 0);
  const cardTotal = Math.round(subtotal * 0.95);
  const delivery = customer.deliveryZone === "Inside Dhaka" ? deliveryRates.insideDhaka : deliveryRates.outsideDhaka;
  const total = (customer.payment === "Visa card" ? cardTotal : subtotal) + (customer.deliveryZone ? delivery : 0);
  const orderRequirements: string[] = [];
  if (!cartItems.length) orderRequirements.push("add an item to your bag");
  if (!customer.name.trim()) orderRequirements.push("enter your name");
  if (!customer.phone.trim()) orderRequirements.push("enter your phone number");
  if (!customer.address.trim()) orderRequirements.push("enter your delivery address");
  if (!customer.deliveryZone) orderRequirements.push("choose your delivery area");
  if (cartItems.length && cartItems.some((product) => !selectedSizes[product.id])) orderRequirements.push("choose a size for every item");
  const canCopyOrder = orderRequirements.length === 0;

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
    `Payment method: ${customer.payment}${customer.payment === "Visa card" ? ` (5% discount: -${money(subtotal - cardTotal)}; arrange payment with Turquoise)` : customer.payment === "bKash" || customer.payment === "Nagad" ? " (arrange payment with Turquoise)" : ""}`,
    customer.deliveryZone ? `Estimated total: ${money(total)}` : "Estimated total: To be confirmed after delivery area selection",
    `Customer: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    "Please confirm availability and the final delivery charge.",
  ].join("\n");

  async function copyOrder() {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(orderText);
        success = true;
      }
    } catch { /* Try the browser's selection-based copy fallback below. */ }

    if (!success) {
      const helper = document.createElement("textarea");
      helper.value = orderText;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      helper.style.pointerEvents = "none";
      document.body.appendChild(helper);
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      try { success = document.execCommand("copy"); } catch { success = false; }
      helper.remove();
    }

    setCopied(success);
    setCopyFailed(!success);
  }

  function prepareSuggestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const methodLabel = suggestion.method === "whatsapp" ? "WhatsApp" : suggestion.method === "instagram" ? "Instagram" : "email";
    const message = [
      "Hello TURQUOISE! I'd like to suggest a product:",
      `Product idea: ${suggestion.product.trim()}`,
      suggestion.details.trim() ? `Details: ${suggestion.details.trim()}` : "",
      `Please contact me via ${methodLabel}: ${suggestion.contact.trim()}`,
      "I agree to be contacted about this product suggestion.",
    ].filter(Boolean).join("\n");
    setSuggestionHref(`https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(message)}`);
  }

  function updateSuggestionMethod(method: string) {
    setSuggestion((current) => ({ ...current, method, contact: "" }));
    setSuggestionHref("");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <main>
      <BowlAtmosphere />
      {offerOpen && <div className="offer-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) closeOffer(); }} onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const focusable = event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled])");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }}>
        <section className="offer-modal" role="dialog" aria-modal="true" aria-labelledby="offer-title" aria-describedby="offer-description">
          <button ref={offerCloseRef} className="offer-close" onClick={closeOffer} aria-label="Close offer">×</button>
          <p className="offer-kicker"><span aria-hidden="true">✳</span> A LITTLE TURQUOISE EXTRA</p>
          <h2 id="offer-title">Flat <span>50% OFF</span></h2>
          <p id="offer-description">Everything in the collection is half price.</p>
          <button className="offer-enter" onClick={closeOffer}>Enter TURQUOISE <span aria-hidden="true">↗</span></button>
        </section>
      </div>}
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Turquoise home"><Image className="wordmark-mark" src="/turquoise-logo.jpg" alt="" width={34} height={34} /><Image className="wordmark-type" src="/turquoise-wordmark.png" alt="TURQUOISE" width={128} height={20} unoptimized /><sup>®</sup></a>
        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#collection">Shop</a><a href="#suggestions">Suggest a product</a><a href="#delivery">Delivery</a><a href="#about">About</a>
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
          <a href="#suggestions" onClick={closeMenu}>Suggest a product</a>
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
          <div className="hero-kicker"><span className="turquoise-mark" aria-hidden="true"><i /><i /></span>EVERYDAY STYLE · BANGLADESH</div>
          <h1>Wear Bold,<br /><span className="serif-italic hero-brand-line">Wear <span className="brand-wordmark" role="img" aria-label="TURQUOISE" />.</span></h1>
          <p className="hero-trust">Everyday pieces, thoughtfully chosen.</p>
          <p className="hero-subtitle">Thoughtful footwear, denim and essentials, picked for the way you live.</p>
          <div className="hero-ctas">
            <a className="button-primary hero-button" href="#collection">Shop the edit <span aria-hidden="true">↗</span></a>
            <a className="social-cta" href={instagram} target="_blank" rel="noreferrer">
              <span className="instagram-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.2" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.7" /><circle cx="17.7" cy="6.5" r="1.1" fill="currentColor" /></svg></span>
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
        <div className="feature-image feature-logo" data-reveal><div className="feature-logo-badge"><Image src="/turquoise-logo.jpg" alt="Turquoise Bangladesh brand logo" fill sizes="(max-width: 810px) 100vw, 42vw" unoptimized priority={false} /></div></div>
      </section>

      <section className="trust-section" aria-label="Turquoise shopping details">
        <p className="trust-label" data-reveal>A little more ease, with every order.</p>
        <div className="trust-marquee" data-reveal><div className="trust-track">{Array.from({ length: 4 }, (_, row) => <div className="trust-group" key={row} aria-hidden={row > 0}>{["50% OFF EVERYTHING", "CASH ON DELIVERY", "7-DAY EXCHANGE", "DELIVERY ACROSS BANGLADESH"].map((item) => <span className="trust-wordmark" key={`${row}-${item}`}>{item}<i>·</i></span>)}</div>)}</div></div>
      </section>

      <section className="collection section" id="collection">
        <div className="section-heading" data-reveal><div><p className="eyebrow">CURATED FOR YOUR EVERYDAY</p><h2>Find your <span className="serif-italic">fit.</span></h2></div><p>Explore the styles currently available at Turquoise.</p></div>
        <div className="filters" aria-label="Filter products" data-reveal>{categories.map((category) => <button key={category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
        <p className="fit-help" data-reveal>Size ranges are shown on each style. Need help choosing a fit? <a href={instagramInbox} target="_blank" rel="noreferrer">Ask us on Instagram ↗</a></p>
        <div className="product-grid">
          {visibleProducts.map((product) => <article className={`product-card${product.id.startsWith("chunky-") ? " product-card-featured-footwear" : ""}`} data-reveal key={product.id}>
            <div className="product-art"><Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 560px) 45vw, (max-width: 900px) 40vw, 24vw" className="product-photo"/>{product.price && product.original && <span className="sale-tag">{Math.round((1 - product.price / product.original) * 100)}% OFF</span>}</div>
            <div className="product-info"><div><p className="product-category">{product.category}</p><h3>{product.name}</h3><p className="sizes">Sizes: {product.sizes}</p></div><div className="price-block">{product.price ? <><strong>{money(product.price)}</strong>{product.original && <del>{money(product.original)}</del>}</> : <strong>Ask for price</strong>}</div></div>
            <p className="product-note">{product.note}</p>
            {product.instagramPostUrl && <a className="instagram-product-link" href={product.instagramPostUrl} target="_blank" rel="noreferrer">See product post & photos on Instagram ↗</a>}
            {product.price ? <button className="add-button" onClick={() => { add(product.id); setCartOpen(true); }}>Add to bag <span aria-hidden="true">＋</span></button> : <a className="add-button" href={instagramInbox} target="_blank" rel="noreferrer">Ask for price & sizes <span aria-hidden="true">↗</span></a>}
          </article>)}
        </div>
        <p className="catalog-note" data-reveal>Each colour and style has its own card. Links open the product post and its photo carousel where available. Sizes and stock are confirmed by the Turquoise team before your order is final. Message us for more photos or fit help.</p>
      </section>

      <section className="suggestions-section section" id="suggestions" aria-labelledby="suggestions-title">
        <div className="suggestion-layout">
          <div className="suggestion-intro" data-reveal>
            <p className="eyebrow">SHAPE WHAT COMES NEXT</p>
            <h2 id="suggestions-title">What should we <span className="serif-italic">make room for?</span></h2>
            <p className="suggestion-lede">Have a product in mind? Tell us what you would love to see from TURQUOISE.</p>
            <div className="suggestion-promise"><span>01</span><p>If it joins the collection, we will reach out using your preferred contact details.</p></div>
          </div>
          <form className="suggestion-form" onSubmit={prepareSuggestion} data-reveal>
            <label className="suggestion-field">Product idea<input name="product" value={suggestion.product} onChange={(event) => { setSuggestion({ ...suggestion, product: event.target.value }); setSuggestionHref(""); }} placeholder="What would you like us to add?" maxLength={120} required /></label>
            <label className="suggestion-field">A little more detail <span>(optional)</span><textarea name="details" value={suggestion.details} onChange={(event) => { setSuggestion({ ...suggestion, details: event.target.value }); setSuggestionHref(""); }} placeholder="Style, colour, material or anything else…" maxLength={500} rows={3} /></label>
            <div className="suggestion-contact-grid">
              <label className="suggestion-field">Preferred reminder method<select name="method" value={suggestion.method} onChange={(event) => updateSuggestionMethod(event.target.value)}><option value="email">Email</option><option value="whatsapp">WhatsApp</option><option value="instagram">Instagram</option></select></label>
              <label className="suggestion-field">{suggestion.method === "whatsapp" ? "WhatsApp number" : suggestion.method === "instagram" ? "Instagram username" : "Email address"}<input name="contact" type={suggestion.method === "email" ? "email" : suggestion.method === "whatsapp" ? "tel" : "text"} value={suggestion.contact} onChange={(event) => { setSuggestion({ ...suggestion, contact: event.target.value }); setSuggestionHref(""); }} placeholder={suggestion.method === "whatsapp" ? "+880 1XXXXXXXXX" : suggestion.method === "instagram" ? "@yourusername" : "you@example.com"} maxLength={120} required /></label>
            </div>
            <label className="suggestion-consent"><input type="checkbox" required /><span>I agree that TURQUOISE may contact me about this product suggestion using the details above.</span></label>
            <button className="button-primary suggestion-submit" type="submit">Prepare my suggestion <span aria-hidden="true">↗</span></button>
            <p className="suggestion-privacy">Your request is prepared as a WhatsApp message to TURQUOISE. It is only sent when you open WhatsApp and tap Send.</p>
            {suggestionHref && <div className="suggestion-ready" role="status" aria-live="polite"><strong>Your suggestion is ready.</strong><p>Open WhatsApp and send the message to finish. We will receive your idea and preferred reminder contact in our business inbox.</p><a href={suggestionHref} target="_blank" rel="noreferrer">Open WhatsApp & send suggestion <span aria-hidden="true">↗</span></a></div>}
          </form>
        </div>
      </section>

      <section className="brand-note" id="about">
        <p className="eyebrow" data-reveal>STYLE, MADE YOURS</p>
        <h2 data-reveal>The pieces you reach for,<br /><span className="serif-italic">again and again.</span></h2>
        <a data-reveal href={instagram} target="_blank" rel="noreferrer" className="text-link">Follow the Turquoise edit <span aria-hidden="true">↗</span></a>
      </section>

      <section className="delivery-section section" id="delivery">
        <div className="section-heading delivery-heading" data-reveal><div><p className="eyebrow">FROM US TO YOU</p><h2>Delivered<br /><span className="serif-italic">to your door.</span></h2></div><p>Choose your area at checkout to see the delivery estimate.</p></div>
        <div className="delivery-cards">
          <article data-reveal><span>01 / DHAKA</span><strong>{money(deliveryRates.insideDhaka)}</strong><p>Delivery inside Dhaka</p></article>
          <article data-reveal><span>02 / OUTSIDE DHAKA</span><strong>{money(deliveryRates.outsideDhaka)}</strong><p>Delivery across Bangladesh</p></article>
          <article className="payment-card" data-reveal><span>03 / PAYMENT OPTIONS</span><strong>Choose your way to pay</strong><div className="payment-methods" aria-label="Accepted payment methods"><span>Cash on Delivery</span><span>bKash</span><span>Nagad</span><span>Visa card</span></div><p>Cash on Delivery is paid to the courier. For bKash, Nagad, or Visa, wait for Turquoise to confirm your order and send payment instructions in Instagram chat. No payment is taken on this website. Visa card orders receive an extra 5% discount.</p></article>
        </div>
      </section>

      <section className="exchange-section" id="exchange">
        <div data-reveal><p className="eyebrow">A BETTER FIT, WITHOUT THE FUSS</p><h2>7-day<br /><span className="serif-italic">exchange.</span></h2></div>
        <div className="exchange-detail" data-reveal><span className="exchange-number">07</span><p>Message Turquoise on Instagram with your order details within 7 days of receiving your item. The team will confirm the item-condition requirements and next steps. Turquoise covers both delivery charges for an exchange.</p><a href={instagramInbox} target="_blank" rel="noreferrer" className="text-link">Ask about an exchange <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="faq-section section" id="faq">
        <div className="section-heading" data-reveal><div><p className="eyebrow">GOOD TO KNOW</p><h2>A few <span className="serif-italic">answers.</span></h2></div><p>Need a hand? Message us on Instagram.</p></div>
        <div className="faq-list">
          <details data-reveal><summary>How do I place an order?<span>＋</span></summary><p>Choose styles and sizes, then enter your delivery details. Copy the order summary and send it to Turquoise on Instagram. The team confirms size availability, delivery, and your final total before the order is final.</p></details>
          <details data-reveal><summary>How much is delivery?<span>＋</span></summary><p>Delivery is {money(deliveryRates.insideDhaka)} inside Dhaka and {money(deliveryRates.outsideDhaka)} outside Dhaka. Cash on Delivery is paid to the courier. For bKash, Nagad, or Visa, Turquoise will confirm the payment steps in Instagram after confirming your order.</p></details>
          <details data-reveal><summary>How do bKash, Nagad, and Visa payments work?<span>＋</span></summary><p>Select your preference when preparing the order. Do not send payment yet: Turquoise confirms stock and the final total, then shares payment instructions in Instagram chat. This website does not take payments. Visa card orders receive an extra 5% discount.</p></details>
          <details data-reveal><summary>What is the exchange policy?<span>＋</span></summary><p>Message Turquoise on Instagram with your order details within 7 days of receiving your item. The team will confirm item-condition requirements and the next steps. Turquoise covers both delivery charges for an exchange.</p></details>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-main" data-reveal><div><a className="wordmark footer-wordmark" href="#home"><Image className="wordmark-type" src="/turquoise-wordmark.png" alt="TURQUOISE" width={150} height={24} unoptimized /><sup>®</sup></a><p>Wear Bold, Wear <span className="brand-wordmark footer-brand-wordmark" role="img" aria-label="TURQUOISE" />.<br />Made for the way you move.</p></div><div className="footer-links"><a href="#collection">Shop styles ↗</a><a href="#suggestions">Suggest a product ↗</a><a href={instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/567799846425965" target="_blank" rel="noreferrer">Facebook ↗</a></div></div>
        <div className="footer-bottom" data-reveal><span>© {new Date().getFullYear()} TURQUOISE BANGLADESH</span><span>Nationwide delivery · 7-day exchange</span></div>
      </footer>

      {cartOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="bag-title">
          <div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2 id="bag-title">Your bag <span>({cartQuantity})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close shopping bag">×</button></div>
          {cartItems.length === 0 ? <p className="empty-bag">Your bag is waiting for something good.</p> : <div className="bag-lines">{cartItems.map((product) => <div className="bag-line" key={product.id}>
            <div><b>{product.name}</b><small>{product.note} · Available sizes: {product.sizes}</small><select aria-label={`Choose size for ${product.name}`} value={selectedSizes[product.id] || ""} onChange={(event) => setSelectedSizes({ ...selectedSizes, [product.id]: event.target.value })}><option value="">Choose size</option>{sizeOptions(product).map((size) => <option key={size}>{size}</option>)}</select><strong>{money(product.price || 0)}</strong></div>
            <div className="quantity"><button onClick={() => change(product.id, -1)} aria-label={`Remove one ${product.name}`}>−</button><span>{cart[product.id]}</span><button onClick={() => change(product.id, 1)} aria-label={`Add one ${product.name}`}>＋</button></div>
          </div>)}</div>}
          <div className="drawer-total"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Choose a size for every item. Turquoise confirms stock and the final total in Instagram before your order is final. No payment is taken here.</small><button className="button-primary full" disabled={!cartItems.length} onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>Prepare order details <span aria-hidden="true">↗</span></button></div>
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
            <label className="wide">Payment method<select value={customer.payment} onChange={(event) => setCustomer({ ...customer, payment: event.target.value })}><option>Cash on Delivery</option><option>bKash</option><option>Nagad</option><option>Visa card</option></select><small className="payment-helper">{customer.payment === "Cash on Delivery" ? "Pay the courier when your order arrives." : customer.payment === "Visa card" ? "Wait for Turquoise to confirm your order and share payment instructions in Instagram. Your order receives an extra 5% discount." : "Wait for Turquoise to confirm your order and share payment instructions in Instagram. No payment is taken on this website."}</small></label>
          </div>
          <div className="checkout-summary"><div><span>Items subtotal</span><b>{money(subtotal)}</b></div>{customer.payment === "Visa card" && <div><span>Extra 5% Visa discount</span><b>−{money(subtotal - cardTotal)}</b></div>}<div><span>Estimated delivery</span><b>{customer.deliveryZone ? money(delivery) : "Choose area"}</b></div><div className="grand-total"><span>Estimated total</span><b>{customer.deliveryZone ? money(total) : "—"}</b></div></div>
          <div className="order-steps" aria-label="What happens next"><strong>What happens next</strong><ol><li>Copy these order details.</li><li>Send them to Turquoise on Instagram.</li><li>Wait for size, stock, delivery, and total confirmation before paying.</li></ol></div>
          <p className="checkout-disclaimer">This page prepares your order request; it does not submit an order or take payment. The team will confirm your details in Instagram.</p>
          <button className="button-primary full" disabled={!canCopyOrder} onClick={copyOrder}>{copied ? "Order details copied ✓" : "Copy order details"}</button>
          <p className={`copy-status${copyFailed ? " is-error" : ""}`} role={copyFailed ? "alert" : "status"} aria-live="polite">{copyFailed ? "Your browser blocked copying. Select the order details below, then copy them." : copied ? "Copied. Send the details to Turquoise on Instagram." : canCopyOrder ? "Your order details are ready to copy." : `To enable copying, ${orderRequirements.join(", ")}.`}</p>
          {copyFailed && <label className="manual-copy">Order details for manual copying<textarea value={orderText} readOnly onFocus={(event) => event.currentTarget.select()} /></label>}
          <a className="social-order" href={instagram} target="_blank" rel="noreferrer">Then message Turquoise on Instagram ↗</a>
        </section>
      </div>}
    </main>
  );
}
