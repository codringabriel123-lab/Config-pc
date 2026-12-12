// Componente în plus + asistent AI. Prețuri și scoruri orientative.
const add=(cat,rows,keys)=>rows.forEach(r=>{const o={};keys.split(",").forEach((k,i)=>o[k]=r[i]);COMPONENTS_DB[cat].items.push(o)});
add("cpu",[
["i3-12100f","Intel Core i3-12100F",420,"LGA1700",60,58,45],["r5-5600","AMD Ryzen 5 5600",520,"AM4",65,66,58],["r7-5700x3d","AMD Ryzen 7 5700X3D",1150,"AM4",105,81,66],["r9-5900x","AMD Ryzen 9 5900X",1350,"AM4",105,75,85],
["r5-7500f","AMD Ryzen 5 7500F",750,"AM5",65,80,70],["r5-9600x","AMD Ryzen 5 9600X",1150,"AM5",65,86,76],["r7-9700x","AMD Ryzen 7 9700X",1600,"AM5",65,89,84],["r7-9800x3d","AMD Ryzen 7 9800X3D",2550,"AM5",120,100,88],["r9-9950x","AMD Ryzen 9 9950X",3100,"AM5",170,93,100],
["i5-14600kf","Intel Core i5-14600KF",1200,"LGA1700",125,86,84],["u5-245k","Intel Core Ultra 5 245K",1300,"LGA1851",125,83,85],["u7-265k","Intel Core Ultra 7 265K",1850,"LGA1851",125,88,95],["u9-285k","Intel Core Ultra 9 285K",3100,"LGA1851",125,91,100]],"id,name,price,socket,tdp,gamingScore,prodScore");
add("gpu",[
["rx-6600","AMD Radeon RX 6600 8GB",950,132,48,42],["arc-b580","Intel Arc B580 12GB",1350,190,62,60],["rx-7600","AMD Radeon RX 7600 8GB",1300,165,60,52],["rtx-5060ti","NVIDIA RTX 5060 Ti 16GB",2400,180,80,82],["rx-9060xt","AMD Radeon RX 9060 XT 16GB",2000,160,80,72],
["rx-9070","AMD Radeon RX 9070 16GB",3100,220,90,82],["rx-9070xt","AMD Radeon RX 9070 XT 16GB",3600,304,95,86],["rtx-5070ti","NVIDIA RTX 5070 Ti 16GB",4400,300,95,94],["rtx-5090","NVIDIA RTX 5090 32GB",12500,575,100,100]],"id,name,price,tdp,gamingScore,prodScore");
add("motherboard",[
["h610","ASUS H610M (LGA1700, DDR4)",380,"LGA1700","DDR4"],["a520","Gigabyte A520M (AM4, DDR4)",300,"AM4","DDR4"],["x570","ASUS TUF X570 (AM4, DDR4)",850,"AM4","DDR4"],["a620","MSI A620M (AM5, DDR5)",450,"AM5","DDR5"],["b850","MSI B850 Tomahawk (AM5, DDR5)",1100,"AM5","DDR5"],["x870e","ASUS ROG X870E (AM5, DDR5)",2200,"AM5","DDR5"],["b860","Gigabyte B860 (LGA1851, DDR5)",850,"LGA1851","DDR5"],["z890","MSI Z890 Tomahawk (LGA1851, DDR5)",1400,"LGA1851","DDR5"]],"id,name,price,socket,ramType");
add("ram",[["8gb-ddr4","8GB DDR4 3200MHz",110,"DDR4",-6,-8],["16gb-ddr5","16GB DDR5 5600MHz",330,"DDR5",2,2],["96gb-ddr5","96GB DDR5 6000MHz",1700,"DDR5",5,17]],"id,name,price,ramType,gamingBonus,prodBonus");
add("storage",[["500gb","500GB SSD NVMe",200,0],["sata-1tb","1TB SSD SATA",290,-2],["2tb-gen5","2TB SSD NVMe PCIe 5.0",1100,6]],"id,name,price,prodBonus");
add("psu",[["550w","550W 80+ Bronze",260,550],["750w-bronze","750W 80+ Bronze",390,750],["850w-plat","850W 80+ Platinum",800,850],["1200w","1200W 80+ Platinum",1350,1200]],"id,name,price,wattage");
add("cooler",[["stock","Cooler stock / basic",60,1],["air-premium","Cooler Aer Premium Dual-Tower",500,3],["aio-280","AIO 280mm",600,3],["aio-420","AIO 420mm",950,4]],"id,name,price,coolingTier");
add("pcCase",[["case-budget","Carcasă Mid-Tower Basic",200],["case-silent","Carcasă Silențioasă",480],["case-itx","Carcasă Compactă Premium",650]],"id,name,price");

