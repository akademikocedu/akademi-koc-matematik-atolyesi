'use strict';
const $=id=>document.getElementById(id);
const state={show:false,questions:[]};
Object.entries(MathWorkshop.topics).forEach(([id,name])=>{
  const label=document.createElement('label'), input=document.createElement('input');
  input.type='checkbox';input.value=id;input.name='topic';input.checked=['equation','function','absolute'].includes(id);
  label.append(input,document.createTextNode(name));$('topics').append(label);
});
function render(){
  const {questions}=state;
  $('paper-title').textContent=$('worksheet-title').value.trim()||'Matematik Alıştırmaları';
  $('questions').replaceChildren();$('answers').replaceChildren();
  questions.forEach(q=>{
    const li=document.createElement('li'), tag=document.createElement('span');
    tag.className='topic';tag.textContent=MathWorkshop.topics[q.topic];
    li.append(tag,document.createTextNode(q.prompt));$('questions').append(li);
    const answer=document.createElement('li'), strong=document.createElement('strong');strong.textContent=q.answer;
    answer.append(strong,document.createTextNode(q.solution));$('answers').append(answer);
  });
  $('summary').textContent=questions.length+' soru • Kod: '+state.seed;
  $('worksheet-meta').textContent='Sürüm: 0.2 • '+questions.length+' soru • '+state.level+' • Kod: '+state.seed+' • Konular: '+state.selected.map(t=>MathWorkshop.topics[t]).join(', ');
  $('answer-section').hidden=!state.show;
  $('solutions').setAttribute('aria-pressed',String(state.show));
  $('solutions').textContent=state.show?'Çözümleri gizle':'Çözümleri göster';
}
function generate(){
  try{
    const selected=Array.from(document.querySelectorAll('input[name=topic]:checked'),e=>e.value);
    const seed=$('seed').value.trim();
    if(!seed)throw new Error('Bir çalışma kodu girin.');
    state.questions=MathWorkshop.generate({selected,level:$('level').value,count:Number($('count').value),seed});state.seed=seed;state.selected=selected;state.level=$('level').selectedOptions[0].textContent;
    $('error').textContent='';render();
  }catch(e){$('error').textContent=e.message;}
}
$('settings').addEventListener('submit',event=>{event.preventDefault();generate();});
$('random').addEventListener('click',()=>{$('seed').value='AK-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,5).toUpperCase();generate();});
$('solutions').addEventListener('click',()=>{state.show=!state.show;render();});
$('select-all').addEventListener('click',()=>document.querySelectorAll('input[name=topic]').forEach(e=>e.checked=true));
$('clear-all').addEventListener('click',()=>document.querySelectorAll('input[name=topic]').forEach(e=>e.checked=false));
$('download').addEventListener('click',()=>{
  const title=$('paper-title').textContent;
  const lines=[title,$('worksheet-meta').textContent,'Ad Soyad: __________________','',...state.questions.map((q,i)=>(i+1)+'. '+q.prompt),''];
  if(state.show)lines.push('Çözüm anahtarı','',...state.questions.map((q,i)=>(i+1)+'. '+q.answer+' — '+q.solution));
  const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\n')],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='akademi-koc-calisma-kagidi.txt';document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});
$('print').addEventListener('click',()=>window.print());
generate();
