// ============================================================================
// FIFA World Cup 2026 — Prediction Engine v3 (strict-sourcing, no fabrication)
// Every model INPUT is real & traceable. Missing data is null => flagged
// [unavailable] in the UI and dropped from the blend (weights renormalised).
// Model PARAMETERS (blend weights, continental/host/altitude priors, injury
// impact weights) are design choices, not data, and are labelled as such.
// ============================================================================

export const META = { code:"name", grp:"group", conf:"confederation" };
// name, group, confederation, host — structural facts (Wikipedia draw)
export const TEAMS = {
  MEX:{name:"Mexico",grp:"A",conf:"CONCACAF",host:true},  RSA:{name:"South Africa",grp:"A",conf:"CAF"},
  KOR:{name:"South Korea",grp:"A",conf:"AFC"},             CZE:{name:"Czechia",grp:"A",conf:"UEFA"},
  CAN:{name:"Canada",grp:"B",conf:"CONCACAF",host:true},   BIH:{name:"Bosnia & Herz.",grp:"B",conf:"UEFA"},
  QAT:{name:"Qatar",grp:"B",conf:"AFC"},                   SUI:{name:"Switzerland",grp:"B",conf:"UEFA"},
  BRA:{name:"Brazil",grp:"C",conf:"CONMEBOL"},             MAR:{name:"Morocco",grp:"C",conf:"CAF"},
  HAI:{name:"Haiti",grp:"C",conf:"CONCACAF"},              SCO:{name:"Scotland",grp:"C",conf:"UEFA"},
  USA:{name:"USA",grp:"D",conf:"CONCACAF",host:true},      PAR:{name:"Paraguay",grp:"D",conf:"CONMEBOL"},
  AUS:{name:"Australia",grp:"D",conf:"AFC"},               TUR:{name:"Türkiye",grp:"D",conf:"UEFA"},
  GER:{name:"Germany",grp:"E",conf:"UEFA"},                CUW:{name:"Curaçao",grp:"E",conf:"CONCACAF"},
  CIV:{name:"Côte d'Ivoire",grp:"E",conf:"CAF"},           ECU:{name:"Ecuador",grp:"E",conf:"CONMEBOL"},
  NED:{name:"Netherlands",grp:"F",conf:"UEFA"},            JPN:{name:"Japan",grp:"F",conf:"AFC"},
  SWE:{name:"Sweden",grp:"F",conf:"UEFA"},                 TUN:{name:"Tunisia",grp:"F",conf:"CAF"},
  BEL:{name:"Belgium",grp:"G",conf:"UEFA"},                EGY:{name:"Egypt",grp:"G",conf:"CAF"},
  IRN:{name:"Iran",grp:"G",conf:"AFC"},                    NZL:{name:"New Zealand",grp:"G",conf:"OFC"},
  ESP:{name:"Spain",grp:"H",conf:"UEFA"},                  CPV:{name:"Cabo Verde",grp:"H",conf:"CAF"},
  KSA:{name:"Saudi Arabia",grp:"H",conf:"AFC"},            URU:{name:"Uruguay",grp:"H",conf:"CONMEBOL"},
  FRA:{name:"France",grp:"I",conf:"UEFA"},                 SEN:{name:"Senegal",grp:"I",conf:"CAF"},
  IRQ:{name:"Iraq",grp:"I",conf:"AFC"},                    NOR:{name:"Norway",grp:"I",conf:"UEFA"},
  ARG:{name:"Argentina",grp:"J",conf:"CONMEBOL"},          ALG:{name:"Algeria",grp:"J",conf:"CAF"},
  AUT:{name:"Austria",grp:"J",conf:"UEFA"},                JOR:{name:"Jordan",grp:"J",conf:"AFC"},
  POR:{name:"Portugal",grp:"K",conf:"UEFA"},               COD:{name:"DR Congo",grp:"K",conf:"CAF"},
  UZB:{name:"Uzbekistan",grp:"K",conf:"AFC"},              COL:{name:"Colombia",grp:"K",conf:"CONMEBOL"},
  ENG:{name:"England",grp:"L",conf:"UEFA"},                CRO:{name:"Croatia",grp:"L",conf:"UEFA"},
  GHA:{name:"Ghana",grp:"L",conf:"CAF"},                   PAN:{name:"Panama",grp:"L",conf:"CONCACAF"},
};
export const GROUPS = "ABCDEFGHIJKL".split("");

