import {seatGuide} from '../../src/seat-guide.js'
import {upperGuide} from '../../src/upper-guide.js'
import {proneGuide} from '../../src/prone-guide.js'
import {wallGuide} from '../../src/wall-guide.js'
import {benchGuide} from '../../src/bench-guide.js'

// These priors belong exclusively to the local comparison viewer. The
// exercise refers to a reviewed clip category, never a classifier guess.
export function replayGuide(raw,dense,exercise,seated=false,issues=[]){
  const {frames,aspect}=raw
  if(exercise==='benchPress'){
    const guide=benchGuide(frames,aspect,dense)
    if(guide)return {...guide,label:'卧推校正',hint:'下肢示意',reason:'双臂缺测或位置冲突',
      description:'按两侧手腕高度估计推举。平凳、深度与腿部姿势为示意。'}
  }
  if(exercise==='legCurl'){
    const guide=proneGuide(frames,aspect,dense)
    if(guide)return {...guide,label:'俯卧校正',hint:'屈膝投影',reason:'膝踝缺测或两腿冲突',
      description:'躯干按同片稳定时段定位，屈膝来自二维投影，远侧可能由近侧近似。'}
  }
  if(exercise==='wallSit'){
    const guide=wallGuide(frames,aspect,dense)
    if(guide)return {...guide,label:'静蹲校正',hint:'支撑示意',reason:'静蹲支撑证据不足',
      description:'采用侧向静蹲支撑约束，头部、墙面与双脚接触仅为推断。'}
  }
  if(exercise==='shoulderPress'||exercise==='latPulldown'){
    const guide=upperGuide(frames,aspect,dense,exercise)
    if(exercise==='latPulldown'&&seated){
      const seat=seatGuide(guide?.frames??frames,dense,guide?.state??frames.map((_,i)=>({ok:!issues[i]})))
      if(seat)return {...seat,label:'坐姿校正',hint:'下肢示意',reason:'肩髋位置或侧别不可靠',
        description:'本段已核对为坐姿。双脚出画，固定估计的支撑姿势。上肢只在双路和前后帧支持时调整侧别。'}
    }
    if(guide)return {...guide,label:'左右复核',hint:'侧别校验',reason:'侧别或位置证据不足',
      description:'正面双臂以 133 点复核侧别。仅在前后有一致观测、投影吻合时重排左右标签。'}
  }
  return null
}
