function overview(){
 const {overall,modality,type}=aleScores.data;
 const n=dataset.length;
 const numbers=[[n,'Total tasks'],[114,'Source recordings'],[keys.length,'Domains'],[caps.length,'Core capabilities']];
 $('#numbers').innerHTML=numbers.map(([v,label])=>'<div><strong data-n="'+v+'">'+v+'</strong><p>'+label+'</p></div>').join('');
 const bar=(groups,labels)=>'<div><p>'+groups.map((r,i)=>'<span><b>'+r.total+'</b> '+labels[i]+'</span>').join('')+'</p><div class="tickbar" aria-hidden="true" style="--n:'+n+'">'+groups.map((r,i)=>'<i style="flex:'+r.total+'"></i>').join('')+'</div></div>';
 $('#counts').innerHTML=bar(modality,['Audio only','With image','With video'])+bar(type,['Standard','Exploratory']);
 $('#counts').classList.add('seen');
}
const labEl=$('#hearing');
function drawCap(i){
state.cap=i;state.showSignal?.(i);labEl.dataset.quality=String(i);state.art++;
$('#capText').innerHTML='<h3>'+['Detect the <em>Unnoticeable.</em>','Track the <em>Overwhelming.</em>','Reconstruct the <em>Unseen.</em>'][i]+'</h3><p>'+explain[i]+'</p>';
$('#capNav').innerHTML=caps.map((c,k)=>'<div class="capOption '+(i===k?'current':'')+'"><button data-to="'+k+'" aria-pressed="'+(i===k)+'">'+c+'<small>'+aleScores.data.capability[k].total+'</small></button>'+(i!==k?'':'<ul>'+Object.keys(tags).filter(id=>+id[0]===k+1).map(key=>'<li><button data-tag="'+key+'">'+tags[key]+'</button><span>'+listOf(dataset,r=>r.tags.includes(key))+'</span></li>').join('')+'</ul>')+'</div>').join('');
const total=aleScores.data.capability[i].total;
$('#capCaption').innerHTML='<strong>'+total+'</strong> <span>of '+dataset.length+' tasks involve '+caps[i].toLowerCase()+'.</span>';
$('#capTry').textContent='Browse '+total+' tasks →';
$('#capTry').onclick=()=>jumpSearch('ability',String(i));
if($('.capOption.current ul'))$('#capText').append($('.capOption.current ul').cloneNode(true));
$$('[data-tag]').forEach(b=>b.onclick=()=>jumpSearch('ability',b.dataset.tag));
}

state.fraction=.84;
state.choose=k=>{
 if(k<0||k>=caps.length||k===state.cap)return;
 state.capGoal=k;drawCap(k);
};
const navCaps=$('#capNav');
navCaps.onclick=e=>{const btn=e.target.closest('[data-to]');if(!btn)return;const k=+btn.dataset.to;state.choose(k);navCaps.querySelector('[data-to="'+k+'"]').focus({preventScroll:true})};
navCaps.onkeydown=e=>{if(!e.target.matches('[data-to]'))return;const i=+e.target.dataset.to;const k=({ArrowDown:(i+1)%3,ArrowRight:(i+1)%3,ArrowUp:(i+2)%3,ArrowLeft:(i+2)%3,Home:0,End:2})[e.key];if(k===undefined)return;e.preventDefault();navCaps.querySelector('[data-to="'+k+'"]').click()};
const domainGallery=mountDomainGallery($('#domainScene'),$('#domainTrack'),$('#domainContent'));
function createGallery(){domainGallery.rebuild(dataset)}
function layoutGallery(){domainGallery.layout()}

