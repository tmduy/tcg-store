import "dotenv/config";
import { hash } from "@node-rs/argon2";
import { PrismaClient } from "@prisma/client";
const db=new PrismaClient();
async function main(){const email=process.env.ADMIN_EMAIL?.trim().toLowerCase(),password=process.env.ADMIN_INITIAL_PASSWORD;if(!email||!password)throw new Error("Set ADMIN_EMAIL and ADMIN_INITIAL_PASSWORD before bootstrap.");const allowWeakLocal=process.env.ALLOW_WEAK_LOCAL_ADMIN_PASSWORD==="true"&&process.env.NODE_ENV!=="production";if(password.length<12&&!allowWeakLocal)throw new Error("Initial admin password must contain at least 12 characters. For a local-only POC, set ALLOW_WEAK_LOCAL_ADMIN_PASSWORD=true.");const existing=await db.user.findUnique({where:{email}});if(existing){console.log("An account already exists for ADMIN_EMAIL; no changes were made.");return;}await db.user.create({data:{email,passwordHash:await hash(password),role:"ADMIN"}});console.log(`Created administrator ${email}. Remove ADMIN_INITIAL_PASSWORD and ALLOW_WEAK_LOCAL_ADMIN_PASSWORD from the environment after setup.`);}
main().finally(()=>db.$disconnect());
