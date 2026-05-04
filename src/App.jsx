import { useState, useEffect } from "react";

const TRADERS = [
  { rank: 253, name: "DickTurbin",        winRate: 24.8, roi90: 24.0,  pnl: 86000,   tier: "ROI Hunter",  category: "Arb",      hot: true  },
  { rank: 10,  name: "classified",        winRate: 68.8, roi90: 22.6,  pnl: 99100,   tier: "Smart Money", category: "Politics", hot: true  },
  { rank: 52,  name: "Albert 1953",       winRate: 48.6, roi90: 21.7,  pnl: -1200,   tier: "ROI Hunter",  category: "Crypto",   hot: false },
  { rank: 44,  name: "rainbowlilies",     winRate: 42.9, roi90: 20.5,  pnl: 7800,    tier: "ROI Hunter",  category: "Sports",   hot: false },
  { rank: 46,  name: "Big.Chungus",       winRate: 71.9, roi90: 18.1,  pnl: 104200,  tier: "Smart Money", category: "Politics", hot: true  },
  { rank: 24,  name: "VVGogh",            winRate: 84.8, roi90: 16.1,  pnl: 18700,   tier: "Sharp",       category: "Politics", hot: false },
  { rank: 16,  name: "leegunner",         winRate: 51.2, roi90: 14.7,  pnl: 22100,   tier: "ROI Hunter",  category: "Finance",  hot: false },
  { rank: 43,  name: "nicoco89",          winRate: 76.2, roi90: 12.5,  pnl: 22800,   tier: "Sharp",       category: "Politics", hot: false },
  { rank: 40,  name: "perfect_nostalgia", winRate: 61.3, roi90: 10.0,  pnl: 33300,   tier: "Consistent",  category: "Crypto",   hot: false },
  { rank: 53,  name: "tunatyler",         winRate: 51.9, roi90: 9.0,   pnl: -4900,   tier: "Consistent",  category: "Sports",   hot: false },
  { rank: 11,  name: "Anon_0x4e25",       winRate: 75.1, roi90: 8.1,   pnl: 31000,   tier: "Smart Money", category: "Politics", hot: false },
  { rank: 3,   name: "Gkdddehcdjbdubd",   winRate: 72.7, roi90: 7.1,   pnl: 10400,   tier: "Sharp",       category: "Finance",  hot: false },
  { rank: 139, name: "11122",             winRate: 59.5, roi90: 7.0,   pnl: 244500,  tier: "Whale",       category: "Politics", hot: true  },
  { rank: 37,  name: "Anemoi",            winRate: 67.4, roi90: 5.9,   pnl: 4900,    tier: "Consistent",  category: "Finance",  hot: false },
  { rank: 18,  name: "KnureKnume",        winRate: 50.0, roi90: 5.9,   pnl: 38200,   tier: "Consistent",  category: "Crypto",   hot: false },
  { rank: 8,   name: "DumplingBMF",       winRate: 78.6, roi90: 5.2,   pnl: 24600,   tier: "Sharp",       category: "Sports",   hot: false },
  { rank: 160, name: "MRF",               winRate: 75.6, roi90: 5.0,   pnl: 41300,   tier: "Consistent",  category: "Finance",  hot: false },
  { rank: 59,  name: "Eatpraylove",       winRate: 71.0, roi90: 4.8,   pnl: 44600,   tier: "Consistent",  category: "Politics", hot: false },
  { rank: 22,  name: "Dropper",           winRate: 73.2, roi90: 4.6,   pnl: 316900,  tier: "Whale",       category: "Politics", hot: true  },
  { rank: 5,   name: "Car",               winRate: 60.4, roi90: 4.3,   pnl: 18000,   tier: "Consistent",  category: "Crypto",   hot: false },
  { rank: 31,  name: "ByeForNow",         winRate: 75.3, roi90: 3.8,   pnl: 4100,    tier: "Sharp",       category: "Finance",  hot: false },
  { rank: 15,  name: "scottilicious",     winRate: 84.2, roi90: 3.7,   pnl: 174300,  tier: "Whale",       category: "Politics", hot: true  },
  { rank: 76,  name: "Oompa-Loompa",      winRate: 72.0, roi90: 3.6,   pnl: 9300,    tier: "Consistent",  category: "Sports",   hot: false },
  { rank: 30,  name: "NostraDegenus",     winRate: 91.7, roi90: 3.0,   pnl: 1400,    tier: "Sharp",       category: "Finance",  hot: false },
  { rank: 69,  name: "mombil",            winRate: 69.7, roi90: 2.5,   pnl: 41600,   tier: "Consistent",  category: "Politics", hot: false },
  { rank: 113, name: "Maximus22",         winRate: 37.8, roi90: 2.5,   pnl: 17900,   tier: "ROI Hunter",  category: "Crypto",   hot: false },
  { rank: 192, name: "Prexpect",          winRate: 39.9, roi90: 2.2,   pnl: 46700,   tier: "ROI Hunter",  category: "Finance",  hot: false },
  { rank: 183, name: "MachiLittleSister", winRate: 43.6, roi90: 2.1,   pnl: 47600,   tier: "ROI Hunter",  category: "Crypto",   hot: false },
  { rank: 182, name: "aviato",            winRate: 88.8, roi90: 1.8,   pnl: 29800,   tier: "Sharp",       category: "Politics", hot: false },
  { rank: 26,  name: "tsybka",            winRate: 87.7, roi90: 1.9,   pnl: 78200,   tier: "Sharp",       category: "Finance",  hot: false },
  { rank: 148, name: "debased",           winRate: 72.8, roi90: 1.7,   pnl: 843100,  tier: "Whale",       category: "Politics", hot: true  },
  { rank: 35,  name: "M888",              winRate: 75.0, roi90: 1.4,   pnl: 13500,   tier: "Consistent",  category: "Crypto",   hot: false },
  { rank: 21,  name: "bosshog",           winRate: 65.5, roi90: 0.9,   pnl: 27700,   tier: "Consistent",  category: "Sports",   hot: false },
  { rank: 4,   name: "Sharky6999",        winRate: 97.8, roi90: 0.9,   pnl: 31300,   tier: "Sharp",       category: "Finance",  hot: false },
  { rank: 194, name: "botbot",            winRate: 46.1, roi90: -2.9,  pnl: 58600,   tier: "Bot",         category: "Arb",      hot: false },
];