document.body.insertAdjacentHTML("beforeend",`<button id="ai-open" class="fixed bottom-5 left-5 z-50 px-4 py-3 rounded-full bg-cyan-400 text-slate-950 font-bold">Asistent AI</button>
<div id="ai-box" class="hidden fixed bottom-20 left-3 right-3 sm:right-auto sm:w-96 z-50 rounded-2xl bg-slate-900 border border-cyan-500/40 p-4 text-sm">
<div id="ai-log" class="max-h-72 overflow-auto whitespace-pre-wrap space-y-2 mb-3">Spune-mi bugetul și la ce folosești PC-ul.</div>
<div class="flex gap-2"><input id="ai-q" maxlength="400" class="flex-1 min-w-0 rounded-lg bg-slate-950 border border-slate-700 px-3 py-2" placeholder="Gaming 1440p, 7000 lei"><button id="ai-send" class="px-3 rounded-lg bg-cyan-500/20 text-cyan-300">Trimite</button></div></div>`);
const $ai=id=>document.getElementById(id), talk=[];
const line=(t,c="")=>{const d=Object.assign(document.createElement("div"),{textContent:t,className:c});$ai("ai-log").append(d);$ai("ai-log").scrollTop=1e6;return d};
const valid=sel=>{const p={};for(const [k,c] of Object.entries(COMPONENTS_DB)){p[k]=c.items.find(i=>i.id===sel?.[k]);if(!p[k])return null}
 return p.cpu.socket===p.motherboard.socket&&p.ram.ramType===p.motherboard.ramType&&p.psu.wattage>=p.cpu.tdp+p.gpu.tdp+100?p:null};
async function askAI(){
 const q=$ai("ai-q").value.trim(); if(!q||$ai("ai-send").disabled)return;
 $ai("ai-q").value="";$ai("ai-send").disabled=true;line(q,"text-cyan-300");talk.push({role:"user",content:q});
 const wait=line("Mă gândesc…");
 const catalog=Object.entries(COMPONENTS_DB).map(([k,c])=>k+": "+c.items.map(i=>[i.id,i.price,i.socket,i.ramType,i.tdp,i.wattage].filter(Boolean).join("|")).join("; ")).join("\n");
 try{
  const r=await fetch("/api/chat",{method:"POST",body:JSON.stringify({messages:talk,catalog})});
  const d=await r.json(); if(!r.ok)throw 0;
  wait.textContent=d.reply;talk.push({role:"assistant",content:d.reply});
  const p=valid(d.build);
  if(p){const b=line("Aplică configurația ("+formatRON(Object.values(p).reduce((a,i)=>a+i.price,0))+" RON)","cursor-pointer underline text-emerald-300");
   b.onclick=()=>{state.selection={...d.build};renderComponentCards();updateDashboard()}}
 }catch{wait.textContent="Asistentul merge doar pe site-ul publicat. Încearcă din nou."}
 $ai("ai-send").disabled=false;
}
$ai("ai-open").onclick=()=>$ai("ai-box").classList.toggle("hidden");
$ai("ai-send").onclick=askAI;$ai("ai-q").onkeydown=e=>{if(e.key==="Enter")askAI()};
