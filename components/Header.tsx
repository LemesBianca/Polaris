"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "#taekwondo", label: "Taekwondo" },
  { href: "#turmas", label: "Turmas" },
  { href: "#mestra", label: "Mestra" },
  { href: "#metodologia", label: "Metodologia" },
  { href: "#ambiente", label: "Ambiente" },
  { href: "#feedbacks", label: "Feedbacks" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-black/90 backdrop-blur border-b border-zinc-800 rounded-t-[40px]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-3">
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>

        <nav className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white font-medium hover:text-yellow-500 transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Link
          href="/ambiente_aluno"
          className="inline-flex justify-center border border-yellow-500 rounded-[10px] px-4 py-2
          bg-yellow-500 text-black font-medium hover:bg-yellow-400 hover:scale-105 transition-all duration-300"
        >
          Ambiente do aluno
        </Link>
      </div>

      <nav
        id="menu-mobile"
        className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-96 border-t border-zinc-800" : "max-h-0"}`}
      >
        <ul className="flex flex-col items-center py-2">
          {links.map((link) => (
            <li key={link.href} className="w-full">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-center py-3 text-white font-medium hover:text-yellow-500 transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
