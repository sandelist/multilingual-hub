const T = {
  en: {
    skip:'Skip to findings',brand:'Language Visibility and Audience Design in Macao Public-Sector Communication · 2018–2025',navMix:'Language mix',navExplore:'Compare',navTime:'Over time',navAreas:'Policy areas',navTopics:'Words or terms',navMethod:'Methods & data',ariaSections:'Sections',ariaLanguage:'Language',ariaPlatform:'Platform',ariaTopics:'Word or term comparison',
    heroTitle:'Two language landscapes in Macao public communication: press releases and Facebook posts (2018–2025)',explore:'Explore findings',readMethod:'Methods',heroPtPress:'Press releases · Portuguese version',heroEnPress:'Press releases · English version',heroPtFacebook:'Facebook posts · substantive Portuguese',heroEnFacebook:'Facebook posts · substantive English',
    mixTitle:'Languages in press releases and Facebook posts (2018–2025)',mixNote:'Overall: 62,301 press releases. Area and word-or-term comparisons: 60,648 mapped, non-joint releases.',wordMethodNote:'Words or terms are matched in Chinese text. n counts items containing a term, not word occurrences. Press releases measure corresponding Portuguese or English versions; Facebook measures substantive language in the same post. These are associations, not causal effects.',smallNNote:'† Fewer than 100 items; interpret cautiously. A dash means no eligible observation, not 0%.',
    timeTitle:'How did the language mix of press releases and Facebook posts change by year?',press:'Press releases',facebook:'Facebook posts',items:'items',
    areaTitle:'Language by policy area and entity',portuguese:'Portuguese',english:'English',entityTitle:'{language} Facebook posts: entity shares',noObservations:'No observations',smallN:'Small group (n < 100)',allYears:'All years',areaDrilldown:'{area} · {language}',entityDrilldown:'{entity} · annual figures',selectEntity:'Select an entity for annual figures',closeDetails:'Close',
    wordTitlePress:'Which words or terms in Chinese text are associated with Portuguese or English versions?',wordTitleFacebook:'Which words or terms in Chinese Facebook text are associated with Portuguese or English in the same post?',topicPressPt:'Press releases · Portuguese',topicPressEn:'Press releases · English',topicFacebookPt:'Facebook posts · Portuguese',topicFacebookEn:'Facebook posts · English',topicBenchmark:'Overall {rate}% (dashed)',sortDifference:'Largest gap',sortFrequency:'Most items',wordItemCountPress:'{n} releases',wordItemCountFacebook:'{n} posts',wordTooltipPress:'{term}: {present} of {matching} releases containing this term had a {language} version ({rate}).',wordTooltipFacebook:'{term}: {present} of {matching} posts containing this term had substantive {language} text ({rate}).',
    methodTitle:'How to read the data',methodPressTitle:'Press releases',methodPressBody:'Each announcement counts once; languages reflect available versions.',methodFacebookTitle:'Facebook posts',methodFacebookBody:'Each eligible post counts once; only substantive written language counts. Blank posts and pure reposts are excluded.',downloadTitle:'Download charts and data',researchers:'Researchers: Bess Che and Davis Ip',sourceOne:'Sources: gov.mo press releases; official Facebook accounts',sourceTwo:'Press-release collection: macau-gov-news-scraper',sourceThree:'2018–2025; public universities excluded',
    pattern:{'01_zh':'Chinese only','02_en':'English only','03_pt':'Portuguese only','04_zh+en':'Chinese + English','05_zh+pt':'Chinese + Portuguese','06_en+pt':'English + Portuguese','07_zh+en+pt':'Chinese + Portuguese + English','blank':'None of the three'},
    entities:{'Government Information Bureau (GCS)':'Government Information Bureau','Monetary Authority of Macao (AMCM)':'Monetary Authority of Macao','Macao Trade and Investment Promotion Institute (IPIM)':'Commerce and Investment Promotion Institute','Macao Government Tourism Office (MGTO / DST)':'Macao Government Tourism Office','Sports Bureau (ID)':'Sports Bureau','All other entities':'All other entities'},
  },
  zh: {
    skip:'跳至研究結果',brand:'澳門公共機構傳訊中的語言能見度與受眾設計 · 2018–2025',navMix:'語言組合',navExplore:'比較與趨勢',navTime:'年度變化',navAreas:'政策範疇',navTopics:'詞語',navMethod:'方法與數據',ariaSections:'頁面導覽',ariaLanguage:'語言',ariaPlatform:'平台',ariaTopics:'詞語比較',
    heroTitle:'澳門公共傳訊的雙重語言景觀：新聞稿與Facebook貼文（2018–2025）',explore:'探索結果',readMethod:'研究方法',heroPtPress:'新聞稿 · 葡文版本',heroEnPress:'新聞稿 · 英文版本',heroPtFacebook:'Facebook貼文 · 實質葡文',heroEnFacebook:'Facebook貼文 · 實質英文',
    mixTitle:'新聞稿與Facebook貼文的語言分佈（2018–2025）',mixNote:'整體：62,301篇新聞稿；範疇及詞語比較：60,648篇已對應實體、非聯合發布的新聞稿。',wordMethodNote:'只在中文文字中查找詞語；n是含該詞的項目數，不是詞語出現次數。新聞稿計相應葡／英文版本；Facebook計同一貼文中實質葡／英文文字。結果只顯示關聯，並非因果。',smallNNote:'† 少於100項，解讀宜審慎。破折號表示沒有合資格資料，並非0%。',
    timeTitle:'新聞稿與Facebook貼文的語言組合如何逐年變化？',press:'新聞稿',facebook:'Facebook貼文',items:'項',
    areaTitle:'政策範疇與機構的語言差異',portuguese:'葡文',english:'英文',entityTitle:'{language}Facebook貼文：各實體佔比',noObservations:'沒有資料',smallN:'樣本較少（n < 100）',allYears:'全部年份',areaDrilldown:'{area} · {language}',entityDrilldown:'{entity} · 年度數據',selectEntity:'點選部門查看年度數據',closeDetails:'收起',
    wordTitlePress:'中文內容出現哪些詞時，較可能有葡文或英文版本？',wordTitleFacebook:'中文Facebook貼文出現哪些詞時，較常同時含有葡文或英文文字？',topicPressPt:'新聞稿 · 葡文',topicPressEn:'新聞稿 · 英文',topicFacebookPt:'Facebook貼文 · 葡文',topicFacebookEn:'Facebook貼文 · 英文',topicBenchmark:'整體 {rate}%（虛線）',sortDifference:'高於整體比例',sortFrequency:'符合項目最多',wordItemCountPress:'{n}篇新聞稿',wordItemCountFacebook:'{n}則貼文',wordTooltipPress:'{term}：{matching}篇含該詞的新聞稿中，{present}篇有{language}版本（{rate}）。',wordTooltipFacebook:'{term}：{matching}則含該詞的貼文中，{present}則有實質{language}文字（{rate}）。',
    methodTitle:'如何解讀數據？',methodPressTitle:'新聞稿',methodPressBody:'每篇消息計一次；按語言版本是否提供分類。',methodFacebookTitle:'Facebook貼文',methodFacebookBody:'每篇合資格貼文計一次；只計實質文字。空白及純轉發不計。',downloadTitle:'下載圖表與數據',researchers:'研究者：Bess Che、Davis Ip',sourceOne:'來源：gov.mo新聞稿、官方Facebook帳號',sourceTwo:'新聞稿採集：macau-gov-news-scraper',sourceThree:'2018–2025年；不含公立大學',
    pattern:{'01_zh':'僅中文','02_en':'僅英文','03_pt':'僅葡文','04_zh+en':'中文＋英文','05_zh+pt':'中文＋葡文','06_en+pt':'英文＋葡文','07_zh+en+pt':'中文＋葡文＋英文','blank':'三種語言皆無'},
    entities:{'Government Information Bureau (GCS)':'新聞局','Monetary Authority of Macao (AMCM)':'澳門金融管理局','Macao Trade and Investment Promotion Institute (IPIM)':'澳門貿易投資促進局','Macao Government Tourism Office (MGTO / DST)':'旅遊局','Sports Bureau (ID)':'體育局','All other entities':'其他實體'},
  },
  pt: {
    skip:'Ir para os resultados',brand:'Visibilidade linguística e adequação aos públicos na comunicação das entidades públicas de Macau · 2018–2025',navMix:'Línguas',navExplore:'Comparar',navTime:'Evolução',navAreas:'Áreas',navTopics:'Palavras ou termos',navMethod:'Métodos e dados',ariaSections:'Secções',ariaLanguage:'Língua',ariaPlatform:'Canal',ariaTopics:'Comparação de palavras ou termos',
    heroTitle:'Dois panoramas linguísticos da comunicação pública de Macau: comunicados e publicações no Facebook (2018–2025)',explore:'Explorar resultados',readMethod:'Métodos',heroPtPress:'Comunicados · versão portuguesa',heroEnPress:'Comunicados · versão inglesa',heroPtFacebook:'Facebook · português substantivo',heroEnFacebook:'Facebook · inglês substantivo',
    mixTitle:'Línguas nos comunicados e no Facebook (2018–2025)',mixNote:'Visão geral: 62 301 comunicados. Comparações por área e palavras ou termos: 60 648 comunicados identificados, sem divulgação conjunta.',wordMethodNote:'As palavras ou termos são procurados no texto chinês. n conta itens que contêm o termo, não ocorrências da palavra. Nos comunicados, mede-se a disponibilidade de versões em português ou inglês; no Facebook, a presença substantiva destas línguas na mesma publicação. São associações, não efeitos causais.',smallNNote:'† Menos de 100 itens; interpretar com cautela. O travessão indica ausência de observações elegíveis, não 0%.',
    timeTitle:'Como evoluiu a combinação linguística dos comunicados e das publicações no Facebook?',press:'Comunicados',facebook:'Publicações no Facebook',items:'itens',
    areaTitle:'Línguas por área e entidade',portuguese:'Português',english:'Inglês',entityTitle:'Publicações em {language} no Facebook: quotas por entidade',noObservations:'Sem observações',smallN:'Grupo pequeno (n < 100)',allYears:'Todos os anos',areaDrilldown:'{area} · {language}',entityDrilldown:'{entity} · por ano',selectEntity:'Seleccione uma entidade para ver os anos',closeDetails:'Fechar',
    wordTitlePress:'Que palavras ou termos no texto chinês se associam a versões em português ou inglês?',wordTitleFacebook:'Que palavras ou termos no texto chinês do Facebook se associam a português ou inglês na mesma publicação?',topicPressPt:'Comunicados · português',topicPressEn:'Comunicados · inglês',topicFacebookPt:'Facebook · português',topicFacebookEn:'Facebook · inglês',topicBenchmark:'Global {rate}% (tracejado)',sortDifference:'Maior diferença',sortFrequency:'Mais itens',wordItemCountPress:'{n} comunicados',wordItemCountFacebook:'{n} publicações',wordTooltipPress:'{term}: {present} de {matching} comunicados com este termo tinham versão em {language} ({rate}).',wordTooltipFacebook:'{term}: {present} de {matching} publicações com este termo continham texto substantivo em {language} ({rate}).',
    methodTitle:'Como interpretar os dados?',methodPressTitle:'Comunicados',methodPressBody:'Cada comunicado conta uma vez; as línguas indicam versões disponíveis.',methodFacebookTitle:'Publicações no Facebook',methodFacebookBody:'Cada publicação elegível conta uma vez; só conta texto substantivo. Excluem-se publicações vazias e meras partilhas.',downloadTitle:'Descarregar gráficos e dados',researchers:'Investigadores: Bess Che e Davis Ip',sourceOne:'Fontes: comunicados do gov.mo; contas oficiais no Facebook',sourceTwo:'Recolha dos comunicados: macau-gov-news-scraper',sourceThree:'2018–2025; universidades públicas excluídas',
    pattern:{'01_zh':'Apenas chinês','02_en':'Apenas inglês','03_pt':'Apenas português','04_zh+en':'Chinês + inglês','05_zh+pt':'Chinês + português','06_en+pt':'Inglês + português','07_zh+en+pt':'Chinês + português + inglês','blank':'Nenhuma das três'},
    entities:{'Government Information Bureau (GCS)':'Gabinete de Comunicação Social','Monetary Authority of Macao (AMCM)':'Autoridade Monetária de Macau','Macao Trade and Investment Promotion Institute (IPIM)':'Instituto de Promoção do Comércio e do Investimento de Macau','Macao Government Tourism Office (MGTO / DST)':'Direcção dos Serviços de Turismo','Sports Bureau (ID)':'Instituto do Desporto','All other entities':'Outras entidades'},
  }
};
const keywordNames = {
  '行政會':['Executive Council','Conselho Executivo'],'法案':['Bills','Projectos de lei'],'財政':['Public finance','Finanças públicas'],
  '行政長官':['Chief Executive','Chefe do Executivo'],'投資':['Investment','Investimento'],'稅務':['Taxation','Tributação'],
  '經貿':['Trade and economy','Comércio e economia'],'貸款':['Loans','Empréstimos'],'博彩':['Gaming','Jogo'],
  '立法會':['Legislative Assembly','Assembleia Legislativa'],'施政報告':['Policy Address','Linhas de Acção Governativa'],
  '醫療':['Healthcare','Cuidados de saúde'],'客源市場':['Visitor source markets','Mercados emissores de visitantes'],
  '體育盛事':['Major sporting events','Grandes eventos desportivos'],'格蘭披治':['Grand Prix','Grande Prémio'],
  '大賽車':['Grand Prix','Grande Prémio'],'入境旅客':['Inbound visitors','Visitantes à entrada'],
  '藝術節':['Arts festival','Festival de Artes'],'旅遊業':['Tourism industry','Indústria do turismo'],
  '會展':['Conventions and exhibitions','Convenções e exposições'],'美食':['Gastronomy','Gastronomia'],
  '國際':['International','Internacional'],'世界':['World','Mundo'],'旅遊':['Tourism','Turismo'],
  '金融':['Finance','Finanças'],'保險':['Insurance','Seguros'],'銀行':['Banking','Banca'],
  '現代金融':['Modern finance','Finanças modernas'],'施政':['Governance','Governação'],
  '人民幣':['Renminbi','Renminbi'],'資助':['Funding','Apoios'],'貨幣':['Currency','Moeda'],
  '個人資料':['Personal data','Dados pessoais'],'澄清':['Clarification','Esclarecimento'],
  '期限':['Deadline','Prazo'],'基金':['Fund','Fundo'],'馬拉松':['Marathon','Maratona'],
  '盛事':['Major events','Grandes eventos'],'體育':['Sports','Desporto'],'嘉年華':['Carnival','Carnaval'],
  '煙花':['Fireworks','Fogo-de-artifício'],'運動員':['Athletes','Atletas'],'藝術':['Arts','Artes']
};
const patternColors={'01_zh':'#315f83','02_en':'#e5a425','03_pt':'#ad3e54','04_zh+en':'#7dabcc','05_zh+pt':'#dd8790','06_en+pt':'#4d9c8e','07_zh+en+pt':'#755aa2','blank':'#aab4bd'};
const requestedLang=new URLSearchParams(location.search).get('lang');
const state={lang:['zh','en','pt'].includes(requestedLang)?requestedLang:(localStorage.getItem('macaoLanguage')||'zh'),data:null,platform:'press',year:2020,areaLanguage:'pt',selectedArea:null,areaYear:'all',selectedEntity:null,entitySort:'count_desc',topicPanel:1,topicSort:'difference',topicMin:300,highlight:null};
const $=s=>document.querySelector(s);
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function tx(key){return T[state.lang][key]||key;}
function fmt(n){return new Intl.NumberFormat(state.lang==='pt'?'pt-PT':state.lang==='zh'?'zh-Hant':'en-GB').format(n);}
function pct(n,digits=1){return new Intl.NumberFormat(state.lang==='pt'?'pt-PT':state.lang==='zh'?'zh-Hant':'en-GB',{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(Number(n))+'%';}
function template(s,o){return s.replace(/\{(\w+)\}/g,(_,key)=>o[key]??'');}
function setLanguage(lang){state.lang=lang;localStorage.setItem('macaoLanguage',lang);document.documentElement.lang=lang==='zh'?'zh-Hant':lang==='en'?'en-GB':'pt-PT';document.title=tx('brand');document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=tx(el.dataset.i18n));document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',tx(el.dataset.i18nAria)));document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang));});renderAll();}
function patternLabel(code){return tx('pattern')[code]||code;}
function renderHero(){for(const platform of ['press','facebook']){const rows=state.data.overall[platform],n=rows[0].n;for(const language of ['pt','en']){const count=rows.filter(r=>r.pattern.includes(language)).reduce((sum,r)=>sum+r.count,0);$(`#hero-${language}-${platform}`).textContent=pct(count/n*100);}}}
function segmentHtml(x,vertical=false,total=null){const width=vertical?'height':'width';const basis=vertical?Math.max(0,x.pct):Math.max(0,x.pct);const label=`${patternLabel(x.pattern)}: ${pct(x.pct)} · ${fmt(x.count)} / ${fmt(total??x.n??0)}`;return `<span class="stack-segment ${state.highlight&&state.highlight!==x.pattern?'dimmed':''}" style="${width}:${basis}%;background:${patternColors[x.pattern]}" title="${escapeHtml(label)}" role="img" ${vertical?'':'tabindex="0"'} aria-label="${escapeHtml(label)}"></span>`;}
function renderOverall(){const d=state.data.overall;$('#overall-chart').innerHTML=['press','facebook'].map(p=>{const n=d[p][0].n;return `<div class="overall-row"><div class="overall-label"><strong>${tx(p)}</strong></div><div class="stack" role="img" aria-label="${escapeHtml(tx(p))}">${d[p].map(x=>segmentHtml(x,false,n)).join('')}</div><div class="overall-total">n=${fmt(n)}</div></div>`}).join('');$('#pattern-legend').innerHTML=state.data.patterns.map(code=>`<button type="button" class="legend-button ${state.highlight===code?'active':''}" data-pattern="${code}" aria-pressed="${state.highlight===code}"><i class="swatch" style="background:${patternColors[code]}"></i>${escapeHtml(patternLabel(code))}</button>`).join('');document.querySelectorAll('[data-pattern]').forEach(b=>b.addEventListener('click',()=>{state.highlight=state.highlight===b.dataset.pattern?null:b.dataset.pattern;renderOverall();renderAnnual();}));}
function renderAnnual(){document.querySelectorAll('[data-platform]').forEach(b=>{b.classList.toggle('active',b.dataset.platform===state.platform);b.setAttribute('aria-pressed',String(b.dataset.platform===state.platform));});const rows=state.data.annual[state.platform];if(!rows.some(r=>r.year===state.year))state.year=2020;$('#annual-chart').innerHTML=rows.map(r=>{const featured=(state.platform==='press'&&r.year===2020)||(state.platform==='facebook'&&r.year===2025);return `<button type="button" class="annual-column ${state.year===r.year?'selected':''} ${featured?'featured':''}" data-year="${r.year}" aria-label="${r.year}, ${fmt(r.n)} ${tx('items')}" aria-pressed="${state.year===r.year}"><span class="stack">${r.patterns.map(x=>segmentHtml(x,true,r.n)).join('')}</span><span class="annual-year">${r.year}</span></button>`;}).join('');document.querySelectorAll('[data-year]').forEach(b=>b.addEventListener('click',()=>{state.year=Number(b.dataset.year);renderAnnual();}));const r=rows.find(x=>x.year===state.year);const nonzero=r.patterns.filter(x=>x.count>0).sort((a,b)=>b.count-a.count);$('#annual-detail').innerHTML=`<div class="year-summary"><strong>${r.year} · ${fmt(r.n)} ${tx('items')}</strong></div><div class="year-patterns">${nonzero.map(x=>`<span class="year-pattern"><i class="swatch" style="background:${patternColors[x.pattern]}"></i>${escapeHtml(patternLabel(x.pattern))} <b>${pct(x.pct)}</b></span>`).join('')}</div>`;}
function sumRows(rows,platform,year='all'){
  const matched=rows.filter(r=>r.platform===platform&&(year==='all'||r.year===year));
  const count=matched.reduce((n,r)=>n+r.count,0),n=matched.reduce((n,r)=>n+r.n,0);
  return {count,n,pct:n?count/n*100:null};
}
function rateLabel(v){return v.n?`${pct(v.pct)}${v.n<100?` <sup title="${tx('smallN')}">†</sup>`:''} <small>n=${fmt(v.n)}</small>`:'—';}
function renderEntityTrend(rows){
  const years=Array.from({length:8},(_,i)=>2018+i), left=48,right=770,top=18,bottom=240;
  const x=year=>left+(year-2018)/7*(right-left), y=rate=>bottom-rate/100*(bottom-top);
  const grid=[0,50,100].map(rate=>`<g><line x1="${left}" x2="${right}" y1="${y(rate)}" y2="${y(rate)}" stroke="#dce3e8"/><text x="${left-8}" y="${y(rate)+5}" text-anchor="end" class="svg-tick">${rate}%</text></g>`).join('');
  const labels=years.map(year=>`<text x="${x(year)}" y="${bottom+27}" text-anchor="middle" class="svg-year">${year}</text>`).join('');
  const lines=['press','facebook'].map(platform=>{
    const values=years.map(year=>sumRows(rows,platform,year)),color=platform==='press'?'#315f83':'#d67822';
    let path='',active=false;
    values.forEach((v,i)=>{if(!v.n){active=false;return;}path+=`${active?' L':' M'}${x(years[i]).toFixed(1)} ${y(v.pct).toFixed(1)}`;active=true;});
    const points=values.map((v,i)=>v.n?`<circle cx="${x(years[i])}" cy="${y(v.pct)}" r="6" fill="${color}" stroke="#fff" stroke-width="2" tabindex="0" aria-label="${escapeHtml(`${years[i]} · ${tx(platform)} · ${pct(v.pct)} · ${fmt(v.count)} / ${fmt(v.n)}`)}"><title>${escapeHtml(`${years[i]} · ${tx(platform)} · ${pct(v.pct)} · ${fmt(v.count)} / ${fmt(v.n)}`)}</title></circle>`:'').join('');
    return `<g><path d="${path.trim()}" fill="none" stroke="${color}" stroke-width="3" ${platform==='facebook'?'stroke-dasharray="8 5"':''}/>${points}</g>`;
  }).join('');
  return `<svg class="entity-trend-svg" viewBox="0 0 800 290" role="img" aria-label="${escapeHtml(tx('press'))} / ${escapeHtml(tx('facebook'))}, 2018–2025">${grid}${labels}${lines}</svg>`;
}
function renderAreaDetail(){
  const host=$('#area-detail');
  if(!state.selectedArea){host.hidden=true;host.innerHTML='';return;}
  host.hidden=false;
  const area=state.data.areas.find(a=>a.id===state.selectedArea),lang=state.areaLanguage;
  const all=state.data.entity_year.filter(r=>r.area===state.selectedArea&&r.language===lang);
  const name=area.name[state.lang];
  const years=['all',2018,2019,2020,2021,2022,2023,2024,2025];
  const yearButtons=years.map(year=>{
    const press=sumRows(all,'press',year),fb=sumRows(all,'facebook',year);
    return `<button type="button" class="area-year-button ${state.areaYear===year?'active':''}" data-area-year="${year}" aria-pressed="${state.areaYear===year}"><strong>${year==='all'?tx('allYears'):year}</strong><span><i class="key-press"></i>${press.n?pct(press.pct):'—'} <i class="key-facebook"></i>${fb.n?pct(fb.pct):'—'}</span></button>`;
  }).join('');
  const ids=[...new Set(all.map(r=>r.entity))];
  const entities=ids.map(id=>{
    const rows=all.filter(r=>r.entity===id),active=rows.filter(r=>state.areaYear==='all'||r.year===state.areaYear);
    return {id,name:rows[0].name[state.lang]||rows[0].name.en,press:sumRows(active,'press'),facebook:sumRows(active,'facebook')};
  }).sort((a,b)=>{
    const [field,direction]=state.entitySort.split('_');
    if(field==='name')return a.name.localeCompare(b.name,state.lang==='zh'?'zh-Hant':state.lang)*(direction==='asc'?1:-1);
    const value=e=>field==='count'?e.press.n+e.facebook.n:e[field].pct;
    const av=value(a),bv=value(b);
    if(av===null)return bv===null?0:1;
    if(bv===null)return -1;
    return (direction==='desc'?bv-av:av-bv)||a.name.localeCompare(b.name,state.lang==='zh'?'zh-Hant':state.lang);
  });
  const sortLabels={zh:['發稿量','新聞稿比例','Facebook比例','名稱'],en:['Item count','Press-release rate','Facebook rate','Name'],pt:['Número de itens','Percentagem dos comunicados','Percentagem no Facebook','Nome']}[state.lang];
  const orderLabels={zh:['高至低','低至高'],en:['High to low','Low to high'],pt:['Decrescente','Crescente']}[state.lang];
  const sortOptions=['count','press','facebook','name'].flatMap((field,i)=>['desc','asc'].map((direction,j)=>`<option value="${field}_${direction}" ${state.entitySort===`${field}_${direction}`?'selected':''}>${sortLabels[i]} · ${field==='name'?(j?'A–Z':'Z–A'):orderLabels[j]}</option>`)).join('');
  const entityList=entities.map(e=>`<button type="button" class="entity-select ${state.selectedEntity===e.id?'active':''}" data-entity="${e.id}" aria-pressed="${state.selectedEntity===e.id}"><span class="entity-select-name">${escapeHtml(e.name)}</span><span class="entity-select-rate"><i class="key-press"></i>${rateLabel(e.press)}</span><span class="entity-select-rate"><i class="key-facebook"></i>${rateLabel(e.facebook)}</span></button>`).join('');
  let trend='';
  if(state.selectedEntity){
    const item=all.find(r=>r.entity===state.selectedEntity);
    if(item){
      const rows=all.filter(r=>r.entity===state.selectedEntity);
      trend=`<div class="entity-trend"><h4>${escapeHtml(template(tx('entityDrilldown'),{entity:item.name[state.lang]||item.name.en}))}</h4>${renderEntityTrend(rows)}<details class="entity-trend-data"><summary>${tx('allYears')}</summary><div class="trend-header"><span></span><span>${tx('press')}</span><span>${tx('facebook')}</span></div>${Array.from({length:8},(_,i)=>2018+i).map(year=>`<div class="trend-row"><strong>${year}</strong><span>${rateLabel(sumRows(rows,'press',year))}</span><span>${rateLabel(sumRows(rows,'facebook',year))}</span></div>`).join('')}</details></div>`;
    }
  }
  host.innerHTML=`<div class="area-detail-head"><h3>${escapeHtml(template(tx('areaDrilldown'),{area:name,language:tx(lang==='pt'?'portuguese':'english')}))}</h3><div class="area-detail-actions"><select id="entity-sort" aria-label="${escapeHtml({zh:'機構排序',en:'Sort entities',pt:'Ordenar entidades'}[state.lang])}">${sortOptions}</select><button type="button" class="close-detail" id="close-area-detail">${tx('closeDetails')} ×</button></div></div><div class="area-key detail-key"><span><i class="key-press"></i>${tx('press')}</span><span><i class="key-facebook"></i>${tx('facebook')}</span></div><div class="area-year-strip">${yearButtons}</div><div class="entity-table-head"><span></span><span>${tx('press')}</span><span>${tx('facebook')}</span></div><div class="entity-select-list">${entityList||`<p>${tx('noObservations')}</p>`}</div>${trend}`;
  host.querySelector('#close-area-detail').addEventListener('click',()=>{state.selectedArea=null;state.selectedEntity=null;renderAreas();});
  host.querySelector('#entity-sort').addEventListener('change',event=>{state.entitySort=event.target.value;renderAreaDetail();});
  host.querySelectorAll('[data-area-year]').forEach(b=>b.addEventListener('click',()=>{state.areaYear=b.dataset.areaYear==='all'?'all':Number(b.dataset.areaYear);state.selectedEntity=null;renderAreaDetail();}));
  host.querySelectorAll('[data-entity]').forEach(b=>b.addEventListener('click',()=>{state.selectedEntity=state.selectedEntity===b.dataset.entity?null:b.dataset.entity;renderAreaDetail();}));
}
function renderAreas(){
  document.querySelectorAll('[data-area-language]').forEach(b=>{b.classList.toggle('active',b.dataset.areaLanguage===state.areaLanguage);b.setAttribute('aria-pressed',String(b.dataset.areaLanguage===state.areaLanguage));});
  const lang=state.areaLanguage;
  $('#area-chart').innerHTML=state.data.areas.map(a=>{
    const name=a.name[state.lang],values=a[lang];
    const bar=(platform,short)=>{const v=values[platform],missing=v.pct===null;return `<div class="area-bar-line" tabindex="0" title="${escapeHtml(name)} · ${tx(platform)}: ${missing?tx('noObservations'):`${fmt(v.count)} / ${fmt(v.n)}${v.n<100?' · '+tx('smallN'):''}`}"><small>${short}</small><span class="bar-track">${missing?'':`<span class="bar-fill ${platform}" style="display:block;width:${v.pct}%"></span>`}</span><span class="bar-value ${missing?'missing':''}">${missing?'—':pct(v.pct)+(v.n<100?' †':'')}</span></div>`};
    const label=a.id==='OVERALL'?`<span class="area-name">${escapeHtml(name)}</span>`:`<button type="button" class="area-name area-name-button ${state.selectedArea===a.id?'active':''}" data-area="${a.id}" aria-pressed="${state.selectedArea===a.id}">${escapeHtml(name)} <span aria-hidden="true">↗</span></button>`;
    return `<div class="area-row ${a.id==='OVERALL'?'overall-area':''} ${state.selectedArea===a.id?'selected-area':''}">${label}<div class="area-bars">${bar('press','PR')}${bar('facebook','FB')}</div></div>`;
  }).join('');
  document.querySelectorAll('[data-area]').forEach(b=>b.addEventListener('click',()=>{state.selectedArea=b.dataset.area;state.areaYear='all';state.selectedEntity=null;renderAreas();$('#area-detail').scrollIntoView({behavior:'smooth',block:'start'});}));
  renderAreaDetail();
  $('#entity-title').textContent=template(tx('entityTitle'),{language:tx(lang==='pt'?'portuguese':'english')});
  $('#entity-chart').innerHTML=`<div class="entity-list">${state.data.concentration[lang].map(e=>`<div class="entity-row" tabindex="0" title="${fmt(e.count)} / ${fmt(e.n)}"><span>${escapeHtml(tx('entities')[e.entity]||e.entity)}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${e.pct}%"></span></span><b>${pct(e.pct)}</b></div>`).join('')}</div>`;
}
function renderTopics(){
  const labels=['topicPressPt','topicPressEn','topicFacebookPt','topicFacebookEn'];
  const isFb=state.topicPanel>=3;
  $('#word-title').textContent=tx(isFb?'wordTitleFacebook':'wordTitlePress');
  $('#topic-controls').innerHTML=labels.map((label,i)=>`<button type="button" data-panel="${i+1}" class="${state.topicPanel===i+1?'active':''}" aria-pressed="${state.topicPanel===i+1}">${tx(label)}</button>`).join('');
  document.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{state.topicPanel=Number(b.dataset.panel);renderTopics();}));
  document.querySelectorAll('[data-topic-sort]').forEach(b=>{b.classList.toggle('active',b.dataset.topicSort===state.topicSort);b.setAttribute('aria-pressed',String(b.dataset.topicSort===state.topicSort));});
  const panelRows=state.data.keywords.filter(r=>r.panel===state.topicPanel);
  const rows=panelRows.filter(r=>r.matching_n>=state.topicMin).sort((a,b)=>state.topicSort==='frequency'?b.matching_n-a.matching_n:b.difference_pp-a.difference_pp);
  const baseline=panelRows[0].baseline,max=[100,70,12,65][state.topicPanel-1];
  $('#topic-min').value=String(state.topicMin);
  $('#topic-min').setAttribute('aria-label',{zh:'最少符合項目',en:'Minimum matching items',pt:'Número mínimo de itens correspondentes'}[state.lang]);
  if(!rows.length){$('#topic-chart').innerHTML=`<p class="explore-empty">${tx('noObservations')}</p>`;return;}
  $('#topic-chart').innerHTML=`<div class="topic-heading"><p>${template(tx('topicBenchmark'),{rate:new Intl.NumberFormat(state.lang==='pt'?'pt-PT':'en-GB',{minimumFractionDigits:1,maximumFractionDigits:1}).format(baseline)})}</p></div><div class="topic-list">${rows.map(r=>{
    const descriptor=state.lang==='zh'?'':(keywordNames[r.keyword]||[])[state.lang==='pt'?1:0];
    const language=tx(state.topicPanel%2?'portuguese':'english');
    const title=template(tx(isFb?'wordTooltipFacebook':'wordTooltipPress'),{term:r.keyword,present:fmt(r.present_n),matching:fmt(r.matching_n),language:state.lang==='zh'?language:language.toLowerCase(),rate:pct(r.pct)});
    const unit=state.lang==='zh'?'百分點':state.lang==='pt'?'p.p.':'pp';
    return `<div class="topic-row" tabindex="0" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}"><span class="topic-term">${escapeHtml(r.keyword)}${descriptor?`<small>${escapeHtml(descriptor)}</small>`:''}</span><span class="topic-track ${isFb?'facebook-track':''}"><span class="topic-fill" style="display:block;width:${Math.min(100,r.pct/max*100)}%"></span><span class="topic-benchmark" style="left:${baseline/max*100}%"></span></span><span class="topic-value">${pct(r.pct)}<small>+${pct(r.difference_pp).replace('%','')} ${unit} · ${template(tx(isFb?'wordItemCountFacebook':'wordItemCountPress'),{n:fmt(r.matching_n)})}</small></span></div>`;
  }).join('')}</div><div class="topic-axis"><span>0%</span><span>${pct(max/2,0)}</span><span>${pct(max,0)}</span></div>`;
}
function renderDownloads(){
  const labels={
    zh:['整體語言分佈','新聞稿年度語言分佈','Facebook貼文年度語言分佈','各政策範疇葡文使用情況','各政策範疇英文使用情況','詞語與葡／英文分析'],
    en:['Overall language distribution','Annual press-release language distribution','Annual Facebook-post language distribution','Portuguese by policy area','English by policy area','Words or terms and language analysis'],
    pt:['Distribuição linguística geral','Distribuição anual dos comunicados','Distribuição anual das publicações no Facebook','Português por área de tutela','Inglês por área de tutela','Palavras ou termos e análise linguística']};
  const figures=[
    ['plot_01_overall_language_mix','plot1_overall.csv'],
    ['plot_02_press_release_annual_mix','plot2_press_annual.csv'],
    ['plot_03_facebook_annual_mix','plot3_facebook_annual.csv'],
    ['plot_04_portuguese_policy_areas','plot4_portuguese_areas.csv'],
    ['plot_05_english_policy_areas','plot5_english_areas.csv'],
    ['plot_06_selected_keywords','plot6_keywords.csv']];
  const extras={
    zh:[['plot4_portuguese_entities.csv','各實體葡文使用情況'],['plot5_english_entities.csv','各實體英文使用情況'],['keywords_expanded.csv','擴展詞語分析'],['entity_year_language.csv','各部門年度語言分佈'],['entity_year_patterns.csv','各部門年度語言組合'],['policy_areas.csv','政策範疇分類']],
    en:[['plot4_portuguese_entities.csv','Portuguese by entity'],['plot5_english_entities.csv','English by entity'],['keywords_expanded.csv','Extended word-or-term analysis'],['entity_year_language.csv','Annual language distribution by entity'],['entity_year_patterns.csv','Annual language patterns by entity'],['policy_areas.csv','Policy-area classification']],
    pt:[['plot4_portuguese_entities.csv','Português por entidade'],['plot5_english_entities.csv','Inglês por entidade'],['keywords_expanded.csv','Análise alargada de palavras ou termos'],['entity_year_language.csv','Distribuição anual por entidade'],['entity_year_patterns.csv','Combinações linguísticas anuais por entidade'],['policy_areas.csv','Classificação das áreas de tutela']]};
  const more={zh:'更多數據表',en:'More data tables',pt:'Mais tabelas de dados'}[state.lang];
  $('#downloads').innerHTML=`<div class="download-figure-list">${figures.map(([stem,csv],i)=>`<div class="download-figure-row"><strong>${labels[state.lang][i]}</strong><span><a href="figures/${stem}.png" download aria-label="${labels[state.lang][i]} PNG">PNG</a><a href="figures/${stem}.svg" download aria-label="${labels[state.lang][i]} SVG">SVG</a><a href="data/${csv}" download aria-label="${labels[state.lang][i]} CSV">CSV</a></span></div>`).join('')}</div><details class="download-extra"><summary>${more}</summary><div class="download-extra-links">${extras[state.lang].map(([file,label])=>`<a href="data/${file}" download>${label} · CSV</a>`).join('')}</div></details>`;
}
function renderAll(){if(!state.data)return;renderHero();renderOverall();renderAnnual();renderAreas();renderTopics();renderDownloads();if(window.renderExplorer)window.renderExplorer();}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
document.querySelectorAll('[data-platform]').forEach(b=>b.addEventListener('click',()=>{state.platform=b.dataset.platform;state.year=state.platform==='press'?2020:2025;renderAnnual();}));
document.querySelectorAll('[data-area-language]').forEach(b=>b.addEventListener('click',()=>{state.areaLanguage=b.dataset.areaLanguage;renderAreas();}));
document.querySelectorAll('[data-topic-sort]').forEach(b=>b.addEventListener('click',()=>{state.topicSort=b.dataset.topicSort;renderTopics();}));
document.querySelector('#topic-min').addEventListener('change',event=>{state.topicMin=Number(event.target.value);renderTopics();});
document.querySelectorAll('a[href="#method"]').forEach(a=>a.addEventListener('click',()=>{$('#method details').open=true;}));
fetch('data/dashboard.json').then(r=>{if(!r.ok)throw new Error('Data unavailable');return r.json()}).then(data=>{state.data=data;setLanguage(['zh','en','pt'].includes(state.lang)?state.lang:'en')}).catch(err=>{document.querySelector('main').innerHTML=`<div class="shell" style="padding:80px 20px"><h1>Data could not be loaded</h1><p>${escapeHtml(err.message)}</p></div>`;});
const chartTip=document.createElement('div');chartTip.className='chart-tooltip';chartTip.setAttribute('role','tooltip');chartTip.hidden=true;document.body.appendChild(chartTip);
const chartRoots='#overall-chart,#annual-chart,#area-chart,#area-detail,#entity-chart,#topic-chart,#explore-chart';
function tipTarget(node){if(!(node instanceof Element)||!node.closest(chartRoots))return null;return node.closest('.stack-segment,.annual-column,.area-bar-line,.entity-row,.topic-row,[data-ex-point],.entity-trend-svg circle');}
function showChartTip(node){
  const el=tipTarget(node);if(!el){chartTip.hidden=true;return;}
  const nativeTitle=el.getAttribute('title')||el.querySelector('title')?.textContent||'';
  if(nativeTitle&&!el.dataset.tip){el.dataset.tip=nativeTitle;el.removeAttribute('title');el.querySelector('title')?.remove();}
  let label=el.dataset.tip||el.getAttribute('aria-label')||'';
  if(el.closest('#annual-chart')&&!el.classList.contains('annual-column'))label=`${el.closest('[data-year]')?.dataset.year} · ${tx(state.platform)} · ${label}`;
  if(el.closest('#overall-chart'))label=`${el.closest('.overall-row')?.querySelector('.overall-label')?.textContent} · ${label}`;
  if(el.classList.contains('area-bar-line'))label+=` · ${el.querySelector('.bar-value')?.textContent}`;
  if(el.classList.contains('entity-row'))label=`${el.querySelector('span')?.textContent} · ${el.querySelector('b')?.textContent} · ${label}`;
  if(!label.trim()){chartTip.hidden=true;return;}
  chartTip.textContent=label;chartTip.hidden=false;
  const box=el.getBoundingClientRect(),width=chartTip.offsetWidth,height=chartTip.offsetHeight;
  chartTip.style.left=`${Math.max(8,Math.min(innerWidth-width-8,box.left+box.width/2-width/2))}px`;
  chartTip.style.top=`${box.bottom+height+12<innerHeight?box.bottom+8:Math.max(8,box.top-height-8)}px`;
}
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')showChartTip(e.target)});
document.addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&tipTarget(e.target)!==tipTarget(e.relatedTarget))chartTip.hidden=true});
document.addEventListener('focusin',e=>showChartTip(e.target));
document.addEventListener('focusout',e=>{if(tipTarget(e.target))chartTip.hidden=true});
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')showChartTip(e.target)});
document.addEventListener('click',e=>{if(!tipTarget(e.target))chartTip.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')chartTip.hidden=true});
window.addEventListener('scroll',()=>{if(tipTarget(document.activeElement))showChartTip(document.activeElement);else chartTip.hidden=true},{passive:true});
