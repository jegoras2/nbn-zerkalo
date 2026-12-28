/* Блок «Другие приложения Studio Factura» — показывается на странице каждого приложения, кроме него самого. */
(function(){
  var me=(document.currentScript&&document.currentScript.getAttribute('data-app'))||'';
  var A=[
    ['zhorik','🎙️','Жорик','Голосовой помощник: «Привет, Жорик»','/nbn-zerkalo/zhorik/Zhorik.apk','/nbn-zerkalo/zhorik/'],
    ['lyalya','🌸','Ляля-защитница','SOS, сирена, близкие, тайная фраза','/nbn-zerkalo/zhorik/LyalyaZashchita.apk','/nbn-zerkalo/zhorik/roditelyam/'],
    ['lucy','💛','Люси','Тёплая помощница для семьи','/nbn-zerkalo/zhorik/Lucy.apk','/nbn-zerkalo/lyusya/'],
    ['seif','🔐','Сейф с семью печатями','Документы и пароли под надёжной защитой','/nbn-zerkalo/zhorik/Seif.apk','/safe/'],
    ['pets','🐾','Питомцы','Переводчик с собачьего, кошачьего и птичьего','/nbn-zerkalo/zhorik/Zhorik.apk','/nbn-zerkalo/pitomcy/'],
    ['perevod','🌍','Переводчик Жорика','Перевод на 15 языков, голосом и текстом','/nbn-zerkalo/zhorik/Perevod.apk','/nbn-zerkalo/perevodchik/'],
    ['avto','🚗','Авто-доктор','Объяснит ошибки машины по адаптеру OBD','/nbn-zerkalo/zhorik/AvtoDoktor.apk','/nbn-zerkalo/zhorik/'],
    ['memuary','📖','Мемуары','Истории семьи для потомков','/nbn-zerkalo/zhorik/Memuary.apk','/nbn-zerkalo/memoirs/'],
    ['nastavnik','🕊️','Духовные наставники','Живые наставники рядом','/nbn-zerkalo/nastavnik/Nastavnik.apk','/nbn-zerkalo/nastavnik/'],
    ['medicus','⚕️','Amice Care Medicus','Первая помощь и семейные медкарты','/nbn-zerkalo/medicus/AmiceCareMedicus.apk','/nbn-zerkalo/medicus/'],
    ['nuntius','✉️','Amice Care Nuntius','Защищённый канал клиента и компании на основе Иного Разума','','/nuntius/'],
    ['oboi','🖼️','Живые обои 4D','Оживающие обои для телефона','/nbn-zerkalo/oboi/ZhivyeOboi4D.apk','/nbn-zerkalo/oboi/'],
    ['rimal','🛞','RIMAL','Шины и диски: приложение магазина','/nbn-zerkalo/shiny/RIMAL.apk','/nbn-zerkalo/shiny/app/'],
    ['ianitor','🔑','Amice Care Ianitor','Доступ сотрудников по картам: программа и оборудование','','/nbn-zerkalo/ianitor/']
  ];
  var h='<section id="sf-apps" style="max-width:980px;margin:36px auto 28px;padding:20px 16px;border-radius:20px;background:#14110d;color:#f1e9d8;font:16px/1.5 system-ui,Segoe UI,Roboto,sans-serif;box-sizing:border-box"><h2 style="margin:0 0 4px;font-size:22px;color:#e0b45a;display:flex;align-items:center;gap:10px"><img src="/nbn-zerkalo/img/apps-ico/prilozheniya.webp" alt="" width="40" height="40" style="width:40px;height:40px;border-radius:10px;flex:none">Другие приложения Studio Factura</h2><p style="margin:0 0 14px;color:#a89f8c;font-size:15px">Все они бесплатно скачиваются на Android. Выбирай, что нужно.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px">';
  A.forEach(function(a){
    if(a[0]===me) return;
    h+='<div style="background:#1d1812;border:1px solid #33291b;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:6px"><div style="font-weight:800;font-size:17px;display:flex;align-items:center;gap:10px"><img src="/nbn-zerkalo/img/apps-ico/'+a[0]+'.webp" alt="" width="48" height="48" loading="lazy" style="width:48px;height:48px;border-radius:12px;flex:none;object-fit:cover" onerror="this.replaceWith(document.createTextNode(\''+a[1]+'\'))"><span>'+a[2]+'</span></div><div style="color:#a89f8c;font-size:14px;flex:1">'+a[3]+'</div><div style="display:flex;gap:8px;flex-wrap:wrap">'+(a[4]?'<a href="'+a[4]+'" download style="background:#e0b45a;color:#14110d;font-weight:800;text-decoration:none;border-radius:999px;padding:6px 14px;font-size:14px">⬇ Скачать</a>':'')+'<a href="'+a[5]+'" style="color:#e0b45a;border:1px solid #e0b45a;text-decoration:none;border-radius:999px;padding:6px 12px;font-size:14px">О приложении</a></div></div>';
  });
  h+='</div></section>';
  function go(){ if(document.getElementById('sf-apps')) return; var d=document.createElement('div'); d.innerHTML=h; var f=document.querySelector('footer'); (f&&f.parentNode?f.parentNode:document.body).insertBefore(d.firstChild,f&&f.parentNode?f:null); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
})();
