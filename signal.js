'use strict';
// Pilot summary, tested burst lengths only. Columns are samples, median MAE and mean MAE.
const readings = [[1,4.544268,4.752878],[4,3.999856,4.711554],[8,3.140933,4.698124],[16,1.910979,4.694374],[32,1.131971,4.6029],[64,0.800071,4.556853],[128,0.696285,4.482008],[256,0.661983,4.413279]];
const byId = id => document.getElementById(id);
const chart = byId('plot');
const range = byId('length');
let chinese = new URLSearchParams(location.search).get('lang') === 'zh';
const tr = (english, zh) => chinese ? zh : english;
const x = i => 41 + i*76;
const y = error => 222 - error*41;
const format = value => value.toFixed(4);
function update() {
  const pos = Number(range.value);
  const [samples,median,mean] = readings[pos];
  const value = samples + tr(samples===1?' sample':' samples',' 点');
  range.setAttribute('aria-valuetext',value);
  byId('read').textContent = value;
  byId('less').disabled = pos === 0;
  byId('more').disabled = pos === 7;
  byId('median').textContent = format(median);
  byId('mean').textContent = format(mean);
  const label=(a,b,s,cls='')=>'<text x="'+a+'" y="'+b+'" class="'+cls+'">'+s+'</text>';
  const path=(d,c)=>'<path d="'+d+'" class="'+c+'"/>';
  let svg = '<title id="plotTitle">'+tr('Band error by burst length','各档突发长度的频带误差')+'</title>'+
    '<desc id="plotDesc">'+tr('Eight equally spaced categories, in samples. Median Welch error falls from 4.5443 to 0.6620 dB.','横轴按八个测试档位等距排列。中位数 Welch 误差从 4.5443 降至 0.6620 dB。')+'</desc>';
  for(let i=0;i<=5;i++) svg+=path('M41 '+y(i)+'H573','grid')+label(15,y(i)+6,i);
  readings.forEach(([n],i)=>{
    svg+=path('M'+x(i)+' 17V222','grid');
    svg+=label(x(i),251,n,i===pos?'selected':'');
  });
  svg+=path('M'+x(pos)+' 9V226','cursor');
  for(const col of [2,1]) {
    const cls=col===1?'med':'avg';
    svg+=path('M'+readings.map((r,i)=>x(i)+' '+y(r[col])).join('L'),cls);
    readings.forEach((r,i)=>{
      const a=x(i),b=y(r[col]);
      svg+='<circle cx="'+a+'" cy="'+b+'" r="'+(pos===i?6:3.3)+'" class="'+cls+'"/>';
      if(i===pos)svg+='<circle cx="'+a+'" cy="'+b+'" r="10" class="ring"/>';
    });
  }
  chart.innerHTML=svg;
}
function move(i) {
  range.value = Math.min(7,Math.max(0,i));
  update();
}
function translate() {
  document.documentElement.lang=chinese?'zh-CN':'en';
  document.title='Xiaosheng Han — '+tr('Signal processing & verification','信号处理与工程验证');
  range.setAttribute('aria-label',tr('Samples per burst, use arrow keys','突发采样点数，使用方向键调节'));
  byId('less').setAttribute('aria-label',tr('Shorter burst','缩短突发'));
  byId('more').setAttribute('aria-label',tr('Longer burst','延长突发'));
  update();
}
range.oninput = update;
byId('less').onclick=()=>move(+range.value-1);
byId('more').onclick=()=>move(+range.value+1);
chart.onclick=e=>{
  const point = new DOMPoint(e.clientX,e.clientY).matrixTransform(chart.getScreenCTM().inverse());
  move(Math.round((point.x-41)/76));
};
const params = new URLSearchParams(location.search);
const preset = readings.findIndex(r=>String(r[0])===params.get('burst'));
if (preset >= 0) range.value = preset;
byId('lang').onclick=()=>{
  chinese=!chinese;
  translate();
  if (!['file:','https:','http:'].includes(location.protocol)) return;
  const url = new URL(location.href);
  if (chinese) url.searchParams.set('lang','zh');
  else url.searchParams.delete('lang');
  if (range.value === '3') url.searchParams.delete('burst');
  else url.searchParams.set('burst', readings[range.value][0]);
  try { history.replaceState(null,'',url.href); }
  catch { location.replace(url.href); }
};
translate();
