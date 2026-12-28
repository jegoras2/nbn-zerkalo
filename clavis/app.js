(function(){
var $=function(i){return document.getElementById(i)};
var NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],RU=['до','до♯','ре','ре♯','ми','фа','фа♯','соль','соль♯','ля','ля♯','си'];
var BLACK={1:1,3:1,6:1,8:1,10:1};
var KCOL=['#e4572e','#f3a712','#f6d43a','#6bbf59','#38a3a5','#3d6fd6','#8e5bd6'];
var LAYOUTS={kids:{name:'Детская (2 октавы, крупные)',lo:60,hi:83},k37:{name:'37 клавиш',lo:53,hi:89},k61:{name:'61 клавиша',lo:36,hi:96},k88:{name:'88 клавиш',lo:21,hi:108}};
var layout='kids',shift=0,showNames=true,sustain=false,vol=.8;
var SONGS=[
{id:'ode',name:'Ода к радости',n:[64,64,65,67,67,65,64,62,60,60,62,64,64,62,62,64,64,65,67,67,65,64,62,60,60,62,64,62,60,60]},
{id:'star',name:'Мерцай, звёздочка',n:[60,60,67,67,69,69,67,65,65,64,64,62,62,60,67,67,65,65,64,64,62,67,67,65,65,64,64,62]},
{id:'bd',name:'С днём рождения',n:[67,67,69,67,72,71,67,67,69,67,74,72,67,67,79,76,72,71,69,77,77,76,72,74,72]},
{id:'elise',name:'Для Элизы (начало)',n:[76,75,76,75,76,71,74,72,69]},
{id:'jingle',name:'Jingle Bells (припев)',n:[64,64,64,64,64,64,64,67,60,62,64,65,65,65,65,65,64,64,64,64,62,62,64,62,67]}
];
var ac=null,master=null,voices=[];
function ctx(){if(!ac){var C=window.AudioContext||window.webkitAudioContext;ac=new C();var comp=ac.createDynamicsCompressor();master=ac.createGain();master.gain.value=vol;master.connect(comp);comp.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac}
function freq(m){return 440*Math.pow(2,(m-69)/12)}
function synthNote(m,vel){var a=ctx(),t=a.currentTime,f=freq(m),g=a.createGain(),lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.min(12000,f*7+1500);lp.Q.value=.3;
var peak=.28*(vel||.8)*Math.pow(1.0,0);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+.006);
var T=Math.max(.9,5.5-m*.045);g.gain.exponentialRampToValueAtTime(peak*.35,t+.35);g.gain.exponentialRampToValueAtTime(.0008,t+T);
var parts=[[1,1],[2,.55],[3,.32],[4,.2],[5,.12],[6,.08],[7,.05]],oscs=[];
parts.forEach(function(p,i){if(f*p[0]>14000)return;var o=a.createOscillator(),pg=a.createGain();o.type='sine';o.frequency.value=f*p[0]*(1+0.0004*i*i);pg.gain.setValueAtTime(p[1]*.5,t);pg.gain.exponentialRampToValueAtTime(Math.max(.0005,p[1]*.5*Math.exp(-i*.22)*.2),t+T*.5);o.connect(pg);pg.connect(g);o.start(t);oscs.push(o)});
var o2=a.createOscillator(),g2=a.createGain();o2.type='sine';o2.frequency.value=f*1.003;g2.gain.value=.25;o2.connect(g2);g2.connect(g);o2.start(t);oscs.push(o2);
var nb=a.createBufferSource(),bl=Math.floor(a.sampleRate*.03),buf=a.createBuffer(1,bl,a.sampleRate),d=buf.getChannelData(0);for(var i=0;i<bl;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/bl,3);nb.buffer=buf;var ng=a.createGain();ng.gain.value=.06*(vel||.8);nb.connect(ng);ng.connect(g);nb.start(t);
g.connect(lp);lp.connect(master);
return track({m:m,g:g,oscs:oscs,down:true,t:t,T:T})}
function stopVoice(v,r){if(!ac||v.dead)return;v.dead=true;var t=ac.currentTime;try{v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(Math.max(.0002,v.g.gain.value),t);v.g.gain.exponentialRampToValueAtTime(.0002,t+r);v.oscs.forEach(function(o){o.stop(t+r+.02)})}catch(e){}}
/* инструменты */
var INST={grand:'Рояль (настоящий звук)',upright:'Пианино (мягкое)',epiano:'Электропиано',organ:'Орган',harpsi:'Клавесин',box:'Музыкальная шкатулка',synth:'Электронное'};
var inst='grand';try{var sv=localStorage.getItem('clavisInst');if(sv&&INST[sv])inst=sv}catch(e){}
var SN=['A','C','Ds','Fs'],SM={A:9,C:0,Ds:3,Fs:6},bufs={},loading={};
function sampleFor(m){var best=null,bd=99;for(var o=0;o<=8;o++)SN.forEach(function(n){var sm=12*(o+1)+SM[n];if(sm<21||sm>108)return;var d=Math.abs(sm-m);if(d<bd){bd=d;best={k:n+o,m:sm}}});return best}
function loadSample(k){if(bufs[k]||loading[k])return;loading[k]=1;fetch('/nbn-zerkalo/clavis/snd/'+k+'.mp3').then(function(r){return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,no){ctx().decodeAudioData(b,ok,no)})}).then(function(b){bufs[k]=b}).catch(function(){delete loading[k]})}
function preload(){if(inst!=='grand'&&inst!=='upright')return;var L=LAYOUTS[layout];for(var m=L.lo-2;m<=L.hi+2;m++){var s=sampleFor(m);if(s)loadSample(s.k)}}
function track(v){voices.push(v);if(voices.length>40){var old=voices.shift();stopVoice(old,.05)}return v}
function sampleNote(m,vel,soft){var a=ctx(),sp=sampleFor(m);if(!sp||!bufs[sp.k]){if(sp)loadSample(sp.k);return null}
var t=a.currentTime,src=a.createBufferSource(),g=a.createGain();src.buffer=bufs[sp.k];src.playbackRate.value=Math.pow(2,(m-sp.m)/12);
g.gain.setValueAtTime((soft?.75:.95)*(.35+.65*(vel||.8)),t);src.connect(g);
if(soft){var lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1700+freq(m)*1.5;lp.Q.value=.4;g.connect(lp);lp.connect(master)}else g.connect(master);
src.start(t);return track({m:m,g:g,oscs:[src],down:true,t:t})}
function addNote(m,vel,parts,o){var a=ctx(),t=a.currentTime,f=freq(m),g=a.createGain(),oscs=[],pk=(o.peak||.25)*(.4+.6*(vel||.8));
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+(o.att||.005));
if(o.hold)g.gain.setValueAtTime(pk,t+(o.att||.005)+.01);else g.gain.exponentialRampToValueAtTime(.0008,t+o.dec);
parts.forEach(function(p){if(f*p[0]>15000)return;var x=a.createOscillator(),pg=a.createGain();x.type=o.wave||'sine';x.frequency.value=f*p[0];pg.gain.value=p[1];x.connect(pg);pg.connect(g);x.start(t);oscs.push(x)});
if(o.lp){var lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(o.lp,t);if(o.lpEnd)lp.frequency.exponentialRampToValueAtTime(o.lpEnd,t+o.dec*.6);g.connect(lp);lp.connect(master)}else g.connect(master);
return track({m:m,g:g,oscs:oscs,down:true,t:t})}
function epianoNote(m,vel){var a=ctx(),t=a.currentTime,f=freq(m),g=a.createGain(),car=a.createOscillator(),mod=a.createOscillator(),mg=a.createGain(),pk=.3*(.4+.6*(vel||.8)),T=Math.max(1.2,5-m*.04);
car.frequency.value=f;mod.frequency.value=f*14;mg.gain.setValueAtTime(f*1.2*(vel||.8),t);mg.gain.exponentialRampToValueAtTime(f*.02,t+.25);mod.connect(mg);mg.connect(car.frequency);
var m2=a.createOscillator(),g2=a.createGain();m2.frequency.value=f;g2.gain.setValueAtTime(f*.9,t);g2.gain.exponentialRampToValueAtTime(f*.15,t+T*.5);m2.connect(g2);g2.connect(car.frequency);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+T);car.connect(g);g.connect(master);car.start(t);mod.start(t);m2.start(t);
return track({m:m,g:g,oscs:[car,mod,m2],down:true,t:t})}
function startNote(m,vel){var v=null;
if(inst==='grand')v=sampleNote(m,vel,false);else if(inst==='upright')v=sampleNote(m,vel,true);
else if(inst==='epiano')v=epianoNote(m,vel);
else if(inst==='organ')v=addNote(m,vel,[[.5,.5],[1,1],[2,.7],[3,.35],[4,.3],[6,.12]],{hold:true,att:.02,peak:.11});
else if(inst==='harpsi')v=addNote(m,vel,[[1,1],[2,.35]],{wave:'sawtooth',dec:Math.max(.8,2.6-m*.02),peak:.13,lp:6500,lpEnd:1400});
else if(inst==='box')v=addNote(m+12,vel,[[1,1],[4.07,.28],[9.2,.08]],{dec:1.6,peak:.3,att:.002});
return v||synthNote(m,vel)}
var held={};
function noteOn(m,vel,quiet){if(held[m])return;var v=startNote(m,vel);held[m]=v;lit(m,true);if(rec&&!quiet)rec.push([performance.now()-recT0,m]);onPlay(m)}
function rel(m){return inst==='organ'?.08:(inst==='box'?1.2:.25+Math.max(0,(80-m))*.003)}
function noteOff(m){var v=held[m];if(!v)return;delete held[m];v.down=false;lit(m,false);if(!sustain)stopVoice(v,rel(m))}
function sustainOff(){voices.forEach(function(v){if(!v.down)stopVoice(v,.3)})}
/* клавиатура */
function build(box,o){box.innerHTML='';var L=LAYOUTS[layout],lo=L.lo,hi=L.hi,whites=[];for(var m=lo;m<=hi;m++)if(!BLACK[m%12])whites.push(m);
var wrap=document.createElement('div');wrap.className='kb'+(o.small?' small':'')+(layout==='kids'&&!o.small?' kids':'');var W=100/whites.length;wrap.dataset.w=W;
var DEG={0:0,2:1,4:2,5:3,7:4,9:5,11:6};
whites.forEach(function(m,i){var k=document.createElement('div');k.className='wk';k.dataset.m=m;k.style.left=(i*W)+'%';k.style.width=W+'%';if(layout==='kids'&&!o.small)k.style.setProperty('--kc',KCOL[DEG[m%12]]);
var lab=document.createElement('span');lab.className='lb';if(!o.small&&showNames)lab.textContent=RU[m%12]+(m%12===0?(Math.floor(m/12)-1):'');k.appendChild(lab);wrap.appendChild(k)});
for(m=lo;m<=hi;m++)if(BLACK[m%12]){var idx=whites.indexOf(m-1);if(idx<0)continue;var b=document.createElement('div');b.className='bk';b.dataset.m=m;b.style.left=((idx+1)*W-W*.3)+'%';b.style.width=(W*.6)+'%';wrap.appendChild(b)}
box.appendChild(wrap);if(!o.small){var mw=layout==='k88'?1500:(layout==='k61'?1100:0);wrap.style.minWidth=mw?mw+'px':'0';wire(wrap)}return wrap}
var ptr={};
function wire(wrap){function keyAt(e){var el=document.elementFromPoint(e.clientX,e.clientY);el=el&&el.closest&&el.closest('.wk,.bk');return el&&wrap.contains(el)?el:null}
wrap.addEventListener('pointerdown',function(e){var el=keyAt(e);if(!el)return;e.preventDefault();wrap.setPointerCapture&&wrap.setPointerCapture(e.pointerId);var m=+el.dataset.m;ptr[e.pointerId]=m;noteOn(m,.5+(e.clientY-el.getBoundingClientRect().top)/el.getBoundingClientRect().height*.5)});
wrap.addEventListener('pointermove',function(e){if(ptr[e.pointerId]==null)return;var el=keyAt(e);if(!el)return;var m=+el.dataset.m;if(m!==ptr[e.pointerId]){noteOff(ptr[e.pointerId]);ptr[e.pointerId]=m;noteOn(m,.7)}});
function up(e){if(ptr[e.pointerId]==null)return;noteOff(ptr[e.pointerId]);delete ptr[e.pointerId]}
wrap.addEventListener('pointerup',up);wrap.addEventListener('pointercancel',up);wrap.addEventListener('contextmenu',function(e){e.preventDefault()})}
function lit(m,on){document.querySelectorAll('#stu [data-m="'+m+'"]').forEach(function(k){k.classList.toggle('on',on)})}
function tlit(m,on){document.querySelectorAll('#tch [data-m="'+m+'"]').forEach(function(k){k.classList.toggle('on',on)})}
function hint(m,on){document.querySelectorAll('#stu [data-m="'+m+'"]').forEach(function(k){k.classList.toggle('hint',on)})}
function rebuild(){build($('stu'),{});build($('tch'),{small:true});if(learn&&!learn.wait&&learn.i<learn.s.n.length)hint(learn.s.n[learn.i],true);preload()}
/* компьютерная клавиатура */
var KM={z:0,s:1,x:2,d:3,c:4,v:5,g:6,b:7,h:8,n:9,j:10,m:11,',':12,'l':13,'.':14,';':15,'/':16,q:12,'2':13,w:14,'3':15,e:16,r:17,'5':18,t:19,'6':20,y:21,'7':22,u:23,i:24,'9':25,o:26,'0':27,p:28};
function base(){var L=LAYOUTS[layout];return (layout==='kids'?60:(layout==='k37'?60:(layout==='k61'?60:60)))+shift*12}
var kdown={};
document.addEventListener('keydown',function(e){if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;var tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='SELECT'||tg==='TEXTAREA')return;if(e.code==='Space'){e.preventDefault();setSustain(true);return}var k=e.key.toLowerCase();if(KM[k]==null)return;var m=base()+KM[k];kdown[e.code]=m;noteOn(m,.75)});
document.addEventListener('keyup',function(e){if(e.code==='Space'){setSustain(false);return}if(kdown[e.code]!=null){noteOff(kdown[e.code]);delete kdown[e.code]}});
function setSustain(v){sustain=v;$('sus').classList.toggle('act',v);if(!v)sustainOff()}
/* обучение и показ */
var learn=null,playing=null,rec=null,recT0=0,lastRec=null;
function say(t){$('msg').textContent=t}
function stopAll(){if(playing){playing.stop=true;playing=null}if(learn){if(learn.i<learn.s.n.length)hint(learn.s.n[learn.i],false);learn=null}document.querySelectorAll('#stu .hint').forEach(function(k){k.classList.remove('hint')});$('tch').querySelectorAll('.on').forEach(function(k){k.classList.remove('on')})}
function listen(s){stopAll();var p={stop:false};playing=p;var i=0;say('Слушай: «'+s.name+'»');(function nx(){if(p.stop)return;if(i>=s.n.length){playing=null;say('Теперь попробуй сам: нажми «Повтори за мной».');return}var m=s.n[i++];tlit(m,true);var v=startNote(m,.7);setTimeout(function(){tlit(m,false);stopVoice(v,.3);nx()},520)})()}
var PH=4;
function teach(){var L=learn;if(!L)return;L.wait=true;var from=L.i,to=Math.min(L.s.n.length,from+PH);L.end=to;
say('Слушай и смотри на клавиши учителя: кусочек '+(Math.floor(from/PH)+1)+' из '+Math.ceil(L.s.n.length/PH));
var j=from;(function nx(){if(learn!==L)return;if(j>=to){L.wait=false;hint(L.s.n[L.i],true);say('Теперь ты! Нажимай светящуюся клавишу: '+(to-from)+' '+(to-from===1?'нота':(to-from<5?'ноты':'нот'))+'.');return}
var m=L.s.n[j++];tlit(m,true);var v=startNote(m,.7);setTimeout(function(){tlit(m,false);stopVoice(v,.3);setTimeout(nx,70)},480)})()}
function onPlay(m){var L=learn;if(!L||L.wait)return;var want=L.s.n[L.i];
if(m===want){hint(want,false);L.i++;
if(L.i>=L.s.n.length){learn=null;say('Молодец! «'+L.s.name+'» сыграно до конца!');confetti();return}
if(L.i>=L.end){L.wait=true;say('Верно! Слушай дальше…');setTimeout(function(){if(learn===L)teach()},900)}
else{hint(L.s.n[L.i],true);say('Верно! Дальше.')}}
else{say('Почти! Нужна светящаяся зелёная клавиша.')}}
function repeat(s){stopAll();learn={s:s,i:0,end:0,wait:true};var box=$('tch');box&&box.scrollIntoView&&box.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(function(){if(learn&&learn.s===s&&learn.i===0)teach()},350)}
function confetti(){var box=$('stu').parentNode;for(var i=0;i<26;i++){var c=document.createElement('i');c.className='cf';c.style.left=(Math.random()*100)+'%';c.style.background=KCOL[i%7];c.style.animationDelay=(Math.random()*.4)+'s';box.appendChild(c);setTimeout(function(x){x.remove()},2200,c)}}
function recStart(){stopAll();rec=[];recT0=performance.now();$('rec').textContent='⏹ Стоп';$('rec').classList.add('act');say('Идёт запись. Играй!')}
function recStop(){var r=rec;rec=null;$('rec').textContent='⏺ Запись';$('rec').classList.remove('act');if(r&&r.length){lastRec=r;$('rplay').disabled=false;say('Записано нот: '+r.length+'. Нажми «Прослушать запись».')}else say('Запись пустая.')}
function recPlay(){if(!lastRec)return;stopAll();var p={stop:false};playing=p;say('Играю твою запись…');lastRec.forEach(function(n){setTimeout(function(){if(p.stop)return;var v=startNote(n[1],.7);tlit(n[1],true);setTimeout(function(){tlit(n[1],false);stopVoice(v,.4)},350)},n[0])});setTimeout(function(){if(playing===p){playing=null;say('Запись закончилась.')}},lastRec[lastRec.length-1][0]+700)}
/* интерфейс */
var ls=$('lay');Object.keys(LAYOUTS).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=LAYOUTS[k].name;ls.appendChild(o)});ls.onchange=function(){layout=ls.value;rebuild()};
var is=$('inst');Object.keys(INST).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=INST[k];is.appendChild(o)});is.value=inst;is.onchange=function(){inst=is.value;try{localStorage.setItem('clavisInst',inst)}catch(e){}preload();var v=startNote(60,.7);setTimeout(function(){stopVoice(v,.6)},500)};
var ss=$('song');SONGS.forEach(function(s){var o=document.createElement('option');o.value=s.id;o.textContent=s.name;ss.appendChild(o)});
function cur(){return SONGS.filter(function(s){return s.id===ss.value})[0]}
function fits(s){var L=LAYOUTS[layout];return s.n.every(function(m){return m>=L.lo&&m<=L.hi})}
$('listen').onclick=function(){var s=cur();if(!fits(s)){layout='kids';ls.value='kids';rebuild()}listen(s)};
$('repeat').onclick=function(){var s=cur();if(!fits(s)){layout='kids';ls.value='kids';rebuild()}repeat(s)};
$('stop').onclick=function(){stopAll();say('Свободная игра. Нажимай любые клавиши.')};
$('names').onclick=function(){showNames=!showNames;this.classList.toggle('act',showNames);rebuild()};
$('sus').onclick=function(){setSustain(!sustain)};
$('rec').onclick=function(){rec?recStop():recStart()};
$('rplay').onclick=recPlay;
(function(){var t=$('vol'),f=t.querySelector('i'),dr=false;function set(e){var r=t.getBoundingClientRect();vol=Math.max(.05,Math.min(1,1-(e.clientY-r.top)/r.height));f.style.height=(vol*100)+'%';if(master)master.gain.value=vol}f.style.height=(vol*100)+'%';t.addEventListener('pointerdown',function(e){dr=true;t.setPointerCapture(e.pointerId);set(e)});t.addEventListener('pointermove',function(e){if(dr)set(e)});t.addEventListener('pointerup',function(){dr=false})})();
$('oct').onchange=function(){shift=+this.value};
$('names').classList.add('act');
rebuild();say('Нажимай клавиши мышкой, пальцем или клавишами компьютера. Звук включится после первого нажатия.');
})();
