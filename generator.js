/* Deterministic, dependency-free Turkish math worksheet generator. */
(function (root) {
  'use strict';
  const topics = {
    equation: 'Birinci dereceden denklemler',
    function: 'Fonksiyonlarda değer bulma',
    absolute: 'Mutlak değer denklemleri',
    percent: 'Yüzde hesaplama',
    slope: 'Doğrusal fonksiyon ve eğim',
    fraction: 'Kesirlerde toplama',
    inequality: 'Birinci dereceden eşitsizlikler',
    proportion: 'Doğru orantı',
    system: 'İki bilinmeyenli denklem sistemleri',
    quadratic: 'İkinci dereceden denklemler',
    triangle: 'Üçgende alan',
    intercept: 'Doğrunun eksenleri kestiği noktalar'
  };
  function rng(seed) {
    let n = 2166136261;
    for (const c of String(seed)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
    return () => {
      n += 0x6D2B79F5;
      let t = n;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const gcd = (a,b) => b ? gcd(b,a%b) : Math.abs(a);
  function frac(a,b) {
    const d = gcd(a,b); a/=d; b/=d;
    return b===1 ? String(a) : a+'/'+b;
  }
  const signed = n => n < 0 ? ' − '+Math.abs(n) : ' + '+n;
  const par = n => n<0 ? '('+n+')' : String(n);
  const expr = (a,b) => (a===1?'x':a===-1?'−x':a+'x')+(b ? signed(b):'');
  function createQuestion(topic, level, next) {
    const limit = {easy:5,medium:10,hard:20}[level];
    const r=(min,max)=>min+Math.floor(next()*(max-min+1));
    const nz=(min,max)=>{let x; do{x=r(min,max)}while(x===0);return x};
    let prompt, answer, solution, data;
    if(topic==='equation'){
      const a=nz(2,limit), b=r(-limit,limit), x=r(-limit,limit), c=a*x+b;
      prompt=expr(a,b)+' = '+c+' denklemini çözünüz.';
      answer='x = '+x;
      solution=c+' − ('+b+') = '+(c-b)+'; her iki taraf '+a+' sayısına bölünür: x = '+x+'.';
      data={a,b,c,x};
    }else if(topic==='function'){
      const a=nz(-limit,limit), b=r(-limit,limit), x=r(-limit,limit), y=a*x+b;
      prompt='f(x) = '+expr(a,b)+' ise f('+x+') kaçtır?';
      answer='f('+x+') = '+y;
      solution='x yerine '+x+' yazılır: '+a+' × '+par(x)+signed(b)+' = '+y+'.';
      data={a,b,x,y};
    }else if(topic==='absolute'){
      const b=r(-limit,limit), c=r(1,limit), x1=-b-c, x2=c-b;
      prompt='|'+expr(1,b)+'| = '+c+' denkleminin çözüm kümesini bulunuz.';
      answer='{'+x1+', '+x2+'}';
      solution='Mutlak değerin içi '+c+' veya −'+c+' olabilir. İki denklem çözülür: x = '+x1+' ya da x = '+x2+'.';
      data={b,c,x1,x2};
    }else if(topic==='percent'){
      const p=r(1,level==='easy'?10:20)*5, n=r(2,limit)*20, y=p*n/100;
      prompt=n+' sayısının %'+p+' değeri kaçtır?';
      answer=String(y);
      solution=n+' × '+p+'/100 = '+y+'.';
      data={p,n,y};
    }else if(topic==='slope'){
      const m=nz(-limit,limit), b=r(-limit,limit), x1=r(-limit,limit), x2=x1+r(1,limit), y1=m*x1+b,y2=m*x2+b;
      prompt='A('+x1+', '+y1+') ve B('+x2+', '+y2+') noktalarından geçen doğrunun eğimi kaçtır?';
      answer='m = '+m;
      solution='m = (y₂ − y₁)/(x₂ − x₁) = '+(y2-y1)+' / '+(x2-x1)+' = '+m+'.';
      data={x1,x2,y1,y2,m};
    }else if(topic==='fraction'){
      const a=r(1,limit), b=r(2,limit+1), c=r(1,limit), d=r(2,limit+1), n=a*d+b*c, den=b*d;
      prompt=a+'/'+b+' + '+c+'/'+d+' işleminin sadeleştirilmiş sonucunu bulunuz.';
      answer=frac(n,den);
      solution='Ortak payda '+den+': ('+(a*d)+' + '+(b*c)+')/'+den+' = '+frac(n,den)+'.';
      data={a,b,c,d,n,den};
    }else if(topic==='inequality'){
      const a=nz(-limit,limit), b=r(-limit,limit), x=r(-limit,limit), c=a*x+b;
      const sign=r(0,1)?'≤':'≥', result=a>0?sign:(sign==='≤'?'≥':'≤');
      prompt=expr(a,b)+' '+sign+' '+c+' eşitsizliğini gerçek sayılarda çözünüz.';
      answer='x '+result+' '+x;
      solution='Her iki taraftan '+par(b)+' çıkarılır: '+a+'x '+sign+' '+(c-b)+'. '+a+' ile bölünür'+(a<0?' ve eşitsizlik yön değiştirir':'')+': '+answer+'.';
      data={a,b,c,x,sign,result};
    }else if(topic==='proportion'){
      const unit=r(2,limit*2), n=r(2,limit), m=n+r(1,limit), total=unit*n, y=unit*m;
      prompt=n+' defter '+total+' TL ise aynı birim fiyatla '+m+' defter kaç TL tutar?';
      answer=y+' TL';
      solution='Birim fiyat '+total+' / '+n+' = '+unit+' TL. '+m+' × '+unit+' = '+y+' TL.';
      data={unit,n,m,total,y};
    }else if(topic==='system'){
      const x=r(-limit,limit), y=r(-limit,limit), a=r(2,limit), b=r(1,limit), c=x+y, d=a*x-b*y;
      prompt='x + y = '+c+' ve '+a+'x − '+(b===1?'y':b+'y')+' = '+d+' denklem sistemini çözünüz.';
      answer='x = '+x+', y = '+y;
      solution='İlk denklem '+b+' ile çarpılıp ikinciyle toplanır: '+(a+b)+'x = '+(b*c+d)+'. x = '+x+'; y = '+c+' − '+par(x)+' = '+y+'.';
      data={x,y,a,b,c,d};
    }else if(topic==='quadratic'){
      const x1=r(-limit,limit), x2=x1+r(1,limit), b=-(x1+x2), c=x1*x2;
      prompt='x²'+(b?(b<0?' − ':' + ')+(Math.abs(b)===1?'x':Math.abs(b)+'x'):'')+(c?signed(c):'')+' = 0 denkleminin gerçek köklerini bulunuz.';
      answer='{'+x1+', '+x2+'}';
      solution='(x'+(x1?signed(-x1):'')+')(x'+(x2?signed(-x2):'')+') = 0. Çarpanlardan biri sıfırdır: x = '+x1+' veya x = '+x2+'.';
      data={x1,x2,b,c};
    }else if(topic==='triangle'){
      const base=r(2,limit*2), height=r(2,limit*2), area=base*height/2;
      prompt='Tabanı '+base+' cm, bu tabana ait yüksekliği '+height+' cm olan üçgenin alanı kaç cm²?';
      answer=String(area).replace('.',',')+' cm²';
      solution='Alan = taban × yükseklik / 2 = '+base+' × '+height+' / 2 = '+answer+'.';
      data={base,height,area};
    }else if(topic==='intercept'){
      const a=nz(-limit,limit), x=nz(-limit,limit), b=-a*x;
      prompt='f(x) = '+expr(a,b)+' doğrusunun x ve y eksenlerini kestiği noktaları bulunuz.';
      answer='('+x+', 0) ve (0, '+b+')';
      solution='x ekseni için f(x) = 0: '+a+'x = '+(-b)+', x = '+x+'. y ekseni için x = 0: f(0) = '+b+'.';
      data={a,b,x};
    }else throw new Error('Bilinmeyen konu');
    return {topic,prompt,answer,solution,data};
  }
  function generate({selected,level='medium',count=12,seed='akademi-koc'}){
    if(!Array.isArray(selected)||!selected.length||selected.some(t=>!Object.hasOwn(topics,t)))throw new Error('En az bir geçerli konu seçin.');
    if(!['easy','medium','hard'].includes(level))throw new Error('Geçersiz zorluk.');
    if(!Number.isInteger(count)||count<1||count>60)throw new Error('Soru sayısı 1–60 arasında olmalı.');
    selected=[...new Set(selected)];
    const next=rng(seed), qs=[], used=new Set();
    for(let i=0;i<count;i++){
      let q, attempts=0;
      do {q=createQuestion(selected[i%selected.length],level,next); attempts++} while(used.has(q.prompt)&&attempts<100);
      used.add(q.prompt);qs.push(q);
    }
    return qs;
  }
  const api={topics,generate,createQuestion,rng};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.MathWorkshop=api;
})(typeof globalThis!=='undefined'?globalThis:this);
