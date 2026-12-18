import { Suspense } from "react";
import ExploreClient from "./ExploreClient";
import { CardGridSkeleton } from "@/components/ui";

export const metadata = { title: "Explore" };
export default function Explore() {
  return <Suspense fallback={<div className="container-x py-10"><CardGridSkeleton /></div>}><ExploreClient /></Suspense>;
}
