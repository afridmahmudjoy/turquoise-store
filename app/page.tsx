"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent } from "react";
import blackTurtleneckPhoto from "../public/products/turtleneck-black.jpg";
import { ProductPicker, ProductTitle, money, sizeOptions, storefrontCategory, type Product } from "./product-picker";
import { ShopDialog } from "./shop-dialog";

const instagram = "https://www.instagram.com/turquoise.official.bd/";
const whatsappBusinessNumber = "8801815699554";
const instagramChat = "https://ig.me/m/turquoise.official.bd";
const deliveryRates = { insideDhaka: 70, outsideDhaka: 120 };
const winterSaleDismissedKey = "turquoise:winter-sale-2026-dismissed";

const belts: Product[] = [
  { id: "woven-belt-black", colour: "Black", post: "DgxNJycEmK2" },
  { id: "woven-belt-beige", colour: "Beige", post: "DgxNTJGknaa" },
  { id: "woven-belt-brown", colour: "Brown", post: "DgxOYkNEsEm" },
].map(({ id, colour, post }) => ({
  id,
  name: `Woven Stretch Belt · ${colour}`,
  category: "Accessories",
  price: 249,
  original: 498,
  sizes: "Free Size",
  sizeOptions: ["Free Size"],
  note: "Washable elastic weave · silver-tone buckle",
  image: `/products/${id}.jpg`,
  imageAlt: `${colour} woven stretch belt with a silver-tone buckle`,
  detailPhotos: [
    { label: "Buckle", src: `/products/${id}-buckle.jpg`, alt: `Buckle and strap ends of the ${colour.toLowerCase()} woven belt` },
    { label: "Weave", src: `/products/${id}-weave.jpg`, alt: `Close-up of the ${colour.toLowerCase()} belt’s woven strap` },
    { label: "On model", src: `/products/${id}-on-model.jpg`, alt: `Model wearing the ${colour.toLowerCase()} woven belt` },
  ],
  instagramPostUrl: `${instagram}p/${post}/`,
}));

const turtlenecks: Product[] = [
  { id: "turtleneck-black", colour: "Black", image: blackTurtleneckPhoto.src },
  { id: "turtleneck-white", colour: "White" },
  { id: "turtleneck-charcoal", colour: "Charcoal" },
  { id: "turtleneck-navy", colour: "Navy" },
  { id: "turtleneck-light-grey", colour: "Light Grey" },
  { id: "turtleneck-rust-brown", colour: "Rust Brown" },
  { id: "turtleneck-royal-blue", colour: "Royal Blue" },
].map(({ id, colour, image }) => ({
  id,
  name: `Premium Turtleneck T-shirt · ${colour}`,
  category: "Essentials",
  price: 199,
  original: 398,
  sizes: "S–XL",
  sizeOptions: ["S", "M", "L", "XL"],
  note: "Soft fabric · long sleeves",
  image: image ?? `/products/${id}.jpg`,
  imageAlt: `${colour} long-sleeve turtleneck T-shirt`,
  instagramPostUrl: `${instagram}p/DgxUtsMEjQh/`,
}));

