// Солнце и Луна для любого места и дня: восход, заход, фаза (упрощённая небесная механика, точность 1–3 минуты)
const R=Math.PI/180,J=2440587.5,E=23.4397*R,S=Math.sin,C=Math.cos;
const dd=t=>t/864e5+J-2451545;
const eq=(l,b)=>({ra:Math.atan2(S(l)*C(E)-Math.tan(b)*S(E),C(l)),de:Math.asin(S(b)*C(E)+C(b)*S(E)*S(l))});
const sunL=d=>{const M=(357.5291+.98560028*d)*R;return M+(1.9148*S(M)+.02*S(2*M)+.0003*S(3*M)+102.9372+180)*R};
export function moonP(d){const L=(218.316+13.176396*d)*R,M=(134.963+13.064993*d)*R,F=(93.272+13.22935*d)*R,D=(297.8502+12.19074912*d)*R,Ms=(357.5291+.98560028*d)*R;
  const l=L+(6.289*S(M)+1.274*S(2*D-M)+.658*S(2*D)+.214*S(2*M)-.186*S(Ms)-.114*S(2*F)+.059*S(2*D-2*M)+.057*S(2*D-Ms-M)+.053*S(2*D+M)+.046*S(2*D-Ms)-.041*S(Ms-M)-.035*S(D)-.031*S(Ms+M))*R;
  const b=(5.128*S(F)+.281*S(M+F)+.278*S(M-F)+.173*S(2*D-F)+.055*S(2*D-M+F)+.046*S(2*D-M-F))*R,r=385001-20905*C(M)-3699*C(2*D-M)-2956*C(2*D);return{l,b,r}}
const alt=(d,q,la,lo)=>{const H=(280.16+360.9856235*d)*R+lo*R-q.ra;return Math.asin(S(la*R)*S(q.de)+C(la*R)*C(q.de)*C(H))};
const hs=(t,la,lo)=>{const d=dd(t);return alt(d,eq(sunL(d),0),la,lo)+.833*R};
const hm=(t,la,lo)=>{const d=dd(t),m=moonP(d);return alt(d,eq(m.l,m.b),la,lo)-(.7275*6378.14/m.r)+.567*R};
export const faza=t=>{const d=dd(t),x=(moonP(d).l-sunL(d))/(2*Math.PI);return x-Math.floor(x)};
function krai(f,a,b){let up=null,dn=null,p=f(a);for(let t=a;t<b;t+=6e5){const n=f(t+6e5);if((p<0)!==(n<0)){let x=t,y=t+6e5;for(let i=0;i<16;i++){const m=(x+y)/2;((f(m)<0)===(p<0))?x=m:y=m}n>=0?up??=x:dn??=x}p=n}return{up,dn}}
export function smesh(t,tz){const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(t).map(x=>[x.type,+x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-Math.floor(t/1e3)*1e3}
const polnoch=(u,tz)=>{let t=u-smesh(u,tz);return u-smesh(t,tz)};
const KV=[0,.25,.5,.75];
export function den(iso,g){const u=Date.parse(iso+"T00:00:00Z"),a=polnoch(u,g.tz),b=polnoch(u+864e5,g.tz),s=krai(t=>hs(t,g.la,g.lo),a,b),m=krai(t=>hm(t,g.la,g.lo),a,b),f=faza((a+b)/2),f0=faza(a),f1=faza(b);
  const h=t=>{if(t==null)return"—";const o=new Date(Math.round((t+smesh(t,g.tz))/6e4)*6e4);return o.toISOString().slice(11,16)};
  let k=-1;KV.forEach((q,i)=>{const x=(q-f0+1)%1,w=(f1-f0+1)%1;if(x<w)k=i});
  const dl=s.up!=null&&s.dn!=null?Math.round((s.dn-s.up)/6e4):null;
  return{su:h(s.up),sd:h(s.dn),dl:dl==null?(hs((a+b)/2,g.la,g.lo)>0?"24:00":"00:00"):String(dl/60|0).padStart(2,"0")+":"+String(dl%60).padStart(2,"0"),mu:h(m.up),md:h(m.dn),f,k,rast:f<.5}}
