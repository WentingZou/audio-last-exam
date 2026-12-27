'use strict';
(()=>{
  const q=s=>document.querySelector(s),{data,models}=aleScores,snapshot=data.overall;
  const params=new URL(location.href).searchParams;
  function setTheme(dark){
    document.documentElement.toggleAttribute('data-dark',dark);
    q('#theme').setAttribute('aria-pressed',String(dark));
    q('#theme path').setAttribute('d',dark?'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0':'M20.6 14.2A9 9 0 0 1 9.8 3.4a9 9 0 1 0 10.8 10.8Z');
  }
  let dark=params.get('theme')==='dark';
  try{if(!params.has('theme'))dark=localStorage.getItem('ale-theme13')==='dark'}catch{}
  setTheme(dark);
  q('#theme').onclick=()=>{setTheme(!document.documentElement.hasAttribute('data-dark'));try{localStorage.setItem('ale-theme13',document.documentElement.hasAttribute('data-dark')?'dark':'light')}catch{}
    document.dispatchEvent(new Event('ale-theme'))};
  function menu(on){
    q('#nav').classList.toggle('open',on);
    q('#menu').setAttribute('aria-expanded',String(on));
    q('#menu').setAttribute('aria-label',on?'Close menu':'Open menu');
    q('#menu path').setAttribute('d',on?'M4 4l16 16M4 20 20 4':'M3 8h18M3 16h18');
  }
  q('#menu').onclick=()=>menu(!q('#nav').classList.contains('open'));
  document.addEventListener('click',e=>{if(!e.target.closest('#menu')&&q('#nav').classList.contains('open'))menu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&q('#nav').classList.contains('open')){menu(false);q('#menu').focus()}});
  const none=data.agreement[0],all=data.agreement[models.length],some=snapshot.n-none-all;
  q('#agreeText').textContent=`All nine runs passed ${all} tasks. On ${none} tasks, none of the runs gave a correct answer.`;
  const parts=[['None passed',none],['Some passed',some],['All nine passed',all]];
  q('#agreement').innerHTML=`<div class="agreeMarks" aria-hidden="true">${parts.map(([,n],i)=>`<span class="slice${i}" style="--total:${snapshot.n};--count:${n}"></span>`).join('')}</div>
     <figcaption>${parts.map(([label,n],i)=>`<span class="slice${i}"><i></i>${label} <strong>${n}</strong></span>`).join('')}</figcaption>`;
  q('#methodNotes').innerHTML='<p>These project results come from nine completed runs on 27 December 2026. We matched the runs from commit 3c8b6ae to the 108 retained task IDs in <a href="tasks.html">the current catalog</a>. These are not fresh runs on the new commit.</p>'+
    '<p>All 108 tasks carry equal weight. The task type view separates 19 standard tasks and 89 exploratory tasks. Missing answers count as failures. The incomplete max run is excluded.</p>'+
    '<p>Each task has one domain and one input modality. Capability tags overlap. For a comparison at equal effort, use the six high rows.</p>';

})();
