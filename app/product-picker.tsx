"use client";

import Image from "next/image";
import { useState } from "react";
import { ShopDialog } from "./shop-dialog";

type ProductPhoto = { label: string; src: string; alt: string };

export const storefrontCategory = {
  Essentials: "Tops",
  Denim: "Bottoms",
  Footwear: "Footwear",
  "Premium footwear": "Footwear",
  Accessories: "Accessories",
} as const;

export type Product = {
  id: string;
  name: string;
  category: keyof typeof storefrontCategory;
  price?: number;
  original?: number;
  sizes: string;
  sizeOptions?: readonly string[];
  note: string;
  image: string;
  imageAlt: string;
  detailPhotos?: ProductPhoto[];
  instagramPostUrl?: string;
};

export const money = (amount: number) => "৳" + amount.toLocaleString("en-BD");

export function sizeOptions(product: Product) {
  if (product.sizeOptions) return product.sizeOptions;
  if (product.category === "Essentials") return ["S", "M", "L", "XL", "XXL"];
  if (product.category === "Denim") return ["30", "32", "34", "36", "38"];
  const range = product.sizes.match(/^(\d+)[–-](\d+)$/);
  return range ? Array.from({ length: Number(range[2]) - Number(range[1]) + 1 }, (_, index) => String(Number(range[1]) + index)) : [];
}

const swatches: Record<string, string> = {
  Black: "#1b2025",
  "Solid Black": "#1b2025",
  "Black Washed": "#4a4a4b",
  White: "#fff",
  "Solid White": "#fff",
  "Off-white": "#f3efdf",
  "Light Grey / Ash": "#c7c1b5",
  "Light Blue": "#a5c6dc",
  "Medium Blue": "#36618c",
  "Olive Grey": "#777569",
  Maroon: "#7a293d",
  Chocolate: "#4a332c",
  Beige: "#d8bb92",
  Brown: "#4c3028",
  Charcoal: "#4b4b51",
  Navy: "#18243e",
  "Light Grey": "#a3a5a8",
  "Rust Brown": "#913e16",
  "Royal Blue": "#2444ad",
};

const fitTip: Record<string, string> = {
  Denim: "Compare the waist size with a pair of jeans that fits you well.",
  Essentials: "Start with your usual top size. Ask us for garment measurements if you’re between sizes.",
  Accessories: "Ask us for belt measurements if you’re unsure about the fit.",
};

const productColour = (product: Product) => product.name.split(" · ")[1];

const jeansTitlePattern = /^(Premium Quality|Export Leftover) (Straight-Cut Semi-Baggy Jeans) · (.+)$/;

export function ProductTitle({ product, as: Heading = "h3", id }: { product: Product; as?: "h2" | "h3"; id?: string }) {
  const jeans = product.category === "Denim" ? jeansTitlePattern.exec(product.name) : null;
  if (!jeans) return <Heading id={id}>{product.name}</Heading>;

  const [, label, title, colour] = jeans;
  return <>
    <p className="jeans-labels"><span>{label}</span><span>{colour}</span></p>
    <Heading id={id}>{title}</Heading>
  </>;
}

export function ProductPicker({
  initialProduct,
  variants,
  chatUrl,
  onClose,
  onAdd,
}: {
  initialProduct: Product;
  variants: Product[];
  chatUrl: string;
  onClose: () => void;
  onAdd: (product: Product, size: string) => void;
}) {
  const [product, setProduct] = useState(initialProduct);
  const [size, setSize] = useState("");
  const [view, setView] = useState(0);
  const photos = [
    { label: "Full view", src: product.image, alt: product.imageAlt },
    ...(product.detailPhotos ?? []),
  ];
  const photo = photos[view];
  const options = sizeOptions(product);
  const selectedSize = options.length === 1 ? options[0] : size;

  return (
    <ShopDialog titleId="product-picker-title" className="product-picker" onClose={onClose}>
      <div className="picker-header">
        <p className="product-category">{storefrontCategory[product.category]}{product.category === "Premium footwear" && <span className="premium-tag">Premium</span>}</p>
        <button className="close-button" type="button" onClick={onClose} aria-label="Close product details">×</button>
      </div>
      <div className="picker-layout">
        <div className="picker-gallery">
          <div className="picker-photo">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 88vw, 400px"
            />
          </div>
          {photos.length > 1 && <div className="picker-views" role="group" aria-label="Photo view">
            {photos.map(({ label, src }, index) => (
              <button key={src} type="button" aria-pressed={view === index} onClick={() => setView(index)}>{label}</button>
            ))}
          </div>}
        </div>
        <div className="picker-details">
          <ProductTitle product={product} as="h2" id="product-picker-title" />
          <div className="price-block picker-price">
            <strong>{product.price ? money(product.price) : "Ask for price"}</strong>
            {product.original && <del>{money(product.original)}</del>}
          </div>
          <p className="picker-note">{product.note}</p>
          {variants.length > 1 && <div className="picker-field" role="group" aria-label="Colour">
            <p>Colour <strong>{productColour(product)}</strong></p>
            <div className="picker-swatches">
              {variants.map((variant) => {
                const colour = productColour(variant);
                return <button
                  key={variant.id}
                  type="button"
                  aria-label={colour}
                  aria-pressed={product.id === variant.id}
                  title={colour}
                  onClick={() => {
                    setProduct(variant);
                    if (!sizeOptions(variant).includes(size)) setSize("");
                    setView(0);
                  }}
                ><span style={{ backgroundColor: swatches[colour] }} /></button>;
              })}
            </div>
          </div>}
          <div className="picker-field" role="group" aria-label="Size">
            <p>Size <strong>{selectedSize || product.sizes}</strong></p>
            {options.length > 1 && <div className="picker-sizes">
              {options.map((option) => <button key={option} type="button" aria-pressed={selectedSize === option} onClick={() => setSize(option)}>{option}</button>)}
            </div>}
          </div>
          <details className="picker-fit">
            <summary>Size guide</summary>
            <p>{fitTip[product.category] ?? "Compare your usual shoe size with the available sizes above."} <a href={chatUrl} target="_blank" rel="noreferrer">Ask about fit on Instagram</a>.</p>
          </details>
          <button className="button-primary picker-add" type="button" disabled={!selectedSize || !product.price} onClick={() => onAdd(product, selectedSize)}>
            {selectedSize ? "Add to bag" : "Select a size to add"}
          </button>
          {product.instagramPostUrl && <a className="picker-instagram" href={product.instagramPostUrl} target="_blank" rel="noreferrer">View product post on Instagram ↗</a>}
        </div>
      </div>
    </ShopDialog>
  );
}
