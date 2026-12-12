import {PARTS,SCORE,check} from "../../public/parts.js";
const MODEL="@cf/meta/llama-3.3-70b-instruct-fp8-fast";
export async function onRequestPost({request,env}){
 try{
  const b=await request.json();
  const history=(b.messages||[]).slice(-8).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content).slice(0,600)}));
  const current=(Array.isArray(b.selected)?b.selected:[]).slice(0,8), now=check(current), budget=Number(b.budget)||0;
  const catalog=PARTS.map(p=>[p.id,p.cat,p.name,p.price,p.socket,p.ram,p.ff,p.tdp,p.watt,p.cool,p.fits,SCORE[p.id]].filter(Boolean).join("|")).join("\n");
  const messages=[{role:"system",content:`Ești NexusAI, expert în PC-uri. Răspunzi în română, structurat și concret: explici alegerile, compromisurile și ce upgrade merită. Folosești doar catalogul (id|categorie|nume|preț lei|specificații|scor). Dacă propui sau modifici piese, ultima linie este "BUILD: id1,id2" doar cu piesele alese sau schimbate. Sursa trebuie să acopere TDP CPU+GPU+100 W.\n${catalog}\nBuget: ${budget} lei. Rezoluție: ${String(b.resolution).slice(0,6)}.\nConfigurația actuală: ${current.join(",")||"goală"}, total ${now.total} lei. Probleme: ${now.errors.join(" ")||"niciuna"}`},...history];
  let reply="",build=null,total=0;
  // verifică propunerea și cere o corecție dacă e greșită
  for(let i=0;i<2;i++){
   const out=await env.AI.run(MODEL,{messages,max_tokens:800,temperature:.4});
   const text=String(out.response||""), m=text.match(/BUILD:\s*(.+)/i);
   reply=text.replace(/BUILD:.*/is,"").trim(); build=null;
   if(!m)break;
   const c=check([...current,...m[1].split(",").map(x=>x.replace(/[^a-z0-9]/gi,""))]);
   const problems=[...c.errors];
   if(budget&&c.total>budget&&c.total>now.total)problems.push(`Total ${c.total} lei, peste buget.`);
   if(!problems.length){build=Object.values(c.sel).map(p=>p.id);total=c.total;break}
   messages.push({role:"assistant",content:text},{role:"user",content:`Corectează: ${problems.join(" ")} Răspunde din nou complet.`});
  }
  return Response.json({reply,build,total});
 }catch(e){console.error(e);return Response.json({error:"indisponibil"},{status:500})}
}
