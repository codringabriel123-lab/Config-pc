import {PARTS} from "./parts.js";
// nume, scor gaming (0-100), preț orientativ în lei (2026), sh = second hand, V = VRAM GB
const CPU=`AMD AM4:Ryzen 5 2600,35,200,sh;Ryzen 5 3600,44,280,sh;Ryzen 7 3700X,47,400,sh;Ryzen 5 5500,52,400;Ryzen 5 5600,62,550;Ryzen 5 5600X,64,650;Ryzen 7 5700X,66,800;Ryzen 7 5800X,68,850,sh;Ryzen 7 5700X3D,76,1200,sh;Ryzen 7 5800X3D,82,1600,sh;Ryzen 9 5900X,69,1400;Ryzen 9 5950X,70,1900
AMD AM5:Ryzen 5 7500F,74,750;Ryzen 5 7600,77,950;Ryzen 5 7600X,79,1050;Ryzen 7 7700,80,1350;Ryzen 7 7700X,81,1450;Ryzen 9 7900X,80,1900;Ryzen 9 7950X,81,2500;Ryzen 7 7800X3D,93,1900;Ryzen 9 7950X3D,91,2900;Ryzen 5 9600X,82,1150;Ryzen 7 9700X,85,1600;Ryzen 9 9900X,85,2200;Ryzen 9 9950X,87,3000;Ryzen 7 9800X3D,98,2500;Ryzen 7 9850X3D,100,2800;Ryzen 9 9900X3D,93,3000;Ryzen 9 9950X3D,99,3900
Intel LGA1700:Core i3-12100F,52,420;Core i3-13100F,54,500;Core i3-14100F,56,480;Core i5-12400F,63,600;Core i5-12600K,70,900;Core i5-13400F,68,850;Core i5-13600K,79,1200;Core i5-14400F,69,900;Core i5-14600K,81,1300;Core i7-12700K,75,1300;Core i7-13700K,85,1800;Core i7-14700K,87,2000;Core i9-12900K,78,1700;Core i9-13900K,88,2400;Core i9-14900K,89,2700
Intel LGA1851:Core Ultra 5 225F,66,850;Core Ultra 5 245K,76,1300;Core Ultra 5 250K Plus,83,1200;Core Ultra 7 265K,81,1800;Core Ultra 7 270K Plus,88,1900;Core Ultra 9 285K,84,3100
Intel mai vechi:Core i5-9400F,36,200,sh;Core i7-9700K,47,500,sh;Core i5-10400F,44,300,sh;Core i5-11400F,50,400,sh;Core i7-10700K,53,700,sh`;
const GPU=`NVIDIA:GTX 1060,9,300,6,sh;GTX 1650,10,450,4,sh;GTX 1660 Super,15,550,6,sh;GTX 1080 Ti,26,1000,11,sh;RTX 2060,20,700,6,sh;RTX 2070 Super,27,1000,8,sh;RTX 2080 Ti,35,1500,11,sh;RTX 3050,17,1200,8;RTX 3060,23,1600,12;RTX 3060 Ti,31,1300,8,sh;RTX 3070,35,1500,8,sh;RTX 3080,47,2200,10,sh;RTX 3090,53,3800,24,sh;RTX 4060,31,2100,8;RTX 4060 Ti,39,2600,8;RTX 4070,50,3500,12,sh;RTX 4070 Super,58,4000,12,sh;RTX 4070 Ti Super,66,5000,16,sh;RTX 4080 Super,76,7000,16,sh;RTX 4090,89,14000,24,sh;RTX 5050,27,1600,8;RTX 5060,37,2200,8;RTX 5060 Ti,45,3650,16;RTX 5070,58,4500,12;RTX 5070 Ti,72,7500,16;RTX 5080,82,11000,16;RTX 5090,100,28000,32
AMD:RX 580,10,300,8,sh;RX 5700 XT,26,800,8,sh;RX 6600,24,1300,8;RX 6700 XT,33,1300,12,sh;RX 6800 XT,48,2000,16,sh;RX 6900 XT,52,2500,16,sh;RX 7600,29,1800,8;RX 7700 XT,44,2900,12;RX 7800 XT,53,3600,16;RX 7900 GRE,57,3900,16;RX 7900 XT,66,5000,20,sh;RX 7900 XTX,76,7000,24;RX 9060 XT,47,2900,16;RX 9070,65,4400,16;RX 9070 XT,73,5000,16
Intel:Arc A750,23,900,8,sh;Arc A770,27,1300,16,sh;Arc B570,27,1400,10;Arc B580,33,1900,12`;
// joc, FPS maxim dat de procesor, FPS maxim dat de placa video (1080p, ultra)
const GAMES=[["Counter-Strike 2",520,600],["Valorant",700,900],["Fortnite",320,330],["League of Legends",500,800],["GTA V",190,280],["Call of Duty",280,300],["Apex Legends",300,330],["Forza Horizon 5",210,250],["Red Dead Redemption 2",180,190],["Elden Ring (limită 60)",60,300],["Hogwarts Legacy",150,180],["Cyberpunk 2077",170,200],["Black Myth: Wukong",170,140],["Alan Wake 2",160,135]];
const $=id=>document.getElementById(id);
const parse=(t,gpu)=>t.split("\n").flatMap(l=>{const [g,r]=l.split(":",1).concat(l.slice(l.indexOf(":")+1));return r.split(";").map(x=>{const a=x.split(",");return {g,n:a[0],s:+a[1],p:+a[2],v:gpu?+a[3]:0,sh:a.includes("sh")}})});
const L={cpu:parse(CPU),gpu:parse(GPU,true)};
const lei=n=>n.toLocaleString("ro-RO")+" lei";
for(const [k,list] of Object.entries(L)){
 for(const g of new Set(list.map(x=>x.g))){const o=document.createElement("optgroup");o.label=g;list.forEach((x,i)=>{if(x.g===g)o.append(new Option(x.n,i))});$(k).append(o)}
 $(k).value=list.findIndex(x=>x.n===(k==="cpu"?"Ryzen 7 7800X3D":"RTX 5070"));
 // preia alegerea din configurator
 try{const id=JSON.parse(localStorage.getItem("pc2"))[k],p=PARTS.find(p=>p.id===id);const i=list.findIndex(x=>p&&p.name.replace(/ \d+ GB$/,"")===x.n);if(i>=0)$(k).value=i}catch{}
}
function render(){
 const c=L.cpu[$("cpu").value],g=L.gpu[$("gpu").value],res=+$("res").value,q=+$("q").value;
 let sc=0,sg=0;
 $("games").replaceChildren(...GAMES.map(([name,mc,mg])=>{
  const fc=mc*c.s/100*(q>1?1.15:1),fg=mg*g.s/100*res*q,fps=Math.round(Math.min(fc,fg)*(1-.12*Math.min(fc,fg)/Math.max(fc,fg)));
  if(mc>60){sc+=Math.min(1,fg/fc);sg+=Math.min(1,fc/fg)}
  const d=document.createElement("div");d.className="game "+(fps>=100?"ok":fps>=60?"warn":"error");
  d.innerHTML=`<span>${name}</span><b>${fps} FPS</b><i style="width:${Math.min(100,fps/2.4)}%"></i>`;return d}));
 const n=GAMES.filter(x=>x[1]>60).length,gap=Math.round((sg-sc)/n*100);
 // gap > 0: procesorul așteaptă după placă; gap < 0: invers
 const pct=Math.min(90,Math.abs(gap));
 $("verdict").textContent=pct<=15?`Echilibrat (${pct}% diferență)`:gap<0?`Bottleneck de procesor: ~${pct}%`:`Placa video este limita: ~${pct}%`;
 $("tip").textContent=pct<=15?"Combinație bună pentru această rezoluție.":gap<0?"Un procesor mai rapid ar crește FPS-ul.":"Normal în jocuri grele. O placă video mai bună ar aduce mai mult FPS.";
 $("meter").style.width=Math.max(4,pct)+"%";
 $("price").textContent=`${c.n}: ${lei(c.p)}${c.sh?" (second hand)":""}. ${g.n}: ${lei(g.p)}${g.sh?" (second hand)":""}. Total ${lei(c.p+g.p)}.`;
 $("vram").textContent=g.v<12&&res<.9?`Atenție: ${g.v} GB VRAM poate fi puțin la această rezoluție.`:"";
}
["cpu","gpu","res","q"].forEach(id=>$(id).onchange=render);
render();
