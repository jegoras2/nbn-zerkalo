// Сцена: кадр видео натянут на рельеф глубины. Из середины он виден без искажений, сдвинулся вбок, и появляется объём
import * as T from "three";
const VS=`attribute vec2 q;varying vec2 u;varying float e;uniform sampler2D dep;uniform float k,far,mode,equi,ey,ox,full,asp,tn,fh,fv;
vec3 ray(vec2 p){if(mode<.5)return vec3(p.x*tn,p.y*tn/asp,-1.);float a=p.x*fh*.5,b=p.y*fv*.5;return vec3(sin(a)*cos(b),sin(b),-cos(a)*cos(b));}
void main(){u=q;float d=texture2D(dep,vec2(q.x,1.-q.y)).r;float Z=far/(1.+k*d);vec2 pp=q*2.-1.;vec3 P=ray(pp)*Z;vec2 g=min(q,1.-q);e=min(g.x,g.y);
if(equi>.5&&full>.5){gl_Position=vec4(pp.x-ey/(Z*3.14159265)+ox,pp.y,clamp(Z/40.,0.,1.)*2.-1.,1.);return;}P.x-=ey;if(equi>.5){float l=length(P);gl_Position=vec4(atan(P.x,-P.z)/3.14159265,asin(P.y/l)/1.57079633,clamp(l/40.,0.,1.)*2.-1.,1.);}else gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
const FS=`varying vec2 u;varying float e;uniform sampler2D map;uniform float mode,fade;void main(){vec4 c=texture2D(map,u);float a=mode>.5?smoothstep(0.,max(fade,.0001),e):1.;gl_FragColor=vec4(c.rgb,a);}`;
const BV=`varying vec3 d;varying vec2 e;uniform float equi;void main(){d=position;e=position.xy;if(equi>.5)gl_Position=vec4(position.xy,.999,1.);else{vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}}`;
// вокруг кадра: его же отражение, чем дальше от кадра, тем мягче
const BF=`varying vec3 d;varying vec2 e;uniform sampler2D bg;uniform float fh,fv,equi;void main(){vec3 v=normalize(d);if(equi>.5){float a=e.x*3.14159265,b=e.y*1.57079633;v=vec3(sin(a)*cos(b),sin(b),-cos(a)*cos(b));}vec2 p=vec2(atan(v.x,-v.z)/fh,asin(clamp(v.y,-1.,1.))/fv)+.5;vec2 o=max(vec2(0.),abs(p-.5)-.5);float r=max(o.x*fh,o.y*fv);vec2 m=abs(mod(p+1.,2.)-1.);m=mix(m,vec2(.5),smoothstep(.55,1.57,abs(asin(v.y)))*.9);float l=1.2+5.3*(1.-exp(-r*2.));vec3 c=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785;c+=texture2D(bg,clamp(m+vec2(cos(a),sin(a))*.012*exp2(l*.62),.01,.99),l*.8).rgb;}c/=8.;gl_FragColor=vec4(c*mix(1.,.55,smoothstep(0.,1.6,r)),1.);}`;
export function scena(canvas){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:"high-performance"});R.outputColorSpace=T.LinearSRGBColorSpace;R.autoClear=false;R.setClearColor(0,1);
 const S=new T.Scene(),C=new T.PerspectiveCamera(50,16/9,.05,60);
 const c0=document.createElement("canvas");c0.width=c0.height=2;const map=new T.CanvasTexture(c0);for(const t of[map]){t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.colorSpace=T.NoColorSpace}
 const bc=document.createElement("canvas");bc.width=bc.height=256;const bx=bc.getContext("2d"),bg=new T.CanvasTexture(bc);bg.generateMipmaps=true;bg.minFilter=T.LinearMipmapLinearFilter;bg.colorSpace=T.NoColorSpace;
 let dn=2,dep=new T.DataTexture(new Uint8Array(4*4).fill(0),2,2,T.RGBAFormat);
 const U={map:{value:map},dep:{value:dep},bg:{value:bg},k:{value:2.4},far:{value:7},mode:{value:0},equi:{value:0},ey:{value:0},ox:{value:0},full:{value:0},asp:{value:16/9},tn:{value:Math.tan(28*Math.PI/180)},fh:{value:2.4},fv:{value:1.2},fade:{value:.05}};
 const grid=(w,h)=>{const g=new T.BufferGeometry(),p=new Float32Array((w+1)*(h+1)*2),I=new Uint32Array(w*h*6);let i=0;for(let y=0;y<=h;y++)for(let x=0;x<=w;x++){p[i++]=x/w;p[i++]=y/h}i=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=y*(w+1)+x,b=a+1,c=a+w+1,d=c+1;I[i++]=a;I[i++]=b;I[i++]=d;I[i++]=a;I[i++]=d;I[i++]=c}g.setAttribute("q",new T.BufferAttribute(p,2));g.setAttribute("position",new T.BufferAttribute(new Float32Array((w+1)*(h+1)*3),3));g.setIndex(new T.BufferAttribute(I,1));return g};
 const slab=/Android|iPhone|iPad/.test(navigator.userAgent);const m=new T.Mesh(slab?grid(256,144):grid(480,270),new T.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:FS,transparent:true,side:T.DoubleSide}));m.frustumCulled=false;m.renderOrder=2;
 const sg=new T.SphereGeometry(1,96,64);sg.rotateY(Math.PI/2);const s=new T.Mesh(sg,new T.ShaderMaterial({uniforms:U,vertexShader:BV,fragmentShader:BF,side:T.DoubleSide,depthTest:false,depthWrite:false}));s.frustumCulled=false;s.renderOrder=1;S.add(s,m);const kv=new T.Mesh(new T.PlaneGeometry(2,2),s.material);kv.frustumCulled=false;kv.renderOrder=1;kv.visible=false;S.add(kv);
 let big=0;
 const api={R,S,C,U,mesh:m,wrap:0,full:0,
  frame(src,w,h){if(map.image!==src||map._w!==w||map._h!==h){map.dispose();map._w=w;map._h=h;map.image=src}map.needsUpdate=true;U.asp.value=w/h;api.src=src;api.star=1},
  fon(){if(api.star&&!api.full&&api.src){api.star=0;bx.drawImage(api.src,0,0,256,256);bg.needsUpdate=true}},
  depth(a,n){if(n!==dn){dep.dispose();dep=new T.DataTexture(new Uint8Array(n*n*4),n,n,T.RGBAFormat);dep.minFilter=dep.magFilter=T.LinearFilter;dn=n;U.dep.value=dep}const d=dep.image.data;for(let i=0,j=0;i<a.length;i++,j+=4)d[j]=a[i]*255;dep.needsUpdate=true},
  size(w,h,p=1){R.setPixelRatio(p);R.setSize(w,h,false)},
  // o: вид кадра; ex: сдвиг глаза; out: {eq,stereo}
  draw(o){const W=o.w,H=o.h,wr=o.kind==="360"||o.kind==="vr"||o.look360;api.wrap=wr?1:0;if(wr)api.fon();U.mode.value=wr?1:0;s.visible=!!wr&&!api.full&&!o.eq;kv.visible=!!wr&&!api.full&&!!o.eq;U.fh.value=api.full?Math.PI*2:o.fov||2.4;U.fv.value=api.full?Math.PI:U.fh.value/U.asp.value;U.fade.value=api.full?0:.05;U.k.value=o.k;R.setRenderTarget(null);R.setScissorTest(false);R.setViewport(0,0,W,H);R.clear();
   const F=U.far.value/(1+o.k*.5),tn=U.tn.value;
   const eye=(x,vx,vy,vw,vh,sign,ex=0,ey=0)=>{R.setViewport(vx,vy,vw,vh);R.setScissor(vx,vy,vw,vh);R.setScissorTest(true);if(o.eq){U.equi.value=1;U.ey.value=x;U.full.value=api.full?1:0;for(const q of api.full&&x?[0,2,-2]:[0]){U.ox.value=q;R.render(S,C)}U.full.value=0;U.equi.value=0;U.ey.value=0;return}
    U.equi.value=0;U.ey.value=0;const a=o.aspect||vw/vh;C.aspect=a;if(wr){C.fov=o.vf||70;C.updateProjectionMatrix();C.rotation.order="YXZ";C.rotation.set(o.pitch||0,o.yaw||0,o.roll||0);C.position.set(x,0,0).applyEuler(C.rotation)}
    else{const vA=U.asp.value,z=(o.zoom||1.07),hy=(o.fit==="cover"?(a>vA?tn/a:tn/vA):(a>vA?tn/vA:tn/a))/z;C.fov=2*Math.atan(hy)*180/Math.PI;C.updateProjectionMatrix();C.rotation.set(0,0,0);C.position.set(x+ex,ey,0);C.projectionMatrix.elements[8]-=(x+ex)/F/(hy*a);C.projectionMatrix.elements[9]-=ey/F/hy;C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}
    C.updateMatrixWorld();R.render(S,C)};
   const b=(o.base||.064)*.5;
   if(o.kind==="sbs"||(o.kind==="vr"&&!o.eq)){eye(-b,0,0,W/2,H,-1);eye(b,W/2,0,W/2,H,1)}
   else if(o.kind==="vr"){eye(-b,0,H/2,W,H/2,-1);eye(b,0,0,W,H/2,1)}
   else if(o.kind==="ana"){const g=R.getContext();const l=R.state.buffers.color;m.material.colorWrite=true;
     const pass=(x,r)=>{g.colorMask(r,!r,!r,true);l.setLocked(true);eye(x,0,0,W,H,0);l.setLocked(false)};l.setMask(true);R.clear();pass(-b*1.3,true);g.colorMask(true,true,true,true);R.setScissorTest(false);g.clear(g.DEPTH_BUFFER_BIT);pass(b*1.3,false);g.colorMask(true,true,true,true)}
   else eye(0,0,0,W,H,0,o.ex||0,o.ey||0);R.setScissorTest(false)}};
 return api}
