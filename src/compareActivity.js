import {muscles,predictActivity,validation} from './activity.js'

// Gait2392 capacities from mechanics.npz in this particular replay (rounded to
// the force table's precision). Do not apply these constants to other models.
const limits={vl:1863.880,vm:1289.076}
const traces=['#56e5d2','#ffb475']
const el=id=>document.getElementById(id)
export function channels(study){
  const {ik,cases}=study,sim=cases[20]
  const pred=predictActivity(ik.time,ik.knee)
  if(!pred||sim.residualMax>1)throw Error('Missing squat reference or infeasible load')
  const force=Object.fromEntries(muscles.map(m=>[m.key,sim.force[m.id]]))
  const caps=ik.time.map((_,i)=>muscles.filter(m=>force[m.key][i]>=limits[m.key]-.0005).map(m=>m.key))
  return {time:ik.time,knee:ik.knee,pred,force,caps}
}

export function csv(data){
  const {time,knee,pred,force,caps}=data
  const fields='time_s,knee_flexion_deg,vl_predicted_relative,vm_predicted_relative,vl_right_model_20kg_N,vm_right_model_20kg_N,vl_at_limit,vm_at_limit'
  const rows=time.map((t,i)=>[t,knee[i],pred.vl[i],pred.vm[i],force.vl[i],force.vm[i],
    +caps[i].includes('vl'),+caps[i].includes('vm')].join(','))
  return [fields,...rows,''].join('\n')
}

function buildChart(id,series,ceiling,caps,seek){
  const box=el(id),end=series.vl.length-1,x=i=>+(i*600/end).toFixed(2)
  const y=v=>+(91-84*v/ceiling).toFixed(2)
  const bands=caps.map((c,i)=>c.length
    ?'<rect x="'+x(i-.5)+'" y="3" width="'+(600/end+.1)+'" height="88" fill="#ffbe62" opacity="'+(c.length===2?.14:.075)+'"/>':'').join('')
  const grid=[7,49,91].map(v=>'<path d="M0 '+v+'H600" stroke="#3b5064" stroke-dasharray="3 4"/>').join('')
  const curves=muscles.map(({key},j)=>{
    const points=series[key].map((v,i)=>x(i)+','+y(v)).join(' ')
    return '<polyline points="'+points+'" stroke="'+traces[j]+'" stroke-width="2.1" vector-effect="non-scaling-stroke" fill="none"/>'
  }).join('')
  box.innerHTML=bands+grid+curves+'<g><path d="M0 1V96" stroke="#d6deed"/>'+
    traces.map(color=>'<circle r="4.2" fill="'+color+'" stroke="#16212c" stroke-width="2"/>').join('')+'</g>'
  const bar=box.querySelector('g'),dots=bar.querySelectorAll('circle')
  box.onpointerdown=e=>{
    const rect=box.getBoundingClientRect()
    seek(Math.round((e.clientX-rect.left)/rect.width*end))
  }
  return i=>{
    bar.setAttribute('transform','translate('+x(i)+' 0)')
    muscles.forEach(({key},j)=>{
      dots[j].setAttribute('cy',y(series[key][i]))
      el(id+key).textContent=series[key][i].toFixed(ceiling===1?2:0)+(ceiling===1?'':' N')
    })
  }
}

export function setupActivity(data,seek,pause){
  const {pred,force,caps}=data
  const a=buildChart('relative',pred,1,[],seek)
  const b=buildChart('loadingN',force,2000,caps,seek)
  el('activityDownload').onclick=()=>{
    const url=URL.createObjectURL(new Blob([csv(data)],{type:'text/csv;charset=utf-8'}))
    const tag=document.createElement('a')
    tag.download='squat-relative-and-force.csv';tag.href=url;tag.click()
    setTimeout(()=>URL.revokeObjectURL(url),5000)
  }
  const row=(title,values)=>'<tr><td>'+title+'</td>'+muscles.map(({key})=>'<td>'+values[key].r.toFixed(3)+'</td>').join('')+'</tr>'
  el('emgResults').innerHTML=row('只用当前深度',validation.stable.depth)+
    row('加入前后动作',validation.stable.temporal)+row('换到不稳定支撑',validation.bosu.temporal)
  el('method').onclick=()=>{pause();el('evaluation').showModal()}
  return i=>{
    a(i);b(i)
    el('oldstat').textContent='相对包络 · 灰色未估计'
    el('newstat').textContent=caps[i].length?caps[i].map(k=>k.toUpperCase()).join(' / ')+' 已触顶':'假设负重 20 kg'
    el('newstat').classList.toggle('atCap',!!caps[i].length)
  }
}
