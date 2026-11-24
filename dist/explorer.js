/* Entity × year explorer. All values come from audited aggregate pattern counts. */
const EX_TEXT = {
  zh: {
    title:'不同機構的語言使用如何隨年份變化？',
    language:'語言',platform:'平台',metric:'顯示',percentage:'比例',count:'數量',area:'政策範疇',years:'年份',startYear:'起始年份',endYear:'結束年份',reset:'重設',
    compare:'比較機構（最多四個；不選則顯示整體或範疇趨勢）',
    allAreas:'全部範疇',both:'兩個平台',zh:'中文',pt:'葡文',en:'英文',
    trend:'{language}趨勢',scope:'{press}篇新聞稿 · {facebook}篇Facebook貼文',scopePress:'{press}篇新聞稿',scopeFacebook:'{facebook}篇Facebook貼文',
    noData:'這些篩選條件下沒有資料',limit:'最多比較四個機構',
    selected:'已選擇',remove:'移除',rate:'比例',present:'符合語言',total:'項目數',
    showData:'各年數字與樣本量',download:'下載目前數據 · CSV',downloadAll:'下載機構彙總數據 · CSV',copyLink:'複製連結',copied:'已複製',
    profile:'機構概況',allLanguages:'三種語言',patterns:'語言組合',noPosts:'無合資格資料',
    selectedMetric:'所選語言',press:'新聞稿',facebook:'Facebook貼文',
    pressVersion:'版本',facebookText:'文字',
  },
  en: {
    title:'How does language use vary across entities and years?',
    language:'Language',platform:'Platform',metric:'Show',percentage:'Percentage',count:'Count',area:'Policy area',years:'Years',startYear:'First year',endYear:'Last year',reset:'Reset',
    compare:'Compare entities (up to four; leave blank for overall or area trends)',
    allAreas:'All areas',both:'Both platforms',zh:'Chinese',pt:'Portuguese',en:'English',
    trend:'{language} trend',scope:'{press} press releases · {facebook} Facebook posts',scopePress:'{press} press releases',scopeFacebook:'{facebook} Facebook posts',
    noData:'No observations for these filters',limit:'Compare up to four entities',
    selected:'Selected',remove:'Remove',rate:'Rate',present:'With language',total:'Items',
    showData:'Yearly counts and sample sizes',download:'Download current data · CSV',downloadAll:'Download entity summary · CSV',copyLink:'Copy link',copied:'Copied',
    profile:'Entity profile',allLanguages:'All three languages',patterns:'Language patterns',noPosts:'No eligible observations',
    selectedMetric:'Selected language',press:'Press releases',facebook:'Facebook posts',
    pressVersion:'versions',facebookText:'post text',
  },
  pt: {
    title:'Como varia o uso das línguas entre entidades e ao longo dos anos?',
    language:'Língua',platform:'Canal',metric:'Mostrar',percentage:'Percentagem',count:'Número',area:'Área de tutela',years:'Anos',startYear:'Ano inicial',endYear:'Ano final',reset:'Repor',
    compare:'Comparar entidades (até quatro; sem selecção, mostra a tendência global ou por área)',
    allAreas:'Todas as áreas',both:'Ambos os canais',zh:'Chinês',pt:'Português',en:'Inglês',
    trend:'Tendência: {language}',scope:'{press} comunicados · {facebook} publicações no Facebook',scopePress:'{press} comunicados',scopeFacebook:'{facebook} publicações no Facebook',
    noData:'Sem observações para estes filtros',limit:'Compare até quatro entidades',
    selected:'Seleccionadas',remove:'Remover',rate:'Percentagem',present:'Com a língua',total:'Itens',
    showData:'Contagens e amostras anuais',download:'Descarregar dados actuais · CSV',downloadAll:'Descarregar resumo por entidade · CSV',copyLink:'Copiar ligação',copied:'Copiado',
    profile:'Perfil da entidade',allLanguages:'Três línguas',patterns:'Combinações linguísticas',noPosts:'Sem observações elegíveis',
    selectedMetric:'Língua seleccionada',press:'Comunicados',facebook:'Publicações no Facebook',
    pressVersion:'versões',facebookText:'texto da publicação',
  },
};
const EX_FLAGS = {
  '01_zh':{zh:1,pt:0,en:0}, '02_en':{zh:0,pt:0,en:1}, '03_pt':{zh:0,pt:1,en:0},
  '04_zh+en':{zh:1,pt:0,en:1}, '05_zh+pt':{zh:1,pt:1,en:0},
  '06_en+pt':{zh:0,pt:1,en:1}, '07_zh+en+pt':{zh:1,pt:1,en:1},
  blank:{zh:0,pt:0,en:0},
};
const EX_ENTITY_COLORS = ['#315f83','#ad3e54','#755aa2','#25836d'];
const exState = {language:'pt',platform:'both',metric:'percentage',area:'all',start:2018,end:2025,entities:[],search:'',detail:null};
let exReady = false;
let exLastRows = [];
function exLoadURL(){
  const q=new URLSearchParams(location.search),valid=(key,values)=>values.includes(q.get(key))?q.get(key):null;
  exState.language=valid('language',['zh','pt','en'])||exState.language;
  exState.platform=valid('platform',['both','press','facebook'])||exState.platform;
  exState.metric=valid('metric',['percentage','count'])||exState.metric;
  const area=q.get('area');if(area&&state.data.areas.some(a=>a.id===area&&area!=='OVERALL'))exState.area=area;
  const start=Number(q.get('from')),end=Number(q.get('to'));
  if(Number.isInteger(start)&&start>=2018&&start<=2025)exState.start=start;
  if(Number.isInteger(end)&&end>=2018&&end<=2025)exState.end=end;
  if(exState.start>exState.end)exState.end=exState.start;
  exState.entities=(q.get('entities')||'').split(',').filter(id=>state.data.entity_meta[id]&&(exState.area==='all'||state.data.entity_meta[id].area===exState.area)).slice(0,4);
}
function exSyncURL(){
  const url=new URL(location.href),q=url.searchParams;
  for(const key of ['lang','language','platform','metric','area','from','to','entities'])q.delete(key);
  if(state.lang!=='zh')q.set('lang',state.lang);
  if(exState.language!=='pt')q.set('language',exState.language);
  if(exState.platform!=='both')q.set('platform',exState.platform);
  if(exState.metric!=='percentage')q.set('metric',exState.metric);
  if(exState.area!=='all')q.set('area',exState.area);
  if(exState.start!==2018)q.set('from',String(exState.start));
  if(exState.end!==2025)q.set('to',String(exState.end));
  if(exState.entities.length)q.set('entities',exState.entities.join(','));
  history.replaceState(null,'',url);
}
const exText = key => EX_TEXT[state.lang][key] || key;
const exH = s => escapeHtml(s);
const exMeta = id => state.data.entity_meta[id];
const exName = id => exMeta(id).name[state.lang] || exMeta(id).name.zh;
const exPct = (n,d) => d ? pct(n/d*100) : '—';
const exPlatforms = () => exState.platform === 'both' ? ['press','facebook'] : [exState.platform];
const exEntityIds = () => exState.entities.length ? exState.entities : null;

