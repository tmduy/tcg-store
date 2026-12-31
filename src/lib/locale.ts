import "server-only";
import { cookies } from "next/headers";
import type { Locale } from "@/lib/i18n";

export async function getLocale(): Promise<Locale> {
  const saved = (await cookies()).get("tcg_store_locale")?.value;
  return saved === "en" ? "en" : "vi";
}