// --- FIFA ranking points, 11 Jun 2026. Top-19 (Wikipedia) + ranks 20-90 (whereig.com,
//     cross-checked vs ESPN top-50 search). Now 48/48 — was 19/48 until the gap was pulled.
export const FIFA = {
  ARG:1877.27,ESP:1874.71,FRA:1870.70,ENG:1828.02,POR:1767.85,BRA:1765.86,MAR:1755.10,NED:1753.57,
  BEL:1742.24,GER:1735.77,CRO:1714.87,COL:1698.35,MEX:1687.48,SEN:1684.07,URU:1673.07,USA:1671.23,
  JPN:1661.58,SUI:1650.06,IRN:1619.58,
  TUR:1605.73,ECU:1598,AUT:1597,KOR:1591.63,AUS:1579,ALG:1571,EGY:1562,CAN:1559,NOR:1557.44,CIV:1540,
  PAN:1539,SWE:1509,PAR:1505.35,CZE:1505.74,SCO:1503.34,TUN:1476.41,COD:1474.43,UZB:1458.73,QAT:1450.31,
  IRQ:1446.28,RSA:1428.38,KSA:1423.88,JOR:1387.74,BIH:1387.22,CPV:1371.11,GHA:1346.88,CUW:1294.77,
  HAI:1293.10,NZL:1275.58,
};
// --- World Football Elo (eloratings.net "World.tsv", fetched 26 Jun 2026). Results-based,
//     responsive, full 48/48 coverage. Cross-checked vs Wikipedia top-20 (ARG 2144, ESP 2134,
//     FRA 2090, NOR 1951, COL 2006). An INDEPENDENT anchor distinct from FIFA's points formula.
export const ELO = {
  ARG:2144,ESP:2134,FRA:2090,ENG:2028,BRA:2009,COL:2006,POR:1988,NED:1972,GER:1954,NOR:1951,
  JPN:1925,SUI:1914,MEX:1912,CRO:1896,MAR:1877,BEL:1869,ECU:1864,URU:1851,AUT:1841,USA:1820,
  SEN:1817,PAR:1816,TUR:1813,AUS:1799,ALG:1780,IRN:1766,CAN:1748,SCO:1745,EGY:1740,CIV:1728,
  SWE:1727,KOR:1723,CZE:1680,UZB:1677,COD:1666,PAN:1668,JOR:1632,CPV:1625,BIH:1622,KSA:1593,
  IRQ:1586,GHA:1584,RSA:1575,TUN:1570,NZL:1549,HAI:1517,CUW:1453,QAT:1411,
};
// --- Bookmaker outright odds (American), ESPN/FOX board 24 Jun 2026. null = not listed => [unavailable]
export const ODDS = {
  FRA:400,ESP:550,ENG:600,ARG:600,POR:1100,BRA:1300,GER:1300,NED:1400,NOR:3000,USA:3500,
  MAR:4000,JPN:4000,BEL:5000,COL:5000,MEX:5500,SUI:8000,CRO:10000,URU:10000,CIV:10000,SEN:11000,
  CAN:15000,KOR:15000,AUT:16000,ECU:20000,SWE:20000,AUS:20000,EGY:25000,ALG:30000,SCO:30000,CZE:35000,
  PAR:45000,GHA:50000,BIH:70000,COD:80000,IRN:100000,KSA:100000,RSA:200000,PAN:200000,NZL:200000,
  CPV:250000,UZB:250000,QAT:250000,IRQ:250000,CUW:250000, TUR:null,TUN:null,HAI:null,JOR:null,
};
// --- Squad market value €m, Transfermarkt (via planetfootball)
export const VALUE = {
  FRA:1520,ENG:1360,ESP:1220,POR:1010,GER:947,BRA:928,ARG:808,NED:754,NOR:590,BEL:548,
  CIV:522,SEN:478,TUR:474,MAR:448,SWE:406,CRO:387,USA:386,ECU:369,URU:359,SUI:333,
  COL:302,JPN:271,ALG:257,AUT:245,GHA:235,CAN:199,MEX:192,CZE:188,SCO:170,PAR:154,
  BIH:146,COD:144,KOR:139,EGY:116,UZB:85,AUS:77,TUN:70,HAI:56,CPV:49,RSA:49,
  KSA:41,PAN:35,NZL:34,IRN:32,CUW:26,IRQ:21,JOR:20,QAT:20,
};
// --- Historical World Cup performance (Wikipedia). app = total appearances, best = best-ever
//     finish, titles = WC titles. "—" = debutant (real: zero prior appearances).
export const HISTWC = {
  MEX:{app:18,best:"QF",titles:0}, RSA:{app:4,best:"GP",titles:0}, KOR:{app:12,best:"SF",titles:0}, CZE:{app:10,best:"RU",titles:0},
  CAN:{app:3,best:"GP",titles:0},  BIH:{app:2,best:"GP",titles:0}, QAT:{app:2,best:"GP",titles:0},  SUI:{app:13,best:"QF",titles:0},
  BRA:{app:23,best:"CH",titles:5}, MAR:{app:7,best:"SF",titles:0}, HAI:{app:2,best:"GP",titles:0},  SCO:{app:9,best:"GP",titles:0},
  USA:{app:12,best:"SF",titles:0}, PAR:{app:9,best:"QF",titles:0}, AUS:{app:7,best:"R16",titles:0}, TUR:{app:3,best:"SF",titles:0},
  GER:{app:21,best:"CH",titles:4}, CUW:{app:0,best:"—",titles:0},  CIV:{app:4,best:"GP",titles:0},  ECU:{app:5,best:"R16",titles:0},
  NED:{app:12,best:"RU",titles:0}, JPN:{app:8,best:"R16",titles:0}, SWE:{app:13,best:"RU",titles:0}, TUN:{app:7,best:"GP",titles:0},
  BEL:{app:15,best:"SF",titles:0}, EGY:{app:4,best:"R16",titles:0}, IRN:{app:7,best:"GP",titles:0},  NZL:{app:3,best:"GP",titles:0},
  ESP:{app:17,best:"CH",titles:1}, CPV:{app:0,best:"—",titles:0},  KSA:{app:7,best:"R16",titles:0}, URU:{app:15,best:"CH",titles:2},
  FRA:{app:17,best:"CH",titles:2}, SEN:{app:4,best:"QF",titles:0}, IRQ:{app:2,best:"GP",titles:0},  NOR:{app:4,best:"R16",titles:0},
  ARG:{app:19,best:"CH",titles:3}, ALG:{app:5,best:"R16",titles:0}, AUT:{app:8,best:"SF",titles:0},  JOR:{app:0,best:"—",titles:0},
  POR:{app:9,best:"SF",titles:0},  COD:{app:2,best:"GP",titles:0}, UZB:{app:0,best:"—",titles:0},   COL:{app:7,best:"QF",titles:0},
  ENG:{app:17,best:"CH",titles:1}, CRO:{app:7,best:"RU",titles:0}, GHA:{app:5,best:"QF",titles:0},  PAN:{app:2,best:"GP",titles:0},
};
// --- Injuries / absences. Cross-referenced ESPN tracker + soccer26live (25 Jun) + confirmed facts
// (26 Jun 11:00 IST). pen = importance-weighted impact (GK/star > squad player); a doubtful player
// carries ~half the weight of one ruled out. FLAGS:
//   pre:1  = known PRE-tournament (11 Jun) -> also applied in the no-leakage prior/backtest.
//   (no pre) = IN-tournament (would be leakage in the backtest) -> LIVE model only.
//   st: out=ruled out | doubt=doubtful | susp=suspension (one game).
export const INJURIES = {
  BRA:[{n:"Rodrygo",p:"FW",note:"ACL",pen:22,pre:1,st:"out"},{n:"Estêvão",p:"FW",note:"hamstring",pen:12,pre:1,st:"out"},{n:"É. Militão",p:"DF",note:"hamstring",pen:10,pre:1,st:"out"},{n:"Raphinha",p:"FW",note:"hamstring",pen:10,st:"doubt"}],
  NED:[{n:"X. Simons",p:"MF",note:"ACL",pen:16,pre:1,st:"out"},{n:"M. de Ligt",p:"DF",note:"back surgery",pen:12,pre:1,st:"out"},{n:"J. Timber",p:"DF",note:"groin",pen:9,pre:1,st:"out"},{n:"Schouten",p:"MF",note:"ACL",pen:5,pre:1,st:"out"}],
  GER:[{n:"ter Stegen",p:"GK",note:"thigh",pen:10,pre:1,st:"out"},{n:"Gnabry",p:"FW",note:"adductor",pen:11,pre:1,st:"out"},{n:"Schlotterbeck",p:"DF",note:"ankle ligament",pen:12,st:"out"},{n:"L. Karl",p:"MF",note:"thigh tear",pen:4,st:"out"}],
  JPN:[{n:"Mitoma",p:"FW",note:"hamstring",pen:18,pre:1,st:"out"},{n:"Minamino",p:"MF",note:"ACL",pen:7,pre:1,st:"out"}],
  CAN:[{n:"A. Davies",p:"LB",note:"hamstring (missed MD1-2)",pen:14,pre:1,st:"doubt"},{n:"M. Flores",p:"MF",note:"ACL",pen:6,pre:1,st:"out"},{n:"I. Koné",p:"MF",note:"tibia+fibula fracture",pen:15,st:"out"}],
  ESP:[{n:"Fermín López",p:"MF",note:"foot",pen:10,pre:1,st:"out"},{n:"M. Merino",p:"MF",note:"foot stress fx",pen:6,st:"doubt"}],
  USA:[{n:"J. Cardoso",p:"MF",note:"ankle",pen:11,pre:1,st:"out"},{n:"Agyemang",p:"FW",note:"Achilles",pen:5,pre:1,st:"out"},{n:"Pulisic",p:"FW",note:"withdrawn HT v TUR",pen:13,st:"doubt"}],
  SCO:[{n:"B. Gilmour",p:"MF",note:"knee",pen:11,pre:1,st:"out"}],
  FRA:[{n:"Ekitiké",p:"FW",note:"Achilles",pen:7,pre:1,st:"out"}],
  AUS:[{n:"L. Miller",p:"DF",note:"Achilles",pen:7,pre:1,st:"out"}],
  ARG:[{n:"C. Romero",p:"DF",note:"knee / partial MCL",pen:9,st:"doubt"},{n:"N. Molina",p:"DF",note:"thigh ~2-3wk",pen:6,st:"doubt"}],
  GHA:[{n:"Kudus",p:"FW",note:"hamstring",pen:9,st:"doubt"}],
  URU:[{n:"J. Giménez",p:"DF",note:"ankle sprain",pen:6,st:"doubt"}],
  CPV:[{n:"S. Lopes Cabral",p:"DF",note:"suspended (2 yellows)",pen:5,st:"susp"}],
  BEL:[{n:"N. Ngoy",p:"DF",note:"suspended (red v IRN)",pen:5,st:"susp"}],
};
// --- Real head-to-head, all-time W-D-L from team1 perspective + recent edge & note (Wikipedia/aggregated).
export const H2H = {
  "ARG|BRA":{w:9,d:5,l:14,recentEdge:0.6,note:"Argentina won last 5 incl. 4-1 (Mar 2025)",src:"Wikipedia"},
  "ESP|FRA":{w:18,d:7,l:13,recentEdge:0.4,note:"Spain won 2025 Nations Lg SF & Euro 2024 SF",src:"Wikipedia"},
  "ARG|ENG":{w:2,d:5,l:6,recentEdge:0.0,note:"England 6-2 in officials; Argentina 1986 & 1998 (pens)",src:"Wikipedia"},
  "ARG|ESP":{w:6,d:2,l:6,recentEdge:0.5,note:"6-6 all-time; Argentina edge recently",src:"Wikipedia"},
  "ENG|FRA":{w:17,d:5,l:9,recentEdge:0.1,note:"England lead 17-9; 100% record vs FRA at World Cups",src:"Wikipedia"},
  "BRA|FRA":{w:6,d:3,l:6,recentEdge:-0.2,note:"6-6 all-time; France won 1998 final & 2006 QF",src:"Wikipedia"},
};
// --- Penalty shootout strength (Wikipedia). null => default 0.72. Major-tournament record based.
export const SHOOTOUT = {
  GER:0.82, ENG:0.42, NED:0.40,  // from fetched records; all others null => default
};
export const SHOOTOUT_DEFAULT = 0.72;
// --- Per-90 tournament performance (user-supplied, 25 Jun 2026). Each row is one tournament:
//     [goals/90, conceded/90, shots-on-target/90, opp-SoT/90, GK save%, matches played].
//     null = stat unavailable for that tournament (dropped from the weighted blend, never guessed).
//     WC2026 is this tournament's MD1-2 (same as FIXTURES) → excluded from the no-leakage prior.
export const TOURNAMENT_WEIGHTS = {WC2026:1.5,WC2022:0.9,EURO2024:1.1,COPA2024:1.1,AFCON2025:1.1,
  ASIANCUP:0.9,GOLDCUP25:1.0,NL2425:1.0,AFCON2023:0.7,OFC2024:0.8};
