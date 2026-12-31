import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const images = [
  "https://cdn.hstatic.net/products/1000231532/_thumb_1-1_pokemon_tcg_sv8.5_prismatic_evolutions_surprise_box_english_dc26ad7116234e7aaac9eb487c0f0bd6_medium.jpeg",
  "https://cdn.hstatic.net/products/1000231532/_trong_hop_pokemon_tcg_sv8.5_prismatic_evolutions_surprise_box_english_17c710ec44b2415980fe9fc1091b85e3_master.jpeg",
  "https://cdn.hstatic.net/products/1000231532/matic_evolutions_surprise_box_english_chua_4_pack_scarlet_violet_eevee_9215733f092243da9748991333856da0_master.jpg",
  "https://cdn.hstatic.net/products/1000231532/the_lay_tu_pokemon_tcg_sv8.5_prismatic_evolutions_surprise_box_english_6d932a424c274789948dc4a66c1db53e_master.jpeg"
];

async function main() {
  const product = await db.product.update({
    where: { sku: "WST-SV85-SURPRISEBOX" },
    data: { imageUrl: images[0], imageUrls: images }
  });
  console.log(`Saved ${product.imageUrls.length} product images for ${product.sku}.`);
}

main().finally(() => db.$disconnect());
