// Run inside the pixelmart-client folder:  node finish-client.mjs
// 1) removes the demo-accounts box from the login page  2) updates README with live links and demo accounts
import fs from "node:fs";

const CLIENT = "https://pixelmart-client-silk.vercel.app";
const SERVER = "https://pixelmart-server-kohl.vercel.app";

// 1) login page: hide the demo box
let p = "components/AuthForm.js";
if (fs.existsSync(p)) {
  let s = fs.readFileSync(p, "utf8");
  const lines = s.split("\n").filter((l) => !l.startsWith('  const d = [["Admin"'));
  s = lines.map((l) => (l.startsWith('  return <div className="mt-4 rounded-xl bg-indigo-soft p-3 text-xs">') ? "  return null;" : l)).join("\n");
  fs.writeFileSync(p, s);
  console.log("updated", p);
}

// 2) README
p = "README.md";
let r = fs.readFileSync(p, "utf8");
const demo = `- **Live site:** ${CLIENT}
- **Live API (server):** ${SERVER}
- **Server repo:** https://github.com/TunazzinaEmma2002/pixelmart-server

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@pixelmart.com | Demo@123 |
| Seller | seller@pixelmart.com | Demo@123 |
| Buyer | buyer@pixelmart.com | Demo@123 |

**Test payment (Stripe test mode):** card \`4242 4242 4242 4242\`, any future expiry date, any CVC. No real money is charged.
`;
r = r.replace(/- \*\*Live site:\*\*.*\n- \*\*Server repo:\*\*.*\n- \*\*Admin login:\*\*.*\n/, demo);
r = r.replace(/SSLCommerz/g, "Stripe");
fs.writeFileSync(p, r);
console.log("updated", p);
console.log("\nDone. Now commit and push.");
