import Prose from "@/components/Prose";
export const metadata = { title: "Privacy Policy" };
export default function Page() {
  return <Prose title="Privacy Policy" intro="Last updated: December 2026" sections={[
    ["What we collect", "Your name, email, profile photo and the orders, reviews and wishlist you create. Payments are handled by SSLCommerz; we never see or store your card or mobile wallet details."],
    ["How we use it", "To run your account, process purchases, let you download files you bought, show verified reviews and keep the marketplace safe."],
    ["Private files", "Digital products are stored privately. Only the buyer who completed payment can download a file."],
    ["Sharing", "We do not sell your data. Creators see only the order information needed to deliver a sale."],
    ["Your choices", "You can update your profile at any time. Contact us to delete your account."],
  ]} />;
}