export const TD = {
  ALG:{WC2026:[1.00,2.00,4.00,5.00,60.0,2],AFCON2025:[1.50,0.56,4.50,2.62,78.6,5],AFCON2023:[1.00,1.33,4.33,3.67,63.6,3]},
  ARG:{WC2026:[2.50,0.00,5.50,0.50,100.0,2],WC2022:[1.96,0.91,5.35,1.43,38.5,7],COPA2024:[1.42,0.16,5.37,2.21,92.9,6]},
  AUS:{WC2026:[1.00,0.50,3.00,5.00,81.8,2],WC2022:[0.75,1.50,2.00,4.50,66.7,4],ASIANCUP:[1.51,0.56,3.19,2.44,76.9,5]},
  AUT:{WC2026:[1.00,1.50,2.50,4.50,62.5,2],EURO2024:[1.50,1.25,5.25,2.75,45.5,4],NL2425:[2.33,0.83,6.17,1.67,50.0,6]},
  BEL:{WC2026:[0.00,0.50,5.00,3.00,83.0,2],WC2022:[0.33,0.67,3.00,3.33,81.8,3],EURO2024:[0.50,0.25,4.75,3.50,85.7,4],NL2425:[1.00,1.33,5.00,4.50,67.9,6]},
  BIH:{WC2026:[1.33,2.00,3.67,4.67,50.0,3],NL2425:[0.67,2.83,2.50,6.33,55.3,6]},
  BRA:{WC2026:[2.33,0.33,6.33,3.67,90.9,3],WC2022:[1.51,0.57,7.55,1.89,70.0,5],COPA2024:[1.25,0.50,3.50,3.25,84.6,4]},
  CPV:{WC2026:[1.00,1.00,2.50,4.50,77.8,2],AFCON2023:[1.51,0.57,3.56,3.00,81.3,5]},
  CAN:{WC2026:[2.33,1.00,7.00,2.33,57.1,3],WC2022:[0.33,2.33,1.33,5.00,53.3,3],COPA2024:[0.67,1.17,3.17,4.50,74.1,6],GOLDCUP25:[2.50,0.50,4.25,2.25,71.4,4]},
  COL:{WC2026:[2.00,0.50,6.50,1.50,66.7,2],COPA2024:[1.89,0.48,3.79,2.68,82.4,6]},
  COD:{WC2026:[0.50,1.00,1.50,5.00,80.0,2],AFCON2025:[1.15,0.46,3.23,2.77,83.3,4],AFCON2023:[0.82,0.68,2.74,2.18,68.8,7]},
  CIV:{WC2026:[1.00,1.00,3.00,4.00,75.0,2],AFCON2025:[1.80,1.00,4.00,2.60,57.1,5],AFCON2023:[1.04,1.04,3.52,2.74,60.0,7]},
  CRO:{WC2026:[1.50,2.00,3.50,6.00,66.7,2],WC2022:[1.04,0.91,3.39,3.91,77.4,7],EURO2024:[0.67,2.00,5.33,5.00,60.0,3],NL2425:[1.08,1.20,4.92,4.44,73.0,8]},
  CUW:{WC2026:[0.50,3.50,2.50,13.50,73.1,2],GOLDCUP25:[0.33,1.00,2.67,2.00,57.1,3]},
  CZE:{WC2026:[0.67,2.00,2.67,5.00,60.0,3],EURO2024:[1.00,1.33,6.33,4.33,66.7,3],NL2425:[1.50,1.33,5.00,3.83,65.2,6]},
  ECU:{WC2026:[0.00,0.50,8.00,3.50,85.7,2],WC2022:[1.33,1.00,3.33,1.00,25.0,3],COPA2024:[1.25,1.00,3.00,3.50,71.4,4]},
  EGY:{WC2026:[2.00,1.00,5.00,4.00,77.8,2],AFCON2025:[1.23,0.55,3.95,3.82,83.9,7],AFCON2023:[1.62,1.62,4.62,2.08,22.2,4]},
  ENG:{WC2026:[2.00,1.00,7.00,3.00,60.0,2],WC2022:[2.60,0.80,5.40,2.00,63.6,5],EURO2024:[1.04,0.78,2.73,3.00,73.9,7],NL2425:[2.50,0.50,6.17,2.17,75.0,6]},
  FRA:{WC2026:[3.00,0.50,6.50,1.00,66.7,2],WC2022:[2.18,1.10,4.52,3.27,70.4,7],EURO2024:[0.32,0.47,3.63,2.68,83.3,6],NL2425:[1.74,1.26,6.29,3.97,67.5,10]},
  GER:{WC2026:[4.50,1.00,9.50,2.00,50.0,2],WC2022:[2.00,1.67,7.67,4.33,61.5,3],EURO2024:[2.06,0.56,6.04,2.62,71.4,5],NL2425:[2.40,1.20,6.20,4.00,70.7,10]},
  GHA:{WC2026:[0.50,0.00,1.50,3.50,100.0,2],WC2022:[1.67,2.33,3.00,5.33,58.8,3],AFCON2023:[1.67,2.00,2.67,4.67,57.1,3]},
  HAI:{WC2026:[0.33,2.67,2.33,6.00,57.9,3],GOLDCUP25:[0.67,1.33,3.67,4.00,66.7,3]},
  IRN:{WC2026:[1.00,1.00,3.50,7.50,86.7,2],WC2022:[1.33,2.33,2.67,5.00,53.3,3],ASIANCUP:[1.90,1.11,5.08,3.79,65.0,6]},
  IRQ:{WC2026:[0.50,3.50,0.50,5.00,36.4,2],ASIANCUP:[2.50,1.75,4.25,3.75,53.3,4]},
  JPN:{WC2026:[3.00,1.00,4.00,3.00,66.7,2],WC2022:[1.15,0.93,3.26,4.15,78.9,4],ASIANCUP:[2.20,1.60,3.60,2.60,42.9,5]},
  JOR:{WC2026:[1.00,2.50,4.00,6.00,58.3,2],ASIANCUP:[1.57,1.14,5.43,4.00,71.4,7]},
  KOR:{WC2026:[0.67,1.00,3.67,4.00,75.0,3],WC2022:[1.25,2.00,4.50,4.50,57.9,4],ASIANCUP:[1.35,1.50,5.37,3.90,61.5,6]},
  MEX:{WC2026:[2.00,0.00,4.33,1.67,100.0,3],WC2022:[0.67,1.00,5.00,1.67,50.0,3],COPA2024:[0.33,0.33,5.67,2.67,88.9,3],GOLDCUP25:[1.50,0.50,6.00,1.83,72.7,6]},
  MAR:{WC2026:[2.00,1.00,5.33,2.33,62.5,3],WC2022:[0.82,0.55,2.33,1.91,64.3,7],AFCON2025:[1.17,0.26,4.57,1.57,83.3,7],AFCON2023:[1.25,0.75,5.00,1.75,57.1,4]},
  NED:{WC2026:[3.50,1.50,6.50,5.50,72.7,2],WC2022:[1.89,0.75,3.02,3.96,81.8,5],EURO2024:[1.50,1.00,3.67,3.67,70.8,6],NL2425:[2.16,1.44,5.28,4.08,65.7,8]},
  NZL:{WC2026:[1.50,2.50,6.50,5.50,54.5,2],OFC2024:[3.50,0.00,null,null,100.0,4]},
  NOR:{WC2026:[3.00,1.50,6.00,2.50,40.0,2],NL2425:[2.50,1.17,6.17,3.00,58.8,6]},
  PAN:{WC2026:[0.00,1.00,2.50,2.00,60.0,2],COPA2024:[1.50,2.50,4.00,4.00,44.4,4],GOLDCUP25:[2.75,1.00,6.50,3.75,71.4,4]},
  PAR:{WC2026:[1.00,2.00,1.50,5.50,66.7,2],COPA2024:[1.00,2.67,5.00,3.33,27.3,3]},
  POR:{WC2026:[2.50,0.50,5.00,2.00,75.0,2],WC2022:[2.40,1.20,4.80,3.40,64.7,5],EURO2024:[0.53,0.53,4.41,2.29,78.6,5],NL2425:[1.87,1.03,5.06,4.67,77.1,10]},
  QAT:{WC2026:[0.67,3.33,2.33,7.33,54.5,3],WC2022:[0.33,2.33,2.00,3.67,41.7,3],ASIANCUP:[1.77,0.68,4.36,4.09,82.1,7]},
  KSA:{WC2026:[0.50,2.50,2.00,9.00,73.7,2],WC2022:[1.00,1.67,2.67,6.00,73.7,3],ASIANCUP:[1.15,0.46,5.08,2.33,77.8,4],GOLDCUP25:[0.50,1.00,2.25,4.00,75.0,4]},
  SCO:{WC2026:[0.33,1.33,2.33,4.33,66.7,3],EURO2024:[0.33,2.33,1.00,6.00,63.2,3],NL2425:[1.17,1.33,3.00,4.83,71.4,6]},
  SEN:{WC2026:[1.50,3.00,3.00,7.50,57.1,2],WC2022:[1.25,1.75,3.00,3.50,50.0,4],AFCON2025:[1.77,0.27,7.36,2.18,86.7,7],AFCON2023:[2.08,0.47,3.00,1.85,75.0,4]},
  RSA:{WC2026:[0.67,1.00,3.33,3.33,66.7,3],AFCON2025:[1.50,1.25,5.75,3.50,60.0,4],AFCON2023:[0.91,0.39,4.30,3.00,87.0,7]},
  ESP:{WC2026:[1.50,0.00,7.50,1.00,100.0,2],WC2022:[2.09,0.69,3.69,2.08,66.7,4],EURO2024:[1.91,0.41,5.86,2.73,81.0,7],NL2425:[2.34,1.40,6.75,3.38,60.5,10]},
  SWE:{WC2026:[3.00,3.00,7.50,4.50,33.3,2],NL2425:[3.17,0.67,10.33,3.50,80.0,6]},
  SUI:{WC2026:[2.33,1.00,6.00,4.67,78.6,3],WC2022:[1.25,2.25,3.00,5.75,60.9,4],EURO2024:[1.50,0.75,3.94,2.25,66.7,5],NL2425:[1.00,2.33,3.67,6.17,57.6,6]},
  TUN:{WC2026:[0.50,4.50,1.00,6.00,18.2,2],WC2022:[0.33,0.33,2.67,3.33,90.0,3],AFCON2025:[1.62,1.40,3.23,2.08,33.3,4],AFCON2023:[0.33,0.67,2.33,3.00,71.4,3]},
  TUR:{WC2026:[0.00,1.50,6.50,3.00,50.0,2],EURO2024:[1.60,1.20,4.40,4.40,63.6,5],NL2425:[1.50,1.00,6.33,3.17,66.7,6]},
  USA:{WC2026:[2.00,0.50,4.00,1.50,66.7,2],WC2022:[0.75,1.00,3.25,2.75,66.7,4],COPA2024:[1.00,1.00,4.33,4.00,75.0,3],GOLDCUP25:[2.17,1.00,5.67,3.67,72.7,6]},
  URU:{WC2026:[1.50,1.50,6.00,3.50,57.1,2],WC2022:[0.67,0.67,3.33,1.67,71.4,3],COPA2024:[1.83,0.67,4.83,3.00,77.8,6]},
  UZB:{WC2026:[0.50,4.00,2.00,6.50,38.5,2],ASIANCUP:[1.31,0.37,3.56,1.69,70.0,5]},
};
// --- Model PARAMETERS (design choices, user-specified) -----------------------
export const CONTINENTAL = {CONMEBOL:14,UEFA:8,AFC:-6,CAF:0,CONCACAF:0,OFC:0};
export const HOST_BUMP = 12;
// Source provenance for the citation rows
export const SOURCES = {
  results:{label:"Results",src:"espn.com",ok:true},
  fifa:{label:"FIFA ranking",src:"wikipedia.org / whereig.com",ok:true},
  elo:{label:"World Football Elo",src:"eloratings.net",ok:true},
  tdata:{label:"Per-90 form (xG)",src:"tournament box scores",ok:true},
  value:{label:"Squad value",src:"transfermarkt.com",ok:true},
  histwc:{label:"WC history",src:"wikipedia.org",ok:true},
  injuries:{label:"Injuries+susp.",src:"espn.com / soccer26live (26 Jun)",ok:true},
  squads:{label:"Squads",src:"wikipedia.org",ok:true,partial:true},
  h2h:{label:"H2H",src:"wikipedia.org",ok:true,partial:true},
  shootout:{label:"Shootouts",src:"wikipedia.org",ok:true,partial:true},
  market:{label:"Market (benchmark only)",src:"espn.com",ok:true,partial:true,benchmark:true},
  oddsXcheck:{label:"Odds cross-check",src:"oddsportal.com",ok:false},
  h2hFull:{label:"Full H2H",src:"11v11.com",ok:false},
};

