import { useState, useEffect } from "react";
import { CERTIFICATIONS, EXAM_SETS } from "./data.js";

const STORAGE_KEY = "lpic:progress";
const font = "'JetBrains Mono','Fira Code',monospace";
const C = { bg:"#0a0e1a", card:"rgba(15,23,42,0.95)", green:"#00d4aa", red:"#ff6b6b", blue:"#74b9ff", purple:"#a29bfe", yellow:"#ffd93d", muted:"#475569", dim:"#64748b", text:"#e2e8f0", soft:"#94a3b8" };
const getDomainColor = (d) => { const s = d?.toLowerCase()||""; if(s.includes("arquitectura")||s.includes("kernel")||s.includes("arranque")) return C.green; if(s.includes("instalaci")||s.includes("seguridad")||s.includes("cortafuegos")) return C.red; if(s.includes("comando")||s.includes("shell")||s.includes("scripting")) return C.yellow; if(s.includes("dispositivo")||s.includes("file")||s.includes("almacenamiento")) return C.purple; return C.blue; };
const Btn = ({ onClick, children, style={}, disabled=false }) => <button onClick={onClick} disabled={disabled} style={{ cursor:disabled?"default":"pointer", fontFamily:font, border:"none", borderRadius:9, padding:"10px 18px", fontWeight:700, fontSize:12, opacity:disabled?0.4:1, ...style }}>{children}</button>;

