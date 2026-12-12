export async function onRequestPost({request,env}){
 try{
  const b=await request.json();
  const history=(b.messages||[]).slice(-6).map(m=>({role:m.role==="assistant"?"assistant":"user",content:String(m.content).slice(0,500)}));
  const system=`Ești consultant PC. Răspunzi scurt, în română, doar cu piese din catalog (id|preț|specificații). Respectă socketul, tipul RAM, sursa și bugetul. Când propui o configurație, termină cu o singură linie: BUILD: {"cpu":"id","gpu":"id","motherboard":"id","ram":"id","storage":"id","psu":"id","cooler":"id","pcCase":"id"}\n${String(b.catalog||"").slice(0,9000)}`;
  const out=await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",{messages:[{role:"system",content:system},...history],max_tokens:600});
  const raw=out.response, text=typeof raw==="string"?raw:JSON.stringify(raw||"");
  const m=text.match(/BUILD:\s*(\{[^}]*\})/); let build=null; try{build=JSON.parse(m[1])}catch{}
  return Response.json({reply:text.replace(/BUILD:.*/s,"").trim(),build});
 }catch(e){console.error(e);return Response.json({error:"indisponibil"},{status:500})}
}
