# Turquoise Store

A premium, mobile-first storefront preview for Turquoise Bangladesh.

## Current preview

The `preview` branch contains a responsive Next.js storefront prototype with:
- Current category-level product pricing and sizes supplied by the store owner
- Category filters and an interactive shopping bag
- Checkout-detail form with estimated delivery and the additional 5% online-card discount
- Order-detail copy flow for the customer to send to Turquoise on Instagram
- Delivery, payment and exchange policy sections
- Ready-to-use customer support replies in `docs/customer-support.md`

## Important limitations

This is a **frontend preview**, not a live commerce system. It does not yet process payments, create or store orders, reserve inventory, send messages automatically, connect a courier, or sync the Instagram catalogue. The order form only prepares and copies order details; a customer must contact Turquoise to confirm the order.

Product-specific photos, exact individual product listings, colour/variant choices and actual size selection still need to be added from the Instagram catalogue. The store's WhatsApp/phone contact and payment merchant details have not been supplied, so no fake contact or payment integration is included.

## Stack

- Next.js App Router + TypeScript
- React
- CSS
- Intended deployment: Vercel

## Local development

```bash
npm install
npm run dev
```

Review the `preview` branch before merging or deploying to production.
