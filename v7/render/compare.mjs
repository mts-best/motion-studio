// Aggregate three synchronized real comparisons into one page. No V7 fallback.
import {writeFileSync,mkdirSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {open as original,page,source,pair,v7,tmp as work,colors,json,ff} from './pairs.mjs'
const {fg,teal,gold,muted,panel}=colors
export function compare({open=original,out=v7,tmp=work,all=json('v7/render/selected.json'),titles,footer,legend,showGaps=false}={}){
mkdirSync(out,{recursive:true})
const font='msyhbd',latin='segoeuib'
const W=2152,H=1840,cell=676,gap=20,left=42
const x=i=>left+i*(cell+gap)
const results=[]
for(const [sheet,choices] of all.entries()){
 const {label,block,image,save}=page(W,H)
 label(left,31,'MOTION STUDIO      /      KINEMATIC REVIEW',24,teal,latin)
 label(left-2,83,'真人动作与三维重建',60,fg,font)
 label(1598,54,'同帧对照',32,fg,font)
 label(1598,106,'姿态采样  15 Hz     ·     男性模型',23,muted)
 label(1980,65,'0'+(sheet+1)+' / 0'+all.length,34,teal,latin)
 for(const [i,text] of (titles??['真人视频','V6   默认姿态重建','V7   OpenSim 约束重建']).entries()){
   const c=i===0?muted:i===1?gold:teal
   block(x(i),183,cell,3,c)
   label(x(i)+4,205,text,31,c,font)
 }
 for(const [row,{id,k,name}] of choices.entries()){
   const clip=open(id)
   const t=clip.time(k),pts=clip.pts(k)
   const models=[0,1].map(s=>clip.pose(k,s))
   if(!models.some(Boolean)||(!showGaps&&!models.every(Boolean)))throw Error('Missing comparison frame '+id+' '+k)
   const y=259+row*488
   const src=source(id,pts,cell,380)
   clip.overlay?.draw(src,cell,380,k)
   const badge=clip.overlay?.badge(k)
   const [before,after]=pair(models,cell,412)
   for(let i=0;i<3;i++)block(x(i),y,cell,468,panel)
   image(x(0),y,src,cell,380)
   label(x(0)+20,y+(badge?390:405),name,badge?30:34,fg,font)
   if(badge)label(x(0)+20,y+432,badge.text,22,badge.color)
   label(x(0)+cell-330,y+411,'k '+String(k).padStart(3,'0')+'    /    '+t.toFixed(2)+' s',25,muted,latin)
   for(const i of [0,1]){
     if(!models[i]){
       label(x(i+1)+236,y+206,'该帧未重建',34,muted,font)
       continue
     }
     image(x(i+1),y,i?after:before,cell,412)
     const c=i?teal:gold
     label(x(i+1)+23,y+421,'右'+(clip.lower?'膝':'肘')+'屈曲',23,muted)
     if(models[i].recovered)label(x(i+1)+212,y+421,'遮挡段推断',23,gold)
     else if(models[i].weak)label(x(i+1)+238,y+421,'弱证据',23,muted)
     label(x(i+1)+cell-145,y+416,models[i].flex.toFixed(1)+'°',31,c,latin)
   }
   const info={id,name,k,t,videoPts:pts,modelAngles:models.map(m=>m?+m.flex.toFixed(3):null),weak:models.map(m=>m?.weak),cameras:clip.cameras.map(c=>c.toArray()),coverage:clip.flags.map(fs=>[fs.filter(f=>f.ok).length,fs.length])}
   console.log(JSON.stringify(info));results.push(info)
 }
 label(left,1749,legend??'原片与模型取自同一时刻。两版三维人体均按右侧视角、相同比例展示。角度来自模型，弱证据表示部分姿态依赖先验。',25,fg)
 label(left,1797,footer??(sheet?'省略器材和支撑物。':'深蹲杠铃为位置示意，握持接触未经验证。')+' 单目视频仅供姿态估计。图中数值不代表肌力或测量精度。',23,muted)
 const dest=out+'comparison-'+(sheet+1)+'.png'
 save(dest)
 ff(['-i',dest,'-vf','scale=1184:-2','-frames:v','1',tmp+'check-'+sheet+'.png'])
}
writeFileSync(tmp+'selected-metrics.json',JSON.stringify(results,null,2))
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)compare()
