import {NextResponse} from "next/server";import {backendHealth} from "../../../lib/server";
export const dynamic="force-dynamic";
export async function GET(){let database=false;try{database=await backendHealth()}catch{}const aiConfigured=!!process.env.GROQ_API_KEY;return NextResponse.json({ok:database&&aiConfigured,sharedDatabase:database,aiConfigured,plans:false,version:"ifacil-shared-v2"},{status:database&&aiConfigured?200:503,headers:{"Cache-Control":"no-store"}})}
