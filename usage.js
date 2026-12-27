'use strict';
(function(root){
  const project='https://github.com/akademikocedu/akademi-koc-matematik-atolyesi';
  function createSession(){
    let count=0;
    return {
      recordWorksheet(){count++;},
      count(){return count;},
      reportUrl(){
        const body=['### Kullanım deneyimi / Usage experience','', '- Kullanım amacı (ders hazırlığı, sınıfta kullanım, bireysel çalışma): ', '- Zaman aralığı (yaklaşık): ', '- Bu açık sayfada oluşturulan çalışma kâğıdı: '+count+' (yerel, gönüllü bildirim; benzersiz kişi sayısı değildir).','- Yararlı bulduğun özellikler: ','- İyileştirme önerileri: ','','Lütfen öğrenci veya başka kişilerin kişisel verilerini ekleme.'].join('\n');
        const url=new URL(project+'/issues/new');
        url.searchParams.set('template','usage-report.md');
        url.searchParams.set('title','[Kullanım] ');
        url.searchParams.set('body',body);
        return url.href;
      }
    };
  }
  function createAnalytics(account, env=root){
    const available=typeof account==='string'&&/^[a-z0-9][a-z0-9-]{1,62}$/.test(account)&&env.location?.protocol==='https:'&&env.location?.hostname==='akademikocedu.github.io';
    let enabled=false, loaded=false, pending=null;
    const count=(path,title,event)=>{
      if(!enabled)return;
      try{env.goatcounter?.count?.({path,title,event,referrer:()=>''});}catch{}
    };
    const load=()=>{
      if(loaded)return Promise.resolve(true);
      if(pending)return pending;
      pending=new Promise(resolve=>{
        const script=env.document.createElement('script');
        script.src='https://gc.zgo.at/count.js';
        script.async=true;
        script.referrerPolicy='no-referrer';
        script.dataset.goatcounter='https://'+account+'.goatcounter.com/count';
        script.dataset.goatcounterSettings=JSON.stringify({no_onload:true});
        script.onload=()=>{loaded=typeof env.goatcounter?.count==='function';resolve(loaded);};
        script.onerror=()=>{script.remove();resolve(false);};
        env.document.head.append(script);
      }).finally(()=>{pending=null;});
      return pending;
    };
    return {
      available,
      async enable(){
        if(!available)return false;
        if(enabled)return true;
        if(!await load())return false;
        enabled=true;
        count('/akademi-koc-matematik-atolyesi/','Matematik Atölyesi',false);
        return true;
      },
      disable(){enabled=false;},
      recordWorksheet(){count('worksheet-generated','Başarılı çalışma kâğıdı oluşturma',true);}
    };
  }
  const api={createSession,createAnalytics};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.WorkshopUsage=api;
})(typeof globalThis!=='undefined'?globalThis:this);
