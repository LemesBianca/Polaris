"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="fixed top-4 left-4 md:top-8 md:left-8 z-50
      bg-transparent text-white text-2xl md:text-3xl
      hover:opacity-70 transition-opacity duration-200
      flex items-center justify-center w-10 h-10 md:w-12 md:h-12"
      aria-label="Voltar"
    >
      ←
    </button>
  );
}
