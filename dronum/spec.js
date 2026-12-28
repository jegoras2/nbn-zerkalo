// Dronum: инженерная оценка дрона (мультикоптера) по выбранному дизайну. Концептуальный расчёт, не лётная сертификация.
export const FRAMES={
 quad:{n:'Квадрокоптер',m:4,k:1,eff:1},
 hex:{n:'Гексакоптер',m:6,k:1.35,eff:1},
 octo:{n:'Октокоптер',m:8,k:1.7,eff:1},
 x8:{n:'Коаксиальный X8 (4 луча, 8 моторов)',m:8,k:1.5,eff:.82}
};
export const CELLT={lipo:{n:'LiPo',V:3.7,whkg:165,use:.8,c:1.0},liion:{n:'Li-ion (высокая ёмкость)',V:3.6,whkg:225,use:.88,c:.7}};
export const MODS={
 eo:{none:{n:'нет',kg:0,w:0},cam4k:{n:'Камера 4K на подвесе',kg:.28,w:8},zoom:{n:'Зум-камера 30× на подвесе',kg:.85,w:14}},
 ir:{none:{n:'нет',kg:0,w:0},ir640:{n:'Тепловизор 640×512, радиометрический',kg:.42,w:9},ir1280:{n:'Тепловизор 1280×1024',kg:.62,w:13}},
 speaker:{kg:.5,w:12,spl:120},
 wifi:{kg:.35,w:12},
 light:{kg:.4,w:18,lm:10000},
 rescue:{none:{n:'нет',kg:0},hook:{n:'Крюк-сбрасыватель',kg:.2,kit:0},kit2:{n:'Сброс: 2 спасательных жилета',kg:.2,kit:1.0},kit4:{n:'Сброс: аптечка + 4 жилета',kg:.2,kit:2.4},raft:{n:'Сброс: спасательный круг/плотик',kg:.2,kit:3.5}},
 fire:{none:{n:'нет',kg:0,L:0},tank5:{n:'Бак 5 л',kg:1.4,L:5},tank15:{n:'Бак 15 л',kg:3.0,L:15},tank30:{n:'Бак 30 л',kg:5.2,L:30}},
 parachute:{kg:.38},strobe:{kg:.06,w:2},rid:{kg:.02,w:1},rtk:{kg:.05,w:3},tether:{kg:.6,w:0},
 legs:{fixed:{n:'фиксированные',kg:.18},fold:{n:'складные',kg:.32},dock:{n:'для док-станции (контакты заряда)',kg:.3}}
};
export const LENS=[9,13,19,25,35,50];
export const DEFAULT={
 frame:'quad',wb:700,prop:15,S:6,Ah:10,packs:2,cell:'lipo',hot:0,
 body:'round',color:'#d9dde2',armColor:'#2b2f35',propStyle:'two',
 eo:'cam4k',ir:'ir640',speaker:0,wifi:0,light:0,rescue:'none',fire:'none',tether:0,parachute:1,strobe:1,rid:1,rtk:1,legs:'fixed',
 lens:19,dist:2,vcruise:12,extra:0
};
const g=9.81,rho=1.2;
const motorKg=D=>.0007*D*D*Math.pow(D/10,.3);
const propKg=D=>.0035*Math.pow(D/10,3);
export function compute(c){
 const F=FRAMES[c.frame]||FRAMES.quad,n=F.m;
 const D=c.prop,A=n*Math.PI*Math.pow(D*.0254/2,2)*F.eff;
 const cell=CELLT[c.cell]||CELLT.lipo;
 const Wh=c.S*cell.V*c.Ah*c.packs;
 const battKg=Wh/cell.whkg;
 const cls=c.rescue!=='none'||c.fire!=='none'?'pro':'x';
 const items=[];const add=(n,kg,w)=>items.push({n,kg,w:w||0});
 const frameKg=.11*Math.pow(c.wb/450,2.2)*F.k+(c.body==='box'?.02:0);
 add('Рама и лучи',frameKg,0);
 add(`Моторы (${n} шт.)`,n*motorKg(D),0);
 add(`ESC (${n} шт.)`,n*(.25*motorKg(D)+.008),0);
 add(`Винты ${D}″ (${n} шт.)`,n*propKg(D),0);
 add(`Батарея ${c.S}S ${c.Ah} А·ч × ${c.packs}`,battKg+(c.hot?.12*c.packs:0)+.02,0);
 const avKg=.07+.02*Math.max(0,c.wb-300)/100+(c.rtk?MODS.rtk.kg:0)+(c.rid?MODS.rid.kg:0);
 add('Полётный контроллер, GPS, связь, видеоканал, питание',avKg,10+(c.rtk?MODS.rtk.w:0)+(c.rid?1:0));
 const LG=MODS.legs[c.legs]||MODS.legs.fixed;add('Шасси: '+LG.n,LG.kg*Math.max(1,c.wb/500),0);
 if(c.eo!=='none')add(MODS.eo[c.eo].n,MODS.eo[c.eo].kg,MODS.eo[c.eo].w);
 if(c.ir!=='none')add(MODS.ir[c.ir].n,MODS.ir[c.ir].kg,MODS.ir[c.ir].w);
 if(c.speaker)add('Мегафон (громкоговоритель) 120 дБ',MODS.speaker.kg,MODS.speaker.w);
 if(c.wifi)add('Wi-Fi/LTE точка доступа и ретранслятор',MODS.wifi.kg,MODS.wifi.w);
 if(c.light)add('Прожектор 10 000 лм',MODS.light.kg,MODS.light.w);
 if(c.parachute)add('Парашют аварийный',MODS.parachute.kg,0);
 if(c.strobe)add('Огни и стробы',MODS.strobe.kg,MODS.strobe.w);
 if(c.tether)add('Привязной кабель (питание с земли)',MODS.tether.kg,0);
 let payDrop=0,payFire=0,rescueKit=0,fireWater=0;
 if(c.extra>0)add('Дополнительный груз (расчёт)',c.extra,0);
 const rs=MODS.rescue[c.rescue]||MODS.rescue.none;
 if(c.rescue!=='none'){add(rs.n,rs.kg+rs.kit,0);rescueKit=rs.kit}
 const fr=MODS.fire[c.fire]||MODS.fire.none;
 if(c.fire!=='none'){add(fr.n+' с водой/пеной',fr.kg+fr.L,0);fireWater=fr.L}
 const mass=items.reduce((a,b)=>a+b.kg,0);
 const emptyMass=mass-rescueKit-fireWater;
 const pAux=items.reduce((a,b)=>a+b.w,0)+(c.speaker?8:0)*0+(c.light?0:0);
 const Tk=n*(.016*Math.pow(D,2.1)*Math.pow(c.S/6,.35))*(F.eff);
 const twr=Tk/mass,twrEmpty=Tk/emptyMass;
 const hover=(m)=>{const P0=Math.pow(m*g,1.5)/Math.sqrt(2*rho*A);const FM=Math.min(.72,.6+.012*(D-7));const eta=.8;return (P0/FM/eta)*1.08+pAux};
 const Ph=hover(mass),PhE=hover(emptyMass);
 const E=Wh*cell.use;
 let t=c.tether?999:E/Ph*60,tE=c.tether?999:E/PhE*60;
 const CdA=.045*Math.pow(mass,2/3)+.012;
 const th=Math.atan(Math.sqrt(Math.max(0,twr*twr-1))*.5);
 const wind=Math.min(25,Math.sqrt(2*mass*g*Math.tan(th)/(rho*CdA)));
 const vc=c.vcruise;const range=t*60*vc*.85/1000;
 const maxTotal=Tk/2,payloadCap=Math.max(0,maxTotal-(mass-rescueKit-fireWater));
 // тепловизор: критерии Джонсона
 const f=c.lens,ifov=(c.ir==='ir1280'?12e-6:12e-6)/(f/1000),crit=.75;
 const ir=c.ir==='none'?null:{ifov:ifov*1000,detect:crit/(1.5*ifov),recog:crit/(6*ifov),ident:crit/(12*ifov),res:c.ir==='ir1280'?'1280×1024':'640×512'};
 // мегафон
 const sp=c.speaker?(()=>{const R=Math.pow(10,(MODS.speaker.spl-55-10)/20)/3;return{R,ground:h=>Math.sqrt(Math.max(0,R*R-h*h))}})():null;
 // wifi
 const wf=c.wifi?{r24:1.0,r58:.41}:null;
 // пожаротушение: литров в час
 const fire=c.fire!=='none'?(()=>{const d=c.dist*1000,tsort=2*d/vc+30+90;const tFly=(2*d/vc)/60;const ok=tFly<t*.8;return{L:fireWater,tsort,perHour:ok?fireWater*3600/tsort:0,ok}})():null;
 const rescue=c.rescue!=='none'?{radius:t*60*vc*.85/2/1000,kit:rescueKit}:null;
 // батарея: заряд
 const Ceff=cell.c,tChg=.8*60/Ceff*1.1,pChg=Wh*Ceff/.9/1000;
 const eu=emptyMass<.25?'C0 (до 250 г)':emptyMass<.9?'C1 (до 900 г)':emptyMass<4?'C2 (до 4 кг)':emptyMass<25?'C3/C4 или особая категория (до 25 кг)':'особая категория / сертификация (больше 25 кг)';
 const warn=[];
 if(twr<1.8)warn.push(`Тяговооружённость ${twr.toFixed(2)} слишком мала (нужно хотя бы 1,8–2): дрон тяжело управляется. Возьмите винты и моторы побольше, батарею легче или уберите груз.`);
 if(!c.tether&&t<8)warn.push(`Время полёта ${t.toFixed(1)} мин мало. Добавьте батарею, поставьте Li-ion или облегчите груз.`);
 if(c.fire!=='none'&&c.frame==='quad'&&c.fire!=='tank5')warn.push('Для бака с водой более 5 л лучше гекса- или октокоптер: у квадро нет запаса по отказу мотора.');
 if(mass>25)warn.push('Масса больше 25 кг: полёты только по особому разрешению и с сертификацией оператора; для тушения и спасения нужны утверждённые процедуры.');
 if(c.fire!=='none'&&c.packs<2)warn.push('Для тушения лучше две батареи: хватит заряда долететь, сбросить и вернуться с запасом.');
 return {c,F,n,D,A,Wh,cell,battKg,mass,emptyMass,items,pAux,Tk,twr,twrEmpty,Ph,PhE,t,tE,wind,vc,range,payloadCap,ir,sp,wf,fire,rescue,tChg,pChg,eu,warn,rescueKit,fireWater};
}
export function batteryOptions(c){
 const out=[];
 const base={...c};
 const opts=[];
 [1,2,3].forEach(p=>[1,1.5,2,3].forEach(k=>{const Ah=Math.round(c.Ah*k*10)/10;opts.push({packs:p,Ah})}));
 const seen=new Set();
 opts.forEach(o=>{const key=o.packs+'x'+o.Ah;if(seen.has(key))return;seen.add(key);
  ['lipo','liion'].forEach(ct=>{
   const r=compute({...base,packs:o.packs,Ah:o.Ah,cell:ct});
   out.push({label:`${o.packs} × ${r.c.S}S ${o.Ah} А·ч ${CELLT[ct].n}`,Wh:r.Wh,mass:r.mass,t:r.t,tE:r.tE,twr:r.twr,ok:r.twr>=1.8,cap:r.payloadCap,ct,packs:o.packs,Ah:o.Ah});
  });
 });
 return out.sort((a,b)=>a.Wh-b.Wh);
}
export function solveBattery(c,targetMin){
 // подбор ёмкости под время полёта (без привязки)
 let lo=.5,hi=200;
 for(let i=0;i<40;i++){const mid=(lo+hi)/2;const r=compute({...c,Ah:mid});if(r.t<targetMin)lo=mid;else hi=mid}
 const Ah=Math.round(hi*10)/10;const r=compute({...c,Ah});return {Ah,r};
}
const f0=n=>Math.round(n).toLocaleString('ru-RU'),f1=n=>(Math.round(n*10)/10).toLocaleString('ru-RU'),f2=n=>(Math.round(n*100)/100).toLocaleString('ru-RU');
export function bom(r){
 const c=r.c;const rows=[];const add=(g,n,s,q,kg,note)=>rows.push({g,n,s,q:q||1,kg:kg==null?'':kg,note:note||''});
 add('Рама','Рама и лучи',`${r.F.n}, колёсная база ${f0(c.wb)} мм, карбон`,1,f2(r.items[0].kg));
 add('Силовая','Моторы',`бесколлекторные, под винт ${r.D}″, макс. тяга ≈${f1(r.Tk/r.n)} кг каждый`,r.n,f2(r.items[1].kg));
 add('Силовая','ESC','FOC, ток по расчёту с запасом 30%',r.n,f2(r.items[2].kg));
 add('Силовая','Винты',`карбон/полимер ${r.D}″`,r.n,f2(r.items[3].kg));
 add('Силовая','Батарея',`${r.cell.n} ${c.S}S ${c.Ah} А·ч × ${c.packs}, ${f0(r.Wh)} Вт·ч, ${c.hot?'быстросъёмные (горячая замена)':'встроенные'}`,c.packs,f2(r.battKg),`время зарядки до 80% ≈${f0(r.tChg)} мин, ${f1(r.pChg)} кВт`);
 add('Электроника','Полётный контроллер','двойной IMU, барометр, магнитометр, отказоустойчивость',1,'');
 add('Электроника','GNSS'+(c.rtk?' + RTK':''),c.rtk?'сантиметровая точность посадки на станцию':'GPS/ГЛОНАСС/Galileo',1,'');
 add('Электроника','Связь','управление 5 ГГц/LTE, видео 1080p, телеметрия',1,'');
 if(c.rid)add('Электроника','Remote ID','трансляция положения (требование ЕС)',1,'');
 add('Шасси','Шасси',MODS.legs[c.legs].n,1,'');
 if(c.eo!=='none')add('Нагрузка','Камера',MODS.eo[c.eo].n,1,'');
 if(c.ir!=='none')add('Нагрузка','Тепловизор',`${MODS.ir[c.ir].n}, объектив ${c.lens} мм`,1,'',`человек: обнаружение ${f0(r.ir.detect)} м, распознавание ${f0(r.ir.recog)} м`);
 if(c.speaker)add('Нагрузка','Мегафон','120 дБ на 1 м, запись и живая речь, сирена',1,'',`слышимость на земле до ≈${f0(r.sp.ground(40))} м (с высоты 40 м)`);
 if(c.wifi)add('Нагрузка','Wi-Fi / LTE ретранслятор','точка доступа 2,4/5 ГГц, мост на землю',1,'',`радиус ≈${r.wf.r24*1000|0} м (2,4 ГГц) или ≈${r.wf.r58*1000|0} м (5,8 ГГц)`);
 if(c.light)add('Нагрузка','Прожектор','10 000 лм, подвес',1,'');
 if(c.rescue!=='none')add('Нагрузка','Сброс спасательного комплекта',MODS.rescue[c.rescue].n,1,'',`радиус доставки ≈${f1(r.rescue.radius)} км`);
 if(c.fire!=='none')add('Нагрузка','Бак пожаротушения',`${r.fireWater} л воды или пены, насос, сопло`,1,'',r.fire?`≈${f0(r.fire.perHour)} л/ч при удалении ${c.dist} км`:'');
 if(c.parachute)add('Безопасность','Парашют','баллистический, срабатывание по сигналу ЭБУ',1,'');
 if(c.strobe)add('Безопасность','Огни и стробы','красный/зелёный/белый',1,'');
 if(c.tether)add('Питание','Привязной кабель','питание с земли, неограниченное время полёта на высоте до ~100 м',1,'');
 return rows;
}
export function specText(r,rows){
 const c=r.c;
 let t=`DRONUM · спецификация дрона\n${r.F.n}, база ${f0(c.wb)} мм, винты ${r.D}″, ${r.n} моторов\n\n`;
 t+=`Масса ${f2(r.mass)} кг (без груза ${f2(r.emptyMass)} кг) · тяговооружённость ${f2(r.twr)}\n`;
 t+=`Время полёта (висение) ${c.tether?'без ограничения (привязной)':f1(r.t)+' мин'}${r.fireWater||r.rescueKit?', после сброса груза '+f1(r.tE)+' мин':''}\n`;
 t+=`Батарея ${f0(r.Wh)} Вт·ч (${c.packs}×${c.S}S ${c.Ah} А·ч, ${r.cell.n})\n`;
 t+=`Ветер до ≈${f0(r.wind)} м/с · дальность на ${r.vc} м/с ≈${f1(r.range)} км · категория ЕС (ориентир): ${r.eu}\n\n`;
 rows.forEach(x=>{t+=`[${x.g}] ${x.n}: ${x.s}${x.q>1?` ×${x.q}`:''}${x.kg!==''?` · ${x.kg} кг`:''}${x.note?` · ${x.note}`:''}\n`});
 if(r.warn.length)t+='\nВнимание:\n'+r.warn.map(w=>'• '+w).join('\n')+'\n';
 t+='\nЭто концептуальная оценка для эскизного проекта. Полёты и работы с людьми, огнём и водой выполняются только по правилам EASA и разрешениям местных властей.';
 return t;
}
