const isEnglish=document.documentElement.lang==='en';const L=(ru,en)=>isEnglish?en:ru;const locale=isEnglish?'en-US':'ru-RU';
window.INITIAL_STATS={"checked":"2026-12-28T07:06:55.730161+00:00","stars":342,"forks":68,"watchers":15,"issues":44,"pulls":4,"releases":[{"tag":"v1.7.5","date":"2026-12-28T06:30:42Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.7.5","downloads":140,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.7.5/DynamicIsland.apk","size":3527917,"count":140}]},{"tag":"v1.7.4","date":"2026-12-06T23:41:53Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.7.4","downloads":20324,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.7.4/DynamicIsland.apk","size":3195514,"count":20324}]},{"tag":"v1.7.2","date":"2026-11-15T20:53:26Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.7.2","downloads":30609,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.7.2/DynamicIsland.apk","size":2822408,"count":30609}]},{"tag":"v1.7.1","date":"2026-11-15T20:13:28Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.7.1","downloads":248,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.7.1/DynamicIsland.apk","size":2822408,"count":248}]},{"tag":"v1.7.0","date":"2026-11-15T13:39:11Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.7.0","downloads":1911,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.7.0/DynamicIsland.apk","size":2822408,"count":1911}]},{"tag":"v1.6.5","date":"2026-10-28T10:02:39Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.6.5","downloads":25913,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.6.5/DynamicIsland.apk","size":2301356,"count":25913}]},{"tag":"v1.6.2","date":"2026-10-27T16:32:15Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.6.2","downloads":3299,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.6.2/DynamicIsland.apk","size":2280876,"count":3299}]},{"tag":"v1.6.1","date":"2026-10-25T07:01:26Z","url":"https://github.com/Arusaky/Dynamic-Island-/releases/tag/v1.6.1","downloads":3514,"apk":[{"name":"DynamicIsland.apk","download":"https://github.com/Arusaky/Dynamic-Island-/releases/download/v1.6.1/DynamicIsland.apk","size":2268532,"count":3514}]}],"latest":"v1.7.5","total":85958};window.GALLERY_DATA={"di":[["di175-player.webp",L("Плеер · 1.7.5","Player · 1.7.5")],[L("di175-appearance-ru.webp","di175-appearance-en.webp"),L("Сводка и фонарик · 1.7.5","Brief and flashlight · 1.7.5")],[L("di175-live-ru.webp","di175-live-en.webp"),L("Живые активности · 1.7.5","Live activities · 1.7.5")]],"fos":[["site-jpg-1.jpg",L("Blush edition · светлая","Blush edition · light")],["site-jpg-2.jpg",L("Berry Night · тёмная","Berry Night · dark")]]};let statsData=window.INITIAL_STATS,sortMode='new',selected=statsData.latest;const galleryData=window.GALLERY_DATA;const fmt=n=>Number(n).toLocaleString(locale);const safe=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');const date=s=>new Date(s).toLocaleDateString(locale,{year:'numeric',month:'short',day:'numeric',timeZone:'Europe/Moscow'});const dt=s=>new Date(s).toLocaleString(locale,{timeZone:'Europe/Moscow',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const routes=new Set(['home','projects','dynamic-island','femboy-os','stats','development','archive','about','contact','join','privacy','app-privacy','terms','licenses']);function route(){let r=location.hash.slice(1)||'home';if(!routes.has(r))r='home';document.querySelectorAll('main[data-page]').forEach(x=>x.hidden=x.dataset.page!==r);document.querySelectorAll('.navlinks a,.nav-join,.legal-nav a').forEach(x=>{let href=x.getAttribute('href');if(href==='#'+r||(href==='#projects'&&['dynamic-island','femboy-os'].includes(r)))x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});window.scrollTo({top:0,behavior:'instant'});}addEventListener('hashchange',route);route();
let saved=null;const media=matchMedia('(prefers-color-scheme: dark)');try{saved=localStorage.getItem('arusaky-studio-theme')}catch(e){}function setTheme(theme,persist){const dark=theme==='dark';document.body.classList.toggle('dark',dark);document.body.classList.toggle('light',!dark);document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===theme)));if(persist){saved=theme;try{localStorage.setItem('arusaky-studio-theme',theme)}catch(e){}}}setTheme(saved==='light'||saved==='dark'?saved:media.matches?'dark':'light',false);media.addEventListener('change',e=>{if(!saved)setTheme(e.matches?'dark':'light',false)});
let filter='all';function applyFilter(){let q=document.getElementById('project-search').value.trim().toLowerCase(),count=0;document.querySelectorAll('[data-page="projects"] .project').forEach(x=>{let show=(filter==='all'||x.dataset.state===filter)&&x.textContent.toLowerCase().includes(q);x.hidden=!show;if(show)count++});document.getElementById('filter-status').textContent=L("Найдено: ","Found: ")+count;}
document.getElementById('project-search').addEventListener('input',applyFilter);
function showRelease(){let r=statsData.releases.find(x=>x.tag===selected)||statsData.releases[0];if(!r)return;selected=r.tag;let a=r.apk?.[0];let share=statsData.total?Math.round(r.downloads/statsData.total*1000)/10:0;document.getElementById('release-detail').innerHTML='<span class="version-tag">'+safe(r.tag)+(r.tag===statsData.latest?L(" · последняя"," · latest"):'')+'</span><div class="big">'+fmt(r.downloads)+'</div><div class="details-label">'+L("Скачивания APK этой версии","APK downloads for this version")+'</div><div class="divider"></div><div class="fine">'+L("Опубликовано: ","Published: ")+''+date(r.date)+'<br>'+L("Доля всех скачиваний: ","Share of all downloads: ")+''+share.toLocaleString(locale)+'%'+(a?'<br>'+L("Размер APK: ","APK size: ")+''+(a.size/1024/1024).toFixed(2)+L(" МБ"," MB"):'')+'</div><a href="'+safe(r.url)+'">'+L("Открыть релиз ↗","Open release ↗")+'</a>'+(a?'<a href="'+safe(a.download)+'">'+L("Скачать APK этой версии ↓","Download this APK ↓")+'</a>':'');}
function updateStats(){document.querySelectorAll('[data-kpi]').forEach(e=>{let k=e.dataset.kpi,v=k==='releaseCount'?statsData.releases.length:statsData[k];e.textContent=typeof(v)==='number'?fmt(v):v});document.querySelectorAll('[data-latest]').forEach(e=>e.textContent=statsData.latest);document.getElementById('stats-date').textContent=L("Снимок: ","Snapshot: ")+dt(statsData.checked)+L(" МСК"," MSK");let sorted=[...statsData.releases].sort((a,b)=>sortMode==='popular'?b.downloads-a.downloads:new Date(b.date)-new Date(a.date)),max=Math.max(1,...sorted.map(x=>x.downloads));document.getElementById('release-bars').innerHTML=sorted.map(r=>'<button class="bar-row" data-release="'+safe(r.tag)+'" aria-pressed="'+(r.tag===selected)+'"><b>'+safe(r.tag)+'</b><span class="bar-track"><span class="bar-fill" style="display:block;width:'+Math.max(1,r.downloads/max*100)+'%"></span></span><span class="value">'+fmt(r.downloads)+'</span></button>').join('');document.getElementById('release-table').innerHTML=sorted.map(r=>'<tr><td><b>'+safe(r.tag)+'</b></td><td>'+date(r.date)+'</td><td>'+fmt(r.downloads)+'</td><td><a href="'+safe(r.url)+'">'+L("Открыть ↗","Open ↗")+'</a></td></tr>').join('');document.getElementById('latest-release-list').innerHTML=[...statsData.releases].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,3).map(r=>'<div class="release-line"><span class="tagval">'+safe(r.tag)+'</span><span class="reldate">'+date(r.date)+' • '+fmt(r.downloads)+''+L(" загрузок"," downloads")+'</span><a href="'+safe(r.url)+'">'+L("Релиз ↗","Release ↗")+'</a></div>').join('');showRelease();}
function setSort(mode){sortMode=mode;document.querySelectorAll('[data-sort]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.sort===mode)));updateStats()}
async function refresh(){let btn=document.getElementById('refresh-stats'),status=document.getElementById('refresh-status');btn.disabled=true;btn.textContent=L("Обновляю…","Refreshing…");status.textContent=L("Запрашиваю открытые данные GitHub…","Requesting public GitHub data…");const api='https://api.github.com/repos/Arusaky/Dynamic-Island-';try{const get=async(path,paged=false)=>{let url=api+path,items=[];for(let page=0;url&&page<100;page++){const res=await fetch(url,{cache:'no-store'});if(!res.ok)throw Error('GitHub API '+res.status);const data=await res.json();if(!paged)return data;if(!Array.isArray(data))throw Error('Invalid response');items.push(...data);const next=(res.headers.get('Link')||'').match(/<([^>]+)>; rel="next"/);url=next?next[1]:null;}if(url)throw Error('Too many pages');return items;};let [r,all,latest,issues,pulls]=await Promise.all([get(''),get('/releases?per_page=100',true),get('/releases/latest'),get('/issues?state=open&per_page=100',true),get('/pulls?state=open&per_page=100',true)]);if(!Array.isArray(all)||!Array.isArray(issues)||!Array.isArray(pulls))throw Error('Invalid response');let releases=all.filter(a=>!a.draft&&!a.prerelease&&a.assets.some(x=>x.name.toLowerCase().endsWith('.apk'))).map(a=>({tag:a.tag_name,date:a.published_at,url:a.html_url,downloads:a.assets.filter(x=>x.name.toLowerCase().endsWith('.apk')).reduce((n,x)=>n+x.download_count,0),apk:a.assets.filter(x=>x.name.toLowerCase().endsWith('.apk')).map(x=>({name:x.name,download:x.browser_download_url,size:x.size,count:x.download_count}))}));statsData={checked:new Date().toISOString(),stars:r.stargazers_count,forks:r.forks_count,watchers:r.subscribers_count,issues:issues.filter(x=>!x.pull_request).length,pulls:pulls.length,releases,latest:latest.tag_name,total:releases.reduce((n,x)=>n+x.downloads,0)};if(!releases.some(x=>x.tag===selected))selected=statsData.latest;updateStats();status.textContent=L("Данные обновлены. Источник: открытый GitHub API.","Data updated. Source: public GitHub API.");}catch(err){status.textContent=L("Не удалось обновить GitHub API. Оставлен последний сохранённый снимок, цифры не изменены.","Could not refresh the GitHub API. The last saved snapshot is unchanged.");}finally{btn.disabled=false;btn.textContent=L("↻ Обновить данные","↻ Refresh data")}}
document.getElementById('refresh-stats').addEventListener('click',refresh);
document.addEventListener('click',e=>{let b=e.target.closest('button,a');if(!b)return;if(b.dataset.theme)setTheme(b.dataset.theme,true);if(b.dataset.filter){filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.filter===filter)));applyFilter()}if(b.dataset.sort)setSort(b.dataset.sort);if(b.dataset.release){selected=b.dataset.release;updateStats()}if(b.dataset.slide!==undefined){let g=b.closest('[data-gallery]'),i=Number(b.dataset.slide),d=galleryData[g.dataset.gallery][i];g.querySelector('img[data-gallery-image]').src=d[0];g.querySelector('img[data-gallery-image]').alt=d[1];g.querySelector('figcaption').textContent=d[1];g.querySelectorAll('[data-slide]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}if(b.dataset.scroll){e.preventDefault();document.getElementById(b.dataset.scroll).scrollIntoView({behavior:'smooth'})}});
updateStats();applyFilter();

;
(function(){const meter=document.querySelector(".scroll-meter"),top=document.querySelector(".back-top");function scroll(){const h=document.documentElement.scrollHeight-innerHeight;meter.style.width=(h>0?Math.max(0,Math.min(100,scrollY/h*100)):0)+"%";top.classList.toggle("visible",scrollY>850)}function changed(){const page=document.querySelector("main[data-page]:not([hidden])");if(page){meter.classList.toggle("product",page.dataset.page==="dynamic-island");if(!matchMedia("(prefers-reduced-motion: reduce)").matches){page.classList.remove("route-enter");void page.offsetWidth;page.classList.add("route-enter")}}scroll()}addEventListener("scroll",scroll,{passive:true});addEventListener("resize",scroll);addEventListener("hashchange",()=>requestAnimationFrame(changed));top.addEventListener("click",()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));changed()})();
;
(function(){const list=document.querySelector('.archive-list'),sel=document.querySelector('#archive-sort');sel.addEventListener('change',()=>{let rows=Array.from(list.children);rows.sort((a,b)=>{let x=a.querySelector('time').dateTime.localeCompare(b.querySelector('time').dateTime);return sel.value==='old'?x:-x});rows.forEach(x=>list.append(x))});document.querySelectorAll('[data-archive-jump]').forEach(a=>a.addEventListener('click',()=>{setTimeout(()=>{let d=document.getElementById('archive-'+a.dataset.archiveJump);d.open=true;d.scrollIntoView({block:'start'});},100)}));})();
;
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.19,.81,.26,1)';
  const q = (s, root=document) => root.querySelector(s);
  const qa = (s, root=document) => Array.from(root.querySelectorAll(s));
  if (!Element.prototype.animate || !window.IntersectionObserver) return;
  document.body.classList.add('motion-ready');
  let observer, tiltObserver, currentPage, epoch=0;
  let animations=new Set(), pending=new Set(), seen=new WeakSet(), tilted=new WeakSet();
  function track(a){animations.add(a);a.finished.catch(()=>{}).finally(()=>animations.delete(a));return a;}
  function animate(el,frames,options){if(!el||reduce.matches)return;return track(el.animate(frames,{duration:650,easing:ease,...options}));}
  function rise(el,delay=0,distance=30,duration=840){if(!el)return;el.classList.remove('motion-pending');pending.delete(el);seen.add(el);animate(el,[{opacity:0,transform:`translateY(${distance}px)`},{opacity:1,transform:'none'}],{duration,delay,fill:'backwards'});}
  function clear(){observer?.disconnect();tiltObserver?.disconnect();for(const el of pending)el.classList.remove('motion-pending');pending.clear();for(const a of animations) a.cancel();animations.clear();}
  const revealSelectors='.home-stats .metric,.home-stats .shell > a,.sec-line,.project .copy,.history-head,.history-grid > div,.about .shell > div,.about .shell > p,.contact .shell > div,.page-head .crumb,.page-head .eyebrow,.page-head h1,.page-head p,.tool-row,.detail-card,.detail-image,.info-card,.di-hero > div,.di-summary .di-kpi,.di-nav,.di-section > .eyebrow,.di-section > h2,.di-section > .di-descr,.di-feature,.all-features,.gallery,.di-update,.di-stepgrid > *, .di-section > details,.di-section > .di-tablewrap,.kpi,.chart-row > *, .table-scroll,.feed-entry,.archive-item,.archive-filter,.history-meta,.history-link';
  function active(){return q('main[data-page]:not([hidden])');}
  function startPage(){
    epoch++;clear();const next=active();if(next!==currentPage){seen=new WeakSet();tilted=new WeakSet();}currentPage=next;if(!currentPage||reduce.matches)return;
    const page=currentPage;
    const isHome=page.dataset.page==='home';
    if(isHome){
      const copy=q('.hero-copy',page);
      const pieces=copy?Array.from(copy.children):[];
      pieces.forEach((el,i)=>rise(el,70+i*90,i===1?20:24,i===1?960:820));
      const ident=q('.corp-identity',page);
      animate(ident,[{opacity:0,transform:'translateX(20px) scale(.98)'},{opacity:1,transform:'none'}],{duration:1060,delay:150,fill:'backwards'});
      const mark=q('.corp-identity .hero-mark img',page);
      animate(mark,[{opacity:0},{opacity:1}],{duration:700,delay:180,fill:'backwards'});
    }
    const items=qa(revealSelectors,page).filter(el=>!el.closest('[hidden]')&&!el.closest('details:not([open]) .archive-content'));
    // Animate the first screen immediately; reveal later blocks as they approach.
    observer=new IntersectionObserver(entries=>{
      entries.filter(e=>e.isIntersecting).forEach((e,i)=>{
        const el=e.target;observer.unobserve(el);rise(el,Math.min(i,5)*65);
      });
    },{rootMargin:'0px 0px -7% 0px',threshold:.01});
    let first=0;
    for(const el of items){
      if(seen.has(el))continue;const r=el.getBoundingClientRect();if(r.height===0)continue;
      if(r.top<innerHeight*.9)rise(el,Math.min(first++,5)*65,20,720);
      else{el.classList.add('motion-pending');pending.add(el);observer.observe(el);}
    }
    // Perspective settles once when a large preview enters the viewport. No continuous parallax.
    const previews=qa('.project-top,.di-hero .hero-visual,.detail-image',page).filter(el=>!el.closest('[hidden]'));
    tiltObserver=new IntersectionObserver(entries=>{
      entries.filter(e=>e.isIntersecting).forEach((e,i)=>{
        const el=e.target;tiltObserver.unobserve(el);if(tilted.has(el))return;tilted.add(el);
        animate(el,[{opacity:.3,transform:'translateY(22px) scale(.99)'},{opacity:1,transform:'none'}],{duration:1050,delay:i*65,fill:'backwards'});
      });
    },{rootMargin:'0px 0px -5% 0px',threshold:.06});
    for(const el of previews)if(!tilted.has(el))tiltObserver.observe(el);
  }
  // Seamless trajectory of the current route indicator.
  const nav=q('.navlinks');
  const marker=document.createElement('span');marker.className='motion-nav-marker';marker.setAttribute('aria-hidden','true');nav.append(marker);
  function navMark(jump=false){
    const active=q('a[aria-current=page]',nav);const sel=active?.closest('.nav-group')?.querySelector('.nav-trigger')||active;
    if(!sel||!sel.offsetWidth||matchMedia('(max-width:1000px)').matches){marker.style.opacity=0;return;}
    if(jump)marker.style.transition='none';
    marker.style.transform='translateX('+(sel.getBoundingClientRect().left-nav.getBoundingClientRect().left+nav.scrollLeft)+'px)';marker.style.width=sel.offsetWidth+'px';marker.style.opacity=1;
    if(jump){marker.offsetWidth;marker.style.transition='';}
  }
  function pageChanged(){requestAnimationFrame(()=>{startPage();navMark();});}
  addEventListener('hashchange',pageChanged);
  addEventListener('resize',()=>{navMark(true);positionPills(true);},{passive:true});
  // Subtle travelling selection frame for filter and theme controls.
  const pillBoxes=qa('.theme-picker,.tool-row .seg,.chart-row .seg');
  const markers=pillBoxes.map(box=>{box.classList.add('motion-pillbox');const mark=document.createElement('span');mark.className='motion-pill-marker';mark.setAttribute('aria-hidden','true');box.append(mark);return {box,mark};});
  function positionPills(jump=false){for(const {box,mark} of markers){const selected=q('button[aria-pressed=true]',box);if(!selected||!selected.offsetWidth){mark.style.opacity=0;continue;}if(jump)mark.style.transition='none';mark.style.transform=`translate(${selected.offsetLeft}px,${selected.offsetTop}px)`;mark.style.width=selected.offsetWidth+'px';mark.style.height=selected.offsetHeight+'px';mark.style.opacity=1;if(jump){mark.offsetWidth;mark.style.transition='';}}}
  const look=new MutationObserver(()=>{navMark();positionPills();});
  look.observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-current','aria-pressed']});
  addEventListener('hashchange',()=>requestAnimationFrame(()=>positionPills(true)));
  // Hover light only on the active preview; no global mouse loop.
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    for(const card of qa('.project-top,.di-feature')){
      card.classList.add('motion-glow-wrap'); const glow=document.createElement('span');glow.className='motion-glow';glow.setAttribute('aria-hidden','true');card.append(glow);

    }
  }
  // Gallery changes use a quick fade-in; never hold up real content or button actions.
  const slides=new MutationObserver(changes=>{
    for(const ch of changes){const img=ch.target;if(!img.closest('[hidden]'))animate(img,[{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:440});}
  });
  for(const img of qa('[data-gallery-image]'))slides.observe(img,{attributes:true,attributeFilter:['src']});
  // Detail reveal (native accordions still behave normally).
  for(const detail of qa('details'))detail.addEventListener('toggle',()=>{if(detail.open&&!detail.closest('[hidden]')){const rest=Array.from(detail.children).filter(el=>el.tagName!=='SUMMARY');rest.forEach((el,i)=>rise(el,i*35,12,460));}});
  // Theme changes never animate page geometry, just a light transition of the brand panel.
  let themeTimer;
  for(const btn of qa('[data-theme]'))btn.addEventListener('click',()=>{if(reduce.matches)return;document.body.classList.add('theme-change');clearTimeout(themeTimer);themeTimer=setTimeout(()=>document.body.classList.remove('theme-change'),520);const ident=q('.corp-identity');if(ident&&!ident.closest('[hidden]'))animate(ident,[{opacity:.72},{opacity:1}],{duration:380});});
  // A filtered project reappears with the same gentle motion.
  const projectFilter=new MutationObserver(changes=>{for(const ch of changes){const el=ch.target;if(el.matches('[data-page=projects] .project')&&!el.hidden&&!el.closest('main[hidden]')){rise(q('.copy',el),20,15,440);animate(q('.project-top',el),[{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:490});}}});
  for(const el of qa('[data-page=projects] .project'))projectFilter.observe(el,{attributes:true,attributeFilter:['hidden']});
  reduce.addEventListener('change',()=>{if(reduce.matches)clear();else startPage();navMark(true);positionPills(true);});
  // No invisibility when navigating via keyboard to an offscreen control.
  document.addEventListener('focusin',e=>{const target=e.target.closest('.motion-pending');if(target){observer?.unobserve(target);target.classList.remove('motion-pending');pending.delete(target);seen.add(target);}});
  requestAnimationFrame(()=>{startPage();navMark(true);positionPills(true);});
})();