export default function App() {
  const [phase, setPhase] = useState("home");
  const [selCert, setSelCert] = useState(null);
  const [selExamId, setSelExamId] = useState(null);
  const [selSet, setSelSet] = useState(null);
  const [setIdx, setSetIdx] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showExp, setShowExp] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [progress, setProgress] = useState({});

  useEffect(() => { (async () => { try { const v = localStorage.getItem(STORAGE_KEY); if(v) setProgress(JSON.parse(v)); } catch(_){} })(); }, []);
  const saveProg = async (p) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch(_){} };

  const goHome = () => { setPhase("home"); setSelCert(null); setSelExamId(null); setSelSet(null); };
  const goCert = (c) => { setSelCert(c); setPhase("cert"); };
  const goList = (id) => { setSelExamId(id); setPhase("list"); };
  const startSet = (s, i) => { setSelSet(s); setSetIdx(i); setCurrent(0); setAnswers({}); setShowExp(false); setShowMap(false); setPhase("exam"); };
  const exitExam = () => setPhase("list");
  const goTo = (i) => { setCurrent(i); setShowExp(false); setShowMap(false); };
  const pick = (i) => { setAnswers(p => ({...p,[current]:i})); setShowExp(false); };
  const finish = () => {
    const qs = selSet.questions;
    const s = Object.entries(answers).filter(([qi,ai]) => qs[+qi]?.correct===ai).length;
    const p = Math.round((s/qs.length)*100);
    const key = `${selExamId}-${selSet.id}`;
    const np = {...progress,[key]:{score:s,total:qs.length,pct:p,passed:p>=70}};
    setProgress(np); saveProg(np); setPhase("results");
  };

  const q = selSet?.questions[current];
  const domCol = q ? getDomainColor(q.domain) : C.green;
  const answered = Object.keys(answers).length;
  const selAns = answers[current]??null;
  const certCol = selCert?.color||C.green;
  const sets = selExamId ? (EXAM_SETS[selExamId]||[]) : [];
  const ep = selSet ? progress[`${selExamId}-${selSet.id}`] : null;

  const cardStyle = { background:C.card, border:`1px solid ${C.border||"rgba(0,212,170,0.2)"}`, borderRadius:14, padding:"28px" };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, fontFamily:font, color:C.text }}>
      <div style={{ maxWidth:720, margin:"0 auto", padding:"24px 16px" }}>

        <div style={{ textAlign:"center", marginBottom:28 }}>
          <svg width="110" height="120" viewBox="0 0 110 120" style={{ display:"block", margin:"0 auto 10px", filter:"drop-shadow(0 4px 18px rgba(0,212,170,0.5))" }}>
            {/* Shadow */}
            <ellipse cx="55" cy="116" rx="28" ry="5" fill="rgba(0,212,170,0.15)"/>
            {/* Body */}
            <ellipse cx="55" cy="80" rx="30" ry="35" fill="#0f1923"/>
            {/* White belly */}
            <ellipse cx="55" cy="85" rx="19" ry="26" fill="#eef2f7"/>
            {/* Neck / chest gradient feel */}
            <ellipse cx="55" cy="62" rx="16" ry="10" fill="#eef2f7"/>
            {/* Head */}
            <circle cx="55" cy="38" r="26" fill="#0f1923"/>
            {/* Face white oval */}
            <ellipse cx="55" cy="41" rx="16" ry="14" fill="#eef2f7"/>
            {/* LEFT EYE */}
            <circle cx="47" cy="34" r="5.5" fill="white"/>
            <circle cx="47.8" cy="34" r="3.2" fill="#0a0a1a"/>
            <circle cx="46.5" cy="32.8" r="1.1" fill="white"/>
            {/* RIGHT EYE */}
            <circle cx="63" cy="34" r="5.5" fill="white"/>
            <circle cx="63.8" cy="34" r="3.2" fill="#0a0a1a"/>
            <circle cx="62.5" cy="32.8" r="1.1" fill="white"/>
            {/* Beak top */}
            <path d="M49 44 Q55 40 61 44 Q55 52 49 44Z" fill="#f5a623"/>
            {/* Beak bottom */}
            <path d="M49 44 Q55 52 61 44 Q55 50 49 44Z" fill="#e8921a"/>
            {/* LEFT WING */}
            <ellipse cx="25" cy="78" rx="10" ry="24" fill="#0f1923" transform="rotate(-10 25 78)"/>
            {/* RIGHT WING */}
            <ellipse cx="85" cy="78" rx="10" ry="24" fill="#0f1923" transform="rotate(10 85 78)"/>
            {/* LEFT FOOT */}
            <path d="M40 110 Q33 115 28 112 Q30 107 38 108Z" fill="#f5a623"/>
            <path d="M40 110 Q38 116 33 116 Q33 109 38 108Z" fill="#f5a623"/>
            <path d="M40 110 Q44 116 42 117 Q38 112 38 108Z" fill="#f5a623"/>
            {/* RIGHT FOOT */}
            <path d="M70 110 Q77 115 82 112 Q80 107 72 108Z" fill="#f5a623"/>
            <path d="M70 110 Q72 116 77 116 Q77 109 72 108Z" fill="#f5a623"/>
            <path d="M70 110 Q66 116 68 117 Q72 112 72 108Z" fill="#f5a623"/>
            {/* Bowtie — LPI green */}
            <polygon points="47,60 55,66 63,60 55,54" fill="#00d4aa"/>
            <circle cx="55" cy="60" r="2.5" fill="#00b894"/>
            {/* Glasses - Linux geek style */}
            <circle cx="47" cy="34" r="7" fill="none" stroke="#00d4aa" strokeWidth="1.5" opacity="0.6"/>
            <circle cx="63" cy="34" r="7" fill="none" stroke="#00d4aa" strokeWidth="1.5" opacity="0.6"/>
            <line x1="54" y1="34" x2="56" y2="34" stroke="#00d4aa" strokeWidth="1.5" opacity="0.6"/>
            <line x1="40" y1="30" x2="37" y2="28" stroke="#00d4aa" strokeWidth="1.5" opacity="0.6"/>
            <line x1="70" y1="30" x2="73" y2="28" stroke="#00d4aa" strokeWidth="1.5" opacity="0.6"/>
          </svg>
          <p style={{ margin:"0 0 2px", fontSize:10, letterSpacing:5, color:C.muted, textTransform:"uppercase" }}>Linux Professional Institute</p>
          <h1 style={{ fontSize:"clamp(22px,5vw,34px)", fontWeight:900, margin:0, background:`linear-gradient(135deg,${C.green},${C.blue})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Simulador de Certificaciones</h1>
        </div>

        {/* HOME */}
        {phase==="home" && (
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {CERTIFICATIONS.map(cert => {
              const ids = cert.exams.map(e=>e.id);
              const keys = ids.flatMap(eid=>(EXAM_SETS[eid]||[]).map(s=>`${eid}-${s.id}`));
              const done = keys.filter(k=>progress[k]).length;
              const passed = keys.filter(k=>progress[k]?.passed).length;
              return (
                <button key={cert.id} onClick={()=>goCert(cert)} style={{ background:C.card, border:`1px solid ${cert.color}25`, borderLeft:`4px solid ${cert.color}`, borderRadius:14, padding:"20px 24px", cursor:"pointer", fontFamily:font, textAlign:"left", display:"flex", alignItems:"center", gap:20 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
                      <span style={{ fontSize:20, fontWeight:900, color:cert.color }}>{cert.label}</span>
                      <span style={{ fontSize:10, color:cert.color, padding:"2px 8px", border:`1px solid ${cert.color}50`, borderRadius:99 }}>{cert.exams.length} exámenes</span>
                    </div>
                    <p style={{ margin:0, fontSize:13, color:C.soft }}>{cert.description}</p>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    {done>0 ? <><p style={{ margin:0, fontSize:12, color:cert.color, fontWeight:700 }}>{passed}/{keys.length} ✓</p><p style={{ margin:"2px 0 0", fontSize:10, color:C.dim }}>completados</p></> : <span style={{ fontSize:20, color:C.muted }}>→</span>}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* CERT */}
        {phase==="cert" && selCert && (
          <div>
            <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:24 }}>
              <button onClick={goHome} style={{ background:"transparent", border:"none", color:C.dim, fontSize:12, cursor:"pointer", fontFamily:font, padding:0 }}>Inicio</button>
              <span style={{ color:C.muted }}>›</span>
              <span style={{ fontSize:12, color:certCol, fontWeight:700 }}>{selCert.label}</span>
            </div>
            <h2 style={{ fontSize:20, fontWeight:900, margin:"0 0 4px", color:certCol }}>{selCert.label}</h2>
            <p style={{ margin:"0 0 20px", fontSize:13, color:C.soft }}>{selCert.description}</p>
            <p style={{ fontSize:10, color:C.muted, letterSpacing:3, marginBottom:12 }}>SELECCIONA EL EXAMEN</p>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {selCert.exams.map(ex => {
                const exSets = EXAM_SETS[ex.id]||[];
                const avail = exSets.length>0;
                const done = exSets.filter(s=>progress[`${ex.id}-${s.id}`]).length;
                const passed = exSets.filter(s=>progress[`${ex.id}-${s.id}`]?.passed).length;
                return (
                  <button key={ex.id} onClick={()=>avail&&goList(ex.id)} style={{ background:C.card, border:`1px solid ${avail?`${certCol}25`:"rgba(255,255,255,0.06)"}`, borderRadius:12, padding:"18px 22px", cursor:avail?"pointer":"default", fontFamily:font, textAlign:"left", display:"flex", alignItems:"center", gap:16, opacity:avail?1:0.55 }}>
                    <div style={{ width:44, height:44, borderRadius:10, flexShrink:0, background:avail?`${certCol}18`:"rgba(255,255,255,0.04)", border:`1px solid ${avail?`${certCol}40`:"rgba(255,255,255,0.08)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:900, color:avail?certCol:C.muted }}>{ex.id}</div>
                    <div style={{ flex:1 }}>
                      <p style={{ margin:"0 0 2px", fontSize:14, fontWeight:700, color:avail?"#f1f5f9":C.muted }}>{ex.label}</p>
                      <p style={{ margin:0, fontSize:11, color:C.dim }}>{ex.subtitle}</p>
                    </div>
                    <div style={{ textAlign:"right", flexShrink:0 }}>
                      {avail&&done>0 ? <><p style={{ margin:0, fontSize:13, fontWeight:700, color:certCol }}>{passed}/{exSets.length} ✓</p><p style={{ margin:"1px 0 0", fontSize:10, color:C.dim }}>sets</p></> : avail ? <span style={{ fontSize:11, color:C.dim }}>{exSets.length} sets →</span> : <span style={{ fontSize:10, color:C.muted, padding:"3px 8px", border:"1px solid rgba(255,255,255,0.08)", borderRadius:99 }}>Próximamente</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* LIST */}
        {phase==="list" && selCert && selExamId && (
          <div>
            <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:24 }}>
              <button onClick={goHome} style={{ background:"transparent", border:"none", color:C.dim, fontSize:12, cursor:"pointer", fontFamily:font, padding:0 }}>Inicio</button>
              <span style={{ color:C.muted }}>›</span>
              <button onClick={()=>setPhase("cert")} style={{ background:"transparent", border:"none", color:C.dim, fontSize:12, cursor:"pointer", fontFamily:font, padding:0 }}>{selCert.label}</button>
              <span style={{ color:C.muted }}>›</span>
              <span style={{ fontSize:12, color:certCol, fontWeight:700 }}>Examen {selExamId}</span>
            </div>
            <h2 style={{ fontSize:20, fontWeight:900, margin:"0 0 4px", color:certCol }}>Examen {selExamId}</h2>
            <p style={{ margin:"0 0 20px", fontSize:13, color:C.soft }}>{selCert.exams.find(e=>e.id===selExamId)?.subtitle}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {sets.map((s,i) => {
                const key = `${selExamId}-${s.id}`;
                const prog = progress[key];
                return (
                  <button key={s.id} onClick={()=>startSet(s,i)} style={{ background:C.card, border:`1px solid ${prog?.passed?"rgba(0,212,170,0.3)":prog?"rgba(255,107,107,0.2)":"rgba(255,255,255,0.08)"}`, borderRadius:12, padding:"16px 20px", cursor:"pointer", fontFamily:font, textAlign:"left", display:"flex", alignItems:"center", gap:14 }}>
                    <span style={{ width:32, height:32, borderRadius:8, flexShrink:0, background:prog?.passed?"rgba(0,212,170,0.15)":prog?"rgba(255,107,107,0.1)":"rgba(255,255,255,0.05)", border:`1px solid ${prog?.passed?"rgba(0,212,170,0.4)":prog?"rgba(255,107,107,0.3)":"rgba(255,255,255,0.1)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, color:prog?.passed?C.green:prog?C.red:C.dim, fontWeight:800 }}>{prog?.passed?"✓":prog?"✗":i+1}</span>
                    <div style={{ flex:1 }}>
                      <p style={{ margin:"0 0 2px", fontSize:13, fontWeight:700, color:"#f1f5f9" }}>{s.title}</p>
                      <p style={{ margin:0, fontSize:11, color:C.dim }}>{s.questions.length} preguntas</p>
                    </div>
                    {prog ? <div style={{ textAlign:"right" }}><p style={{ margin:0, fontSize:16, fontWeight:900, color:prog.passed?C.green:C.red }}>{prog.pct}%</p><p style={{ margin:"1px 0 0", fontSize:10, color:C.dim }}>{prog.score}/{prog.total}</p></div> : <span style={{ fontSize:11, color:C.dim }}>Iniciar →</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* EXAM */}
        {phase==="exam" && selSet && q && (
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
              <button onClick={exitExam} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"5px 12px", color:C.muted, fontSize:11, cursor:"pointer", fontFamily:font, fontWeight:700 }}>← Salir</button>
              <div style={{ flex:1, background:"rgba(255,255,255,0.06)", borderRadius:99, height:4, overflow:"hidden" }}>
                <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg,${certCol},${C.blue})`, width:`${(answered/selSet.questions.length)*100}%`, transition:"width 0.4s" }} />
              </div>
              <span style={{ fontSize:11, color:C.muted, whiteSpace:"nowrap" }}>{answered}/{selSet.questions.length}</span>
              <button onClick={()=>setShowMap(v=>!v)} style={{ background:showMap?`${certCol}22`:"rgba(255,255,255,0.04)", border:showMap?`1px solid ${certCol}60`:"1px solid rgba(255,255,255,0.1)", borderRadius:8, padding:"5px 12px", color:showMap?certCol:C.soft, fontSize:11, cursor:"pointer", fontFamily:font, fontWeight:700 }}>⊞ Mapa</button>
            </div>
            <p style={{ margin:"0 0 10px", fontSize:11, color:C.dim }}>{selSet.title}</p>
            {showMap && (
              <div style={{ background:C.card, border:"1px solid rgba(255,255,255,0.08)", borderRadius:12, padding:"14px", marginBottom:12 }}>
                <p style={{ margin:"0 0 10px", fontSize:10, color:C.muted, letterSpacing:2 }}>MAPA DE PREGUNTAS</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {selSet.questions.map((_,i) => <button key={i} onClick={()=>goTo(i)} style={{ width:34, height:34, borderRadius:7, cursor:"pointer", fontFamily:font, fontSize:12, fontWeight:700, border:i===current?`2px solid ${certCol}`:"1px solid rgba(255,255,255,0.1)", background:answers[i]!==undefined?`${certCol}22`:"rgba(255,255,255,0.03)", color:answers[i]!==undefined?certCol:C.dim }}>{i+1}</button>)}
                </div>
                {answered===selSet.questions.length && <Btn onClick={finish} style={{ marginTop:12, width:"100%", background:`linear-gradient(135deg,${C.green},${C.blue})`, color:"#0a0e1a", textTransform:"uppercase", letterSpacing:1 }}>Finalizar y ver resultados →</Btn>}
              </div>
            )}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <span style={{ fontSize:11, color:C.muted }}>Pregunta {current+1} de {selSet.questions.length}</span>
              <span style={{ fontSize:10, color:domCol, padding:"3px 8px", border:`1px solid ${domCol}50`, borderRadius:99 }}>{q.domain}</span>
            </div>
            <div style={{ background:C.card, border:`1px solid ${domCol}30`, borderRadius:12, padding:"20px", marginBottom:10 }}>
              <p style={{ fontSize:15, lineHeight:1.75, margin:0, color:"#f1f5f9", fontWeight:500 }}>{q.question}</p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:12 }}>
              {q.options.map((opt,i) => {
                const isSel = selAns===i;
                const revealed = selAns!==null;
                const isCorrect = i===q.correct;
                let bg = "rgba(255,255,255,0.03)";
                let border = "1px solid rgba(255,255,255,0.08)";
                let color = C.soft;
                let badgeBg = "rgba(255,255,255,0.08)";
                let badgeColor = C.dim;
                let badge = "ABCD"[i];
                if (revealed) {
                  if (isCorrect) {
                    bg="rgba(0,212,170,0.15)"; border="2px solid rgba(0,212,170,0.8)"; color=C.green;
                    badgeBg=C.green; badgeColor="#0a0e1a"; badge="✓";
                  } else if (isSel) {
                    bg="rgba(255,107,107,0.15)"; border="2px solid rgba(255,107,107,0.8)"; color=C.red;
                    badgeBg=C.red; badgeColor="#0a0e1a"; badge="✗";
                  } else {
                    color="rgba(148,163,184,0.4)"; border="1px solid rgba(255,255,255,0.04)"; bg="rgba(255,255,255,0.01)";
                  }
                } else if (isSel) {
                  bg=`${domCol}18`; border=`1px solid ${domCol}60`; color=domCol;
                  badgeBg=domCol; badgeColor="#0a0e1a";
                }
                return (
                  <button key={i} onClick={()=>!revealed&&pick(i)} style={{ background:bg, border, borderRadius:10, padding:"12px 16px", textAlign:"left", cursor:revealed?"default":"pointer", color, fontSize:13, fontFamily:font, display:"flex", alignItems:"center", gap:10, transition:"all 0.25s" }}>
                    <span style={{ minWidth:22, height:22, borderRadius:5, fontSize:11, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, background:badgeBg, color:badgeColor, transition:"all 0.25s" }}>{badge}</span>
                    {opt.replace(/^[A-D]\.\ */,"")}
                  </button>
                );
              })}
            </div>
            {selAns!==null && (
              <div style={{ marginBottom:12 }}>
                <button onClick={()=>setShowExp(v=>!v)} style={{ background:"transparent", border:"1px solid rgba(116,185,255,0.3)", borderRadius:7, padding:"6px 14px", color:C.blue, fontSize:11, cursor:"pointer", fontFamily:font }}>{showExp?"▲ Ocultar":"▼ Ver"} explicación</button>
                {showExp && <div style={{ marginTop:8, background:"rgba(116,185,255,0.05)", border:"1px solid rgba(116,185,255,0.15)", borderRadius:9, padding:"12px 14px", fontSize:12, color:C.soft, lineHeight:1.7 }}>💡 {q.explanation}</div>}
              </div>
            )}
            <div style={{ display:"flex", gap:8 }}>
              <Btn onClick={()=>goTo(current-1)} disabled={current===0} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", color:C.soft, padding:"12px 18px", flexShrink:0 }}>← Anterior</Btn>
              {current<selSet.questions.length-1 ? <Btn onClick={()=>goTo(current+1)} style={{ flex:1, background:`linear-gradient(135deg,${domCol},${C.blue})`, color:"#0a0e1a", textTransform:"uppercase", letterSpacing:1 }}>Siguiente →</Btn> : <Btn onClick={finish} style={{ flex:1, background:`linear-gradient(135deg,${C.green},${C.blue})`, color:"#0a0e1a", textTransform:"uppercase", letterSpacing:1 }}>Finalizar →</Btn>}
            </div>
          </div>
        )}

        {/* RESULTS */}
        {phase==="results" && selSet && ep && (
          <div style={{ background:C.card, border:`1px solid ${ep.passed?"rgba(0,212,170,0.3)":"rgba(255,107,107,0.3)"}`, borderRadius:14, padding:"28px" }}>
            <div style={{ textAlign:"center", marginBottom:22 }}>
              <div style={{ fontSize:48, marginBottom:8 }}>{ep.passed?"🎉":"📚"}</div>
              <p style={{ margin:"0 0 4px", fontSize:11, color:C.dim }}>{selSet.title}</p>
              <h2 style={{ fontSize:22, fontWeight:900, margin:"0 0 4px", color:ep.passed?C.green:C.red }}>{ep.passed?"¡APROBADO!":"NO APROBADO"}</h2>
              <div style={{ fontSize:36, fontWeight:900, color:"#f1f5f9" }}>{ep.score}/{ep.total}<span style={{ fontSize:15, color:C.dim, marginLeft:8 }}>({ep.pct}%)</span></div>
              <p style={{ color:C.dim, fontSize:12, margin:"4px 0 0" }}>Mínimo: 70% · {ep.passed?`Superaste por ${ep.pct-70}%`:`Te faltó ${70-ep.pct}%`}</p>
            </div>
            <div style={{ background:"rgba(255,255,255,0.05)", borderRadius:99, height:6, marginBottom:20, overflow:"hidden" }}>
              <div style={{ height:"100%", borderRadius:99, width:`${ep.pct}%`, background:ep.passed?`linear-gradient(90deg,${C.green},${C.blue})`:`linear-gradient(90deg,${C.red},#fd79a8)`, transition:"width 1s ease" }} />
            </div>
            <p style={{ fontSize:10, color:C.muted, letterSpacing:3, marginBottom:8 }}>REVISIÓN</p>
            {selSet.questions.map((qq,i) => { const ua=answers[i]; const ok=ua===qq.correct; return (
              <div key={i} style={{ marginBottom:8, background:ok?"rgba(0,212,170,0.05)":"rgba(255,107,107,0.05)", border:`1px solid ${ok?"rgba(0,212,170,0.15)":"rgba(255,107,107,0.15)"}`, borderRadius:10, padding:"12px 14px" }}>
                <div style={{ display:"flex", gap:8 }}>
                  <span style={{ fontSize:13, minWidth:16 }}>{ok?"✓":"✗"}</span>
                  <div style={{ flex:1 }}>
                    <p style={{ margin:"0 0 4px", fontSize:12, color:C.soft, lineHeight:1.5 }}><strong style={{ color:ok?C.green:C.red }}>P{i+1}.</strong> {qq.question}</p>
                    {!ok && <div style={{ fontSize:11 }}><div style={{ color:C.red }}>Tu resp.: {qq.options[ua]?.replace(/^[A-D]\.\s*/,"")??"—"}</div><div style={{ color:C.green }}>Correcta: {qq.options[qq.correct]?.replace(/^[A-D]\.\s*/,"")}</div><div style={{ color:C.dim, marginTop:4, borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:4 }}>💡 {qq.explanation}</div></div>}
                  </div>
                </div>
              </div>
            );})}
            <div style={{ display:"flex", gap:8, marginTop:20, flexWrap:"wrap" }}>
              <Btn onClick={()=>startSet(selSet,setIdx)} style={{ flex:1, minWidth:110, background:"rgba(0,212,170,0.08)", border:"1px solid rgba(0,212,170,0.25)", color:C.green }}>🔁 Repetir</Btn>
              <Btn onClick={exitExam} style={{ flex:1, minWidth:110, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", color:C.soft }}>← Volver</Btn>
              <Btn onClick={goHome} style={{ flex:1, minWidth:110, background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.1)", color:C.soft }}>⌂ Inicio</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
