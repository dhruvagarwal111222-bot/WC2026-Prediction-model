// Diagnostic harness — scores the model against the 48 completed MD1-2 games using the
// NO-LEAKAGE pre-tournament prior, and audits data coverage + MC stability.
import { TEAMS, FIXTURES, FIFA, ODDS, VALUE, HISTWC, INJURIES, H2H, SHOOTOUT,
         priorRatings, matchProbsCode, groupPrediction, monteCarlo, GROUPS } from './wc-engine.test.mjs';

const done = FIXTURES.filter(f=>f[6]);
const prior = priorRatings();

// ---- per-game scoring with the prior ratings ----
let rps=0, brier=0, decis=0, decisHit=0, allHit=0, exact=0, resultHit=0, gdHit=0, sumLam=0;
let drawN=0, drawPredCorrect=0;
const buckets={ "0-40":[], "40-90":[], "90-160":[], "160+":[] };
const rows=[];
for(const f of done){
  const [h,a,hg,ag]=f;
  const mp=matchProbsCode(prior,h,a,true,false);
  const pW=mp.pHome,pD=mp.pDraw,pL=mp.pAway;
  // observed one-hot (W=home win, D, L=away win)
  const oW=hg>ag?1:0, oD=hg===ag?1:0, oL=hg<ag?1:0;
  // RPS (ordered W,D,L)
  const cp1=pW, cp2=pW+pD, co1=oW, co2=oW+oD;
  rps += 0.5*((cp1-co1)**2+(cp2-co2)**2);
  brier += (pW-oW)**2+(pD-oD)**2+(pL-oL)**2;
  sumLam += mp.la+mp.lb;
  // winner accuracy (ignore draw, compare argmax of pW vs pL on decisive games)
  if(oD===0){ decis++; const favHome=pW>=pL; const hit=(favHome&&oW)||(!favHome&&oL); if(hit)decisHit++; }
  // all-outcome accuracy + scoreline via the model's ACTUAL displayed method (toss-up rule)
  const gp=groupPrediction(prior,h,a,false);
  const am = gp.oc==="H"?"W":gp.oc==="D"?"D":"L";
  const act = oW?"W":oD?"D":"L";
  if(am===act) allHit++;
  const [si,sj]=gp.score;
  if(si===hg&&sj===ag) exact++;
  if((si>sj&&hg>ag)||(si===sj&&hg===ag)||(si<sj&&hg<ag)) resultHit++;
  if((si-sj)===(hg-ag)) gdHit++;
  // draw bucketing by rating gap
  const gap=Math.abs(prior[h]-prior[a]);
  const b = gap<40?"0-40":gap<90?"40-90":gap<160?"90-160":"160+";
  buckets[b].push({pD, drew:oD});
  if(oD){drawN++; if(am==="D")drawPredCorrect++;}
  rows.push({m:h+" v "+a, gap:Math.round(gap), act:`${hg}-${ag}`, ml:`${si}-${sj}`,
    W:Math.round(100*pW), D:Math.round(100*pD), L:Math.round(100*pL), tot:(mp.la+mp.lb).toFixed(2)});
}
const n=done.length;
console.log(`================ MATCH-MODEL DIAGNOSTIC (${n} completed games, prior ratings) ================`);
console.log(`RPS ${(rps/n).toFixed(4)} (lower=better; good football ~0.19) | Brier ${(brier/n).toFixed(4)}`);
console.log(`winner acc (decisive) ${decisHit}/${decis} = ${(100*decisHit/decis).toFixed(1)}%`);
console.log(`outcome acc (all, argmax incl draw) ${allHit}/${n} = ${(100*allHit/n).toFixed(1)}%`);
console.log(`scoreline: exact ${exact}/${n} (${(100*exact/n).toFixed(0)}%) | correct result ${resultHit}/${n} (${(100*resultHit/n).toFixed(0)}%) | correct GD ${gdHit}/${n} (${(100*gdHit/n).toFixed(0)}%)`);
console.log(`avg total xG (model) ${(sumLam/n).toFixed(2)} | avg actual goals ${(done.reduce((s,f)=>s+f[2]+f[3],0)/n).toFixed(2)} (WC norm ~2.5)`);
console.log(`actual draws ${drawN}/${n} (${(100*drawN/n).toFixed(0)}%) | model argmax called ${drawPredCorrect} of them as draws`);

