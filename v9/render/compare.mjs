import {compare} from '../../v7/render/compare.mjs'
import {review} from './pairs.mjs'

compare({...review,showGaps:true,all:[
  [{id:'shoulderPress',k:33,name:'坐姿哑铃肩推'},
   {id:'shoulderPress__d',k:85,name:'站姿杠铃肩推'},
   {id:'shoulderPress__nv',k:80,name:'站姿杠铃肩推'}],
  [{id:'shoulderPress',k:20,name:'坐姿哑铃肩推'},
   {id:'latPulldown',k:60,name:'高位下拉'},
   {id:'benchPress',k:154,name:'杠铃卧推'}],
  [{id:'squat__d',k:42,name:'杠铃深蹲'},
   {id:'pushup',k:129,name:'俯卧撑'},
   {id:'legCurl__d',k:48,name:'俯卧腿弯举'}]
]})
