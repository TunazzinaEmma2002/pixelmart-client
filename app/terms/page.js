import Prose from "@/components/Prose";
export const metadata = { title: "Terms & Conditions" };
export default function Page() {
  return <Prose title="Terms & Conditions" intro="Last updated: December 2026" sections={[
    ["Accounts", "New accounts are buyers. Buyers may apply to become sellers; an admin reviews each application."],
    ["Buying", "A purchase gives you a personal licence to use the file as described by the creator. Files may not be resold or redistributed."],
    ["Selling", "Sellers must own the rights to what they upload. Products are reviewed by an admin before they appear. PixelMart keeps a 10% commission and the seller receives 90%."],
    ["Refunds", "Digital files cannot be returned. If a file is broken, contact support within 7 days."],
    ["Reviews", "Only verified buyers can review. Abusive reviews may be removed by an admin with a reason."],
  ]} />;
}