console.log("\n---- DRAW CALIBRATION by rating gap (mismatch flaw check) ----");
for(const b in buckets){const arr=buckets[b];if(!arr.length)continue;
  const avgPD=arr.reduce((s,x)=>s+x.pD,0)/arr.length;
  const actD=arr.reduce((s,x)=>s+x.drew,0)/arr.length;
  console.log(`gap ${b.padEnd(7)} n=${String(arr.length).padStart(2)} | model avg P(draw) ${(100*avgPD).toFixed(1)}% | actual draw freq ${(100*actD).toFixed(0)}%`);
}

console.log("\n---- biggest MISMATCHES: is P(draw) too high? ----");
rows.sort((x,y)=>y.gap-x.gap).slice(0,8).forEach(r=>console.log(`gap ${String(r.gap).padStart(3)}  ${r.m.padEnd(13)} actual ${r.act} model ${r.ml}  W/D/L ${r.W}/${r.D}/${r.L}  xGtot ${r.tot}`));

console.log("\n---- WORST predictions (highest RPS contribution) ----");
const worst=done.map(f=>{const mp=matchProbsCode(prior,f[0],f[1],true,false);const oW=f[2]>f[3]?1:0,oD=f[2]===f[3]?1:0;
  const cp1=mp.pHome,cp2=mp.pHome+mp.pDraw,co1=oW,co2=oW+oD;const r=0.5*((cp1-co1)**2+(cp2-co2)**2);
  return {m:f[0]+" v "+f[1],act:`${f[2]}-${f[3]}`,W:Math.round(100*mp.pHome),D:Math.round(100*mp.pDraw),L:Math.round(100*mp.pAway),rps:r};});
worst.sort((x,y)=>y.rps-x.rps).slice(0,8).forEach(r=>console.log(`RPS ${r.rps.toFixed(3)}  ${r.m.padEnd(13)} actual ${r.act}  model W/D/L ${r.W}/${r.D}/${r.L}`));

// ---- DATA GAPS ----
console.log("\n================ DATA COVERAGE GAPS ================");
const gap={FIFA:[],ODDS:[],VALUE:[],HISTWC:[],INJURIES_listed:0};
for(const k in TEAMS){
  if(FIFA[k]==null)gap.FIFA.push(k);
  if(ODDS[k]==null)gap.ODDS.push(k);
  if(VALUE[k]==null)gap.VALUE.push(k);
  if(HISTWC[k]==null)gap.HISTWC.push(k);
}
console.log(`FIFA null (${gap.FIFA.length}/48): ${gap.FIFA.join(",")}`);
console.log(`ODDS null (${gap.ODDS.length}/48): ${gap.ODDS.join(",")}`);
console.log(`VALUE null (${gap.VALUE.length}/48): ${gap.VALUE.join(",")||"none"}`);
console.log(`HISTWC null (${gap.HISTWC.length}/48): ${gap.HISTWC.join(",")||"none"}`);
console.log(`INJURIES present for ${Object.keys(INJURIES).length} teams (absent = assumed none)`);
console.log(`H2H pairs: ${Object.keys(H2H).length} marquee pairings only`);

// ---- MC STABILITY 20k vs 50k ----
console.log("\n================ MC STABILITY (20k vs 50k) ================");
const a20=monteCarlo(20000,7777,false).probs, a50=monteCarlo(50000,7777,false).probs;
let maxd=0,maxk="";
for(const k in TEAMS){const d=Math.abs(a20[k].champ-a50[k].champ);if(d>maxd){maxd=d;maxk=k;}}
console.log(`max |champ% 20k - 50k| = ${(100*maxd).toFixed(2)}% (${maxk})  -> ${maxd>0.005?"INCREASE iterations":"20k is sufficient"}`);
Object.keys(a50).sort((x,y)=>a50[y].champ-a50[x].champ).slice(0,5).forEach(k=>
  console.log(`  ${TEAMS[k].name.padEnd(12)} 20k ${(100*a20[k].champ).toFixed(1)}%  50k ${(100*a50[k].champ).toFixed(1)}%`));
