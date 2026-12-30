(function(){
  'use strict';
  // January 1, 2027, at midnight in Egypt (+02:00).
  const unlockAt=Date.parse('2027-01-01T00:00:00+02:00');
  const gate=document.getElementById('gift-gate');
  const gift=document.getElementById('gift-content');
  const openButton=document.getElementById('gate-open');
  const display=['gate-days','gate-hours','gate-minutes','gate-seconds'].map(id=>document.getElementById(id));
  const gateTitle=document.getElementById('gate-title');
  const note=document.getElementById('gate-note');
  const status=document.getElementById('gate-status');
  let ready=false;
  let timer;
  function timeLeft(now){
    const total=Math.max(0,Math.ceil((unlockAt-now)/1000));
    return [Math.floor(total/86400),Math.floor(total%86400/3600),Math.floor(total%3600/60),total%60];
  }
  function update(){
    const remaining=timeLeft(Date.now());
    remaining.forEach((value,index)=>display[index].textContent=String(value).padStart(2,'0'));
    if(Date.now()>=unlockAt&&!ready){
      ready=true;gate.classList.add('ready');
      gateTitle.innerHTML='كل سنة وإنتي <span>مزتي.</span>';
      note.textContent='السنة الجديدة بدأت، وأجمل حاجة فيها إنك معايا. يلا افتحي مفاجأتك يا شهد، دي معمولة ليكي إنتي وبس.';
      status.textContent='حان وقت المفاجأة! ♥';
      openButton.disabled=false;
      openButton.innerHTML='افتحي هديتك يا مزتي <span aria-hidden="true">♥</span>';
      if(timer)clearInterval(timer);
    }
  }
  openButton.addEventListener('click',()=>{
    // A deliberate tap is required after the countdown has ended.
    if(Date.now()<unlockAt)return;
    gate.hidden=true;
    gift.hidden=false;
    gift.removeAttribute('inert');
    window.scrollTo({top:0,behavior:'instant'});
    const heading=document.getElementById('hero-title');
    heading?.setAttribute('tabindex','-1');
    heading?.focus({preventScroll:true});
  });
  update();
  if(!ready)timer=setInterval(update,250);
})();
