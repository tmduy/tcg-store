import type { Metadata } from "next";
import "./globals.css";
import { getLocale } from "@/lib/locale";
import { ContactBubble } from "@/components/contact-bubble";
export async function generateMetadata():Promise<Metadata>{const locale=await getLocale();const vi=locale==="vi";const title=vi?"TCG Store | Pokémon đến từ vùng sông nước":"TCG Store | Pokémon from the riverlands";const description=vi?"Thẻ Pokémon, gói Booster, hộp Booster và phụ kiện sưu tầm tại TCG Store.":"Pokémon cards, booster packs, boxes, and collector accessories at TCG Store.";return{metadataBase:new URL("https://your-project.vercel.app"),title,description,applicationName:"TCG Store",openGraph:{type:"website",url:"/",siteName:"TCG Store",locale:vi?"vi_VN":"en_US",title,description,images:[{url:"/og-tcg-store.png",width:1200,height:630,alt:"TCG Store — Pokémon from the riverlands"}]},twitter:{card:"summary_large_image",title,description,images:["/og-tcg-store.png"]}};}
export default async function RootLayout({children}:{children:React.ReactNode}){const locale=await getLocale();return <html lang={locale}><body suppressHydrationWarning>{children}<ContactBubble/></body></html>}
