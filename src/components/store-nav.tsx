"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { t, type Locale } from "@/lib/i18n";

const categoryLinks = [
  ["Pokémon Singles", "cards"],
  ["Booster Packs", "packs"],
  ["Booster Boxes", "boxes"],
  ["Accessories", "accessories"],
] as const;

export function StoreNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const allProducts = (pathname === "/products" && !category) || pathname.startsWith("/products/");

  return (
    <nav className="navlinks">
      <Link className={pathname === "/" ? "active" : ""} href="/">{t(locale, "home")}</Link>
      <Link className={allProducts ? "active" : ""} href="/products">{t(locale, "allProducts")}</Link>
      {categoryLinks.map(([value, key]) => (
        <Link
          className={pathname === "/products" && category === value ? "active" : ""}
          href={`/products?category=${encodeURIComponent(value)}`}
          key={value}
        >
          {t(locale, key)}
        </Link>
      ))}
    </nav>
  );
}
