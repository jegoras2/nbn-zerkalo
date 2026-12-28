// Настоящий размер питомцев в 3D: Балу — самый большой, остальные относительно него.
// Размер = самая длинная сторона фигурки (лежащий Балу меряется в длину). Все фигурки стоят на одной линии, камера одна и та же, поэтому видно, кто больше.
(()=>{const H={balu:1.3,vudi:.95,rozita:.66,kotya:.6,chikita:.58,bandzhi:.58,shurik:.44,vasya:.52,kuzya:.52,dolli:.5,nafanya:.47,tinka:.48,archi:.44,venya:.36,chika:.42};
const REF=1,FOV=28,KS="sf-3d-size";const own=()=>{try{return JSON.parse(localStorage.getItem(KS)||"{}")||{}}catch{return{}}};const hk=k=>{const o=own()[k];return (H[k]||.5)*(o>0?o:1)};
function key(mv){if(mv.dataset&&mv.dataset.k&&H[mv.dataset.k])return mv.dataset.k;const s=mv.getAttribute("src")||"";const m=s.match(/\/img\/kameshki\/3d\/(?:mini\/)?([a-z0-9-]+)\.glb/);return m&&H[m[1]]?m[1]:null}
function fit(mv){const k=key(mv);if(!k||!mv.getDimensions)return;
 if(mv.hasAttribute("camera-controls")){mv.setAttribute("min-camera-orbit","auto auto 25%");mv.setAttribute("max-camera-orbit","auto auto 400%");return} // в увеличении — своя рамка, можно отдалять
 if(!mv._d0){mv.scale="1 1 1";mv._d0=mv.getDimensions();mv._c0=mv.getBoundingBoxCenter()}
 const d=mv._d0,c=mv._c0;if(!d||!d.y)return;const tr=mv.hasAttribute("data-true"),hh=tr?hk(k):Math.sqrt(hk(k)),FR=tr?.85:.62;const s=REF*hh/Math.max(d.x,d.y,d.z);mv.scale=`${s} ${s} ${s}`;
 const bottom=(c.y-d.y/2)*s,ty=bottom+REF*FR*.92;
 const r=(REF*FR)/Math.tan(FOV/2*Math.PI/180);
 mv.setAttribute("field-of-view",FOV+"deg");mv.setAttribute("min-field-of-view","10deg");mv.setAttribute("max-field-of-view","45deg");
 mv.setAttribute("camera-target",`${c.x*s}m ${ty}m ${c.z*s}m`);
 const o=(mv.getAttribute("camera-orbit")||"0deg 75deg auto").split(/\s+/);mv.setAttribute("camera-orbit",`${o[0]||"0deg"} ${o[1]||"75deg"} ${r}m`);
 mv.setAttribute("min-camera-orbit",`auto auto ${r*.25}m`);mv.setAttribute("max-camera-orbit",`auto auto ${r*2.5}m`);
 try{mv.jumpCameraToGoal()}catch{}}
function hook(mv){if(mv._sz)return;mv._sz=1;if(key(mv)&&!mv.hasAttribute("camera-controls"))mv.setAttribute("rotation-per-second","25deg");mv.addEventListener("load",()=>{mv._d0=null;fit(mv)});if(mv.loaded)fit(mv)}
const scan=()=>document.querySelectorAll("model-viewer").forEach(hook);
scan();new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});window.sf3dSize=H;window.sf3dOwn=own;window.sf3dSet=(k,f)=>{const o=own();if(f===1)delete o[k];else o[k]=f;try{localStorage.setItem(KS,JSON.stringify(o))}catch{}document.querySelectorAll("model-viewer").forEach(m=>{if(m.loaded&&!m.hasAttribute("camera-controls"))fit(m)})}})();
