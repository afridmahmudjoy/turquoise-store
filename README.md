# Turquoise Store

A premium, mobile-first storefront for Turquoise Bangladesh.

## Current preview

The `preview` branch contains a responsive Next.js storefront prototype with:
- Current category-level product pricing and size ranges supplied by the store owner
- Product photography sourced from Turquoise's connected Instagram account
- Category filters and an interactive shopping bag
- A product suggestion form that lets customers choose email, WhatsApp, or Instagram for follow-up; suggestions are prepared as a message to the store's WhatsApp inbox
- Checkout-detail form with estimated delivery and the additional 5% online-card discount
- Order-detail copy flow for the customer to send to Turquoise on Instagram
- Delivery, payment and exchange policy sections
- Ready-to-use customer support replies in `docs/customer-support.md`

## Important limitations

This is a **front-end storefront**, not a live commerce system. It does not process payments, create or store orders or product suggestions, reserve inventory, send reminders automatically, connect a courier, or sync the Instagram catalogue. The order form prepares an order request for the customer to send to Turquoise. Product suggestions are prepared as a WhatsApp message; the customer must open WhatsApp and tap Send. The team can then follow up manually through the contact method the customer chose. Online card payment and its additional 5% discount must be arranged with Turquoise in chat.

The storefront summarizes products by category. Customers should use the linked Instagram profile to browse current individual listings and colours, then confirm the exact variant and size with Turquoise. Payment merchant details are not configured, so no payment integration is included.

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

The `preview` branch is connected to the current Vercel deployment. Confirm that the Vercel production branch and domain point to this branch before treating changes as published.
