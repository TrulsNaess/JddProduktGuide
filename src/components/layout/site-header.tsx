"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cartCount, onCartUpdated } from "@/src/services/cart/session";

const navItems = [
  { href: "/", label: "Hjem" },
  { href: "/products", label: "Produkter" },
  { href: "/guide", label: "Produktguide" },
  { href: "/about", label: "Om løsningen" },
];

export function SiteHeader() {
  const [itemsInCart, setItemsInCart] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const sync = () => setItemsInCart(cartCount());
    sync();
    return onCartUpdated(sync);
  }, []);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchQuery.trim();
    router.push(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="bg-[#191919] text-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <span>Produktguide for JDD Utstyr</span>
          <span className="hidden sm:inline">Fri frakt ved større ordre</span>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="JDD ProduktGuide – forsiden" className="flex items-center gap-3">
          <Image
            src="/jddutstyr-logo.png"
            alt="JDD Utstyr"
            width={170}
            height={64}
            className="h-12 w-auto"
          />
        </Link>
        <form
          role="search"
          onSubmit={submitSearch}
          className="order-last flex w-full md:order-none md:ml-4 md:w-auto md:flex-1"
        >
          <label htmlFor="site-product-search" className="sr-only">
            Søk i produkter
          </label>
          <input
            id="site-product-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Søk etter produkt eller kategori"
            className="h-11 min-w-0 flex-1 border-2 border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#d71920]"
          />
          <button
            type="submit"
            className="h-11 border-2 border-l-0 border-[#d71920] bg-[#d71920] px-5 text-sm font-bold !text-white hover:bg-[#b51218]"
          >
            Søk
          </button>
        </form>
        <nav aria-label="Hovednavigasjon" className="ml-auto flex flex-wrap items-center gap-1 text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded px-3 py-2 font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-[#d71920]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/cart"
            className="ml-1 rounded border-2 border-[#d71920] bg-[#d71920] px-4 py-2 font-bold !text-white hover:border-[#b51218] hover:bg-[#b51218]"
          >
            Handlekurv ({itemsInCart})
          </Link>
        </nav>
      </div>
    </header>
  );
}
