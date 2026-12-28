/* sf-face.js — говорящие лица героев Вселенной (Studio Factura).
   Бесплатно, в браузере: рот и моргание рисуются на экране-лице ИР по громкости голоса.
   Для богов и людей (лицо без экрана) — мягкое свечение-дыхание в такт голосу.
   Использование: var f = SFFace.attach(imgElement, {mx,my,mw,color,eyes:[[x,y,r],[x,y,r]]}); f.speakAudio(audioEl); f.speakText("текст"); f.stop(); */
(function(){
  var AC=window.AudioContext||window.webkitAudioContext, ctx=null;
  function ac(){ if(!ctx&&AC) ctx=new AC(); if(ctx&&ctx.state==="suspended") ctx.resume(); return ctx; }
  function attach(img,cfg){
    cfg=cfg||{};
    var wrap=document.createElement("span"); wrap.style.cssText="position:relative;display:inline-block;line-height:0;max-width:100%;align-self:flex-start";
    img.parentNode.insertBefore(wrap,img); wrap.appendChild(img);
    var cv=document.createElement("canvas"); cv.style.cssText="position:absolute;left:0;top:0;pointer-events:none"; wrap.appendChild(cv);
    var g=cv.getContext("2d"), level=0, target=0, raf=0, talking=false, blink=0, nextBlink=performance.now()+2500, an=null, buf=null, src=null, fake=0, fakeEnd=0;
    function size(){ var w=img.clientWidth||img.width||300,h=img.clientHeight||img.height||300; if(cv.width!==w*2||cv.height!==h*2){cv.width=w*2;cv.height=h*2;cv.style.width=w+"px";cv.style.height=h+"px";} }
    function draw(t){
      size(); var W=cv.width,H=cv.height; g.clearRect(0,0,W,H);
      if(an){ an.getByteTimeDomainData(buf); var s=0; for(var i=0;i<buf.length;i++){var v=(buf[i]-128)/128; s+=v*v;} target=Math.min(1,Math.sqrt(s/buf.length)*5); }
      else if(fake>performance.now()){ target=0.25+0.6*Math.abs(Math.sin(t/95))*(0.6+0.4*Math.sin(t/330)); }
      else target=0;
      level+=(target-level)*0.35;
      if(cfg.mw){
        var mx=cfg.mx*W,my=cfg.my*H,mw=cfg.mw*W, col=cfg.color||"#7fe0ff";
        g.save(); if(cfg.patch!==false){ g.fillStyle=cfg.screen||"#05070a"; g.beginPath(); g.ellipse(mx,my,mw*0.62,mw*0.26,0,0,Math.PI*2); g.fill(); g.fillStyle=col; } if(cfg.glow!==false){ g.shadowColor=col; g.shadowBlur=W*0.02; } g.strokeStyle=col; g.fillStyle=col; g.lineCap="round"; g.lineWidth=Math.max(2,W*0.008);
        var open=level, h2=mw*(0.06+0.3*open);
        g.beginPath();
        if(open<0.07){ g.arc(mx,my-mw*0.18,mw*0.42,Math.PI*0.2,Math.PI*0.8); g.stroke(); }
        else { g.ellipse(mx,my,mw*(0.28+0.1*open),h2,0,0,Math.PI*2); g.globalAlpha=0.85; g.fill(); }
        g.restore();
        if(cfg.eyes){ if(t>nextBlink){ blink=t; nextBlink=t+2200+Math.random()*3200; }
          var bl=t-blink; if(bl<140){ g.save(); g.fillStyle=cfg.screen||"#05070a"; cfg.eyes.forEach(function(e){ g.beginPath(); g.ellipse(e[0]*W,e[1]*H,e[2]*W*1.25,e[2]*W*1.25*(bl<70?bl/70:(140-bl)/70)*1.0+1,0,0,Math.PI*2); g.fill(); }); g.restore(); } }
      } else if(level>0.03){ g.save(); g.shadowColor="#ffd98a"; g.shadowBlur=W*0.05*level*2; g.strokeStyle="rgba(255,217,138,"+(0.15+level*0.6)+")"; g.lineWidth=W*0.012; g.strokeRect(W*0.01,H*0.01,W*0.98,H*0.98); g.restore(); }
      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);
    if(cfg.demo) fake=1e15;
    var api={
      speakAudio:function(audio){ var c=ac(); if(!c){fake=performance.now()+(audio.duration||4)*1000; return;}
        try{ if(!audio.__sfsrc){ audio.__sfsrc=c.createMediaElementSource(audio); }
          an=c.createAnalyser(); an.fftSize=512; buf=new Uint8Array(an.fftSize); audio.__sfsrc.connect(an); an.connect(c.destination); }catch(e){ an=null; fake=performance.now()+6000; }
        var done=function(){ try{an&&audio.__sfsrc&&audio.__sfsrc.disconnect(an)}catch(e){} an=null; fake=0; };
        audio.addEventListener("ended",done,{once:true}); audio.addEventListener("pause",done,{once:true}); },
      speakText:function(text){ if(!window.speechSynthesis){ return false; }
        speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(text); u.lang=cfg.lang||"ru-RU"; u.rate=0.96;
        u.onstart=function(){ fake=performance.now()+600000; }; u.onend=u.onerror=function(){ fake=0; };
        speechSynthesis.speak(u); return true; },
      stop:function(){ try{speechSynthesis&&speechSynthesis.cancel()}catch(e){} fake=0; },
      destroy:function(){ cancelAnimationFrame(raf); }
    };
    return api;
  }
  window.SFFace={attach:attach};
})();
