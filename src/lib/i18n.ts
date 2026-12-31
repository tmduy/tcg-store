export type Locale = "en" | "vi";

const strings = {
  en: {
    announcement: "Pokémon from the riverlands", home: "Home", allProducts: "All Products", cards: "Pokémon Cards", packs: "Booster Packs", boxes: "Booster Boxes", accessories: "Accessories", search: "Search cards...", explore: "Explore collection", heroEyebrow: "Your next favorite pull awaits", heroTitleA: "Make room for", heroTitleB: "a little wonder.", heroBody: "Find the cards, packs, and collector essentials that make every opening feel special.", shopYourWay: "Shop your way", findNext: "Find your next favorite", browseAll: "Browse all", picked: "Picked for collectors", featured: "Featured finds", checked: "Freshly checked by our team", arrivalsEyebrow: "The good stuff keeps coming", arrivalsTitle: "New arrivals, fresh from the vault.", arrivalsBody: "See what just landed in the shop.", newArrivals: "Shop new arrivals", justAdded: "Just added", newInShop: "New in the shop", allCollection: "The TCG Store collection", catalogTitle: "Cards & collectibles", catalogSub: "Find a new favorite for your collection.", noProducts: "No products here yet. Check back soon for fresh finds.", items: "items", anyAvailability: "Any availability", inStockFilter: "In stock", soldOut: "Sold out", inStock: "In stock", back: "Back to collection", currentlySoldOut: "Currently sold out", availableNow: "Available now", addToCollection: "Add to collection", cartSoon: "Cart and checkout are coming soon.", details: "Product details", set: "Set", rarity: "Rarity", condition: "Condition", language: "Language", psaGrade: "PSA grade", category: "Category", sku: "SKU", footerAbout: "Pokémon from the riverlands", help: "Help", shipping: "Shipping & returns", contact: "Contact us", privacy: "Privacy policy", findUs: "Find us", carefullyPacked: "Carefully packed", collectorChecked: "Collector checked", shipsQuickly: "Ships quickly", languageName: "Language", english: "English", vietnamese: "Tiếng Việt", minPrice: "Min $", maxPrice: "Max $", allCategories: "All categories", allSets: "All sets", newest: "Newest", lowToHigh: "Price: low to high", highToLow: "Price: high to low", sortName: "Name", filter: "Filter", previous: "Previous", next: "Next", backSoon: "No products match these filters.", storeEmail: "hello@example.com", policy: "Store policies", singles: "Pokémon Singles", etb: "Elite Trainer Boxes", collections: "Collection Boxes", footerCopyright: "Independently owned and operated."
  },
  vi: {
    announcement: "Pokémon đến từ vùng sông nước", home: "Trang chủ", allProducts: "Tất cả sản phẩm", cards: "Thẻ Pokémon", packs: "Gói tăng cường", boxes: "Hộp tăng cường", accessories: "Phụ kiện", search: "Tìm thẻ bài...", explore: "Khám phá bộ sưu tập", heroEyebrow: "Lá bài yêu thích tiếp theo đang chờ bạn", heroTitleA: "Dành chỗ cho", heroTitleB: "một chút kỳ diệu.", heroBody: "Tìm thẻ bài, gói bài và phụ kiện sưu tầm khiến mỗi lần mở gói trở nên đáng nhớ.", shopYourWay: "Mua sắm theo sở thích", findNext: "Tìm món đồ yêu thích tiếp theo", browseAll: "Xem tất cả", picked: "Tuyển chọn cho nhà sưu tầm", featured: "Sản phẩm nổi bật", checked: "Đội ngũ của chúng tôi đã tuyển chọn", arrivalsEyebrow: "Nhiều món hay đang tiếp tục cập bến", arrivalsTitle: "Hàng mới vừa về kho.", arrivalsBody: "Khám phá những sản phẩm vừa lên kệ.", newArrivals: "Mua hàng mới về", justAdded: "Vừa cập nhật", newInShop: "Mới tại cửa hàng", allCollection: "Bộ sưu tập TCG Store", catalogTitle: "Thẻ bài & đồ sưu tầm", catalogSub: "Tìm món đồ mới cho bộ sưu tập của bạn.", noProducts: "Chưa có sản phẩm ở đây. Hãy quay lại để xem hàng mới nhé.", items: "sản phẩm", anyAvailability: "Mọi tình trạng", inStockFilter: "Còn hàng", soldOut: "Hết hàng", inStock: "Còn hàng", back: "Quay lại bộ sưu tập", currentlySoldOut: "Hiện đã hết hàng", availableNow: "Đang có hàng", addToCollection: "Thêm vào bộ sưu tập", cartSoon: "Giỏ hàng và thanh toán sẽ sớm ra mắt.", details: "Thông tin sản phẩm", set: "Bộ thẻ", rarity: "Độ hiếm", condition: "Tình trạng", language: "Ngôn ngữ", psaGrade: "Điểm PSA", category: "Danh mục", sku: "Mã SKU", footerAbout: "Pokémon đến từ vùng sông nước", help: "Hỗ trợ", shipping: "Giao hàng & đổi trả", contact: "Liên hệ", privacy: "Chính sách riêng tư", findUs: "Tìm chúng tôi", carefullyPacked: "Đóng gói cẩn thận", collectorChecked: "Đã kiểm tra kỹ", shipsQuickly: "Giao hàng nhanh", languageName: "Ngôn ngữ", english: "English", vietnamese: "Tiếng Việt", minPrice: "Giá thấp nhất", maxPrice: "Giá cao nhất", allCategories: "Tất cả danh mục", allSets: "Tất cả bộ thẻ", newest: "Mới nhất", lowToHigh: "Giá: thấp đến cao", highToLow: "Giá: cao đến thấp", sortName: "Tên sản phẩm", filter: "Lọc", previous: "Trước", next: "Tiếp", backSoon: "Không tìm thấy sản phẩm phù hợp với bộ lọc.", storeEmail: "hello@example.com", policy: "Chính sách cửa hàng", singles: "Thẻ Pokémon lẻ", etb: "Hộp Huấn Luyện Viên", collections: "Hộp sưu tầm", footerCopyright: "Cửa hàng độc lập, do chúng tôi vận hành."
  }
} as const;
const professionalOverrides: Record<Locale, Partial<Record<keyof typeof strings.en, string>>> = {
  en: {
    cards: "Pokémon Cards", packs: "Booster Packs", boxes: "Booster Boxes", accessories: "Accessories",
    search: "Search Pokémon cards...", explore: "Explore collection",
    heroEyebrow: "Your next favorite pull is waiting", heroBody: "Discover Pokémon cards, booster packs, and collector essentials that make every opening feel special.",
    shopYourWay: "Shop your way", findNext: "Find your next favorite", browseAll: "Browse all",
    picked: "Picked for collectors", featured: "Featured finds", checked: "Checked by our team",
    arrivalsEyebrow: "Fresh drops keep coming", arrivalsTitle: "New arrivals, fresh from the vault.", arrivalsBody: "See what just landed in the shop.",
    newArrivals: "Shop new arrivals", justAdded: "Just added", newInShop: "New in the shop",
    allCollection: "The TCG Store collection", catalogTitle: "Cards & collectibles", catalogSub: "Find something new for your collection.",
    noProducts: "No products found here yet. Check back soon for new arrivals.", items: "items",
    inStockFilter: "In stock", soldOut: "Sold out", inStock: "In stock",
    back: "Back to collection", currentlySoldOut: "Currently sold out", availableNow: "Available now",
    addToCollection: "Add to collection", cartSoon: "Cart and checkout are coming soon.",
    details: "Product details", set: "Set", rarity: "Rarity", condition: "Condition", language: "Language",
    footerAbout: "Pokémon from the riverlands", help: "Help", shipping: "Shipping & returns", contact: "Contact us", privacy: "Privacy policy", findUs: "Find us",
    carefullyPacked: "Carefully packed", collectorChecked: "Collector-checked", shipsQuickly: "Fast shipping",
    minPrice: "Min $", maxPrice: "Max $", allCategories: "All categories", allSets: "All sets", newest: "Newest",
    lowToHigh: "Price: low to high", highToLow: "Price: high to low", sortName: "Name", filter: "Filter",
    previous: "Previous", next: "Next", backSoon: "No products match these filters.",
    singles: "Pokémon Singles", etb: "Elite Trainer Boxes", collections: "Collection Boxes",
  },
  vi: {
    cards: "Thẻ Pokémon", packs: "Gói Booster", boxes: "Hộp Booster", accessories: "Phụ kiện",
    search: "Tìm thẻ Pokémon...", explore: "Khám phá bộ sưu tập",
    heroEyebrow: "Lá bài yêu thích tiếp theo đang chờ bạn", heroBody: "Tìm thẻ Pokémon, gói Booster và phụ kiện sưu tầm để mỗi lần mở gói đều đáng nhớ.",
    shopYourWay: "Mua sắm theo cách bạn thích", findNext: "Tìm món đồ yêu thích tiếp theo", browseAll: "Xem tất cả",
    picked: "Được tuyển chọn cho nhà sưu tầm", featured: "Sản phẩm nổi bật", checked: "Được đội ngũ kiểm tra",
    arrivalsEyebrow: "Hàng mới liên tục cập bến", arrivalsTitle: "Hàng mới vừa về kho.", arrivalsBody: "Xem những món vừa lên kệ.",
    newArrivals: "Mua hàng mới về", justAdded: "Vừa cập nhật", newInShop: "Mới tại cửa hàng",
    allCollection: "Bộ sưu tập TCG Store", catalogTitle: "Thẻ bài & đồ sưu tầm", catalogSub: "Tìm món đồ mới cho bộ sưu tập của bạn.",
    noProducts: "Chưa có sản phẩm phù hợp. Hãy quay lại để xem hàng mới.", items: "sản phẩm",
    inStockFilter: "Còn hàng", soldOut: "Hết hàng", inStock: "Còn hàng",
    back: "Quay lại bộ sưu tập", currentlySoldOut: "Hiện đã hết hàng", availableNow: "Đang có hàng",
    addToCollection: "Thêm vào bộ sưu tập", cartSoon: "Giỏ hàng và thanh toán sẽ sớm ra mắt.",
    details: "Thông tin sản phẩm", set: "Bộ thẻ", rarity: "Độ hiếm", condition: "Tình trạng", language: "Ngôn ngữ",
    footerAbout: "Pokémon đến từ vùng sông nước", help: "Hỗ trợ", shipping: "Giao hàng & đổi trả", contact: "Liên hệ", privacy: "Chính sách riêng tư", findUs: "Tìm chúng tôi",
    carefullyPacked: "Đóng gói cẩn thận", collectorChecked: "Đã kiểm tra kỹ", shipsQuickly: "Giao hàng nhanh",
    minPrice: "Giá thấp nhất", maxPrice: "Giá cao nhất", allCategories: "Tất cả danh mục", allSets: "Tất cả bộ thẻ", newest: "Mới nhất",
    lowToHigh: "Giá: thấp đến cao", highToLow: "Giá: cao đến thấp", sortName: "Tên sản phẩm", filter: "Lọc",
    previous: "Trước", next: "Tiếp", backSoon: "Không tìm thấy sản phẩm phù hợp với bộ lọc.",
    singles: "Thẻ Pokémon lẻ", etb: "Hộp Huấn Luyện Viên", collections: "Hộp sưu tầm",
  },
};
export function t(locale: Locale, key: keyof typeof strings.en): string { return professionalOverrides[locale][key] ?? strings[locale][key] ?? strings.en[key]; }
export function categoryName(locale: Locale, category: string): string {
  const map: Record<string, keyof typeof strings.en> = { "Pokémon Singles":"singles", "Booster Packs":"packs", "Booster Boxes":"boxes", "Elite Trainer Boxes":"etb", "Collection Boxes":"collections", "Accessories":"accessories" };
  const key = map[category];
  return key ? t(locale, key) : category;
}
export function formatPrice(locale: Locale, currency: string, amount: number | { toString(): string }): string {
  return new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US", { style: "currency", currency }).format(Number(amount));
}