export const FIXTURES = [
  ["MEX","RSA",2,0,"Jun 11",1,true],["KOR","CZE",2,1,"Jun 11",1,true],
  ["CZE","RSA",1,1,"Jun 18",2,true],["MEX","KOR",1,0,"Jun 18",2,true],
  ["RSA","KOR",1,0,"Jun 24",3,true],["MEX","CZE",3,0,"Jun 24",3,true],
  ["CAN","BIH",1,1,"Jun 12",1,true],["QAT","SUI",1,1,"Jun 13",1,true],
  ["SUI","BIH",4,1,"Jun 18",2,true],["CAN","QAT",6,0,"Jun 18",2,true],
  ["SUI","CAN",3,1,"Jun 24",3,true],["BIH","QAT",3,1,"Jun 24",3,true],
  ["BRA","MAR",1,1,"Jun 13",1,true],["HAI","SCO",0,1,"Jun 13",1,true],
  ["SCO","MAR",0,1,"Jun 19",2,true],["BRA","HAI",3,0,"Jun 19",2,true],
  ["SCO","BRA",0,3,"Jun 24",3,true],["MAR","HAI",4,2,"Jun 24",3,true],
  ["USA","PAR",4,1,"Jun 12",1,true],["AUS","TUR",2,0,"Jun 13",1,true],
  ["USA","AUS",2,0,"Jun 19",2,true],["TUR","PAR",0,1,"Jun 19",2,true],
  ["TUR","USA",3,2,"Jun 25",3,true],["PAR","AUS",0,0,"Jun 25",3,true],
  ["GER","CUW",7,1,"Jun 14",1,true],["CIV","ECU",1,0,"Jun 14",1,true],
  ["GER","CIV",2,1,"Jun 20",2,true],["ECU","CUW",0,0,"Jun 20",2,true],
  ["ECU","GER",2,1,"Jun 25",3,true],["CUW","CIV",0,2,"Jun 25",3,true],
  ["NED","JPN",2,2,"Jun 14",1,true],["SWE","TUN",5,1,"Jun 14",1,true],
  ["NED","SWE",5,1,"Jun 20",2,true],["TUN","JPN",0,4,"Jun 20",2,true],
  ["JPN","SWE",1,1,"Jun 25",3,true],["TUN","NED",1,3,"Jun 25",3,true],
  ["BEL","EGY",1,1,"Jun 15",1,true],["IRN","NZL",2,2,"Jun 15",1,true],
  ["BEL","IRN",0,0,"Jun 21",2,true],["NZL","EGY",1,3,"Jun 21",2,true],
  ["EGY","IRN",1,1,"Jun 26",3,true],["NZL","BEL",1,5,"Jun 26",3,true],
  ["ESP","CPV",0,0,"Jun 15",1,true],["KSA","URU",1,1,"Jun 15",1,true],
  ["ESP","KSA",4,0,"Jun 21",2,true],["URU","CPV",2,2,"Jun 21",2,true],
  ["CPV","KSA",0,0,"Jun 26",3,true],["URU","ESP",0,1,"Jun 26",3,true],
  ["FRA","SEN",3,1,"Jun 16",1,true],["IRQ","NOR",1,4,"Jun 16",1,true],
  ["FRA","IRQ",3,0,"Jun 22",2,true],["NOR","SEN",3,2,"Jun 22",2,true],
  ["NOR","FRA",1,4,"Jun 26",3,true],["SEN","IRQ",5,0,"Jun 26",3,true],
  ["ARG","ALG",3,0,"Jun 16",1,true],["AUT","JOR",3,1,"Jun 16",1,true],
  ["ARG","AUT",2,0,"Jun 22",2,true],["JOR","ALG",1,2,"Jun 22",2,true],
  ["ALG","AUT",3,3,"Jun 27",3,true],["JOR","ARG",1,3,"Jun 27",3,true],
  ["POR","COD",1,1,"Jun 17",1,true],["UZB","COL",1,3,"Jun 17",1,true],
  ["POR","UZB",5,0,"Jun 23",2,true],["COL","COD",1,0,"Jun 23",2,true],
  ["COL","POR",0,0,"Jun 27",3,true],["COD","UZB",3,1,"Jun 27",3,true],
  ["ENG","CRO",4,2,"Jun 17",1,true],["GHA","PAN",1,0,"Jun 17",1,true],
  ["ENG","GHA",0,0,"Jun 23",2,true],["PAN","CRO",0,1,"Jun 23",2,true],
  ["PAN","ENG",0,2,"Jun 27",3,true],["CRO","GHA",2,1,"Jun 27",3,true],
];
// --- Completed KNOCKOUT results (real, played). Kept SEPARATE from FIXTURES so they never leak
// into the group tables (computeTables). Row: [home, away, regHG, regAG, adv, round, md].
//   regHG/regAG = REGULATION (90'+ET) score → this is what the Poisson model & RPS see; a tie
//                 decided on penalties stays a DRAW here (1-1 / 0-0), never a "win".
//   adv         = team that ADVANCED. For a pen tie the regulation score is level, so `adv`
//                 (not the scoreline) is what the winner-accuracy tracker scores → a shootout
//                 loss by the favourite is a genuine miss, a shootout win by the favourite a hit.
//   md          = form-decay sequence marker (R32=4, R16=5): knockouts are the most-recent form.
//   Shots-on-target / xG are UNAVAILABLE for these ties and are deliberately NOT stored (no
//   fabrication) — knockouts update team strength through goals (the form signal) only, and the
//   per-90 attack/defence table (TD) is left untouched until real SoT data arrives.
export const KNOCKOUTS = [
  // Round of 32 (16 ties)
  ["FRA","SWE",3,0,"FRA","R32",4], ["GER","PAR",1,1,"PAR","R32",4], // GER-PAR: PAR won on pens
  ["RSA","CAN",0,1,"CAN","R32",4], ["NED","MAR",1,1,"MAR","R32",4], // NED-MAR: MAR won on pens
  ["POR","CRO",2,1,"POR","R32",4], ["ESP","AUT",3,0,"ESP","R32",4],
  ["USA","BIH",2,0,"USA","R32",4], ["BEL","SEN",3,2,"BEL","R32",4],
  ["BRA","JPN",2,1,"BRA","R32",4], ["CIV","NOR",1,2,"NOR","R32",4],
  ["MEX","ECU",2,0,"MEX","R32",4], ["ENG","COD",2,1,"ENG","R32",4],
  ["ARG","CPV",3,2,"ARG","R32",4], ["AUS","EGY",1,1,"EGY","R32",4], // AUS-EGY: EGY won on pens
  ["SUI","ALG",2,0,"SUI","R32",4], ["COL","GHA",1,0,"COL","R32",4],
  // Round of 16 (8 ties)
  ["PAR","FRA",0,1,"FRA","R16",5], ["CAN","MAR",0,3,"MAR","R16",5],
  ["POR","ESP",0,1,"ESP","R16",5], ["USA","BEL",1,4,"BEL","R16",5],
  ["BRA","NOR",1,2,"NOR","R16",5], ["MEX","ENG",2,3,"ENG","R16",5],
  ["ARG","EGY",3,2,"ARG","R16",5], ["SUI","COL",0,0,"SUI","R16",5], // SUI-COL: SUI won on pens
];
// --- Completed-knockout LOCK-IN. A played tie's recorded advancer is AUTHORITATIVE: the bracket
// and the Monte-Carlo both use the real winner for any tie that has been played, and probability
// is applied ONLY to rounds not yet played. Indexed by round for O(1) lookup:
//   byTeam  — R32 is matched on the (deterministic) HOME seed's team, because assignThirds can put
//             the 3rd-place OPPONENT in the wrong slot; trusting the home seed sidesteps that.
//   byPair  — later rounds are matched on the unordered pair of the two real feeder winners.
const KO_BY_ROUND = (function(){ const byPair={},byTeam={};
  for(const g of KNOCKOUTS){ const rec={home:g[0],away:g[1],hg:g[2],ag:g[3],adv:g[4],rd:g[5],pens:g[2]===g[3]};
    (byPair[g[5]]||(byPair[g[5]]={}))[[g[0],g[1]].slice().sort().join("|")]=rec;
    (byTeam[g[5]]||(byTeam[g[5]]={}))[g[0]]=rec; byTeam[g[5]][g[1]]=rec; }
  return {byPair,byTeam}; })();
// Real tie occupying a knockout node, or null if that node hasn't been played yet.
function realTie(rd,hc,ac){
  if(rd==="R32"){ const bt=KO_BY_ROUND.byTeam.R32; return (bt&&bt[hc])||null; }   // match by home seed
  const bp=KO_BY_ROUND.byPair[rd]; return (bp&&bp[[hc,ac].slice().sort().join("|")])||null;
}
export const R32 = [
  {id:73,home:{t:"2",g:"A"},away:{t:"2",g:"B"}},{id:74,home:{t:"1",g:"E"},away:{t:"3",set:"ABCDF"}},
  {id:75,home:{t:"1",g:"F"},away:{t:"2",g:"C"}},{id:76,home:{t:"1",g:"C"},away:{t:"2",g:"F"}},
  {id:77,home:{t:"1",g:"I"},away:{t:"3",set:"CDFGH"}},{id:78,home:{t:"2",g:"E"},away:{t:"2",g:"I"}},
  {id:79,home:{t:"1",g:"A"},away:{t:"3",set:"CEFHI"}},{id:80,home:{t:"1",g:"L"},away:{t:"3",set:"EHIJK"}},
  {id:81,home:{t:"1",g:"D"},away:{t:"3",set:"BEFIJ"}},{id:82,home:{t:"1",g:"G"},away:{t:"3",set:"AEHIJ"}},
  {id:83,home:{t:"2",g:"K"},away:{t:"2",g:"L"}},{id:84,home:{t:"1",g:"H"},away:{t:"2",g:"J"}},
  {id:85,home:{t:"1",g:"B"},away:{t:"3",set:"EFGIJ"}},{id:86,home:{t:"1",g:"J"},away:{t:"2",g:"H"}},
  {id:87,home:{t:"1",g:"K"},away:{t:"3",set:"DEIJL"}},{id:88,home:{t:"2",g:"D"},away:{t:"2",g:"G"}},
];
export const THIRD_SLOTS = [{id:74,set:"ABCDF"},{id:77,set:"CDFGH"},{id:79,set:"CEFHI"},{id:80,set:"EHIJK"},
  {id:81,set:"BEFIJ"},{id:82,set:"AEHIJ"},{id:85,set:"EFGIJ"},{id:87,set:"DEIJL"}];
