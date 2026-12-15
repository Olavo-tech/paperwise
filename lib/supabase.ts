import {createClient} from "@supabase/supabase-js";
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const storage={getItem:(k:string)=>typeof window==="undefined"?null:window.sessionStorage.getItem(k),setItem:(k:string,v:string)=>{if(typeof window!=="undefined")window.sessionStorage.setItem(k,v)},removeItem:(k:string)=>{if(typeof window!=="undefined")window.sessionStorage.removeItem(k)}};
export const supabase=url&&key?createClient(url,key,{auth:{storage,storageKey:"bm-session-v1",persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}):null;
