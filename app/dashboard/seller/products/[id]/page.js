"use client";
import { use } from "react";
import { ProductForm } from "@/components/dash/Seller";
export default function Page({ params }) { const { id } = use(params); return <ProductForm id={id} />; }