const ALL_TIME = [
  { name: "Theo4",        profit: 22053934, volume: 43013259,  note: "French whale, $85M w/ cluster" },
  { name: "Fredi9999",    profit: 16619507, volume: 76611317,  note: "Théo's primary account" },
  { name: "kch123",       profit: 12065656, volume: 288127829, note: "High volume market maker" },
  { name: "Len9311238",   profit: 8709973,  volume: 16402745,  note: "Low-volume precision" },
  { name: "RN1",          profit: 8141610,  volume: 493088039, note: "Largest volume trader" },
  { name: "zxgngl",       profit: 7807266,  volume: 40551791,  note: "Election specialist" },
  { name: "RepTrump",     profit: 7532410,  volume: 13983231,  note: "Political conviction" },
  { name: "swisstony",    profit: 7329592,  volume: 717728413, note: "Market maker" },
  { name: "PrincessCaro", profit: 6083643,  volume: 23520810,  note: "Théo cluster wallet" },
  { name: "walletmobile", profit: 5942685,  volume: 32196692,  note: "Mobile-first trader" },
];

// b = retorno líquido por real apostado (ex: contrato $0.40 → b = 0.60/0.40 = 1.5)
const CAT_ODDS = { Politics: 1.5, Crypto: 2.0, Finance: 0.15, Sports: 1.0, Arb: 0.05 };

const KELLY_MODES = [
  { label: "Kelly Pleno", fraction: 1.0,  color: "#ef4444", desc: "Máximo crescimento teórico. Altíssimo risco de ruína." },
  { label: "½ Kelly",     fraction: 0.5,  color: "#f59e0b", desc: "Padrão profissional. Reduz drawdown ~75% vs pleno." },
  { label: "¼ Kelly",     fraction: 0.25, color: "#10b981", desc: "Conservador. Ideal para dados incertos ou iniciantes." },
  { label: "⅒ Kelly",     fraction: 0.1,  color: "#3b82f6", desc: "Ultra-conservador. Quando win rate é estimado." },
];

const TIER_COLOR = { "Whale":"#f59e0b","Sharp":"#10b981","Smart Money":"#3b82f6","Consistent":"#8b5cf6","ROI Hunter":"#ef4444","Bot":"#6b7280" };
const CAT_COLOR  = { Politics:"#f59e0b", Crypto:"#3b82f6", Finance:"#10b981", Sports:"#ef4444", Arb:"#8b5cf6" };

const fmt    = n => n >= 1e6 ? `$${(n/1e6).toFixed(1)}M` : n >= 1e3 ? `$${(n/1e3).toFixed(0)}K` : `$${n}`;
const fmtPnl = n => (n >= 0 ? "+" : "") + fmt(Math.abs(n));

function calcKelly(winRate, b) {
  const p = winRate / 100;
  const q = 1 - p;
  return Math.max(0, (b * p - q) / b);
}

function kellyColor(f) {
  if (f <= 0)    return "#ef4444";
  if (f < 0.05)  return "#f59e0b";
  if (f < 0.20)  return "#10b981";
  return "#3b82f6";
}

function simulateGrowth(p, b, fAdj, rounds = 30) {
  let bk = 100;
  const pts = [100];
  for (let i = 0; i < rounds; i++) {
    if (Math.random() < p) bk *= (1 + fAdj * b);
    else                   bk *= (1 - fAdj);
    bk = Math.max(bk, 0.01);
    pts.push(+bk.toFixed(2));
  }
  return pts;
}

