// Живая Аква: у модели нет скелета, поэтому руки, ноги, волосы, юбочка, веки и рот движутся прямо на видеокарте
import * as T from "three";
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const VS=`uniform float uTt,uW,uS,uKk;uniform vec3 uH;varying vec3 vOp;
mat2 aR(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
vec3 zhivo(vec3 p){vec3 o=p;float t=uTt,s=p.x<0.?-1.:1.;
float hr=smoothstep(-.05,-.14,p.z)*smoothstep(-.14,-.05,p.y),hd=max(smoothstep(.05,.13,p.y),hr);
vec2 A=vec2(.2*s,-.09),Dn=normalize(vec2(.27*s,-.27));vec2 q=p.xy-A;float al=dot(q,Dn),di=abs(q.x*Dn.y-q.y*Dn.x);
float aw=smoothstep(-.02,.2,al)*(1.-smoothstep(.074,.09,di))*(1.-hd)*step(-.397,p.y);
float th=mix(.18+.16*sin(t*1.4+s),.75+.85*sin(t*2.6),uS);if(s*uKk>0.)th=mix(th,2.0+.42*sin(t*7.5),uW);
p.xy=A+aR(s*th*aw)*(p.xy-A);p.z+=aw*(.05*sin(t*1.7+s)+uS*.12*cos(t*2.6));
float lw=smoothstep(-.54,-.7,o.y)*(1.-aw);float kk=mix(.16,.5,uS)*sin(t*mix(1.9,6.,uS)+(s>0.?3.1416:0.));vec2 hp=vec2(-.5,0.);p.yz=hp+aR(kk*lw)*(p.yz-hp);
float kn=smoothstep(-.7,-.95,o.y);p.z-=kn*(.06+.05*sin(t*1.9+s))*(1.+uS);
float sk=smoothstep(-.18,-.5,o.y)*smoothstep(-.62,-.55,o.y)*(1.-aw);float an=atan(o.z,o.x);p.xz*=1.+sk*(.07*sin(an*3.+t*2.2)+.05*sin(t*1.5));p.y+=sk*.035*sin(an*4.-t*2.6);
float br=smoothstep(-.4,-.15,o.y)*smoothstep(.06,-.06,o.y)*(1.-aw);p.xz*=1.+br*.022*sin(t*2.1);
float lo=smoothstep(.55,-.1,o.y)*max(smoothstep(.0,-.25,o.z),smoothstep(.27,.42,abs(o.x)))*hd;
p.x+=lo*(.075*sin(t*1.7+o.y*6.+o.z*5.)+.02*sin(t*4.1+o.y*15.));p.z+=lo*(.06*sin(t*1.35+o.x*6.)-.05*uS);p.y+=lo*(.045*sin(t*1.5+abs(o.x)*8.)+.05);
p.y+=smoothstep(.85,.9,o.y)*.018*sin(t*2.3+o.x*9.);
vec3 n=vec3(0.,.06,0.);vec3 h=p-n;h.xy=aR(uH.z*hd)*h.xy;h.yz=aR(uH.x*hd)*h.yz;h.xz=aR(-uH.y*hd)*h.xz;return h+n;}
`;
const FS=`uniform float uB,uM;varying vec3 vOp;\n`;
const F2=`if(vOp.y<-.963)discard;
if(vOp.z>.1){vec2 e=(vec2(abs(vOp.x)-.152,vOp.y-.372))/vec2(.082,.108);float d=dot(e,e),k=1.08-2.16*uB;if(d<1.&&uB>.02&&e.y>k){float ln=1.-smoothstep(.0,.16,e.y-k);diffuseColor.rgb=mix(vec3(.05,.33,.7),vec3(.01,.05,.2),ln*.85);}
vec2 m=(vec2(vOp.x+.004,vOp.y-.218))/vec2(.046,.006+.022*uM);if(uM>.04&&dot(m,m)<1.)diffuseColor.rgb=mix(vec3(.02,.06,.22),vec3(.75,.22,.32),smoothstep(-.1,-.7,m.y)*.8);}`;
export function akvaZh(gltf){const g=new T.Group(),U={uTt:{value:0},uW:{value:0},uS:{value:0},uKk:{value:-1},uH:{value:V()},uB:{value:0},uM:{value:0}},r=gltf.scene,b=new T.Box3().setFromObject(r),s=b.getSize(V()),c=b.getCenter(V()),k=1.9/s.y;r.scale.setScalar(k);r.position.copy(c).multiplyScalar(-k);
 r.traverse(m=>{if(!m.isMesh)return;m.frustumCulled=false;const t=m.material;t.emissive=new T.Color(0x2a8fd0);t.emissiveIntensity=.22;t.onBeforeCompile=q=>{Object.assign(q.uniforms,U);q.vertexShader=VS+q.vertexShader.replace("#include <beginnormal_vertex>","#include <beginnormal_vertex>\n{vec3 o0=position,e1=normalize(abs(objectNormal.y)<.9?cross(objectNormal,vec3(0.,1.,0.)):vec3(1.,0.,0.)),e2=cross(objectNormal,e1);vec3 z0=zhivo(o0),n1=cross(zhivo(o0+e1*.012)-z0,zhivo(o0+e2*.012)-z0);if(dot(n1,n1)>1e-12)objectNormal=-normalize(n1)*sign(-dot(cross(e1,e2),objectNormal));}").replace("#include <begin_vertex>","vec3 transformed=zhivo(position);vOp=position;");q.fragmentShader=FS+q.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\n"+F2)};t.needsUpdate=true});g.add(r);
 const Z={t:0,mah:0,sl:4,bl:2,rech:0,s:0,pet:0,tp:18,hy:0};
 return {g,U,Z,mahni(){Z.mah=2.8},govori(n){Z.rech=cl(n,1,9)},
 // цель, курс корабля, где зритель, дно; возвращает true, когда пора пускать пузырьки
 tick(dt,Q,cel,cam){let pu=0;Z.t+=dt;const P=g.position,old=P.clone();if(!Z.est){Z.est=1;P.copy(cel);old.copy(cel);Z.mah=3.5}
  if(Z.pet>0){Z.pet-=dt;const a=(1-Z.pet/3.4)*Math.PI*2;cel=cel.clone().add(V(Math.sin(a)*1.5,(1-Math.cos(a))*.9,Math.sin(a*2)*.7))}else if((Z.tp-=dt)<0){Z.tp=20+Math.random()*22;if(Z.rech<=0){Z.pet=3.4;pu=6}}
  P.lerp(cel,Math.min(1,dt*(Z.pet>0?3.4:1.9)));const v=P.clone().sub(old).divideScalar(Math.max(dt,.001)),sp=v.length();const pl=cl((sp-1.1)/1.8);Z.s+=(pl-Z.s)*Math.min(1,dt*2.2);
  const kv=Math.atan2(cam.x-P.x,cam.z-P.z),kk=sp>.4?Math.atan2(v.x,v.z):kv;let dy=Math.atan2(Math.sin(kk-kv),Math.cos(kk-kv))*Z.s;const y=kv+dy+Math.sin(Z.t*.5)*.22*(1-Z.s);
  const wy=Math.atan2(Math.sin(y-(Z.y??y)),Math.cos(y-(Z.y??y)));Z.y=(Z.y??y)+wy*Math.min(1,dt*3.2);g.rotation.set(Z.s*(1.02-cl(v.y/Math.max(sp,.01),-1,1)*.7)+Math.sin(Z.t*.7)*.06,Z.y,-wy*.45*Z.s+Math.sin(Z.t*.9)*.07,"YXZ");
  if((Z.sl-=dt)<0){Z.sl=8+Math.random()*7;if(Z.s<.4){Z.mah=2.6;pu=2}}Z.mah-=dt;U.uW.value+=((Z.mah>0&&Z.s<.5?1:0)-U.uW.value)*Math.min(1,dt*5);U.uS.value=Z.s;U.uTt.value=Z.t;
  if((Z.bl-=dt)<-.17)Z.bl=Math.random()<.18?.12:2+Math.random()*2.2;U.uB.value=Z.bl<0?Math.sin(cl(-Z.bl/.17)*Math.PI):0;
  if(Z.rech>0){Z.rech-=dt;U.uM.value=cl(.35+.5*Math.sin(Z.t*13)+.35*Math.sin(Z.t*21.7));if(Math.random()<dt*2)pu=Math.max(pu,1)}else U.uM.value*=Math.max(0,1-dt*12);
  // головой смотрит на тебя, даже когда плывёт
  const vz=Math.atan2(Math.sin(kv-Z.y),Math.cos(kv-Z.y)),nz=Math.sin(Z.t*.37)>.55||Z.rech>0;Z.hy+=((Z.s>.4?(nz?cl(vz,-.95,.95):0):cl(vz,-.4,.4)+Math.sin(Z.t*.6)*.12)-Z.hy)*Math.min(1,dt*3);U.uH.value.set(-Z.s*.5+Math.sin(Z.t*.8)*.05,Z.hy,Math.sin(Z.t*1.1)*.09+(Z.mah>0?.1:0));return pu}}}
