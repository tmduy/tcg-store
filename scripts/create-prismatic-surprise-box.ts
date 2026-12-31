import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const sku = "WST-SV85-SURPRISEBOX";

async function main() {
  const existing = await db.product.findUnique({ where: { sku } });
  if (existing) {
    console.log(`Product already exists: ${existing.name} (${existing.sku}). No changes made.`);
    return;
  }
  const product = await db.product.create({
    data: {
      sku,
      slug: "pokemon-tcg-sv85-prismatic-evolutions-surprise-box",
      name: "Pokémon TCG SV8.5 Prismatic Evolutions Surprise Box (English)",
      description: "Hộp sưu tầm tiếng Anh thuộc dòng Pokémon TCG Scarlet & Violet – Prismatic Evolutions (SV8.5), lấy chủ đề Eevee và các dạng tiến hóa. Mỗi hộp gồm 4 gói bài SV8.5, 1 thẻ foil promo ngẫu nhiên trong 9 mẫu Eeveelution, hộp đựng bài kèm 4 thanh chia ngăn cùng chủ đề và 1 mã sử dụng trong trò chơi trực tuyến.",
      category: "Collection Boxes",
      setName: "Scarlet & Violet — Prismatic Evolutions (SV8.5)",
      condition: "Sealed",
      language: "English",
      currency: "VND",
      price: "2690000",
      stock: 0,
      lowStockThreshold: 2,
      status: "ACTIVE",
      featured: false
    }
  });
  console.log(`Created ${product.name}; product page: /products/${product.slug}`);
}

main().finally(() => db.$disconnect());
