/* Deterministic, dependency-free Turkish math worksheet generator. */
(function (root) {
  'use strict';
  const topics = {
    equation: 'Birinci dereceden denklemler',
    function: 'Fonksiyonlarda değer bulma',
    absolute: 'Mutlak değer denklemleri',
    percent: 'Yüzde hesaplama',
    slope: 'Doğrusal fonksiyon ve eğim',
    fraction: 'Kesirlerde toplama'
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
