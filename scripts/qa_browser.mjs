// Browser smoke test for the local static site. Requires Chrome with CDP on :9222.
import { writeFileSync } from 'node:fs';

const targets = await (await fetch('http://127.0.0.1:9222/json')).json();
const target = targets.find(t => t.type === 'page');
if (!target) throw new Error('No Chrome page target');
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
let sequence = 0;
const pending = new Map();
socket.onmessage = event => {
  const packet = JSON.parse(event.data);
  if (!packet.id) return;
  const item = pending.get(packet.id);
  if (!item) return;
  pending.delete(packet.id);
  packet.error ? item.reject(new Error(packet.error.message)) : item.resolve(packet.result);
};
function send(method, params = {}) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
async function screenshot(path) {
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(path, Buffer.from(result.data, 'base64'));
}
function assert(condition, message) { if (!condition) throw new Error(message); }

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Network.setCacheDisabled',{cacheDisabled:true});
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: process.env.SITE_BASE_URL || 'http://localhost:8765/' });
await new Promise(resolve => setTimeout(resolve, 1500));
await evaluate('document.querySelector("[data-lang=zh]").click()');
const titles = {
  zh:'澳門公共機構傳訊中的語言能見度與受眾設計 · 2018–2025',
  en:'Language Visibility and Audience Design in Macao Public-Sector Communication · 2018–2025',
  pt:'Visibilidade linguística e adequação aos públicos na comunicação das entidades públicas de Macau · 2018–2025',
};
assert(await evaluate('document.title') === titles.zh, 'Wrong Chinese document title');
assert(await evaluate('document.querySelector(".brand").innerText') === titles.zh, 'Wrong Chinese brand');
assert(await evaluate('["#hero-pt-press","#hero-en-press","#hero-pt-facebook","#hero-en-facebook"].map(id=>document.querySelector(id)?.textContent).join(",")') === '67.6%,25.2%,2.6%,5.3%', 'Homepage must show both languages on both platforms');
assert(await evaluate('document.querySelectorAll("footer,.brand-mark,.chart-footnote").length') === 0, 'Unwanted icon/footer/notes');
assert(await evaluate('document.querySelector("#method details").open') === false, 'Method is not collapsed');
assert(await evaluate('document.querySelector("#time").tagName') === 'SECTION', 'Annual trends need their own primary section');
assert(await evaluate('document.querySelectorAll("#time details").length') === 0, 'Annual trends must not be collapsed');
assert(await evaluate('document.querySelectorAll("#annual-chart .annual-column").length') === 8, 'Annual chart must render on page load');
assert(await evaluate('document.querySelector("#time h2").textContent') === '新聞稿與Facebook貼文的語言組合如何逐年變化？', 'Annual section title is missing');
assert(await evaluate('document.querySelectorAll("#explore > .shell > .section-heading h2").length') === 1, 'Explorer has duplicate primary titles');
assert(await evaluate('document.querySelector("#explore h2").textContent') === '不同機構的語言使用如何隨年份變化？', 'Explorer title is not consolidated');
assert(await evaluate('document.querySelector("#compare label").textContent') === '比較機構（最多四個；不選則顯示整體或範疇趨勢）', 'Entity comparison control label is not consolidated');
assert(await evaluate('document.querySelector("#explore-search").placeholder') === '', 'Redundant search placeholder remains');
assert(await evaluate('document.querySelector("#explore-chart-title")') === null, 'Redundant chart title remains');
assert(await evaluate('Array.from(document.querySelectorAll("main > section")).filter(s=>!["top","method"].includes(s.id)).every(s=>s.querySelectorAll("h2").length===1)') === true, 'A primary section has duplicate headings');
await evaluate('document.querySelector("#time").scrollIntoView({behavior:"instant",block:"start"})');
await new Promise(resolve => setTimeout(resolve, 300));
await screenshot('/tmp/macao-hub-annual-visible.png');
await evaluate('document.querySelector("[data-year=\'2021\']").click()');
assert(await evaluate('document.querySelector("#annual-detail").textContent.includes("2021")') === true, 'Annual year interaction failed');
await evaluate('document.querySelector("[data-platform=facebook]").click()');
assert(await evaluate('document.querySelector("#annual-detail").textContent.includes("2025")') === true, 'Annual platform interaction failed');
if (!await evaluate('document.querySelectorAll("#explore-chart svg").length')) console.log('Explorer debug:',await evaluate('typeof window.renderExplorer'),await evaluate('document.querySelector("main").innerText.slice(0,500)'),await evaluate('document.querySelector("#explore-chart")?.innerHTML.slice(0,300)'));
assert(await evaluate('document.querySelectorAll("#explore-chart svg").length') > 0, 'Explorer chart missing');
assert(await evaluate('exBuildExportSvg().includes("2018–2025") && exBuildExportSvg().includes("gov.mo")')===true,'Filtered chart export lacks period or source');
assert(await evaluate('(async()=>{const blob=new Blob([exBuildExportSvg()],{type:"image/svg+xml"}),url=URL.createObjectURL(blob),img=new Image();const ok=await new Promise(resolve=>{img.onload=()=>resolve(true);img.onerror=()=>resolve(false);img.src=url});URL.revokeObjectURL(url);return ok})()')===true,'Exported SVG cannot render as PNG');
await evaluate('document.querySelector("[data-ex-metric=count]").click()');
assert(await evaluate('exState.metric') === 'count', 'Count view did not activate');
assert(await evaluate('document.querySelectorAll(".explore-panel").length') === 2, 'Count view must separate platforms');
assert(await evaluate('[...document.querySelectorAll("#explore-chart .svg-tick")].every(t=>!t.textContent.includes("%"))') === true, 'Count axis still shows percentages');
await evaluate('document.querySelector("[data-ex-metric=percentage]").click()');
assert(await evaluate('exState.metric') === 'percentage', 'Percentage view did not reactivate');
assert(await evaluate('state.data.entity_patterns.length') === 1871, 'Entity-year patterns missing');
assert(await evaluate('document.body.innerText.includes("可分析項目")') === false, 'Unwanted analysable-items label');
assert(await evaluate('document.querySelectorAll(".topic-row").length') >= 12, 'Too few keywords');
await evaluate('document.querySelector(".topic-row").dispatchEvent(new FocusEvent("focusin",{bubbles:true}))');
assert(await evaluate('!document.querySelector(".chart-tooltip").hidden && document.querySelector(".chart-tooltip").textContent.length>10')===true,'Keyboard chart tooltip missing');
await evaluate('document.querySelector(".topic-row").blur()');
const termRowsBefore=await evaluate('document.querySelectorAll(".topic-row").length');
await evaluate('document.querySelector("#topic-min").value="1000"; document.querySelector("#topic-min").dispatchEvent(new Event("change",{bubbles:true}))');
assert(await evaluate('document.querySelectorAll(".topic-row").length') < termRowsBefore, 'Term sample-size filter did not narrow results');
await evaluate('document.querySelector("#topic-min").value="300"; document.querySelector("#topic-min").dispatchEvent(new Event("change",{bubbles:true}))');
assert(await evaluate('document.querySelectorAll("#topic-controls button").length') === 4, 'Portuguese and English panels must exist for both platforms');
assert(await evaluate('document.querySelector("#word-title").textContent') === '中文內容出現哪些詞時，較可能有葡文或英文版本？', 'Chinese press-release word-analysis title missing');
assert(await evaluate('!/(主題|關鍵詞|topics|keywords|temas|palavras-chave)/i.test(document.body.innerText)') === true, 'Old word-analysis terminology remains visible');
assert(await evaluate('document.querySelectorAll("[data-area]").length') === 15, 'Missing policy areas');
await evaluate('document.querySelector("#explore").scrollIntoView({behavior:"instant",block:"start"})');
await new Promise(resolve => setTimeout(resolve, 400));
await screenshot('/tmp/macao-hub-explorer.png');
await evaluate('document.querySelector("#explore-search").focus(); document.querySelector("#explore-search").value="新聞局"; document.querySelector("#explore-search").dispatchEvent(new Event("input",{bubbles:true}))');
assert(await evaluate('document.querySelectorAll("[data-ex-add]").length') > 0, 'Entity search failed');
await evaluate('document.querySelector("[data-ex-add]").click()');
assert(await evaluate('document.querySelectorAll(".profile-card").length') === 1, 'Entity profile missing');
await evaluate('document.querySelector("#explore-search").focus(); document.querySelector("#explore-search").value="旅遊局"; document.querySelector("#explore-search").dispatchEvent(new Event("input",{bubbles:true}))');
assert(await evaluate('document.querySelectorAll("[data-ex-add]").length') > 0, 'Second entity search failed');
await evaluate('document.querySelector("[data-ex-add]").click()');
assert(await evaluate('document.querySelectorAll(".profile-card").length') === 2, 'Two-entity comparison missing');
assert(await evaluate('document.querySelectorAll(".explore-panel").length') === 2, 'Two-platform comparison panels missing');
await evaluate('document.querySelector("#explore-end").value="2022"; document.querySelector("#explore-end").dispatchEvent(new Event("change",{bubbles:true}))');
assert(await evaluate('exState.end') === 2022, 'Year filter failed');
assert(await evaluate('document.querySelectorAll("#explore-table tbody tr").length') > 0, 'Yearly values missing');
await evaluate('document.querySelector("#explore-reset").click()');
assert(await evaluate('exState.entities.length') === 0, 'Reset failed');
await evaluate('document.querySelector("[data-area=MC-AREA-02]").click()');
assert(await evaluate('document.querySelector("#area-detail").hidden') === false, 'Area details did not open');
assert(await evaluate('document.querySelectorAll(".entity-select").length') > 0, 'No entity rows');
const firstEntityByVolume=await evaluate('document.querySelector(".entity-select-name")?.textContent');
await evaluate('document.querySelector("#entity-sort").value="name_asc";document.querySelector("#entity-sort").dispatchEvent(new Event("change",{bubbles:true}))');
assert(await evaluate('state.entitySort')==='name_asc'&&await evaluate('document.querySelector(".entity-select-name")?.textContent')!==firstEntityByVolume,'Entity sorting did not change the ranking');
await evaluate('document.querySelectorAll("[data-area-year]")[3].click()');
assert(await evaluate('document.querySelectorAll("[data-area-year]")[3].getAttribute("aria-pressed")') === 'true', 'Year selection failed');
await evaluate('document.querySelector(".entity-select").click()');
assert(await evaluate('document.querySelectorAll(".entity-trend-svg circle").length') > 0, 'Entity annual trend chart missing');
assert(await evaluate('document.querySelectorAll(".trend-row").length') === 8, 'Exact annual figures missing');
await evaluate('document.querySelector("#area-detail").scrollIntoView({behavior:"instant",block:"start"})');
await new Promise(resolve => setTimeout(resolve, 500));
await screenshot('/tmp/macao-hub-area-detail.png');
await evaluate('document.querySelector("#topics").scrollIntoView({behavior:"instant",block:"start"})');
await new Promise(resolve => setTimeout(resolve, 500));
await screenshot('/tmp/macao-hub-keywords.png');
for (const panel of [2,3,4]) {
  await evaluate(`document.querySelector("[data-panel='${panel}']").click()`);
  assert(await evaluate('document.querySelectorAll(".topic-row").length') >= 12, `Word-analysis panel ${panel} missing`);
}
assert(await evaluate('document.querySelector("#word-title").textContent.includes("文字")') === true, 'Facebook title must refer to text, not separate versions');
await evaluate('document.querySelector("[data-topic-sort=frequency]").click()');
assert(await evaluate('document.querySelector("[data-topic-sort=frequency]").getAttribute("aria-pressed")') === 'true', 'Keyword sorting failed');
await evaluate('document.querySelector("[data-lang=en]").click()');
assert(await evaluate('document.querySelector(".brand").innerText') === titles.en, 'English brand not translated');
assert(await evaluate('document.title') === titles.en, 'English document title not translated');
assert(await evaluate('document.documentElement.lang') === 'en-GB', 'English page language missing');
assert(await evaluate('document.querySelector("#explore h2").textContent') === 'How does language use vary across entities and years?', 'English explorer title is not equivalent');
assert(await evaluate('document.querySelector("#time h2").textContent.includes("language mix")') === true, 'English annual title missing');
assert(await evaluate('document.querySelector("#compare label").textContent.includes("leave blank")') === true, 'English entity control label missing');
assert(await evaluate('document.querySelector("#downloads").textContent.includes("Overall language distribution")') === true, 'English download label missing');
assert(await evaluate('document.querySelector("#word-title").textContent.includes("same post")') === true, 'English Facebook word-analysis title missing');
assert(await evaluate('!/(topics|keywords)/i.test(document.body.innerText)') === true, 'Old English terminology remains visible');
await evaluate('document.querySelector("[data-lang=pt]").click()');
assert(await evaluate('document.querySelector(".brand").innerText') === titles.pt, 'Portuguese brand not translated');
assert(await evaluate('document.title') === titles.pt, 'Portuguese document title not translated');
assert(await evaluate('document.documentElement.lang') === 'pt-PT', 'Portuguese page language missing');
assert(await evaluate('document.querySelector("#explore h2").textContent.includes("entidades")') === true, 'Portuguese explorer title missing');
assert(await evaluate('document.querySelector("#time h2").textContent.includes("combinação linguística")') === true, 'Portuguese annual title missing');
assert(await evaluate('document.querySelector("#compare label").textContent.includes("sem selecção")') === true, 'Portuguese entity control label missing');
assert(await evaluate('document.querySelector("#word-title").textContent.includes("mesma publicação")') === true, 'Portuguese Facebook word-analysis title missing');
assert(await evaluate('!/(temas|palavras-chave)/i.test(document.body.innerText)') === true, 'Old Portuguese terminology remains visible');
await evaluate('document.querySelector("[data-lang=zh]").click()');
await evaluate('document.querySelector("#method details").open=true');
assert(await evaluate('document.querySelector("[data-i18n=wordMethodNote]").textContent.includes("不是詞語出現次數")') === true, 'Word-analysis denominator explanation missing');
assert(await evaluate('document.querySelectorAll("#downloads a[href$=png]").length') === 6, 'Missing PNG downloads');
assert(await evaluate('document.querySelectorAll("#downloads a[href$=svg]").length') === 6, 'Missing SVG downloads');
assert(await evaluate('document.querySelectorAll("#downloads a[href$=csv]").length') >= 12, 'Missing CSV downloads');
assert(await evaluate('(async()=>{const a=await fetch("figures/plot_01_overall_language_mix.png",{method:"HEAD"});const b=await fetch("figures/plot_06_selected_keywords.svg",{method:"HEAD"});return a.ok&&b.ok})()') === true, 'Figure download asset missing');
assert(await evaluate('(async()=>{const svg=await (await fetch("figures/plot_06_selected_keywords.svg")).text();return svg.includes("Words or terms in Chinese text")&&!/(selected keywords|keyword-matching|topics)/i.test(svg)})()') === true, 'Downloadable word-or-term graphic uses obsolete terminology');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await new Promise(resolve => setTimeout(resolve, 300));
await evaluate('window.scrollTo(0,0)');
await screenshot('/tmp/macao-hub-mobile.png');
assert(await evaluate('document.documentElement.scrollWidth <= window.innerWidth + 3'), 'Mobile horizontal overflow');
await evaluate('document.querySelector("#explore").scrollIntoView({behavior:"instant",block:"start"})');
await new Promise(resolve => setTimeout(resolve, 300));
await screenshot('/tmp/macao-hub-mobile-explorer.png');
assert(await evaluate('document.documentElement.scrollWidth <= window.innerWidth + 3'), 'Mobile explorer overflow');
await evaluate('document.querySelector("#time").scrollIntoView({behavior:"instant",block:"start"})');
await new Promise(resolve => setTimeout(resolve, 300));
await screenshot('/tmp/macao-hub-mobile-annual.png');
assert(await evaluate('document.documentElement.scrollWidth <= window.innerWidth + 3'), 'Mobile annual chart overflow');
for (const lang of ['en','pt']) {
  await evaluate(`document.querySelector("[data-lang=${lang}]").click()`);
  await screenshot(`/tmp/macao-hub-mobile-annual-${lang}.png`);
  assert(await evaluate('document.documentElement.scrollWidth <= window.innerWidth + 3'), `${lang} mobile overflow`);
}
await send('Page.navigate',{url:(process.env.SITE_BASE_URL||'http://localhost:8765/')+'?lang=pt&language=en&platform=facebook&metric=count&from=2021&to=2024&entities=MC-ENT-005#explore'});
await new Promise(resolve=>setTimeout(resolve,1100));
assert(await evaluate('document.documentElement.lang')==='pt-PT','Shared URL did not restore interface language');
assert(await evaluate('exState.language+"|"+exState.platform+"|"+exState.metric+"|"+exState.start+"|"+exState.end+"|"+exState.entities[0]')==='en|facebook|count|2021|2024|MC-ENT-005','Shared URL did not restore filters');
console.log('Passed: visible annual trends and controls, single section titles, trilingual labels, explorer, areas, word-or-term analysis, downloads, mobile width');
socket.close();
