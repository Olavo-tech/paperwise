import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/",disallow:["/api/"]},sitemap:"https://ifacil-app.vercel.app/paperwise/sitemap.xml"};}
