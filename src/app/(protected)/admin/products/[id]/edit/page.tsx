import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { saveProduct } from "@/app/actions";
import { ProductFields } from "@/components/admin-product-fields";
import { requireStaff } from "@/lib/auth";
export const dynamic = "force-dynamic";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, user, categories] = await Promise.all([db.product.findUnique({ where: { id } }), requireStaff(), db.category.findMany({ orderBy: { name: "asc" }, select: { name: true } })]);
  if (!product) notFound();
  return <><div className="adminhead"><div><div className="eyebrow">Quản lý danh mục</div><h1>Chỉnh sửa sản phẩm</h1></div><Link href="/admin/products" className="quiet">Hủy</Link></div><form action={saveProduct} className="panel formgrid"><input type="hidden" name="id" value={product.id}/><ProductFields product={product} categories={categories.map(x=>x.name)} canEditCost={user.role === "ADMIN"}/><div className="wide"><button className="btn dark">Lưu thay đổi</button></div></form></>;
}
