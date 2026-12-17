// Run with Node 24 from the repository root. No network or database calls.
import {rankBySharedInterests} from '../../app/src/lib/logic.ts'
const tags = ['music','hiking','books','tech','art','travel','running','food','movies','games','yoga']
const people = Array.from({length:1000},(_,i)=>({
  user_id:String(i),status:i%3?'arrived':'heading',
  profiles:{display_name:'Guest '+(i*773%1000),interests:[0,2,4,6,8].map(k=>tags[(i+k)%tags.length])},
}))
const mine = tags.slice(0,5)
const run = ()=>rankBySharedInterests(mine,people)
for(let i=0;i<50;i++) run()
const ms = Array.from({length:500},()=>{
  const start = performance.now()
  const rows = run()
  const elapsed = performance.now()-start
  if(rows.length!==1000 || rows[0].shared<rows[999].shared) throw Error('Invalid output')
  return elapsed
}).sort((a,b)=>a-b)
console.log({node:process.version,arch:process.arch,medianMs:ms[249],p95Ms:ms[474]})
