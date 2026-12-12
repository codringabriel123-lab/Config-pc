import {check} from "../parts.js";
const fail=(m,s)=>Response.json({error:m},{status:s});

export async function onRequest({request,env}){
 const auth=request.headers.get("Authorization")||"";
 const r=await fetch(`${env.SUPABASE_URL}/auth/v1/user`,{headers:{apikey:env.SUPABASE_PUBLISHABLE_KEY,Authorization:auth}});
 if(!r.ok) return fail("Neautentificat",401);
 const user=await r.json();
 // token deja validat mai sus; verificăm că a trecut de 2FA
 const claims=JSON.parse(atob(auth.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));
 if(claims.aal!=="aal2") return fail("Este necesar codul 2FA",403);

 const db=(q,init={})=>fetch(`${env.SUPABASE_URL}/rest/v1/builds${q}`,{...init,headers:{apikey:env.SUPABASE_SECRET_KEY,"Content-Type":"application/json"}});
 const mine=`user_id=eq.${user.id}`;
 let res;
 if(request.method==="GET") res=await db(`?${mine}&order=created_at.desc`);
 else if(request.method==="POST"){
  const b=await request.json().catch(()=>null);
  if(!b||!Array.isArray(b.parts)) return fail("Date invalide",400);
  const c=check(b.parts);
  if(!c.complete||c.errors.length) return fail("Configurație incompletă sau incompatibilă",400);
  res=await db("",{method:"POST",body:JSON.stringify({user_id:user.id,name:String(b.name||"PC-ul meu").slice(0,60),parts:Object.values(c.sel).map(x=>x.id),total:c.total})});
 } else if(request.method==="DELETE"){
  const id=new URL(request.url).searchParams.get("id")||"";
  if(!/^\d+$/.test(id)) return fail("ID invalid",400);
  res=await db(`?id=eq.${id}&${mine}`,{method:"DELETE"});
 } else return fail("Metodă nepermisă",405);
 if(!res.ok) return fail("Eroare bază de date",500);
 return request.method==="GET"?Response.json(await res.json()):Response.json({ok:true});
}
