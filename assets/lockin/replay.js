'use strict';
// Replay the recorded outcomes. No simulated board, live receiver or browser-side solver.
const cn = document.documentElement.lang === 'zh-CN';
const tr = (en, zh) => cn ? zh : en;
const el = id => document.getElementById(id);
const set = (id, value) => { el(id).textContent = value; };
const names = ['clean','erased','upstream'];
const controls = Array.from(document.querySelectorAll('[data-mode]'));
const meanings = {
  UNCALIBRATED: tr('Uncalibrated','未校准'),
  UNTRUSTED_WEAK: tr('Weak signal','极弱信号'),
  WITHHELD: tr('Gap or clip','缺口或削顶'),
  UNDEFINED_ZERO: tr('Zero amplitude','零幅无相位'),
  SUPPRESSED: tr('Batch rejected','整批拒显')
};

function plot(data) {
  let svg = '';
  const sx = i => 66 + i * 62;
  const sy = v => 157 - v * 120 / 512;
  for (let y = 0; y <= 512; y += 128) {
    svg += '<path d="M50 '+sy(y)+'H524" class="grid"/>';
    if (y%256 === 0) svg += '<text x="40" y="'+(sy(y)+5)+'" text-anchor="end">'+y+'</text>';
  }
  const gap = data.slots[1][1];
  svg += '<rect x="105" y="18" width="46" height="153" rx="5" fill="#f5bb6c" opacity=".13"/>';
  data.slots.forEach(([v,g],i) => {
    const x = sx(i);
    svg += '<path class="grid" d="M'+x+' 20V170"/><text x="'+x+'" y="194" text-anchor="middle">'+i+'</text>';
    if (g) {
      svg += '<path d="M120 149l16 16m-16 0l16-16" stroke="#ffbd71" stroke-width="3"/>';
    } else {
      svg += '<path d="M'+x+' 157V'+sy(v)+'" stroke="#68ead9" stroke-width="3"/>'+
             '<circle cx="'+x+'" cy="'+sy(v)+'" r="6" fill="#68ead9"/>';
    }
  });
  svg += '<text x="128" y="125" text-anchor="middle" style="fill:#ffca86">'+
         (gap?tr('GAP','缺口'):tr('0','零'))+'</text>';
  const description = gap ? tr('Missing slot 1','槽 1 缺失') : tr('Slot 1 = 0','槽 1 = 0');
  el('slots').innerHTML = svg;
  el('slots').setAttribute('aria-label',tr('Slot 0 = 512. ','槽 0 为 512。')+description+tr('. Slots 2–7 = 0.','。槽 2 至 7 为零。'));
  set('slotstate', description);
}

function inspect(data,j) {
  Array.from(el('windows').children).forEach((btn,i) => btn.setAttribute('aria-pressed',j===i));
  set('detail','#'+j+' · '+meanings[data.states[j]]);
}

function replay(mode) {
  const data = capture.cases[mode];
  const matched = data.sourceDigest === data.rxDigest;
  const suppressed = data.states.every(s => s==='SUPPRESSED');
  if (matched === suppressed || data.states.length !== 16) throw Error('Inconsistent replay');
  controls.forEach((btn,i) => {
    btn.setAttribute('aria-pressed', mode===i);
    el('note'+i).hidden = i!==mode;
  });
  el('console').dataset.result = names[mode];
  set('window',tr('WINDOW ','窗 ') + String(data.window).padStart(2,'0'));
  set('scenario',controls[mode].lastChild.textContent);
  set('state',[tr('MATCH','一致'),tr('MISMATCH','不一致'),tr('MISSED','漏检')][mode]);
  set('shown',suppressed ? tr('Suppressed','拒绝显示') : data.checked+'°');
  set('legacy',data.legacy+'°');
  set('quality',suppressed ? tr('All 16 rejected','整批 16 窗拒显') : tr('Uncalibrated','未校准'));
  const n = data.states.filter(s => s==='UNCALIBRATED'||s==='UNTRUSTED_WEAK').length;
  set('count',tr(n+' of 16 angles shown','显示 '+n+' / 16 个角度'));
  const bar = el('windows');
  bar.replaceChildren();
  data.states.forEach((status,i) => {
    const btn=document.createElement('button');
    btn.textContent=i;
    btn.dataset.status=status;
    btn.setAttribute('aria-label',tr('Window ','窗 ')+i+' · '+meanings[status]);
    btn.addEventListener('click',()=>inspect(data,i));
    bar.appendChild(btn);
  });
  inspect(data,data.window);
  plot(data);
  for(const side of ['source','rx']) {
    const word=data[side+'Word'];
    set(side+'word','0x'+word);
    set(side+'bits','BIT 84 = '+((parseInt(word,16)>>>20)&1));
    set(side+'digest',data[side+'Digest']);
  }
  set('txn',' · MMIO #'+data.transaction);
  set('decision',[
    tr('The batch matches. Window 5 shows 0° and window 3 stays blank.','批摘要相符。窗 5 显示 0°，窗 3 留空。'),
    tr('Only bit 84 changed. The mismatch prevents all 16 phase calculations.','仅第 84 位变化。摘要不符，16 窗都不会调用相位计算。'),
    tr('Both records agree on a false zero. Compare the receiver digest with the erased-flag case.','两份记录都接受了错误的零。接收端摘要与清除标记时完全相同。')
  ][mode]);
  const query = mode ? '?mode='+names[mode] : '';
  el('alternate').setAttribute('href',(cn?'../':'zh/')+query+location.hash);
  const url = new URL(location.href);
  url.search=query;
  try { history.replaceState(null,'',url); } catch { /* Static preview may forbid URL changes. */ }
}
controls.forEach((btn,i) => {
  btn.addEventListener('click',()=>replay(i));
  btn.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();
    const j=(i+(e.key==='ArrowRight'?1:2))%3;
    controls[j].focus();
    replay(j);
  });
});
replay(Math.max(0,names.indexOf(new URLSearchParams(location.search).get('mode'))));