function exFilteredPatterns(ignoreEntity=false) {
  const chosen = ignoreEntity ? null : exEntityIds();
  return state.data.entity_patterns.filter(r =>
    r.year >= exState.start && r.year <= exState.end &&
    (exState.area === 'all' || exMeta(r.entity).area === exState.area) &&
    (exState.platform === 'both' || r.platform === exState.platform) &&
    (!chosen || chosen.includes(r.entity))
  );
}
function exAggregate(rows, byEntity=false) {
  const map = new Map();
  for (const r of rows) {
    const key = `${byEntity ? r.entity : 'all'}|${r.platform}|${r.year}`;
    if (!map.has(key)) map.set(key, {entity:byEntity?r.entity:'all',platform:r.platform,year:r.year,n:0,present:0});
    const cell = map.get(key);
    cell.n += r.count;
    cell.present += r.count * EX_FLAGS[r.pattern][exState.language];
  }
  return [...map.values()].sort((a,b) => a.year-b.year || a.platform.localeCompare(b.platform) || a.entity.localeCompare(b.entity));
}
function exCurrentRows() {
  return exAggregate(exFilteredPatterns(), !!exState.entities.length);
}
function exSetup() {
  if (exReady) return;
  exLoadURL();
  exReady = true;
  const host = document.querySelector('#explore');
  host.addEventListener('click', event => {
    const lang = event.target.closest('[data-ex-language]');
    if (lang) { exState.language=lang.dataset.exLanguage; exState.detail=null; exRender(); return; }
    const platform = event.target.closest('[data-ex-platform]');
    if (platform) { exState.platform=platform.dataset.exPlatform; exState.detail=null; exRender(); return; }
    const metric = event.target.closest('[data-ex-metric]');
    if (metric) { exState.metric=metric.dataset.exMetric; exState.detail=null; exRender(); return; }
    const add = event.target.closest('[data-ex-add]');
    if (add) {
      if (exState.entities.length<4 && !exState.entities.includes(add.dataset.exAdd)) exState.entities.push(add.dataset.exAdd);
      exState.search=''; document.querySelector('#explore-search').value=''; exRender(); return;
    }
    const remove = event.target.closest('[data-ex-remove]');
    if (remove) { exState.entities=exState.entities.filter(id=>id!==remove.dataset.exRemove); exRender(); return; }
    if (event.target.closest('#explore-reset')) {
      Object.assign(exState,{language:'pt',platform:'both',metric:'percentage',area:'all',start:2018,end:2025,entities:[],search:'',detail:null});
      document.querySelector('#explore-search').value=''; exRender(); return;
    }
    const point = event.target.closest('[data-ex-point]');
    if (point) { exState.detail=Number(point.dataset.exPoint); exRenderChart(); return; }
    if (event.target.closest('#explore-download')) { exDownload(); return; }
    if (event.target.closest('#explore-export-svg')) { exExportChart('svg'); return; }
    if (event.target.closest('#explore-export-png')) { exExportChart('png'); return; }
    if (event.target.closest('#explore-copy-link')) { navigator.clipboard.writeText(location.href).then(()=>{const button=document.querySelector('#explore-copy-link');button.textContent=exText('copied');setTimeout(()=>{button.textContent=exText('copyLink')},1600)}); return; }
  });
  host.addEventListener('change', event => {
    if (event.target.id==='explore-area') {
      exState.area=event.target.value;
      exState.entities=exState.entities.filter(id=>exState.area==='all'||exMeta(id).area===exState.area);
    } else if (event.target.id==='explore-start') {
      exState.start=Number(event.target.value); if(exState.start>exState.end) exState.end=exState.start;
    } else if (event.target.id==='explore-end') {
      exState.end=Number(event.target.value); if(exState.end<exState.start) exState.start=exState.end;
    } else return;
    exState.detail=null; exRender();
  });
  const search=document.querySelector('#explore-search');
  search.addEventListener('input',()=>{exState.search=search.value; exRenderSuggestions();});
  search.addEventListener('focus',exRenderSuggestions);
  search.addEventListener('keydown',event=>{if(event.key==='Escape'){search.value='';exState.search='';exRenderSuggestions();}});
  document.addEventListener('click',event=>{
    if(!event.target.closest('.explorer-entity-picker')) document.querySelector('#explore-suggestions').hidden=true;
  });
}
function exRenderControls() {
  document.querySelectorAll('[data-explore-i18n]').forEach(el=>el.textContent=exText(el.dataset.exploreI18n));
  document.querySelector('#explore-languages').setAttribute('aria-label',exText('language'));
  document.querySelector('#explore-platforms').setAttribute('aria-label',exText('platform'));
  document.querySelector('#explore-metrics').setAttribute('aria-label',exText('metric'));
  document.querySelector('#explore-export-svg').setAttribute('aria-label',`${exText('download')} · SVG`);
  document.querySelector('#explore-export-png').setAttribute('aria-label',`${exText('download')} · PNG`);
  document.querySelector('#explore-start').setAttribute('aria-label',exText('startYear'));
  document.querySelector('#explore-end').setAttribute('aria-label',exText('endYear'));
  const languageHost=document.querySelector('#explore-languages');
  languageHost.innerHTML=['zh','pt','en'].map(l=>`<button type="button" data-ex-language="${l}" class="${l===exState.language?'active':''}" aria-pressed="${l===exState.language}">${exText(l)}</button>`).join('');
  const platformHost=document.querySelector('#explore-platforms');
  platformHost.innerHTML=['both','press','facebook'].map(p=>`<button type="button" data-ex-platform="${p}" class="${p===exState.platform?'active':''}" aria-pressed="${p===exState.platform}">${exText(p)}</button>`).join('');
  document.querySelector('#explore-metrics').innerHTML=['percentage','count'].map(m=>`<button type="button" data-ex-metric="${m}" class="${m===exState.metric?'active':''}" aria-pressed="${m===exState.metric}">${exText(m)}</button>`).join('');
  const areas=[{id:'all',name:{zh:exText('allAreas'),en:exText('allAreas'),pt:exText('allAreas')}},...state.data.areas.filter(a=>a.id!=='OVERALL')];
  document.querySelector('#explore-area').innerHTML=areas.map(a=>`<option value="${a.id}" ${a.id===exState.area?'selected':''}>${exH(a.id==='all'?exText('allAreas'):a.name[state.lang])}</option>`).join('');
  for(const [id,value] of [['explore-start',exState.start],['explore-end',exState.end]]) {
    document.getElementById(id).innerHTML=Array.from({length:8},(_,i)=>2018+i).map(y=>`<option value="${y}" ${y===value?'selected':''}>${y}</option>`).join('');
  }
  document.querySelector('#explore-selected').innerHTML=exState.entities.map((id,i)=>`<span class="selected-chip" style="--entity:${EX_ENTITY_COLORS[i]}"><span>${exH(exName(id))}</span><button type="button" data-ex-remove="${id}" aria-label="${exH(exText('remove'))} ${exH(exName(id))}">×</button></span>`).join('');
  exRenderSuggestions();
}
function exRenderSuggestions() {
  const host=document.querySelector('#explore-suggestions');
  const search=document.querySelector('#explore-search');
  const query=exState.search.trim().toLocaleLowerCase();
  if(document.activeElement!==search || !query) {host.hidden=true;host.innerHTML='';return;}
  if(exState.entities.length>=4){host.innerHTML=`<p>${exText('limit')}</p>`;host.hidden=false;return;}
  const eligible=new Set(exFilteredPatterns(true).map(r=>r.entity));
  const matches=Object.keys(state.data.entity_meta).filter(id=>eligible.has(id)&&!exState.entities.includes(id))
    .filter(id=>[id,...Object.values(exMeta(id).name)].some(v=>v.toLocaleLowerCase().includes(query)))
    .sort((a,b)=>exName(a).localeCompare(exName(b),state.lang==='zh'?'zh-Hant':state.lang)).slice(0,12);
  host.innerHTML=matches.length?matches.map(id=>`<button type="button" data-ex-add="${id}"><strong>${exH(exName(id))}</strong><small>${exH(state.data.areas.find(a=>a.id===exMeta(id).area)?.name[state.lang]||'')}</small></button>`).join(''):`<p>${exText('noData')}</p>`;
  host.hidden=false;
}
function exSeries(rows) {
  const ids=exState.entities.length?exState.entities:['all'];
  const list=[];
  for(const id of ids) for(const platform of exPlatforms()) {
    const yearMap=new Map(rows.filter(r=>r.entity===id&&r.platform===platform).map(r=>[r.year,r]));
    if(yearMap.size) list.push({id,platform,name:id==='all'?(exState.area==='all'?exText('allAreas'):state.data.areas.find(a=>a.id===exState.area)?.name[state.lang]):exName(id),years:yearMap});
  }
  return list;
}
function exPlotPanel(series, allRows, panelId) {
  const years=Array.from({length:exState.end-exState.start+1},(_,i)=>exState.start+i);
  const left=66,right=897,top=22,bottom=278,height=bottom-top;
  const x=y=>left+(years.length===1?.5:(y-exState.start)/(years.length-1))*(right-left);
  const maxCount=Math.max(1,...series.flatMap(s=>[...s.years.values()].map(r=>r.present)));
  const rawStep=maxCount/4, magnitude=10**Math.floor(Math.log10(rawStep));
  const step=[1,2,5,10].find(v=>v>=rawStep/magnitude)*magnitude;
  const axisMax=exState.metric==='count'?step*4:100;
  const value=r=>exState.metric==='count'?r.present:r.present/r.n*100;
  const yy=v=>bottom-v/axisMax*height;
  const ticks=Array.from({length:5},(_,i)=>i*axisMax/4).map(v=>`<g><line x1="${left}" y1="${yy(v)}" x2="${right}" y2="${yy(v)}" stroke="#dce3e8"/><text x="${left-12}" y="${yy(v)+5}" text-anchor="end" class="svg-tick">${exState.metric==='count'?fmt(v):v+'%'}</text></g>`).join('');
  const yearsSvg=years.map(year=>`<text x="${x(year)}" y="${bottom+31}" text-anchor="middle" class="svg-year">${year}</text>`).join('');
  const strokes=series.map((s,i)=>{
    const entityIndex=exState.entities.indexOf(s.id);
    const color=exState.entities.length?EX_ENTITY_COLORS[Math.max(0,entityIndex)]:(s.platform==='press'?'#315f83':'#d67822');
    const ordered=years.map(year=>s.years.get(year)||null);
    let path='',drawing=false;
    ordered.forEach((r,j)=>{if(!r){drawing=false;return;}path+=`${drawing?' L':' M'}${x(years[j]).toFixed(1)} ${yy(value(r)).toFixed(1)}`;drawing=true;});
    const dash=s.platform==='facebook'&&exState.entities.length?'8 5':'';
    const label=`${s.name} · ${exText(s.platform)}`;
    const points=ordered.map((r,j)=>{
      if(!r)return '';
      const globalIndex=allRows.indexOf(r),rate=exPct(r.present,r.n);
      return `<circle cx="${x(years[j])}" cy="${yy(value(r))}" r="6.5" fill="${color}" stroke="white" stroke-width="2" tabindex="0" role="button" data-ex-point="${globalIndex}" aria-label="${exH(label)} ${years[j]}: ${rate}, ${r.present}/${r.n}${r.n<100?' · '+tx('smallN'):''}"><title>${exH(label)} · ${years[j]} · ${rate} (${fmt(r.present)}/${fmt(r.n)})${r.n<100?' · '+exH(tx('smallN')):''}</title></circle>`;
    }).join('');
    return `<g><path d="${path.trim()}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" ${dash?`stroke-dasharray="${dash}"`:''}/>${points}</g>`;
  }).join('');
  return `<svg class="explore-svg" viewBox="0 0 930 330" role="img" aria-label="${exH(exText('trend').replace('{language}',exText(exState.language)))}">${ticks}${yearsSvg}${strokes}</svg>`;
}
function exRenderChart() {
  const rows=exCurrentRows(); exLastRows=rows;
  const present=rows.reduce((a,r)=>a+r.present,0),total=rows.reduce((a,r)=>a+r.n,0);
  const pN=rows.filter(r=>r.platform==='press').reduce((a,r)=>a+r.n,0),fN=rows.filter(r=>r.platform==='facebook').reduce((a,r)=>a+r.n,0);
  const scopeKey=exState.platform==='both'?'scope':exState.platform==='press'?'scopePress':'scopeFacebook';
  document.querySelector('#explore-scope').textContent=exText(scopeKey).replace('{press}',fmt(pN)).replace('{facebook}',fmt(fN));
  const host=document.querySelector('#explore-chart');
  if(!total){host.innerHTML=`<p class="explore-empty">${exText('noData')}</p>`;document.querySelector('#explore-table').innerHTML='';return;}
  const allSeries=exSeries(rows);
  const split=exState.platform==='both'&&(exState.entities.length>1||exState.metric==='count');
  const panels=split?['press','facebook']:['both'];
  host.innerHTML=panels.map(panel=>{
    const series=panel==='both'?allSeries:allSeries.filter(s=>s.platform===panel);
    if(!series.length)return `<div class="explore-panel"><h4>${exText(panel)}</h4><p class="explore-empty">${exText('noData')}</p></div>`;
    const legend=series.map(s=>{
      const index=exState.entities.indexOf(s.id);
      const color=exState.entities.length?EX_ENTITY_COLORS[Math.max(0,index)]:(s.platform==='press'?'#315f83':'#d67822');
      const label=s.id==='all'?exText(s.platform):`${s.name}${panel==='both'?' · '+exText(s.platform):''}`;
      return `<span class="explore-legend-item"><i style="--series:${color};${s.platform==='facebook'&&exState.entities.length?'border-top-style:dashed;':''}"></i>${exH(label)}</span>`;
    }).join('');
    return `<div class="explore-panel">${split?`<h4>${exText(panel)}</h4>`:''}<div class="explore-legend">${legend}</div>${exPlotPanel(series,rows,panel)}</div>`;
  }).join('')+`<div class="explore-point-detail" id="explore-point-detail" aria-live="polite"></div>`;
  const point=rows[exState.detail];
  if(point){const label=point.entity==='all'?(exState.area==='all'?exText('allAreas'):state.data.areas.find(a=>a.id===exState.area)?.name[state.lang]):exName(point.entity);
    document.querySelector('#explore-point-detail').textContent=`${label} · ${exText(point.platform)} · ${point.year}: ${exPct(point.present,point.n)} (${fmt(point.present)}/${fmt(point.n)})`;
  }
  document.querySelectorAll('[data-ex-point]').forEach(el=>el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();exState.detail=Number(el.dataset.exPoint);exRenderChart();}}));
  const tableRows=rows.map(r=>`<tr><td>${r.year}</td><td>${exH(r.entity==='all'?(exState.area==='all'?exText('allAreas'):state.data.areas.find(a=>a.id===exState.area)?.name[state.lang]):exName(r.entity))}</td><td>${exText(r.platform)}</td><td>${fmt(r.present)}</td><td>${fmt(r.n)}</td><td>${exPct(r.present,r.n)}</td></tr>`).join('');
  document.querySelector('#explore-table').innerHTML=`<div class="explore-table-wrap"><table><thead><tr><th>${exText('years')}</th><th>${exText('profile')}</th><th>${exText('platform')}</th><th>${exText('present')}</th><th>${exText('total')}</th><th>${exText('rate')}</th></tr></thead><tbody>${tableRows}</tbody></table></div>`;
}
function exRenderProfiles() {
  const host=document.querySelector('#explore-profiles');
  if(!exState.entities.length){host.innerHTML='';return;}
  const rows=exFilteredPatterns();
  host.innerHTML=`<div class="profile-grid">${exState.entities.map((id,index)=>{
    const meta=exMeta(id),area=state.data.areas.find(a=>a.id===meta.area),items=rows.filter(r=>r.entity===id);
    const blocks=exPlatforms().map(platform=>{
      const subset=items.filter(r=>r.platform===platform),n=subset.reduce((a,r)=>a+r.count,0);
      if(!n)return `<div class="profile-platform"><strong>${exText(platform)}</strong><span>${exText('noPosts')}</span></div>`;
      const langValues=['zh','pt','en'].map(lang=>{
        const count=subset.reduce((a,r)=>a+r.count*EX_FLAGS[r.pattern][lang],0);
        return `<span class="profile-language ${lang===exState.language?'emphasis':''}">${exText(lang)} <b>${exPct(count,n)}</b></span>`;
      }).join('');
      const patternVals=state.data.patterns.map(code=>({code,count:subset.filter(r=>r.pattern===code).reduce((a,r)=>a+r.count,0)})).filter(x=>x.count);
      const patternBar=patternVals.map(v=>`<span style="width:${v.count/n*100}%;background:${patternColors[v.code]}" title="${exH(patternLabel(v.code))}: ${exPct(v.count,n)} · n=${fmt(v.count)}"></span>`).join('');
      const patternLegend=patternVals.map(v=>`<span><i style="background:${patternColors[v.code]}"></i>${exH(patternLabel(v.code))} ${exPct(v.count,n)}</span>`).join('');
      return `<div class="profile-platform"><div class="profile-platform-head"><strong>${exText(platform)}</strong></div><div class="profile-languages">${langValues}</div><div class="profile-stack">${patternBar}</div><div class="profile-patterns">${patternLegend}</div></div>`;
    }).join('');
    return `<details class="profile-card" ${exState.entities.length===1?'open':''} style="--entity:${EX_ENTITY_COLORS[index]}"><summary><span><strong>${exH(exName(id))}</strong><small>${exH(area?.name[state.lang]||'')}</small></span><span>${exPlatforms().map(p=>{const subset=items.filter(r=>r.platform===p),n=subset.reduce((a,r)=>a+r.count,0),k=subset.reduce((a,r)=>a+r.count*EX_FLAGS[r.pattern][exState.language],0);return `${exText(p)} ${exPct(k,n)} · n=${fmt(n)}`}).join('<br>')}</span></summary>${blocks}</details>`;
  }).join('')}</div>`;
}
function exDownload() {
  const fields=['entity_id','entity_name','policy_area_id','platform','year','language','present_n','denominator_n','percentage','year_from','year_to'];
  const quote=value=>`"${String(value??'').replaceAll('"','""')}"`;
  const lines=[fields.join(',')];
  for(const r of exLastRows) {
    const values=[r.entity==='all'?'':r.entity,r.entity==='all'?(exState.area==='all'?exText('allAreas'):state.data.areas.find(a=>a.id===exState.area)?.name[state.lang]):exName(r.entity),exState.area,r.platform,r.year,exState.language,r.present,r.n,(r.present/r.n*100).toFixed(4),exState.start,exState.end];
    lines.push(values.map(quote).join(','));
  }
  const blob=new Blob(['\ufeff'+lines.join('\r\n')+'\r\n'],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=`macao_language_${exState.language}_${exState.start}_${exState.end}_comparison.csv`;link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exBuildExportSvg(){
  const panels=[...document.querySelectorAll('#explore-chart .explore-panel')].filter(p=>p.querySelector('svg'));
  if(!panels.length)return null;
  const area=exState.area==='all'?exText('allAreas'):state.data.areas.find(a=>a.id===exState.area)?.name[state.lang];
  const subtitle=`${exText(exState.language)} · ${exText(exState.metric)} · ${area} · ${exState.start}–${exState.end}`;
  const panelHeight=520,height=130+panelHeight*panels.length;
  const content=panels.map((panel,index)=>{
    const top=100+index*panelHeight,heading=panel.querySelector('h4')?.textContent||exText(exState.platform);
    const legends=[...panel.querySelectorAll('.explore-legend-item')].map((item,i)=>{
      const color=item.querySelector('i')?.style.getPropertyValue('--series')||'#315f83';
      return `<line x1="40" y1="${top+46+i*21}" x2="64" y2="${top+46+i*21}" stroke="${color}" stroke-width="4"/><text x="73" y="${top+51+i*21}" font-size="15">${exH(item.textContent)}</text>`;
    }).join('');
    const chartTop=top+58+Math.max(1,panel.querySelectorAll('.explore-legend-item').length)*21;
    return `<text x="40" y="${top+17}" font-size="21" font-weight="700">${exH(heading)}</text>${legends}<g transform="translate(0,${chartTop})">${panel.querySelector('svg').innerHTML}</g><text x="480" y="${chartTop+345}" text-anchor="middle" font-size="15">${exH(exText('years'))} · ${exH(exText(exState.metric))}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${height}" viewBox="0 0 1000 ${height}"><style>text{font-family:Arial,sans-serif;fill:#172d3e}.svg-tick,.svg-year{font-size:15px}</style><rect width="100%" height="100%" fill="#fff"/><text x="40" y="40" font-size="25" font-weight="700">${exH(exText('trend').replace('{language}',exText(exState.language)))}</text><text x="40" y="68" font-size="16">${exH(subtitle)}</text>${content}<text x="40" y="${height-24}" font-size="13">gov.mo / ${exH(exText('facebook'))} · 2018–2025</text></svg>`;
}
function exExportChart(format){
  const markup=exBuildExportSvg();if(!markup)return;
  const stem=`macao_${exState.language}_${exState.metric}_${exState.start}-${exState.end}`;
  const save=(blob,ext)=>{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${stem}.${ext}`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
  if(format==='svg'){save(new Blob([markup],{type:'image/svg+xml;charset=utf-8'}),'svg');return;}
  const img=new Image(),source=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml;charset=utf-8'}));
  img.onload=()=>{const canvas=document.createElement('canvas');canvas.width=img.width*2;canvas.height=img.height*2;const ctx=canvas.getContext('2d');ctx.scale(2,2);ctx.drawImage(img,0,0);canvas.toBlob(blob=>{if(blob)save(blob,'png');URL.revokeObjectURL(source)},'image/png')};
  img.onerror=()=>URL.revokeObjectURL(source);
  img.src=source;
}
function exRender() {exRenderControls();exRenderChart();exRenderProfiles();exSyncURL();}
window.renderExplorer=()=>{if(!state.data?.entity_patterns)return;exSetup();exRender();};
