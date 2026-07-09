// Generates engine.v2.js (the browser WC IIFE) from the validated wc-engine.test.mjs,
// so the artifact's engine is byte-identical to the Node-tested logic.
import { readFileSync, writeFileSync } from 'fs';

let src = readFileSync('wc-engine.test.mjs', 'utf8');
const start = src.indexOf('export const TEAMS');
const end = src.indexOf('// =========================== TESTS');
if (start < 0 || end < 0) throw new Error('markers not found');
let body = src.slice(start, end).replace(/export\s+/g, '');

const FLAGS = `const FLAGS={MEX:"🇲🇽",RSA:"🇿🇦",KOR:"🇰🇷",CZE:"🇨🇿",CAN:"🇨🇦",BIH:"🇧🇦",QAT:"🇶🇦",SUI:"🇨🇭",`
+`BRA:"🇧🇷",MAR:"🇲🇦",HAI:"🇭🇹",SCO:"🏴󠁧󠁢󠁳󠁣󠁴󠁿",USA:"🇺🇸",PAR:"🇵🇾",AUS:"🇦🇺",TUR:"🇹🇷",`
+`GER:"🇩🇪",CUW:"🇨🇼",CIV:"🇨🇮",ECU:"🇪🇨",NED:"🇳🇱",JPN:"🇯🇵",SWE:"🇸🇪",TUN:"🇹🇳",`
+`BEL:"🇧🇪",EGY:"🇪🇬",IRN:"🇮🇷",NZL:"🇳🇿",ESP:"🇪🇸",CPV:"🇨🇻",KSA:"🇸🇦",URU:"🇺🇾",`
+`FRA:"🇫🇷",SEN:"🇸🇳",IRQ:"🇮🇶",NOR:"🇳🇴",ARG:"🇦🇷",ALG:"🇩🇿",AUT:"🇦🇹",JOR:"🇯🇴",`
+`POR:"🇵🇹",COD:"🇨🇩",UZB:"🇺🇿",COL:"🇨🇴",ENG:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",CRO:"🇭🇷",GHA:"🇬🇭",PAN:"🇵🇦"};`;

const extras = `
${FLAGS}
for(const k in TEAMS){TEAMS[k].flag=FLAGS[k];TEAMS[k].code=k;}
function liveTables(){const results=[];for(const f of FIXTURES){if(f[6])results.push([f[0],f[1],f[2],f[3]]);}return computeTables(results);}
function teamMatches(code){const out=[];for(const f of FIXTURES){if(f[0]!==code&&f[1]!==code)continue;
  const home=f[0]===code;const opp=home?f[1]:f[0];const played=f[6];
  let gf=null,ga=null,res=null;if(played){gf=home?f[2]:f[3];ga=home?f[3]:f[2];res=gf>ga?"W":gf<ga?"L":"D";}
  out.push({opp:opp,home:home,gf:gf,ga:ga,res:res,date:f[4],md:f[5],played:played});}return out;}
function h2hFor(h,a){const key=H2H[h+"|"+a]?h+"|"+a:(H2H[a+"|"+h]?a+"|"+h:null);if(!key)return null;
  const r=H2H[key];const flip=key!==h+"|"+a;
  return {w:flip?r.l:r.w,d:r.d,l:flip?r.w:r.l,note:r.note,key:key};}
`;

const api = `return {TEAMS:TEAMS,FLAGS:FLAGS,GROUPS:GROUPS,FIXTURES:FIXTURES,KNOCKOUTS:KNOCKOUTS,R32:R32,LATER:LATER,THIRD_SLOTS:THIRD_SLOTS,
  ODDS:ODDS,VALUE:VALUE,FIFA:FIFA,ELO:ELO,HISTWC:HISTWC,INJURIES:INJURIES,CONTINENTAL:CONTINENTAL,WEIGHTS:WEIGHTS,H2H:H2H,
  TD:TD,TOURNAMENT_WEIGHTS:TOURNAMENT_WEIGHTS,SHOOTOUT:SHOOTOUT,SHOOTOUT_DEFAULT:SHOOTOUT_DEFAULT,SOURCES:SOURCES,HOST_BUMP:HOST_BUMP,
  devigOdds:devigOdds,effectiveRatings:effectiveRatings,xgCode:xgCode,matchProbsCode:matchProbsCode,
  modalScoreCode:modalScoreCode,groupPrediction:groupPrediction,mulberry32:mulberry32,monteCarlo:monteCarlo,
  predictedTables:predictedTables,chalkBracket:chalkBracket,calibration:calibration,liveTables:liveTables,
  teamMatches:teamMatches,h2hFor:h2hFor};`;

const iife = 'const WC = (function(){\n"use strict";\n' + body + '\n' + extras + '\n' + api + '\n})();\n';
writeFileSync('engine.v2.js', iife);
console.log('Wrote engine.v2.js (' + iife.length + ' bytes)');
