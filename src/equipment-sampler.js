import {scanBar,trackBar} from './bar-vision.js'
import {classifyFrameSet} from './gear-clip.js'

function canvas(width,height){
  const surface=document.createElement('canvas')
  surface.width=width;surface.height=height
  return surface.getContext('2d',{alpha:false,willReadFrequently:true})
}

// Store at most seven square images and one small geometry summary per frame.
export function equipmentSampler(video,total){
  const w=video.videoWidth,h=video.videoHeight,side=Math.min(w,h)
  const width=384,height=Math.round(width*h/w)
  if(height<32||height>1536)return null
  const image=canvas(224,224),small=canvas(width,height)
  if(!image||!small)return null
  const indices=new Set(Array.from({length:7},(_,k)=>Math.floor(total*(.1+k*.8/6))))
  const samples=[],scans=[],gray=new Uint8Array(width*height)
  let decision
  return {
    sample(i,frame){
      if(indices.has(i)){
        image.drawImage(video,Math.floor((w-side)/2),Math.floor((h-side)/2),side,side,0,0,224,224)
        samples.push(image.getImageData(0,0,224,224))
        if(samples.length===indices.size)decision=classifyFrameSet(samples)
      }
      small.drawImage(video,0,0,width,height)
      const {data}=small.getImageData(0,0,width,height)
      for(let k=0;k<gray.length;k++)gray[k]=(77*data[4*k]+150*data[4*k+1]+29*data[4*k+2]+128)>>8
      scans.push(scanBar(gray,width,height,frame))
    },
    async finish(frames){
      const result=await decision
      return {...trackBar(frames,scans,width,height,result?.category??null),motionVisual:result?.motionVisual??null}
    }
  }
}
