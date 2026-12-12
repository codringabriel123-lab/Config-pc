// generat din backend/parts.js
export function check(ids,PARTS){
 const s={};
 for(const id of ids){const x=PARTS.find(q=>q.id===id); if(x) s[x.cat]=x;}
 const e=[],{cpu,mb,ram,gpu,psu}=s,box=s.case;
 if(cpu&&mb&&cpu.socket!==mb.socket) e.push(`Procesorul cere socket ${cpu.socket}, placa are ${mb.socket}.`);
 if(ram&&mb&&ram.ram!==mb.ram) e.push(`Placa de bază acceptă doar ${mb.ram}.`);
 if(box&&mb&&!box.fits.includes(mb.ff)) e.push(`Placa ${mb.ff} nu încape în carcasă.`);
 const watts=(cpu?.tdp||0)+(gpu?.tdp||0)+100, need=Math.ceil(watts*1.3);
 if(psu&&psu.watt<need) e.push(`Sursa e prea mică: recomandat minim ${need} W.`);
 return {sel:s,errors:e,watts,total:Object.values(s).reduce((a,q)=>a+q.price,0),complete:Object.keys(s).length===7};
}