export const LATER = [
  {id:89,a:74,b:77,rd:"R16"},{id:90,a:73,b:75,rd:"R16"},{id:91,a:76,b:78,rd:"R16"},{id:92,a:79,b:80,rd:"R16"},
  {id:93,a:83,b:84,rd:"R16"},{id:94,a:81,b:82,rd:"R16"},{id:95,a:86,b:88,rd:"R16"},{id:96,a:85,b:87,rd:"R16"},
  {id:97,a:89,b:90,rd:"QF"},{id:98,a:93,b:94,rd:"QF"},{id:99,a:91,b:92,rd:"QF"},{id:100,a:95,b:96,rd:"QF"},
  {id:101,a:97,b:98,rd:"SF"},{id:102,a:99,b:100,rd:"SF"},{id:104,a:101,b:102,rd:"F"},
];

// --- blend weights (composite rating) — INDEPENDENT SIGNALS ONLY, no bookmaker odds.
// The model forms its own view; odds are kept solely as an external benchmark for the UI.
// 5 signals: World-Football Elo (primary — the strongest results-based rating), FIFA points, squad
// value, tournament form (xG-blended), WC pedigree. RE-TUNED on the 60 completed games: the blend
// leans harder on Elo and lighter on squad value, which proved misleading this tournament (it
// over-rated Türkiye, who lost to AUS & PAR). Weights renormalise over whatever a team has.
export const WEIGHTS = {fifa:0.22, elo:0.36, value:0.16, form:0.12, hist:0.14};
// MU0 = league-baseline goals per side for two AVERAGE teams (attack=defence=1). Total ~2*MU0.
// RHO = Dixon-Coles low-score correction (intl football has more 0-0/1-1 draws than independent
// Poisson). All λ-params grid-tuned on the 60 completed games (no-leakage prior) to minimise RPS
// while holding winner accuracy; KEXP raised to 0.56 (the convincing favourite wins — MEX/BRA/MAR
// 3-0+ — showed the model had been slightly UNDER-confident). avg λ ≈ actual goals (~2.97).
const MU0=1.30,KEXP=0.56,RDIV=200,HOME_MULT=1.10,AWAY_MULT=0.92,ALT_MULT=1.05,ALT_OPP=0.95,RHO=-0.16;
const FORM_DECAY=0.6;
// --- attack/defence (bivariate Poisson) params, built from TD --------------------------------
const XG_SOT=0.32;        // synthetic xG per shot-on-target (user-specified)
const GOAL_W=0.45;        // scoring/conceding rate = GOAL_W*real goals + (1-GOAL_W)*synthetic xG
const TD_TAU=7.0;         // Bayes pseudo-count: openness weight w=wmp/(wmp+TD_TAU); low data => neutral
const OPENNESS_P=0.5;     // how strongly an "open" style scales BOTH scoring and conceding
const LOWCONF_MP=8.0;     // weighted matches below this => low-confidence (thin non-WC history)
const GK_COEF=0.25;       // GK adjustment: opp save% above avg suppresses goals (small — mostly in def rate)
const AD_CLAMP=[0.30,2.6];// guard rails on attack & defence multipliers
let CUR_AD=null;          // module-level attack/defence map in force (set by effective/priorRatings)
function clamp(x,lo,hi){return Math.max(lo,Math.min(hi,x));}
function dcTau(i,j,la,lb){ if(!RHO)return 1;
  if(i===0&&j===0)return Math.max(0.05,1-la*lb*RHO); if(i===0&&j===1)return Math.max(0.05,1+la*RHO);
  if(i===1&&j===0)return Math.max(0.05,1+lb*RHO);   if(i===1&&j===1)return Math.max(0.05,1-RHO); return 1; }

export function devigOdds(){
  const raw={}; let sum=0;
  for(const k in TEAMS){const o=ODDS[k]; if(o==null){raw[k]=null;continue;} const imp=100/(o+100); raw[k]=imp; sum+=imp;}
  const p={}; for(const k in TEAMS) p[k]=raw[k]==null?null:raw[k]/sum;
  return p;
}
function oddsRating(p){ return p==null?null:clamp(2150+111*Math.log(Math.max(p,1e-6)),1300,1985); } // benchmark only
function valueRating(v){ return v==null?null:clamp(1020+120*Math.log(Math.max(v,1)),1350,1925); }
function fifaRating(pts){ return pts==null?null:clamp(pts,1300,1950); }
const HIST_TIER={CH:100,RU:72,SF:55,QF:38,R16:26,R32:18,GP:12,"—":0};  // best WC finish -> pedigree points
function histRating(k){const h=HISTWC[k]; if(!h)return null;
  const raw=(HIST_TIER[h.best]||0)+h.titles*9+Math.min(h.app,23)*1.0;
  return clamp(1380+raw*3.10,1380,1905);}

// time-decayed tournament form -> a strength rating
function formData(){
  const wpts={},wgames={},wgd={},pts={},gd={}; for(const k in TEAMS){wpts[k]=0;wgames[k]=0;wgd[k]=0;pts[k]=0;gd[k]=0;}
  let maxMd=0; for(const f of FIXTURES) if(f[6]) maxMd=Math.max(maxMd,f[5]);
  for(const g of KNOCKOUTS) maxMd=Math.max(maxMd,g[6]);            // knockouts carry the latest md => most-recent form
  const add=(h,a,hg,ag,md)=>{ const w=Math.pow(FORM_DECAY,maxMd-md);
    let ph=hg>ag?3:hg===ag?1:0, pa=ag>hg?3:hg===ag?1:0;           // REGULATION result (a pen tie counts as a draw for form)
    wpts[h]+=w*ph; wpts[a]+=w*pa; wgames[h]+=w; wgames[a]+=w;
    wgd[h]+=w*(hg-ag); wgd[a]+=w*(ag-hg); gd[h]+=hg-ag; gd[a]+=ag-hg; pts[h]+=ph; pts[a]+=pa; };
  for(const f of FIXTURES){ if(!f[6])continue; add(f[0],f[1],f[2],f[3],f[5]); }
  for(const g of KNOCKOUTS){ add(g[0],g[1],g[2],g[3],g[6]); }      // completed knockout ties -> team strength via goals only
  return {wpts,wgames,wgd,pts,gd};
}
function formRating(fd,k){
  if(fd.wgames[k]===0) return null;
  const ppg=fd.wpts[k]/fd.wgames[k];                 // 0..3 decayed
  const gdpg=fd.wgd[k]/fd.wgames[k];                 // decayed goal diff per game
  return clamp(1560 + 52*(ppg-1.3) + 26*gdpg, 1380, 1820);
}
// World Football Elo mapped affinely onto the FIFA-points band so signals are comparable
// (anchored ARG 2144->~1877; slope matches FIFA's spread). Independent of FIFA's own formula.
function eloRating(e){ return e==null?null:clamp(629+0.582*e,1300,1980); }

// Weighted merge of a team's tournament rows -> per-90 attack/defence rates.
// weight = TOURNAMENT_WEIGHTS[t] * matches-played. Per-stat nulls are skipped (never guessed).
// includeWC=false drops WC2026 (this tournament) so the prior stays leakage-free for the backtest.
function mergeTD(code,includeWC){
  const rows=TD[code]; if(!rows) return null;
  const acc=[0,0,0,0,0],wsum=[0,0,0,0,0]; let wmp=0;
  for(const t in rows){ if(!includeWC && t==="WC2026") continue;
    const r=rows[t],tw=TOURNAMENT_WEIGHTS[t]||1,mp=r[5],w=tw*mp; wmp+=w;
    for(let i=0;i<5;i++){ if(r[i]!=null){ acc[i]+=w*r[i]; wsum[i]+=w; } } }
  if(wmp===0) return null;
  const av=i=>wsum[i]>0?acc[i]/wsum[i]:null;
  const gls=av(0),ga=av(1),sot=av(2),osot=av(3),sv=av(4);
  const xg=sot!=null?sot*XG_SOT:null, xga=osot!=null?osot*XG_SOT:null;       // synthetic xG
  const atk=(gls!=null&&xg!=null)?GOAL_W*gls+(1-GOAL_W)*xg:(gls!=null?gls:xg);
  const def=(ga!=null&&xga!=null)?GOAL_W*ga+(1-GOAL_W)*xga:(ga!=null?ga:xga);
  return {gls,ga,sot,osot,sv,xg,xga,atk,def,wmp};
}
function meanRating(rmap){let s=0,n=0;for(const k in TEAMS){s+=rmap[k];n++;}return n?s/n:1500;}
// Build the attack/defence multiplier map. Two orthogonal axes (kept deliberately conservative —
// the per-90 samples are small, so only ONE scalar per team is data-driven):
//   * DOMINANCE (who is better) -> rating-implied sp (the rating already corrects for schedule).
//   * OPENNESS (high-event vs compact) -> RAW total goals (for+against), which is schedule-robust
//     (a true end-to-end side scores AND concedes more vs anyone) and DECOUPLES attack from defence
//     (Sweden high-both; Italy low-both). Bayes weight w=wmp/(wmp+TD_TAU) shrinks it toward neutral.
function buildAD(rmap,includeWC){
  const td={}; let stot=0,ntot=0,ssv=0,nsv=0;
  for(const k in TEAMS){ const m=mergeTD(k,includeWC,false); td[k]=m;   // RAW for openness
    if(m&&m.atk!=null&&m.def!=null){ stot+=(m.atk+m.def); ntot++; }
    if(m&&m.sv!=null){ ssv+=m.sv; nsv++; } }
  const TOTAVG=ntot>0?stot/ntot:2.6;
  const SVAVG=nsv>0?ssv/nsv:68;
  const ravg=meanRating(rmap);
  const AD={_TOTAVG:TOTAVG,_SVAVG:SVAVG};
  for(const k in TEAMS){
    const sp=Math.exp(KEXP*(rmap[k]-ravg)/RDIV);
    const m=td[k];
    let o=1,w=0,wmp=0,lc=true,sv=SVAVG;
    if(m){ wmp=m.wmp; lc=m.wmp<LOWCONF_MP; if(m.sv!=null)sv=m.sv;
      if(m.atk!=null&&m.def!=null){ w=m.wmp/(m.wmp+TD_TAU);
        const oObs=(m.atk+m.def)/TOTAVG; o=Math.exp(w*Math.log(Math.max(oObs,0.35))); } }
    const op=Math.pow(o,OPENNESS_P);
    AD[k]={A:clamp(sp*op,AD_CLAMP[0],AD_CLAMP[1]),D:clamp(op/sp,AD_CLAMP[0],AD_CLAMP[1]),sv,wmp,lowconf:lc};
  }
  return AD;
}

