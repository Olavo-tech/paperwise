import {NextResponse} from "next/server";export const dynamic="force-dynamic";export async function GET(){return NextResponse.json({error:"DISABLED"},{status:410})}export const POST=GET;
