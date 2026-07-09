// Deliverables generator (LIVE model): per-remaining-match P(draw)+W/D/L, top-3 scorelines,
// knockout projections, trophy probabilities, and the low-confidence (thin-data) team list.
import { TEAMS, FIXTURES, effectiveRatings, matchProbsCode, chalkBracket, monteCarlo } from './wc-engine.test.mjs';
const nm=c=>TEAMS[c].name;
const er=effectiveRatings(); const {eff,detail}=er;   // sets CUR_AD = live profiles
const todo=FIXTURES.filter(f=>!f[6]);

console.log(`\n================ (3) P(DRAW) + W/D/L + (4) TOP-3 SCORELINES — ${todo.length} remaining group games ================`);
console.log("match            W%  D%  L%   top-3 scorelines               flag");
let drawHi=0;
for(const f of todo){
  const [h,a]=f; const mp=matchProbsCode(eff,h,a,true,false);
  const gap=Math.abs(eff[h]-eff[a]);
  const top3=mp.top.slice(0,3).map(s=>`${s.i}-${s.j} ${(100*s.p).toFixed(0)}%`).join("  ");
  const mismatchHi=(mp.pDraw>0.30 && gap>120);
  const flag=mismatchHi?"  <-- DRAW>30% on a MISMATCH":(mp.pDraw>0.30?"  (even tie — draw>30% ok)":"");
  if(mismatchHi)drawHi++;
  console.log(`${(h+" v "+a).padEnd(15)} ${(100*mp.pHome).toFixed(0).padStart(2)}  ${(100*mp.pDraw).toFixed(0).padStart(2)}  ${(100*mp.pAway).toFixed(0).padStart(2)}   ${top3.padEnd(30)}${flag}`);
}
const avgD=todo.reduce((s,f)=>s+matchProbsCode(eff,f[0],f[1],true,false).pDraw,0)/todo.length;
console.log(`avg P(draw) across remaining group games: ${(100*avgD).toFixed(1)}%  | mismatched games with draw>30%: ${drawHi}`);

console.log("\n================ PROJECTED KNOCKOUT TIES — W/D/L + top-3 scorelines (90 min) ================");
const CB=chalkBracket(false);
const RD={R32:"R32",R16:"R16",QF:"QF",SF:"SF",F:"FINAL"};
for(const id of [73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,104]){
  const n=CB.nodes[id]; if(!n)continue;
  const mp=matchProbsCode(eff,n.home,n.away,false,false);
  const top3=mp.top.slice(0,3).map(s=>`${s.i}-${s.j}`).join(" ");
  console.log(`${RD[n.rd].padEnd(5)} ${(n.home+" v "+n.away).padEnd(13)} W/D/L ${(100*mp.pHome).toFixed(0)}/${(100*mp.pDraw).toFixed(0)}/${(100*mp.pAway).toFixed(0)}  -> ${n.winner}${n.pens?" (pens)":""}   ${top3}`);
}

console.log("\n================ (5) UPDATED TROPHY PROBABILITIES (20k sims) ================");
const {probs}=monteCarlo(20000,7777,false);
const ranked=Object.keys(TEAMS).sort((a,b)=>probs[b].champ-probs[a].champ);
console.log("team           champ%  final%  SF%   QF%   rating");
for(const k of ranked.slice(0,16)){const p=probs[k];
  console.log(`${nm(k).padEnd(13)} ${(100*p.champ).toFixed(1).padStart(5)} ${(100*p.final).toFixed(1).padStart(6)} ${(100*p.sf).toFixed(0).padStart(4)} ${(100*p.qf).toFixed(0).padStart(5)}   ${eff[k].toFixed(0)}`);}

console.log("\n================ (6) LOW-CONFIDENCE TEAMS (thin tournament data) ================");
const lc=Object.keys(TEAMS).map(k=>({k,wmp:detail[k].wmp,low:detail[k].lowconf}))
  .filter(x=>x.low).sort((a,b)=>a.wmp-b.wmp);
if(!lc.length) console.log("none below the live threshold.");
for(const x of lc) console.log(`${nm(x.k).padEnd(14)} weighted matches ${x.wmp.toFixed(1)}  — attack/defence profile leans on the rating prior`);
console.log(`\n(${lc.length} teams flagged) — most have only WC2026 + one prior tournament. Best fix: per-90 box`);
console.log(`scores from more recent qualifiers/friendlies (FBref / national-FA match centres) to firm up xG.`);