;
(()=>{
 const root=document.body, target=document.querySelector('.corp-identity'), button=document.querySelector('.living-control');
 if(!target||!button)return;
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=false;try{paused=localStorage.getItem('arusaky-ambient-paused')==='1'}catch{}
 const update=()=>{root.classList.toggle('living-paused',paused||preference.matches||document.hidden);button.setAttribute('aria-pressed',String(paused));button.title=paused?L("Включить фоновое движение","Resume ambient motion"):L("Приостановить фоновое движение","Pause ambient motion");button.setAttribute('aria-label',button.title)};
 button.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('arusaky-ambient-paused',paused?'1':'0')}catch{};update()});
 preference.addEventListener('change',update);document.addEventListener('visibilitychange',update);
 // Retain original CSS ambient clocks, but no pointermove loop or rewriting SVG styles.
 if(window.IntersectionObserver){
   const watch=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('living-visible',e.isIntersecting)},{threshold:.04});
   watch.observe(target);
   for(const el of document.querySelectorAll('.home-stats,.corp-history,.page-head')){el.classList.add('in-view-signal');watch.observe(el)}
   for(const el of document.querySelectorAll('.status'))watch.observe(el);
 }else target.classList.add('living-visible');
 update();
})();

/* Femboy OS: hand-selected concept screens; independent of the site's theme setting. */
(() => {
  const section = document.getElementById('femboy-mockups');
  if (!section) return;
  const grid = section.querySelector('.fos-concept-grid');
  const cards = [...grid.querySelectorAll('.fos-concept')];
  if (!cards.length) return;
  const titles = cards.map(c => c.querySelector('h3').textContent);
  const names = ['Blush','Berry Night',L("Оформление","Appearance"),L("Обои","Wallpapers"),L("Персонажи","Characters"),L("Запуск и управление","Launcher & controls"),L("Файлы","Files"),L("Заметки и терминал","Notes & terminal"),L("Музыка","Music"),L("Календарь","Calendar"),L("Галерея","Gallery"),L("Браузер","Browser")];
  const groups = [
    {name:L("Рабочий стол","Desktop"),indices:[0,1,5]},
    {name:L("Персонализация","Personalization"),indices:[2,3,4]},
    {name:L("Приложения","Apps"),indices:[6,7,8,9,10,11]}
  ];
  const panel = document.createElement('div');
  panel.className = 'fos-viewer';
  const display = document.createElement('div');
  display.className = 'fos-display';
  grid.before(panel);
  panel.append(display);
  display.append(grid);
  const nav = document.createElement('div');
  nav.className = 'fos-view-nav';
  nav.innerHTML = '<button type="button" class="fos-nav-btn" data-fos-prev aria-label="'+L("Назад: предыдущий макет","Previous mockup")+'">← <span>'+L("Назад","Previous")+'</span></button><span class="fos-slide-count" aria-live="polite" aria-atomic="true"></span><button type="button" class="fos-nav-btn" data-fos-next aria-label="'+L("Далее: следующий макет","Next mockup")+'"><span>'+L("Далее","Next")+'</span> →</button>';
  display.append(nav);
  const options = document.createElement('div');
  options.className = 'fos-options';
  options.innerHTML = '<h3>'+L("Выбрать экран","Choose a screen")+'</h3><p>'+L("Переключай макеты и изучай детали интерфейса.","Switch mockups to explore the interface.")+'</p>';
  panel.append(options);
  const buttons = [];
  groups.forEach(group => {
    const groupRoot = document.createElement('div');
    groupRoot.className = 'fos-option-group';
    const label = document.createElement('div');
    label.className = 'fos-option-label';
    label.textContent = group.name;
    groupRoot.append(label);
    const list = document.createElement('div');
    list.className = 'fos-option-list';
    list.setAttribute('role','group');
    list.setAttribute('aria-label',group.name);
    groupRoot.append(list);
    group.indices.forEach(i => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fos-pick';
      btn.dataset.fosPick = i;
      btn.setAttribute('aria-pressed','false');
      btn.setAttribute('aria-label',names[i]===titles[i]?titles[i]:names[i]+': '+titles[i]);
      btn.textContent = names[i];
      list.append(btn);
      buttons[i] = btn;
    });
    options.append(groupRoot);
  });
  let initial=0;
  try {const saved=Number(sessionStorage.getItem('arusaky-fos-selection'));if(Number.isInteger(saved)&&saved>=0&&saved<cards.length)initial=saved;}catch{}
  let current = initial, pending = initial, serial = 0, animation = null;
  const count = nav.querySelector('.fos-slide-count');
  const prev = nav.querySelector('[data-fos-prev]');
  const next = nav.querySelector('[data-fos-next]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = i => (i + cards.length) % cards.length;
  const prepare = i => {
    const img = cards[wrap(i)].querySelector('img');
    img.loading = 'eager';
    return img.decode().catch(() => {});
  };
  function render(i, animate) {
    animation?.cancel();
    cards.forEach((card,j) => {card.hidden = i !== j;});
    buttons.forEach((button,j) => button.setAttribute('aria-pressed',String(j===i)));
    count.textContent = String(i+1).padStart(2,'0') + ' / ' + String(cards.length).padStart(2,'0');
    count.setAttribute('aria-label', (i+1) + L(" из "," of ") + cards.length + ': ' + titles[i]);
    current = i;
    try{sessionStorage.setItem('arusaky-fos-selection',String(i))}catch{}
    if (animate && !motion.matches) {
      animation = cards[i].animate([{opacity:0.2,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
    // Neighbouring full-size images are decoded before likely next/previous selections.
    prepare(i+1);
    prepare(i-1);
  }
  async function select(i) {
    i = wrap(i);
    pending = i;
    const token = ++serial;
    if (i===current) return;
    await prepare(i);
    if (token!==serial) return;
    render(i,true);
  }
  buttons.forEach((button,i) => button.addEventListener('click',()=>select(i)));
  prev.addEventListener('click',()=>select(pending-1));
  next.addEventListener('click',()=>select(pending+1));
  panel.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key) || !e.target.closest('button')) return;
    e.preventDefault();
    select(pending+(e.key==='ArrowLeft'?-1:1));
  });
  panel.classList.add('fos-enhanced');
  render(initial,false);
})();

