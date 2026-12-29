import {movie} from '../../v7/render/movie.mjs'
import {review} from './pairs.mjs'

// Both presses include every recovered frame. The 30-frame barbell window
// ends where both versions lose the subject; no splicing of repetitions.
await movie({...review,clips:[
  ['benchPress__d',11,'哑铃卧推   /   遮挡段推断  35–38'],
  ['benchPress',138,'杠铃卧推   /   遮挡段推断  143–146、156–157',30],
  ['squat__d',12],['pushup',91],['legCurl__d',20],['shoulderPress',5],['latPulldown',26]
]})
