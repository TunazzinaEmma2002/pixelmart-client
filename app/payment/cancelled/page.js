import { Suspense } from "react";
import PaymentResult from "@/components/PaymentResult";
export const metadata = { title: "Payment cancelled" };
export default function Page() { return <Suspense><PaymentResult kind="cancelled" /></Suspense>; }
