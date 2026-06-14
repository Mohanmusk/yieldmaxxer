"use client";

import { Logo } from "./Logo";
import { useModal } from "./ModalProvider";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const { openModal } = useModal();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.06] bg-white">
      <nav className="container-main flex h-16 items-center justify-between">
        <a href="#" aria-label="Yieldmaxxer home">
          <Logo />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-secondary text-gray-700 transition-colors duration-150 hover:text-black"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={openModal}
            className="rounded-sm bg-black px-4 py-2 text-secondary text-white transition-opacity duration-150 hover:opacity-85"
          >
            Get early access
          </button>
        </div>

        <button
          type="button"
          onClick={openModal}
          className="rounded-sm bg-black px-3 py-2 text-secondary text-white transition-opacity duration-150 hover:opacity-85 md:hidden"
        >
          Early access
        </button>
      </nav>
    </header>
  );
}
