// Precomputed estimates belong only to the packaged video with matched timestamps.
export const validForce = (sim,i) => Number.isFinite(sim.residual[i]) && sim.residual[i] <= 1

export function loadCase(study,kg) {
  const sim = study.cases[String(kg)]
  const scale = [[0,'#214771'],[50,'#29c4d5'],[200,'#82edac'],[500,'#ffce59'],[1000,'#ff702e'],[1900,'#ee2347']]
  const paired = study.atlas.filter(r=>r.id.endsWith('_r')).map(r=>{
    const left = study.atlas.find(l=>l.id===r.id.slice(0,-1)+'l')
    const peak = Math.max(...sim.force[r.id].filter((_,i)=>validForce(sim,i)))
    return {...r,zh:r.zh.split(' ·')[0],cells:[...r.cells,...left.cells],peak}
  }).sort((a,b)=>b.peak-a.peak)
  return {...sim,scale,paired}
}

// A single mesh region may stand for several OpenSim bundles. Preserve row
// indices for ray picking, but only paint the largest force on shared cells.
export function visibleRegions(rows) {
  const owner = new Map()
  for(const row of rows) for(const c of row.cells) {
    if(!owner.has(c)||owner.get(c).forceN<row.forceN) owner.set(c,row)
  }
  return rows.map(r=>({...r,cells:r.cells.filter(c=>owner.get(c)===r)}))
}
