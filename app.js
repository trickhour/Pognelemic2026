(() => {
  'use strict';
  const bank = Array.isArray(window.POGNE33_DATA) ? window.POGNE33_DATA : [];
  const style=document.createElement('style'); style.textContent='.catgrid{max-height:none!important;overflow:visible!important;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))!important}.cat{display:flex;align-items:center;gap:8px;text-align:left;cursor:pointer}.cat input{width:20px;height:20px;margin:0;accent-color:#ffe18b;flex:0 0 auto}.cat span{margin:0!important}'; document.head.append(style);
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
    $('wheel').innerHTML=labels.slice(0,12).map((label,i)=>`<div class="slice s${i%8}" style="--i:${i};--n:${Math.max(1,Math.min(12,labels.length))}">${esc(label)}</div>`).join('') || '<div class="empty">Choisis une catégorie</div>';
  }
  function spin(){
    if(spinning)return; spinning=true; $('spin').disabled=true; $('result').textContent='La roue tourne…'; $('wheel').classList.remove('spin'); void $('wheel').offsetWidth; $('wheel').classList.add('spin');
    setTimeout(()=>{const list=available(), x=list[Math.floor(Math.random()*list.length)];current=x;const song=x.songs?.[0]||['Chanson mystère',''];$('result').innerHTML=`<strong>${esc(x.categoryLabel||'Catégorie')}</strong><br><b>Mot : ${esc(x.word||'')}</b><br><span>${esc(song[0])} — ${esc(song[1])}</span>`;$('musicLink').href=x.youtubeMusic||`https://music.youtube.com/search?q=${encodeURIComponent(song.join(' '))}`;$('musicLink').hidden=false;$('playHint').textContent='Ouvre YouTube Music pour faire jouer la chanson pendant que l’écran garde le titre caché.';spinning=false;$('spin').disabled=false;},1200);
  }
  $('catSearch').oninput=e=>renderCats(e.target.value); $('allCats').onclick=()=>{selected=new Set(cats.map(x=>x[0]));save();renderCats($('catSearch').value);renderWheel()}; $('noneCats').onclick=()=>{selected=new Set([cats[0]?.[0]]);save();renderCats($('catSearch').value);renderWheel()}; $('spin').onclick=spin;
  const bed=$('bed'); $('musicToggle').onclick=()=>{if(bed.paused){bed.volume=.18;bed.play();$('musicToggle').textContent='🔊 Ambiance ON'}else{bed.pause();$('musicToggle').textContent='🔇 Ambiance OFF'}};
  renderCats(); renderWheel();
})();
