import {movie} from '../../v7/render/movie.mjs'
import {review} from './pairs.mjs'

await movie({...review,clips:[
  ['shoulderPress',5],['shoulderPress__d',0,'站姿杠铃肩推   /   侧面',102],
  ['shoulderPress__nv',0,'站姿杠铃肩推   /   正面',88],
  ['benchPress__d',11],['benchPress',138,'杠铃卧推',30],
  ['squat__d',12],['pushup',91],['legCurl__d',20],['latPulldown',50]
]})
