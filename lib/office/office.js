// Общие помощники для страниц «Презентации», «Документы», «Таблицы», «Графики».
window.SFO=(function(){
 var $=function(i){return document.getElementById(i)};
 function dl(blob,name){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
 function b64(url){return fetch(url).then(function(r){return r.arrayBuffer()}).then(function(b){var u=new Uint8Array(b),s="";for(var i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)})}
 var fonts;
 // jsPDF со шрифтом DejaVu (русские, литовские, польские буквы)
 async function pdf(opts){
  if(!fonts)fonts=Promise.all([b64("/nbn-zerkalo/lib/office/DejaVuSans.ttf"),b64("/nbn-zerkalo/lib/office/DejaVuSans-Bold.ttf")]);
  var f=await fonts,J=window.jspdf.jsPDF,d=new J(opts);
  d.addFileToVFS("DejaVu.ttf",f[0]);d.addFont("DejaVu.ttf","DejaVu","normal");
  d.addFileToVFS("DejaVuB.ttf",f[1]);d.addFont("DejaVuB.ttf","DejaVu","bold");d.setFont("DejaVu","normal");return d}
 // картинка из файла, уменьшенная до maxW, как dataURL
 function img(file,maxW){return new Promise(function(res,rej){var fr=new FileReader();fr.onerror=rej;fr.onload=function(){var im=new Image();im.onerror=rej;im.onload=function(){var k=Math.min(1,(maxW||1280)/im.width),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);res({data:c.toDataURL("image/jpeg",.85),w:c.width,h:c.height})};im.src=fr.result};fr.readAsDataURL(file)})}
 function enc(o){return encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(o)))))}
 function dec(s){try{return JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(s)))))}catch(e){return null}}
 function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
 return{$:$,dl:dl,pdf:pdf,img:img,enc:enc,dec:dec,esc:esc}
})();
