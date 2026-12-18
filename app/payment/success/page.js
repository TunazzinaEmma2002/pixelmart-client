import { Suspense } from "react";
import PaymentResult from "@/components/PaymentResult";
export const metadata = { title: "Payment success" };
export default function Page() { return <Suspense><PaymentResult kind="success" /></Suspense>; }
