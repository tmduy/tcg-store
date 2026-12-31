import "server-only";
import { cookies } from "next/headers";
import { createHash, randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { verify } from "@node-rs/argon2";

const COOKIE = "tcg_store_session";
const hash = (value:string) => createHash("sha256").update(value).digest("hex");
export async function login(email:string,password:string) {
  const user = await db.user.findUnique({where:{email:email.toLowerCase().trim()}});
  const valid = await verify(user?.passwordHash ?? "$argon2id$v=19$m=65536,t=3,p=1$ZmFrZXNhbHQ$ZmFrZWhhc2g",password).catch(()=>false);
  if (!user || !valid || !["ADMIN","STAFF"].includes(user.role)) return false;
  const token = randomBytes(32).toString("base64url");
  await db.session.create({data:{tokenHash:hash(token),userId:user.id,expiresAt:new Date(Date.now()+1000*60*60*12)}});
  (await cookies()).set(COOKIE,token,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*12});
  return true;
}
export async function currentUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const session = await db.session.findUnique({where:{tokenHash:hash(token)},include:{user:true}});
  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
}
export async function requireStaff() { const user=await currentUser(); if(!user) redirect("/admin/login"); return user; }
export async function logout() { const token=(await cookies()).get(COOKIE)?.value; if(token) await db.session.deleteMany({where:{tokenHash:hash(token)}}); (await cookies()).delete(COOKIE); }
