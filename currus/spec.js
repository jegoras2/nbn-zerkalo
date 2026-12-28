// Currus: инженерная оценка электромобиля по выбранному дизайну. Это концептуальные расчёты, не расчёт безопасности.
export const BODIES={
 hatch:{n:'Хэтчбек',en:'hatchback',L:4.20,W:1.82,H:1.52,wb:2.65,cd:.27,body:320,seats:5,cargo:380},
 sedan:{n:'Седан',en:'sedan',L:4.80,W:1.88,H:1.45,wb:2.90,cd:.23,body:370,seats:5,cargo:460},
 suv:{n:'Кроссовер / SUV',en:'crossover SUV',L:4.60,W:1.90,H:1.65,wb:2.80,cd:.29,body:410,seats:5,cargo:520},
 coupe:{n:'Купе / кабриолет',en:'coupe',L:4.50,W:1.86,H:1.30,wb:2.70,cd:.26,body:330,seats:4,cargo:300},
 sport:{n:'Спорткар',en:'sports car',L:4.35,W:1.95,H:1.20,wb:2.55,cd:.28,body:300,seats:2,cargo:150},
 pickup:{n:'Пикап',en:'pickup truck',L:5.30,W:2.00,H:1.80,wb:3.25,cd:.36,body:450,seats:5,cargo:900},
 van:{n:'Минивэн / фургон',en:'minivan',L:4.90,W:1.95,H:1.85,wb:3.00,cd:.31,body:420,seats:7,cargo:700},
 cabrio:{n:'Кабриолет / родстер',en:'convertible',L:4.30,W:1.85,H:1.28,wb:2.60,cd:.30,body:330,seats:2,cargo:220},
 limo:{n:'Лимузин',en:'limousine',L:6.60,W:1.95,H:1.50,wb:4.60,cd:.27,body:420,seats:7,cargo:450},
 bus:{n:'Автобус',en:'city bus',L:12.0,W:2.55,H:3.10,wb:5.90,cd:.60,body:1400,seats:7,cargo:6000},
 truck:{n:'Фура (тягач с полуприцепом)',en:'semi truck',L:16.5,W:2.55,H:4.00,wb:3.70,cd:.60,body:1100,seats:2,cargo:90000}
};
export const CELLS={
 c21700:{n:'NMC 21700 (цилиндр)',V:3.65,Ah:5.0,kg:.068,whkg:190,whl:700,pf:.36,cmax:3,cchg:2.0,ctp:'0,72'},
 c4680:{n:'NMC 4680 (цилиндр)',V:3.65,Ah:25,kg:.355,whkg:198,whl:680,pf:.36,cmax:2.5,cchg:2.0,ctp:'0,78'},
 lfp:{n:'LFP призматический 100 А·ч',V:3.2,Ah:100,kg:1.95,whkg:140,whl:350,pf:.58,cmax:2.5,cchg:1.5,ctp:'0,85'}
};
export const DEFAULT={
 body:'hatch',L:4.20,W:1.82,H:1.52,wb:2.65,doors:4,doorType:'conv',seats:5,seatType:'comfort',
 roof:'steel',color:'#c9d3dc',roofColor:'',lights:'slim',lightColor:'#ffffff',
 rimStyle:'five',rimIn:19,rimColor:'#c8ccd2',caliper:'#d33',tireW:225,aspect:45,spare:'none',
 intColor:'#e8dcc8',dashColor:'#2a2a2e',
 power:'ev',drive:'rwd',range:450,accel:6.5,vmax:170,volt:400,cell:'c21700',dc:150
};
const g=9.81,rho=1.2;
export function compute(c){
 const B=BODIES[c.body]||BODIES.hatch;
 const sc=(c.L*c.W)/(4.2*1.82);
 const rimR=c.rimIn*.0254/2,sw=c.tireW/1000*c.aspect/100,R=rimR+sw;
 const A=(['pickup','van','bus','truck'].includes(c.body)?.86:.80)*c.W*c.H;
 const pw=c.power||'ev',ice=pw!=='ev'&&pw!=='solar',pure=pw==='petrol'||pw==='diesel',diesel=pw==='diesel';
 let cd=B.cd;
 if(c.roof==='pano')cd+=.002; if(c.roof==='conv')cd+=.025;
 cd+=Math.max(0,c.rimIn-18)*.0015; if(c.rimStyle==='aero')cd-=.006; if(c.spare==='rear')cd+=.015;
 if(c.lights==='bar')cd-=.001;
 const crr=['bus','truck'].includes(c.body)?.0065:.0075+Math.max(0,c.rimIn-17)*.0004+Math.max(0,c.tireW-205)/1000*.6;
 const ndoor=c.doors,dmul={conv:1,rear:1.02,scissor:1.2,gull:1.35}[c.doorType]||1;
 const seatKg={sport:16,comfort:20,bench:12}[c.seatType]||18;
 const rimKg=6+(c.rimIn-16)*1.1,tireKg=7.5+(c.tireW-175)*.035+(c.rimIn-15)*.8;
 const spareKg={none:0,under:14,trunk:14,rear:26}[c.spare]||0;
 const rows=c.seats<=2?1:c.seats<=5?2:3;
 const fixed=[
  ['Кузов в сборе (BIW)',B.body*sc],
  ['Двери и крышки',ndoor*17*dmul+22],
  ['Крыша',{steel:18,pano:44,conv:84}[c.roof]],
  ['Остекление',28*sc+(c.roof==='pano'?4:0)],
  ['Сиденья',c.seats*seatKg],
  ['Панель, консоль, отделка',(38+40*sc)+(rows-1)*6],
  ['Отопление и тепловой насос',24],
  ['Подвеска и подрамники',118*sc],
  ['Тормоза',34+Math.max(0,(c.L*c.W-7.6))*6],
  ['Колёса (4 шт.)',4*(rimKg+tireKg)],
  ['Запасное колесо',spareKg],
  ['Рулевое управление',11],
  ['Низковольтная проводка и ЭБУ',34],
  ['Свет',c.lights==='matrix'?9:6],
  ['Бортовая сеть 12 В',8]
 ];
 const fixedKg=fixed.reduce((a,b)=>a+b[1],0);
 const cell=CELLS[c.cell]||CELLS.c21700;
 const eta=.9,aux=.45;
 let mass=fixedKg+420,out={};
 for(let it=0;it<30;it++){
  const m=mass+100;
  const P=v=>{const F=m*g*crr+.5*rho*cd*A*v*v;return F*v};
  const w=(vkmh)=>{const v=vkmh/3.6;return (P(v)/eta/1000+aux)/ (vkmh) *1000};
  const c50=w(50),c90=w(90),c130=w(130);
  const mixed=(.45*c50+.4*c90+.15*c130)*.93;
  const eRange=pw==='phev'?Math.min(c.range,80):pw==='hev'?3:pure?1:c.range;
  const usable=Math.max(.8,eRange*mixed/1000), nominal=usable/.92;
  // тяга
  const meq=m*1.05+60,v100=100/3.6;
  const Pavg=(.5*meq*v100*v100/c.accel)+(.5*rho*cd*A*Math.pow(v100/2,3)+m*g*crr*v100/2);
  const Ppk0=Pavg/.78/eta/1000;
  const vm=c.vmax/3.6,Pvm=(m*g*crr+.5*rho*cd*A*vm*vm)*vm/eta/1000;
  const Pmot=Math.max(Ppk0,Pvm*1.08,40);
  const Pm=Math.ceil(Pmot/5)*5;
  const nMot=c.drive==='awd'?2:1;
  const eShare=pure?0:pw==='hev'?.4:pw==='phev'?.6:1;
  const motMass=pure?0:nMot*(Pm*eShare/nMot/4.6+22),invMass=pure?0:nMot*(.04*Pm*eShare/nMot+4.5);
  // двигатель внутреннего сгорания, коробка, выхлоп, бак
  const Pice=!ice?0:pure?Pm:pw==='hev'?Pm*.7:Pm*.6;
  const effI=diesel?.34:pw==='petrol'?.27:.36,kwhL=diesel?10:8.9;
  const l100=!ice?0:mixed/10*.9/(effI*kwhL)/.92;
  const tank=!ice?0:Math.min(c.body==='truck'?900:c.body==='bus'?300:90,Math.max(25,(c.range-(pw==='phev'?eRange:0))*l100/100));
  const iceKg=!ice?0:Pice*(diesel?1.15:.85)+70+(pure?75:40)+25+tank*(diesel?.84:.75)+12;
  // батарея
  const S=Math.round((c.volt)/cell.V);
  const whCell=cell.V*cell.Ah;
  const Pp=Math.max(1,Math.ceil(nominal*1000/(S*whCell)));
  const Wnom=S*Pp*whCell/1000;
  const packKg=Wnom*1000/cell.whkg;
  const newMass=fixedKg+packKg+motMass+invMass+34+18+iceKg;
  out={Pice,l100,tank,iceKg,m,mixed,c50,c90,c130,usable,nominal,Pm,nMot,motMass,invMass,S,Pp,Wnom,packKg,Pmot,Ppk0,Pvm,A,cd,crr,R,rimR,sw,whCell,cell};
  if(Math.abs(newMass-mass)<.5){mass=newMass;break}
  mass=(mass+newMass)/2;
 }
 const o=out,curb=Math.round(mass);
 const traction={rwd:.55*g,fwd:.50*g,awd:.95*g}[c.drive]*.92;
 const tMin=100/3.6/traction;
 const warn=[];
 if(c.accel<tMin-.05)warn.push(`0–100 за ${c.accel} с не получится на ${c.drive.toUpperCase()}: сцепление ограничивает примерно ${tMin.toFixed(1)} с. Выберите полный привод или увеличьте время.`);
 const nMot=o.nMot,Pper=o.Pm/nMot;
 const Vp=o.S*cell.V,Ah=o.Pp*cell.Ah;
 const Ipk=o.Pm*1000/(Vp*.96);
 const Cdis=Ipk/Ah;
 if(!ice&&Cdis>cell.cmax)warn.push(`Пиковый ток ${Math.round(Ipk)} А даёт ${Cdis.toFixed(1)}C: больше допустимых ${cell.cmax}C для выбранного элемента. Возьмите ячейку помощнее или увеличьте ёмкость.`);
 const chgP=Math.min(c.dc,Vp*Ah*cell.cchg/1000);
 const t1080=o.Wnom*.7/(chgP*.78)*60;
 const obc=11,tAC=o.Wnom*.9/(obc*.92);
 const volL=o.Wnom*1000/(cell.whl*cell.pf);
 const pkW=Math.min(c.W-.38,1.55),pkL=Math.max(1.4,c.wb-.2);
 const pkH=Math.max(.07,volL/1000/(pkW*pkL)+.02);
 if(!pure&&pkH>.17)warn.push(`Батарея толщиной ${(pkH*100).toFixed(0)} см не ляжет ровно под пол (норма до 17 см): будет бугор под сиденьями. Уменьшите запас хода или возьмите плотнее элементы.`);
 const nomI=Pper*1000/(Vp*.96);
 const invI=Pper*1000/(1.732*.612*Vp*.95*.97);
 const cables=[25,35,50,70,95,120];const Icont=Ipk*.45;const cab=cables.find(s=>s*3.4>=Icont)||150;
 const nbase=6000,nmax=16000,gear=nmax*2*Math.PI*o.R/(60*(c.vmax/3.6));
 const Tpk=Pper*9549/nbase;
 const mFront=c.drive==='awd'?.5:c.drive==='fwd'?.55:.46;
 const mCorner=Math.max(200,(curb*(c.drive==='fwd'?.55:.5)-35)/2);
 const kF=mCorner*Math.pow(2*Math.PI*1.25,2)/1000,kR=mCorner*Math.pow(2*Math.PI*1.4,2)/1000;
 const brakeF=Math.round(Math.min(400,Math.max(300,280+(curb-1200)*.045))),brakeR=Math.round(brakeF*.88);
 const regen=Math.min(o.Pm*.85,Math.max(60,chgP*.6));
 const tc=(c.wb*3.5+.3).toFixed(1);
 const cargo=Math.round(B.cargo+(c.L-B.L)*340-(c.spare==='under'||c.spare==='trunk'?38:0)-(c.roof==='conv'?110:0)+90);
 const frontShare=Math.round(mFront*100);
 const cons=n=>(Math.round(n*10)/10);
 const fuel=ice?{type:pw,pure,diesel,Pice:Math.round(o.Pice),l100:o.l100,tank:Math.round(o.tank),co2:o.l100*(diesel?26.5:23.2),kg:o.iceKg}:null;
 let solar=null;if(pw==='solar'||c.film==='solar'){const area=c.L*c.W*.55,kw=area*.2,kwhDay=kw*4*.75;solar={area,kw,kwhDay,kmDay:kwhDay/(o.mixed/1000)}}
 return {power:pw,fuel,solar,cfg:c,curb,B,cd:o.cd,A:o.A,crr:o.crr,R:o.R,rimR:o.rimR,
  perf:{c50:cons(o.c50/10),c90:cons(o.c90/10),c130:cons(o.c130/10),mixed:cons(o.mixed/10),usable:cons(o.usable),nominal:cons(o.nominal)},
  motor:{n:nMot,total:o.Pm,per:Pper,Tpk,gear,nbase,nmax,mass:o.motMass,Pvm:o.Pvm,Ppk0:o.Ppk0,tMin},
  pack:{S:o.S,P:o.Pp,Vp,Ah,Wnom:o.Wnom,cells:o.S*o.Pp,kg:o.packKg,volL,pkW,pkL,pkH,Ipk,Cdis,chgP,t1080,tAC,obc,cell,
   modules:Math.ceil(o.S*o.Pp/({c21700:444,c4680:120,lfp:24}[c.cell]||444))},
  inv:{I:invI,Vp,mass:o.invMass,cab},
  susp:{kF,kR,mCorner,brakeF,brakeR,regen,tc},
  mass:{fixed,fixedKg,pack:o.packKg,motor:o.motMass,inv:o.invMass,lv:34+18,total:curb,frontShare},
  cargo,warn,tire:`${c.tireW}/${c.aspect} R${c.rimIn}`};
}
const f0=n=>Math.round(n).toLocaleString('ru-RU'),f1=n=>(Math.round(n*10)/10).toLocaleString('ru-RU'),f2=n=>(Math.round(n*100)/100).toLocaleString('ru-RU');
export function bom(r){
 const c=r.cfg,P=r.pack,M=r.motor;
 const ROOF={steel:'стальная',pano:'панорамное стекло (ламинированное, ИК-фильтр)',conv:'мягкая складная'};
 const DT={conv:'классические',rear:'«самоубийцы» (задние на задних петлях)',scissor:'ножницы (вверх)',gull:'«крыло чайки»'};
 const LI={slim:'тонкие светодиодные полосы',round:'круглые светодиодные',bar:'сплошная световая полоса',matrix:'матричные светодиодные'};
 const RIM={five:'пятилучевые',multi:'многолучевые',aero:'аэро-диски',mesh:'сетчатые',turbine:'турбина',split:'расщеплённые спицы'};
 const seatT={sport:'спортивные',comfort:'комфорт',bench:'диван'};
 const rows=[];
 const add=(g,n,s,q,kg,note)=>rows.push({g,n,s,q:q||1,kg:kg==null?'':kg,note:note||''});
 add('Размеры','Габариты, мм',`${f0(c.L*1000)} × ${f0(c.W*1000)} × ${f0(c.H*1000)}, база ${f0(c.wb*1000)}`,1,'', `Cd ${f2(r.cd)}, фронт ${f2(r.A)} м²`);
 add('Размеры','Снаряжённая масса','с жидкостями, без водителя',1,r.curb,`передняя ось ${r.mass.frontShare}%`);
 add('Кузов','Несущий кузов (BIW), алюминий + HSS',`${BODIES[c.body].n}, ${c.doors} двери`,1,Math.round(r.mass.fixed[0][1]));
 add('Кузов','Двери',`${DT[c.doorType]}`,c.doors,Math.round(r.mass.fixed[1][1]));
 add('Кузов','Крыша',ROOF[c.roof],1,Math.round(r.mass.fixed[2][1]));
 add('Кузов','Остекление','ветровое, боковые, заднее, зеркала',1,Math.round(r.mass.fixed[3][1]));
 add('Свет','Фары',`${LI[c.lights]}, свет ${c.lightColor}`,2,'', 'задние фонари в стиле фар');
 add('Колёса','Шины',r.tire+' (нагрузка 91–100)',4,'', `Rк ${f2(r.R)} м, Crr ${f1(r.crr*1000)}‰`);
 add('Колёса','Диски',`${RIM[c.rimStyle]}, ${c.rimIn}″`,4,'');
 add('Колёса','Запасное колесо',{none:'нет, ремкомплект + компрессор',under:'докатка T125/80 R17 под полом',trunk:'докатка в багажнике',rear:'полноразмерное на задней двери'}[c.spare],c.spare==='none'?0:1,Math.round(r.mass.fixed[10][1]));
 add('Салон','Сиденья',`${seatT[c.seatType]}, ${c.seats} мест`,c.seats,Math.round(r.mass.fixed[4][1]));
 add('Салон','Панель приборов и экран','центральный 15″, приборная панель 10″',1,Math.round(r.mass.fixed[5][1]));
 add('Салон','Климат','тепловой насос 3,5 кВт, нагреватель 5 кВт PTC',1,Math.round(r.mass.fixed[6][1]));
 add('Силовая','Тяговая батарея',`${CELLS[c.cell].n}, ${P.S}S${P.P}P, ${f0(P.cells)} элем.`,1,Math.round(P.kg),`${f1(P.Wnom)} кВт·ч номинал, ${f0(P.Vp)} В, ${f0(P.Ah)} А·ч`);
 add('Силовая','Модули батареи',`≈${P.modules} модулей, жидкостное охлаждение плитой`,P.modules,'');
 add('Силовая','Размер батареи, мм',`${f0(P.pkL*1000)} × ${f0(P.pkW*1000)} × ${f0(P.pkH*1000)} (≈${f0(P.volL)} л)`,1,'', 'под полом между осями');
 add('Силовая','BMS','ведущий блок + ведомые на модуле, 400/800 В, изоляция',1,'');
 add('Силовая','Тяговые двигатели',`синхронные с постоянными магнитами (PMSM), по ${f0(M.per)} кВт, пик ${f0(M.Tpk)} Н·м`,M.n,Math.round(M.mass),`макс. ${f0(M.nmax)} об/мин, ${c.drive==='awd'?'полный привод':c.drive==='fwd'?'передний':'задний'} привод`);
 add('Силовая','Редуктор',`одноступенчатый, передаточное ${f2(M.gear)}`,M.n,'');
 add('Силовая','Инвертор',`${c.volt>600?'SiC MOSFET 1200 В':'IGBT 750 В / SiC'}, фазный ток ≈${f0(r.inv.I)} А`,M.n,Math.round(r.inv.mass));
 add('Силовая','Бортовое зарядное (OBC)','11 кВт, 3 фазы, V2L 3,6 кВт',1,'');
 add('Силовая','DC-DC преобразователь','HV→12 В, 3 кВт',1,'');
 add('Силовая','Разъём зарядки','CCS2, заряд DC до '+f0(P.chgP)+' кВт',1,'', 'лючок на переднем левом крыле');
 add('Силовая','Высоковольтные кабели',`оранжевые, сечение ${r.inv.cab} мм², экран`,1,12);
 add('Силовая','Блок распределения HV (PDU)','контакторы, предзаряд, предохранитель, сервис-разъединитель',1,'');
 add('Силовая','Бортовая сеть 12 В','Li-ion 12 В 40 А·ч, резервное питание тормозов',1,8);
 add('Шасси','Подвеска передняя',`МакФерсон, пружина ${f0(r.susp.kF*1000/1000)} Н/мм, стабилизатор`,2,'');
 add('Шасси','Подвеска задняя',c.drive==='fwd'?`торсионная балка, пружина ${f0(r.susp.kR)} Н/мм`:`многорычажная, пружина ${f0(r.susp.kR)} Н/мм`,2,'');
 add('Шасси','Тормоза',`перед ${r.susp.brakeF} мм вентилируемые, зад ${r.susp.brakeR} мм, суппорты ${c.caliper}`,4,'', `рекуперация до ${f0(r.susp.regen)} кВт`);
 add('Шасси','Рулевое управление','электрорейка EPS, передаточное 14:1',1,11,`разворот ≈${r.susp.tc} м`);
 add('Электроника','ЭБУ и сети','ЭБУ силовой, тормозов, кузова, ADAS; CAN-FD, Ethernet',1,'');
 add('Электроника','ADAS','камера, 12 УЗ-датчиков, радар 77 ГГц',1,'');
 const F=r.fuel;
 if(F){add('Силовая',F.diesel?'Дизельный двигатель':'Бензиновый двигатель',`${f0(F.Pice)} кВт, ${F.pure?'основной':'работает вместе с электромотором'}`,1,'',`расход ≈${f1(F.l100)} л/100 км, CO₂ ≈${f0(F.co2)} г/км`);
  add('Силовая','Коробка передач',F.pure?'автоматическая, 8 ступеней':'гибридная e-CVT',1,'');add('Силовая','Топливный бак',`${f0(F.tank)} л`,1,'');add('Силовая','Выхлопная система',F.diesel?'сажевый фильтр, SCR (AdBlue)':'катализатор, сажевый фильтр',1,25);
  const drop=F.pure?['Тяговая батарея','Модули батареи','Размер батареи, мм','BMS','Тяговые двигатели','Редуктор','Инвертор','Бортовое зарядное (OBC)','Разъём зарядки','Высоковольтные кабели','Блок распределения HV (PDU)']:F.type==='hev'?['Бортовое зарядное (OBC)','Разъём зарядки']:[];
  for(let k=rows.length-1;k>=0;k--)if(drop.includes(rows[k].n))rows.splice(k,1)}
 if(r.solar)add('Силовая','Солнечная плёнка на кузове',`${f1(r.solar.area)} м², до ${f1(r.solar.kw)} кВт`,1,'',`в ясный день ≈${f1(r.solar.kwhDay)} кВт·ч, это +${f0(r.solar.kmDay)} км`);
 return rows;
}
export function specText(r,rows){
 const c=r.cfg,P=r.pack,M=r.motor,p=r.perf;
 let t=`CURRUS · спецификация электромобиля\n${BODIES[c.body].n}, ${f0(c.L*1000)}×${f0(c.W*1000)}×${f0(c.H*1000)} мм\n\n`;
 t+=`Масса ${f0(r.curb)} кг · Cd ${f2(r.cd)} · запас хода ${f0(c.range)} км (оценка WLTP)\n`;
 t+=`Расход: 50 км/ч ${p.c50}, 90 км/ч ${p.c90}, 130 км/ч ${p.c130}, смешанный ${p.mixed} кВт·ч/100 км\n`;
 t+=`Батарея ${f1(P.Wnom)} кВт·ч (${f1(p.usable)} полезных), ${f0(P.Vp)} В, ${P.S}S${P.P}P, ${f0(P.cells)} элем., ${f0(P.kg)} кг\n`;
 t+=`Мотор ${f0(M.total)} кВт (${M.n}×${f0(M.per)}), пик ${f0(M.Tpk)} Н·м на мотор, 0–100 за ${c.accel} с, макс. ${c.vmax} км/ч\n`;
 t+=`Зарядка DC ${f0(P.chgP)} кВт, 10–80% за ≈${f0(P.t1080)} мин; AC 11 кВт 0–100% за ≈${f1(P.tAC)} ч\n\n`;
 rows.forEach(x=>{t+=`[${x.g}] ${x.n}: ${x.s}${x.q>1?` ×${x.q}`:''}${x.kg!==''?` · ${x.kg} кг`:''}${x.note?` · ${x.note}`:''}\n`});
 if(r.warn.length)t+='\nВнимание:\n'+r.warn.map(w=>'• '+w).join('\n')+'\n';
 t+='\nЭто концептуальная оценка для эскизного проекта, а не инженерный расчёт безопасности.';
 return t;
}
