// Живой космос: планеты вращаются шарами, диск чёрной дыры течёт, Солнце кипит, кольца и камни плывут, звёзды мерцают, туманности дышат
import * as THREE from "three";
const F="/nbn-zerkalo/img/kosmos/vr/sfera/",N=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
// c: центр u,v и радиус (доли высоты); l: свет; s: оборотов в секунду; k: наклон оси
const Z=(c,t,l,s,k=0,o={})=>({c,t,l:N(l),s,k,...o});
export const MIR={
solnce:{sol:[[.4975,.49375,.2969]]},"solnce-2":{sol:[[.5,.5156,.4]]},
merkurij:{pl:[Z([.3883,.4875,.182],"merkurij",[.8,.1,.55],1/150)],sol:[[.8562,.4484,.1555]]},
"merkurij-2":{pl:[Z([.4493,.5141,.1984],"merkurij",[.93,.05,.28],1/150,.05)],sol:[[.5752,.4985,.187,.62]]},
venera:{pl:[Z([.4988,.5,.3063],"venera",[-.72,.1,.66],-1/110,.05,{a:[1,.86,.55]})]},
"zemlya-2":{pl:[Z([.4972,.4859,.3266],"zemlya",[-.55,.25,.75],1/90,.3,{a:[.35,.65,1],cl:1,p0:.56})]},
zemlya:{pl:[Z([.507,.525,.2563],"zemlya",[-.6,.25,.72],1/80,.3,{a:[.35,.65,1],cl:1,p0:.62})]},
luna:{pl:[Z([.4675,.5484,.2328],"luna",[.5,.15,.85],1/240),Z([.6382,.5008,.1188],"zemlya",[-.35,.2,.9],1/60,.3,{a:[.35,.65,1],cl:1,p0:.6})]},
mars:{pl:[Z([.4992,.5172,.2109],"mars",[-.15,.25,.95],1/95,.35,{a:[1,.6,.4]})]},
yupiter:{pl:[Z([.5035,.4875,.1781],"yupiter",[-.15,.2,.96],1/45,.05,{a:[1,.88,.65]})]},
neptun:{pl:[Z([.551,.5185,.243],"neptun",[-.45,.2,.87],1/70,.4,{a:[.35,.55,1]})]},
uran:{obl:[.5022,.4992,.249]},
saturn:{kol:[.5016,.516,.85,.215,.112],kamni:1},"poyas-asteroidov":{dr:1,kamni:2},
"chernaya-dyra":{dyra:[.4973,.4781,.0789,0,-.72,.3]},"chernaya-dyra-kosmonavt":{dyra:[.4914,.4789,.1664,.27,-.42,.75],pl:[],fl:[[.71,.585,.115,.27],[.86,.47,.09,.25]]},
"solnechnaya-sistema":{sis:"solnechnaya-sistema",sol:[[.5,.5655,.05]]},"solnechnaya-sistema-2":{sis:"solnechnaya-sistema-2",sol:[[.4996,.492,.067]]},
tumannost:{tum:1}};
const ORB={"solnechnaya-sistema":[{"o":[0.5,0.04792,0.56944,0.03264,0.03125],"r":0.00867,"t0":0.538,"per":26},{"o":[0.5,0.06528,0.57292,0.04306,0.04306],"r":0.01444,"t0":0.539,"per":38},{"o":[0.5,0.08368,0.57639,0.05694,0.05833],"r":0.0195,"t0":0.423,"per":52},{"o":[0.50035,0.13924,0.59375,0.08681,0.11528],"r":0.01661,"t0":0.4,"per":78},{"o":[0.50035,0.10972,0.58194,0.07014,0.08472],"r":0.03972,"t0":2.944,"per":64},{"o":[0.49965,0.17882,0.61319,0.11319,0.17014],"r":0.11989,"t0":2.545,"per":104},{"o":[0.5,0.21181,0.65278,0.15764,0.21597],"r":0.05778,"t0":-0.074,"per":136},{"o":[0.5,0.25312,0.71181,0.22153,0.24375],"r":0.04694,"t0":2.927,"per":170}],"solnechnaya-sistema-2":[{"o":[0.49911,0.06964,0.49375,0.09196,0.09286],"r":0.00929,"t0":-2.087,"per":22},{"o":[0.49911,0.0875,0.49554,0.11071,0.11607],"r":0.00929,"t0":-1.098,"per":32},{"o":[0.5,0.11696,0.50179,0.14643,0.14821],"r":0.02229,"t0":-0.441,"per":44},{"o":[0.50045,0.13884,0.50893,0.17143,0.17232],"r":0.01579,"t0":0.159,"per":58},{"o":[0.50089,0.16473,0.51607,0.19911,0.20536],"r":0.04457,"t0":0.927,"per":76},{"o":[0.50268,0.1933,0.52232,0.23571,0.24196],"r":0.06686,"t0":2.489,"per":96},{"o":[0.50268,0.2125,0.52679,0.25,0.27321],"r":0.01579,"t0":-2.653,"per":120},{"o":[0.50446,0.23438,0.53571,0.26875,0.29018],"r":0.01207,"t0":-2.361,"per":150}]};
const GL=`
varying vec2 vUv;uniform sampler2D map;uniform float T;
#define PI 3.14159265
vec2 gx,gy;
vec3 S(vec2 p){return textureGrad(map,vec2(p.x,1.-p.y),gx,gy).rgb;}
vec3 SB(vec2 p,float k){return textureGrad(map,vec2(p.x,1.-p.y),gx*k,gy*k).rgb;}
float h1(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
vec2 rt(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
vec3 dr(vec2 p){float o=(p.x-.5)*2.*PI,a=(.5-p.y)*PI;return vec3(sin(o)*cos(a),sin(a),-cos(o)*cos(a));}
// точка в единицах радиуса предмета (x вправо, y вверх) — предмет получается настоящим шаром, без растяжения панорамы
vec2 lo(vec2 p,vec3 c){vec3 d=dr(p),n=dr(c.xy);float o=(c.x-.5)*2.*PI;vec3 r=vec3(cos(o),0.,sin(o)),u=cross(r,n);float g=acos(clamp(dot(d,n),-1.,1.));vec2 b=vec2(dot(d,r),dot(d,u));return b/max(length(b),1e-5)*g/(c.z*PI);}
vec2 im(vec2 q,vec3 c){return c.xy+vec2(q.x*.5,-q.y)*c.z;}
vec2 kr(vec2 p,vec3 c){vec2 q=lo(p,c);return mix(im(q,c),p,smoothstep(1.25,2.6,length(q)));}
`;
const V3=a=>`vec3(${a.slice(0,3).map(x=>(+x).toFixed(5)).join(",")})`,f=x=>(+x).toFixed(5);
function shader(m){
 let u="",b="";const sol=m.sol||[],pl=m.pl||[];
 b+=`gx=dFdx(vUv);gy=dFdy(vUv);if(abs(gx.x)>.5)gx.x=0.;if(abs(gy.x)>.5)gy.x=0.;gx.y=-gx.y;gy.y=-gy.y;vec2 p=vec2(vUv.x,1.-vUv.y);`;
 const main=pl[0]?pl[0].c:m.dyra||m.obl||(sol[0]&&!m.sis?sol[0]:null);if(main)b+=`p=kr(p,${V3(main)});`;
 for(const q of m.fl||[]){const i=m.fl.indexOf(q);b+=`{vec2 e=(p-vec2(${f(q[0])},${f(q[1])}))/vec2(${f(q[2])},${f(q[3])});float w=smoothstep(1.15,.72,length(e));p-=w*vec2(sin(T*${i?".31":".42"}+${i}.)*.0045,sin(T*${i?".23":".55"}+${i}.7)*.011);p-=w*vec2(-e.y*.5,e.x*.5)*${f(q[2])}*sin(T*.29+${i}.3)*.09;}`}
 // фон: туманности дышат и текут, звёзды мерцают
 const A=m.tum?".016":".007";
 b+=`vec3 D=dr(p);vec2 wv=vec2(fb(D*3.+vec3(0.,T*.05,0.))-.5,fb(D*3.+vec3(9.,0.,T*.05))-.5);vec2 fl=vec2(fb(D*2.2+31.)-.5,fb(D*2.2+57.)-.5);float a0=fract(T*.045+ns(D*2.)),a1=fract(a0+.5);
 vec2 cw=vec2(1./max(cos((.5-p.y)*PI),.25),1.);vec3 so=mix(SB(p+(wv*1.2+fl*(a0-.5)*2.4)*${A}*cw,7.),SB(p+(wv*1.2+fl*(a1-.5)*2.4)*${A}*cw,7.),abs(2.*a0-1.));
 vec3 de=S(p)-SB(p,7.);${m.tum?`vec3 e0=S(p+(wv*1.2+fl*(a0-.5)*2.4)*${A}*cw)-SB(p+(wv*1.2+fl*(a0-.5)*2.4)*${A}*cw,7.),e1=S(p+(wv*1.2+fl*(a1-.5)*2.4)*${A}*cw)-SB(p+(wv*1.2+fl*(a1-.5)*2.4)*${A}*cw,7.);de=mix(de,mix(e0,e1,abs(2.*a0-1.)),smoothstep(.02,.12,max(so.r,so.b)));`:""}
 vec3 s0=S(p)-de,df=so-s0;df*=mix(.3,1.,step(0.,df.r+df.g+df.b));float st=smoothstep(.02,.16,max(de.r,max(de.g,de.b)));st*=1.-smoothstep(.06,.22,max(s0.r,max(s0.g,s0.b)));${m.sis?`float oz=smoothstep(1.12,1.,length((p-vec2(.5,${m.sis.endsWith('2')?'.53':'.67'}))*vec2(${m.sis.endsWith('2')?'3.2,2.9':'3.8,3.7'})));st*=1.-oz;df*=1.-oz;`:''}vec2 ce=floor(p*vec2(320.,160.));float hh=h1(vec3(ce,3.));float tw=.25+1.7*pow(.5+.5*sin(T*(1.5+4.*hh)+hh*40.),2.);
 vec3 col=max(s0+df,0.)*(.82+.5*fb(D*4.+vec3(T*.12,0.,0.)))+max(de,-s0*.35)*mix(1.,tw,st);`;
 b+=`{float k=floor(T/6.),t=fract(T/6.)*6.;vec2 q=p*vec2(2.,1.),s=vec2(h1(vec3(k,1.,2.))*2.,.12+.5*h1(vec3(k,5.,2.))),v=normalize(vec2(h1(vec3(k,2.,7.))-.5,.15+.3*h1(vec3(k,3.,9.))));vec2 e=q-s-v*t*.55;float al=dot(e,-v),pr=abs(dot(e,vec2(-v.y,v.x)));col+=vec3(.8,.9,1.)*smoothstep(.0013,.0,pr)*smoothstep(.16,0.,al)*step(0.,al)*smoothstep(1.1,.7,t)*1.2;}`;
 if(m.obl){u+="";b+=`{vec3 c=${V3(m.obl)};vec2 q=lo(p,c);float r=length(q);if(r<1.){vec3 n=vec3(q,sqrt(1.-r*r));vec2 o=vec2(atan(n.x,n.z)*.7,asin(n.y));float w=fb(vec3(o.x*2.+n.y*.6-T*.09,o.y*5.,T*.02))-.5;float x=smoothstep(.09,.14,abs(q.x))*smoothstep(.97,.8,r);vec2 g=vec2(fract(T*.06),fract(T*.06+.5));vec3 a=S(im(q-vec2((g.x-.5)*.3,w*.05)*x,c)),d=S(im(q-vec2((g.y-.5)*.3,w*.05)*x,c));col=mix(mix(a,d,abs(2.*g.x-1.))*(1.+w*.55*x),S(p),1.-x*.999);}else{float y=smoothstep(.12,.05,abs(q.x))*smoothstep(2.1,1.9,r);col*=1.+y*(ns(vec3(q.y*14.-T*1.5,1.,2.))-.4)*.9;}}`}
 if(m.kol){const k=m.kol;b+=`{vec2 e=(p-vec2(${f(k[0])},${f(k[1])}));e/=vec2(${f(k[2]/2)},e.y>0.?${f(k[3])}:${f(k[4])});float L=length(e),an=atan(e.y,e.x),w=smoothstep(.36,.44,L)*smoothstep(1.06,1.,L);vec2 pp=(p-vec2(.5016,.448))/vec2(.0845,.122);w*=max(smoothstep(.545,.552,p.y),smoothstep(1.35,1.6,length(pp)));
  float o=.35/(L*L);float n=fb(vec3(cos(an+T*o)*7.,sin(an+T*o)*7.,L*30.)),g0=fract(T*.07),g1=fract(g0+.5);vec3 q[2];for(int i=0;i<2;i++){float g=(i==0?g0:g1)-.5;vec2 z=rt(e,-g*.16/L);q[i]=S(vec2(${f(k[0])},${f(k[1])})+z*vec2(${f(k[2]/2)},z.y>0.?${f(k[3])}:${f(k[4])}));}
  col=mix(col,mix(q[0],q[1],abs(2.*g0-1.))*(.62+.8*n),w);}`}
 if(m.dr)b+=`{float w=smoothstep(.43,.47,p.y)*(1.-smoothstep(.075,.05,length((p-vec2(.695,.457))*vec2(2.,1.)))),z=smoothstep(.44,.95,p.y);float g0=fract(T*.05),g1=fract(g0+.5),A=.012+.05*z;vec2 b=vec2(0.,sin(p.x*40.+T*.4)*.001);col=mix(col,mix(S(p-vec2((g0-.5)*A,0.)+b),S(p-vec2((g1-.5)*A,0.)+b),smoothstep(.15,.85,abs(2.*g0-1.)))*(.8+.45*ns(vec3(p.x*30.-T*(.4+z),p.y*30.,1.))),w);}`;
 if(m.sis){u+=`uniform sampler2D at;uniform vec4 P[8];`}
 sol.forEach((c,i)=>{b+=`{vec3 c=${V3(c)};vec2 q=lo(p,c);float r=length(q);if(r<2.2){float an=atan(q.y,q.x);vec3 n=vec3(q,sqrt(max(0.,1.-r*r)));float ins=smoothstep(1.02,.95,r);
  vec2 w=vec2(fb(n*4.+vec3(0.,0.,T*.22))-.5,fb(n*4.+vec3(5.,T*.22,0.))-.5);vec2 g=vec2(fract(T*.09),fract(T*.09+.5));vec3 x[2];
  for(int i=0;i<2;i++){float k=(i==0?g.x:g.y)-.5;vec2 z=q+w*.16*ins;z+=vec2(-k*.3*n.z,0.)*ins;float fr=fb(vec3(cos(an)*5.,sin(an)*5.,T*.35));z*=1.-(1.-ins)*(k*.16+(fr-.5)*.16);x[i]=S(im(z,c));}
  vec3 s=mix(x[0],x[1],abs(2.*g.x-1.));float gr=fb(n*11.+vec3(T*.1,T*.35,0.)),ho=pow(fb(n*3.2+vec3(0.,T*.12,3.)),3.);
  s*=${f(c[3]||1)}*mix(.75+.55*fb(vec3(cos(an)*7.,sin(an)*7.,T*.8+r*2.)),.62+.75*gr+ho*2.2,ins);col=mix(col,s,smoothstep(2.,1.45,r)*${m.sis?"smoothstep(1.35,1.,r)":i||pl.length?"smoothstep(1.9,1.3,r)":"1."});}}`});
 if(m.dyra){const d=m.dyra;b+=`{vec3 c=${V3(d)};float tl=${f(d[3])};vec2 q=rt(lo(p,c),-tl);float r=length(q),m=smoothstep(${f(d[5]<.5?6:3.6)},${f(d[5]<.5?3:2)},r)*smoothstep(3.,1.9,length(q*vec2(${f(d[5])},1.)));${(m.fl||[]).map(q=>`m*=smoothstep(.95,1.2,length((p-vec2(${f(q[0])},${f(q[1])}))/vec2(${f(q[2])},${f(q[3])})));`).join('')}if(m>0.){float an=atan(q.y,q.x),wb=exp(-pow((q.y-(${f(d[4])}))/.3,2.));wb=max(wb,smoothstep(1.25,1.9,abs(q.x))*exp(-pow(q.y/.75,2.)));
  float jt=ns(vec3(q*2.,4.))*.6,g0=fract(T*.16+jt),g1=fract(g0+.5);vec3 x[2];for(int i=0;i<2;i++){float g=(i==0?g0:g1)-.5;vec2 z=mix(rt(q,-g*.95/pow(max(r,.8),1.3)),q-vec2(g*.95,0.),wb);x[i]=S(im(rt(z,tl),c));}
  vec3 s=mix(x[0],x[1],abs(2.*g0-1.));float w=1.5/pow(max(r,.7),1.5),a2=an-T*w*.55;float n1=fb(vec3(cos(a2)*3.2,sin(a2)*3.2,r*7.)),n2=fb(vec3(q.x*2.4-T*1.5,q.y*13.,1.));float n=mix(n1,n2,wb);
  float ed=mix(smoothstep(.86,.98,r),1.,wb);s*=mix(1.,.35+1.5*n*n*2.,ed);float hs=pow(max(0.,cos(an-T*.9)),30.)+.6*pow(max(0.,cos(an-T*.9-2.4)),50.);s+=s*hs*1.*(1.-wb)*smoothstep(.95,1.05,r)*smoothstep(1.9,1.2,r);s*=1.+.12*sin(T*1.7);col=mix(col,s,m);}}`}
 pl.forEach((o,i)=>{u+=`uniform sampler2D t${i};`;if(o.cl)u+=`uniform sampler2D cl;`;b+=`{vec3 c=${V3(o.c)};vec2 q=lo(p,c);float r=length(q);if(r<1.){vec3 n=vec3(q,sqrt(1.-r*r)),L=${V3(o.l)};vec3 g=n;g.xy=rt(g.xy,${f(o.k)});float lo_=atan(g.x,g.z)/(2.*PI),la=.5+asin(clamp(g.y,-1.,1.))/PI,ph=${f(o.p0||0)}-T*${f(o.s)};float lod=log2(max(length(gx),length(gy))*1024./(c.z*3.)+1e-4);
  vec3 s=textureLod(t${i},vec2(fract(lo_+ph),la),max(0.,lod)).rgb;${o.cl?`float k=textureLod(cl,vec2(fract(lo_+ph*1.18+.1),la),max(0.,lod-1.)).r;s=s*1.5+vec3(.0,.006,.02);s=mix(s,vec3(.92),smoothstep(.0,.5,k)*.9);`:""}
  float d=dot(n,L),li=pow(smoothstep(-.16,.98,d),1.7);${o.cl?`s=s*(li*1.25+.012);vec3 H=normalize(L+vec3(0.,0.,1.));s+=vec3(1.,.9,.7)*pow(max(dot(n,H),0.),110.)*.13*(1.-smoothstep(.02,.3,k));`:`s=s*(li*1.15+.01);`}${o.a?`s+=${V3(o.a)}*pow(r,16.)*(${o.cl?".6":".2"})*clamp(d+.15,0.,1.);`:""}col=mix(col,s,smoothstep(1.,.985,r));}}`});
 if(m.sis)b+=`for(int i=0;i<8;i++){vec2 e=(p-P[i].xy)*vec2(2.,1.)/P[i].z;if(max(abs(e.x),abs(e.y))<1.){vec2 a=(vec2(float(i%4),float(i/4))+e*.5+.5)/vec2(4.,2.);vec4 s=textureLod(at,vec2(a.x,1.-a.y),0.);col=mix(col,s.rgb,s.a);}}`;
 return {vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:GL+u+"void main(){"+b+"gl_FragColor=vec4(max(col,0.),1.);\n#include <colorspace_fragment>\n}"};
}
export function zhivoj(scene,o){
 const TL=new THREE.TextureLoader(),MC={},TC={},T={value:0};
 const tex=(u,rep)=>TC[u]||(TC[u]=new Promise((ok,no)=>TL.load(u,t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=rep?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;t.generateMipmaps=rep;t.minFilter=rep?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.anisotropy=rep?8:1;ok(t)},undefined,no)));
 let sis=null;
 async function get(k){if(MC[k])return MC[k];const m=MIR[k]||{},U={T,map:{value:await tex(m.sis?F+m.sis+"-fon.webp":`/nbn-zerkalo/img/kosmos/vr/${k}.webp`,true)}};
  if(m.sis){U.at={value:await tex(F+m.sis+"-planety.webp",false)};U.P={value:ORB[m.sis].map(()=>new THREE.Vector4())}}
  for(let i=0;i<(m.pl||[]).length;i++){U["t"+i]={value:await tex(F+m.pl[i].t+".webp",true)};if(m.pl[i].cl)U.cl={value:await tex(F+"oblaka.webp",true)}}
  return MC[k]=new THREE.ShaderMaterial({uniforms:U,...shader(m)})}
 // пыль за бортом: корабль всё время летит
 const DN=o.slow?260:520,dg=new THREE.BufferGeometry(),dp=new Float32Array(DN*3);for(let i=0;i<DN;i++){const a=Math.random()*6.283,r=3+Math.random()*34;dp.set([Math.cos(a)*r,Math.sin(a)*r,-50+Math.random()*100],i*3)}dg.setAttribute("position",new THREE.BufferAttribute(dp,3));
 const dc=document.createElement("canvas");dc.width=dc.height=32;{const g=dc.getContext("2d"),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,"#fff");q.addColorStop(.35,"rgba(200,225,255,.55)");q.addColorStop(1,"rgba(200,225,255,0)");g.fillStyle=q;g.fillRect(0,0,32,32)}
 const dust=new THREE.Points(dg,new THREE.PointsMaterial({map:new THREE.CanvasTexture(dc),size:.13,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));dust.frustumCulled=false;dust.renderOrder=1;scene.add(dust);
 // летящие камни
 const KN=70,kg=new THREE.IcosahedronGeometry(1,3);{const a=kg.attributes.position,v=new THREE.Vector3();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);const n=1+.22*Math.sin(v.x*3.1+1)*Math.cos(v.y*2.7)+.13*Math.sin(v.z*6.3+v.x*4)+.06*Math.sin(v.y*13+v.z*11);v.multiplyScalar(n*.8);a.setXYZ(i,v.x,v.y*.78,v.z)}kg.computeVertexNormals()}
 const km=new THREE.InstancedMesh(kg,new THREE.MeshLambertMaterial({color:0xb9ada0}),KN);km.frustumCulled=false;km.visible=false;scene.add(km);const su=new THREE.DirectionalLight(0xfff2dd,3.4);su.position.set(-6,8,4);scene.add(su,new THREE.AmbientLight(0x3a4668,1.1));
 const KS=[];for(let i=0;i<KN;i++)KS.push([(Math.random()-.5)*96,-5-Math.random()*20,-46+Math.random()*92,.15+Math.pow(Math.random(),3)*1.1,(.5+Math.random())*.9,new THREE.Vector3().randomDirection(),Math.random()*6]);
 const X=new THREE.Object3D();let last=0,t0=0,dy=0,rv=0;
 return {get,rul(d,yaw,r){dy+=d;rv=r;km.rotation.y=yaw},set(k){t0=performance.now()/1000;const m=MIR[k]||{};sis=m.sis||null;km.visible=!!m.kamni;km.userData.n=m.kamni||0},vid(v){dust.visible=v;if(!v)km.visible=false},
  tick(now){const t=now/1000,dt=Math.min(.05,t-last);last=t;T.value=(t-t0)%7200;
   if(sis&&MC[sis]){const P=MC[sis].uniforms.P.value;ORB[sis].forEach((q,i)=>{const a=q.t0+(t-t0)*6.2832/q.per,s=Math.sin(a),c=Math.cos(a),e=q.o[1]>.25?.86:1;const y=q.o[2]+s*(s>0?q.o[4]:q.o[3]);P[i].set(q.o[0]+q.o[1]*Math.sign(c)*Math.pow(Math.abs(c),e),y,q.r*(1+.28*(s-Math.sin(q.t0))),0)})}
   if(dust.visible){const c=Math.cos(dy),s=Math.sin(dy),v=dt*(1.6-5.2*rv);dy=0;for(let i=0;i<DN;i++){let x=dp[i*3],z=dp[i*3+2];if(s){const q=x*c+z*s;z=z*c-x*s;x=q;dp[i*3]=x}z+=v;if(z>50)z-=100;else if(z<-50)z+=100;dp[i*3+2]=z}dg.attributes.position.needsUpdate=true}
   if(km.visible){const n=km.userData.n===2?KN:34;km.count=n;for(let i=0;i<n;i++){const q=KS[i];q[0]+=dt*q[4]*1.5;if(q[0]>48)q[0]-=96;X.position.set(q[0],q[1]+Math.sin(t*.2+i)*.3,q[2]);X.quaternion.setFromAxisAngle(q[5],q[6]+t*q[4]*.35);X.scale.setScalar(q[3]);X.updateMatrix();km.setMatrixAt(i,X.matrix)}km.instanceMatrix.needsUpdate=true}}}}
