const $=id=>document.getElementById(id);
let sb,cfg,check,factorId,ready=false;
const sel={};
const say=t=>$("msg").textContent=t;
const el=(tag,text,cls)=>Object.assign(document.createElement(tag),{textContent:text||"",className:cls||""});

async function start(){
 cfg=await (await fetch("/api/config")).json();
 ({check}=await import("/compat.js"));
 sb=supabase.createClient(cfg.url,cfg.key);
 for(const [cat,label] of Object.entries(cfg.labels)){
  const s=el("select"); s.id="s_"+cat; s.add(new Option("Alege…",""));
  cfg.parts.filter(p=>p.cat===cat).forEach(p=>s.add(new Option(`${p.name}: ${p.price} lei`,p.id)));
  s.onchange=()=>{sel[cat]=s.value;render()};
  const l=el("label",label); l.append(s); $("pickers").append(l);
 }
 await refresh();
}
function render(){
 const c=check(Object.values(sel),cfg.parts);
 $("slots").replaceChildren(...Object.entries(cfg.labels).map(([k,l])=>el("div",c.sel[k]?`${l}: ${c.sel[k].name}`:l,`slot ${k} ${c.sel[k]?"on":""}`)));
 $("total").textContent=`Total: ${c.total} lei.`;
 $("watts").textContent=`Consum estimat: ${c.watts} W`;
 $("errors").replaceChildren(...c.errors.map(e=>el("li",e)));
 $("save").disabled=!(ready&&c.complete&&!c.errors.length);
 $("save").textContent=ready?"Salvează":"Intră în cont ca să salvezi";
}
async function refresh(){
 const {data:{session}}=await sb.auth.getSession();
 let step="authBox"; ready=false;
 if(session){
  const {data:a}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
  if(a.currentLevel==="aal2"){step="dash";ready=true}
  else{step="mfaBox";await prepareMfa()}
 }
 for(const id of ["authBox","mfaBox","dash"]) $(id).hidden=id!==step;
 $("logout").hidden=!session; $("who").textContent=session?.user.email||"";
 render(); if(ready) await loadBuilds();
}
async function prepareMfa(){
 const {data,error}=await sb.auth.mfa.listFactors();
 if(error) return say(error.message);
 const ok=data.totp.find(f=>f.status==="verified");
 $("enroll").hidden=!!ok;
 if(ok) return factorId=ok.id;
 for(const f of data.all.filter(f=>f.status==="unverified")) await sb.auth.mfa.unenroll({factorId:f.id});
 const r=await sb.auth.mfa.enroll({factorType:"totp"});
 if(r.error) return say(r.error.message);
 factorId=r.data.id; $("qr").src=r.data.totp.qr_code;
 $("secret").textContent="Cheie manuală: "+r.data.totp.secret;
}
async function api(method,body,query=""){
 const {data:{session}}=await sb.auth.getSession();
 const r=await fetch("/api/builds"+query,{method,headers:{Authorization:"Bearer "+session.access_token},body:body&&JSON.stringify(body)});
 const d=await r.json(); if(!r.ok) throw new Error(d.error); return d;
}
async function loadBuilds(){
 try{
  const rows=await api("GET");
  $("list").replaceChildren(...rows.map(b=>{
   const li=el("li",`${b.name}: ${b.total} lei `),open=el("button","Deschide"),del=el("button","Șterge");
   open.onclick=()=>{for(const id of b.parts){const p=cfg.parts.find(x=>x.id===id);if(p){sel[p.cat]=id;$("s_"+p.cat).value=id}}render()};
   del.onclick=async()=>{try{await api("DELETE",null,"?id="+b.id);await loadBuilds()}catch(e){say(e.message)}};
   li.append(open," ",del); return li;
  }));
  if(!rows.length) $("list").append(el("li","Nu ai încă nimic salvat. Alege componentele și apasă Salvează."));
 }catch(e){say(e.message)}
}
const creds=()=>({email:$("email").value.trim(),password:$("pass").value});
$("login").onclick=async()=>{say("");const {error}=await sb.auth.signInWithPassword(creds());if(error)return say(error.message);await refresh()};
$("register").onclick=async()=>{const {error}=await sb.auth.signUp({...creds(),options:{emailRedirectTo:location.origin}});say(error?error.message:"Verifică emailul pentru a confirma contul.")};
$("verify").onclick=async()=>{const {error}=await sb.auth.mfa.challengeAndVerify({factorId,code:$("code").value.trim()});if(error)return say(error.message);$("code").value="";say("");await refresh()};
$("logout").onclick=async()=>{await sb.auth.signOut();$("list").replaceChildren();await refresh()};
$("save").onclick=async()=>{try{await api("POST",{name:$("name").value,parts:Object.values(sel).filter(Boolean)});say("Configurație salvată.");await loadBuilds()}catch(e){say(e.message)}};
start().catch(e=>say("Nu am putut porni aplicația: "+e.message));
