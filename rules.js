// Pick one winning turn and, in 20% of rounds, a second distinct turn.
function planRound(random=Math.random){
 const first=1+Math.floor(random()*3)
 const wins=[first]
 if(random()<.20) wins.push(first%3+1)
 return wins
}
function outcome(left,won,target,nearestPlush,plan){
 const needsPlush=!won.some(id=>id!==12)
 if(left===1&&needsPlush)return {item:target===12?nearestPlush:target,success:true}
 const roomForGift=!needsPlush||plan.length===2
 return {item:target,success:won.length<plan.length&&plan.includes(left)&&(target!==12||roomForGift)}
}
function ordered(list){return list.slice().sort((a,b)=>a.x-b.x||b.y-a.y)}
function neighbor(list,current,direction){
 const row=ordered(list)
 return row[Math.max(0,Math.min(row.length-1,row.indexOf(current)+direction))]
}
