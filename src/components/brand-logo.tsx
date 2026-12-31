import Link from "next/link";

export function BrandLogo({ className = "" }: { className?: string }) {
  return <Link href="/" className={`brand-logo-link ${className}`} aria-label="TCG Store home"><img src="/tcg-store-logo.svg" alt="TCG Store" width={540} height={180} className="brand-logo-image"/></Link>;
}