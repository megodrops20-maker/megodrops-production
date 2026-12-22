(()=>{
const d=document,h=d.documentElement,hd=d.querySelector('.hd'),hero=d.querySelector('.hero')||d.body;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// intro
const intro=d.querySelector('.intro');
const start=()=>{hero.classList.add('go')};
if(!intro||h.classList.contains('seen')||reduce){intro&&intro.remove();start()}
else{const c=intro.querySelector('.ic');let n=0;const t0=performance.now();
  const tick=now=>{n=Math.min(100,Math.round((now-t0)/6));c.textContent=String(n).padStart(3,'0');if(n<100)requestAnimationFrame(tick)};requestAnimationFrame(tick);
  setTimeout(()=>{intro.classList.add('done');start();try{sessionStorage.setItem('mp-intro','1')}catch(e){}setTimeout(()=>intro.remove(),800)},650)}
// smooth scroll
let lenis=null;
if(!reduce&&window.Lenis){lenis=new Lenis({lerp:.095,wheelMultiplier:1});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
d.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const el=id.length>1&&d.querySelector(id);if(!el)return;e.preventDefault();
  const p=a.dataset.p;if(p!=null){const s=d.querySelector('#qf select');if(s)s.value=p}
  if(lenis)lenis.scrollTo(el,{offset:id==='#qf'?-110:-70,duration:1.4});else el.scrollIntoView({behavior:'smooth'});if(id==='#qf')setTimeout(()=>{const n=el.querySelector('input');n&&n.focus({preventScroll:true})},1500);history.replaceState(null,'',id)}));
// menu / language
const p0=new URLSearchParams(location.search).get('p');if(p0!=null){const s=d.querySelector('#qf select');if(s)s.value=p0}
const mb=d.querySelector('.mb'),nav=d.getElementById('nav'),lang=d.querySelector('.lang');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('o');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('o');mb.setAttribute('aria-expanded',false)}});
lang.querySelector('.lb').addEventListener('click',e=>{e.stopPropagation();const o=lang.classList.toggle('o');e.currentTarget.setAttribute('aria-expanded',o)});
d.addEventListener('click',()=>lang.classList.remove('o'));addEventListener('scroll',()=>{if(lang.classList.contains('o')){lang.classList.remove('o');lang.querySelector('.lb').setAttribute('aria-expanded',false)}},{passive:true});
d.querySelectorAll('.lm a,.fl a').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('mp-lang',a.getAttribute('lang'))}catch(e){}}));
// split headings into words (keeps <em>)
d.querySelectorAll('.sp').forEach(el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(d.createTextNode(w));return}const o=d.createElement('span');o.className='w';const s=d.createElement('span');s.style.setProperty('--i',i++);s.textContent=w;o.appendChild(s);f.appendChild(o)});c.replaceWith(f)}else walk(c)})};walk(el)});
// reveals
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('iv');io.unobserve(x.target)}}),{rootMargin:'0px 0px -10% 0px',threshold:.05});
d.querySelectorAll('.rv,.sp').forEach(el=>io.observe(el));
// production list: active row swaps the framed image
const caps=[...d.querySelectorAll('.cap')],imgs=[...d.querySelectorAll('.frame img')],fc=d.querySelector('.fc');
const setCap=i=>{caps.forEach((c,k)=>c.classList.toggle('on',k===i));imgs.forEach((m,k)=>m.classList.toggle('on',k===i));if(fc)fc.textContent=String(i+1).padStart(2,'0')+' / 08'};
const io2=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)setCap(+x.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});
caps.forEach(c=>{io2.observe(c);c.addEventListener('mouseenter',()=>setCap(+c.dataset.i))});setCap(0);
// scroll-linked motion
if(reduce)return;
const hiw=d.querySelector('.hiw'),himg=hiw&&hiw.querySelector('img'),bimg=d.querySelector('.bimg'),bi=bimg&&bimg.querySelector('img'),steps=d.querySelector('.steps');
let vh=innerHeight,tw=0,last=0,tick=false;
const measure=()=>{vh=innerHeight};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const frame=()=>{tick=false;const y=scrollY;
  hd.classList.toggle('s',y>20);hd.classList.toggle('hide',y>last&&y>500&&!nav.classList.contains('o'));last=y;
  let r;if(hiw){r=hiw.getBoundingClientRect();}if(hiw&&r.bottom>0&&r.top<vh){const p=cl((vh-r.top)/(vh*.85));hiw.style.setProperty('--ci',(4*(1-p)).toFixed(2)+'%');hiw.style.setProperty('--cr',(8*(1-p)).toFixed(1)+'px');himg.style.setProperty('--py',(-(1-cl((r.bottom)/(vh+r.height)))*12).toFixed(2)+'%')}
  if(bimg)r=bimg.getBoundingClientRect();if(bimg&&r.bottom>0&&r.top<vh){bi.style.setProperty('--py',(-cl((vh-r.top)/(vh+r.height))*20).toFixed(2)+'%')}
    if(steps)r=steps.getBoundingClientRect();if(steps&&r.bottom>0&&r.top<vh){steps.style.setProperty('--pp',cl((vh*.6-r.top)/r.height).toFixed(3))}
};
const req=()=>{if(!tick){tick=true;requestAnimationFrame(frame)}};
if(lenis)lenis.on('scroll',frame);else addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{measure();req()});addEventListener('load',()=>{measure();req()});measure();frame();
})();
// MEGODROPS strip: drifts on its own, can be swiped or dragged, loops
(()=>{const tk=document.querySelector('.track'),tr=tk&&tk.querySelector('.tr');if(!tk)return;
const auto=!matchMedia('(prefers-reduced-motion:reduce)').matches;let hold=false,until=0,half=0,down=false,sx=0,sl=0,moved=0,vis=false;
const m=()=>{half=tr.scrollWidth/2};m();addEventListener('resize',m);addEventListener('load',m);
const wrap=()=>{if(!half)return;if(tk.scrollLeft>=half)tk.scrollLeft-=half;else if(tk.scrollLeft<=0)tk.scrollLeft+=half};
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(tk);
const pause=()=>{hold=true};const resume=()=>{hold=false;until=performance.now()+1800};
tk.addEventListener('mouseenter',pause);tk.addEventListener('mouseleave',()=>{down=false;tk.classList.remove('drag');resume()});
tk.addEventListener('touchstart',pause,{passive:true});tk.addEventListener('touchend',resume,{passive:true});
tk.addEventListener('scroll',wrap,{passive:true});
tk.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=tk.scrollLeft;tk.classList.add('drag')});
addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));tk.scrollLeft=sl-dx});
addEventListener('pointerup',()=>{if(!down)return;down=false;tk.classList.remove('drag')});
tk.addEventListener('click',e=>{if(moved>5){e.preventDefault();e.stopPropagation()}},true);
let acc=0;const step=()=>{if(auto&&vis&&!hold&&!down&&performance.now()>until){acc+=.45;const n=Math.floor(acc);if(n){tk.scrollLeft+=n;acc-=n}}requestAnimationFrame(step)};
tk.scrollLeft=1;requestAnimationFrame(step)})();
(()=>{const f=document.getElementById('qf');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));const prod=f.querySelector('select').selectedOptions[0].text;
const lines=[['Name',v.name],['Company',v.company],['Email',v.email],['Country',v.country],['Product',prod],['Quantity',v.qty],['',v.msg]].filter(x=>x[1]).map(x=>x[0]?x[0]+': '+x[1]:'\n'+x[1]);
location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Quote request – '+(v.company||v.name))+'&body='+encodeURIComponent(lines.join('\n'))})})();