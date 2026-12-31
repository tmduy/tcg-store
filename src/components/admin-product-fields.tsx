import { ProductGalleryUpload } from "@/components/product-gallery-upload";
import { CategorySelect } from "@/components/category-select";

export function ProductFields({ product: p, categories, canEditCost = false }: { product?: any; categories: string[]; canEditCost?: boolean }) {
  return <>
    <div className="formgroup"><label>Tên sản phẩm <span className="required">*</span></label><input required name="name" defaultValue={p?.name}/></div>
    <div className="formgroup"><label>Mã SKU <span className="required">*</span></label><input required name="sku" defaultValue={p?.sku}/></div>
    <div className="formgroup wide"><label>Mô tả</label><textarea name="description" defaultValue={p?.description}/></div>
    <div className="formgroup"><label>Danh mục <span className="required">*</span></label><CategorySelect categories={categories} current={p?.category}/></div>
    <div className="formgroup"><label>Bộ thẻ / Expansion</label><input name="setName" defaultValue={p?.setName||""}/></div>
    <div className="formgroup"><label>Số thẻ</label><input name="cardNumber" defaultValue={p?.cardNumber||""}/></div>
    <div className="formgroup"><label>Độ hiếm</label><input name="rarity" defaultValue={p?.rarity||""}/></div>
    <div className="formgroup"><label>Tình trạng</label><select name="condition" defaultValue={p?.condition||"Near Mint"}><option value="Near Mint">Near Mint</option><option value="Lightly Played">Lightly Played</option><option value="Moderately Played">Moderately Played</option><option value="Sealed">Sealed</option><option value="Not applicable">Không áp dụng</option></select></div>
    <div className="formgroup"><label>Ngôn ngữ</label><select name="language" defaultValue={p?.language==="Japanese"?"Japanese":"English"}><option value="English">English</option><option value="Japanese">Japanese</option></select></div>
    <div className="formgroup"><label>Điểm PSA (không bắt buộc)</label><input name="psaGrade" type="number" min="1" max="10" step="1" placeholder="1-10" defaultValue={p?.psaGrade??""}/></div>
    <div className="formgroup"><label>Đơn vị tiền tệ</label><select name="currency" defaultValue={p?.currency||"VND"}><option value="VND">VND (₫)</option><option value="USD">USD ($)</option></select></div>
    <div className="formgroup"><label>Giá bán <span className="required">*</span></label><input name="price" type="number" min="0" step={p?.currency==="VND"?"1000":".01"} required defaultValue={p?Number(p.price):""}/></div>
    {canEditCost&&<div className="formgroup"><label>Giá nhập (chỉ admin)</label><input name="cost" type="number" min="0" step={p?.currency==="VND"?"1000":".01"} defaultValue={p?.cost?Number(p.cost):""}/></div>}
    <div className="formgroup"><label>Số lượng tồn <span className="required">*</span></label><input name="stock" type="number" min="0" step="1" required defaultValue={p?.stock??0}/></div>
    <div className="formgroup"><label>Ngưỡng tồn kho thấp</label><input name="lowStockThreshold" type="number" min="0" defaultValue={p?.lowStockThreshold??5}/></div>
    <div className="wide"><ProductGalleryUpload initial={p?.imageUrls?.length?p.imageUrls:(p?.imageUrl?[p.imageUrl]:[])}/></div>
    <div className="formgroup"><label>Trạng thái</label><select name="status" defaultValue={p?.status||"DRAFT"}><option value="ACTIVE">Đang bán</option><option value="DRAFT">Bản nháp</option><option value="ARCHIVED">Đã lưu trữ</option></select></div>
    <div className="formgroup"><label>Sản phẩm nổi bật</label><select name="featured" defaultValue={String(p?.featured||false)}><option value="false">Không</option><option value="true">Có</option></select></div>
  </>;
}
