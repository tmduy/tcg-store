import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const products = [
  {
    sku: "WST-ME05-ETB",
    slug: "pokemon-tcg-me05-pitch-black-elite-trainer-box",
    name: "Pokémon TCG ME05 Pitch Black Elite Trainer Box (English)",
    description: "Hộp Elite Trainer Box tiếng Anh thuộc bản mở rộng Mega Evolution — Pitch Black (ME05). Bộ sản phẩm gồm 9 gói bài ME05, 1 thẻ promo full-art Zarude, 65 bọc bài, 40 thẻ Năng lượng, sách hướng dẫn, 6 xúc xắc sát thương, 1 xúc xắc lớn, đồng xu chủ đề, hộp lưu trữ có ngăn chia và mã chơi trực tuyến.",
    category: "Elite Trainer Boxes",
    setName: "Mega Evolution — Pitch Black (ME05)",
    price: "3050000",
    imageUrls: [
      "https://cdn.hstatic.net/products/1000231532/op_pokemon_tcg_me05_pitch_black_elite_trainer_box_tieng_anh_chinh_hang_1e9335ad82714a7cada3307bade32753_master.jpg",
      "https://cdn.hstatic.net/products/1000231532/ben_trong_hop_pokemon_tcg_me05_pitch_black_elite_trainer_box_tieng_anh_10f35103f29743e9b8d474e7c2ff74fd_master.jpg",
      "https://cdn.hstatic.net/products/1000231532/h_black_elite_trainer_box_tieng_anh_bao_gom_9_booster_pack_pitch_black_93be4d5c6d2d46e89a7c1f6a45b0e756_master.jpg",
      "https://cdn.hstatic.net/products/1000231532/leeve_cua_hop_pokemon_tcg_me05_pitch_black_elite_trainer_box_tieng_anh_e39df26bc65741eb9bbf1c31c645b899_master.jpg"
    ]
  },
  {
    sku: "WST-ME03-ETB",
    slug: "pokemon-tcg-me03-perfect-order-elite-trainer-box",
    name: "Pokémon TCG ME03 Perfect Order Elite Trainer Box (English)",
    description: "Hộp Elite Trainer Box tiếng Anh thuộc bản mở rộng Mega Evolution — Perfect Order (ME03). Bên trong có 9 gói bài ME03, 1 thẻ promo Tyrunt Illustration Rare full-art, 65 bọc bài, 40 thẻ Năng lượng, sách hướng dẫn, 6 xúc xắc sát thương, 1 xúc xắc lớn, đồng xu chủ đề, hộp lưu trữ có ngăn chia và mã chơi trực tuyến.",
    category: "Elite Trainer Boxes",
    setName: "Mega Evolution — Perfect Order (ME03)",
    price: "2990000",
    imageUrls: [
      "https://cdn.hstatic.net/products/1000231532/b9c5ef904f0548deb551414f8574d291_2b9a8f53fcac42b6b85ed22673f639ca_master.jpg",
      "https://cdn.hstatic.net/products/1000231532/evolution_perfect_order_elite_trainer_box_lam_qua_tang_cao_cap_cho_fan_27369fd3fdba446384b03c892a9d0931_master.jpg",
      "https://cdn.hstatic.net/products/1000231532/volution_perfect_order_elite_trainer_box_giao_nhanh_trong_ngay_gia_tot_f49356a6975c45e7880213e1de3a3f89_master.jpeg",
      "https://cdn.hstatic.net/products/1000231532/evolution_perfect_order_elite_trainer_box_ship_hoa_toc_1_tieng_gia_tot_8de20094784f42029b3f9b6434856824_master.jpeg"
    ]
  }
];

async function main() {
  for (const item of products) {
    const existing = await db.product.findUnique({ where: { sku: item.sku } });
    if (existing) {
      await db.product.update({ where: { sku: item.sku }, data: { imageUrl: item.imageUrls[0], imageUrls: item.imageUrls } });
      console.log(`Updated gallery for existing ${item.sku}.`);
      continue;
    }
    const product = await db.product.create({ data: {
      ...item,
      imageUrl: item.imageUrls[0],
      condition: "Sealed",
      language: "English",
      currency: "VND",
      stock: 0,
      lowStockThreshold: 2,
      status: "ACTIVE",
      featured: false
    }});
    console.log(`Created ${product.name} (/products/${product.slug}).`);
  }
}

main().finally(() => db.$disconnect());
