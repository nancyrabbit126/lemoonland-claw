// Original 16-bar miniature. Schedule in audio time, independent of rendering.
const score=(()=>{
 let ctx,bus,clock,next,index=0,enabled=true,started=false
 const beat=60/100, chords=[
 [48,55,64,71],[47,55,62,67],[45,52,60,67],[43,52,59,64],
 [41,48,57,64],[40,48,55,62],[38,45,53,60],[43,50,59,65],
 [48,55,64,69],[47,55,62,67],[45,52,60,67],[43,52,59,64],
 [41,48,57,64],[38,45,53,60],[43,50,57,65],[48,55,64,69]]
 const tune=[
 [76,0,79,0,0,81,79,0],[74,0,0,71,74,0,0,0],
 [72,0,76,0,79,0,76,0],[71,0,0,0,0,0,0,0],
 [69,0,72,0,0,76,74,0],[67,0,0,0,72,0,0,0],
 [69,0,0,72,77,0,76,0],[74,0,0,0,0,0,71,74],
 [76,0,79,0,0,81,84,0],[83,0,79,0,74,0,0,0],
 [81,0,0,79,76,0,72,0],[71,0,0,0,0,0,67,0],
 [69,0,72,0,0,76,79,0],[77,0,74,0,0,72,69,0],
 [67,0,71,0,74,0,0,71],[72,0,0,0,0,0,0,0]]
 function tone(hz,t,d,v,end){
  const o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.setValueAtTime(hz,t)
  if(end)o.frequency.exponentialRampToValueAtTime(end,t+d)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.014,d/5))
  g.gain.exponentialRampToValueAtTime(.00001,t+d)
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.01)
 }
 function pluck(n,t,d,v){
  let hz=440*2**((n-69)/12)
  tone(hz,t,d,v);tone(hz*2.001,t,d*.55,v*.24);tone(hz*3,t,d*.28,v*.075)
 }
 function schedule(){
  const now=ctx.currentTime
  if(next<now)next=now+.03
  while(next<now+.55){
   const b=index>>3,k=index%8,ch=chords[b],m=tune[b][k],t=next+(k%2?.029:0)
   if(!k||k===4)pluck(ch[k?1:0],t,1.68,.055)
   if(k===2||k===6){pluck(ch[2],t,.89,.026);pluck(ch[3],t+.025,.84,.02)}
   if(k===5)pluck(ch[1]+12,t,.72,.016)
   if(m)pluck(m,t,1.48,.046)
   index=(index+1)%128;next+=beat/2
  }
 }
 function sync(){
  if(!enabled||document.hidden||!started){
   clearInterval(clock);clock=null
   if(ctx)ctx.suspend().catch(()=>{})
   return
  }
  try{
   if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();bus=ctx.createGain();bus.gain.value=.78;bus.connect(ctx.destination);next=ctx.currentTime+.05}
   ctx.resume().catch(()=>{})
   if(!clock){schedule();clock=setInterval(schedule,150)}
  }catch{}
 }
 function effect(type){
  if(!enabled||!ctx||document.hidden||!bus)return
  const t=ctx.currentTime+.005
  if(type==='press'){tone(460,t,.095,.14,135);tone(820,t+.045,.11,.043,420)}
  if(type==='catch')[72,76,79,84].forEach((n,i)=>pluck(n,t+i*.115,i===3?1.6:.76,.096))
  if(type==='miss'){tone(494,t,.24,.093,360);tone(392,t+.19,.48,.087,245)}
  if(type==='close')tone(290,t,.09,.063,170)
  if(typeof type==='number')tone(type,t,.25,.08)
 }
 document.addEventListener('visibilitychange',sync)
 return {start(){started=true;sync()},toggle(){enabled=!enabled;started=true;sync();return enabled},effect}
})()