function planJump(id){domainGallery.leaveFor(id)}
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)planJump(a.hash.slice(1))},true);
function go(id){planJump(id);$('#'+id).scrollIntoView({behavior:state.motion?'smooth':'instant',block:'start'})}
function jumpSearch(id,key){openLibrary({[id]:key})}
document.addEventListener('click',e=>{let b=e.target.closest('[data-task]');if(!b)return;let pool=dataset.filter(t=>[...activeSet].every(k=>t.caps.includes(k))).map(t=>t.i);openTask(+b.dataset.task,pool)});
// Exact capability combinations partition the 108 tasks. A mark opens its
// original task. Subskill views can repeat a task, counts always use IDs.
const plot=$('#plot'),tip=$('#tip'),dotsEl=$('#particles'),groupEl=$('#groups');
const fits=t=>[...activeSet].every(k=>t.caps.includes(k));
const groupElInput=$('#group');
function chooseSet(){
 const subset=dataset.filter(fits);
 $$('#summary .legend').forEach((el,i)=>el.setAttribute('aria-pressed',activeSet.has(i)));
 $('#clearCap').hidden=!activeSet.size;
 $('#matchList').textContent='Browse '+subset.length+(activeSet.size?' matching':'')+' tasks →';
 $('#matchList').disabled=!subset.length;
 arrange()
}
$('#matchList').onclick=()=>{openLibrary({caps:[...activeSet].sort().join(',')})};
function distribution(){
 const n=dataset.length,totals=[1,2,3].map(k=>dataset.filter(t=>t.caps.length===k).length),multi=totals[1]+totals[2];
 $('#summary').innerHTML='<div class="big">'+(multi*100/n).toFixed(1)+'<em>%</em></div><p>'+multi+' of '+n+' tasks involve at least two capabilities.</p>'+
 '<div class="scopeHeading">Filter by capability<button class="textlink" id="clearCap" hidden>Clear</button></div>'+
 '<div class="choices">'+caps.map((name,i)=>'<button class="legend" style="--color:var(--c'+i+')" aria-pressed="false"><i></i>'+name+'<b>'+dataset.filter(t=>t.caps.includes(i)).length+'</b></button>').join('')+'</div>';
 $$('#summary .legend').forEach((el,i)=>el.onclick=()=>{if(activeSet.has(i))activeSet.delete(i);else activeSet.add(i);chooseSet()});
 $('#clearCap').onclick=()=>{activeSet.clear();chooseSet();};
 tip.setAttribute('role','tooltip');
 $('#matchList').setAttribute('aria-live','polite');
 groupElInput.onchange=arrange;chooseSet()
}
function barsFor(mode){
 let list=[];
 function add(name,test,ink,short=name){
   const tasks=dataset.filter(test);
   if(tasks.length)list.push({name,short,tasks,ink,count:tasks.filter(fits).length});
 }
 if(!mode){
   const masks=[...new Set(dataset.map(t=>t.caps.join('')))];
   for(const mask of masks){
     const parts=[...mask].map(Number),n=parts.length;
     const name=n===3?'All three':n===1?caps[parts[0]]+' only':parts.map(k=>caps[k]).join(' + ');
     const ink=n===1?'var(--c'+parts[0]+')':'linear-gradient(to bottom,'+parts.map((k,j)=>'var(--c'+k+') '+(100*j/n)+'% '+(100*(j+1)/n)+'%').join(',')+')';
     add(name,t=>t.caps.join('')===mask,ink)
   }
 }else if(mode===1){
   const labels=['Physical sciences','Clinical medicine','Biology & food','Manufacturing','Architecture & Earth','Competitive sports','Games & puzzles','Music & acoustics','Language & HCI','Safety & forensics','Daily life'];
   keys.forEach((key,i)=>add(domains[key],t=>t.dom===key,'var(--c0)',labels[i]))
 }else if(mode===2){
   const labels=['Brief transients','Spatial differences','Timing differences','Acoustic differences','Masked signals','Long-range links','Multiple sources','Dense events','Physical reasoning','Domain knowledge','Behavior','Spatial layout'];
   Object.keys(tags).forEach((key,i)=>add(tags[key],t=>t.tags.includes(key),'var(--c'+(+key[0]-1)+')',labels[i]))
 }else{
   for(const exp of [false,true])add(exp?'Exploratory':'Standard',t=>t.exp===exp,exp?'var(--c1)':'var(--c0)')
 }
 return list.sort((a,b)=>b.tasks.length-a.tasks.length)
}
function arrange(){
 tip.hidden=true;
 const mode=groupElInput.selectedIndex,series=barsFor(mode),limit=Math.max(...series.map(r=>r.tasks.length));
 plot.dataset.mode=String(mode);
 const name=['Exact combination','Domain','Fine-grained capability','Task type'][mode];
 groupEl.innerHTML='<span>'+name+'</span><span>'+(activeSet.size?'Matching tasks':'Tasks')+'</span>';
 dotsEl.innerHTML=series.map((row,ix)=>{
  const slots=row.tasks.slice().sort((a,b)=>Number(fits(b))-Number(fits(a)));
  return '<div class="band'+(!row.count?' quiet':'')+'" style="--pigment:'+row.ink+'"><span class="bandName" title="'+esc(row.name)+'">'+esc(row.short)+'</span>'+
   '<div class="ruler" role="group" aria-label="'+esc(row.name)+'"><div style="width:'+(slots.length/limit*100)+'%">'+
   slots.map((t,i)=>'<button data-task="'+t.i+'" class="'+(fits(t)?'':'dim')+'" aria-label="'+esc(t.title)+'" '+(!fits(t)?'disabled':i?'tabindex="-1"':'')+'></button>').join('')+
   '</div></div><strong>'+row.count+'</strong></div>'
 }).join('');
 let caption=$('#chartNote');
 if(!caption){caption=document.createElement('p');caption.id='chartNote';dotsEl.after(caption)}
 const total=[1,2,3].map(k=>dataset.filter(t=>fits(t)&&t.caps.length===k).length);
 caption.innerHTML='<span>Each mark opens one task.</span>'+(mode===0?'<span>'+total[0]+' single &nbsp;·&nbsp; '+total[1]+' double &nbsp;·&nbsp; '+total[2]+' triple</span>':mode===2?'<span>Tasks can appear in several rows.</span>':'');
 for(const b of $$('#particles button:not(:disabled)')){
   const t=db[b.dataset.task];
   function show(){
    const r=plot.getBoundingClientRect(),u=b.getBoundingClientRect();
    tip.hidden=false;
    tip.innerHTML='<strong>'+esc(t.title)+'</strong><span>'+t.caps.map(i=>caps[i]).join(' · ')+'</span><small>'+esc(domains[t.dom])+'</small>';
    tip.style.left=clamp(u.left+u.width/2-r.left-tip.offsetWidth/2,0,r.width-tip.offsetWidth)+'px';
    tip.style.top=(u.top-r.top>tip.offsetHeight+8?u.top-r.top-tip.offsetHeight-6:u.bottom-r.top+6)+'px'
   }
   b.onmouseenter=b.onfocus=show;
   b.onmouseleave=b.onblur=b.onclick=()=>tip.hidden=true;
   b.onkeydown=e=>{
     if(e.key==='Escape'){tip.hidden=true;return}
     if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
     e.preventDefault();
     const row=[...b.parentElement.querySelectorAll('button:not(:disabled)')];
     const ix=e.key==='Home'?0:e.key==='End'?row.length-1:clamp(row.indexOf(b)+(e.key==='ArrowLeft'?-1:1),0,row.length-1);
     b.tabIndex=-1;row[ix].tabIndex=0;row[ix].focus();
   }
 }
}


