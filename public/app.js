import {PARTS,LABELS,REQUIRED,check,SCORE,PROD} from "./parts.js";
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
let res="1440p",shown=0,raf;
const RES={"1080p":[1,1],"1440p":[.72,1.1],"4K":[.43,1.25]};
for(const n in RES){const b=el("button",n);b.onclick=()=>{res=n;render()};$("res").append(b)}
function count(to){cancelAnimationFrame(raf);const from=shown,t0=performance.now();const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/450));shown=Math.round(from+(to-from)*k);$("total").textContent=lei(shown);if(k<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)}
function bar(id,label,v,text){let d=$(id);if(!d){d=el("div","","bar");d.id=id;d.append(el("span"),el("i"));$("scores").append(d)}d.firstChild.textContent=`${label}: ${text}`;d.lastChild.style.width=v+"%"}
function render(){
 const c=check(Object.values(sel));
 try{localStorage.setItem("pc2",JSON.stringify(sel))}catch{}
 for(const {p,b,warn,small} of cards){
  b.setAttribute("aria-pressed",sel[p.cat]===p.id);
  const others=Object.entries(sel).filter(([k])=>k!==p.cat).map(x=>x[1]),before=check(others).errors;
  warn.textContent=check([...others,p.id]).errors.find(e=>!before.includes(e))||"";
  small.textContent=c.sel[p.cat]?.name||"Neales";
 }
 $("case").replaceChildren(...["mb","cpu","cooler","ram","gpu","ssd","case","psu"].map(k=>el("div",c.sel[k]?.name||LABELS[k],k+(c.sel[k]?" on":""))));
 $("sum").replaceChildren(...Object.values(c.sel).flatMap(p=>[el("dt",LABELS[p.cat]),el("dd",lei(p.price))]));
 $("power").textContent=`Consum estimat: ${c.watts} W`;$("meter").value=c.watts;
 $("alerts").replaceChildren(...c.alerts.map(([t,m])=>el("li",m,t)));
 const s=$("status");s.className=c.errors.length?"bad":c.complete?"ok":"";
 s.textContent=c.errors.length?"Există incompatibilități":c.complete?"Configurație completă":`${REQUIRED.filter(k=>c.sel[k]).length} din ${REQUIRED.length} componente`;
 count(c.total);$("copy").textContent="Copiază lista";$("save").textContent="Salvează";
 const max=Number($("budget").value)||1,left=max-c.total;
 $("bm").max=max;$("bm").value=c.total;
 $("left").textContent=left>=0?`Mai ai ${lei(left)}.`:`Ai depășit bugetul cu ${lei(-left)}.`;
 for(const b of $("res").children)b.setAttribute("aria-pressed",b.textContent===res);
 const cp=SCORE[sel.cpu],gp=SCORE[sel.gpu],[r,cf]=RES[res],ok=cp&&gp&&!c.errors.length;
 const gaming=ok?Math.round(gp*.7+cp*.3):0,prod=ok?Math.round(PROD[sel.cpu]*.65+gp*.35):0;
 bar("sg","Gaming",gaming,gaming+"/100");bar("sp","Productivitate",prod,prod+"/100");
 const gap=ok?gp-cp*cf:0,pct=Math.min(45,Math.round(Math.abs(gap)*.6));
 bar("sb","Bottleneck",pct*2,pct+"%");
 $("bottle").textContent=!ok?"Alege procesor și placă video compatibile.":pct<=8?"Echilibru foarte bun.":gap>0?"Procesorul limitează placa video.":"Placa video limitează performanța.";
 const G=[["Counter-Strike 2",420,.6],["Valorant",500,.65],["Fortnite",300,.45],["GTA V",180,.35],["Cyberpunk 2077",150,.2],["Forza Horizon 5",190,.25]];
 $("fps").replaceChildren(...(ok?G.flatMap(([n,f,w])=>[el("dt",n),el("dd","~"+Math.round(f*Math.pow(cp/100*w+gp/100*(1-w),1.15)*(r+(1-r)*w*.5))+" FPS")]):[]));
}
$("save").onclick=()=>{try{localStorage.setItem("pcSave",JSON.stringify({sel,b:$("budget").value}));$("save").textContent="Salvat"}catch{}};
$("load").onclick=()=>{try{const d=JSON.parse(localStorage.getItem("pcSave"));if(d){sel=d.sel;$("budget").value=d.b;render()}}catch{}};
$("budget").oninput=render;
$("reset").onclick=()=>set([]);
$("copy").onclick=async()=>{
 const c=check(Object.values(sel));
 const t=Object.values(c.sel).map(p=>`${LABELS[p.cat]}: ${p.name} (${lei(p.price)})`).join("\n")+"\nTotal: "+lei(c.total);
 try{await navigator.clipboard.writeText(t);$("copy").textContent="Listă copiată"}catch{$("copy").textContent="Copierea nu a mers"}
};
render();

let history=[];try{history=JSON.parse(localStorage.getItem("chat"))||[]}catch{}
const bubble=(t,c)=>{const d=el("div",t,c);$("log").append(d);$("log").scrollTop=1e6;return d};
history.forEach(m=>bubble(m.content,m.role==="user"?"me":""));
const type=(d,t)=>{let i=0;const tick=()=>{d.textContent=t.slice(0,i+=4);$("log").scrollTop=1e6;if(i<t.length)setTimeout(tick,16)};tick()};
async function ask(text){
 const q=(text||$("q").value).trim(); if(!q||$("send").disabled)return;
 $("q").value="";$("send").disabled=true;bubble(q,"me");history.push({role:"user",content:q});
 const wait=bubble("","typing");
 try{
  const r=await fetch("/api/chat",{method:"POST",body:JSON.stringify({messages:history,selected:Object.values(sel),budget:Number($("budget").value),resolution:res})});
  const d=await r.json(); if(!r.ok)throw 0;
  wait.className="";type(wait,d.reply);history.push({role:"assistant",content:d.reply});
  if(d.build){const b=el("button",`Aplică propunerea (${lei(d.total)})`);b.onclick=()=>set(d.build);$("log").append(b)}
  try{localStorage.setItem("chat",JSON.stringify(history.slice(-12)))}catch{}
 }catch{wait.className="";wait.textContent="Asistentul nu răspunde acum. Încearcă din nou."}
 $("send").disabled=false;
}
for(const t of ["PC de gaming în buget","Analizează configurația","Fă-o mai ieftină","Ce upgrade merită?"]){const b=el("button",t);b.onclick=()=>ask(t);$("chips").append(b)}
$("send").onclick=()=>ask();$("q").onkeydown=e=>{if(e.key==="Enter")ask()};
