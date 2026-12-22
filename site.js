(()=>{
const d=document,h=d.documentElement,hd=d.querySelector('.hd');
requestAnimationFrame(()=>d.querySelector('.hero').classList.add('ld'));
// header + menu + language
const mb=d.querySelector('.mb'),nav=d.getElementById('nav'),lang=d.querySelector('.lang');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('o');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('o');mb.setAttribute('aria-expanded',false)}});
lang.querySelector('.lb').addEventListener('click',e=>{e.stopPropagation();const o=lang.classList.toggle('o');e.currentTarget.setAttribute('aria-expanded',o)});
d.addEventListener('click',()=>lang.classList.remove('o'));
d.querySelectorAll('.lm a,.fl a').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('mp-lang',a.getAttribute('lang')||a.getAttribute('hreflang'))}catch(e){}}));
// reveal
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('iv');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
d.querySelectorAll('.rv').forEach(el=>io.observe(el));
if(matchMedia('(hover:none)').matches){const io2=new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle('zm',x.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});d.querySelectorAll('.cat').forEach(el=>io2.observe(el))}
// scroll-linked motion
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const hiw=d.querySelector('.hiw'),mt=d.querySelector('.mt'),marq=d.querySelector('.marq'),tr=d.querySelector('.tr'),track=d.querySelector('.track');
let vh=innerHeight,mw=0,tw=0,ticking=false;
const measure=()=>{vh=innerHeight;mw=mt.scrollWidth/2;tw=tr.scrollWidth-innerWidth};
const frame=()=>{ticking=false;const y=scrollY;
  hd.classList.toggle('s',y>20);
  const r=hiw.getBoundingClientRect();const p=Math.min(1,Math.max(0,(vh-r.top)/(vh*0.9)));hiw.style.setProperty('--hp',p.toFixed(3));
  const mr=marq.getBoundingClientRect();if(mr.bottom>0&&mr.top<vh){mt.style.transform=`translate3d(${-((vh-mr.top)*0.35%mw)}px,0,0)`}
  const t=track.getBoundingClientRect();if(t.bottom>0&&t.top<vh){const q=Math.min(1,Math.max(0,(vh-t.top)/(vh+t.height)));tr.style.transform=`translate3d(${-q*Math.max(0,tw+40)}px,0,0)`}
};
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{measure();req()});
addEventListener('load',()=>{measure();req()});measure();frame();
})();
// quote form -> email
(()=>{const f=document.getElementById('qf');if(!f)return;f.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
const lines=[['Name',v.name],['Company',v.company],['Email',v.email],['Country',v.country],['Product',v.product],['Quantity',v.qty],['',v.msg]].filter(x=>x[1]).map(x=>x[0]?x[0]+': '+x[1]:'\n'+x[1]);
location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Quote request – '+(v.company||v.name))+'&body='+encodeURIComponent(lines.join('\n'))})})();