function refresh(){overview();drawCap(state.cap);createGallery();distribution();protocol();state.art++}
let pending=false;
function scrollUpdate(){pending=false;
$('#progress').style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
layoutGallery()}
function queuePage(){if(!pending){pending=true;requestAnimationFrame(scrollUpdate)}}
addEventListener('scroll',queuePage,{passive:true});addEventListener('resize',queuePage);
refresh();mountPerformance($('#board'));planJump(location.hash.slice(1));queuePage();

// Initial fragment jumps can precede the final layout of the animated domain scene.
// Align only on a fresh visit. Leave browser history restoration and user scroll alone.
(()=>{
 const hash=location.hash,section=document.getElementById(hash.slice(1));
 if(!section||performance.getEntriesByType('navigation')[0]?.type==='back_forward')return;
 const cancel=new AbortController();
 for(const event of ['wheel','touchstart','pointerdown','keydown']){
   addEventListener(event,()=>cancel.abort(),{once:true,passive:true,signal:cancel.signal});
 }
 addEventListener('load',async()=>{
   await document.fonts.ready;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
     if(cancel.signal.aborted||location.hash!==hash||section.hidden)return;
     cancel.abort();
     const top=scrollY+section.getBoundingClientRect().top-navHeight()-1;
     window.scrollTo({top:Math.max(0,top),behavior:'instant'});
   }));
 },{once:true,signal:cancel.signal});
})();
