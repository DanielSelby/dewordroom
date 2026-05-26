import { useState, useEffect, useRef, useCallback } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const C = {
  bg: "#070812", bgCard: "#0E1024", bgCard2: "#151830", bgCard3: "#1C2040",
  primary: "#6C47FF", primaryDark: "#4F31CC", primaryLight: "#8B6FFF",
  accent: "#00D4AA", accentDark: "#00A882", accentWarm: "#FF6B47",
  amber: "#F59E0B", pink: "#EC4899", blue: "#3B82F6",
  border: "rgba(108,71,255,0.18)", borderLight: "rgba(255,255,255,0.07)", borderMid: "rgba(255,255,255,0.12)",
  text: "#EEEEFF", textSec: "#8888BB", textMuted: "#4A4A7A",
};

// ─── GLOBAL CSS ───────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body,#root{background:${C.bg};color:${C.text};font-family:'DM Sans',sans-serif;min-height:100vh}

.app{min-height:100vh;position:relative;overflow-x:hidden}
.app::before{content:'';position:fixed;top:-20%;left:-15%;width:55%;height:55%;background:radial-gradient(circle,rgba(108,71,255,0.1) 0%,transparent 70%);pointer-events:none;z-index:0}
.app::after{content:'';position:fixed;bottom:-20%;right:-10%;width:45%;height:45%;background:radial-gradient(circle,rgba(0,212,170,0.07) 0%,transparent 70%);pointer-events:none;z-index:0}

