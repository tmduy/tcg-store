"use client";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  function choose(next: Locale) {
    document.cookie = `tcg_store_locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    router.refresh();
  }
  return <div className="language-toggle" aria-label="Website language">
    <button type="button" aria-pressed={locale === "en"} onClick={() => choose("en")}><img className="language-flag" src="/flags/gb.svg" alt="" aria-hidden="true"/> EN</button>
    <span aria-hidden="true">/</span>
    <button type="button" aria-pressed={locale === "vi"} onClick={() => choose("vi")}><img className="language-flag" src="/flags/vn.svg" alt="" aria-hidden="true"/> VI</button>
  </div>;
}
