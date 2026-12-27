const test=require('node:test');
const assert=require('node:assert/strict');
const {generate,topics}=require('../generator.js');
const all=Object.keys(topics);
const config={selected:all,level:'medium',count:60,seed:'AK-001'};
test('Aynı kod aynı soruları üretir',()=>assert.deepEqual(generate(config),generate(config)));
test('Farklı kod farklı soru dizisi üretir',()=>assert.notDeepEqual(generate(config),generate({...config,seed:'AK-002'})));
test('Doğru soru sayısı ve dengeli konu dağılımı',()=>{
  const qs=generate(config);assert.equal(qs.length,60);
  for(const topic of all)assert.equal(qs.filter(q=>q.topic===topic).length,60/all.length);
});
test('Her soru türünün matematiksel doğruluğu',()=>{
  for(const level of ['easy','medium','hard'])for(let seed=0;seed<40;seed++){
    for(const q of generate({...config,level,seed})){
      const d=q.data;
      switch(q.topic){
        case 'equation':assert.equal(d.a*d.x+d.b,d.c);break;
        case 'function':assert.equal(d.a*d.x+d.b,d.y);break;
        case 'absolute':assert.equal(Math.abs(d.x1+d.b),d.c);assert.equal(Math.abs(d.x2+d.b),d.c);assert.notEqual(d.x1,d.x2);break;
        case 'percent':assert.equal(d.p*d.n/100,d.y);break;
        case 'slope':assert.equal((d.y2-d.y1)/(d.x2-d.x1),d.m);break;
        case 'fraction':{const [a,b='1']=q.answer.split('/');assert.equal(Number(a)*d.den,Number(b)*d.n);break;}
        case 'inequality':{
          assert.equal(d.a*d.x+d.b,d.c);
          const cmp=(x,sign,y)=>sign==='≤'?x<=y:x>=y;
          for(const x of [d.x-1,d.x,d.x+1])assert.equal(cmp(d.a*x+d.b,d.sign,d.c),cmp(x,d.result,d.x));
          break;
        }
        case 'proportion':assert.equal(d.total*d.m,d.y*d.n);break;
        case 'system':assert.equal(d.x+d.y,d.c);assert.equal(d.a*d.x-d.b*d.y,d.d);assert.notEqual(d.a+d.b,0);break;
        case 'quadratic':for(const x of [d.x1,d.x2])assert.equal(x*x+d.b*x+d.c,0);assert.notEqual(d.x1,d.x2);break;
        case 'triangle':assert.equal(d.area*2,d.base*d.height);break;
        case 'intercept':assert.equal(d.a*d.x+d.b,0);assert.equal(q.answer,'('+d.x+', 0) ve (0, '+d.b+')');break;
        case 'gcdlcm':{
          const divisors=Array.from({length:Math.min(d.a,d.b)},(_,i)=>i+1).filter(i=>d.a%i===0&&d.b%i===0);
          assert.equal(d.ebob,divisors.at(-1));assert.equal(d.ekok*d.ebob,d.a*d.b);assert.equal(d.ekok%d.a,0);assert.equal(d.ekok%d.b,0);break;
        }
        case 'powers':assert.equal(d.base**d.m*d.base**d.n,d.base**d.e);assert.equal(q.answer,d.base+'^'+d.e);break;
        case 'roots':assert.equal(d.k*d.k,d.n);assert.equal(d.y,(d.a+d.b)*Math.sqrt(d.n));assert.equal(Number(q.answer),d.y);break;
        case 'mean':{
          const [a,b='1']=q.answer.split('/').map(Number);assert.equal(a*d.values.length,b*d.values.reduce((x,y)=>x+y,0));break;
        }
        case 'probability':{
          const [a,b='1']=q.answer.split('/').map(Number);assert.equal(d.fav,[d.red,d.blue,d.green][d.target]);assert.equal(d.total,d.red+d.blue+d.green);assert.equal(a*d.total,b*d.fav);assert.ok(a>0&&a<b);break;
        }
        case 'rectangle':assert.equal(d.area,d.w*d.h);assert.equal(d.perimeter,2*(d.w+d.h));break;
        case 'pythagoras':assert.equal(d.a*d.a+d.b*d.b,d.c*d.c);assert.equal(q.answer,d.c+' cm');break;
        case 'sequence':assert.equal(d.y,d.a+(d.n-1)*d.d);assert.equal(Number(q.answer),d.y);break;
        default:assert.fail('Testi eksik konu: '+q.topic);
      }
      assert.ok(q.prompt && q.answer && q.solution);
    }
  }
});
test('Geçersiz girişler reddedilir',()=>{
  assert.throws(()=>generate({...config,selected:[]}));
  assert.throws(()=>generate({...config,selected:['constructor']}));
  assert.throws(()=>generate({...config,count:61}));
  assert.throws(()=>generate({...config,level:'wrong'}));
});

test('Tek konu, tüm seviyeler ve sınır soru sayıları',()=>{
  for(const topic of all)for(const level of ['easy','medium','hard'])for(const count of [1,60]){
    const qs=generate({selected:[topic],level,count,seed:'limit'});
    assert.equal(qs.length,count);
    assert.ok(qs.every(q=>q.topic===topic));
  }
});
test('Yinelenen konu seçimleri dağılımı bozmaz',()=>{
  const a=generate({...config,selected:['equation','slope','equation']});
  const b=generate({...config,selected:['equation','slope']});
  assert.deepEqual(a,b);
});
test('Negatif katsayı eşitsizlik yönünü ters çevirir',()=>{
  const qs=generate({...config,selected:['inequality']});
  assert.ok(qs.some(q=>q.data.a<0));
  for(const {data:d} of qs)assert.equal(d.sign===d.result,d.a>0);
});
