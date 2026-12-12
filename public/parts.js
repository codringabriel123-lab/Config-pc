// Prețuri orientative în lei. Adaugi o piesă = adaugi o linie.
export const LABELS={cpu:"Procesor",cooler:"Cooler",mb:"Placă de bază",ram:"Memorie",gpu:"Placă video",ssd:"Stocare",psu:"Sursă",case:"Carcasă"};
export const REQUIRED=["cpu","cooler","mb","ram","gpu","ssd","psu","case"];
const am5={socket:"AM5"},am4={socket:"AM4"},i17={socket:"LGA1700"},i18={socket:"LGA1851"};
const rows={
cpu:[["r55","Ryzen 5 5600",500,{...am4,tdp:65}],["r57","Ryzen 7 5700X3D",1100,{...am4,tdp:105}],["r5","Ryzen 5 7600",950,{...am5,tdp:65}],["r9600","Ryzen 5 9600X",1150,{...am5,tdp:65}],["r7","Ryzen 7 7800X3D",1900,{...am5,tdp:120}],["r98","Ryzen 7 9800X3D",2500,{...am5,tdp:120}],["r99","Ryzen 9 9950X",3000,{...am5,tdp:170}],["i3","Core i3-14100F",450,{...i17,tdp:89}],["i5","Core i5-14600K",1350,{...i17,tdp:181}],["i7","Core i7-14700K",2000,{...i17,tdp:253}],["u7","Core Ultra 7 265K",1800,{...i18,tdp:250}]],
cooler:[["ak400","DeepCool AK400",150,{cool:180}],["pa120","Thermalright PA120",200,{cool:220}],["nhd15","Noctua NH-D15",550,{cool:250}],["aio240","AIO 240 mm",450,{cool:250}],["aio360","AIO 360 mm",700,{cool:320}]],
mb:[["b550","B550M (mATX)",450,{...am4,ram:"DDR4",ff:"mATX"}],["b650","B650M (mATX)",750,{...am5,ram:"DDR5",ff:"mATX"}],["x670","X670 (ATX)",1300,{...am5,ram:"DDR5",ff:"ATX"}],["x870","X870E (ATX)",2000,{...am5,ram:"DDR5",ff:"ATX"}],["b760","B760M DDR4 (mATX)",600,{...i17,ram:"DDR4",ff:"mATX"}],["z790","Z790 (ATX)",1200,{...i17,ram:"DDR5",ff:"ATX"}],["z890","Z890 (ATX)",1300,{...i18,ram:"DDR5",ff:"ATX"}]],
ram:[["d4","16 GB DDR4-3600",250,{ram:"DDR4"}],["d432","32 GB DDR4-3600",450,{ram:"DDR4"}],["d516","16 GB DDR5-6000",350,{ram:"DDR5"}],["d5","32 GB DDR5-6000",600,{ram:"DDR5"}],["d564","64 GB DDR5-6000",1200,{ram:"DDR5"}]],
gpu:[["b580","Arc B580 12 GB",1300,{tdp:190}],["4060","RTX 4060 8 GB",1500,{tdp:115}],["7600","RX 7600 8 GB",1300,{tdp:165}],["7800","RX 7800 XT 16 GB",2500,{tdp:263}],["9070","RX 9070 XT 16 GB",3300,{tdp:304}],["5070","RTX 5070 12 GB",3000,{tdp:250}],["5070ti","RTX 5070 Ti 16 GB",4300,{tdp:300}],["5080","RTX 5080 16 GB",5800,{tdp:360}],["5090","RTX 5090 32 GB",12000,{tdp:575}]],
ssd:[["s1","NVMe 1 TB",350],["s2","NVMe 2 TB",650],["s4","NVMe 4 TB",1300],["sata","SSD SATA 1 TB",300]],
psu:[["550","550 W Bronze",280,{watt:550}],["650","650 W Gold",420,{watt:650}],["850","850 W Gold",600,{watt:850}],["1000","1000 W Gold",850,{watt:1000}],["1200","1200 W Platinum",1300,{watt:1200}]],
case:[["cm","Carcasă mATX",250,{fits:["mATX"]}],["ca","ATX Airflow",450,{fits:["ATX","mATX"]}],["cp","ATX Premium",850,{fits:["ATX","mATX"]}]],
};
const more=(c,l)=>rows[c].push(...l);
more("cpu",[["i3121","Core i3-12100F",420,{...i17,tdp:89}],["r59","Ryzen 9 5900X",1350,{...am4,tdp:105}],["r75f","Ryzen 5 7500F",750,{...am5,tdp:65}],["r97","Ryzen 7 9700X",1600,{...am5,tdp:65}],["u5","Core Ultra 5 245K",1300,{...i18,tdp:159}],["u9","Core Ultra 9 285K",3100,{...i18,tdp:250}]]);
more("gpu",[["6600","RX 6600 8 GB",950,{tdp:132}],["5060","RTX 5060 8 GB",1800,{tdp:145}],["5060ti","RTX 5060 Ti 16 GB",2400,{tdp:180}],["9060","RX 9060 XT 16 GB",2000,{tdp:160}],["9070n","RX 9070 16 GB",3000,{tdp:220}]]);
more("mb",[["a520","A520M (mATX)",300,{...am4,ram:"DDR4",ff:"mATX"}],["a620","A620M (mATX)",450,{...am5,ram:"DDR5",ff:"mATX"}],["b850","B850 (ATX)",1100,{...am5,ram:"DDR5",ff:"ATX"}],["b860","B860M (mATX)",800,{...i18,ram:"DDR5",ff:"mATX"}]]);
export const PARTS=Object.entries(rows).flatMap(([cat,l])=>l.map(([id,name,price,x])=>({id,cat,name,price,...x})));
export function check(ids){
 const s={}; for(const id of ids){const x=PARTS.find(p=>p.id===id);if(x)s[x.cat]=x}
 const e=[],{cpu,cooler,mb,ram,gpu,psu}=s,box=s.case;
 if(cpu&&mb&&cpu.socket!==mb.socket)e.push(`Procesorul cere socket ${cpu.socket}, placa are ${mb.socket}.`);
 if(ram&&mb&&ram.ram!==mb.ram)e.push(`Placa de bază acceptă doar ${mb.ram}.`);
 if(box&&mb&&!box.fits.includes(mb.ff))e.push(`Placa ${mb.ff} nu încape în carcasă.`);
 if(cpu&&cooler&&cooler.cool<cpu.tdp)e.push("Coolerul este prea slab pentru procesor.");
 const watts=(cpu?.tdp||0)+(gpu?.tdp||0)+100;
 if(psu&&psu.watt<Math.ceil(watts*1.3))e.push(`Sursa e mică: minim ${Math.ceil(watts*1.3)} W.`);
 return {sel:s,errors:e,watts,total:Object.values(s).reduce((a,p)=>a+p.price,0),complete:REQUIRED.every(k=>s[k])};
}
export const SCORE={i3121:55,r55:60,r57:80,r59:74,r5:80,r75f:79,r9600:86,r97:88,r7:97,r98:100,r99:93,i3:60,i5:85,i7:91,u5:82,u7:87,u9:91,
"6600":35,b580:45,"4060":47,"7600":45,"5060":55,"5060ti":60,"9060":62,"7800":68,"5070":72,"9070n":76,"9070":82,"5070ti":83,"5080":90,"5090":100};
