(() => {
  'use strict';
  const bank = Array.isArray(window.POGNE33_DATA) ? window.POGNE33_DATA : [];
  const style=document.createElement('style'); style.textContent='.catgrid{max-height:none!important;overflow:visible!important;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))!important}.cat{display:flex;align-items:center;gap:8px;text-align:left;cursor:pointer}.cat input{width:20px;height:20px;margin:0;accent-color:#ffe18b;flex:0 0 auto}.cat span{margin:0!important}body{background:linear-gradient(#18062699,#10091dcc),url("disco.jpg") center/cover fixed!important}body:before{content:"";position:fixed;inset:0;pointer-events:none;background:radial-gradient(circle at 18% 8%,#ff4eb566,transparent 28%),radial-gradient(circle at 82% 14%,#59e9ff55,transparent 26%),repeating-conic-gradient(from 10deg at 50% 0,transparent 0 13deg,#ff57c915 14deg 16deg);z-index:-1;animation:lights 12s linear infinite}@keyframes lights{to{transform:rotate(4deg) scale(1.04)}}main{background:#160b29c9;border:2px solid #d6a35d;border-radius:28px;box-shadow:0 0 55px #f24bc844,0 20px 60px #0009}.top{position:relative;overflow:hidden;background:linear-gradient(120deg,#3c0e55ee,#15123cee 50%,#0d4660ee);border-radius:22px;border-bottom:2px solid #ffdc7b}.top:after{content:"✦  ✧  ✦  ✧  ✦";display:block;color:#ffe18b;letter-spacing:16px;text-shadow:0 0 15px #ff55d8;font-size:22px}.top h1{position:relative;z-index:1}.top p{color:#70f9e7!important}.panel{background:linear-gradient(145deg,#32164bee,#130c27ee)!important;border-color:#c47ac1!important;box-shadow:0 10px 35px #0008, inset 0 0 25px #ff58cc22!important}.wheel{box-shadow:0 0 0 5px #fff1a0,0 0 0 10px #a9631c,0 0 38px #ff39c7, inset 0 0 30px #fff2a044!important}.gold{box-shadow:0 0 18px #ffdb69aa!important}'; document.head.append(style);
  style.textContent += '.hot-logo{display:block;width:min(75vw,430px);max-height:150px;object-fit:contain;margin:0 auto 8px;filter:drop-shadow(0 0 14px #ff4eb5)}.slice{position:absolute;left:50%;top:50%;width:132px;min-height:30px;padding:3px;text-align:center;font-size:11px;line-height:1.05;font-weight:900;text-shadow:0 2px 3px #000;transform:translate(-50%,-50%) rotate(var(--a)) translateY(-170px) rotate(calc(-1 * var(--a)));transform-origin:center;overflow-wrap:anywhere}.empty{position:absolute;inset:0;display:grid;place-items:center;font-weight:900}.setup{display:block!important}.setup>.panel:first-child{display:none!important}.wheel{display:none!important}.wheelbox{max-width:760px!important;margin:35px auto!important}.wheelbox h2{font-size:clamp(28px,5vw,48px)!important}';
  const logo=document.createElement('img'); logo.src='logo-wow.png'; logo.alt='Pogne le mic'; logo.className='hot-logo'; document.querySelector('.top')?.prepend(logo);
  $('spin').textContent='🎤 Piger le prochain défi';
  document.querySelector('.wheelbox h2').textContent='Défi musical';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const cats = [...new Map(bank.map(x => [x.category, x.categoryLabel || x.category]))];
  let selected = new Set(JSON.parse(localStorage.getItem('pogne-categories') || '[]'));
  let current = null, spinning = false;
  if (!selected.size) selected = new Set(cats.map(x => x[0]));

  function save(){ localStorage.setItem('pogne-categories', JSON.stringify([...selected])); }
  function available(){ const list = bank.filter(x => selected.has(x.category)); return list.length ? list : bank; }
  function renderCats(filter=''){
    const q=norm(filter), box=$('categories');
    box.innerHTML=cats.filter(([,label])=>!q||norm(label).includes(q)).map(([id,label])=>
      `<label class="cat ${selected.has(id)?'on':''}"><input type="checkbox" data-cat="${esc(id)}" ${selected.has(id)?'checked':''}><span>${esc(label)}</span></label>`).join('');
    $('catCount').textContent=`${selected.size || cats.length} catégorie(s) sélectionnée(s)`;
    box.querySelectorAll('[data-cat]').forEach(b=>b.onchange=()=>{const id=b.dataset.cat;if(b.checked)selected.add(id);else selected.delete(id);if(!selected.size){b.checked=true;selected.add(id)}save();renderCats($('catSearch').value);renderWheel();});
  }
  function renderWheel(){
    const labels=[...selected].map(id=>cats.find(c=>c[0]===id)?.[1]).filter(Boolean);
    const shown=labels.slice(0,8), n=Math.max(1,shown.length);
    $('wheel').innerHTML=shown.map((label,i)=>`<div class="slice" style="--a:${(i*360/n)}deg">${esc(label)}</div>`).join('') || '<div class="empty">Choisis une catégorie</div>';
  }
  function spin(){
    if(spinning)return; spinning=true; $('spin').disabled=true; $('result').textContent='La roue tourne…'; $('wheel').classList.remove('spin'); void $('wheel').offsetWidth; $('wheel').classList.add('spin');
    setTimeout(()=>{const list=available(), x=list[Math.floor(Math.random()*list.length)];current=x;const song=x.songs?.[0]||['Chanson mystère',''];$('result').innerHTML=`<strong>${esc(x.categoryLabel||'Catégorie')}</strong><br><b>Mot : ${esc(x.word||'')}</b><br><span>${esc(song[0])} — ${esc(song[1])}</span>`;$('musicLink').href=x.youtubeMusic||`https://music.youtube.com/search?q=${encodeURIComponent(song.join(' '))}`;$('musicLink').hidden=false;$('playHint').textContent='Ouvre YouTube Music pour faire jouer la chanson pendant que l’écran garde le titre caché.';spinning=false;$('spin').disabled=false;},1200);
  }
  $('catSearch').oninput=e=>renderCats(e.target.value); $('allCats').onclick=()=>{selected=new Set(cats.map(x=>x[0]));save();renderCats($('catSearch').value);renderWheel()}; $('noneCats').onclick=()=>{selected=new Set([cats[0]?.[0]]);save();renderCats($('catSearch').value);renderWheel()}; $('spin').onclick=spin;
  const bed=$('bed'); $('musicToggle').onclick=()=>{if(bed.paused){bed.volume=.18;bed.play();$('musicToggle').textContent='🔊 Ambiance ON'}else{bed.pause();$('musicToggle').textContent='🔇 Ambiance OFF'}};
  renderCats(); renderWheel();
})();
