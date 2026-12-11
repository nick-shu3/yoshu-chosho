// 案A「予習調書」の表示だけを担う。学習記録・判定には書き込まない。
// app.js のグローバル関数（progress / finish / tab）を包んで、表示を足す。
(function(){
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const allIds=()=>groups.flatMap(g=>Array.from({length:g[2]},(_,i)=>g[1]+i));
  const kind=id=>!state.done[id]?'none':independentlySolved(id)?'self':'assist';

  // 進捗：49問ぶんの認定印
  function renderStamps(){
    const panel=document.querySelector('.progress-panel');if(!panel)return;
    let list=panel.querySelector('.stamps'),legend=panel.querySelector('.stamp-legend');
    if(!list){
      list=document.createElement('ul');list.className='stamps';list.setAttribute('role','img');
      legend=document.createElement('p');legend.className='stamp-legend';
      [['self','自力'],['assist','補助あり・旧版'],['none','未正解']].forEach(([c,t])=>{const s=document.createElement('span');s.className=c;s.textContent=t;legend.append(s)});
      const anchor=panel.querySelector('.bar-area');panel.insertBefore(list,anchor);panel.insertBefore(legend,anchor);
    }
    const ids=allIds(),counts={self:0,assist:0,none:0};
    list.replaceChildren(...ids.map(id=>{const li=document.createElement('li'),k=kind(id);counts[k]++;if(k!=='none')li.className=k;return li}));
    list.setAttribute('aria-label','認定印：自力 '+counts.self+'問、補助あり・旧版 '+counts.assist+'問、未正解 '+counts.none+'問');
  }

  // 正解済みのカードに認定印を押す（押す瞬間だけ動かす）
  function sealCard(card,id,animate){
    if(!card||!state.done[id])return;
    let seal=card.querySelector(':scope > .seal');
    if(!seal){seal=document.createElement('span');seal.className='seal';seal.setAttribute('aria-hidden','true');seal.append(document.createElement('b'),document.createElement('small'));card.append(seal)}
    const self=independentlySolved(id);
    seal.classList.toggle('assist',!self);seal.firstChild.textContent='認定';seal.lastChild.textContent=self?'自力':'補助';
    card.classList.add('sealed');
    if(animate&&!reduce){seal.classList.remove('stamp-in');void seal.offsetWidth;seal.classList.add('stamp-in')}
  }

  // 模擬事件の資料：行番号つきの調書にする
  function toRecordLines(p){
    const ol=document.createElement('ol');ol.className='record-lines';
    p.textContent.split('\n').map(s=>s.trim()).filter(Boolean).forEach(line=>{const li=document.createElement('li');li.textContent=line;if(/^【.*】$/.test(line))li.className='sect';ol.append(li)});
    p.replaceWith(ol);
  }
  document.querySelectorAll('.case-file .prompt').forEach(toRecordLines);

  // 模擬脱出の資料行：見出し行には行番号を付けない
  const mock=document.getElementById('mock');
  const tagMock=()=>mock.querySelectorAll('.mock-line:not([data-s])').forEach(p=>{p.dataset.s='1';if(/^【.*】/.test(p.textContent)&&p.textContent.trim().endsWith('】'))p.classList.add('sect')});
  if(mock){tagMock();new MutationObserver(tagMock).observe(mock,{childList:true,subtree:true})}

  const baseProgress=progress;progress=function(){baseProgress();renderStamps()};
  const baseFinish=finish;finish=function(id,card){const was=!!state.done[id];baseFinish(id,card);sealCard(card,id,!was)};
  // 下部タブでも、切り替え後は内容の先頭から読めるようにする
  const baseTab=tab;tab=function(id,scroll=true){baseTab(id,false);if(!scroll)return;const pane=document.getElementById(id),bar=document.querySelector('.tabs');if(!pane)return;const fixedBottom=getComputedStyle(bar).position==='fixed';const offset=fixedBottom?8:bar.offsetHeight+8;window.scrollTo({top:Math.max(0,pane.getBoundingClientRect().top+scrollY-offset),behavior:reduce?'auto':'smooth'})};

  // キーボード操作：フォーカス先が下部固定タブ・上部の固定表示（タイマー・広い画面のタブ）・画面キーボードに隠れたら、見える位置までずらす
  function visibleBand(){
    const tabs=document.querySelector('.tabs'),tr=tabs.getBoundingClientRect(),fixed=getComputedStyle(tabs).position==='fixed',vv=window.visualViewport;
    let bottom=vv?vv.offsetTop+vv.height:innerHeight;if(fixed)bottom=Math.min(bottom,tr.top);
    let top=0;if(!fixed&&tr.top<=1)top=Math.max(top,tr.bottom);
    const bar=document.querySelector('.mock-bar');if(bar&&bar.offsetParent){const br=bar.getBoundingClientRect();if(br.top<=60)top=Math.max(top,br.bottom)}
    return {top:top+8,bottom:bottom-8};
  }
  function keepVisible(el){
    if(!el||el===document.body||el.closest('.tabs,.mock-bar'))return;
    const r=el.getBoundingClientRect();if(!r.height)return;
    const band=visibleBand();let dy=0;
    if(r.height>band.bottom-band.top){if(r.top<band.top||r.top>band.bottom)dy=r.top-band.top}
    else{if(r.bottom>band.bottom)dy=r.bottom-band.bottom;if(r.top-dy<band.top)dy=r.top-band.top}
    if(Math.abs(dy)>0.5)window.scrollBy({top:dy,behavior:'auto'});
  }
  // 画面の高さの変化（visualViewport の resize）で合わせ直すのは、文字入力欄にフォーカスした直後（画面キーボードが開く間）だけ。
  // iPhone の Safari はスクロールでツールバーが伸び縮みするたびに resize を出すため、常に合わせ直すと、
  // 入力済みの欄や VoiceOver で選んだボタンの位置へ画面が引き戻される。
  const KEYBOARD_MS=1500;let textFocusAt=-Infinity;
  const isTextEntry=el=>!!el&&el.matches&&el.matches('textarea,[contenteditable=""],[contenteditable="true"],input:not([type=button]):not([type=submit]):not([type=reset]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]):not([type=image])');
  document.addEventListener('focusin',e=>{const t=e.target;if(isTextEntry(t))textFocusAt=performance.now();keepVisible(t);requestAnimationFrame(()=>keepVisible(t))});
  if(window.visualViewport)visualViewport.addEventListener('resize',()=>{const a=document.activeElement;if(isTextEntry(a)&&performance.now()-textFocusAt<KEYBOARD_MS)keepVisible(a)});

  allIds().forEach(id=>sealCard(document.getElementById(id),id,false));
  renderStamps();
})();