// Shared rating core. includeWC=true is the LIVE model; false is the no-leakage pre-tournament
// prior (drops WC2026 from form + attack/defence). Sets CUR_AD so xgCode uses the matching profiles.
function computeRatings(includeWC,W){
  const eff={}, detail={};
  const fd=(includeWC && W.form!=null)?formData():null;   // WC2026 decayed form — LIVE only (leakage-safe)
  for(const k in TEAMS){
    const sig={ fifa:fifaRating(FIFA[k]), elo:eloRating(ELO[k]), value:valueRating(VALUE[k]),
                form:fd?formRating(fd,k):null, hist:histRating(k) };
    let num=0,den=0; const used={};
    for(const s in W){ if(sig[s]!=null){ num+=W[s]*sig[s]; den+=W[s]; used[s]=true; } else used[s]=false; }
    const composite = den>0 ? num/den : 1500;
    // LIVE counts every absence; the no-leakage prior counts only pre-tournament ones (pre:1).
    const injArr=INJURIES[k]||[]; let injRaw=0; for(const x of injArr){ if(includeWC||x.pre) injRaw+=x.pen; } const inj=-Math.min(injRaw,50);
    const cont=CONTINENTAL[TEAMS[k].conf]||0;
    const host=TEAMS[k].host?HOST_BUMP:0;
    eff[k]=composite+inj+cont+host;
    detail[k]={sig, used, composite, inj, cont, host, final:eff[k], wDen:den};
  }
  const AD=buildAD(eff,includeWC); CUR_AD=AD;   // attack/defence profiles in force for xgCode
  return {eff,detail,AD};
}
export function effectiveRatings(){
  const fd=formData();
  const p=devigOdds();   // market implied probs — computed for the UI benchmark ONLY, not blended
  const {eff,detail,AD}=computeRatings(true,WEIGHTS);
  for(const k in TEAMS){ const d=detail[k]; d.marketP=p[k]; d.gd=fd.gd[k]; d.pts=fd.pts[k];
    d.A=AD[k].A; d.D=AD[k].D; d.lowconf=AD[k].lowconf; d.wmp=AD[k].wmp; }
  return {eff,detail,marketP:p,AD};
}

function h2hDelta(h,a){
  const key=H2H[h+"|"+a]?h+"|"+a:(H2H[a+"|"+h]?a+"|"+h:null); if(!key) return 0;
  const r=H2H[key]; const tot=r.w+r.d+r.l||1; const wr=(r.w-r.l)/tot;
  const edge=0.45*wr+0.55*r.recentEdge; const delta=clamp(14*edge,-10,10);
  return key===h+"|"+a?delta:-delta;
}
function shootoutP(h,a){ const sh=SHOOTOUT[h]!=null?SHOOTOUT[h]:SHOOTOUT_DEFAULT, sa=SHOOTOUT[a]!=null?SHOOTOUT[a]:SHOOTOUT_DEFAULT; return sh/(sh+sa); }

const FACTS=[1,1,2,6,24,120,720,5040,40320,362880,3628800];
function fact(n){return FACTS[n]!==undefined?FACTS[n]:FACTS[10]*Math.pow(11,n-10);}
function poissonPmf(k,l){return Math.exp(-l)*Math.pow(l,k)/fact(k);}

export function xgCode(eff,h,a,isGroup,upset){
  const dh=h2hDelta(h,a); const k=KEXP*(upset?0.62:1);
  let la,lb; const ad=CUR_AD;
  if(ad&&ad[h]&&ad[a]){
    // bivariate Poisson: λ = league baseline × scorer's ATTACK × opponent's DEFENCE(-conceded).
    // attack & defence are decoupled real profiles (Bayes-shrunk to the rating prior).
    la=MU0*ad[h].A*ad[a].D; lb=MU0*ad[a].A*ad[h].D;
    la*=Math.exp(k*dh/RDIV); lb*=Math.exp(-k*dh/RDIV);            // real H2H nudge
    la*=clamp(1-GK_COEF*((ad[a].sv-ad._SVAVG)/100),0.80,1.20);    // opp GK save% suppresses goals
    lb*=clamp(1-GK_COEF*((ad[h].sv-ad._SVAVG)/100),0.80,1.20);
  } else {
    const sa=(eff[h]+dh)/RDIV, sb=(eff[a]-dh)/RDIV;               // symmetric fallback (no TD)
    la=MU0*Math.exp(k*(sa-sb)); lb=MU0*Math.exp(k*(sb-sa));
  }
  if(isGroup){ const hh=TEAMS[h].host,ha=TEAMS[a].host;
    if(hh&&!ha){la*=HOME_MULT;lb*=AWAY_MULT;} else if(ha&&!hh){la*=AWAY_MULT;lb*=HOME_MULT;}
    if(h==="MEX"){la*=ALT_MULT;lb*=ALT_OPP;} else if(a==="MEX"){la*=ALT_OPP;lb*=ALT_MULT;} }
  if(upset){ la=0.7*la+0.3*MU0; lb=0.7*lb+0.3*MU0; }
  return [clamp(la,0.15,6.6),clamp(lb,0.15,6.6)];
}
export function matchProbsCode(eff,h,a,isGroup,upset,maxg){maxg=maxg||12;
  const r=xgCode(eff,h,a,isGroup,upset),la=r[0],lb=r[1],pa=[],pb=[];
  for(let i=0;i<=maxg;i++){pa.push(poissonPmf(i,la));pb.push(poissonPmf(i,lb));}
  let pH=0,pD=0,pA=0,best=-1,bs=[0,0];const grid=[];
  for(let i=0;i<=maxg;i++)for(let j=0;j<=maxg;j++){const pp=pa[i]*pb[j]*dcTau(i,j,la,lb);
    if(i>j)pH+=pp;else if(i===j)pD+=pp;else pA+=pp; if(pp>best){best=pp;bs=[i,j];} if(i<=6&&j<=6)grid.push({i,j,p:pp});}
  const tot=pH+pD+pA||1; pH/=tot; pD/=tot; pA/=tot;   // normalise so Win/Draw/Loss sum to exactly 100%
  grid.sort((x,y)=>y.p-x.p);
  return {la,lb,pHome:pH,pDraw:pD,pAway:pA,ml:bs,top:grid.slice(0,6),h2h:h2hDelta(h,a)};
}
export function modalScoreCode(eff,h,a,isGroup,outcome){const r=xgCode(eff,h,a,isGroup,false),la=r[0],lb=r[1];let best=-1,bs=[0,0];
  for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){const ok=outcome==="H"?i>j:outcome==="D"?i===j:i<j;if(!ok)continue;
    const pp=poissonPmf(i,la)*poissonPmf(j,lb)*dcTau(i,j,la,lb);if(pp>best){best=pp;bs=[i,j];}}return bs;}

export function mulberry32(seed){let a=seed>>>0;return function(){a|=0;a=(a+0x6D2B79F5)|0;
  let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};}
function samplePoisson(l,rng){const L=Math.exp(-l);let k=0,p=1;do{k++;p*=rng();}while(p>L);return k-1;}

let CMP_EFF=null;
// FIFA 2026 group tiebreak: 1) points 2) goal difference 3) goals for — all official.
function cmpTeam(x,y){if(y.pts!==x.pts)return y.pts-x.pts;if(y.gd!==x.gd)return y.gd-x.gd;
  if(y.gf!==x.gf)return y.gf-x.gf;return (CMP_EFF?CMP_EFF[y.code]-CMP_EFF[x.code]:0);}
// FIFA step 4 (only between teams still level on pts/GD/GF): head-to-head mini-table
// — points, then GD, then GF in the matches among the tied teams; rating proxies fair-play/lots.
function h2hMini(codes,results){const set=new Set(codes);const m={};for(const c of codes)m[c]={pts:0,gd:0,gf:0};
  for(const r of results){const[h,a,hg,ag]=r;if(!set.has(h)||!set.has(a))continue;
    m[h].gf+=hg;m[h].gd+=hg-ag;m[a].gf+=ag;m[a].gd+=ag-hg;
    if(hg>ag)m[h].pts+=3;else if(hg<ag)m[a].pts+=3;else{m[h].pts++;m[a].pts++;}}return m;}
function computeTables(results){const T={};
  for(const k in TEAMS)T[k]={code:k,grp:TEAMS[k].grp,pts:0,gd:0,gf:0,ga:0,w:0,d:0,l:0,pld:0};
  for(const r of results){const h=r[0],a=r[1],hg=r[2],ag=r[3];
    T[h].gf+=hg;T[h].ga+=ag;T[h].gd+=hg-ag;T[h].pld++;T[a].gf+=ag;T[a].ga+=hg;T[a].gd+=ag-hg;T[a].pld++;
    if(hg>ag){T[h].pts+=3;T[h].w++;T[a].l++;}else if(hg<ag){T[a].pts+=3;T[a].w++;T[h].l++;}else{T[h].pts++;T[a].pts++;T[h].d++;T[a].d++;}}
  const bg={};for(const g of GROUPS)bg[g]=[];for(const k in T)bg[T[k].grp].push(T[k]);
  for(const g of GROUPS){const arr=bg[g];arr.sort(cmpTeam);
    for(let i=0;i<arr.length;){let j=i+1;
      while(j<arr.length&&arr[j].pts===arr[i].pts&&arr[j].gd===arr[i].gd&&arr[j].gf===arr[i].gf)j++;
      if(j-i>1){const sub=arr.slice(i,j);const mini=h2hMini(sub.map(t=>t.code),results);
        sub.sort((x,y)=>{const mx=mini[x.code],my=mini[y.code];
          if(my.pts!==mx.pts)return my.pts-mx.pts;if(my.gd!==mx.gd)return my.gd-mx.gd;if(my.gf!==mx.gf)return my.gf-mx.gf;
          return (CMP_EFF?CMP_EFF[y.code]-CMP_EFF[x.code]:0);});
        for(let k=0;k<sub.length;k++)arr[i+k]=sub[k];}
      i=j;}}
  return bg;}
