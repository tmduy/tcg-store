import Link from "next/link";
import { saveProduct } from "@/app/actions";
import { ProductFields } from "@/components/admin-product-fields";
import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function NewProduct() {
  const user = await requireStaff();
  const categories = await db.category.findMany({ orderBy: { name: "asc" }, select: { name: true } });
  return <><div className="adminhead"><div><div className="eyebrow">Quản lý danh mục</div><h1>Thêm sản phẩm mới</h1></div><Link href="/admin/products" className="quiet">Hủy</Link></div><form action={saveProduct} className="panel formgrid"><ProductFields categories={categories.map(x=>x.name)} canEditCost={user.role === "ADMIN"}/><div className="wide"><button className="btn dark">Tạo sản phẩm</button></div></form></>;
}
