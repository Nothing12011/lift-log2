import { useState, useCallback } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { PLANS, WEEKS, SCHED, DAYS_SHORT, DAY_COLORS, LEGS_C } from "./data";

const S = {
  bg:      "#0a0c0e",
  surface: "#111316",
  card:    "#161a1e",
  border:  "#1e2428",
  text:    "#e8e6e0",
  muted:   "#5a6670",
  dim:     "#3a4550",
};

const useLocalStorage = (key, init) => {
  const [val, setVal] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; }
    catch { return init; }
  });
  const set = useCallback(v => {
    setVal(v);
    try { localStorage.setItem(key, JSON.stringify(v)); } catch {}
  }, [key]);
  return [val, set];
};

export default function App() {
  const [planId, setPlanId]     = useLocalStorage("planId", "home");
  const [week, setWeek]         = useLocalStorage("week", 0);
  const [activeDay, setActiveDay] = useLocalStorage("activeDay", "push");
  const [view, setView]         = useState("workout");
  const [logs, setLogs]         = useLocalStorage("logs", {});
  const [customEx, setCustomEx] = useLocalStorage("customEx", {push:[],pull:[],legs:[],rest:[]});
  const [customDays, setCustomDays] = useLocalStorage("customDays", {});
  const [addingEx, setAddingEx] = useState(false);
  const [addingDay, setAddingDay] = useState(false);
  const [newEx, setNewEx]       = useState({name:"",sets:"3",reps:"10",note:"",day:"push"});
  const [newDay, setNewDay]     = useState({label:"",tag:"",color:"#e8614d"});
  const [chartEx, setChartEx]   = useState(null);

  const plan = PLANS[planId];
  const allDays = { ...plan.days, ...customDays };
  const day = allDays[activeDay] || Object.values(allDays)[0];
  const baseExercises = day?.exercises || [];
  const customForDay = customEx[activeDay] || [];
  const exercises = [...baseExercises, ...customForDay];

  const logKey = (planKey, wk, dayId, exName, set) =>
    `${planKey}|w${wk}|${dayId}|${exName}|s${set}`;

  const updateLog = (key, field, value) => {
    setLogs(prev => ({ ...prev, [key]: { ...(prev[key]||{}), [field]: value } }));
  };

  const getProgressData = (exName) => {
    const pts = [];
    for (let w = 0; w < 7; w++) {
      let totalWeight = 0, totalVol = 0, count = 0;
      for (let s = 0; s < 6; s++) {
        const k = logKey(planId, w, activeDay, exName, s);
        const entry = logs[k];
        if (entry?.weight) {
          totalWeight = Math.max(totalWeight, entry.weight);
          totalVol += (entry.weight||0) * (parseFloat(entry.reps)||0);
          count++;
        }
      }
      if (count > 0) pts.push({ week: `Wk ${w+1}`, weight: Math.round(totalWeight), volume: Math.round(totalVol) });
    }
    return pts;
  };

  const allLoggedExercises = () => {
    const seen = new Set();
    const result = [];
    Object.keys(logs).forEach(k => {
      const parts = k.split("|");
      if (parts.length >= 4) {
        const exName = parts[3];
        if (!seen.has(exName) && logs[k]?.weight) { seen.add(exName); result.push(exName); }
      }
    });
    return result;
  };

  const dc = day?.color || "#888";
  const wk = WEEKS[week];

  return (
    <div style={{ minHeight:"100vh", background:S.bg, color:S.text, fontFamily:"-apple-system,BlinkMacSystemFont,'SF Pro Text',sans-serif", paddingBottom:90 }}>

      {/* Header */}
      <div style={{ background:S.surface, borderBottom:`1px solid ${S.border}`, padding:"env(safe-area-inset-top, 16px) 16px 14px", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ fontSize:11, letterSpacing:3, color:S.muted, textTransform:"uppercase", marginBottom:4 }}>
          7-Week Strength Plan
        </div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
          <div style={{ fontSize:20, fontWeight:600 }}>Lift Log</div>
          {/* Plan toggle */}
          <div style={{ display:"flex", gap:5 }}>
            {Object.entries(PLANS).map(([id, p]) => (
              <button key={id} onClick={() => setPlanId(id)} style={{
                padding:"5px 12px", fontSize:11, borderRadius:20, border:`1px solid ${planId===id ? dc : S.border}`,
                background: planId===id ? dc+"22" : "transparent", color: planId===id ? dc : S.muted, cursor:"pointer"
              }}>{p.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:540, margin:"0 auto", padding:"0 14px" }}>

        {/* View tabs */}
        <div style={{ display:"flex", gap:6, marginTop:14, marginBottom:14 }}>
          {[["workout","Workout"],["progress","Progress"],["custom","Customize"]].map(([v,l]) => (
            <button key={v} onClick={() => setView(v)} style={{
              flex:1, padding:"8px 0", fontSize:13, borderRadius:10,
              border:`1px solid ${view===v ? dc : S.border}`,
              background: view===v ? dc : S.card, color: view===v ? "#fff" : S.muted, cursor:"pointer", fontWeight: view===v ? 600 : 400
            }}>{l}</button>
          ))}
        </div>

        {/* ── WORKOUT VIEW ── */}
        {view === "workout" && <>

          {/* Week selector */}
          <div style={{ display:"flex", gap:5, marginBottom:12, overflowX:"auto", paddingBottom:4 }}>
            {WEEKS.map((w,i) => (
              <button key={i} onClick={() => setWeek(i)} style={{
                flexShrink:0, padding:"5px 10px", fontSize:11, borderRadius:8,
                border:`1px solid ${week===i ? S.text : S.border}`,
                background: week===i ? S.text : "transparent", color: week===i ? S.bg : S.muted, cursor:"pointer"
              }}>W{i+1}{i===6?" ↺":""}</button>
            ))}
          </div>

          {/* Week card */}
          <div style={{ background:S.card, border:`1px solid ${S.border}`, borderRadius:12, padding:"12px 14px", marginBottom:14, display:"flex", gap:12 }}>
            <div style={{ flexShrink:0 }}>
              <div style={{ fontSize:9, letterSpacing:2, color:S.muted, textTransform:"uppercase" }}>Week {week+1}</div>
              <div style={{ fontSize:17, fontWeight:600, marginTop:2 }}>{wk.theme}</div>
            </div>
            <div style={{ fontSize:12, color:S.muted, lineHeight:1.6, paddingTop:2 }}>{wk.note}</div>
          </div>

          {/* Schedule strip */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, marginBottom:14 }}>
            {SCHED.map((dtype, i) => {
              const color = DAY_COLORS[dtype] || allDays[dtype]?.color || "#888";
              const isActive = activeDay === dtype;
              return (
                <div key={i} onClick={() => setActiveDay(dtype)} style={{
                  textAlign:"center", padding:"8px 2px", borderRadius:8, cursor:"pointer",
                  border:`1px solid ${isActive ? color : S.border}`,
                  background: isActive ? color+"20" : "transparent"
                }}>
                  <div style={{ fontSize:9, color:S.dim }}>{DAYS_SHORT[i]}</div>
                  <div style={{ fontSize:9, fontWeight:600, marginTop:3, color }}>{dtype.toUpperCase().slice(0,4)}</div>
                </div>
              );
            })}
          </div>

          {/* Day header */}
          <div style={{ background:S.card, border:`1px solid ${dc}30`, borderRadius:14, overflow:"hidden", marginBottom:10 }}>
            <div style={{ background:`${dc}15`, borderBottom:`1px solid ${dc}25`, padding:"14px 16px" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontSize:18, fontWeight:700 }}>{day?.label} Day</div>
                  <div style={{ fontSize:11, color:S.muted, marginTop:2 }}>{day?.tag}</div>
                </div>
                <div style={{ fontSize:10, color:dc, background:`${dc}18`, padding:"3px 10px", borderRadius:20, border:`1px solid ${dc}44` }}>
                  {plan.subtitle}
                </div>
              </div>
            </div>

            {/* Exercise list */}
            {exercises.map((ex, ei) => {
              const numSets = parseInt(ex.sets) || 1;
              return (
                <div key={ei} style={{ borderBottom: ei < exercises.length-1 ? `1px solid ${S.border}` : "none", padding:"14px 16px", position:"relative" }}>
                  {ex.main && <div style={{ position:"absolute", left:0, top:0, bottom:0, width:3, background:dc, borderRadius:"0 2px 2px 0" }} />}
                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:5 }}>
                    <div>
                      <div style={{ display:"flex", alignItems:"center", gap:7, flexWrap:"wrap" }}>
                        <span style={{ fontSize:14, fontWeight:600 }}>{ex.name}</span>
                        {ex.main && <span style={{ fontSize:9, color:dc, border:`1px solid ${dc}44`, borderRadius:4, padding:"1px 5px" }}>MAIN LIFT</span>}
                      </div>
                      <div style={{ fontSize:11, color:S.muted, marginTop:2, lineHeight:1.5 }}>{ex.note}</div>
                    </div>
                    <div style={{ fontSize:11, color:dc, background:`${dc}15`, padding:"2px 8px", borderRadius:6, flexShrink:0, marginLeft:8 }}>
                      {ex.sets}×{ex.reps}
                    </div>
                  </div>

                  {/* Set rows */}
                  <div style={{ display:"grid", gridTemplateColumns:"24px 1fr 1fr 50px", gap:"4px 6px", alignItems:"center", marginTop:8 }}>
                    {["#","Weight","Reps","RPE"].map(h => (
                      <div key={h} style={{ fontSize:10, color:S.dim, paddingBottom:2 }}>{h}</div>
                    ))}
                    {Array.from({length:numSets}).map((_,s) => {
                      const k = logKey(planId, week, activeDay, ex.name, s);
                      const saved = logs[k] || {};
                      return [
                        <div key={`n${s}`} style={{ fontSize:12, color:S.muted, textAlign:"center" }}>{s+1}</div>,
                        <input key={`w${s}`} type="number" inputMode="decimal" placeholder="0 lb" defaultValue={saved.weight||""}
                          onChange={e => updateLog(k,"weight",parseFloat(e.target.value)||0)}
                          style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:7, color:S.text, padding:"6px 8px", fontSize:13, width:"100%" }} />,
                        <input key={`r${s}`} type="number" inputMode="decimal" placeholder="0" defaultValue={saved.reps||""}
                          onChange={e => updateLog(k,"reps",parseFloat(e.target.value)||0)}
                          style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:7, color:S.text, padding:"6px 8px", fontSize:13, width:"100%" }} />,
                        <input key={`p${s}`} type="number" inputMode="decimal" placeholder="–" min="1" max="10" defaultValue={saved.rpe||""}
                          onChange={e => updateLog(k,"rpe",parseFloat(e.target.value)||0)}
                          style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:7, color:S.text, padding:"6px 8px", fontSize:13, width:"100%" }} />,
                      ];
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </>}

        {/* ── PROGRESS VIEW ── */}
        {view === "progress" && <>
          {allLoggedExercises().length === 0 ? (
            <div style={{ background:S.card, border:`1px solid ${S.border}`, borderRadius:14, padding:"2rem", textAlign:"center", color:S.muted }}>
              No data yet. Log weights in the Workout tab — your progress charts will appear here automatically.
            </div>
          ) : (
            <>
              <div style={{ fontSize:12, color:S.muted, marginBottom:12 }}>
                Tap an exercise to view its progress charts.
              </div>
              {/* Exercise picker */}
              <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:16 }}>
                {allLoggedExercises().map(name => (
                  <button key={name} onClick={() => setChartEx(chartEx===name?null:name)} style={{
                    padding:"6px 12px", fontSize:12, borderRadius:20,
                    border:`1px solid ${chartEx===name ? dc : S.border}`,
                    background: chartEx===name ? dc+"22" : S.card, color: chartEx===name ? dc : S.muted, cursor:"pointer"
                  }}>{name}</button>
                ))}
              </div>

              {chartEx && (() => {
                const data = getProgressData(chartEx);
                if (data.length < 2) return (
                  <div style={{ background:S.card, borderRadius:12, padding:"1rem", color:S.muted, fontSize:13 }}>
                    Log at least 2 weeks of data to see a chart for {chartEx}.
                  </div>
                );
                return (
                  <div style={{ background:S.card, border:`1px solid ${S.border}`, borderRadius:14, padding:"16px 12px", marginBottom:12 }}>
                    <div style={{ fontWeight:600, fontSize:15, marginBottom:14 }}>{chartEx}</div>

                    <div style={{ fontSize:12, color:S.muted, marginBottom:6 }}>Weight lifted (lb)</div>
                    <ResponsiveContainer width="100%" height={160}>
                      <LineChart data={data} margin={{top:4,right:8,bottom:0,left:-20}}>
                        <CartesianGrid strokeDasharray="3 3" stroke={S.border} />
                        <XAxis dataKey="week" tick={{fontSize:10,fill:S.muted}} />
                        <YAxis tick={{fontSize:10,fill:S.muted}} />
                        <Tooltip contentStyle={{background:S.card,border:`1px solid ${S.border}`,borderRadius:8,fontSize:12}} />
                        <Line type="monotone" dataKey="weight" stroke={dc} strokeWidth={2} dot={{r:4,fill:dc}} name="Weight (lb)" />
                      </LineChart>
                    </ResponsiveContainer>

                    <div style={{ fontSize:12, color:S.muted, margin:"14px 0 6px" }}>Total volume (sets × reps × weight)</div>
                    <ResponsiveContainer width="100%" height={160}>
                      <LineChart data={data} margin={{top:4,right:8,bottom:0,left:-20}}>
                        <CartesianGrid strokeDasharray="3 3" stroke={S.border} />
                        <XAxis dataKey="week" tick={{fontSize:10,fill:S.muted}} />
                        <YAxis tick={{fontSize:10,fill:S.muted}} />
                        <Tooltip contentStyle={{background:S.card,border:`1px solid ${S.border}`,borderRadius:8,fontSize:12}} />
                        <Line type="monotone" dataKey="volume" stroke={LEGS_C} strokeWidth={2} dot={{r:4,fill:LEGS_C}} name="Volume" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                );
              })()}
            </>
          )}
        </>}

        {/* ── CUSTOMIZE VIEW ── */}
        {view === "custom" && <>
          {/* Add exercise */}
          <div style={{ background:S.card, border:`1px solid ${S.border}`, borderRadius:14, padding:"14px 16px", marginBottom:12 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:12 }}>Add exercise to a day</div>
            {addingEx ? (
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <input placeholder="Exercise name" value={newEx.name} onChange={e=>setNewEx(p=>({...p,name:e.target.value}))}
                  style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:8, color:S.text, padding:"8px 10px", fontSize:14, width:"100%" }} />
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                  <div>
                    <div style={{ fontSize:11, color:S.muted, marginBottom:4 }}>Day</div>
                    <select value={newEx.day} onChange={e=>setNewEx(p=>({...p,day:e.target.value}))}
                      style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:8, color:S.text, padding:"8px 10px", fontSize:13, width:"100%" }}>
                      {Object.entries({...plan.days,...customDays}).map(([id,d])=>(
                        <option key={id} value={id}>{d.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <div style={{ fontSize:11, color:S.muted, marginBottom:4 }}>Sets</div>
                    <input type="number" value={newEx.sets} onChange={e=>setNewEx(p=>({...p,sets:e.target.value}))} min="1" max="6"
                      style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:8, color:S.text, padding:"8px 10px", fontSize:13, width:"100%" }} />
                  </div>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                  <div>
                    <div style={{ fontSize:11, color:S.muted, marginBottom:4 }}>Reps</div>
                    <input placeholder="e.g. 10-12" value={newEx.reps} onChange={e=>setNewEx(p=>({...p,reps:e.target.value}))}
                      style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:8, color:S.text, padding:"8px 10px", fontSize:13, width:"100%" }} />
                  </div>
                  <div>
                    <div style={{ fontSize:11, color:S.muted, marginBottom:4 }}>Note (optional)</div>
                    <input placeholder="Coaching cue" value={newEx.note} onChange={e=>setNewEx(p=>({...p,note:e.target.value}))}
                      style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:8, color:S.text, padding:"8px 10px", fontSize:13, width:"100%" }} />
                  </div>
                </div>
                <div style={{ display:"flex", gap:8, marginTop:4 }}>
                  <button onClick={() => {
                    if (!newEx.name.trim()) return;
                    setCustomEx(prev => {
                      const updated = {...prev};
                      if (!updated[newEx.day]) updated[newEx.day]=[];
                      updated[newEx.day] = [...updated[newEx.day], {name:newEx.name.trim(),sets:parseInt(newEx.sets)||3,reps:newEx.reps||"10",note:newEx.note,main:false}];
                      return updated;
                    });
                    setNewEx({name:"",sets:"3",reps:"10",note:"",day:"push"});
                    setAddingEx(false);
                  }} style={{ flex:1, padding:"10px", background:dc, color:"#fff", border:"none", borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer" }}>
                    Save
                  </button>
                  <button onClick={() => setAddingEx(false)} style={{ padding:"10px 18px", background:"transparent", color:S.muted, border:`1px solid ${S.border}`, borderRadius:10, fontSize:14, cursor:"pointer" }}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button onClick={() => setAddingEx(true)} style={{ width:"100%", padding:"10px", background:"transparent", color:dc, border:`1px dashed ${dc}66`, borderRadius:10, fontSize:14, cursor:"pointer" }}>
                + Add exercise
              </button>
            )}
          </div>

          {/* Create custom day */}
          <div style={{ background:S.card, border:`1px solid ${S.border}`, borderRadius:14, padding:"14px 16px", marginBottom:12 }}>
            <div style={{ fontWeight:600, fontSize:15, marginBottom:12 }}>Create a custom day</div>
            {addingDay ? (
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <input placeholder="Day name (e.g. Arms)" value={newDay.label} onChange={e=>setNewDay(p=>({...p,label:e.target.value}))}
                  style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:8, color:S.text, padding:"8px 10px", fontSize:14, width:"100%" }} />
                <input placeholder="Subtitle (e.g. Biceps · Triceps)" value={newDay.tag} onChange={e=>setNewDay(p=>({...p,tag:e.target.value}))}
                  style={{ background:S.surface, border:`1px solid ${S.border}`, borderRadius:8, color:S.text, padding:"8px 10px", fontSize:13, width:"100%" }} />
                <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ fontSize:12, color:S.muted }}>Color:</div>
                  <input type="color" value={newDay.color} onChange={e=>setNewDay(p=>({...p,color:e.target.value}))}
                    style={{ width:44, height:36, padding:2, borderRadius:8, border:`1px solid ${S.border}`, background:"transparent", cursor:"pointer" }} />
                  <div style={{ width:20, height:20, borderRadius:"50%", background:newDay.color }} />
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  <button onClick={() => {
                    if (!newDay.label.trim()) return;
                    const id = newDay.label.toLowerCase().replace(/\s+/g,"_")+"_custom";
                    setCustomDays(prev => ({...prev, [id]: { label:newDay.label.trim(), tag:newDay.tag.trim(), color:newDay.color, exercises:[] }}));
                    setCustomEx(prev => ({...prev, [id]:[]}));
                    setNewDay({label:"",tag:"",color:"#e8614d"});
                    setAddingDay(false);
                  }} style={{ flex:1, padding:"10px", background:newDay.color, color:"#fff", border:"none", borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer" }}>
                    Create day
                  </button>
                  <button onClick={() => setAddingDay(false)} style={{ padding:"10px 18px", background:"transparent", color:S.muted, border:`1px solid ${S.border}`, borderRadius:10, fontSize:14, cursor:"pointer" }}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button onClick={() => setAddingDay(true)} style={{ width:"100%", padding:"10px", background:"transparent", color:S.muted, border:`1px dashed ${S.border}`, borderRadius:10, fontSize:14, cursor:"pointer" }}>
                + Create custom day
              </button>
            )}
          </div>

          {/* Existing customizations */}
          {(Object.values(customEx).some(l=>l.length>0) || Object.keys(customDays).length>0) && (
            <div style={{ background:S.card, border:`1px solid ${S.border}`, borderRadius:14, padding:"14px 16px" }}>
              <div style={{ fontWeight:600, fontSize:15, marginBottom:12 }}>Your customizations</div>

              {Object.entries(customEx).map(([dayId, exList]) => {
                if (!exList.length) return null;
                const dayData = {...plan.days,...customDays}[dayId];
                return (
                  <div key={dayId} style={{ marginBottom:12 }}>
                    <div style={{ fontSize:10, color:S.muted, letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>
                      Added to {dayData?.label || dayId}
                    </div>
                    {exList.map((ex,i) => (
                      <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"7px 0", borderBottom:`1px solid ${S.border}` }}>
                        <span style={{ fontSize:13 }}>{ex.name} — {ex.sets}×{ex.reps}</span>
                        <button onClick={() => {
                          setCustomEx(prev => {
                            const updated = {...prev};
                            updated[dayId] = updated[dayId].filter((_,idx) => idx!==i);
                            return updated;
                          });
                        }} style={{ padding:"3px 10px", fontSize:11, background:"transparent", color:"#e05555", border:"1px solid #e0555544", borderRadius:6, cursor:"pointer" }}>
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                );
              })}

              {Object.entries(customDays).map(([id,d]) => (
                <div key={id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"8px 0", borderBottom:`1px solid ${S.border}` }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:10, height:10, borderRadius:"50%", background:d.color }} />
                    <span style={{ fontSize:13 }}>{d.label}</span>
                  </div>
                  <button onClick={() => {
                    setCustomDays(prev => { const u={...prev}; delete u[id]; return u; });
                    setCustomEx(prev => { const u={...prev}; delete u[id]; return u; });
                  }} style={{ padding:"3px 10px", fontSize:11, background:"transparent", color:"#e05555", border:"1px solid #e0555544", borderRadius:6, cursor:"pointer" }}>
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </>}
      </div>

      {/* Bottom tab bar */}
      <div style={{
        position:"fixed", bottom:0, left:0, right:0,
        background:S.surface, borderTop:`1px solid ${S.border}`,
        display:"flex", paddingBottom:"env(safe-area-inset-bottom, 0px)",
        zIndex:100
      }}>
        {[["workout","Workout","💪"],["progress","Progress","📈"],["custom","Customize","✏️"]].map(([v,l,icon]) => (
          <button key={v} onClick={() => setView(v)} style={{
            flex:1, padding:"10px 0 12px", background:"transparent",
            border:"none", color: view===v ? dc : S.muted, cursor:"pointer",
            display:"flex", flexDirection:"column", alignItems:"center", gap:3
          }}>
            <span style={{ fontSize:18 }}>{icon}</span>
            <span style={{ fontSize:10, fontWeight: view===v ? 600 : 400 }}>{l}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
