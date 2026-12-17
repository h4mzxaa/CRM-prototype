# OrderBolt — Static CRM Prototype

**Tagline:** Drop a screenshot. Get an invoice. Zero typing.

A high-fidelity, browser-only prototype for Pakistani online sellers who receive orders through WhatsApp. It demonstrates the OrderBolt workflow with dummy data and simulated AI extraction.

## Run it

Extract the entire ZIP. Keep index.html, layout.css, animations/ and vendor/ together. Open index.html in Chrome or Edge. The local copy includes Inter, SheetJS and html2pdf.js. No server or build step is needed. WhatsApp sharing requires internet.

The chart shows an illustrative week. Period filters use order dates for sales, amounts received against those orders, outstanding amounts and top customers. Expenses use their entry date. Pending payments and risk badges cover all records.

## Demo flow

Use the green menu button to open the floating sidebar. Close it with the X, Escape or a click outside. Choose a workspace screen or jump to search, customer badges or the sales chart. The amber count shows pending invoices.

1. Open the Dashboard and review sales, received payments, outstanding dues, expenses, profit, customer badges, pending payments, top customers, and the seven-day chart.
2. Open **New Order** and drop an image or choose **Use Demo Screenshot (AI)**.
3. The prototype runs a timed, simulated extraction and fills the sample order. This is not real OCR or AI.
4. Review the fields and select **Save Order & Generate Invoice**.
5. The invoice opens with a unique `INV-2026-XXXX` number. Download the PDF, then use **Share PDF on WhatsApp** to open regular WhatsApp with a text summary. Attach the downloaded PDF manually in WhatsApp.
6. Open **Invoices & Payments** to add full or partial manual payments. Every payment is appended to the ledger; previous entries are not overwritten.
7. Toggle **Online / Offline** in the header. Offline mode pauses simulated AI capture, shows an amber banner, and allows manual order entry. Orders created offline are marked unsynced; reconnecting marks them synced in this local demo.
8. Open **Expenses & Import** to add an expense or import old `.xlsx`, `.xls`, or `.csv` records with SheetJS.
9. Use **Reset Demo** to restore the original dummy records.

## Motion and visual effects

The dedicated `animations/` folder contains the motion layer:

- `motion.css` — enhanced emerald typography, focus states, card sheen, hover lift, and ambient color motion.
- `motion.js` — Native Web Animations, IntersectionObserver and requestAnimationFrame for card/text entrances, animated collection gauge, scroll-triggered chart drawing, growing data bars, invoice modal transitions, toast motion, and scroll progress.
- Motion respects the browser's reduced-motion accessibility preference. No blinking or strobing effects are used.

## Screens

- **Dashboard:** collection gauge, profit spotlight, KPI cards, pending payments, customer risk badges, seven-day sales chart, and top customers.
- **New Order:** screenshot drag/drop, simulated AI fill, editable order form, and invoice generation.
- **Invoices & Payments:** invoice cards, status badges, invoice preview, and append-only manual payment entries.
- **Expenses & Import:** expense entry, expense breakdown, and Excel/CSV import.

## Dummy data

The initial four orders are seeded exactly as follows:

| Invoice | Customer | Total | Received | Due | Status |
|---|---|---:|---:|---:|---|
| INV-2026-0001 | Ayesha Khan | PKR 10,200 | PKR 5,100 | PKR 5,100 | Partial |
| INV-2026-0002 | Sara Ali | PKR 18,000 | PKR 18,000 | PKR 0 | Paid |
| INV-2026-0003 | Hina Tariq | PKR 15,000 | PKR 8,100 | PKR 6,900 | Partial |
| INV-2026-0004 | Bilal Ahmed | PKR 6,800 | PKR 6,800 | PKR 0 | Paid |

- Sales: **PKR 50,000**
- Received: **PKR 38,000**
- Outstanding: **PKR 12,000**
- Collection: **76%**
- Expenses: Stock PKR 30,000 + Delivery PKR 3,000 + Ads PKR 2,000 = **PKR 35,000**
- Profit: Sales − Stock cost − operating expenses = **PKR 15,000**
- Next invoice: **INV-2026-0005**

Customer badges are based on the customer's latest order: unpaid = **Bad Debt**, partial = **Late Payer**, paid = **Good Payer**. The demo uses same-day sample dates, so it does not independently measure real payment lateness.

## Local demo storage

Edits are stored in this browser's `localStorage` under `orderbolt-static-prototype-v1`. They stay on this device/browser only. **Reset Demo** clears those prototype changes and restores the seed data. Clicking WhatsApp share opens a summary on wa.me. Use demo data only.

## Strict scope exclusions

This prototype does **not** include:

- A backend, server database, cloud storage, or real AI/OCR.
- WhatsApp Business API, API keys, automatic messaging, or automatic PDF attachment.
- Inventory or stock management (the Stock expense category is only an expense entry).
- Multi-user authentication, roles, or permissions.
- Supplier management.
- Online payment gateway or payment collection.
- Returns/refunds module.
- Multi-branch support.

Payments are entered manually by the seller after they receive and verify payment separately (cash, bank transfer, Easypaisa, JazzCash, or another method). OrderBolt does not receive or process customer payments.

## Prototype vs future product

This is **Phase 1 only**: static UI, local demo state, dummy data, simulated extraction, and click-through interactions. Real database/auth, production PDF workflow, production-grade import validation, AI extraction, and robust offline synchronization belong to later phases and are not implemented here.
