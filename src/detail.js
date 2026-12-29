// COCO-WholeBody order. All coordinates and line widths refer to the 600 × 720 clip.
const torso = [[3,5],[4,6],[5,6],[5,7,9],[6,8,10],[5,11,12,6],[11,13,15],[12,14,16]]
const feet = [[15,19,18,17,15],[16,22,21,20,16]]
const hands = [[9,91],[10,112]]
for (const root of [91,112]) {
  for (let i = root + 1; i < root + 21; i += 4) hands.push([root,i,i+1,i+2,i+3])
}
function contour(first,last,closed=false) {
  const chain = Array.from({length:last-first+1},(_,i)=>first+i)
  if (closed) chain.push(first)
  return chain
}
const face = [
  contour(23,39), contour(40,44), contour(45,49), contour(50,53), contour(54,58),
  contour(59,64,true), contour(65,70,true), contour(71,82,true), contour(83,90,true)
]

const ink = '#071823d9', mint = '#47fadc', gold = '#ffcd61'
const inside = p => p && Number.isFinite(p[0]) && Number.isFinite(p[1]) &&
  p[0] >= 0 && p[0] < 600 && p[1] >= 0 && p[1] < 720

// Scores represent SimCC concentration. Large joints have broader response peaks
// than fingers. Keep weaker torso/knee estimates dashed and suppress stray digits.
function threshold(i) {
  if (i >= 11 && i <= 14) return .12
  if ((i >= 3 && i <= 16) || i === 91 || i === 112) return .18
  if (i >= 17 && i <= 22) return .25
  return .30
}

/** Clears and paints an overlay. Returns the number of drawn human landmarks, excluding the bar. */
export function drawDetails(canvas, frame, bar, showFace=false) {
  const g = canvas?.getContext('2d')
  if (!g || !canvas.width || !canvas.height) return 0
  const pts = Array.from({length:133},(_,i)=>{
    if (!showFace && (i < 3 || (i >= 23 && i <= 90))) return null
    const p = frame?.pts?.[i]
    return inside(p) && Number.isFinite(p[2]) && p[2] >= threshold(i) ? p : null
  })
  g.save()
  g.setTransform(canvas.width/600,0,0,canvas.height/720,0,0)
  g.clearRect(0,0,600,720)
  g.globalAlpha = 1
  g.lineCap = g.lineJoin = 'round'
  g.shadowBlur = 0
  g.setLineDash([])

  function stroke(width,color,outline) {
    if (outline) {
      g.lineWidth = width + outline
      g.strokeStyle = ink
      g.stroke()
    }
    g.lineWidth = width
    g.strokeStyle = color
    g.stroke()
  }
  function chains(groups,width,color,outline,weak=false) {
    g.beginPath()
    for (const group of groups) {
      for (let j=1; j<group.length; j++) {
        const a = pts[group[j-1]], b = pts[group[j]]
        if (!a || !b || (Math.min(a[2],b[2]) < .18) !== weak) continue
        g.moveTo(a[0],a[1])
        g.lineTo(b[0],b[1])
      }
    }
    stroke(width,color,outline)
  }
  function circle(p,r,fill,border,line) {
    g.beginPath()
    g.arc(p[0],p[1],r,0,2*Math.PI)
    if (fill) { g.fillStyle = fill; g.fill() }
    if (border) stroke(line,border)
  }

  // Draw the shaft underneath the fingers so that the grip remains legible.
  const left = bar?.left, right = bar?.right
  if (inside(left) && inside(right)) {
    g.beginPath()
    g.moveTo(left[0],left[1])
    g.lineTo(right[0],right[1])
    stroke(4.4,gold,4)
  }
  chains(torso,3.5,mint,3)
  g.setLineDash([7,6])
  chains(torso,3,'#96dfd6',2.5,true)
  g.setLineDash([])
  chains(feet,2.6,mint,2.4)
  if (showFace) chains(face,1.15,'#b2fff3',.9)
  chains(hands,1.65,mint,1.6)

  let count = 0
  for (let i=0; i<pts.length; i++) {
    const p = pts[i]
    if (!p) continue
    if (i >= 91) {
      const tip = (i - (i < 112 ? 91 : 112)) % 4 === 0
      circle(p,tip ? 2.45 : 1.65,tip ? gold : '#efffff',ink,.8)
    } else if (i >= 23 || i < 3) {
      circle(p,i < 3 ? 2.1 : 1.15,'#e0fff9',ink,.65)
    } else {
      const leftSide = i <= 16 ? i%2 === 1 : i < 20
      const radius = i >= 17 || i < 5 ? 3.3 : 4.8
      circle(p,radius,leftSide ? gold : '#fff',ink,1.8)
    }
    count++
  }
  for (const hub of [left,right]) if (inside(hub)) {
    circle(hub,11,ink,ink,5)
    circle(hub,11,null,gold,3.2)
    circle(hub,4,'#fff')
  }
  g.restore()
  return count
}
