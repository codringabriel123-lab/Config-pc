import {PARTS,LABELS,REQUIRED,check,SCORE} from "./parts.js";
const $=id=>document.getElementById(id);
const el=(t,x,c)=>Object.assign(document.createElement(t),{textContent:x||"",className:c||""});
const lei=n=>n.toLocaleString("ro-RO")+" lei";
let sel={}; try{sel=JSON.parse(localStorage.getItem("pc2"))||{}}catch{}
const spec=p=>[p.socket,p.cool&&"Răcire până la "+p.cool+" W",p.ram,p.ff,p.tdp&&p.tdp+" W",p.watt&&"Putere "+p.watt+" W",p.fits&&"Încape: "+p.fits.join(", ")].filter(Boolean).join(", ");
const PRESETS={"Gaming 1080p":["r5","ak400","b650","d5","4060","s1","550","cm"],"Gaming 1440p":["r7","pa120","b650","d5","7800","s2","850","ca"],"Performanță 4K":["r98","aio360","x870","d5","5080","s2","850","ca"]};
const set=ids=>{sel={};ids.forEach(id=>sel[PARTS.find(p=>p.id===id).cat]=id);render()};
for(const [n,ids] of Object.entries(PRESETS)){const b=el("button",n);b.onclick=()=>set(ids);$("presets").append(b)}
const cards=[];
for(const [cat,label] of Object.entries(LABELS)){
 const box=el("details"),sum=el("summary"),h=el("h2",label),small=el("small"),grid=el("div","","opts");h.append(small);sum.append(h);box.append(sum,grid);box.open=cat==="cpu";$("list").append(box);
 for(const p of PARTS.filter(p=>p.cat===cat)){
  const b=el("button","","opt"),warn=el("em");
  b.append(el("strong",p.name),el("span",spec(p)),el("b",lei(p.price)),warn);
  b.onclick=()=>{sel[cat]===p.id?delete sel[cat]:sel[cat]=p.id;render()};
  grid.append(b);cards.push({p,b,warn,small});
 }
}
function render(){
 const c=check(Object.values(sel));
 try{localStorage.setItem("pc2",JSON.stringify(sel))}catch{}
 for(const {p,b,warn,small} of cards){
  b.setAttribute("aria-pressed",sel[p.cat]===p.id);
  const others=Object.entries(sel).filter(([k])=>k!==p.cat).map(x=>x[1]),before=check(others).errors;
  warn.textContent=check([...others,p.id]).errors.find(e=>!before.includes(e))||"";
  small.textContent=c.sel[p.cat]?"Ales":"Neales";
 }
 $("case").replaceChildren(...["mb","cpu","cooler","ram","gpu","ssd","case","psu"].map(k=>el("div",c.sel[k]?.name||LABELS[k],k+(c.sel[k]?" on":""))));
 $("sum").replaceChildren(...Object.values(c.sel).flatMap(p=>[el("dt",LABELS[p.cat]),el("dd",lei(p.price))]));
 const need=Math.ceil(c.watts*1.3);
 $("power").textContent=`Sursă recomandată: minim ${need} W`;$("meter").value=need;
 const n=Object.keys(c.sel).length,s=$("status");
 s.className=c.errors.length?"bad":c.complete?"ok":"";
 s.textContent=c.errors.join(" ")||(c.complete?"Totul este compatibil.":`${REQUIRED.filter(k=>c.sel[k]).length} din ${REQUIRED.length} componente esențiale`);
 $("total").textContent=lei(c.total);
 const max=Number($("budget").value)||1,left=max-c.total;
 $("bm").max=max;$("bm").value=c.total;
 $("left").textContent=left>=0?`Mai ai ${lei(left)}.`:`Ai depășit bugetul cu ${lei(-left)}.`;
 const cp=SCORE[sel.cpu],gp=SCORE[sel.gpu],r=Number($("res").value),ok=cp&&gp&&!c.errors.length;
 const G=[["Counter-Strike 2",420,.6],["Fortnite",300,.45],["Cyberpunk 2077",150,.2],["Forza Horizon 5",190,.25]];
 $("fps").replaceChildren(...(ok?G.flatMap(([n,f,w])=>[el("dt",n),el("dd","~"+Math.round(f*Math.pow(cp/100*w+gp/100*(1-w),1.15)*(r+(1-r)*w*.5))+" FPS")]):[]));
 const gap=ok?gp-cp*(r===1?1:r>.5?1.1:1.25):0;
 $("bottle").textContent=!ok?"Alege procesor și placă video compatibile pentru estimarea FPS.":gap>15?"Procesorul limitează placa video.":gap<-30?"Placa video este veriga slabă.":"Procesor și placă video echilibrate.";$("copy").textContent="Copiază lista";
}
$("budget").oninput=$("res").onchange=render;
$("reset").onclick=()=>set([]);
$("copy").onclick=async()=>{
 const c=check(Object.values(sel));
 const t=Object.values(c.sel).map(p=>`${LABELS[p.cat]}: ${p.name} (${lei(p.price)})`).join("\n")+"\nTotal: "+lei(c.total);
 try{await navigator.clipboard.writeText(t);$("copy").textContent="Listă copiată"}catch{$("copy").textContent="Copierea nu a mers"}
};
render();

const history=[];
const bubble=(t,c)=>{const d=el("div",t,c);$("log").append(d);$("log").scrollTop=1e6;return d};
async function ask(){
 const q=$("q").value.trim(); if(!q||$("send").disabled)return;
 $("q").value="";$("send").disabled=true;bubble(q,"me");history.push({role:"user",content:q});
 const wait=bubble("Mă gândesc…");
 try{
  const r=await fetch("/api/chat",{method:"POST",body:JSON.stringify({messages:history,selected:Object.values(sel).join(",")})});
  const d=await r.json(); if(!r.ok)throw new Error(d.error);
  wait.textContent=d.reply;history.push({role:"assistant",content:d.reply});
  if(d.build){const b=el("button","Aplică configurația ("+lei(d.total)+")");b.onclick=()=>set(d.build);$("log").append(b)}
 }catch{wait.textContent="Asistentul nu răspunde. Funcționează doar pe site-ul publicat sau cu wrangler."}
 $("send").disabled=false;
}
$("send").onclick=ask;$("q").onkeydown=e=>{if(e.key==="Enter")ask()};
