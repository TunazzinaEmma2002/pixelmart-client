// Creates the 3 demo accounts (admin, seller, buyer) with the password Demo@123.
// Run:  npm run seed:users      (needs .env.local with MONGODB_URI, BETTER_AUTH_SECRET)
import { config } from "dotenv";
config({ path: ".env.local" }); config();
const { auth } = await import("../lib/auth.js");
const { MongoClient } = await import("mongodb");

const demo = [
  ["PixelMart Admin", "admin@pixelmart.com", "admin"],
  ["Demo Seller", "seller@pixelmart.com", "seller"],
  ["Demo Buyer", "buyer@pixelmart.com", "buyer"],
];
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const users = client.db(process.env.MONGODB_DB || "pixelmart").collection("user");
for (const [name, email, role] of demo) {
  if (!(await users.findOne({ email }))) {
    await auth.api.signUpEmail({ body: { name, email, password: "Demo@123", image: `https://i.pravatar.cc/200?u=${email}` } });
    console.log("created", email);
  }
  // role can only be set here (or by an admin); the sign-up form can never choose it
  const set = { role };
  if (role === "seller") set.sellerApplication = { status: "approved", storeName: "Demo Studio", storeDescription: "Demo seller store for the assignment review.", experience: "expert", productTypes: ["UI kits"], phone: "01700000000", submittedAt: new Date(), reviewedAt: new Date() };
  await users.updateOne({ email }, { $set: set });
}
console.log("Done. Password for all demo accounts: Demo@123");
await client.close();
process.exit(0);
