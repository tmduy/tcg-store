import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CategoryTiles, Footer, Header, Perks, ProductGrid } from "@/components/store";
import { t } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
export const dynamic="force-dynamic";

export default async function Home(){
  const locale=await getLocale();
  return <><Header locale={locale}/><main>
    <section className="hero"><div className="wrap"><div className="herobox"><div className="hero-copy"><div className="eyebrow">{t(locale,"heroEyebrow")}</div><h1>{t(locale,"heroTitleA")}<br/>{t(locale,"heroTitleB")}</h1><p>{t(locale,"heroBody")}</p><Link className="btn" href="/products">{t(locale,"explore")} <ArrowRight size={15}/></Link></div><div className="orb"><span/></div></div><Perks locale={locale}/></div></section>
    <section className="section" style={{paddingTop:25}}><div className="wrap"><div className="sectionhead"><div><div className="eyebrow">{t(locale,"justAdded")}</div><h2>{t(locale,"newInShop")}</h2></div><Link className="quiet" href="/products?sort=newest">{t(locale,"browseAll")} <ArrowRight size={14} style={{verticalAlign:"middle"}}/></Link></div><ProductGrid take={4} locale={locale}/><div className="arrival"><div><div className="eyebrow">{t(locale,"arrivalsEyebrow")}</div><h2>{t(locale,"arrivalsTitle")}</h2><div className="quiet">{t(locale,"arrivalsBody")}</div></div><Link className="btn dark" href="/products?sort=newest">{t(locale,"newArrivals")} <ArrowRight size={15}/></Link></div></div></section>
    <section className="section"><div className="wrap"><div className="sectionhead"><div><div className="eyebrow">{t(locale,"shopYourWay")}</div><h2>{t(locale,"findNext")}</h2></div><Link className="quiet" href="/products">{t(locale,"browseAll")} <ArrowRight size={14} style={{verticalAlign:"middle"}}/></Link></div><CategoryTiles locale={locale}/></div></section>
    <section className="section" style={{paddingTop:15}}><div className="wrap"><div className="sectionhead"><div><div className="eyebrow">{t(locale,"picked")}</div><h2>{t(locale,"featured")}</h2></div><span className="quiet">{t(locale,"checked")}</span></div><ProductGrid where={{featured:true}} take={4} locale={locale}/></div></section>
  </main><Footer locale={locale}/></>;
}
