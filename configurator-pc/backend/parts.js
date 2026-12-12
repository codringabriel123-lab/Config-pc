// Catalog demo: prețurile (lei) sunt orientative
export const LABELS = {cpu:"Procesor",mb:"Placă de bază",ram:"Memorie",gpu:"Placă video",ssd:"Stocare",psu:"Sursă",case:"Carcasă"};
const p=(id,cat,name,price,x={})=>({id,cat,name,price,...x});
export const PARTS=[
 p("r5","cpu","Ryzen 5 7600",950,{socket:"AM5",tdp:65}),
 p("r7","cpu","Ryzen 7 7800X3D",1900,{socket:"AM5",tdp:120}),
 p("i5","cpu","Core i5-14600K",1350,{socket:"LGA1700",tdp:181}),
 p("b650","mb","MSI B650M (mATX)",750,{socket:"AM5",ram:"DDR5",ff:"mATX"}),
 p("x670","mb","ASUS X670 (ATX)",1300,{socket:"AM5",ram:"DDR5",ff:"ATX"}),
 p("b760","mb","Gigabyte B760M DDR4",600,{socket:"LGA1700",ram:"DDR4",ff:"mATX"}),
 p("d4","ram","16 GB DDR4-3600",250,{ram:"DDR4"}),
 p("d5","ram","32 GB DDR5-6000",600,{ram:"DDR5"}),
 p("4060","gpu","RTX 4060 8 GB",1500,{tdp:115}),
 p("7800","gpu","RX 7800 XT 16 GB",2500,{tdp:263}),
 p("4080","gpu","RTX 4080 Super",5200,{tdp:320}),
 p("s1","ssd","SSD NVMe 1 TB",350),p("s2","ssd","SSD NVMe 2 TB",650),
 p("550","psu","550 W Bronze",280,{watt:550}),p("850","psu","850 W Gold",600,{watt:850}),
 p("cm","case","Carcasă mATX",250,{fits:["mATX"]}),
 p("ca","case","Carcasă ATX airflow",450,{fits:["ATX","mATX"]}),
];
export function check(ids){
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
