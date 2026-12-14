(() => {
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));}
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const track=document.querySelector('[data-carousel-track]');
 if(track){
  const originals=[...track.children];
  if(originals.length){
   originals.forEach(card=>track.appendChild(card.cloneNode(true)));
   originals.slice().reverse().forEach(card=>track.insertBefore(card.cloneNode(true),track.firstChild));
   const count=originals.length,gap=20;let index=count,paused=false;
   const width=()=>track.children[0]?.getBoundingClientRect().width||0;
   const move=(animate=true)=>{track.style.transition=animate?'transform .55s ease':'none';track.style.transform=`translateX(-${index*(width()+gap)}px)`;};
   const next=()=>{index++;move();};
   const prev=()=>{index--;move();};
   track.addEventListener('transitionend',()=>{if(index>=count*2){index=count;move(false);}else if(index<count){index=count*2-1;move(false);}});
   let timer=setInterval(()=>{if(!paused)next();},3600);
   const wrap=track.closest('.carousel-wrap');
   wrap?.addEventListener('mouseenter',()=>paused=true);wrap?.addEventListener('mouseleave',()=>paused=false);
   wrap?.querySelector('[data-prev]')?.addEventListener('click',prev);wrap?.querySelector('[data-next]')?.addEventListener('click',next);
   window.addEventListener('resize',()=>move(false));
   wrap?.addEventListener('touchstart',()=>paused=true,{passive:true});wrap?.addEventListener('touchend',()=>paused=false,{passive:true});
   move(false);
  }
 }
 const form=document.querySelector('[data-email-form]');if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const subject=encodeURIComponent(d.get('subject')||'Website inquiry');const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nCountry: ${d.get('country')}\n\n${d.get('message')}`);location.href=`mailto:${window.VERONICA_CONTACT?.email||'verosanflores0106@gmail.com'}?subject=${subject}&body=${body}`;});}
})();
