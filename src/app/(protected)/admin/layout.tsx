import Link from "next/link";
import { LayoutDashboard, Package, Boxes, LogOut } from "lucide-react";
import { requireStaff } from "@/lib/auth";
import { logoutAction } from "@/app/actions";
import { BrandLogo } from "@/components/brand-logo";
export default async function AdminLayout({children}:{children:React.ReactNode}){const user=await requireStaff();return <div className="admin-shell"><aside className="sidebar"><BrandLogo className="admin-logo"/><Link className="sidelink" href="/admin"><LayoutDashboard size={16}/> Tổng quan</Link><Link className="sidelink" href="/admin/products"><Package size={16}/> Sản phẩm</Link><Link className="sidelink" href="/admin/inventory"><Boxes size={16}/> Tồn kho</Link><form action={logoutAction} style={{marginTop:"auto"}}><button className="sidelink" style={{background:"none",border:0,cursor:"pointer",width:"100%"}}><LogOut size={16}/> Đăng xuất</button></form><div style={{fontSize:10,color:"#9dadc2",padding:"18px 12px 4px"}}>{user.email}</div></aside><div className="adminmain">{children}</div></div>}
