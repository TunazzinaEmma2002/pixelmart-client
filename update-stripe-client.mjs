// Run inside the pixelmart-client folder:  node update-stripe-client.mjs
// Changes the payment wording from SSLCommerz to Stripe. Safe to run twice.
import fs from "node:fs";

const edits = {
  "app/checkout/page.js": [
    ["Pay with SSLCommerz", "Pay with Stripe"],
    ["bKash, Nagad, Rocket and cards. You will return here after paying.", "Secure card payment by Stripe (test mode). Use card 4242 4242 4242 4242, any future date, any CVC. Charged in USD at ৳120 = $1."],
  ],
  "app/product/[id]/ProductView.js": [["Secure payment with SSLCommerz", "Secure payment with Stripe"]],
  "app/privacy/page.js": [["Payments are handled by SSLCommerz; we never see or store your card or mobile wallet details.", "Payments are handled by Stripe; we never see or store your card details."]],
  "app/about/page.js": [["secure SSLCommerz payments", "secure Stripe payments"]],
  "README.md": [],
  "components/dash/Admin.js": [["Verified through the SSLCommerz validator", "Verified with Stripe Checkout"]],
  "components/HomeClient.js": [
    ["Every payment is verified with SSLCommerz before your file unlocks.", "Every payment is verified with Stripe before your file unlocks."],
    ["Check out safely with SSLCommerz (bKash, Nagad, cards).", "Check out safely with Stripe (card payment)."],
  ],
};

let changed = 0;
for (const [file, list] of Object.entries(edits)) {
  if (!fs.existsSync(file)) { console.log("skip (not found):", file); continue; }
  let s = fs.readFileSync(file, "utf8");
  const before = s;
  for (const [from, to] of list) s = s.split(from).join(to);
  s = s.replace(/SSLCommerz/g, "Stripe"); // anything left over
  if (s !== before) { fs.writeFileSync(file, s); changed++; console.log("updated", file); }
}
console.log(changed ? `\nDone, ${changed} file(s) updated.` : "\nNothing to change (already done).");
