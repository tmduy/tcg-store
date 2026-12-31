import Link from "next/link";
import { Suspense } from "react";
import { Search, ShoppingBag, Zap, ShieldCheck, PackageCheck } from "lucide-react";
import type { Product } from "@prisma/client";
import { db } from "@/lib/db";
import { MobileNav } from "@/components/mobile-nav";
import { LanguageToggle } from "@/components/language-toggle";
import { categoryName, formatPrice, t, type Locale } from "@/lib/i18n";
import { BrandLogo } from "@/components/brand-logo";
import { StoreNav } from "@/components/store-nav";

export function Header({ locale }: { locale: Locale }) {
  return <><div className="announcement">{t(locale,"announcement")}</div><header className="nav"><div className="wrap navinner">
    <BrandLogo/>
    <Suspense fallback={<nav className="navlinks"/>}><StoreNav locale={locale}/></Suspense>
    <Link className="search" href="/products"><Search size={15}/><span>{t(locale,"search")}</span></Link><LanguageToggle locale={locale}/><Link className="cart" href="/products" aria-label="Shopping bag"><ShoppingBag size={17}/></Link><Suspense fallback={null}><MobileNav locale={locale}/></Suspense>
  </div></header></>;
}

export function Footer({ locale }: { locale: Locale }) {
  return <footer className="footer"><div className="wrap"><div className="footergrid"><div><BrandLogo className="footer-logo"/><p>{t(locale,"footerAbout")}</p></div><div><h4>{t(locale,"explore")}</h4><p><Link href="/products">{t(locale,"allProducts")}</Link><br/><Link href="/products?category=Pok%C3%A9mon+Singles">{t(locale,"singles")}</Link><br/><Link href="/products?category=Booster+Packs">{t(locale,"packs")}</Link></p></div><div><h4>{t(locale,"help")}</h4><p><Link className="footer-policy-link" href="/shipping-returns">{t(locale,"shipping")}</Link><br/><Link className="footer-policy-link" href="/privacy">{t(locale,"privacy")}</Link></p></div><div><h4>{t(locale,"findUs")}</h4><p>Phone: <a href="tel:+84999999999">0999999999</a><br/><a className="footer-social-link" href="https://example.com/facebook" target="_blank" rel="noopener noreferrer">Facebook</a><br/><a className="footer-social-link" href="https://example.com/zalo" target="_blank" rel="noopener noreferrer">Zalo</a><br/><a className="footer-social-link" href="https://example.com/tiktok" target="_blank" rel="noopener noreferrer">TikTok</a></p></div></div><div className="copyright">© 2026 TCG Store. {t(locale,"footerCopyright")}</div></div></footer>;
}

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const image = product.imageUrls[0] || product.imageUrl;
  return <Link href={`/products/${product.slug}`} className="product"><div className="productimg">{image?<img src={image} alt={product.name}/>:<div className="fakecard">✦</div>}<span className="badge">{product.featured?(locale==="vi"?"Nổi bật":"Staff pick"):categoryName(locale,product.category)}</span></div><div className="productinfo"><div className="set">{product.setName||categoryName(locale,product.category)}</div><h3>{product.name}</h3><div className={`stock ${product.stock===0?"out":""}`}>{product.stock>0?t(locale,"inStock"):t(locale,"soldOut")}</div><div className="price">{formatPrice(locale,product.currency,product.price)}</div></div></Link>;
}

export async function ProductGrid({where={},take=8,skip=0,orderBy={createdAt:"desc"},locale}:{where?:any;take?:number;skip?:number;orderBy?:any;locale:Locale}) {
  const products=await db.product.findMany({where:{status:"ACTIVE",...where},take,skip,orderBy});
  if(!products.length)return <div className="empty">{t(locale,"noProducts")}</div>;
  return <div className="products">{products.map(p=><ProductCard product={p} locale={locale} key={p.id}/>)}</div>;
}

export function CategoryTiles({locale}:{locale:Locale}) {
  const categories:Array<[string,string]>=[["🃏","Pokémon Singles"],["✨","Booster Packs"],["📦","Booster Boxes"],["🌟","Elite Trainer Boxes"],["🎁","Collection Boxes"],["🛡️","Accessories"]];
  return <div className="categories">{categories.map(([icon,canonical])=><Link className="category" href={`/products?category=${encodeURIComponent(canonical)}`} key={canonical}><span className="cat-icon">{icon}</span><strong>{categoryName(locale,canonical)}</strong></Link>)}</div>;
}

export function Perks({locale}:{locale:Locale}) { return <div style={{display:"flex",gap:20,flexWrap:"wrap",color:"#718095",fontSize:11,marginTop:22}}><span><ShieldCheck size={15} style={{verticalAlign:"middle"}}/> {t(locale,"carefullyPacked")}</span><span><PackageCheck size={15} style={{verticalAlign:"middle"}}/> {t(locale,"collectorChecked")}</span><span><Zap size={15} style={{verticalAlign:"middle"}}/> {t(locale,"shipsQuickly")}</span></div>; }
