import {PARTS,LABELS} from "../parts.js";
export const onRequestGet=({env})=>Response.json({url:env.SUPABASE_URL,key:env.SUPABASE_PUBLISHABLE_KEY,parts:PARTS,labels:LABELS});