function bestThirds(bg){const t=GROUPS.map(g=>bg[g][2]);t.sort(cmpTeam);return t.slice(0,8);}
function assignThirds(thirds){const slots=THIRD_SLOTS.map(s=>({id:s.id,set:s.set}));const used={},out={};
  function bt(i){if(i===slots.length)return true;const s=slots[i];
    for(const th of thirds){if(used[th.code])continue;if(s.set.includes(th.grp)){used[th.code]=true;out[s.id]=th.code;if(bt(i+1))return true;used[th.code]=false;delete out[s.id];}}return false;}
  slots.sort((p,q)=>thirds.filter(t=>p.set.includes(t.grp)).length-thirds.filter(t=>q.set.includes(t.grp)).length);
  if(bt(0))return out;const fb={};let idx=0;for(const s of THIRD_SLOTS)fb[s.id]=thirds[idx++].code;return fb;}
function knockoutWinner(eff,h,a,rng,upset){const r=xgCode(eff,h,a,false,upset);let hg=samplePoisson(r[0],rng),ag=samplePoisson(r[1],rng);
  if(hg===ag){hg+=samplePoisson(r[0]*0.35,rng);ag+=samplePoisson(r[1]*0.35,rng);
    if(hg===ag){return rng()<shootoutP(h,a)?h:a;}}return hg>ag?h:a;}
function resolveSlot(ref,bg,ta,id){if(ref.t==="1")return bg[ref.g][0].code;if(ref.t==="2")return bg[ref.g][1].code;if(ref.t==="3")return ta[id];return null;}

export function simulateOnce(eff,rng,upset){CMP_EFF=eff;const results=[];
  for(const f of FIXTURES){if(f[6]){results.push([f[0],f[1],f[2],f[3]]);}
    else{const r=xgCode(eff,f[0],f[1],true,upset);results.push([f[0],f[1],samplePoisson(r[0],rng),samplePoisson(r[1],rng)]);}}
  const bg=computeTables(results);const thirds=bestThirds(bg);const ta=assignThirds(thirds);
  const winners={};const reached={R16:new Set(),QF:new Set(),SF:new Set(),F:new Set()};
  for(const m of R32){const hc=resolveSlot(m.home,bg,ta,m.id),ac=resolveSlot(m.away,bg,ta,m.id);
    const rt=realTie("R32",hc,ac);winners[m.id]=rt?rt.adv:knockoutWinner(eff,hc,ac,rng,upset);}   // played -> real advancer; else simulate
  for(const m of LATER){const hc=winners[m.a],ac=winners[m.b];
    const rt=realTie(m.rd,hc,ac);const w=rt?rt.adv:knockoutWinner(eff,hc,ac,rng,upset);winners[m.id]=w;   // real winner locked in for played rounds
    if(m.rd==="R16"){reached.R16.add(hc);reached.R16.add(ac);}if(m.rd==="QF"){reached.QF.add(hc);reached.QF.add(ac);}
    if(m.rd==="SF"){reached.SF.add(hc);reached.SF.add(ac);}if(m.rd==="F"){reached.F.add(hc);reached.F.add(ac);}}
  const go={win:new Set(),ru:new Set(),third8:new Set()};
  for(const g of GROUPS){go.win.add(bg[g][0].code);go.ru.add(bg[g][1].code);}for(const t of thirds)go.third8.add(t.code);
  return {champion:winners[104],reached,groupOut:go};}

export function monteCarlo(N,seed,upset){N=N||20000;const er=effectiveRatings();const eff=er.eff;const tally={};
  for(const k in TEAMS)tally[k]={champ:0,final:0,sf:0,qf:0,r16:0,win:0,ru:0,third:0};
  const rng=mulberry32(seed||12345);
  for(let n=0;n<N;n++){const r=simulateOnce(eff,rng,upset);tally[r.champion].champ++;
    r.reached.F.forEach(c=>tally[c].final++);r.reached.SF.forEach(c=>tally[c].sf++);
    r.reached.QF.forEach(c=>tally[c].qf++);r.reached.R16.forEach(c=>tally[c].r16++);
    r.groupOut.win.forEach(c=>tally[c].win++);r.groupOut.ru.forEach(c=>tally[c].ru++);r.groupOut.third8.forEach(c=>tally[c].third++);}
  const ci=(c)=>1.96*Math.sqrt((c/N)*(1-c/N)/N);
  const out={};for(const k in TEAMS){const t=tally[k];out[k]={champ:t.champ/N,final:t.final/N,sf:t.sf/N,qf:t.qf/N,r16:t.r16/N,
    win:t.win/N,ru:t.ru/N,third:t.third/N,adv:(t.win+t.ru+t.third)/N,
    champCI:ci(t.champ),finalCI:ci(t.final),sfCI:ci(t.sf),advCI:ci(t.win+t.ru+t.third)};}
  return {probs:out,eff,detail:er.detail,marketP:er.marketP,N,upset:!!upset};}

// GROUP STAGE prediction: outcome = argmax(Win, Draw, Loss). A draw is predicted ONLY when the
// draw probability is the highest of the three (never for a favoured team); no winner is forced.
// Predict a DRAW for genuine toss-ups: no team more than 50% likely to win (hard guard, so a
// clear favourite is never called a draw) AND the favourite's win% doesn't clear the draw% by
// more than DRAW_MARGIN. Otherwise predict the more-likely team. No winner is forced in groups.
const DRAW_MARGIN=0.16;  // recalibrated after MU0/Dixon-Coles raised draw probabilities (was 0.24)
export function groupPrediction(eff,h,a,upset){
  const mp=matchProbsCode(eff,h,a,true,upset);
  const mw=Math.max(mp.pHome,mp.pAway);
  let oc; if(mw<0.50 && (mw-mp.pDraw)<DRAW_MARGIN)oc="D"; else oc=mp.pHome>=mp.pAway?"H":"A";
  const sc=modalScoreCode(eff,h,a,true,oc);
  return {score:sc,draw:oc==="D",oc,ph:mp.pHome,pd:mp.pDraw,pa:mp.pAway,la:mp.la,lb:mp.lb};
}
export function predictedTables(upset){const er=effectiveRatings();const eff=er.eff;CMP_EFF=eff;const results=[];const predMD3={};
  for(const f of FIXTURES){if(f[6]){results.push([f[0],f[1],f[2],f[3]]);}
    else{const gp=groupPrediction(eff,f[0],f[1],upset);
      results.push([f[0],f[1],gp.score[0],gp.score[1]]);
      predMD3[f[0]+"|"+f[1]]={hg:gp.score[0],ag:gp.score[1],ph:gp.ph,pd:gp.pd,pa:gp.pa,draw:gp.draw};}}
  return {byGroup:computeTables(results),predMD3,eff,detail:er.detail};}
function resolveChalkMatch(eff,id,rd,hc,ac){const mp=matchProbsCode(eff,hc,ac,false,false);
  // KNOCKOUT: a winner IS forced — 90-min modal scoreline, then ET + penalties if level.
  const pHA=mp.pHome+mp.pDraw*shootoutP(hc,ac);const ha=pHA>=0.5;const winner=ha?hc:ac;
  let sc=mp.ml,pens=false;
  if(sc[0]===sc[1]) pens=true;                                       // 90-min draw -> extra time + shootout
  else if((sc[0]>sc[1])!==ha) sc=modalScoreCode(eff,hc,ac,false,ha?"H":"A"); // keep score consistent with who advances
  return {id,rd,home:hc,away:ac,winner,score:sc,pHomeAdv:pHA,pAdv:ha?pHA:1-pHA,
    pHome:mp.pHome,pDraw:mp.pDraw,pAway:mp.pAway,la:mp.la,lb:mp.lb,pens};}
// Build a bracket node from a REAL completed tie: recorded teams / score / advancer are LOCKED IN.
// Model probabilities are still computed (what it expected pre-match, for the UI) but never override
// the result. played:true lets the UI badge it FT instead of pred; pens reflects the real shootout.
function realChalkNode(eff,id,rd,rt){const mp=matchProbsCode(eff,rt.home,rt.away,false,false);
  const pHA=mp.pHome+mp.pDraw*shootoutP(rt.home,rt.away);
  return {id,rd,home:rt.home,away:rt.away,winner:rt.adv,score:[rt.hg,rt.ag],played:true,pens:rt.pens,
    pHomeAdv:pHA,pAdv:rt.adv===rt.home?pHA:1-pHA,
    pHome:mp.pHome,pDraw:mp.pDraw,pAway:mp.pAway,la:mp.la,lb:mp.lb};}
export function chalkBracket(upset){const pt=predictedTables(upset);const bg=pt.byGroup,eff=pt.eff;CMP_EFF=eff;
  const thirds=bestThirds(bg);const ta=assignThirds(thirds);const nodes={};
  for(const m of R32){const hc=resolveSlot(m.home,bg,ta,m.id),ac=resolveSlot(m.away,bg,ta,m.id);
    const rt=realTie("R32",hc,ac);   // played R32 tie -> lock in the real teams+winner (also fixes a mis-seeded 3rd)
    nodes[m.id]=rt?realChalkNode(eff,m.id,"R32",rt):resolveChalkMatch(eff,m.id,"R32",hc,ac);
    nodes[m.id].homeSeed=m.home;nodes[m.id].awaySeed=m.away;}
  for(const m of LATER){const hc=nodes[m.a].winner,ac=nodes[m.b].winner;   // feeders carry real winners forward
    const rt=realTie(m.rd,hc,ac);    // played later-round tie -> lock in; else forecast the (now-correct) matchup
    nodes[m.id]=rt?realChalkNode(eff,m.id,m.rd,rt):resolveChalkMatch(eff,m.id,m.rd,hc,ac);
    nodes[m.id].feedA=m.a;nodes[m.id].feedB=m.b;}
  return {nodes,byGroup:bg,thirds:thirds.map(t=>t.code),thirdAssign:ta,predMD3:pt.predMD3,eff,detail:pt.detail};}

