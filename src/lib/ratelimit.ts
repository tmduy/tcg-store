import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
const limiter = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN ? new Ratelimit({redis:Redis.fromEnv(),limiter:Ratelimit.slidingWindow(5,"15 m"),analytics:true,prefix:"tcg_store:login"}) : null;
const attempts=new Map<string,{count:number;until:number}>();
export async function allowLogin(key:string) { if(limiter) return (await limiter.limit(key)).success; const now=Date.now(),prev=attempts.get(key); if(!prev||prev.until<now){attempts.set(key,{count:1,until:now+900000});return true;} if(prev.count>=5)return false;prev.count++;return true; }
