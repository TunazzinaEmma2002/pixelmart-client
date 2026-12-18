import { Suspense } from "react";
import PaymentResult from "@/components/PaymentResult";
export const metadata = { title: "Payment failed" };
export default function Page() { return <Suspense><PaymentResult kind="failed" /></Suspense>; }
