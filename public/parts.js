// Prețuri orientative în lei. Adaugi o piesă = adaugi o linie.
export const LABELS={cpu:"Procesor",cooler:"Cooler",mb:"Placă de bază",ram:"Memorie",gpu:"Placă video",ssd:"Stocare",psu:"Sursă",case:"Carcasă"};
export const REQUIRED=["cpu","cooler","mb","ram","gpu","ssd","psu","case"];
const am5={socket:"AM5"},am4={socket:"AM4"},i17={socket:"LGA1700"},i18={socket:"LGA1851"};
const rows={
cpu:[["r55","Ryzen 5 5600",500,{...am4,tdp:65}],["r57","Ryzen 7 5700X3D",1100,{...am4,tdp:105}],["r5","Ryzen 5 7600",950,{...am5,tdp:65}],["r9600","Ryzen 5 9600X",1150,{...am5,tdp:65}],["r7","Ryzen 7 7800X3D",1900,{...am5,tdp:120}],["r98","Ryzen 7 9800X3D",2500,{...am5,tdp:120}],["r99","Ryzen 9 9950X",3000,{...am5,tdp:170}],["i3","Core i3-14100F",450,{...i17,tdp:89}],["i5","Core i5-14600K",1350,{...i17,tdp:181}],["i7","Core i7-14700K",2000,{...i17,tdp:253}],["u7","Core Ultra 7 265K",1800,{...i18,tdp:250}]],
cooler:[["ak400","DeepCool AK400",150,{cool:180}],["pa120","Thermalright PA120",200,{cool:220}],["nhd15","Noctua NH-D15",550,{cool:250}],["aio240","AIO 240 mm",450,{cool:250}],["aio360","AIO 360 mm",700,{cool:320}]],
mb:[["b550","B550M (mATX)",550,{...am4,ram:"DDR4",ff:"mATX"}],["b650","B650M (mATX)",850,{...am5,ram:"DDR5",ff:"mATX"}],["x670","X670 (ATX)",1500,{...am5,ram:"DDR5",ff:"ATX"}],["x870","X870E (ATX)",2300,{...am5,ram:"DDR5",ff:"ATX"}],["b760","B760M DDR4 (mATX)",600,{...i17,ram:"DDR4",ff:"mATX"}],["z790","Z790 (ATX)",1200,{...i17,ram:"DDR5",ff:"ATX"}],["z890","Z890 (ATX)",1300,{...i18,ram:"DDR5",ff:"ATX"}]],
ram:[["d4","16 GB DDR4-3600",700,{ram:"DDR4"}],["d432","32 GB DDR4-3600",1400,{ram:"DDR4"}],["d516","16 GB DDR5-6000",1400,{ram:"DDR5"}],["d5","32 GB DDR5-6000",2600,{ram:"DDR5"}],["d564","64 GB DDR5-6000",5200,{ram:"DDR5"}]],
gpu:[["b580","Arc B580 12 GB",1900,{tdp:190}],["4060","RTX 4060 8 GB",2100,{tdp:115}],["7600","RX 7600 8 GB",1800,{tdp:165}],["7800","RX 7800 XT 16 GB",3600,{tdp:263}],["9070","RX 9070 XT 16 GB",5000,{tdp:304}],["5070","RTX 5070 12 GB",4500,{tdp:250}],["5070ti","RTX 5070 Ti 16 GB",7500,{tdp:300}],["5080","RTX 5080 16 GB",11000,{tdp:360}],["5090","RTX 5090 32 GB",28000,{tdp:575}]],
ssd:[["s1","NVMe 1 TB",900],["s2","NVMe 2 TB",1700],["s4","NVMe 4 TB",3400],["sata","SSD SATA 1 TB",800]],
psu:[["550","550 W Bronze",280,{watt:550}],["650","650 W Gold",420,{watt:650}],["850","850 W Gold",700,{watt:850}],["1000","1000 W Gold",850,{watt:1000}],["1200","1200 W Platinum",1300,{watt:1200}]],
case:[["cm","Carcasă mATX",250,{fits:["mATX"]}],["ca","ATX Airflow",450,{fits:["ATX","mATX"]}],["cp","ATX Premium",850,{fits:["ATX","mATX"]}]],
};
const more=(c,l)=>rows[c].push(...l);
more("cpu",[["i3121","Core i3-12100F",420,{...i17,tdp:89}],["r59","Ryzen 9 5900X",1350,{...am4,tdp:105}],["r75f","Ryzen 5 7500F",750,{...am5,tdp:65}],["r97","Ryzen 7 9700X",1600,{...am5,tdp:65}],["u5","Core Ultra 5 245K",1300,{...i18,tdp:159}],["u9","Core Ultra 9 285K",3100,{...i18,tdp:250}]]);
more("gpu",[["6600","RX 6600 8 GB",1300,{tdp:132}],["5060","RTX 5060 8 GB",2200,{tdp:145}],["5060ti","RTX 5060 Ti 16 GB",3650,{tdp:180}],["9060","RX 9060 XT 16 GB",2900,{tdp:160}],["9070n","RX 9070 16 GB",4400,{tdp:220}]]);
more("mb",[["a520","A520M (mATX)",300,{...am4,ram:"DDR4",ff:"mATX"}],["a620","A620M (mATX)",450,{...am5,ram:"DDR5",ff:"mATX"}],["b850","B850 (ATX)",1250,{...am5,ram:"DDR5",ff:"ATX"}],["b860","B860M (mATX)",800,{...i18,ram:"DDR5",ff:"mATX"}]]);
more("cpu",[["r53","Ryzen 3 4100",300,{...am4,tdp:65}],["r56x","Ryzen 5 5600X",620,{...am4,tdp:65}],["r78x","Ryzen 7 5800X3D",1500,{...am4,tdp:105}],["i5144","Core i5-14400F",890,{...i17,tdp:148}],["i9","Core i9-14900K",2790,{...i17,tdp:253}],["r99x3d","Ryzen 9 9950X3D",3900,{...am5,tdp:170}]]);
more("gpu",[["3050","RTX 3050 6 GB",1200,{tdp:70}],["7700","RX 7700 XT 12 GB",2900,{tdp:245}],["gre","RX 7900 GRE 16 GB",3900,{tdp:260}],["xtx","RX 7900 XTX 24 GB",7000,{tdp:355}]]);
more("ram",[["d48","8 GB DDR4-3200",350,{ram:"DDR4"}],["d464","64 GB DDR4-3600",2900,{ram:"DDR4"}],["d596","96 GB DDR5-6400",8200,{ram:"DDR5"}]]);
more("ssd",[["s05","NVMe 500 GB",550],["g5","NVMe Gen5 2 TB",2600],["hdd","HDD 4 TB",900]]);
more("psu",[["750","750 W Gold",600,{watt:750}],["1600","1600 W Titanium",2300,{watt:1600}]]);
more("cooler",[["stock","Cooler basic 92 mm",60,{cool:95}],["aio280","AIO 280 mm",600,{cool:280}],["aio420","AIO 420 mm",950,{cool:360}]]);
more("case",[["cb","Carcasă Basic mATX",180,{fits:["mATX"]}],["cpan","Panoramică ARGB",520,{fits:["ATX","mATX"]}],["cfull","Full Tower Pro",740,{fits:["ATX","mATX"]}]]);
export const PARTS=Object.entries(rows).flatMap(([cat,l])=>l.map(([id,name,price,x])=>({id,cat,name,price,...x})));
export function check(ids){
 const s={}; for(const id of ids){const x=PARTS.find(p=>p.id===id);if(x)s[x.cat]=x}
 const {cpu,cooler,mb,ram,gpu,psu}=s,box=s.case,alerts=[];
 const add=(bad,msg,ok)=>alerts.push(bad?["error",msg]:["ok",ok]);
 const watts=(cpu?.tdp||0)+(gpu?.tdp||0)+100;
 if(cpu&&mb)add(cpu.socket!==mb.socket,`Socket diferit: procesor ${cpu.socket}, placă ${mb.socket}.`,`Socket compatibil (${cpu.socket}).`);
 if(ram&&mb)add(ram.ram!==mb.ram,`Placa de bază acceptă doar ${mb.ram}.`,`Memorie ${ram.ram} compatibilă.`);
 if(box&&mb)add(!box.fits.includes(mb.ff),`Placa ${mb.ff} nu încape în carcasă.`,"Placa încape în carcasă.");
 if(psu){add(psu.watt<watts,`Sursă insuficientă: consum estimat ${watts} W.`,`Sursă suficientă (${psu.watt} W).`);if(psu.watt>=watts&&psu.watt-watts<100)alerts.push(["warn","Rezerva sursei e sub 100 W."])}
 if(cpu&&cooler&&(cooler.cool<cpu.tdp||cpu.tdp>=105&&cooler.cool<200))alerts.push(["warn",`Avertisment termic: ${cpu.name} are nevoie de un cooler mai bun.`]);
 return {sel:s,alerts,errors:alerts.filter(a=>a[0]==="error").map(a=>a[1]),watts,total:Object.values(s).reduce((a,p)=>a+p.price,0),complete:REQUIRED.every(k=>s[k])};
}
export const SCORE={i3121:55,r55:60,r57:80,r59:74,r5:80,r75f:79,r9600:86,r97:88,r7:97,r98:100,r99:93,i3:60,i5:85,i7:91,u5:82,u7:87,u9:91,
"6600":35,b580:45,"4060":47,"7600":45,"5060":55,"5060ti":60,"9060":62,"7800":68,"5070":72,"9070n":76,"9070":82,"5070ti":83,"5080":90,"5090":100};
Object.assign(SCORE,{r53:42,r56x:68,r78x:86,i5144:76,i9:94,r99x3d:100,"3050":25,"7700":63,gre:75,xtx:88});
export const PROD={r53:30,r55:52,r56x:58,r57:62,r78x:64,r59:82,r5:66,r75f:66,r9600:73,r97:82,r7:78,r98:86,r99:98,r99x3d:100,i3121:42,i3:46,i5144:70,i5:82,i7:93,i9:97,u5:83,u7:93,u9:99};