/* SIDEBAR NAV */
.layout{display:flex;min-height:100vh}
.sidebar{position:fixed;top:0;left:0;width:220px;height:100vh;background:rgba(7,8,18,0.96);backdrop-filter:blur(24px);border-right:1px solid ${C.borderLight};display:flex;flex-direction:column;z-index:200;padding:0}
.sidebar-logo{padding:1.4rem 1.25rem 1rem;border-bottom:1px solid ${C.borderLight};cursor:pointer;user-select:none}
.logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.15rem;letter-spacing:-0.5px;background:linear-gradient(135deg,${C.primary},${C.accent});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.logo-sub{font-size:.65rem;color:${C.textMuted};margin-top:2px;letter-spacing:.3px}
.sidebar-nav{flex:1;padding:.75rem .75rem;display:flex;flex-direction:column;gap:3px}
.sidebar-section-label{font-size:.6rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:${C.textMuted};padding:10px 8px 5px}
.nt{display:flex;align-items:center;gap:9px;padding:8px 12px;border-radius:9px;font-size:.83rem;font-weight:500;cursor:pointer;transition:all .18s;color:${C.textSec};background:transparent;border:none;width:100%;text-align:left;font-family:'DM Sans',sans-serif}
.nt:hover:not(.on){background:${C.bgCard2};color:${C.text}}
.nt.on{background:rgba(108,71,255,.18);color:#C4B5FD;box-shadow:inset 3px 0 0 ${C.primary}}
.nt .nt-icon{font-size:1rem;width:20px;text-align:center;flex-shrink:0}
.nt .nt-badge{margin-left:auto;padding:1px 7px;border-radius:10px;font-size:.62rem;font-weight:700;background:rgba(255,71,87,.18);color:#FF6B78}
.sidebar-bottom{padding:.75rem;border-top:1px solid ${C.borderLight};display:flex;flex-direction:column;gap:6px}
.sidebar-user{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:10px;background:${C.bgCard2};cursor:pointer;transition:background .18s}
.sidebar-user:hover{background:${C.bgCard3}}
.sidebar-avatar{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,${C.primary},${C.accent});display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:700;color:#fff;flex-shrink:0}
.sidebar-uname{font-size:.8rem;font-weight:500}
.sidebar-urole{font-size:.65rem;color:${C.textMuted}}
.main-content{margin-left:220px;flex:1;min-width:0}

/* BUTTONS */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 16px;border-radius:9px;font-size:0.82rem;font-weight:500;cursor:pointer;transition:all .2s;border:none;font-family:'DM Sans',sans-serif}
.btn-ghost{background:transparent;border:1px solid ${C.borderMid};color:${C.textSec}}
.btn-ghost:hover{border-color:${C.primary};color:${C.text}}
.btn-pri{background:${C.primary};color:#fff;box-shadow:0 0 20px rgba(108,71,255,0.35)}
.btn-pri:hover{background:${C.primaryDark};transform:translateY(-1px);box-shadow:0 4px 28px rgba(108,71,255,0.5)}
.btn-acc{background:${C.accent};color:#003D30}
.btn-acc:hover{background:${C.accentDark};transform:translateY(-1px)}
.btn-lg{padding:12px 28px;border-radius:12px;font-size:0.95rem}
.btn-xl{padding:15px 36px;border-radius:14px;font-size:1rem;font-weight:600}

/* CARDS */
.card{background:${C.bgCard};border:1px solid ${C.borderLight};border-radius:16px;padding:1.25rem}
.card2{background:${C.bgCard2};border:1px solid ${C.borderLight};border-radius:12px;padding:1rem}
.card-t{font-size:0.72rem;font-weight:600;color:${C.textMuted};text-transform:uppercase;letter-spacing:.8px;margin-bottom:.9rem}
.page{position:relative;z-index:1}

/* ANIMATIONS */
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulseDot{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.5)}}
@keyframes floatUp{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-180px) scale(.4)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes waveBar{from{height:4px}to{height:22px}}
@keyframes pulseRing{0%,100%{box-shadow:0 0 0 0 rgba(255,71,87,.4)}50%{box-shadow:0 0 0 8px rgba(255,71,87,0)}}
@keyframes countUp{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}
@keyframes slideLeft{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
@keyframes barGrow{from{width:0}to{width:var(--w)}}
@keyframes typeCursor{0%,100%{opacity:1}50%{opacity:0}}

.fade-up{animation:fadeUp .35s ease-out both}
.slide-l{animation:slideLeft .3s ease-out both}
.float-emoji{position:fixed;font-size:2rem;pointer-events:none;z-index:999;animation:floatUp 2.2s ease-out forwards}

/* LIVE BADGE */
.live-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:20px;background:rgba(255,71,87,.14);border:1px solid rgba(255,71,87,.3);font-size:.7rem;font-weight:700;color:#FF6B78;letter-spacing:.5px}
.live-dot{width:6px;height:6px;border-radius:50%;background:#FF4757;animation:pulseDot 1.4s infinite}

/* HERO */
.hero{text-align:center;padding:4.5rem 1.5rem 2.5rem;max-width:820px;margin:0 auto}
.hero-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 14px;border-radius:20px;background:rgba(108,71,255,.1);border:1px solid rgba(108,71,255,.28);font-size:.75rem;font-weight:500;color:#A08FFF;margin-bottom:1.4rem;letter-spacing:.4px}
.hero-title{font-family:'Syne',sans-serif;font-size:clamp(2.2rem,5vw,3.6rem);font-weight:800;line-height:1.08;letter-spacing:-2px;margin-bottom:1.2rem}
.hero-title .grad{background:linear-gradient(135deg,${C.primary},${C.accent});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-sub{font-size:1rem;color:${C.textSec};line-height:1.65;max-width:540px;margin:0 auto 2.5rem;font-weight:300}
.hero-ctas{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:3rem}

/* STATS */
.stats-strip{display:flex;justify-content:center;gap:2.5rem;flex-wrap:wrap;padding:0 1.5rem 3rem}
.stat-n{font-family:'Syne',sans-serif;font-size:1.75rem;font-weight:700;background:linear-gradient(135deg,${C.primary},${C.accent});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.stat-l{font-size:.75rem;color:${C.textMuted};margin-top:2px;text-align:center}

/* FEATURE GRID */
.feat-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:.9rem}
.feat-card{background:${C.bgCard};border:1px solid ${C.borderLight};border-radius:16px;padding:1.4rem;cursor:pointer;transition:all .22s;position:relative;overflow:hidden}
.feat-card::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,${C.primary},${C.accent});opacity:0;transition:opacity .22s}
.feat-card:hover{border-color:${C.border};transform:translateY(-3px);background:${C.bgCard2}}
.feat-card:hover::after{opacity:1}
.feat-icon{width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.15rem;margin-bottom:.9rem}
.feat-name{font-weight:600;font-size:.9rem;margin-bottom:.4rem}
.feat-desc{font-size:.78rem;color:${C.textSec};line-height:1.5}

/* PRICING */
.price-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1rem;max-width:900px;margin:0 auto}
.price-card{background:${C.bgCard};border:1px solid ${C.borderLight};border-radius:20px;padding:2rem;transition:all .22s;position:relative;overflow:hidden}
.price-card.featured{border-color:${C.primary};background:linear-gradient(160deg,${C.bgCard} 0%,rgba(108,71,255,.08) 100%)}
.price-card.featured::before{content:'Most Popular';position:absolute;top:16px;right:-22px;background:${C.primary};color:#fff;font-size:.65rem;font-weight:700;padding:4px 32px;transform:rotate(35deg);letter-spacing:.5px}
.price-name{font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;margin-bottom:.4rem}
.price-amt{font-family:'Syne',sans-serif;font-size:2.5rem;font-weight:800;line-height:1}
.price-period{font-size:.78rem;color:${C.textSec}}
.price-desc{font-size:.8rem;color:${C.textSec};margin:1rem 0;line-height:1.5}
.price-features{display:flex;flex-direction:column;gap:7px;margin-bottom:1.5rem}
.price-feat{display:flex;align-items:center;gap:8px;font-size:.82rem;color:${C.textSec}}
.price-feat .ck{color:${C.accent};font-weight:700;font-size:.9rem}

/* SESSION LAYOUT */
.sess-wrap{display:grid;grid-template-columns:1fr 320px;gap:1rem;padding:1.25rem 1.5rem;max-width:1200px;margin:0 auto}
@media(max-width:820px){.sess-wrap{grid-template-columns:1fr}}

/* POLL */
.poll-opt{position:relative;padding:10px 14px;border-radius:10px;background:${C.bgCard2};border:1px solid ${C.borderLight};cursor:pointer;transition:all .18s;overflow:hidden;margin-bottom:7px}
.poll-opt:hover{border-color:${C.border}}
.poll-opt.voted{border-color:${C.primary}}
.poll-fill{position:absolute;left:0;top:0;bottom:0;border-radius:10px;opacity:.14;transition:width 1s cubic-bezier(.34,1.56,.64,1)}
.poll-row{position:relative;display:flex;align-items:center;justify-content:space-between;font-size:.86rem}
.poll-pct{font-size:.78rem;font-weight:700;color:${C.textMuted}}
.poll-pct.win{color:${C.accent}}

/* WORD CLOUD */
.wcloud{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:1rem 0}
.wcloud-word{border-radius:8px;padding:4px 12px;cursor:pointer;transition:all .18s;font-weight:500}
.wcloud-word:hover{transform:scale(1.06)}

/* QUIZ */
.quiz-opt{padding:12px 16px;border-radius:11px;background:${C.bgCard2};border:2px solid ${C.borderLight};cursor:pointer;transition:all .18s;font-size:.88rem;margin-bottom:8px}
.quiz-opt:hover{border-color:${C.primary};background:rgba(108,71,255,.07)}
.quiz-opt.correct{border-color:${C.accent};background:rgba(0,212,170,.08);color:${C.accent}}
.quiz-opt.wrong{border-color:#FF4757;background:rgba(255,71,87,.08);color:#FF6B78}
.quiz-opt.reveal{border-color:${C.accent};background:rgba(0,212,170,.05)}
.leaderboard-row{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;background:${C.bgCard2};margin-bottom:6px;transition:all .18s}
.leaderboard-row:hover{background:rgba(108,71,255,.08)}
.lb-rank{font-family:'Syne',sans-serif;font-weight:700;font-size:1rem;width:24px;text-align:center}
.lb-avatar{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:600;color:#fff;flex-shrink:0}
.lb-name{flex:1;font-size:.85rem}
.lb-score{font-family:'Syne',sans-serif;font-weight:700;font-size:.9rem;color:${C.accent}}

/* Q FEED */
.q-item{background:${C.bgCard2};border:1px solid ${C.borderLight};border-radius:12px;padding:11px 14px;transition:all .2s;cursor:default;margin-bottom:7px}
.q-item:hover{border-color:rgba(108,71,255,.25);background:rgba(108,71,255,.05)}
.q-item.hi{border-color:${C.accent};background:rgba(0,212,170,.04)}
.q-text{font-size:.87rem;line-height:1.5;flex:1}
.q-vote-btn{width:28px;height:28px;border-radius:7px;background:${C.bgCard};border:1px solid ${C.borderLight};display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.8rem;transition:all .15s;color:${C.textMuted}}
.q-vote-btn:hover,.q-vote-btn.on{background:${C.primary};border-color:${C.primary};color:#fff}
.q-tag{padding:2px 8px;border-radius:5px;font-size:.67rem;font-weight:500}

/* INPUT */
.q-input{width:100%;background:${C.bgCard2};border:1px solid ${C.borderLight};border-radius:10px;padding:10px 14px;font-size:.87rem;color:${C.text};resize:none;font-family:'DM Sans',sans-serif;outline:none;transition:border-color .2s;min-height:42px}
.q-input:focus{border-color:${C.primary}}
.q-input::placeholder{color:${C.textMuted}}
.mic-btn{width:42px;height:42px;border-radius:10px;background:${C.bgCard2};border:1px solid ${C.borderLight};display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:1.05rem;transition:all .2s;color:${C.textSec};flex-shrink:0}
.mic-btn:hover{border-color:${C.primary};color:${C.primary}}
.mic-btn.rec{background:rgba(255,71,87,.12);border-color:#FF4757;color:#FF4757;animation:pulseRing 1s infinite}
.waveform{display:flex;align-items:center;gap:2.5px;height:22px}
.wbar{width:3px;border-radius:2px;background:#FF4757;animation:waveBar .45s ease-in-out infinite alternate}

/* AI PANEL */
.ai-panel{background:rgba(108,71,255,.07);border:1px solid rgba(108,71,255,.18);border-radius:12px;padding:12px 14px}
.ai-label{display:flex;align-items:center;gap:5px;font-size:.68rem;font-weight:700;color:#A08FFF;text-transform:uppercase;letter-spacing:.6px;margin-bottom:6px}
.ai-tag{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:6px;font-size:.68rem;font-weight:500;background:rgba(108,71,255,.14);color:#A08FFF;margin:2px}
.ai-typing{display:inline-flex;align-items:center;gap:3px;margin-left:4px}
.ai-dot{width:4px;height:4px;border-radius:50%;background:#A08FFF;animation:pulseDot .6s infinite}
.ai-dot:nth-child(2){animation-delay:.2s}
.ai-dot:nth-child(3){animation-delay:.4s}

/* SENTIMENT */
.sent-bar{height:7px;border-radius:4px;background:linear-gradient(90deg,#FF4757 0%,#FFB347 45%,${C.accent} 100%);position:relative;margin:8px 0}
.sent-needle{position:absolute;top:-5px;width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid ${C.primary};transform:translateX(-50%);transition:left .6s cubic-bezier(.34,1.56,.64,1);box-shadow:0 0 8px rgba(108,71,255,.5)}

/* TREND */
.trend-item{display:flex;align-items:center;padding:7px 10px;border-radius:8px;background:${C.bgCard2};margin-bottom:5px;font-size:.8rem}
.trend-label{color:${C.textSec};flex-shrink:0;min-width:90px}
.trend-bar-bg{flex:1;height:4px;background:rgba(255,255,255,.06);border-radius:2px;margin:0 10px}
.trend-bar{height:100%;border-radius:2px;background:linear-gradient(90deg,${C.primary},${C.accent})}
.trend-pct{font-size:.7rem;font-weight:600;color:${C.textMuted};min-width:30px;text-align:right}

/* QR */
.qr-wrap{width:110px;height:110px;border-radius:12px;background:#fff;margin:0 auto .9rem;display:flex;align-items:center;justify-content:center;padding:6px}
.sess-code{font-family:'Syne',sans-serif;font-size:1.7rem;font-weight:700;letter-spacing:4px;background:linear-gradient(135deg,${C.primary},${C.accent});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;text-align:center}

/* DASHBOARD */
.dash-wrap{padding:1.25rem 1.5rem;max-width:1200px;margin:0 auto}
.kpi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:.85rem;margin-bottom:1.25rem}
.kpi{background:${C.bgCard};border:1px solid ${C.borderLight};border-radius:14px;padding:1.1rem;position:relative;overflow:hidden;transition:transform .2s}
.kpi:hover{transform:translateY(-2px)}
.kpi-l{font-size:.68rem;text-transform:uppercase;letter-spacing:.8px;color:${C.textMuted};margin-bottom:.5rem}
.kpi-v{font-family:'Syne',sans-serif;font-size:1.85rem;font-weight:700;line-height:1;margin-bottom:.35rem;animation:countUp .4s ease-out}
.kpi-d{font-size:.72rem;display:flex;align-items:center;gap:3px}
.kpi-glow{position:absolute;bottom:-20px;right:-20px;width:65px;height:65px;border-radius:50%;opacity:.14;filter:blur(14px)}
.dash-grid{display:grid;grid-template-columns:1.2fr 1fr 280px;gap:1rem;margin-bottom:1rem}
@media(max-width:900px){.dash-grid{grid-template-columns:1fr}}

/* SPARKLINE / BARS */
.bar-chart{display:flex;align-items:flex-end;gap:7px;height:110px}
.bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px}
.bar-el{width:100%;border-radius:5px 5px 0 0;min-height:4px;transition:height .7s cubic-bezier(.34,1.56,.64,1)}
.bar-lbl{font-size:.62rem;color:${C.textMuted}}

/* ACTIVITY */
.act-item{display:flex;align-items:flex-start;gap:9px;padding:9px;border-radius:9px;background:${C.bgCard2};margin-bottom:5px;transition:background .15s}
.act-item:hover{background:rgba(108,71,255,.08)}
.act-icon{width:28px;height:28px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:.8rem;flex-shrink:0}
.act-text{font-size:.78rem;color:${C.textSec};line-height:1.4}
.act-time{font-size:.68rem;color:${C.textMuted};margin-top:1px}

/* AVATAR */
.avatar{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.65rem;font-weight:600;color:#fff;flex-shrink:0}

/* JOIN */
.join-page{min-height:calc(100vh - 60px);display:flex;align-items:center;justify-content:center;padding:2rem}
.join-card{background:${C.bgCard};border:1px solid ${C.borderLight};border-radius:24px;padding:2.5rem;width:100%;max-width:420px;text-align:center}
.code-input{width:100%;background:${C.bgCard2};border:2px solid ${C.borderLight};border-radius:14px;padding:14px;font-family:'Syne',sans-serif;font-size:2rem;font-weight:700;letter-spacing:8px;text-align:center;color:${C.text};outline:none;transition:border-color .2s;text-transform:uppercase;margin-bottom:10px}
.code-input:focus{border-color:${C.primary}}

/* EMOJI */
.emoji-btn{display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:20px;background:${C.bgCard2};border:1px solid ${C.borderLight};cursor:pointer;font-size:.82rem;transition:all .15s;color:${C.textSec}}
.emoji-btn:hover{transform:scale(1.1);border-color:${C.border}}

/* QR crisp rendering */
.qr-wrap img, .qr-wrap canvas{image-rendering:pixelated;image-rendering:-moz-crisp-edges;display:block!important}

/* SCROLLBAR */
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(108,71,255,.3);border-radius:2px}

/* SECTIONS */
.section{padding:2.5rem 1.5rem;max-width:1100px;margin:0 auto}
.sec-title{font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:700;letter-spacing:-.5px;margin-bottom:.4rem}
.sec-sub{font-size:.88rem;color:${C.textSec};margin-bottom:1.75rem}

/* TABS */
.tab-row{display:flex;gap:6px;margin-bottom:1rem;flex-wrap:wrap}
.tab-pill{padding:6px 14px;border-radius:20px;font-size:.78rem;font-weight:500;cursor:pointer;transition:all .18s;background:${C.bgCard2};border:1px solid ${C.borderLight};color:${C.textSec}}
.tab-pill.on{background:${C.primary};border-color:${C.primary};color:#fff;box-shadow:0 0 14px rgba(108,71,255,.4)}

/* AI SUMMARY STREAM */
.ai-stream{font-size:.83rem;color:${C.textSec};line-height:1.65}
.ai-stream .cursor{display:inline-block;width:2px;height:13px;background:${C.primary};margin-left:2px;animation:typeCursor 1s infinite;vertical-align:middle}

/* CONFETTI-LIKE SCORE POP */
@keyframes scorePop{0%{transform:scale(0) rotate(-10deg);opacity:0}60%{transform:scale(1.2) rotate(3deg);opacity:1}100%{transform:scale(1) rotate(0deg);opacity:1}}
.score-pop{animation:scorePop .4s cubic-bezier(.34,1.56,.64,1) both}

/* DIVIDER */
.divider{height:1px;background:${C.borderLight};margin:1.5rem 0}
`;

// ─── REAL QR CODE — large, clear, scannable ─────────────────────────────────
function QRCode({ url, size = 200 }) {
  const containerRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  // Load qrcodejs from CDN
  useEffect(() => {
    if (window.QRCode) { setReady(true); return; }
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    script.onload = () => setReady(true);
    script.onerror = () => setError(true);
    document.head.appendChild(script);
  }, []);

  // Regenerate whenever url or ready changes
  useEffect(() => {
    if (!ready || !containerRef.current || !url) return;
    try {
      containerRef.current.innerHTML = "";
      new window.QRCode(containerRef.current, {
        text: url,
        width: size,
        height: size,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.H,
      });
      // Make the generated img/canvas fill container cleanly
      setTimeout(() => {
        if (!containerRef.current) return;
        const img = containerRef.current.querySelector("img");
        const cvs = containerRef.current.querySelector("canvas");
        if (img) { img.style.width = size+"px"; img.style.height = size+"px"; img.style.display="block"; }
        if (cvs) { cvs.style.width = size+"px"; cvs.style.height = size+"px"; cvs.style.display="block"; }
      }, 80);
    } catch(e) { setError(true); }
  }, [ready, url, size]);

  if (error) return (
    <div style={{width:size,height:size,background:"#fff",borderRadius:12,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",margin:"0 auto",color:"#333",fontSize:".75rem",textAlign:"center",padding:12}}>
      ⚠️ QR unavailable<br/>Use link below
    </div>
  );

  return (
    <div style={{
      display: "inline-block",
      background: "#ffffff",
      borderRadius: 14,
      padding: 10,
      boxShadow: "0 0 0 4px #fff, 0 0 0 6px rgba(108,71,255,0.4), 0 8px 32px rgba(0,0,0,0.5)",
      margin: "0 auto",
    }}>
      <div ref={containerRef} style={{
        width: size, height: size,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "#fff",
      }}>
        {!ready && (
          <div style={{fontSize:".75rem",color:"#888",textAlign:"center"}}>
            <div style={{width:24,height:24,border:"2px solid #6C47FF",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 1s linear infinite",margin:"0 auto 6px"}}/>
            Loading QR…
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────
function Counter({ target, prefix = "", suffix = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let cur = 0, steps = 40;
    const inc = target / steps;
    const t = setInterval(() => { cur += inc; if (cur >= target) { setV(target); clearInterval(t); } else setV(Math.floor(cur)); }, 25);
    return () => clearInterval(t);
  }, [target]);
  return <>{prefix}{v.toLocaleString()}{suffix}</>;
}

// ─── BAR CHART ────────────────────────────────────────────────────────────────
function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.v));
  const cols = ["#6C47FF","#8B5CF6","#00D4AA","#FF6B47","#3B82F6","#F59E0B","#EC4899"];
  return (
    <div className="bar-chart">
      {data.map((d, i) => (
        <div key={i} className="bar-col">
          <div className="bar-el" style={{ height: `${(d.v / max) * 100}px`, background: cols[i % cols.length], opacity: .85 }} />
          <span className="bar-lbl">{d.l}</span>
        </div>
      ))}
    </div>
  );
}

// ─── DONUT ────────────────────────────────────────────────────────────────────
function Donut({ data }) {
  const total = data.reduce((s, d) => s + d.v, 0);
  let a = -90;
  const r = 38, cx = 50, cy = 50;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", flexWrap: "wrap" }}>
      <svg viewBox="0 0 100 100" style={{ width: 110, height: 110, flexShrink: 0 }}>
        {data.map((d, i) => {
          const pct = d.v / total, sa = a, ea = a + pct * 360; a = ea;
          const s = sa * Math.PI / 180, e = ea * Math.PI / 180;
          const x1 = cx + r * Math.cos(s), y1 = cy + r * Math.sin(s);
          const x2 = cx + r * Math.cos(e), y2 = cy + r * Math.sin(e);
          return <path key={i} d={`M${cx},${cy}L${x1},${y1}A${r},${r} 0 ${pct > .5 ? 1 : 0},1 ${x2},${y2}Z`} fill={d.c} opacity={.85} />;
        })}
        <circle cx="50" cy="50" r="22" fill={C.bgCard} />
        <text x="50" y="47" textAnchor="middle" fill={C.text} fontSize="7.5" fontWeight="600">{total}</text>
        <text x="50" y="55" textAnchor="middle" fill={C.textMuted} fontSize="5">total</text>
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: ".78rem", color: C.textSec }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.c, flexShrink: 0 }} />
            <span style={{ flex: 1 }}>{d.l}</span>
            <span style={{ fontWeight: 600, color: C.text }}>{Math.round(d.v / total * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SPARKLINE ────────────────────────────────────────────────────────────────
function Spark({ data, color }) {
  const max = Math.max(...data), min = Math.min(...data), rng = max - min || 1;
  const W = 220, H = 44;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * W},${H - ((v - min) / rng) * (H - 8) - 4}`).join(" ");
  const area = `${pts} ${W},${H} 0,${H}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: 44 }}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#sg)" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

// ─── WORD CLOUD ───────────────────────────────────────────────────────────────
const WORDS = [
  { w: "AI Integration", size: 1.4, c: C.primary }, { w: "Security", size: 1.2, c: C.accent },
  { w: "Pricing", size: 1.1, c: C.accentWarm }, { w: "Data Privacy", size: 1.3, c: "#8B5CF6" },
  { w: "Scalability", size: 1.0, c: C.blue }, { w: "UX Design", size: .95, c: C.amber },
  { w: "API", size: .9, c: C.pink }, { w: "Performance", size: 1.05, c: C.accent },
  { w: "Support", size: .88, c: C.textSec }, { w: "Roadmap", size: 1.15, c: C.primary },
  { w: "Integrations", size: 1.0, c: C.blue }, { w: "Analytics", size: .92, c: C.accentWarm },
];

// ─── QUIZ DATA ────────────────────────────────────────────────────────────────
const QUIZ = [
  { q: "Which AI model power most enterprise chatbots in 2025?", opts: ["GPT-4o", "Llama 3", "Claude 3.5", "Gemini Ultra"], ans: 0, explanation: "GPT-4o remains the leading choice for enterprise deployments due to its multimodal capabilities and extensive API ecosystem." },
  { q: "What does RAG stand for in AI systems?", opts: ["Rapid AI Generation", "Retrieval-Augmented Generation", "Recursive Algorithm Graph", "Real-time API Gateway"], ans: 1, explanation: "RAG combines retrieval from knowledge bases with generative models, enabling accurate, up-to-date responses." },
  { q: "Which protocol is most common for real-time bidirectional communication?", opts: ["HTTP/3", "REST", "WebSockets", "GraphQL"], ans: 2, explanation: "WebSockets enable persistent, full-duplex connections — essential for live polling and real-time Q&A." },
];

const LEADERBOARD = [
  { name: "Sarah K.", score: 2840, avatar: "#7C3AED", correct: 3 },
  { name: "Marcus T.", score: 2710, avatar: "#0891B2", correct: 3 },
  { name: "Li Wei", score: 2490, avatar: "#059669", correct: 2 },
  { name: "Jessica D.", score: 2200, avatar: "#DC2626", correct: 2 },
  { name: "Kwame A.", score: 1950, avatar: "#D97706", correct: 2 },
  { name: "You", score: 0, avatar: C.primary, correct: 0 },
];

const Q_FEED = [];

const ACTS = [
  { icon: "🙋", bg: "rgba(108,71,255,.15)", text: <><strong>Sarah K.</strong> asked a new question</>, time: "just now" },
  { icon: "📊", bg: "rgba(0,212,170,.12)", text: <><strong>Poll #3</strong> received 47 responses</>, time: "1m ago" },
  { icon: "🤖", bg: "rgba(255,107,71,.12)", text: <><strong>AI</strong> grouped 3 similar questions</>, time: "2m ago" },
  { icon: "👆", bg: "rgba(108,71,255,.15)", text: <><strong>Marcus T.</strong> upvoted a question</>, time: "3m ago" },
  { icon: "🎉", bg: "rgba(0,212,170,.12)", text: <><strong>50 participants</strong> joined session</>, time: "5m ago" },
];

const AVATARS = [
  { i: "SK", c: "#7C3AED" }, { i: "MT", c: "#0891B2" }, { i: "LM", c: "#059669" },
  { i: "JD", c: "#DC2626" }, { i: "KP", c: "#D97706" }, { i: "RB", c: "#DB2777" },
];

const FEATURES = [
  { icon: "📡", name: "Live Q&A Feed", desc: "Real-time questions with AI duplicate detection, topic grouping, and smart ranking.", bg: "rgba(108,71,255,.14)" },
  { icon: "📊", name: "Interactive Polls", desc: "Multiple choice, word clouds, rating scales, and live quiz competitions.", bg: "rgba(0,212,170,.1)" },
  { icon: "🎙️", name: "Voice-to-Text", desc: "Tap to record. AI transcribes and improves grammar in real time.", bg: "rgba(255,107,71,.1)" },
  { icon: "🤖", name: "AI Moderation", desc: "Automatically detects spam, groups similar questions, and surfaces insights.", bg: "rgba(245,158,11,.1)" },
  { icon: "📈", name: "Analytics", desc: "Live engagement scores, sentiment analysis, and audience retention metrics.", bg: "rgba(59,130,246,.1)" },
  { icon: "🌍", name: "Translate", desc: "Live AI translation for questions and summaries in 40+ languages.", bg: "rgba(236,72,153,.1)" },
  { icon: "🔒", name: "Anonymous Mode", desc: "Let participants ask questions without revealing their identity.", bg: "rgba(16,185,129,.1)" },
  { icon: "🏆", name: "Gamification", desc: "Quizzes, leaderboards, and badges keep audiences engaged and competitive.", bg: "rgba(139,92,246,.1)" },
  { icon: "💬", name: "Emoji Reactions", desc: "Live floating emoji reactions create a vibrant, real-time atmosphere.", bg: "rgba(244,63,94,.1)" },
];

const POLL_OPTS = [
  { l: "Real-time AI moderation", pct: 42 },
  { l: "Voice-to-text questions", pct: 28 },
  { l: "Analytics dashboard", pct: 18 },
  { l: "Multi-language support", pct: 12 },
];

const POLL_COLORS = [C.primary, C.accent, C.accentWarm, C.amber];

// ─── AI STREAMING HOOK ────────────────────────────────────────────────────────
function useAIStream() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const abortRef = useRef(null);

  const run = useCallback(async (prompt, system = "") => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setText("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: system || "You are De-Word Room's AI assistant for live events. Be concise, insightful, and use bullet points where helpful.",
          messages: [{ role: "user", content: prompt }],
          stream: true,
        }),
      });
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = dec.decode(value);
        const lines = chunk.split("\n").filter(l => l.startsWith("data: "));
        for (const line of lines) {
          try {
            const d = JSON.parse(line.slice(6));
            if (d.type === "content_block_delta" && d.delta?.text) {
              setText(prev => prev + d.delta.text);
            }
          } catch {}
        }
      }
    } catch (e) {
      if (e.name !== "AbortError") setText("Unable to connect. Check API key configuration.");
    }
    setLoading(false);
  }, []);

  return { text, loading, run, reset: () => setText("") };
}

// ─── AI INSIGHT PANEL ─────────────────────────────────────────────────────────
function AIInsightPanel({ questions, pollOpts }) {
  const { text, loading, run } = useAIStream();
  const [ran, setRan] = useState(false);

  function generate() {
    setRan(true);
    run(
      `Analyze this live event Q&A session:\n\nTop questions:\n${questions.map((q, i) => `${i + 1}. "${q.text}" (${q.votes} upvotes)`).join("\n")}\n\nPoll results: ${pollOpts.map(o => `${o.l}: ${o.pct}%`).join(", ")}\n\nProvide: 1) A 2-sentence summary 2) 3 key themes 3) Recommended follow-up question for the speaker. Keep it concise and sharp.`,
      "You are an expert event facilitator AI. Be insightful and concise. Use short bullet points."
    );
  }

  return (
    <div className="ai-panel">
      <div className="ai-label">✨ AI Meeting Intelligence</div>
      {!ran ? (
        <div style={{ textAlign: "center", padding: "8px 0" }}>
          <div style={{ fontSize: ".78rem", color: C.textSec, marginBottom: 10 }}>
            Analyze questions, polls & sentiment in real time
          </div>
          <button className="btn btn-pri btn-lg" style={{ width: "100%" }} onClick={generate}>
            🤖 Generate Live Insights
          </button>
        </div>
      ) : (
        <>
          {loading && !text && (
            <div style={{ display: "flex", gap: 4, padding: "8px 0" }}>
              <span style={{ fontSize: ".78rem", color: C.textSec }}>Analyzing session</span>
              <div className="ai-typing"><div className="ai-dot"/><div className="ai-dot"/><div className="ai-dot"/></div>
            </div>
          )}
          {text && (
            <div className="ai-stream">
              {text}
              {loading && <span className="cursor" />}
            </div>
          )}
          {!loading && text && (
            <button className="btn btn-ghost" style={{ marginTop: 10, fontSize: ".75rem", padding: "5px 12px" }} onClick={generate}>
              ↻ Refresh
            </button>
          )}
        </>
      )}
    </div>
  );
}

// ─── AI SUMMARY MODAL ─────────────────────────────────────────────────────────
function AISummaryPanel({ questions }) {
  const { text, loading, run } = useAIStream();
  const [ran, setRan] = useState(false);

  function generate() {
    setRan(true);
    run(
      `Create meeting minutes for a live event with these audience questions:\n\n${questions.map((q, i) => `Q${i + 1}: "${q.text}" — ${q.votes} votes`).join("\n")}\n\nFormat as: **Session Summary**, **Key Topics** (bullet list), **Action Items** (numbered), **Notable Questions** (top 3). Be professional and crisp.`,
      "You generate professional event/meeting documentation. Use markdown-style bold headers."
    );
  }

  return (
    <div className="card" style={{ marginBottom: "1rem" }}>
      <div className="card-t">🤖 AI Session Summary</div>
      {!ran ? (
        <>
          <div style={{ fontSize: ".82rem", color: C.textSec, marginBottom: 12, lineHeight: 1.5 }}>
            Generate structured meeting minutes, action items, and key insights from the live session.
          </div>
          <button className="btn btn-pri" style={{ width: "100%" }} onClick={generate}>
            Generate Summary & Minutes
          </button>
        </>
      ) : (
        <>
          {loading && !text && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: C.textSec, fontSize: ".82rem" }}>
              <div style={{ width: 16, height: 16, border: `2px solid ${C.primary}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
              Generating summary…
            </div>
          )}
          {text && (
            <div className="ai-stream" style={{ whiteSpace: "pre-wrap" }}>
              {text.replace(/\*\*(.*?)\*\*/g, "$1").split("\n").map((line, i) => (
                <span key={i}>{line.startsWith("**") || line.match(/^[A-Z].*:$/) ? <strong style={{ color: C.text }}>{line}</strong> : line}<br /></span>
              ))}
              {loading && <span className="cursor" />}
            </div>
          )}
          {!loading && text && (
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button className="btn btn-ghost" style={{ fontSize: ".75rem", padding: "5px 12px" }} onClick={generate}>↻ Regenerate</button>
              <button className="btn btn-acc" style={{ fontSize: ".75rem", padding: "5px 14px" }}>📥 Export PDF</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── AI Q MODERATOR ───────────────────────────────────────────────────────────
function AIModerate({ question, onResult }) {
  const { text, loading, run } = useAIStream();
  useEffect(() => {
    if (question) {
      run(
        `Moderate this audience question for a professional event. Check for: spam, offensive language, relevance. Reply ONLY with JSON: {"ok":true/false,"reason":"","improved":"improved version or original if ok","tags":["tag1"]}. Question: "${question}"`,
        "You are a strict but fair content moderator. Reply only with valid JSON."
      );
    }
  }, [question]);

  useEffect(() => {
    if (text && !loading) {
      try {
        const clean = text.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(clean);
        onResult && onResult(parsed);
      } catch {}
    }
  }, [text, loading]);

  if (!question) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: ".72rem", color: C.textSec }}>
      {loading ? (
        <><div className="ai-typing"><div className="ai-dot"/><div className="ai-dot"/><div className="ai-dot"/></div> AI checking…</>
      ) : text ? "✅ Checked" : null}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function DeWordRoom() {
  const [tab, setTab] = useState("landing");
  const [sessTab, setSessTab] = useState("qa");

  // ── Session data (all start empty) ──
  const [questions, setQuestions]   = useState([]);
  const [answers,   setAnswers]     = useState([]);
  const [feedback,  setFeedback]    = useState([]);
  const [polls,     setPolls]       = useState([]);
  const [quizzes,   setQuizzes]     = useState([]);
  const [votes,     setVotes]       = useState({});

  // ── Input state ──
  const [qText,     setQText]       = useState("");
  const [qName,     setQName]       = useState("");
  const [aText,     setAText]       = useState("");
  const [aName,     setAName]       = useState("");
  const [fbText,    setFbText]      = useState("");
  const [fbName,    setFbName]      = useState("");
  const [fbRating,  setFbRating]    = useState(0);
  const [recording, setRecording]   = useState(false);
  const [pendingQ,  setPendingQ]    = useState("");
  const [modResult, setModResult]   = useState(null);

  // ── Poll/Quiz builder ──
  const [showBuilder,  setShowBuilder]  = useState(false);
  const [builderType,  setBuilderType]  = useState("poll"); // poll | quiz
  const [bTitle,       setBTitle]       = useState("");
  const [bOpts,        setBOpts]        = useState(["","",""]);
  const [bCorrect,     setBCorrect]     = useState(0);
  const [activePoll,   setActivePoll]   = useState(null);
  const [activeQuiz,   setActiveQuiz]   = useState(null);
  const [pollVoted,    setPollVoted]    = useState(null);
  const [quizAns,      setQuizAns]      = useState(null);
  const [quizScore,    setQuizScore]    = useState(0);
  const [quizDone,     setQuizDone]     = useState(false);

  // ── Emoji / UI ──
  const [emojiCounts, setEmojiCounts] = useState({"👏":0,"🔥":0,"💡":0,"🙌":0,"❤️":0,"😮":0});
  const [floats,      setFloats]      = useState([]);
  const [copied,      setCopied]      = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [joinCode,    setJoinCode]    = useState("");
  const [sessionCode]                 = useState("DEWORD");
  const [activeQId,   setActiveQId]   = useState(null); // which Q is open for answer

  // Auto-join from QR scan — also routes to correct tab
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const j = params.get("join");
    const t = params.get("tab");
    if (j) {
      setJoinCode(j.toUpperCase());
      setTab("session");
      if (t) setSessTab(t);
    }
  }, []);

  function fireEmoji(emoji, e) {
    const id = Date.now() + Math.random();
    const r = e.target.getBoundingClientRect();
    setFloats(p => [...p, { id, emoji, x: r.left + r.width/2, y: r.top }]);
    setEmojiCounts(p => ({ ...p, [emoji]: (p[emoji]||0)+1 }));
    setTimeout(() => setFloats(p => p.filter(f => f.id !== id)), 2300);
  }

  function voteQ(id) {
    if (votes[id]) return;
    setVotes(p => ({ ...p, [id]: true }));
    setQuestions(p => p.map(q => q.id === id ? { ...q, votes: q.votes+1 } : q));
  }

  function submitQ() {
    if (!qText.trim()) return;
    const entry = { id: Date.now(), text: qText.trim(), name: qName.trim()||null, votes: 0, ts: new Date() };
    setPendingQ(qText.trim());
    setQuestions(p => [entry, ...p]);
    setQText(""); setQName(""); setModResult(null);
    setTimeout(() => setPendingQ(""), 1500);
  }

  function submitA() {
    if (!aText.trim()) return;
    const entry = { id: Date.now(), text: aText.trim(), name: aName.trim()||null, qId: activeQId, ts: new Date() };
    setAnswers(p => [entry, ...p]);
    setAText(""); setAName(""); setActiveQId(null);
  }

  function submitFb() {
    if (!fbText.trim()) return;
    const entry = { id: Date.now(), text: fbText.trim(), name: fbName.trim()||null, rating: fbRating, ts: new Date() };
    setFeedback(p => [entry, ...p]);
    setFbText(""); setFbName(""); setFbRating(0);
  }

  function launchItem(type, item) {
    if (type === "poll") { setActivePoll(item); setPollVoted(null); setSessTab("poll"); }
    if (type === "quiz") { setActiveQuiz(item); setQuizAns(null); setQuizScore(0); setQuizDone(false); setSessTab("quiz"); }
  }

  function saveBuilder() {
    if (!bTitle.trim()) return;
    const opts = bOpts.filter(o => o.trim());
    if (opts.length < 2) return;
    const item = { id: Date.now(), title: bTitle.trim(), opts, votes: opts.map(()=>0), correct: bCorrect, ts: new Date() };
    if (builderType === "poll") { setPolls(p => [item, ...p]); launchItem("poll", item); }
    else { setQuizzes(p => [item, ...p]); launchItem("quiz", item); }
    setShowBuilder(false); setBTitle(""); setBOpts(["","",""]); setBCorrect(0);
  }

  function votePoll(idx) {
    if (pollVoted !== null || !activePoll) return;
    setPollVoted(idx);
    const updated = { ...activePoll, votes: activePoll.votes.map((v,i) => i===idx ? v+1 : v) };
    setActivePoll(updated);
    setPolls(p => p.map(pl => pl.id === activePoll.id ? updated : pl));
  }

  function answerQuiz(idx) {
    if (quizAns !== null || !activeQuiz) return;
    setQuizAns(idx);
    if (idx === activeQuiz.correct) setQuizScore(s => s + 1000);
    setTimeout(() => setQuizDone(true), 1800);
  }

  const joinUrl = `${window.location.origin}${window.location.pathname}?join=${sessionCode}`;
  const totalParticipants = questions.length + answers.length + feedback.length +
    (activePoll ? activePoll.votes.reduce((s,v)=>s+v,0) : 0);

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        {floats.map(f => <div key={f.id} className="float-emoji" style={{left:f.x,top:f.y}}>{f.emoji}</div>)}

        <div className="layout">
        {/* ── SIDEBAR ── */}
        <aside className="sidebar">
          <div className="sidebar-logo" onClick={() => setTab("landing")}>
            <div className="logo">📖 De-Word Room</div>
            <div className="logo-sub">Audience Engagement</div>
          </div>
          <div className="sidebar-nav">
            <div className="sidebar-section-label">Main</div>
            {[["landing","🏠","Home"],["join","🔗","Join Session"]].map(([t,icon,l]) => (
              <button key={t} className={`nt ${tab===t?"on":""}`} onClick={() => setTab(t)}>
                <span className="nt-icon">{icon}</span>{l}
              </button>
            ))}
            <div className="sidebar-section-label">Host</div>
            {[["session","📡","Live Session","LIVE"],["reports","📋","Reports",null],["pricing","💳","Pricing",null]].map(([t,icon,l,badge]) => (
              <button key={t} className={`nt ${tab===t?"on":""}`} onClick={() => setTab(t)}>
                <span className="nt-icon">{icon}</span>{l}
                {badge && <span className="nt-badge">{badge}</span>}
              </button>
            ))}
            <div className="sidebar-section-label">Tools</div>
            <button className="nt" onClick={() => {setTab("session");setSessTab("poll");setBuilderType("poll");setShowBuilder(true);}}>
              <span className="nt-icon">📊</span>Create Poll
            </button>
            <button className="nt" onClick={() => {setTab("session");setSessTab("quiz");setBuilderType("quiz");setShowBuilder(true);}}>
              <span className="nt-icon">🏆</span>Create Quiz
            </button>
            <button className="nt" onClick={() => {setTab("session");setShowSummary(s=>!s);}}>
              <span className="nt-icon">🤖</span>AI Summary
            </button>
          </div>
          <div className="sidebar-bottom">
            <button className="btn btn-pri" style={{width:"100%",justifyContent:"center"}} onClick={() => {setTab("session");setShowBuilder(true);}}>
              + Create Poll / Quiz
            </button>
            <div className="sidebar-user">
              <div className="sidebar-avatar">AO</div>
              <div>
                <div className="sidebar-uname">Admin Owner</div>
                <div className="sidebar-urole">Event Host</div>
              </div>
            </div>
          </div>
        </aside>

        <div className="main-content">

        {/* ── LANDING ── */}
        {tab === "landing" && (
          <div className="page fade-up">
            <div className="hero">
              <div className="hero-badge"><div className="live-dot" /> AI-Powered · Real-Time · Intelligent</div>
              <h1 className="hero-title">Every Voice<br /><span className="grad">In The Room</span></h1>
              <p className="hero-sub">Live Q&A, polls, quizzes, and AI-powered insights for conferences, classrooms, and events of any size.</p>
              <div className="hero-ctas">
                <button className="btn btn-pri btn-xl" onClick={() => setTab("session")}>▶ Start a Session</button>
                <button className="btn btn-ghost btn-xl" onClick={() => setTab("join")}>Join a Session</button>
              </div>
            </div>
            <div className="stats-strip">
              {[["2.4M+","Events hosted"],["98M+","Questions answered"],["150+","Countries"],["4.9★","Avg rating"]].map(([n,l]) => (
                <div key={l} style={{textAlign:"center"}}>
                  <div className="stat-n">{n}</div>
                  <div className="stat-l">{l}</div>
                </div>
              ))}
            </div>
            <div className="section">
              <div className="sec-title">Everything audiences need</div>
              <div className="sec-sub">One platform. Endless engagement possibilities.</div>
              <div className="feat-grid">
                {FEATURES.map(f => (
                  <div key={f.name} className="feat-card">
                    <div className="feat-icon" style={{background:f.bg}}>{f.icon}</div>
                    <div className="feat-name">{f.name}</div>
                    <div className="feat-desc">{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── LIVE SESSION ── */}
        {tab === "session" && (
          <div className="page fade-up">
            <div className="sess-wrap">
              <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>

                {/* Session header */}
                <div className="card">
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                    <div className="live-badge"><div className="live-dot"/>LIVE</div>
                    <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"1.1rem"}}>De-Word Room — Live Session</div>
                    <button className="btn btn-pri" style={{marginLeft:"auto",fontSize:".8rem",padding:"6px 16px"}}
                      onClick={() => setShowBuilder(true)}>
                      + Create Poll / Quiz
                    </button>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:"1.2rem",flexWrap:"wrap",fontSize:".78rem",color:C.textSec}}>
                    <span>👥 {totalParticipants} interactions</span>
                    <span>❓ {questions.length} questions</span>
                    <span>💬 {answers.length} answers</span>
                    <span>⭐ {feedback.length} feedback</span>
                  </div>
                </div>

                {/* Sub-tabs */}
                <div className="tab-row">
                  {[["qa","❓ Q&A"],["answer","💬 Answers"],["feedback","⭐ Feedback"],["poll","📊 Poll"],["quiz","🏆 Quiz"],["wordcloud","☁️ Word Cloud"]].map(([t,l]) => (
                    <button key={t} className={`tab-pill ${sessTab===t?"on":""}`} onClick={() => setSessTab(t)}>{l}</button>
                  ))}
                  <button className="tab-pill" style={{marginLeft:"auto"}} onClick={() => setShowSummary(s=>!s)}>🤖 AI</button>
                </div>

                {showSummary && <AISummaryPanel questions={questions} />}

                {/* ── POLL / QUIZ BUILDER MODAL ── */}
                {showBuilder && (
                  <div className="card" style={{border:`1px solid ${C.primary}`,background:"rgba(108,71,255,.06)"}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1rem"}}>
                      <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:"1rem"}}>
                        ✨ Create {builderType === "poll" ? "Poll" : "Quiz"}
                      </div>
                      <button className="btn btn-ghost" style={{padding:"4px 10px",fontSize:".75rem"}} onClick={() => setShowBuilder(false)}>✕ Close</button>
                    </div>
                    {/* Type toggle */}
                    <div style={{display:"flex",gap:6,marginBottom:"1rem"}}>
                      {[["poll","📊 Poll"],["quiz","🏆 Quiz"]].map(([t,l]) => (
                        <button key={t} className={`tab-pill ${builderType===t?"on":""}`} onClick={() => setBuilderType(t)}>{l}</button>
                      ))}
                    </div>
                    {/* Title */}
                    <div style={{marginBottom:".75rem"}}>
                      <div style={{fontSize:".75rem",color:C.textSec,marginBottom:5}}>
                        {builderType==="poll" ? "Poll question" : "Quiz question"}
                      </div>
                      <input className="q-input" style={{width:"100%"}}
                        placeholder={builderType==="poll" ? "e.g. What topic interests you most?" : "e.g. What is the capital of France?"}
                        value={bTitle} onChange={e => setBTitle(e.target.value)} />
                    </div>
                    {/* Options */}
                    <div style={{marginBottom:".75rem"}}>
                      <div style={{fontSize:".75rem",color:C.textSec,marginBottom:5}}>
                        Options {builderType==="quiz" && <span style={{color:C.accent}}>(click ✓ to mark correct answer)</span>}
                      </div>
                      {bOpts.map((o, i) => (
                        <div key={i} style={{display:"flex",alignItems:"center",gap:7,marginBottom:6}}>
                          {builderType==="quiz" && (
                            <button onClick={() => setBCorrect(i)} style={{
                              width:24,height:24,borderRadius:6,border:`1px solid ${bCorrect===i?C.accent:C.borderLight}`,
                              background:bCorrect===i?"rgba(0,212,170,.15)":"transparent",cursor:"pointer",
                              fontSize:".75rem",color:bCorrect===i?C.accent:C.textMuted,flexShrink:0
                            }}>✓</button>
                          )}
                          <input className="q-input" style={{flex:1}}
                            placeholder={`Option ${i+1}`}
                            value={o} onChange={e => { const n=[...bOpts]; n[i]=e.target.value; setBOpts(n); }} />
                          {bOpts.length > 2 && (
                            <button onClick={() => setBOpts(bOpts.filter((_,j)=>j!==i))}
                              style={{background:"transparent",border:"none",color:C.textMuted,cursor:"pointer",fontSize:"1rem"}}>×</button>
                          )}
                        </div>
                      ))}
                      <button className="btn btn-ghost" style={{fontSize:".75rem",padding:"5px 12px"}}
                        onClick={() => setBOpts([...bOpts,""])}>+ Add option</button>
                    </div>
                    <button className="btn btn-pri" style={{width:"100%"}} onClick={saveBuilder}>
                      🚀 Launch {builderType === "poll" ? "Poll" : "Quiz"} Live
                    </button>
                  </div>
                )}

                {/* ── Q&A TAB ── */}
                {sessTab === "qa" && (
                  <>
                    <div className="card" style={{padding:".9rem 1rem"}}>
                      <div style={{fontSize:".7rem",fontWeight:600,color:C.textMuted,textTransform:"uppercase",letterSpacing:".8px",marginBottom:".75rem",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                        <span>Questions ({questions.length})</span>
                      </div>
                      {questions.length === 0 && (
                        <div style={{textAlign:"center",padding:"2rem 1rem",color:C.textMuted}}>
                          <div style={{fontSize:"2rem",marginBottom:".5rem"}}>💬</div>
                          <div style={{fontSize:".85rem"}}>No questions yet — be the first to ask below</div>
                        </div>
                      )}
                      {[...questions].sort((a,b)=>b.votes-a.votes).map(q => (
                        <div key={q.id} className="q-item">
                          <div style={{display:"flex",alignItems:"flex-start",gap:8}}>
                            <div style={{flex:1}}>
                              <div className="q-text">{q.text}</div>
                              <div style={{fontSize:".7rem",color:C.textMuted,marginTop:4}}>
                                👤 {q.name || "Anonymous"} · {new Date(q.ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
                              </div>
                            </div>
                            <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,flexShrink:0}}>
                              <button className={`q-vote-btn ${votes[q.id]?"on":""}`} onClick={() => voteQ(q.id)}>▲</button>
                              <span style={{fontSize:".68rem",fontWeight:600,color:C.textSec}}>{q.votes}</span>
                            </div>
                          </div>
                          <div style={{marginTop:7,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
                            {answers.filter(a=>a.qId===q.id).length > 0 && (
                              <span className="q-tag" style={{background:"rgba(0,212,170,.1)",color:C.accent}}>
                                💬 {answers.filter(a=>a.qId===q.id).length} answer{answers.filter(a=>a.qId===q.id).length>1?"s":""}
                              </span>
                            )}
                            <button className="btn btn-ghost" style={{fontSize:".7rem",padding:"3px 10px",marginLeft:"auto"}}
                              onClick={() => { setActiveQId(q.id); setSessTab("answer"); }}>
                              Reply ↩
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Ask input */}
                    <div className="card" style={{padding:".9rem 1rem"}}>
                      <div style={{fontSize:".82rem",fontWeight:600,marginBottom:".6rem"}}>Ask a question</div>
                      <input className="q-input" style={{width:"100%",marginBottom:6}}
                        placeholder="Your name (optional)"
                        value={qName} onChange={e => setQName(e.target.value)} />
                      <div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
                        <textarea className="q-input" placeholder="Type your question…" value={qText}
                          onChange={e => setQText(e.target.value)} rows={2}
                          onKeyDown={e => e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),submitQ())} style={{flex:1}} />
                        <button className={`mic-btn ${recording?"rec":""}`} onClick={() => setRecording(r=>!r)}>
                          {recording ? <div className="waveform">{[.2,.5,.8,.3,.7,.4,.9].map((d,i)=><div key={i} className="wbar" style={{animationDelay:`${i*.08}s`}}/>)}</div> : "🎙️"}
                        </button>
                        <button className="btn btn-pri" style={{padding:"0 16px",height:42,flexShrink:0}} onClick={submitQ}>Send ↵</button>
                      </div>
                      {pendingQ && <AIModerate question={pendingQ} onResult={setModResult} />}
                      {modResult && <div style={{fontSize:".72rem",color:modResult.ok?C.accent:"#FF6B78",marginTop:5}}>
                        {modResult.ok?"✅ Question approved":`⚠️ ${modResult.reason}`}
                      </div>}
                    </div>
                  </>
                )}

                {/* ── ANSWER TAB ── */}
                {sessTab === "answer" && (
                  <>
                    {activeQId && (
                      <div className="card" style={{borderColor:C.accent,background:"rgba(0,212,170,.04)"}}>
                        <div style={{fontSize:".7rem",color:C.accent,fontWeight:600,marginBottom:4}}>Answering question:</div>
                        <div style={{fontSize:".88rem",color:C.text}}>
                          {questions.find(q=>q.id===activeQId)?.text}
                        </div>
                        <button className="btn btn-ghost" style={{fontSize:".7rem",padding:"3px 10px",marginTop:8}}
                          onClick={() => setActiveQId(null)}>✕ Clear</button>
                      </div>
                    )}
                    {!activeQId && questions.length > 0 && (
                      <div className="card" style={{padding:".9rem 1rem"}}>
                        <div className="card-t">Pick a question to answer</div>
                        {questions.map(q => (
                          <div key={q.id} className="q-item" style={{cursor:"pointer"}} onClick={() => setActiveQId(q.id)}>
                            <div className="q-text">{q.text}</div>
                            <div style={{fontSize:".7rem",color:C.textMuted,marginTop:4}}>👤 {q.name||"Anonymous"}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="card" style={{padding:".9rem 1rem"}}>
                      <div style={{fontSize:".82rem",fontWeight:600,marginBottom:".6rem"}}>Submit an answer</div>
                      <input className="q-input" style={{width:"100%",marginBottom:6}}
                        placeholder="Your name (optional)"
                        value={aName} onChange={e => setAName(e.target.value)} />
                      <div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
                        <textarea className="q-input" placeholder="Type your answer…" value={aText}
                          onChange={e => setAText(e.target.value)} rows={2} style={{flex:1}} />
                        <button className="btn btn-pri" style={{padding:"0 16px",height:42,flexShrink:0}} onClick={submitA}>Send ↵</button>
                      </div>
                    </div>
                    {answers.length > 0 && (
                      <div className="card" style={{padding:".9rem 1rem"}}>
                        <div className="card-t">All Answers ({answers.length})</div>
                        {answers.map(a => (
                          <div key={a.id} className="q-item">
                            <div className="q-text">{a.text}</div>
                            {a.qId && <div style={{fontSize:".7rem",color:"#A08FFF",marginTop:4}}>
                              ↩ Re: {questions.find(q=>q.id===a.qId)?.text?.slice(0,50)}…
                            </div>}
                            <div style={{fontSize:".7rem",color:C.textMuted,marginTop:3}}>
                              👤 {a.name||"Anonymous"} · {new Date(a.ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}

                {/* ── FEEDBACK TAB ── */}
                {sessTab === "feedback" && (
                  <>
                    <div className="card" style={{padding:".9rem 1rem"}}>
                      <div style={{fontSize:".82rem",fontWeight:600,marginBottom:".75rem"}}>Leave feedback</div>
                      <input className="q-input" style={{width:"100%",marginBottom:6}}
                        placeholder="Your name (optional)"
                        value={fbName} onChange={e => setFbName(e.target.value)} />
                      {/* Star rating */}
                      <div style={{display:"flex",gap:6,marginBottom:8}}>
                        {[1,2,3,4,5].map(s => (
                          <span key={s} style={{fontSize:"1.5rem",cursor:"pointer",opacity:s<=fbRating?1:.3,transition:"opacity .15s"}}
                            onClick={() => setFbRating(s)}>⭐</span>
                        ))}
                        {fbRating > 0 && <span style={{fontSize:".78rem",color:C.accent,alignSelf:"center"}}>{["","Poor","Fair","Good","Great","Excellent"][fbRating]}</span>}
                      </div>
                      <div style={{display:"flex",gap:7,alignItems:"flex-end"}}>
                        <textarea className="q-input" placeholder="Share your thoughts…" value={fbText}
                          onChange={e => setFbText(e.target.value)} rows={2} style={{flex:1}} />
                        <button className="btn btn-pri" style={{padding:"0 16px",height:42,flexShrink:0}} onClick={submitFb}>Send ↵</button>
                      </div>
                    </div>
                    {feedback.length > 0 && (
                      <div className="card" style={{padding:".9rem 1rem"}}>
                        <div className="card-t">Feedback Received ({feedback.length})</div>
                        {feedback.map(fb => (
                          <div key={fb.id} className="q-item">
                            {fb.rating > 0 && <div style={{fontSize:".85rem",marginBottom:4}}>{"⭐".repeat(fb.rating)}</div>}
                            <div className="q-text">{fb.text}</div>
                            <div style={{fontSize:".7rem",color:C.textMuted,marginTop:4}}>
                              👤 {fb.name||"Anonymous"} · {new Date(fb.ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {feedback.length === 0 && (
                      <div className="card" style={{textAlign:"center",padding:"2rem",color:C.textMuted}}>
                        <div style={{fontSize:"2rem",marginBottom:".5rem"}}>⭐</div>
                        <div style={{fontSize:".85rem"}}>No feedback yet</div>
                      </div>
                    )}
                  </>
                )}

                {/* ── POLL TAB ── */}
                {sessTab === "poll" && (
                  <>
                    {!activePoll ? (
                      <div className="card" style={{textAlign:"center",padding:"2.5rem 1rem",color:C.textMuted}}>
                        <div style={{fontSize:"2.5rem",marginBottom:".75rem"}}>📊</div>
                        <div style={{fontSize:".9rem",marginBottom:"1rem"}}>No active poll yet</div>
                        <button className="btn btn-pri" onClick={() => { setBuilderType("poll"); setShowBuilder(true); }}>
                          + Create a Poll
                        </button>
                      </div>
                    ) : (
                      <div className="card">
                        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                          <div className="card-t" style={{marginBottom:0}}>📊 Live Poll</div>
                          <div style={{fontSize:".7rem",color:C.textMuted}}>{activePoll.votes.reduce((s,v)=>s+v,0)} votes</div>
                        </div>
                        <div style={{fontWeight:600,fontSize:"1rem",marginBottom:"1.2rem",lineHeight:1.4}}>{activePoll.title}</div>
                        {activePoll.opts.map((o,i) => {
                          const total = activePoll.votes.reduce((s,v)=>s+v,0)||1;
                          const pct = Math.round((activePoll.votes[i]/total)*100);
                          const winning = activePoll.votes[i] === Math.max(...activePoll.votes);
                          return (
                            <div key={i} className={`poll-opt ${pollVoted===i?"voted":""}`} onClick={() => votePoll(i)}>
                              <div className="poll-fill" style={{width:pollVoted!==null?`${pct}%`:"0%",background:POLL_COLORS[i%POLL_COLORS.length]}}/>
                              <div className="poll-row">
                                <span>{o}</span>
                                {pollVoted!==null && <span className={`poll-pct ${winning?"win":""}`}>{pct}%</span>}
                              </div>
                            </div>
                          );
                        })}
                        {pollVoted===null && <div style={{fontSize:".75rem",color:C.textMuted,marginTop:8}}>Click an option to vote</div>}
                      </div>
                    )}
                    {polls.length > 1 && (
                      <div className="card">
                        <div className="card-t">Previous Polls</div>
                        {polls.filter(p=>p.id!==activePoll?.id).map(p=>(
                          <div key={p.id} className="q-item" style={{cursor:"pointer"}} onClick={()=>launchItem("poll",p)}>
                            <div style={{fontWeight:500,fontSize:".85rem"}}>{p.title}</div>
                            <div style={{fontSize:".7rem",color:C.textMuted,marginTop:3}}>{p.votes.reduce((s,v)=>s+v,0)} votes</div>
                          </div>
                        ))}
                      </div>
                    )}
                    <button className="btn btn-ghost" style={{fontSize:".8rem"}} onClick={() => { setBuilderType("poll"); setShowBuilder(true); }}>
                      + Create another poll
                    </button>
                  </>
                )}

                {/* ── QUIZ TAB ── */}
                {sessTab === "quiz" && (
                  <>
                    {!activeQuiz ? (
                      <div className="card" style={{textAlign:"center",padding:"2.5rem 1rem",color:C.textMuted}}>
                        <div style={{fontSize:"2.5rem",marginBottom:".75rem"}}>🏆</div>
                        <div style={{fontSize:".9rem",marginBottom:"1rem"}}>No active quiz yet</div>
                        <button className="btn btn-pri" onClick={() => { setBuilderType("quiz"); setShowBuilder(true); }}>
                          + Create a Quiz
                        </button>
                      </div>
                    ) : !quizDone ? (
                      <div className="card">
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.2rem"}}>
                          <div className="card-t" style={{marginBottom:0}}>🏆 Live Quiz</div>
                          <div style={{fontSize:".8rem",fontWeight:600,color:C.accent}}>Score: {quizScore}</div>
                        </div>
                        <div style={{fontWeight:600,fontSize:".98rem",lineHeight:1.5,marginBottom:"1.25rem"}}>{activeQuiz.title}</div>
                        {activeQuiz.opts.map((o,i) => {
                          let cls = "quiz-opt";
                          if (quizAns!==null) {
                            if (i===activeQuiz.correct) cls+=" correct";
                            else if (i===quizAns) cls+=" wrong";
                            else cls+=" reveal";
                          }
                          return <div key={i} className={cls} onClick={() => answerQuiz(i)}>{String.fromCharCode(65+i)}. {o}</div>;
                        })}
                      </div>
                    ) : (
                      <div className="card" style={{textAlign:"center",padding:"2rem"}}>
                        <div style={{fontSize:"3rem",marginBottom:".8rem"}}>🏆</div>
                        <div style={{fontFamily:"'Syne',sans-serif",fontSize:"1.5rem",fontWeight:700,marginBottom:".5rem"}}>Done!</div>
                        <div style={{fontSize:".9rem",color:C.textSec,marginBottom:"1.5rem"}}>
                          Your score: <strong style={{color:C.accent}}>{quizScore}</strong>
                        </div>
                        <button className="btn btn-pri" style={{marginBottom:8}} onClick={() => { setQuizAns(null); setQuizScore(0); setQuizDone(false); }}>
                          Play Again
                        </button>
                        <br/>
                        <button className="btn btn-ghost" style={{fontSize:".8rem"}} onClick={() => { setBuilderType("quiz"); setShowBuilder(true); }}>
                          + Create another quiz
                        </button>
                      </div>
                    )}
                  </>
                )}

                {/* ── WORD CLOUD TAB ── */}
                {sessTab === "wordcloud" && (
                  <div className="card">
                    <div className="card-t">☁️ Word Cloud — Audience responses</div>
                    <div className="wcloud">
                      {WORDS.map((w,i)=>(
                        <div key={i} className="wcloud-word" style={{fontSize:`${w.size}rem`,background:`${w.c}18`,border:`1px solid ${w.c}30`,color:w.c}}>{w.w}</div>
                      ))}
                    </div>
                    <div style={{marginTop:"1rem",paddingTop:"1rem",borderTop:`1px solid ${C.borderLight}`}}>
                      <div className="card-t">Submit a word</div>
                      <div style={{display:"flex",gap:8}}>
                        <input className="q-input" placeholder="Add your word or phrase…" style={{flex:1}}/>
                        <button className="btn btn-pri">Submit</button>
                      </div>
                    </div>
                  </div>
                )}

              </div>{/* session main col */}

              {/* ── SESSION SIDEBAR ── */}
              <div style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
                {/* QR — updates per active tab */}
                {(() => {
                  const tabMeta = {
                    qa:        { label: "❓ Q&A",        color: C.primary,    desc: "Scan to ask a question" },
                    answer:    { label: "💬 Answers",    color: C.accent,     desc: "Scan to submit an answer" },
                    feedback:  { label: "⭐ Feedback",   color: C.amber,      desc: "Scan to leave feedback" },
                    poll:      { label: "📊 Poll",       color: C.accentWarm, desc: "Scan to vote in the poll" },
                    quiz:      { label: "🏆 Quiz",       color: "#8B5CF6",    desc: "Scan to join the quiz" },
                    wordcloud: { label: "☁️ Word Cloud", color: C.pink,       desc: "Scan to add a word" },
                  };
                  const meta = tabMeta[sessTab] || tabMeta.qa;
                  const tabUrl = `${window.location.origin}${window.location.pathname}?join=${sessionCode}&tab=${sessTab}`;
                  return (
                    <div style={{background:C.bgCard,border:`2px solid ${meta.color}44`,borderRadius:18,padding:"1.25rem",textAlign:"center"}}>
                      {/* Tab indicator */}
                      <div style={{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 14px",borderRadius:20,background:`${meta.color}18`,border:`1px solid ${meta.color}40`,fontSize:".75rem",fontWeight:700,color:meta.color,marginBottom:12,letterSpacing:".3px"}}>
                        {meta.label}
                      </div>

                      {/* QR CODE — big and clear */}
                      <div style={{display:"flex",justifyContent:"center",marginBottom:12}}>
                        <QRCode url={tabUrl} size={200}/>
                      </div>

                      {/* Session code */}
                      <div style={{fontFamily:"'Syne',sans-serif",fontSize:"2rem",fontWeight:800,letterSpacing:6,background:`linear-gradient(135deg,${meta.color},${C.accent})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",marginBottom:2}}>
                        {sessionCode}
                      </div>
                      <div style={{fontSize:".72rem",color:C.textMuted,marginBottom:12}}>{meta.desc}</div>

                      {/* URL shown clearly */}
                      <div style={{fontSize:".68rem",color:C.textSec,wordBreak:"break-all",background:C.bgCard2,borderRadius:8,padding:"7px 10px",marginBottom:10,border:`1px solid ${C.borderLight}`,lineHeight:1.5}}>
                        {tabUrl}
                      </div>

                      {/* Copy button */}
                      <button className="btn btn-pri" style={{width:"100%",fontSize:".82rem",background:meta.color,boxShadow:`0 0 18px ${meta.color}55`}}
                        onClick={() => { navigator.clipboard.writeText(tabUrl).then(()=>setCopied(true)); setTimeout(()=>setCopied(false),2500); }}>
                        {copied ? "✅ Link copied!" : "📋 Copy invite link"}
                      </button>

                      {/* Hint: switches with tab */}
                      <div style={{fontSize:".65rem",color:C.textMuted,marginTop:8,lineHeight:1.4}}>
                        QR updates automatically when you switch tabs
                      </div>
                    </div>
                  );
                })()}

                {/* AI Insights */}
                <AIInsightPanel questions={questions} pollOpts={activePoll?activePoll.opts.map((l,i)=>({l,pct:Math.round((activePoll.votes[i]/(activePoll.votes.reduce((s,v)=>s+v,0)||1))*100)})):[]}/>

                {/* Sentiment */}
                <div className="card">
                  <div className="card-t">Audience Sentiment</div>
                  <div className="sent-bar"><div className="sent-needle" style={{left:`${Math.min(95,Math.max(5, 50 + feedback.filter(f=>f.rating>=4).length*10 - feedback.filter(f=>f.rating<=2).length*10))}%`}}/></div>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:".68rem",color:C.textMuted}}>
                    <span>Negative</span><span style={{color:C.accent,fontWeight:700}}>Based on feedback</span><span>Positive</span>
                  </div>
                </div>

                {/* Live reactions */}
                <div className="card">
                  <div className="card-t">⚡ Live Reactions</div>
                  <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                    {["👏","🔥","💡","🙌","❤️","😮"].map(e=>(
                      <button key={e} className="emoji-btn" onClick={ev=>fireEmoji(e,ev)}>
                        {e} <span style={{fontSize:".7rem"}}>{emojiCounts[e]||0}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>{/* session sidebar */}
            </div>
          </div>
        )}

        {/* ── REPORTS ── */}
        {tab === "reports" && (
          <div className="page fade-up">
            <div className="dash-wrap">
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.25rem",flexWrap:"wrap",gap:".8rem"}}>
                <div>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:"1.35rem",fontWeight:700}}>Session Reports</div>
                  <div style={{fontSize:".8rem",color:C.textSec,marginTop:2}}>All questions, answers, feedback & poll results from this session</div>
                </div>
                <button className="btn btn-ghost">📥 Export</button>
              </div>

              {/* Summary KPIs */}
              <div className="kpi-grid" style={{marginBottom:"1.25rem"}}>
                {[
                  {l:"Questions",v:questions.length,c:C.primary,icon:"❓"},
                  {l:"Answers",v:answers.length,c:C.accent,icon:"💬"},
                  {l:"Feedback",v:feedback.length,c:C.accentWarm,icon:"⭐"},
                  {l:"Poll Votes",v:activePoll?activePoll.votes.reduce((s,v)=>s+v,0):0,c:C.amber,icon:"📊"},
                ].map((k,i)=>(
                  <div key={i} className="kpi">
                    <div className="kpi-l">{k.icon} {k.l}</div>
                    <div className="kpi-v" style={{color:k.c}}>{k.v}</div>
                    <div className="kpi-glow" style={{background:k.c}}/>
                  </div>
                ))}
              </div>

              {/* Questions report */}
              <div className="card" style={{marginBottom:"1rem"}}>
                <div className="card-t">❓ Questions from Audience ({questions.length})</div>
                {questions.length===0 ? (
                  <div style={{textAlign:"center",padding:"1.5rem",color:C.textMuted,fontSize:".82rem"}}>No questions yet</div>
                ) : [...questions].sort((a,b)=>b.votes-a.votes).map(q=>(
                  <div key={q.id} className="q-item">
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
                      <div className="q-text">{q.text}</div>
                      <div style={{fontSize:".78rem",fontWeight:700,color:C.primary,flexShrink:0}}>▲ {q.votes}</div>
                    </div>
                    <div style={{fontSize:".7rem",color:C.textMuted,marginTop:4}}>👤 {q.name||"Anonymous"} · {new Date(q.ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</div>
                    {answers.filter(a=>a.qId===q.id).map(a=>(
                      <div key={a.id} style={{marginTop:7,paddingLeft:12,borderLeft:`2px solid ${C.accent}`,fontSize:".82rem",color:C.textSec}}>
                        ↩ {a.text} <span style={{fontSize:".68rem",color:C.textMuted}}>— {a.name||"Anonymous"}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Answers report */}
              <div className="card" style={{marginBottom:"1rem"}}>
                <div className="card-t">💬 All Answers ({answers.length})</div>
                {answers.length===0 ? (
                  <div style={{textAlign:"center",padding:"1.5rem",color:C.textMuted,fontSize:".82rem"}}>No answers yet</div>
                ) : answers.map(a=>(
                  <div key={a.id} className="q-item">
                    <div className="q-text">{a.text}</div>
                    {a.qId && <div style={{fontSize:".7rem",color:"#A08FFF",marginTop:3}}>↩ Re: {questions.find(q=>q.id===a.qId)?.text?.slice(0,60)}…</div>}
                    <div style={{fontSize:".7rem",color:C.textMuted,marginTop:3}}>👤 {a.name||"Anonymous"} · {new Date(a.ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</div>
                  </div>
                ))}
              </div>

              {/* Feedback report */}
              <div className="card" style={{marginBottom:"1rem"}}>
                <div className="card-t">⭐ Feedback ({feedback.length})</div>
                {feedback.length===0 ? (
                  <div style={{textAlign:"center",padding:"1.5rem",color:C.textMuted,fontSize:".82rem"}}>No feedback yet</div>
                ) : (
                  <>
                    {feedback.length > 0 && (
                      <div style={{display:"flex",gap:"1.5rem",marginBottom:"1rem",flexWrap:"wrap"}}>
                        <div style={{textAlign:"center"}}>
                          <div style={{fontFamily:"'Syne',sans-serif",fontSize:"2rem",fontWeight:700,color:C.amber}}>
                            {(feedback.reduce((s,f)=>s+f.rating,0)/feedback.length).toFixed(1)}
                          </div>
                          <div style={{fontSize:".72rem",color:C.textMuted}}>Avg rating</div>
                        </div>
                        <div style={{flex:1}}>
                          {[5,4,3,2,1].map(s=>{
                            const cnt = feedback.filter(f=>f.rating===s).length;
                            const pct = feedback.length ? (cnt/feedback.length)*100 : 0;
                            return (
                              <div key={s} style={{display:"flex",alignItems:"center",gap:7,marginBottom:4,fontSize:".75rem"}}>
                                <span style={{color:C.amber,minWidth:16}}>{"⭐".repeat(1)}{s}</span>
                                <div style={{flex:1,height:6,background:C.bgCard3,borderRadius:3}}>
                                  <div style={{width:`${pct}%`,height:"100%",background:C.amber,borderRadius:3,transition:"width .5s"}}/>
                                </div>
                                <span style={{color:C.textMuted,minWidth:20}}>{cnt}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    {feedback.map(fb=>(
                      <div key={fb.id} className="q-item">
                        {fb.rating>0 && <div style={{fontSize:".82rem",marginBottom:3}}>{"⭐".repeat(fb.rating)}</div>}
                        <div className="q-text">{fb.text}</div>
                        <div style={{fontSize:".7rem",color:C.textMuted,marginTop:3}}>👤 {fb.name||"Anonymous"} · {new Date(fb.ts).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Poll report */}
              {activePoll && (
                <div className="card" style={{marginBottom:"1rem"}}>
                  <div className="card-t">📊 Poll Results — "{activePoll.title}"</div>
                  {activePoll.opts.map((o,i)=>{
                    const total = activePoll.votes.reduce((s,v)=>s+v,0)||1;
                    const pct = Math.round((activePoll.votes[i]/total)*100);
                    const winning = activePoll.votes[i]===Math.max(...activePoll.votes);
                    return (
                      <div key={i} style={{marginBottom:8}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:".82rem",marginBottom:4}}>
                          <span>{o}</span>
                          <span style={{fontWeight:700,color:winning?C.accent:C.textMuted}}>{pct}% ({activePoll.votes[i]})</span>
                        </div>
                        <div style={{height:6,background:C.bgCard3,borderRadius:3}}>
                          <div style={{width:`${pct}%`,height:"100%",background:winning?C.accent:C.primary,borderRadius:3,transition:"width .8s"}}/>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>
          </div>
        )}

        {/* ── PRICING ── */}
        {tab === "pricing" && (
          <div className="page fade-up">
            <div className="section" style={{textAlign:"center",paddingBottom:0}}>
              <div className="hero-badge" style={{justifyContent:"center"}}>Simple, transparent pricing</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(1.8rem,4vw,2.8rem)",fontWeight:800,letterSpacing:"-1.5px",marginBottom:".6rem"}}>
                Start free. Scale confidently.
              </div>
              <div style={{fontSize:".95rem",color:C.textSec,marginBottom:"2.5rem"}}>No hidden fees. Cancel anytime.</div>
            </div>
            <div className="section" style={{paddingTop:0}}>
              <div className="price-grid">
                {[
                  {name:"Free",price:"$0",period:"forever",desc:"Perfect for small teams and one-off events.",color:C.textSec,btn:"btn-ghost",
                    features:["Up to 30 participants","5 questions per session","Basic polls","Email support","De-Word Room branding"]},
                  {name:"Pro",price:"$29",period:"per month",desc:"For growing teams that need more power and analytics.",color:C.primary,btn:"btn-pri",featured:true,
                    features:["Up to 500 participants","Unlimited questions","All poll types","AI moderation & summaries","Custom branding","Analytics dashboard","Priority support"]},
                  {name:"Enterprise",price:"$99",period:"per month",desc:"For organizations running large-scale events.",color:C.accent,btn:"btn-acc",
                    features:["Unlimited participants","Unlimited everything","White-label branding","SSO & SAML","Dedicated account manager","SLA guarantee","API access"]},
                ].map((p,i)=>(
                  <div key={i} className={`price-card ${p.featured?"featured":""}`}>
                    <div className="price-name" style={{color:p.color}}>{p.name}</div>
                    <div style={{display:"flex",alignItems:"baseline",gap:4,margin:".6rem 0"}}>
                      <div className="price-amt">{p.price}</div>
                      <div className="price-period">/{p.period}</div>
                    </div>
                    <div className="price-desc">{p.desc}</div>
                    <div className="price-features">
                      {p.features.map(f=><div key={f} className="price-feat"><span className="ck" style={{color:p.color}}>✓</span>{f}</div>)}
                    </div>
                    <button className={`btn ${p.btn} btn-lg`} style={{width:"100%"}} onClick={()=>setTab("session")}>
                      {p.name==="Free"?"Get Started Free":p.name==="Pro"?"Start Pro Trial":"Contact Sales"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── JOIN ── */}
        {tab === "join" && (
          <div className="page fade-up join-page">
            <div className="join-card">
              <div style={{fontSize:"2.8rem",marginBottom:"1rem"}}>📖</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:"1.6rem",fontWeight:700,marginBottom:".5rem"}}>Join a Session</div>
              <div style={{fontSize:".85rem",color:C.textSec,marginBottom:"1.8rem"}}>Enter the code shown on screen or scan the QR code</div>
              <input className="code-input" placeholder="_ _ _ _ _ _" value={joinCode}
                onChange={e => setJoinCode(e.target.value.toUpperCase().slice(0,8))} maxLength={8}/>
              <button className="btn btn-pri btn-xl" style={{width:"100%",marginBottom:".8rem"}}
                onClick={() => joinCode.length>=4 && setTab("session")}>
                {joinCode.length>=4?`Join "${joinCode}" →`:"Enter session code"}
              </button>
              <div style={{display:"flex",alignItems:"center",gap:10,margin:"1.2rem 0",color:C.textMuted,fontSize:".75rem"}}>
                <div style={{flex:1,height:1,background:C.borderLight}}/>or try demo<div style={{flex:1,height:1,background:C.borderLight}}/>
              </div>
              <button className="btn btn-ghost" style={{width:"100%",padding:"11px"}}
                onClick={() => { setJoinCode("DEWORD"); setTab("session"); }}>
                🚀 Enter Demo Session (DEWORD)
              </button>
            </div>
          </div>
        )}

        </div>{/* main-content */}
        </div>{/* layout */}
      </div>
    </>
  );
}
