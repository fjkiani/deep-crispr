import Link from "next/link";
import { Dna } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="DeepCrispr.ai">
      <Dna className="w-8 h-8 text-violet-600" />
      <span className="text-xl font-bold tracking-tight text-gray-900">DeepCrispr.ai</span>
    </Link>
  );
}
