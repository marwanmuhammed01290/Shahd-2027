'use strict';
const firstTalk = new Date('2025-12-30T00:00:00+02:00');
const newYear = new Date('2027-01-01T00:00:00+02:00');
const num = n => String(n).padStart(2,'0');
const ids = ['days','hours','minutes','seconds'];
function tick(){
  let s=Math.max(0,Math.floor((Date.now()-firstTalk.getTime())/1000));
  let vals=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
  ids.forEach((id,i)=>document.getElementById(id).textContent=i===0?vals[i]:num(vals[i]));
  const countdown=document.getElementById('new-year-count');
  let left=Math.max(0, Math.floor((newYear.getTime()-Date.now())/1000));
  if(left>0){let d=Math.floor(left/86400),h=Math.floor(left%86400/3600),m=Math.floor(left%3600/60),sec=left%60;
    countdown.textContent='باقي على السنة الجديدة '+(d?d+' يوم و ':'')+num(h)+' ساعة و '+num(m)+' دقيقة و '+num(sec)+' ثانية';
  } else countdown.textContent='سنتنا الجديدة بدأت. ♥';
}
tick();setInterval(tick,1000);
const envelope=document.getElementById('envelope'),paper=document.getElementById('letter-paper');
envelope.addEventListener('click',()=>{
  envelope.setAttribute('aria-expanded','true');setTimeout(()=>{envelope.hidden=true;paper.hidden=false;paper.setAttribute('tabindex','-1');paper.focus({preventScroll:true});},window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:360)
},{once:false});
document.getElementById('close-letter').addEventListener('click',()=>{
  paper.hidden=true;envelope.hidden=false;envelope.setAttribute('aria-expanded','false');envelope.focus();
});
const reasons=[
 'ضحكتك اللي بتخليني أضحك معاكي.',
 'طريقتك اللي بتخلي الكلام معاكي مختلف.',
 'إن وجودك بيفرق في يومي.',
 'إنك بقيتي جزء حلو من حكايتي.',
 'كل التفاصيل الصغيرة اللي بتفكرني بيكي.',
 'إنك إنتي… شهد بتاعتي، مزتي. ♥'
];
const grid=document.getElementById('reasons-grid'),progress=document.getElementById('reason-progress');
let discovered=0;
reasons.forEach((reason,i)=>{
  const button=document.createElement('button');button.type='button';button.className='reason';button.setAttribute('aria-pressed','false');button.setAttribute('aria-label','افتحي القلب رقم '+(i+1));
  const symbol=document.createElement('span');symbol.className='symbol';symbol.setAttribute('aria-hidden','true');symbol.textContent='♥';
  const prompt=document.createElement('span');prompt.className='prompt';prompt.textContent='افتحي القلب';
  const content=document.createElement('span');content.className='reason-text';content.textContent=reason;
  button.append(symbol,prompt,content);
  button.addEventListener('click',()=>{
    if(button.getAttribute('aria-pressed')==='true')return;
    button.setAttribute('aria-pressed','true');button.setAttribute('aria-label',reason);discovered++;
    progress.textContent=discovered===reasons.length?'اكتشفتيهم كلهم… وفي قلبي أكتر بكتير. ♥':'اكتشفتي '+discovered+' من '+reasons.length+' قلوب';
  });
  grid.appendChild(button);
});
const photoButton=document.getElementById('photo-reveal'),frame=document.getElementById('photo-frame');
photoButton.addEventListener('click',()=>{
  const open=photoButton.getAttribute('aria-expanded')==='true';
  frame.classList.toggle('unlocked',!open);photoButton.setAttribute('aria-expanded',String(!open));
  photoButton.innerHTML=open?'شوفي ذكرياتنا <span aria-hidden="true">♥</span>':'أحلى صورة لينا <span aria-hidden="true">♥</span>';
});
const celebrate=document.getElementById('celebrate'),finalMessage=document.getElementById('final-message');
celebrate.addEventListener('click',()=>{
  finalMessage.hidden=false;finalMessage.focus({preventScroll:true});celebrate.innerHTML='كل سنة وإحنا مع بعض <span aria-hidden="true">♥</span>';
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.querySelector('.confetti')?.remove();
  const layer=document.createElement('div');layer.className='confetti';layer.setAttribute('aria-hidden','true');
  const colors=['#ff9fc2','#fbe7c6','#e95d99','#c495df','#f0acc2'];
  for(let i=0;i<100;i++){const piece=document.createElement('i');piece.style.setProperty('--x',Math.random()*100+'%');piece.style.setProperty('--d',(2.4+Math.random()*2.8)+'s');piece.style.setProperty('--s',(Math.random()*250-125)+'px');piece.style.setProperty('--c',colors[i%colors.length]);piece.style.setProperty('--r',Math.random()*360+'deg');piece.style.animationDelay=(Math.random()*.6)+'s';if(i%5===0){piece.className='heart';piece.textContent='♥';}layer.append(piece);}
  document.body.append(layer);setTimeout(()=>layer.remove(),6000);
});
if('IntersectionObserver' in window){document.documentElement.classList.add('enhanced');const reveal=new IntersectionObserver((entries)=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));}
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let stars=[],resizeTimer;
function paint(){
  const w=window.innerWidth,h=window.innerHeight,dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  stars=Array.from({length:Math.min(95,Math.ceil(w*h/15000))},()=>({x:Math.random()*w,y:Math.random()*h,r:.5+Math.random()*1.2,a:.15+Math.random()*.55}));
  for(const star of stars){ctx.beginPath();ctx.fillStyle='rgba(255,205,225,'+star.a+')';ctx.arc(star.x,star.y,star.r,0,Math.PI*2);ctx.fill();}
}
if(ctx){paint();window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(paint,100)})}