function updateLanguageLinks(){
  document.querySelectorAll('[data-language]').forEach(a=>{
    const url=new URL(a.dataset.language==='en'?'en.html':'index.html',location.href);
    url.searchParams.set('lang',a.dataset.language);
    url.searchParams.set('v','header-controls-2');
    url.hash=location.hash;
    a.href=url.href;
  });
}
addEventListener('hashchange',updateLanguageLinks);
updateLanguageLinks();

// Focus the current page heading when a keyboard user chooses Skip to content.
const skipContent=document.querySelector('.skip-to-content');if(skipContent)skipContent.addEventListener('click',()=>{const main=document.querySelector('main[data-page]:not([hidden])');if(!main)return;const target=main.querySelector('h1,h2')||main;target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'instant'});});

;(()=>{const root=document.querySelector('.contact-chooser');if(!root)return;const buttons=[...root.querySelectorAll('[data-contact-choice]')],panels=[...root.querySelectorAll('[data-contact-route]')],hint=root.querySelector('[data-contact-hint]');root.addEventListener('click',e=>{const b=e.target.closest('[data-contact-choice]');if(!b||!root.contains(b))return;const wasOpen=b.getAttribute('aria-expanded')==='true',id=wasOpen?null:b.dataset.contactChoice;buttons.forEach(x=>x.setAttribute('aria-expanded',String(x.dataset.contactChoice===id)));panels.forEach(x=>x.hidden=x.dataset.contactRoute!==id);hint.hidden=id!==null;if(id!==null&&matchMedia('(max-width:720px)').matches)requestAnimationFrame(()=>root.querySelector('[data-contact-route="'+id+'"]').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'}))})})();

// Accessible grouped navigation, including touch-friendly mobile menu.
;(()=>{const header=document.querySelector('.nav-recruit');if(!header)return;const nav=header.querySelector('.navlinks'),toggle=header.querySelector('.nav-menu-toggle'),groups=[...header.querySelectorAll('.nav-group')],narrow=matchMedia('(max-width:1000px)');
function closeGroups(except){groups.forEach(g=>{if(g===except)return;g.querySelector('.nav-trigger').setAttribute('aria-expanded','false');g.querySelector('.nav-dropdown').hidden=true;});}
function mobile(open){header.classList.toggle('nav-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?L('Закрыть меню','Close menu'):L('Открыть меню','Open menu'));if(!open)closeGroups();}
header.addEventListener('click',e=>{const b=e.target.closest('.nav-trigger');if(b){const g=b.closest('.nav-group'),was=b.getAttribute('aria-expanded')==='true';closeGroups();if(!was){b.setAttribute('aria-expanded','true');g.querySelector('.nav-dropdown').hidden=false;}return;}if(e.target.closest('.nav-menu-toggle')){mobile(toggle.getAttribute('aria-expanded')!=='true');return;}if(e.target.closest('.navlinks a,.nav-join,.brand'))mobile(false);});
document.addEventListener('click',e=>{if(!header.contains(e.target))mobile(false);});document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const open=groups.find(g=>g.querySelector('.nav-trigger').getAttribute('aria-expanded')==='true');if(open){closeGroups();open.querySelector('.nav-trigger').focus();}else if(header.classList.contains('nav-open')){mobile(false);toggle.focus();}});addEventListener('hashchange',()=>mobile(false));narrow.addEventListener('change',()=>mobile(false));})();
