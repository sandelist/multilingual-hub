import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const data=JSON.parse(readFileSync(new URL('../dist/data/dashboard.json',import.meta.url),'utf8'));
const close=(a,b)=>Math.abs(a-b)<1e-7;
assert.equal(data.provenance.period,'2018–2025');
assert.equal(data.areas.length,16);
assert.equal(data.keywords.length,49);

for(const platform of ['press','facebook']){
  const overall=data.overall[platform],annual=data.annual[platform];
  assert.equal(annual.length,8);
  const total=overall[0].n;
  assert(overall.every(r=>r.n===total&&r.count>=0&&close(r.pct,100*r.count/total)));
  assert.equal(overall.reduce((sum,r)=>sum+r.count,0),total);
  assert.equal(annual.reduce((sum,r)=>sum+r.n,0),total);
  for(const [i,year] of annual.entries()){
    assert.equal(year.year,2018+i);
    assert.equal(year.patterns.reduce((sum,r)=>sum+r.count,0),year.n);
    for(const r of year.patterns)assert(close(r.pct,100*r.count/year.n));
  }
  for(const r of overall){
    const annualCount=annual.reduce((sum,year)=>sum+(year.patterns.find(p=>p.pattern===r.pattern)?.count||0),0);
    assert.equal(annualCount,r.count,`${platform} ${r.pattern} does not reconcile`);
  }
}

const mappedTotals={press:0,facebook:0};
for(const row of data.entity_patterns){
  assert(row.year>=2018&&row.year<=2025);
  assert(row.count>=0&&data.patterns.includes(row.pattern));
  assert(data.entity_meta[row.entity]);
  mappedTotals[row.platform]+=row.count;
}
assert.equal(mappedTotals.press,data.provenance.area_comparison_press_n);
assert.equal(mappedTotals.facebook,data.provenance.facebook_n);
for(const platform of ['press','facebook']){
  const total=data.areas[0].pt[platform].n;
  assert.equal(total,mappedTotals[platform]);
  assert.equal(data.areas[0].en[platform].n,total);
}
for(const area of data.areas){
  for(const language of ['pt','en'])for(const platform of ['press','facebook']){
    const cell=area[language][platform];
    assert(cell.count>=0&&cell.n>=cell.count);
    if(cell.n)assert(close(cell.pct,100*cell.count/cell.n));
    else assert.equal(cell.pct,null);
  }
}
for(const row of data.keywords){
  assert(row.matching_n>=300&&row.present_n>=0&&row.present_n<=row.matching_n);
  assert(close(row.pct,100*row.present_n/row.matching_n));
  assert(close(row.difference_pp,row.pct-row.baseline));
}
console.log('Passed: 2018–2025 overall, annual, entity, area and term aggregates reconcile');
