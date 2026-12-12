import {PARTS,check} from "../../public/parts.js";
const MODEL="@cf/meta/llama-3.3-70b-instruct-fp8-fast";
export async function onRequestPost({request,env}){
 try{
  const b=await request.json();
  const history=(b.messages||[]).slice(-6).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content).slice(0,500)}));
  const catalog=PARTS.map(({name,...p})=>JSON.stringify({...p,name})).join("\n");
  const system=`Ești consultant de PC-uri. Răspunzi în română, scurt și clar. Folosești doar piesele din catalog. Când propui o configurație, termină cu o linie "BUILD: id1,id2,..." cu câte un id din cpu,cooler,mb,ram,gpu,ssd,psu,case. Respectă socketul, tipul de RAM, forma plăcii, coolerul, sursa și bugetul.\nCatalog:\n${catalog}\nAles acum: ${String(b.selected||"").slice(0,200)}`;
  const out=await env.AI.run(MODEL,{messages:[{role:"system",content:system},...history],max_tokens:600});
  const text=String(out.response||""), m=text.match(/BUILD:\s*(.+)/i);
  const ids=m?m[1].split(",").map(x=>x.replace(/[^a-z0-9]/gi,"")):[];
  const c=check(ids);
  return Response.json({reply:text.replace(/BUILD:.*/is,"").trim(),build:c.complete&&!c.errors.length?Object.values(c.sel).map(p=>p.id):null,total:c.total});
 }catch(e){console.error(e);return Response.json({error:"Asistentul nu este disponibil acum."},{status:500})}
}
