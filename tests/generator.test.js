const test=require('node:test');
const assert=require('node:assert/strict');
const {generate,topics}=require('../generator.js');
const all=Object.keys(topics);
const config={selected:all,level:'medium',count:60,seed:'AK-001'};
test('Aynı kod aynı soruları üretir',()=>assert.deepEqual(generate(config),generate(config)));
test('Farklı kod farklı soru dizisi üretir',()=>assert.notDeepEqual(generate(config),generate({...config,seed:'AK-002'})));
test('Doğru soru sayısı ve dengeli konu dağılımı',()=>{
  const qs=generate(config);assert.equal(qs.length,60);
  for(const topic of all)assert.equal(qs.filter(q=>q.topic===topic).length,10);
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
