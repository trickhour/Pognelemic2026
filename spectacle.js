/* Effet grand écran du studio — module autonome. */
(()=>{
  const modeImage=(title='')=>{
    const t=String(title).toUpperCase();
    if(t.includes('DUEL'))return 'mode-images/duel.png';
    if(t.includes('JACKPOT'))return 'mode-images/jackpot.png';
    if(t.includes('PARTY'))return 'mode-images/wild.png';
    if(t.includes('TOURNOI'))return 'mode-images/tournament.png';
    return 'mode-icons/instrument-mic.svg';
  };
  let active=null;
  const event=(app,fx)=>{
    if(!app||!fx)return;
    active=fx;
    app.querySelectorAll('.p48show,.p35bumper').forEach(x=>x.remove());
    const box=document.createElement('div');
    box.className='p48show p35bumper';
    box.innerHTML='<div class="p48laserCurtain"></div><div class="p48sparkField">'+Array.from({length:18},()=>'<i></i>').join('')+'</div><div class="p48bumpericon p35bumpericon"><img alt=""></div><strong></strong><span></span>';
    box.querySelector('strong').textContent=fx.title||'';
    box.querySelector('span').textContent=fx.subtitle||'';
    const img=box.querySelector('img');img.src=modeImage(fx.title);img.style.cssText='width:260px;height:260px;object-fit:contain;display:block;filter:drop-shadow(0 0 26px #ffd368)';
    app.append(box);
    setTimeout(()=>{if(box.isConnected)box.remove();if(active===fx)active=null},Math.max(800,Number(fx.duration)||2600));
  };
  window.PogneFX={ambient:()=>'',event};
})();