// Pre-tournament prior rating (NO odds, NO this-tournament form → no leakage when scoring MD1-2).
// FIFA + squad value + WC history, plus injuries (known pre-tournament) + continental + host.
// Pre-tournament prior NOW also uses Elo + HISTORICAL tournament form (pre-WC2026 only — not
// leakage). tformRating(k,false) and buildAD(...,false) both drop the WC2026 rows being scored.
export const PRIOR_W={fifa:0.24, elo:0.44, value:0.16, hist:0.16};
export function priorRatings(W){ return computeRatings(false,W||PRIOR_W).eff; }
// NOTE: a walk-forward backtest (predicting each later game from accumulated MD1-2 form) was built
// and tested — it does NOT help. This tournament's upsets ran AGAINST form (Türkiye: poor form,
// beat USA; Germany: strong form, lost to Ecuador), so adding in-tournament form to the prior only
// raised RPS (0.156 -> 0.157+). Kept out of the model; the static no-leakage prior is the honest one.
// BACKTEST NOTES — the two 25-Jun upsets the model missed are both explained by IN-GAME / very
// late absences that no pre-match model could price (and that the no-leakage prior must NOT use):
//   • ECU 2-1 GER  — Germany were already without ter Stegen & Gnabry and then lost Schlotterbeck
//                    (ankle ligament) and L. Karl; a patched back line vs a strong CONMEBOL side.
//   • TUR 3-2 USA  — Pulisic, the USA's most important player, was withdrawn at half-time injured;
//                    the model had him available pre-match (he started), so it favoured the USA.
// These now sit in INJURIES as in-tournament absences -> they reshape the LIVE title odds, but are
// correctly excluded from the backtest score (using them retroactively would be leakage).
//
// Backtest on completed matches with the NO-LEAKAGE prior: (1) did the pre-match favourite win?
// and (2) Ranked Probability Score — the football-forecasting gold standard (lower = better).
export function calibration(){
  const prior=priorRatings();   // sets CUR_AD to the prior (no-WC2026) attack/defence profiles
  const r={correct:0,decisive:0,draws:0,total:0,rps:0,details:[]};
  // isGroup drives host/altitude context (off for a neutral knockout venue). `adv` = the team that
  // advanced from a tie level after regulation & decided on penalties: its regulation score is a
  // draw, so instead of skipping it we score winner-accuracy against who ACTUALLY went through
  // (a favourite that wins the shootout = hit; one that loses it = a real miss). RPS always scores
  // the regulation W/D/L — the shootout is a coin-flip the Poisson model does not (and should not) call.
  function score(h,a,hg,ag,isGroup,adv){
    r.total++;
    const mp=matchProbsCode(prior,h,a,isGroup,false);
    const oW=hg>ag?1:0,oD=hg===ag?1:0;
    r.rps+=0.5*((mp.pHome-oW)**2+((mp.pHome+mp.pDraw)-(oW+oD))**2);
    const fav=prior[h]>=prior[a]?h:a;
    let actual;
    if(hg!==ag) actual=hg>ag?h:a;      // regulation-decisive
    else if(adv) actual=adv;           // level after regulation -> advancing team (penalties)
    else { r.draws++; return; }        // genuine group draw -> not a winner-accuracy data point
    r.decisive++;
    const hit=fav===actual; if(hit) r.correct++;
    r.details.push({h,a,hg,ag,fav,actual,hit,ko:!isGroup,pens:hg===ag});
  }
  for(const f of FIXTURES){ if(!f[6])continue; score(f[0],f[1],f[2],f[3],true,null); }
  const gS={c:r.correct,d:r.decisive,dr:r.draws,t:r.total,rps:r.rps};   // group-only snapshot
  for(const g of KNOCKOUTS){ score(g[0],g[1],g[2],g[3],false,g[4]); }
  const mk=(c,d,t,rpsSum)=>({correct:c,decisive:d,total:t,rps:t?rpsSum/t:0,acc:d?c/d:0});
  return {correct:r.correct,decisive:r.decisive,draws:r.draws,total:r.total,
    rps:r.total?r.rps/r.total:0,acc:r.decisive?r.correct/r.decisive:0,details:r.details,
    grp:{...mk(gS.c,gS.d,gS.t,gS.rps),draws:gS.dr},
    ko:mk(r.correct-gS.c,r.decisive-gS.d,r.total-gS.t,r.rps-gS.rps)};
}

// =========================== TESTS ===========================
function pct(x){return (100*x).toFixed(1)+"%";}
const {eff,detail,marketP}=effectiveRatings();
console.log("=== availability (INDEPENDENT signals — odds NOT used) ===");
let fifaN=0,eloN=0,valN=0,formN=0,histN=0,lowc=0;
for(const k in TEAMS){const u=detail[k].used;if(u.fifa)fifaN++;if(u.elo)eloN++;if(u.value)valN++;if(u.form)formN++;if(u.hist)histN++;if(detail[k].lowconf)lowc++;}
console.log(`fifa ${fifaN}/48 | elo ${eloN}/48 | value ${valN}/48 | form ${formN}/48 | hist ${histN}/48 | low-confidence TD: ${lowc}/48`);
console.log("\n=== composite ratings (top 12) — built without bookmaker odds ===");
Object.keys(eff).sort((a,b)=>eff[b]-eff[a]).slice(0,12).forEach(k=>{const d=detail[k];
  console.log(`${TEAMS[k].name.padEnd(13)} comp ${d.composite.toFixed(0)} inj ${d.inj} cont +${d.cont} host +${d.host} => ${d.final.toFixed(0)}  [fifa ${d.used.fifa?'Y':'-'} val ${d.used.value?'Y':'-'} form ${d.used.form?'Y':'-'} hist ${d.used.hist?'Y':'-'}]`);});

console.log("\n=== calibration backtest (no-leakage prior) ===");
const cal=calibration();
console.log(`ALL      ${cal.total} games | decisive ${cal.decisive} | favourite correct ${cal.correct}/${cal.decisive} = ${pct(cal.acc)} | draws ${cal.draws} | RPS ${cal.rps.toFixed(4)} (lower=better)`);
console.log(`GROUP    ${cal.grp.total} games | correct ${cal.grp.correct}/${cal.grp.decisive} = ${pct(cal.grp.acc)} | draws ${cal.grp.draws} | RPS ${cal.grp.rps.toFixed(4)}`);
console.log(`KNOCKOUT ${cal.ko.total} games | correct ${cal.ko.correct}/${cal.ko.decisive} = ${pct(cal.ko.acc)} | RPS ${cal.ko.rps.toFixed(4)}  (pen ties scored by who advanced)`);
const koMiss=cal.details.filter(d=>d.ko&&!d.hit);
if(koMiss.length) console.log("knockout misses: "+koMiss.map(d=>`${d.h} ${d.hg}-${d.ag} ${d.a}${d.pens?" (pens)":""} -> ${d.actual} adv, model favoured ${d.fav}`).join("  |  "));

console.log("\n=== Monte Carlo 20,000 ===");
const t0=Date.now();const {probs,N}=monteCarlo(+process.env.MCN||20000,7777,false);const ms=Date.now()-t0;
let s=0;for(const k in probs)s+=probs[k].champ;
console.log(`N=${N} took ${ms}ms; champ% sum=${pct(s)}`);
console.log("\nMODEL (independent) vs MARKET benchmark — where the model disagrees:");
Object.keys(probs).sort((a,b)=>probs[b].champ-probs[a].champ).slice(0,12).forEach(k=>{
  const mk=marketP[k]; const dv=mk!=null?(probs[k].champ-mk):null;
  console.log(`${TEAMS[k].name.padEnd(13)} model ${pct(probs[k].champ).padStart(6)} ±${(100*probs[k].champCI).toFixed(1)} | market ${mk!=null?pct(mk).padStart(6):' [n/a]'} | vs market ${dv!=null?((dv>=0?'+':'')+(100*dv).toFixed(1)):'n/a'}`);
});
console.log("\n=== Upset mode check (top 6 champ%) ===");
const up=monteCarlo(process.env.MCN?500:8000,7777,true).probs;
Object.keys(up).sort((a,b)=>up[b].champ-up[a].champ).slice(0,6).forEach(k=>console.log(`${TEAMS[k].name.padEnd(13)} normal ${pct(probs[k].champ)} -> upset ${pct(up[k].champ)}`));

console.log("\n=== DRAW CHECK: group-stage W/D/L + predicted draws ===");
const PT=predictedTables(false);
let drawCount=0, total=0; const sample=[];
for(const k in PT.predMD3){const p=PT.predMD3[k];total++;if(p.draw)drawCount++;
  const sum=p.ph+p.pd+p.pa;
  if(sample.length<6) sample.push(`${k.replace('|',' v ')}: W ${pct(p.ph)} / D ${pct(p.pd)} / L ${pct(p.pa)} (sum ${(100*sum).toFixed(0)}%) -> ${p.hg}-${p.ag}${p.draw?" DRAW":""}`);
}
sample.forEach(s=>console.log(s));
console.log(`predicted group draws: ${drawCount}/${total} = ${(100*drawCount/total).toFixed(0)}%  (real-world ~25%)`);
// verify every W/D/L sums to ~1 and draw prob is never ~0
let minDraw=1,maxDraw=0,allSum=true;
for(const k in PT.predMD3){const p=PT.predMD3[k];minDraw=Math.min(minDraw,p.pd);maxDraw=Math.max(maxDraw,p.pd);if(Math.abs(p.ph+p.pd+p.pa-1)>0.001)allSum=false;}
console.log(`draw prob range across MD3: ${(100*minDraw).toFixed(1)}% .. ${(100*maxDraw).toFixed(1)}% | all W/D/L sum to 100%: ${allSum?"PASS":"FAIL"}`);

const CB=chalkBracket(false);
console.log("\nFinal:",`${CB.nodes[104].home} ${CB.nodes[104].score[0]}-${CB.nodes[104].score[1]} ${CB.nodes[104].away} => ${CB.nodes[104].winner}${CB.nodes[104].pens?" (pens)":""}`);
// knockout still forces a winner (no null winners)
let koWinners=true;for(const m of LATER){if(!CB.nodes[m.id].winner)koWinners=false;}
console.log("knockout always has a winner:",koWinners?"PASS":"FAIL");
let bok=true;const seen=new Set();for(const m of R32){const n=CB.nodes[m.id];if(TEAMS[n.home].grp===TEAMS[n.away].grp)bok=false;seen.add(n.home);seen.add(n.away);}
console.log("R32 distinct",seen.size,"no same-group",bok?"PASS":"FAIL");
