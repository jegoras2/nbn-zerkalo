// Где что на небе: время, место, планеты, Луна, Солнце. Орбиты: элементы JPL (1800–2050), Луна: главные члены теории движения.
import {dir} from "/nbn-zerkalo/kosmos/polet/nebo.js?v=2";
import * as T from "three";
const D=Math.PI/180,mod=(a,b=360)=>((a%b)+b)%b,s=x=>Math.sin(x*D),c=x=>Math.cos(x*D);
const EL={merkurij:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,3.7e-7,1.906e-5,-.00594749,149472.67411175,.16047689,-.12534081],venera:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,3.9e-6,-4.107e-5,-.0007889,58517.81538729,.00268329,-.27769418],zemlya:[1.00000261,.01671123,-1.531e-5,100.46457166,102.93768193,0,5.62e-6,-4.392e-5,-.01294668,35999.37244981,.32327364,0],mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1.847e-5,7.882e-5,-.00813131,19140.30268499,.44441088,-.29257343],yupiter:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794],uran:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-4.397e-5,-.00242939,428.48202785,.40805281,.04240589],neptun:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,.00026291,5.105e-5,.00035372,218.45945325,-.32241464,-.00508664]};
export const PL=["merkurij","venera","mars","yupiter","saturn","uran","neptun"];
export const jd=ms=>ms/86400000+2440587.5;
function hel(k,t){const q=EL[k],[a,e,i,L,w,O]=q.slice(0,6).map((v,j)=>v+q[j+6]*t),M=mod(L-w+180)-180;let E=M+e/D*s(M);for(let n=0;n<7;n++)E+=(M-(E-e/D*s(E)))/(1-e*c(E));const x=a*(c(E)-e),y=a*Math.sqrt(1-e*e)*s(E),W=w-O;const X=(c(W)*c(O)-s(W)*s(O)*c(i))*x+(-s(W)*c(O)-c(W)*s(O)*c(i))*y,Y=(c(W)*s(O)+s(W)*c(O)*c(i))*x+(-s(W)*s(O)+c(W)*c(O)*c(i))*y,Z=s(W)*s(i)*x+c(W)*s(i)*y;return [X,Y,Z]}
const V=(x,y,z)=>new T.Vector3(x,z,-y);// эклиптика J2000 → оси сцены
export function tela(ms){const t=(jd(ms)-2451545)/36525,E=hel("zemlya",t),o={};for(const k of PL){let p=hel(k,t),d=Math.hypot(p[0]-E[0],p[1]-E[1],p[2]-E[2]);const e2=p;p=hel(k,t-d*.0057755/36525);const g=[p[0]-E[0],p[1]-E[1],p[2]-E[2]];d=Math.hypot(...g);const r=Math.hypot(...e2),R=Math.hypot(...E),ph=Math.acos(Math.max(-1,Math.min(1,(r*r+d*d-R*R)/(2*r*d))))/D,l=5*Math.log10(r*d);
  const m={merkurij:-.42+l+.038*ph-.000273*ph*ph+.000002*ph**3,venera:-4.4+l+.0009*ph+.000239*ph*ph-6.5e-7*ph**3,mars:-1.52+l+.016*ph,yupiter:-9.4+l+.005*ph,saturn:-8.7+l+.044*ph,uran:-7.19+l,neptun:-6.87+l}[k];o[k]={v:V(...g).normalize(),m,au:d}}
 o.solnce={v:V(-E[0],-E[1],-E[2]).normalize(),au:Math.hypot(...E),m:-26.7};
 const d=jd(ms)-2451545,Lp=218.3164477+13.17639648*d,M=134.9633964+13.06499295*d,Ms=357.5291092+.98560028*d,F=93.272095+13.22935024*d,Dm=297.8501921+12.19074912*d;
 const lo=Lp+6.289*s(M)+1.274*s(2*Dm-M)+.658*s(2*Dm)+.214*s(2*M)-.186*s(Ms)-.114*s(2*F)+.059*s(2*Dm-2*M)+.057*s(2*Dm-Ms-M)+.053*s(2*Dm+M)+.046*s(2*Dm-Ms)-.041*s(Ms-M)-.035*s(Dm)-.030*s(M+Ms)-1.3969713*t,la=5.128*s(F)+.281*s(M+F)+.278*s(M-F)+.173*s(2*Dm-F)+.055*s(2*Dm-M+F)+.046*s(2*Dm-M-F),km=385001-20905*c(M)-3699*c(2*Dm-M)-2956*c(2*Dm);
 o.luna={v:V(c(la)*c(lo),c(la)*s(lo),s(la)),km,m:-12};const el=Math.acos(Math.max(-1,Math.min(1,o.luna.v.dot(o.solnce.v))))/D;o.luna.osv=(1-c(el))/2;o.luna.rast=mod(lo-(Math.atan2(-E[1],-E[0])/D))<180;return o}
const POLE=dir(0,90);
// оси места: x на восток, y в зенит, z на юг
export function mesto(ms,lat,lon){const d=jd(ms)-2451545,lst=mod(280.46061837+360.98564736629*d+lon),t=d/36525;
 // прецессия: зенит даты переводим в J2000 поворотом вокруг оси эклиптики
 const pr=q=>{const r=dir(q[0],q[1]);return r.applyAxisAngle(new T.Vector3(0,1,0),-1.3969713*t*D)};const U=pr([lst,lat]),P=POLE.clone().applyAxisAngle(new T.Vector3(0,1,0),-1.3969713*t*D),E=P.clone().cross(U).normalize(),S=E.clone().cross(U).normalize();
 const m=new T.Matrix4().makeBasis(E,U,S);return {m,q:new T.Quaternion().setFromRotationMatrix(m),qi:new T.Quaternion().setFromRotationMatrix(m).invert(),lst}}
export const vys=v=>Math.asin(Math.max(-1,Math.min(1,v.y)))/D,az=v=>mod(Math.atan2(v.x,-v.z)/D);
export const lunaVid=(v,km)=>{const a=vys(v),b=a-Math.asin(6378/km*c(a))/D;const h=Math.hypot(v.x,v.z)||1e-9;return new T.Vector3(v.x/h*c(b),s(b),v.z/h*c(b))};
export function voshod(k,ms,lat,lon,v0){// ближайший восход и заход за сутки
 let r=null,z=null,p=null;const at=q=>{const o=v0?v0:tela(q)[k].v,w=o.clone().applyQuaternion(mesto(q,lat,lon).qi);let a=vys(w);if(k==="luna")a-=.95*c(a);return a+(k==="solnce"||k==="luna"?.83:.57)};
 for(let i=0;i<=144;i++){const q=ms+i*600000,a=at(q);if(p!==null){if(p<0&&a>=0&&!r)r=q-600000*a/(a-p);if(p>=0&&a<0&&!z)z=q-600000*a/(a-p)}p=a}return {r,z}}