export default function App() {
  const [tab, setTab]           = useState("90d");
  const [sort, setSort]         = useState("roi90");
  const [filter, setFilter]     = useState("All");
  const [search, setSearch]     = useState("");
  const [selected, setSelected] = useState(null);
  const [animated, setAnimated] = useState(false);
  const [kellyMode, setKellyMode] = useState(1);
  const [globalOdds, setGlobalOdds] = useState(null);
  const [bankroll, setBankroll] = useState(1000);
  const [simData, setSimData]   = useState(null);

  useEffect(() => { setTimeout(() => setAnimated(true), 100); }, []);

  const kFraction = KELLY_MODES[kellyMode].fraction;

  function getOdds(t) { return globalOdds !== null ? globalOdds : (CAT_ODDS[t.category] ?? 1.0); }

  const enriched = TRADERS.map(t => {
    const b     = getOdds(t);
    const fFull = calcKelly(t.winRate, b);
    const fAdj  = fFull * kFraction;
    return { ...t, b, fFull, fAdj, kelly: fAdj };
  });

  const filtered = enriched
    .filter(t => filter === "All" || t.category === filter)
    .filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === "rank" ? a.rank - b.rank : b[sort] - a[sort]);

  const totalPnl = TRADERS.reduce((s, t) => s + t.pnl, 0);
  const hotCount = TRADERS.filter(t => t.hot).length;

  function openTrader(t) {
    setSelected(t);
    const pts = simulateGrowth(t.winRate / 100, t.b, t.fAdj, 30);
    setSimData(pts);
  }

  function rerunSim() {
    if (!selected) return;
    const pts = simulateGrowth(selected.winRate / 100, selected.b, selected.fAdj, 30);
    setSimData(pts);
  }

  const categories  = ["All","Politics","Crypto","Finance","Sports","Arb"];
  const sortOptions = [
    { key:"roi90",   label:"ROI 90d" },
    { key:"kelly",   label:"Kelly %" },
    { key:"pnl",     label:"P&L" },
    { key:"winRate", label:"Win Rate" },
    { key:"rank",    label:"Ranking" },
  ];

  return (
    <div style={{ background:"#050a0e", minHeight:"100vh", fontFamily:"'Courier New',monospace", color:"#e2e8f0", padding:0, overflow:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Chakra+Petch:wght@300;400;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:#0d1117}::-webkit-scrollbar-thumb{background:#1e40af;border-radius:2px}
        .scan{position:fixed;top:0;left:0;right:0;bottom:0;pointer-events:none;z-index:1000;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,255,100,0.008) 2px,rgba(0,255,100,0.008) 4px)}
        .gg{text-shadow:0 0 8px #10b981,0 0 20px #10b98155}.ga{text-shadow:0 0 8px #f59e0b,0 0 20px #f59e0b55}.gb{text-shadow:0 0 8px #3b82f6,0 0 20px #3b82f655}
        .rh:hover{background:rgba(59,130,246,0.08)!important;transform:translateX(2px);transition:all 0.15s;cursor:pointer}
        .tb{cursor:pointer;transition:all 0.2s;border:1px solid #1e293b;background:transparent}.tb.a{background:#1e40af22;border-color:#3b82f6}.tb:hover{border-color:#3b82f688}
        .sb{cursor:pointer;transition:all 0.2s;background:none;border:none;letter-spacing:1px;font-family:'Share Tech Mono'}.sb.a{color:#10b981;border-bottom:1px solid #10b981}
        .cc{cursor:pointer;transition:all 0.15s;border:1px solid #1e293b}.cc:hover{border-color:#3b82f6}.cc.a{border-color:#f59e0b;background:#f59e0b18}
        .si{opacity:0;transform:translateY(10px);animation:si 0.4s ease forwards}@keyframes si{to{opacity:1;transform:translateY(0)}}
        .pulse{animation:pulse 2s infinite}@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        .blink{animation:blink 1s infinite}@keyframes blink{0%,100%{opacity:1}49%{opacity:1}50%{opacity:0}}
        .bf{transition:width 1.2s cubic-bezier(.4,0,.2,1)}
        .mo{position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)}
        .mb{background:#0d1117;border:1px solid #1e40af;border-radius:8px;padding:24px;max-width:540px;width:94%;position:relative;max-height:90vh;overflow-y:auto}
        input,select{background:#0d1117;border:1px solid #1e293b;color:#e2e8f0;outline:none;font-family:'Share Tech Mono',monospace}
        input:focus{border-color:#3b82f6}
        .kc{cursor:pointer;border-radius:4px;padding:4px 10px;border:1px solid;font-size:10px;letter-spacing:1px;transition:all 0.2s;font-family:'Share Tech Mono'}
        input[type=range]{accent-color:#3b82f6;cursor:pointer}
        .kp{background:#080d12;border:1px solid #1e293b;border-radius:6px;padding:14px;margin-bottom:14px}
      `}</style>
      <div className="scan" />

      {/* HEADER */}
      <div style={{ padding:"16px 24px 0", borderBottom:"1px solid #0f172a" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3 }}>
              <div className="pulse" style={{ width:7, height:7, borderRadius:"50%", background:"#10b981" }} />
              <span style={{ fontSize:10, color:"#64748b", letterSpacing:3, fontFamily:"'Share Tech Mono'" }}>POLYMARKET INTELLIGENCE</span>
            </div>
            <h1 style={{ fontFamily:"'Chakra Petch',sans-serif", fontSize:24, fontWeight:700, letterSpacing:-1 }}>
              <span className="gb">WHALE</span>{" "}<span style={{color:"#64748b"}}>TRACKER</span>{" "}<span className="ga">PRO</span>
              <span style={{ fontSize:11, color:"#10b981", marginLeft:8, fontFamily:"'Share Tech Mono'", fontWeight:400 }}>+ KELLY</span>
            </h1>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:10, color:"#10b981", letterSpacing:2, marginBottom:2 }}>P&L AGREGADO (90d)</div>
            <div style={{ fontFamily:"'Chakra Petch'", fontSize:18, fontWeight:700, color:"#10b981" }} className="gg">+{fmt(totalPnl)}</div>
            <div style={{ fontSize:10, color:"#475569" }}>{hotCount} em destaque <span style={{color:"#f59e0b"}}>▲</span></div>
          </div>
        </div>

        {/* KELLY BAR */}
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderTop:"1px solid #0a1120", flexWrap:"wrap" }}>
          <span style={{ fontSize:10, color:"#475569", letterSpacing:2, flexShrink:0 }}>KELLY:</span>
          {KELLY_MODES.map((m, i) => (
            <button key={i} className="kc" onClick={() => setKellyMode(i)}
              style={{ color:kellyMode===i?m.color:"#334155", borderColor:kellyMode===i?m.color:"#1e293b", background:kellyMode===i?m.color+"18":"transparent" }}>
              {m.label}
            </button>
          ))}
          <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:6 }}>
            <span style={{ fontSize:10, color:"#475569", flexShrink:0 }}>ODDS (b):</span>
            <input type="range" min="0.05" max="5" step="0.05" value={globalOdds ?? 1.5}
              onChange={e => setGlobalOdds(parseFloat(e.target.value))} style={{ width:70 }} />
            <span style={{ fontSize:11, color:"#f59e0b", fontFamily:"'Share Tech Mono'", width:38 }}>
              {globalOdds !== null ? globalOdds.toFixed(2) : "auto"}
            </span>
            {globalOdds !== null && (
              <button onClick={() => setGlobalOdds(null)}
                style={{ fontSize:9, color:"#475569", background:"none", border:"1px solid #1e293b", borderRadius:3, padding:"1px 5px", cursor:"pointer", fontFamily:"'Share Tech Mono'" }}>
                reset
              </button>
            )}
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
            <span style={{ fontSize:10, color:"#475569" }}>BANKROLL $</span>
            <input type="number" value={bankroll} onChange={e => setBankroll(Number(e.target.value))}
              style={{ width:72, padding:"2px 5px", fontSize:11, borderRadius:3 }} />
          </div>
          <div style={{ marginLeft:"auto", fontSize:10, color:"#334155" }}>
            Modo: <span style={{ color:KELLY_MODES[kellyMode].color }}>{KELLY_MODES[kellyMode].label}</span>
          </div>
        </div>

        {/* TABS */}
        <div style={{ display:"flex", gap:3, marginTop:6 }}>
          {["90d","kelly","all-time","stats"].map(t => (
            <button key={t} className={`tb ${tab===t?"a":""}`} onClick={() => setTab(t)}
              style={{ padding:"5px 12px", fontSize:10, letterSpacing:2, color:tab===t?"#93c5fd":"#475569", borderRadius:"4px 4px 0 0", fontFamily:"'Share Tech Mono'" }}>
              {t==="90d"?"⟨ TOP 90D ⟩":t==="kelly"?"⟨ KELLY LAB ⟩":t==="all-time"?"⟨ ALL-TIME ⟩":"⟨ STATS ⟩"}
            </button>
          ))}
        </div>
      </div>

      {/* BODY */}
      <div style={{ padding:"16px 24px", maxHeight:"calc(100vh - 165px)", overflowY:"auto" }}>

        {/* ── 90D ── */}
        {tab==="90d" && (
          <div className="si">
            <div style={{ display:"flex", gap:10, marginBottom:14, flexWrap:"wrap", alignItems:"center" }}>
              <input placeholder="🔍 buscar..." value={search} onChange={e=>setSearch(e.target.value)}
                style={{ padding:"4px 9px", borderRadius:4, fontSize:12, width:160 }} />
              <div style={{ display:"flex", gap:3 }}>
                {categories.map(c => (
                  <button key={c} className={`cc ${filter===c?"a":""}`} onClick={()=>setFilter(c)}
                    style={{ padding:"3px 7px", borderRadius:20, fontSize:10, color:filter===c?"#f59e0b":"#64748b", background:"transparent", cursor:"pointer" }}>
                    {c.toUpperCase()}
                  </button>
                ))}
              </div>
              <div style={{ marginLeft:"auto", display:"flex", gap:12 }}>
                <span style={{ fontSize:10, color:"#475569" }}>SORT:</span>
                {sortOptions.map(s => (
                  <button key={s.key} className={`sb ${sort===s.key?"a":""}`} onClick={()=>setSort(s.key)}
                    style={{ fontSize:10, color:sort===s.key?"#10b981":"#475569", padding:"0 0 2px", cursor:"pointer" }}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"34px 1fr 72px 78px 76px 84px 108px", gap:5, padding:"4px 8px", fontSize:10, color:"#334155", letterSpacing:2, borderBottom:"1px solid #0f172a", marginBottom:3 }}>
              <span>RNK</span><span>CARTEIRA</span><span>TIER</span><span>WIN RATE</span><span>ROI 90d</span><span>P&L</span>
              <span style={{color:"#10b981"}}>KELLY ({KELLY_MODES[kellyMode].label})</span>
            </div>

            {filtered.map((t, i) => {
              const kc = kellyColor(t.fFull);
              const dollars = (t.fAdj * bankroll).toFixed(0);
              return (
                <div key={t.name} className="rh" onClick={() => openTrader(t)}
                  style={{ display:"grid", gridTemplateColumns:"34px 1fr 72px 78px 76px 84px 108px", gap:5, padding:"7px 8px", borderBottom:"1px solid #0a1120" }}>
                  <span style={{ fontSize:10, color:"#334155", fontFamily:"'Share Tech Mono'" }}>#{t.rank}</span>
                  <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                    {t.hot && <span style={{color:"#f59e0b",fontSize:10}}>🔥</span>}
                    <span style={{ fontSize:12, fontFamily:"'Chakra Petch'", fontWeight:600, color:t.hot?"#fbbf24":"#94a3b8" }}>{t.name}</span>
                  </div>
                  <span style={{ fontSize:10, color:TIER_COLOR[t.tier]||"#64748b", letterSpacing:1 }}>{t.tier}</span>
                  <div>
                    <div style={{ fontSize:11, color:t.winRate>=70?"#10b981":t.winRate>=50?"#f59e0b":"#ef4444", fontFamily:"'Share Tech Mono'" }}>{t.winRate}%</div>
                    <div style={{ height:2, background:"#0f172a", borderRadius:1, marginTop:3, width:52 }}>
                      <div className="bf" style={{ height:"100%", background:t.winRate>=70?"#10b981":t.winRate>=50?"#f59e0b":"#ef4444", borderRadius:1, width:animated?`${t.winRate}%`:"0%" }} />
                    </div>
                  </div>
                  <span style={{ fontSize:12, color:t.roi90>0?"#10b981":"#ef4444", fontFamily:"'Chakra Petch'", fontWeight:600 }}>
                    {t.roi90>0?"+":""}{t.roi90}%
                  </span>
                  <span style={{ fontSize:11, color:t.pnl>=0?"#60a5fa":"#ef4444", fontFamily:"'Share Tech Mono'" }}>{fmtPnl(t.pnl)}</span>
                  <div>
                    {t.fFull <= 0 ? (
                      <span style={{ fontSize:10, color:"#ef4444" }}>❌ neg.</span>
                    ) : (
                      <>
                        <span style={{ fontSize:12, color:kc, fontFamily:"'Chakra Petch'", fontWeight:700 }}>{(t.fAdj*100).toFixed(1)}%</span>
                        <span style={{ fontSize:10, color:"#334155", marginLeft:4 }}>${dollars}</span>
                        <div style={{ height:2, background:"#0f172a", borderRadius:1, marginTop:3, width:68 }}>
                          <div className="bf" style={{ height:"100%", background:kc, borderRadius:1, width:animated?`${Math.min(t.fAdj*400,100)}%`:"0%" }} />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── KELLY LAB ── */}
        {tab==="kelly" && (
          <div className="si">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:16 }}>
              <div className="kp">
                <div style={{ fontSize:10, color:"#f59e0b", letterSpacing:2, marginBottom:10 }}>FÓRMULA DE KELLY</div>
                <div style={{ fontFamily:"'Share Tech Mono'", fontSize:13, color:"#e2e8f0", lineHeight:2.2 }}>
                  <div><span style={{color:"#3b82f6"}}>f*</span> = (b·p − q) / b</div>
                  <div style={{ borderTop:"1px solid #1e293b", paddingTop:8, fontSize:11 }}>
                    <div><span style={{color:"#f59e0b"}}>p</span> = win rate da carteira</div>
                    <div><span style={{color:"#ef4444"}}>q</span> = 1 − p (prob. perder)</div>
                    <div><span style={{color:"#10b981"}}>b</span> = retorno líquido por $1 apostado</div>
                  </div>
                </div>
              </div>
              <div className="kp">
                <div style={{ fontSize:10, color:"#f59e0b", letterSpacing:2, marginBottom:10 }}>ODDS (b) POR CATEGORIA</div>
                {Object.entries(CAT_ODDS).map(([cat, odds]) => {
                  const price = (1/(odds+1)*100).toFixed(0);
                  return (
                    <div key={cat} style={{ display:"flex", justifyContent:"space-between", padding:"4px 0", borderBottom:"1px solid #0a1120", fontSize:11 }}>
                      <span style={{ color:CAT_COLOR[cat] }}>{cat}</span>
                      <span style={{ fontFamily:"'Share Tech Mono'", color:"#94a3b8" }}>b={odds} <span style={{color:"#475569"}}>(~${price}¢ contrato)</span></span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="kp" style={{ marginBottom:14 }}>
              <div style={{ fontSize:10, color:"#f59e0b", letterSpacing:2, marginBottom:10 }}>COMPARAÇÃO DE MODOS — classified (WR 68.8%, Politics)</div>
              {KELLY_MODES.map((m, i) => {
                const fFull = calcKelly(68.8, CAT_ODDS["Politics"]);
                const fAdj  = fFull * m.fraction;
                return (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom:"1px solid #0a1120" }}>
                    <div style={{ width:88, fontSize:11, color:m.color }}>{m.label}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ height:5, background:"#0f172a", borderRadius:3 }}>
                        <div style={{ height:"100%", background:m.color, borderRadius:3, width:`${Math.min(fAdj*100,100)}%`, transition:"width 1s" }} />
                      </div>
                    </div>
                    <div style={{ width:50, textAlign:"right", fontFamily:"'Chakra Petch'", fontSize:13, fontWeight:700, color:m.color }}>{(fAdj*100).toFixed(1)}%</div>
                    <div style={{ width:62, textAlign:"right", fontSize:11, fontFamily:"'Share Tech Mono'", color:"#64748b" }}>${(fAdj*bankroll).toFixed(0)}</div>
                    <div style={{ fontSize:10, color:"#334155", flex:2 }}>{m.desc}</div>
                  </div>
                );
              })}
            </div>

            <div className="kp">
              <div style={{ fontSize:10, color:"#10b981", letterSpacing:2, marginBottom:10 }}>
                RANKING KELLY — {KELLY_MODES[kellyMode].label} · BANKROLL ${bankroll.toLocaleString()}
              </div>
              {[...enriched].filter(t => t.fFull > 0).sort((a,b) => b.fAdj - a.fAdj).slice(0,12).map((t, i) => (
                <div key={t.name} style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 0", borderBottom:"1px solid #0a1120", cursor:"pointer" }}
                  onClick={() => openTrader(t)}>
                  <span style={{ width:22, fontSize:10, color:"#334155" }}>#{i+1}</span>
                  <span style={{ width:150, fontFamily:"'Chakra Petch'", fontSize:12, color:"#94a3b8" }}>{t.name}</span>
                  <span style={{ width:58, fontSize:10, color:"#64748b" }}>WR {t.winRate}%</span>
                  <span style={{ width:48, fontSize:10, color:"#64748b" }}>b={t.b.toFixed(2)}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ height:4, background:"#0f172a", borderRadius:2 }}>
                      <div style={{ height:"100%", background:KELLY_MODES[kellyMode].color, borderRadius:2, width:`${Math.min(t.fAdj*400,100)}%`, transition:"width 1s" }} />
                    </div>
                  </div>
                  <span style={{ width:56, textAlign:"right", fontFamily:"'Chakra Petch'", fontSize:13, fontWeight:700, color:KELLY_MODES[kellyMode].color }}>
                    {(t.fAdj*100).toFixed(1)}%
                  </span>
                  <span style={{ width:60, textAlign:"right", fontSize:10, fontFamily:"'Share Tech Mono'", color:"#475569" }}>
                    ${(t.fAdj*bankroll).toFixed(0)}
                  </span>
                </div>
              ))}
              <div style={{ marginTop:10, fontSize:10, color:"#1e293b", lineHeight:1.6 }}>
                ⚠ Kelly assume que o win rate histórico é representativo do futuro. Para traders com menos de 50 apostas rastreadas, use ¼ Kelly ou menos.
              </div>
            </div>
          </div>
        )}

        {/* ── ALL-TIME ── */}
        {tab==="all-time" && (
          <div className="si">
            {ALL_TIME.map((t, i) => {
              const pct = t.profit / ALL_TIME[0].profit;
              return (
                <div key={t.name} style={{ padding:"11px 12px", borderBottom:"1px solid #0a1120", display:"grid", gridTemplateColumns:"30px 140px 1fr 110px", alignItems:"center", gap:10 }}>
                  <span style={{ fontFamily:"'Chakra Petch'", fontSize:16, fontWeight:700, color:i===0?"#f59e0b":i===1?"#94a3b8":i===2?"#b45309":"#334155" }}>
                    {i===0?"🥇":i===1?"🥈":i===2?"🥉":`#${i+1}`}
                  </span>
                  <div>
                    <div style={{ fontFamily:"'Chakra Petch'", fontSize:13, fontWeight:600, color:i<3?"#e2e8f0":"#94a3b8" }}>{t.name}</div>
                    <div style={{ fontSize:10, color:"#475569", marginTop:1 }}>{t.note}</div>
                  </div>
                  <div>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                      <span style={{ fontSize:10, color:"#334155" }}>lucro realizado</span>
                      <span style={{ fontSize:11, fontFamily:"'Share Tech Mono'", color:"#10b981" }}>+{fmt(t.profit)}</span>
                    </div>
                    <div style={{ height:3, background:"#0f172a", borderRadius:2 }}>
                      <div className="bf" style={{ height:"100%", background:"linear-gradient(90deg,#1e40af,#3b82f6)", borderRadius:2, width:animated?`${pct*100}%`:"0%" }} />
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:9, color:"#334155" }}>volume</div>
                    <div style={{ fontSize:10, fontFamily:"'Share Tech Mono'", color:"#475569" }}>{fmt(t.volume)}</div>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop:14, padding:14, background:"#0d1117", border:"1px solid #1e293b", borderRadius:6 }}>
              <div style={{ fontSize:10, color:"#f59e0b", letterSpacing:2, marginBottom:6 }}>⚠ CLUSTER — THÉO</div>
              <p style={{ fontSize:11, color:"#64748b", lineHeight:1.6 }}>
                <span style={{color:"#fbbf24"}}>Theo4</span>, <span style={{color:"#fbbf24"}}>Fredi9999</span>, <span style={{color:"#fbbf24"}}>PrincessCaro</span> + 8 carteiras = mesmo trader. Pesquisa YouGov "efeito vizinho" → apostou $80M em Trump → <span style={{color:"#10b981",fontWeight:"bold"}}>$85M de lucro</span> em uma noite.
              </p>
            </div>
          </div>
        )}

        {/* ── STATS ── */}
        {tab==="stats" && (
          <div className="si">
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:18 }}>
              {[
                ["Volume (2025)","$21.5B","95M+ transações on-chain"],
                ["Traders Ativos/Mês","462K","Pico pós-eleição 2024"],
                ["Carteiras Lucrativas","30%","70% no vermelho"],
                ["Valuation","$9B","Aporte da ICE/NYSE"],
                ["Top 0.04% capturam","70%","Do lucro total ($3.7B)"],
                ["Maior ganho único","$85M","Théo — Eleição 2024"],
              ].map(([l,v,s],i) => (
                <div key={i} style={{ border:"1px solid #0f172a", borderRadius:6, padding:"12px 14px", background:"#080d12" }}>
                  <div style={{ fontSize:10, color:"#475569", letterSpacing:2, marginBottom:5 }}>{l.toUpperCase()}</div>
                  <div style={{ fontFamily:"'Chakra Petch'", fontSize:20, fontWeight:700, color:"#60a5fa" }}>{v}</div>
                  <div style={{ fontSize:10, color:"#334155", marginTop:3 }}>{s}</div>
                </div>
              ))}
            </div>
            <div style={{ border:"1px solid #0f172a", borderRadius:6, padding:16, background:"#080d12" }}>
              <div style={{ fontSize:10, color:"#475569", letterSpacing:2, marginBottom:10 }}>6 ESTRATÉGIAS LUCRATIVOS (86M TRANSAÇÕES ANALISADAS)</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {[
                  ["Arbitragem Informacional","Dados proprietários antes do mercado ajustar","#f59e0b"],
                  ["High-Prob Bond Strategy","Contratos >$0.95 — ROI anualizado 1800%","#10b981"],
                  ["Cross-Platform Arbitrage","+$40M em 2024–25 Polymarket vs Kalshi","#3b82f6"],
                  ["Domain Specialization","96% win rate em nicho único (clima, Fed)","#8b5cf6"],
                  ["Whale Following","Whales entram 4–12h antes de big moves","#ef4444"],
                  ["Oracle Gaming","Exploração do UMA. Alto risco, detectável","#475569"],
                ].map(([n,d,c],i) => (
                  <div key={i} style={{ borderLeft:`3px solid ${c}`, paddingLeft:8 }}>
                    <div style={{ fontSize:11, color:c, marginBottom:2, fontFamily:"'Chakra Petch'", fontWeight:600 }}>{n}</div>
                    <div style={{ fontSize:10, color:"#475569", lineHeight:1.4 }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="mo" onClick={() => { setSelected(null); setSimData(null); }}>
          <div className="mb" onClick={e => e.stopPropagation()}>
            <button onClick={() => { setSelected(null); setSimData(null); }}
              style={{ position:"absolute", top:10, right:12, background:"none", border:"none", color:"#475569", fontSize:18, cursor:"pointer" }}>✕</button>

            <div style={{ fontSize:10, color:"#475569", letterSpacing:3, marginBottom:4 }}>PERFIL</div>
            <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:14 }}>
              {selected.hot && <span>🔥</span>}
              <h2 style={{ fontFamily:"'Chakra Petch'", fontSize:18, fontWeight:700, color:"#e2e8f0" }}>{selected.name}</h2>
              <span style={{ fontSize:10, color:TIER_COLOR[selected.tier], border:`1px solid ${TIER_COLOR[selected.tier]}44`, padding:"1px 7px", borderRadius:20 }}>{selected.tier}</span>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:1, marginBottom:14 }}>
              {[
                ["Win Rate",`${selected.winRate}%`,selected.winRate>=70?"#10b981":selected.winRate>=50?"#f59e0b":"#ef4444"],
                ["ROI (90d)",`${selected.roi90>0?"+":""}${selected.roi90}%`,selected.roi90>0?"#10b981":"#ef4444"],
                ["P&L",fmtPnl(selected.pnl),selected.pnl>=0?"#60a5fa":"#ef4444"],
                ["Categoria",selected.category,CAT_COLOR[selected.category]],
                ["Odds (b) usadas",selected.b.toFixed(2),"#94a3b8"],
                ["Ranking",`#${selected.rank}`,"#64748b"],
              ].map(([l,v,c]) => (
                <div key={l} style={{ padding:"7px 9px", background:"#080d12", border:"1px solid #0f172a" }}>
                  <div style={{ fontSize:9, color:"#334155" }}>{l}</div>
                  <div style={{ fontSize:13, fontFamily:"'Share Tech Mono'", color:c, marginTop:1 }}>{v}</div>
                </div>
              ))}
            </div>

            {/* KELLY BOX */}
            <div style={{ background:"#050a0e", border:`1px solid ${KELLY_MODES[kellyMode].color}55`, borderRadius:6, padding:12, marginBottom:12 }}>
              <div style={{ fontSize:10, color:KELLY_MODES[kellyMode].color, letterSpacing:2, marginBottom:8 }}>
                KELLY — {KELLY_MODES[kellyMode].label.toUpperCase()}
              </div>
              {selected.fFull <= 0 ? (
                <div style={{ color:"#ef4444", fontSize:12 }}>❌ Kelly negativo — sem edge. Win rate insuficiente para essas odds.</div>
              ) : (
                <>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:8 }}>
                    {[
                      ["Kelly Pleno f*", `${(selected.fFull*100).toFixed(1)}%`, "#ef4444"],
                      [KELLY_MODES[kellyMode].label, `${(selected.fAdj*100).toFixed(1)}%`, KELLY_MODES[kellyMode].color],
                      [`$ (bankroll $${bankroll})`, `$${(selected.fAdj*bankroll).toFixed(0)}`, "#10b981"],
                    ].map(([l,v,c]) => (
                      <div key={l}>
                        <div style={{ fontSize:9, color:"#334155" }}>{l}</div>
                        <div style={{ fontSize:16, fontFamily:"'Chakra Petch'", fontWeight:700, color:c }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize:10, color:"#475569", fontFamily:"'Share Tech Mono'" }}>
                    f* = ({selected.b.toFixed(2)}×{(selected.winRate/100).toFixed(3)} − {((100-selected.winRate)/100).toFixed(3)}) / {selected.b.toFixed(2)} = <span style={{color:KELLY_MODES[kellyMode].color}}>{selected.fFull.toFixed(4)}</span>
                  </div>
                </>
              )}
            </div>

            {/* SPARKLINE */}
            {simData && selected.fFull > 0 && (
              <div style={{ background:"#080d12", border:"1px solid #0f172a", borderRadius:6, padding:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                  <span style={{ fontSize:9, color:"#475569", letterSpacing:2 }}>SIMULAÇÃO — 30 APOSTAS (BASE $100)</span>
                  <button onClick={rerunSim} style={{ fontSize:9, color:"#3b82f6", background:"none", border:"1px solid #1e293b", borderRadius:3, padding:"1px 5px", cursor:"pointer", fontFamily:"'Share Tech Mono'" }}>↻ nova</button>
                </div>
                <svg viewBox="0 0 300 56" style={{ width:"100%", height:56 }}>
                  {(() => {
                    const min  = Math.min(...simData);
                    const max  = Math.max(...simData);
                    const span = max - min || 1;
                    const pts  = simData.map((v, i) => `${(i/(simData.length-1))*300},${56-((v-min)/span)*50}`).join(" ");
                    const last = simData[simData.length-1];
                    const baseY = 56-((100-min)/span)*50;
                    return (
                      <>
                        <line x1="0" y1={baseY} x2="300" y2={baseY} stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3,3" />
                        <polyline points={pts} fill="none" stroke={last>=100?"#10b981":"#ef4444"} strokeWidth="1.5" />
                      </>
                    );
                  })()}
                </svg>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:9, color:"#334155", marginTop:3 }}>
                  <span>início: $100</span>
                  <span style={{ color:simData[simData.length-1]>=100?"#10b981":"#ef4444" }}>fim: ${simData[simData.length-1].toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div style={{ position:"fixed", bottom:0, left:0, right:0, padding:"4px 24px", background:"#050a0e", borderTop:"1px solid #0a1120", display:"flex", justifyContent:"space-between", fontSize:9, color:"#1e293b", fontFamily:"'Share Tech Mono'" }}>
        <span>POLYBURG.COM · POLYMARKET.COM · POLYGON</span>
        <span className="blink">█</span>
        <span>NÃO É CONSELHO FINANCEIRO</span>
      </div>
    </div>
  );
}