const products: Product[] = [
  {
    "id": "boxy-pu-jacket-black",
    "name": "Boxy Fit PU Leather Jacket · Black",
    "category": "Essentials",
    "price": 1499,
    "original": 2998,
    "sizes": "S–XXL",
    "sizeOptions": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "note": "Boxy fit · PU leather · zip front · snap-button cuffs",
    "image": "/products/boxy-pu-jacket-black-cover.webp",
    "imageAlt": "Black boxy PU leather jacket new arrival promotion, 50% off",
    "detailPhotos": [
      {
        "label": "On model",
        "src": "/products/boxy-pu-jacket-black-model.webp",
        "alt": "Model wearing the black boxy PU leather jacket with the zipper open"
      },
      {
        "label": "Front view",
        "src": "/products/boxy-pu-jacket-black-front.webp",
        "alt": "Front view of the black boxy PU leather jacket"
      },
      {
        "label": "Left angle",
        "src": "/products/boxy-pu-jacket-black-left.webp",
        "alt": "Left three-quarter view of the jacket"
      },
      {
        "label": "Right angle",
        "src": "/products/boxy-pu-jacket-black-right.webp",
        "alt": "Right three-quarter view of the jacket"
      },
      {
        "label": "Collar and zip",
        "src": "/products/boxy-pu-jacket-black-collar.webp",
        "alt": "Collar and zipper detail"
      },
      {
        "label": "Pocket and hem",
        "src": "/products/boxy-pu-jacket-black-pocket.webp",
        "alt": "Pocket and gathered hem detail"
      },
      {
        "label": "Snap cuff",
        "src": "/products/boxy-pu-jacket-black-cuff.webp",
        "alt": "Snap-button cuff detail"
      },
      {
        "label": "Back view",
        "src": "/products/boxy-pu-jacket-black-back.webp",
        "alt": "Full back view of the jacket"
      },
      {
        "label": "Angled detail",
        "src": "/products/boxy-pu-jacket-black-focus-angle.webp",
        "alt": "Angled focus-blur jacket view"
      },
      {
        "label": "Zipper close-up",
        "src": "/products/boxy-pu-jacket-black-focus-collar.webp",
        "alt": "Focus-blur collar and zipper"
      },
      {
        "label": "Hem close-up",
        "src": "/products/boxy-pu-jacket-black-focus-pocket.webp",
        "alt": "Focus-blur pocket and hem"
      },
      {
        "label": "Cuff close-up",
        "src": "/products/boxy-pu-jacket-black-focus-cuff.webp",
        "alt": "Focus-blur snap cuff"
      }
    ],
    "instagramPostUrl": "https://www.instagram.com/p/Dg95icTEkfa/"
  },
  ...belts,
  ...turtlenecks,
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
  { id: "lacoste-jeans-ash", name: "Export Leftover Straight-Cut Semi-Baggy Jeans · Light Grey / Ash", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Semi-baggy fit · Export leftover denim", image: "/products/lacoste-jeans-ash-front.jpg", imageAlt: "Full front view of the light grey / ash Lacoste denim jeans",
    detailPhotos: [
      { label: "Pocket detail", src: "/products/lacoste-jeans-ash.jpg", alt: "Back pocket and waistband of the light grey / ash Lacoste denim jeans" },
      { label: "Zipper detail", src: "/products/lacoste-jeans-ash-zipper.jpg", alt: "Open zipper and button of the light grey / ash Lacoste denim jeans" },
    ],
    instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrPIwIkjF0/" },
  { id: "lacoste-jeans-black", name: "Export Leftover Straight-Cut Semi-Baggy Jeans · Black", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Semi-baggy fit · Export leftover denim", image: "/products/lacoste-jeans-black-front.jpg", imageAlt: "Full front view of the black Lacoste denim jeans",
    detailPhotos: [
      { label: "Pocket detail", src: "/products/lacoste-jeans-black.jpg", alt: "Back pocket and waistband of the black Lacoste denim jeans" },
      { label: "Zipper detail", src: "/products/lacoste-jeans-black-zipper.jpg", alt: "Open zipper and button of the black Lacoste denim jeans" },
    ],
    instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNfqLErBU/" },
  { id: "lacoste-jeans-light-blue", name: "Export Leftover Straight-Cut Semi-Baggy Jeans · Light Blue", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Semi-baggy fit · Export leftover denim", image: "/products/lacoste-jeans-light-blue-front.jpg", imageAlt: "Full front view of the light blue Lacoste denim jeans",
    detailPhotos: [
      { label: "Pocket detail", src: "/products/lacoste-jeans-light-blue.jpg", alt: "Back pocket and waistband of the light blue Lacoste denim jeans" },
      { label: "Zipper detail", src: "/products/lacoste-jeans-light-blue-zipper.jpg", alt: "Open zipper and button of the light blue Lacoste denim jeans" },
    ],
    instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNZXmkvSI/" },
  { id: "lacoste-jeans-medium-blue", name: "Export Leftover Straight-Cut Semi-Baggy Jeans · Medium Blue", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Semi-baggy fit · Export leftover denim", image: "/products/lacoste-jeans-medium-blue-front.jpg", imageAlt: "Full front view of the medium blue Lacoste denim jeans",
    detailPhotos: [
      { label: "Pocket detail", src: "/products/lacoste-jeans-medium-blue.jpg", alt: "Back pocket and waistband of the medium blue Lacoste denim jeans" },
      { label: "Zipper detail", src: "/products/lacoste-jeans-medium-blue-zipper.jpg", alt: "Open zipper and button of the medium blue Lacoste denim jeans" },
    ],
    instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNUG4En10/" },
  { id: "lacoste-jeans-off-white", name: "Export Leftover Straight-Cut Semi-Baggy Jeans · Off-white", category: "Denim", price: 449, original: 898, sizes: "30–38", note: "Semi-baggy fit · Export leftover denim", image: "/products/lacoste-jeans-off-white-front.jpg", imageAlt: "Full front view of the off-white Lacoste denim jeans",
    detailPhotos: [
      { label: "Pocket detail", src: "/products/lacoste-jeans-off-white.jpg", alt: "Back pocket and waistband of the off-white Lacoste denim jeans" },
      { label: "Front detail", src: "/products/lacoste-jeans-off-white-front-detail.jpg", alt: "Front pocket and button of the off-white Lacoste denim jeans" },
    ],
    instagramPostUrl: "https://www.instagram.com/turquoise.official.bd/p/DgrNNN6El4h/" },
  { id: "jeans-grey-dec-2026", name: "Premium Quality Straight-Cut Semi-Baggy Jeans · Grey", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Semi-baggy fit with a straight leg", image: "/products/straight-jeans-grey.jpg", imageAlt: "Grey straight-leg jeans from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgVg0QIkiFc/" },
  { id: "redtape-sports-white-grey-dec-2026", name: "REDTAPE Sports Shoes · White / Grey", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports · comfort-focused fit", image: "/products/redtape-sports-white-grey.jpg", imageAlt: "White and grey REDTAPE sports shoes from Instagram", instagramPostUrl: "https://www.instagram.com/p/DgUmhKLo8xF/" },
  { id: "sports-navy", name: "REDTAPE Sports Shoes · Navy", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports.jpg", imageAlt: "Navy REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUeIZZo2VP/" },
  { id: "sports-white-grey", name: "REDTAPE Sports Shoes · White / Grey", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-grey.jpg", imageAlt: "White and grey REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUwWReo4tl/" },
  { id: "sports-white-blue", name: "REDTAPE Sports Shoes · White / Light Blue", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-blue.jpg", imageAlt: "White and light blue REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUilnqo2la/" },
  { id: "sports-white-aqua", name: "REDTAPE Sports Shoes · White / Aqua", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-aqua.jpg", imageAlt: "White and aqua REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUiA3mox7-/" },
  { id: "sports-white-black", name: "REDTAPE Sports Shoes · White / Black", category: "Footwear", price: 1299, original: 2598, sizes: "40–44", note: "Running, walking & sports", image: "/products/ig-sports-black.jpg", imageAlt: "White and black REDTAPE sports shoes", instagramPostUrl: "https://www.instagram.com/p/DgUhACLI9QR/" },
  { id: "redtape-casual-white", name: "REDTAPE Casual Shoes · White", category: "Footwear", price: 1299, original: 2598, sizes: "40–45", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-casual.jpg", imageAlt: "White REDTAPE casual shoes", instagramPostUrl: "https://www.instagram.com/p/DgUn2dhI0LR/" },
  { id: "redtape-casual-mix", name: "REDTAPE Casual Shoes · White / Black / Grey", category: "Footwear", price: 1299, original: 2598, sizes: "40–45", note: "For fashion, walking & everyday wear", image: "/products/ig-redtape-mix.jpg", imageAlt: "White, black and grey REDTAPE casual shoes", instagramPostUrl: "https://www.instagram.com/p/DgUm-W3I9FP/" },
  { id: "jeans-washed-black", name: "Premium Quality Straight-Cut Semi-Baggy Jeans · Black Washed", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Semi-baggy fit with a straight leg", image: "/products/ig-jeans-washed.jpg", imageAlt: "Black washed straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWtER6o-ew/" },
  { id: "jeans-black", name: "Premium Quality Straight-Cut Semi-Baggy Jeans · Solid Black", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Semi-baggy fit with a straight leg", image: "/products/ig-jeans-black.jpg", imageAlt: "Solid black straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWt0SMI2_G/" },
  { id: "jeans-white", name: "Premium Quality Straight-Cut Semi-Baggy Jeans · Solid White", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Semi-baggy fit with a straight leg", image: "/products/ig-jeans-white.jpg", imageAlt: "Solid white straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWuTykI_n3/" },
  { id: "jeans-light-blue", name: "Premium Quality Straight-Cut Semi-Baggy Jeans · Light Blue", category: "Denim", price: 799, original: 1598, sizes: "30–38", note: "Semi-baggy fit with a straight leg", image: "/products/ig-jeans-blue.jpg", imageAlt: "Light blue straight-leg jeans", instagramPostUrl: "https://www.instagram.com/p/DgWsk0Cox91/" },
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

const categories = ["All", "Tops", "Bottoms", "Footwear", "Accessories"] as const;
const colourFamilies = [
  ["Black", /\bblack\b/],
  ["White", /\bwhite\b/],
  ["Grey", /\b(grey|charcoal|ash)\b/],
  ["Blue", /\b(blue|navy|aqua)\b/],
  ["Green", /\b(green|olive)\b/],
  ["Brown", /\b(brown|chocolate)\b/],
  ["Beige", /\bbeige\b/],
  ["Maroon", /\bmaroon\b/],
] as const;

function searchText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\bgray\b/g, "grey");
}

const catalog = products.map((product) => ({
  product,
  category: storefrontCategory[product.category],
  colours: colourFamilies.filter(([, pattern]) => pattern.test(searchText(product.name))).map(([colour]) => colour),
  sizes: sizeOptions(product),
  search: searchText([product.name, storefrontCategory[product.category], product.note, product.imageAlt].join(" ")),
}));
const catalogColours = colourFamilies.map(([colour]) => colour).filter((colour) => catalog.some((item) => item.colours.includes(colour)));
const clothingSizes = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
const catalogSizes = Array.from(new Set(catalog.flatMap((item) => item.sizes))).sort((a, b) => {
  const rank = (size: string) => clothingSizes.includes(size) ? clothingSizes.indexOf(size) : (Number(size) || Infinity);
  return rank(a) - rank(b) || a.localeCompare(b);
});

const colourGroups = [
  belts.map(({ id }) => id),
  turtlenecks.map(({ id }) => id),
  ["cropped-henley-black", "cropped-henley-off-white", "cropped-henley-maroon", "cropped-henley-olive-grey"],
  ["hoodie-black-dec-2026", "hoodie-white-dec-2026"],
  ["lacoste-jeans-ash", "lacoste-jeans-black", "lacoste-jeans-light-blue", "lacoste-jeans-medium-blue", "lacoste-jeans-off-white"],
  ["jeans-washed-black", "jeans-black", "jeans-white", "jeans-light-blue"],
  ["henley-maroon", "henley-chocolate", "henley-black"],
];

type CartLine = { product: Product; size: string; quantity: number };

function cartKey(product: Product, size: string) {
  return product.id + ":" + size;
}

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
    const statement = document.querySelector<HTMLElement>(".bowl-statement");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const previous = statementLetters.map(() => -1);
    let frame = 0;
    let lastProgress = -1;
    let lastScroll = -1;

    const update = () => {
      frame = 0;
      const viewportHeight = window.innerHeight || 1;
      const q = clamp(window.scrollY / viewportHeight, 0, 3.6);
      const reduced = motion.matches;
      if (q === 3.6 && lastScroll === q && lastProgress === 1) return;

      // Read geometry before writing any styles.
      const bounds = statement?.getBoundingClientRect();
      const statementProgress = reduced || !bounds ? 1 :
        clamp(-bounds.top / Math.max(bounds.height - viewportHeight, 1));

      if (q !== lastScroll) {
        lastScroll = q;
        const position = reduced ? 0 : q;
        let width = stops[0][1];
        let height = stops[0][2];
        for (let i = 0; i < stops.length - 1; i++) {
          const left = stops[i];
          const right = stops[i + 1];
          if (position >= left[0] && position <= right[0]) {
            const progress = (position - left[0]) / (right[0] - left[0]);
            width = mix(left[1], right[1], progress);
            height = mix(left[2], right[2], progress);
            break;
          }
          if (position > stops[stops.length - 1][0]) {
            width = stops[stops.length - 1][1];
            height = stops[stops.length - 1][2];
          }
        }
        glow.style.transform = `translateX(-50%) scale(${width / 100}, ${height / 100})`;
        glow.style.opacity = String(1 - smooth((q - 3.05) / 0.55));
      }

      if (lastProgress === statementProgress) return;
      lastProgress = statementProgress;
      statementLetters.forEach((letter, index) => {
        const reveal = clamp((statementProgress * 1.16 - index / Math.max(statementLetters.length, 1)) / 0.16);
        if (previous[index] === reveal) return;
        previous[index] = reveal;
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
        letter.style.filter = blur && opacity ? `blur(${blur.toFixed(2)}px)` : "none";
      });
    };

    const scheduleUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resetMotion = () => {
      lastScroll = -1;
      scheduleUpdate();
    };
    motion.addEventListener("change", resetMotion);
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      motion.removeEventListener("change", resetMotion);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    }), { threshold: 0.08, rootMargin: "-4% 0px -8% 0px" });
    const loops = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("motion-paused", !entry.isIntersecting);
      }
    });
    document.querySelectorAll(".hero, .feature-logo, .suggestion-form, .trust-track, .ticker-track")
      .forEach((element) => loops.observe(element));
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
    return () => {
      observer.disconnect();
      mutations.disconnect();
      loops.disconnect();
      document.querySelectorAll(".motion-paused").forEach((el) => el.classList.remove("motion-paused"));
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return <div className="bowl-glow" aria-hidden="true"><div ref={glowRef} className="bowl-light" /></div>;
}

export default function Home() {
  const [winterSaleOpen, setWinterSaleOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [colourFilter, setColourFilter] = useState("");
  const [sizeFilter, setSizeFilter] = useState("");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterToggleRef = useRef<HTMLButtonElement>(null);
  const [cart, setCart] = useState<Record<string, CartLine>>({});
  const [pickedProduct, setPickedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", deliveryZone: "", payment: "Cash on Delivery" });
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [copying, setCopying] = useState(false);
  const [suggestion, setSuggestion] = useState({ product: "", details: "", method: "email", contact: "" });
  const [suggestionHref, setSuggestionHref] = useState("");

  useEffect(() => {
    try {
      setWinterSaleOpen(sessionStorage.getItem(winterSaleDismissedKey) !== "1");
    } catch {
      setWinterSaleOpen(true);
    }
  }, []);

  function dismissWinterSale() {
    setWinterSaleOpen(false);
    try {
      sessionStorage.setItem(winterSaleDismissedKey, "1");
    } catch {
      // The popup still closes when session storage is unavailable.
    }
  }

  const visibleProducts = useMemo(() => {
    const terms = searchText(query).split(" ").filter(Boolean);
    const matches = catalog.filter((item) =>
      (activeCategory === "All" || item.category === activeCategory) &&
      (!colourFilter || item.colours.some((colour) => colour === colourFilter)) &&
      (!sizeFilter || item.sizes.includes(sizeFilter)) &&
      terms.every((term) => item.search.includes(term))
    ).map(({ product }) => product);

    if (sort !== "featured") {
      const direction = sort === "price-asc" ? 1 : -1;
      matches.sort((a, b) => a.price == null ? Number(b.price != null) : b.price == null ? -1 : direction * (a.price - b.price));
    }
    return matches;
  }, [activeCategory, colourFilter, query, sizeFilter, sort]);
  const canResetFilters = activeCategory !== "All" || !!query || !!colourFilter || !!sizeFilter || sort !== "featured";
  const activeOptions = Number(Boolean(colourFilter)) + Number(Boolean(sizeFilter)) + Number(sort !== "featured");
  const selectedFilters = [
    { label: "Colour", value: colourFilter, clear: () => setColourFilter("") },
    { label: "Size", value: sizeFilter, clear: () => setSizeFilter("") },
  ].filter(({ value }) => value);

  function resetFilters() {
    setActiveCategory("All");
    setQuery("");
    setColourFilter("");
    setSizeFilter("");
    setSort("featured");
  }
  const cartItems = Object.entries(cart);
  const cartQuantity = cartItems.reduce((sum, [, line]) => sum + line.quantity, 0);
  const subtotal = cartItems.reduce((sum, [, { product, quantity }]) => sum + (product.price || 0) * quantity, 0);
  const colourGroup = colourGroups.find((group) => pickedProduct && group.includes(pickedProduct.id));
  const colourVariants = colourGroup ? products.filter((product) => colourGroup.includes(product.id)) : [];
  const cardTotal = Math.round(subtotal * 0.95);
  const delivery = customer.deliveryZone === "Inside Dhaka" ? deliveryRates.insideDhaka : deliveryRates.outsideDhaka;
  const total = (customer.payment === "Visa card" ? cardTotal : subtotal) + (customer.deliveryZone ? delivery : 0);
  const orderRequirements: string[] = [];
  if (!cartItems.length) orderRequirements.push("add an item to your bag");
  if (!customer.name.trim()) orderRequirements.push("enter your name");
  if (!customer.phone.trim()) orderRequirements.push("enter your phone number");
  if (!customer.address.trim()) orderRequirements.push("enter your delivery address");
  if (!customer.deliveryZone) orderRequirements.push("choose your delivery area");
  const canCopyOrder = orderRequirements.length === 0;

  function add(product: Product, size: string) {
    const key = cartKey(product, size);
    setCart((current) => ({ ...current, [key]: { product, size, quantity: (current[key]?.quantity ?? 0) + 1 } }));
    setPickedProduct(null);
    setCartOpen(true);
  }

  function change(key: string, amount: number) {
    setCart((current) => {
      const line = current[key];
      if (!line) return current;
      const quantity = line.quantity + amount;
      const next = { ...current };
      if (quantity > 0) next[key] = { ...line, quantity };
      else delete next[key];
      return next;
    });
  }

  function resetCopyStatus() {
    setCopied(false);
    setCopyFailed(false);
  }

  const orderText = [
    "Hello TURQUOISE! I'd like to place an order:",
    ...cartItems.map(([, { product, size, quantity }]) => `• ${product.name} | Size: ${size} | Qty: ${quantity} | ${money((product.price || 0) * quantity)}`),
    `Subtotal: ${money(subtotal)}`,
    customer.deliveryZone ? `Delivery (${customer.deliveryZone}): ${money(delivery)}` : "Delivery area: To be confirmed",
    `Payment method: ${customer.payment}${customer.payment === "Visa card" ? ` (5% discount: -${money(subtotal - cardTotal)}; arrange payment with Turquoise)` : customer.payment === "bKash" || customer.payment === "Nagad" ? " (arrange payment with Turquoise)" : ""}`,
    customer.deliveryZone ? `Estimated total: ${money(total)}` : "Estimated total: To be confirmed after delivery area selection",
    `Customer: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    "Please confirm availability and the final delivery charge.",
  ].join("\n");

  async function copyOrder(event: MouseEvent<HTMLButtonElement>) {
    if (!canCopyOrder || copying) return;
    const dialog = event.currentTarget.closest("dialog");
    setCopying(true);
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(orderText);
        success = true;
      }
    } catch { /* Try the browser's selection-based copy fallback below. */ }

    if (!success && dialog?.open) {
      const helper = document.createElement("textarea");
      helper.value = orderText;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      helper.style.pointerEvents = "none";
      dialog.appendChild(helper);
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      try { success = document.execCommand("copy"); } catch { success = false; }
      helper.remove();
    }

    setCopied(success);
    setCopyFailed(!success);
    setCopying(false);
    if (success && dialog?.open) window.open(instagramChat, "_blank", "noopener,noreferrer");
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
        <div className="trust-marquee" data-reveal><div className="trust-track">{Array.from({ length: 4 }, (_, row) => <div className="trust-group" key={row} aria-hidden={row > 0}>{["CASH ON DELIVERY", "7-DAY EXCHANGE", "DELIVERY ACROSS BANGLADESH"].map((item) => <span className="trust-wordmark" key={`${row}-${item}`}>{item}<i>·</i></span>)}</div>)}</div></div>
      </section>

      <section className="collection section" id="collection">
        <p className="collection-offer">50% off sitewide</p>
        <div className="section-heading" data-reveal><div><p className="eyebrow">CURATED FOR YOUR EVERYDAY</p><h2>Find your <span className="serif-italic">fit.</span></h2></div><p>Explore the styles currently available at Turquoise.</p></div>
        <div className="catalog-toolbar" role="search" aria-label="Shop the collection">
          <div className="filters" role="group" aria-label="Product category">
            {categories.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <div className="catalog-fields">
            <label className="catalog-search">
              <span>Search products</span>
              <span className="catalog-input">
                <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="8.5" cy="8.5" r="4.75" /><path d="m12 12 4 4" /></svg>
                <input type="search" placeholder="Jeans, boots…" value={query} onChange={(event) => setQuery(event.target.value)} />
              </span>
            </label>
            <button ref={filterToggleRef} className="catalog-filter-toggle" type="button" aria-expanded={filtersOpen} aria-controls="catalog-options" onClick={() => setFiltersOpen((open) => !open)}>
              Filters{activeOptions > 0 && <span className="catalog-filter-count"> ({activeOptions})</span>}
            </button>
            {selectedFilters.length > 0 && (
              <div className="catalog-selected" role="group" aria-label="Selected filters">
                {selectedFilters.map(({ label, value, clear }) => (
                  <button key={label} type="button" aria-label={`Remove ${label.toLowerCase()} filter: ${value}`} onClick={(event) => {
                    if (event.detail === 0) filterToggleRef.current?.focus({ preventScroll: true });
                    clear();
                  }}>
                    {label}: {value}<span aria-hidden="true">×</span>
                  </button>
                ))}
              </div>
            )}
            <div className="catalog-options" id="catalog-options">
              <label>
                <span>Colour</span>
                <select value={colourFilter} onChange={(event) => setColourFilter(event.target.value)}>
                  <option value="">All colours</option>
                  {catalogColours.map((colour) => <option key={colour}>{colour}</option>)}
                </select>
              </label>
              <label>
                <span>Size</span>
                <select value={sizeFilter} onChange={(event) => setSizeFilter(event.target.value)}>
                  <option value="">All sizes</option>
                  {catalogSizes.map((size) => <option key={size}>{size}</option>)}
                </select>
              </label>
              <label className="catalog-sort">
                <span>Sort by</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>
        </div>
        <div className="catalog-summary">
          <p role="status">{visibleProducts.length} {visibleProducts.length === 1 ? "product" : "products"}</p>
          {canResetFilters && <button type="button" onClick={resetFilters}>Clear filters</button>}
          <p className="fit-help">Need help choosing a fit? <a href={instagramChat} target="_blank" rel="noreferrer">Ask us on Instagram ↗</a></p>
        </div>
        {visibleProducts.length === 0 && <p className="catalog-empty">No products match. Try a different search or clear the filters.</p>}
        <div className="product-grid">
          {visibleProducts.map((product) => <article className={`product-card${product.id.startsWith("chunky-") ? " product-card-featured-footwear" : ""}`} data-reveal key={product.id}>
            <button className="product-art" type="button" aria-haspopup="dialog" onClick={() => setPickedProduct(product)} aria-label={"View " + product.name}>
              <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 560px) 45vw, (max-width: 900px) 40vw, 24vw" className="product-photo" />
            </button>
            <div className="product-info">
              <p className="product-category">{storefrontCategory[product.category]}{product.category === "Premium footwear" && <span className="premium-tag">Premium</span>}</p>
              <ProductTitle product={product} />
              <div className="price-block">{product.price ? <><strong>{money(product.price)}</strong>{product.original && <><del>{money(product.original)}</del><span className="sale-tag">{Math.round((1 - product.price / product.original) * 100)}% off</span></>}</> : <strong>Ask for price</strong>}</div>
            </div>
            <p className="sizes">{product.sizeOptions?.length === 1 ? "Size" : "Sizes"}: {product.sizes}</p>
            {product.price ? <button className="add-button" type="button" aria-haspopup="dialog" onClick={() => setPickedProduct(product)}>{product.category === "Accessories" ? "Choose colour" : "Choose size"} <span aria-hidden="true">↗</span></button> : <a className="add-button" href={instagramChat} target="_blank" rel="noreferrer">Ask for price & sizes <span aria-hidden="true">↗</span></a>}
          </article>)}
        </div>
        <p className="catalog-note" data-reveal>Turquoise confirms stock and sizing on Instagram before your order is final.</p>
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
        <div className="exchange-detail" data-reveal><span className="exchange-number">07</span><p>Message Turquoise on Instagram with your order details within 7 days of receiving your item. The team will confirm the item-condition requirements and next steps. Turquoise covers both delivery charges for an exchange.</p><a href={instagramChat} target="_blank" rel="noreferrer" className="text-link">Ask about an exchange <span aria-hidden="true">↗</span></a></div>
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

      {winterSaleOpen && <ShopDialog titleId="winter-sale-title" className="winter-sale-popup" onClose={dismissWinterSale}>
        <h2 id="winter-sale-title" hidden>Winter Sale · Flat 50% Off</h2>
        <button type="button" className="close-button" aria-label="Close winter sale" onClick={dismissWinterSale}>×</button>
        <a href="#collection" onClick={dismissWinterSale} aria-label="Shop the winter sale">
          <Image src="/winter-sale-50-off.webp" alt="" width={960} height={960} unoptimized />
        </a>
      </ShopDialog>}

      {pickedProduct && <ProductPicker
        initialProduct={pickedProduct}
        variants={colourVariants}
        chatUrl={instagramChat}
        onClose={() => setPickedProduct(null)}
        onAdd={add}
      />}

      {cartOpen && <ShopDialog titleId="bag-title" className="shop-bag" onClose={() => setCartOpen(false)}>
        <aside className="drawer">
          <div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2 id="bag-title">Your bag <span>({cartQuantity})</span></h2></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close shopping bag">×</button></div>
          {cartItems.length === 0 ? <p className="empty-bag">Your bag is waiting for something good.</p> : <div className="bag-lines">
            {cartItems.map(([key, { product, size, quantity }]) => <div className="bag-line" key={key}>
              <Image src={product.image} alt="" width={58} height={58} />
              <div className="bag-product"><b>{product.name}</b><small>Size {size}</small><strong>{money((product.price || 0) * quantity)}</strong></div>
              <div className="quantity"><button type="button" onClick={() => change(key, -1)} aria-label={"Remove one " + product.name + ", size " + size}>−</button><span>{quantity}</span><button type="button" onClick={() => change(key, 1)} aria-label={"Add one " + product.name + ", size " + size}>＋</button></div>
            </div>)}
          </div>}
          <div className="drawer-total">
            <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
            <small>Turquoise confirms your order and final total on Instagram.</small>
            <button className="button-primary full" disabled={!cartItems.length} onClick={() => { resetCopyStatus(); setCartOpen(false); setCheckoutOpen(true); }}>Continue to order <span aria-hidden="true">↗</span></button>
          </div>
        </aside>
      </ShopDialog>}

      {checkoutOpen && <ShopDialog titleId="checkout-title" className="checkout-modal" onClose={() => setCheckoutOpen(false)}>
          <div className="drawer-head"><div><p className="eyebrow">ALMOST YOURS</p><h2 id="checkout-title">Order details</h2></div><button className="close-button" onClick={() => setCheckoutOpen(false)} aria-label="Close order details">×</button></div>
          <p className="checkout-intro">Turquoise confirms orders on Instagram. Enter your details to get a summary ready to paste into the chat.</p>
          <fieldset className="form-grid" disabled={copying} onChange={resetCopyStatus}>
            <label>Full name<input value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} placeholder="Your name" autoComplete="name" /></label>
            <label>Phone number<input value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" /></label>
            <label className="wide">Full delivery address<input value={customer.address} onChange={(event) => setCustomer({ ...customer, address: event.target.value })} placeholder="House, road, area, district" autoComplete="street-address" /></label>
            <label className="wide">Delivery area<select value={customer.deliveryZone} onChange={(event) => setCustomer({ ...customer, deliveryZone: event.target.value })}><option value="">Choose delivery area</option><option>Inside Dhaka</option><option>Outside Dhaka</option></select><small className="payment-helper">{money(deliveryRates.insideDhaka)} inside Dhaka · {money(deliveryRates.outsideDhaka)} outside Dhaka</small></label>
            <label className="wide">Payment method<select value={customer.payment} onChange={(event) => setCustomer({ ...customer, payment: event.target.value })}><option>Cash on Delivery</option><option>bKash</option><option>Nagad</option><option>Visa card</option></select><small className="payment-helper">{customer.payment === "Cash on Delivery" ? "Pay the courier when your order arrives." : customer.payment === "Visa card" ? "Wait for Turquoise to confirm your order and share payment instructions in Instagram. Your order receives an extra 5% discount." : "Wait for Turquoise to confirm your order and share payment instructions in Instagram. No payment is taken on this website."}</small></label>
          </fieldset>
          <div className="checkout-summary"><div><span>Items subtotal</span><b>{money(subtotal)}</b></div>{customer.payment === "Visa card" && <div><span>Extra 5% Visa discount</span><b>−{money(subtotal - cardTotal)}</b></div>}<div><span>Estimated delivery</span><b>{customer.deliveryZone ? money(delivery) : "Choose area"}</b></div><div className="grand-total"><span>Estimated total</span><b>{customer.deliveryZone ? money(total) : "—"}</b></div></div>
          <button className="button-primary full" disabled={!canCopyOrder || copying} onClick={copyOrder}>{copying ? "Copying order…" : "Copy order and open Instagram"} <span aria-hidden="true">↗</span></button>
          <p className={copyFailed ? "copy-status is-error" : "copy-status"} role={copyFailed ? "alert" : "status"}>
            {copyFailed ? "Copy the details below, then open Instagram to send them." : copied ? "Order copied. Paste it into the Instagram chat and send it to Turquoise." : canCopyOrder ? "Paste the copied summary into the chat and send it to Turquoise." : "To prepare your order, " + orderRequirements.join(", ") + "."}
          </p>
          {copyFailed && <label className="manual-copy">Order details<textarea value={orderText} readOnly onFocus={(event) => event.currentTarget.select()} /></label>}
          {(copied || copyFailed) && <div className="order-links">
            <a className="social-order" href={instagramChat} target="_blank" rel="noreferrer">Open Instagram chat ↗</a>
            <a href={instagram} target="_blank" rel="noreferrer">Open profile on desktop ↗</a>
          </div>}
          <button className="checkout-back" type="button" disabled={copying} onClick={() => { setCheckoutOpen(false); setCartOpen(true); }}>Back to bag</button>
      </ShopDialog>}
    </main>
  );
}
