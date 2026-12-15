import "server-only";
import {createClient} from "@supabase/supabase-js";
const cfg=()=>{const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!url||!key)throw Error("Configuration unavailable");return {url,key};};
function bearer(req:Request){return req.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1]||""}
export function userDb(req:Request){const {url,key}=cfg();return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{headers:{Authorization:"Bearer "+bearer(req)}}})}
export async function userId(req:Request){const t=bearer(req);if(!t)return null;const {data,error}=await userDb(req).auth.getUser(t);return error||!data.user?.email_confirmed_at?null:data.user.id}
export async function rpc(id:string,action:string,payload:Record<string,unknown>={}){const {url,key}=cfg();const token=process.env.PAPERWISE_SERVER_TOKEN;if(!token)throw Error("Configuration unavailable");const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});const {data,error}=await db.rpc("paperwise_shared_rpc",{p_token:token,p_user:id,p_action:action,p_payload:payload});if(error)throw Error(error.message);return data}
export type Access={limit:number;remaining:number};
export async function access(id:string){return await rpc(id,"access") as Access}
export async function reserve(id:string,stage:"questions"|"report"|"edit",_cost=1,operation=crypto.randomUUID()){return await rpc(id,"reserve",{stage,operation}) as Access&{allowed:boolean;reason?:string}}
export async function finishCredit(id:string,operation:string,success:boolean){await rpc(id,"finish",{operation,success})}
export async function meter(id:string,stage:string,model:string,usage:unknown,pages=0){if(!usage||typeof usage!=="object")return;const u=usage as Record<string,unknown>;if(!Number.isSafeInteger(u.prompt_tokens)||!Number.isSafeInteger(u.completion_tokens))return;try{await rpc(id,"meter",{stage,model,input:u.prompt_tokens,output:u.completion_tokens,pages})}catch{console.error("paperwise:meter_unavailable")}}
export function operationId(req:Request){const v=req.headers.get("x-operation-id");return v&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)?v:crypto.randomUUID()}

export async function backendHealth(){const {url,key}=cfg();const token=process.env.PAPERWISE_SERVER_TOKEN;if(url!=="https://cmsivigblfvfftyzprds.supabase.co"||!token)return false;const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});const {data,error}=await db.rpc("paperwise_backend_health",{p_token:token});return !error&&data===true;}
