const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),B='#66321C',W='#FFF4DC'
const names=['苔羊·自由原野','苔羊·夜空流云','面包鳄·三周年特别版','苔羊·麦浪回响','泡汤豚','大吉象','花心马','安可兔','发福蛇','齐德龙','摩卡狐','面包鳄','隐藏礼盒']
const en=['MOSSheep · Wildness','MOSSheep · Freedom','Dreaming Alligator · 3rd Anniversary','MOSSheep · Harvest','Peace Capybara','Lucky Mammoth','Play Horse','Encore Bunny','Chubby Snake','Kid Loong','Mocha Fox','Dreaming Alligator','Special Guest']
const tap=['早呀，今天想去哪里撒野？','小声一点，梦刚刚开始。','你发现我左右不一样了吗？','晒太阳，是一件正经事。','天大的事，泡完再说。','嘘，我从很久很久以前来。','喜欢这个，也喜欢那个，不行吗？','别催，我在欣赏沿途的风景。','刚吃饱，还能再吃一口。','龙须可以摸，不能打结。','冒险的事，睡醒再说。','面包会有的，梦想也是。','猜猜我是谁？']
const win=['风已经吹起来了，一起奔向旷野吧！','今晚，把烦恼放下，跟我去云朵上睡一觉。','还是那个我，又有一点不一样。','你看，所有的等待，都在悄悄变成金黄。','慢慢泡汤，然后上岸。你看，我这不上来了？','我穿过了漫长的时光，来守护你和这个世界。','喜欢的东西那么多，干嘛只选一个？','偶尔慢下来，也不会错过属于你的精彩。','福气给你，好吃的留给我！','我从千年前的龙纹里，带来一份今日的祝福。','你以为抓住了我？其实是我选中了你。','一边好好生活，一边做着大大的梦。','糟糕，老板被抓走了！']
const miss=['风把我吹走啦！','刚刚那是一场梦。','可能是因为我不太对称。','丰收还需要一点耐心。','算了，再泡一会儿。','再给你一次守护我的机会。','我还有好多喜欢的事没做！','慢一点，我们再来一次。','最近好像又发福了……','本龙先行一步！','嘿嘿，上当了吧。','梦想差一点就实现了！','差一点就打开了！']
const pages=[7,9,31,8,30,32,35,37,34,33,36,29]
let plan,hint=true,prepared=false,lineup
let images={},mode='intro',left,won,items,target,x,tilt=0,music=true,notice,active,anim=0,flipTimer,round=0
function load(k){return new Promise((ok,bad)=>{let im=images[k]=new Image;im.onload=ok;im.onerror=bad;im.src=k+'.webp'})}
const keys=['0','1','2','seat','gift','machine']
let ready=Promise.all(keys.map(load)).then(()=>true,()=>false)
function msg(s,time=1700){clearTimeout(notice);$('note').textContent=s;$('note').hidden=!s;notice=setTimeout(()=>$('note').hidden=true,time)}
const sound=score.effect
function icon(){$('mute').innerHTML='<svg viewBox="0 0 48 48" stroke="#66321c" stroke-width="4" fill="none"><path d="M4 19h9L25 9v30L13 29H4Z '+(music?'M31 16Q40 24 31 32M36 9Q52 24 36 39':'M31 18l12 12m0 -12L31 30')+'"/></svg>';$('mute').ariaLabel=music?'关闭声音':'打开声音'}
icon();$('mute').onclick=()=>{music=score.toggle();icon()}
function txt(str,y,size,X=468,color=B,align='center'){c.fillStyle=color;c.font='bold '+size+'px Lemoon,Arial,sans-serif';c.textAlign=align;c.fillText(str,X,y)}
function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function sprite(i,X,Y,w,r=0,camera=c){camera.save();camera.translate(X,Y);camera.rotate(r);camera.shadowColor='#33150040';camera.shadowBlur=9;camera.shadowOffsetY=7
 if(i>=11)camera.drawImage(images[i===11?'seat':'gift'],-w/2,-w/2,w,w)
 else camera.drawImage(images[Math.floor(i/4)],i%2*432,Math.floor(i%4/2)*432,432,432,-w/2,-w/2,w,w)
 camera.restore()}
const slots=[[5,167,552,172,-9],[9,444,556,183,6],[2,589,555,186,10],[8,155,662,155,-7],[6,273,662,161,7],[4,487,664,168,-7],[10,608,675,172,7],[12,374,637,118,3],[3,153,718,121],[0,280,716,126],[11,444,722,180,-4],[1,608,715,118],[7,304,526,178,-7]]
const nearest=(X,only=false)=>items.filter(p=>!only||p.i!==12).sort((a,b)=>Math.abs(a.x-X)-Math.abs(b.x-X))[0]
function header(){fill(0,0,936,1664,'white');fill(52,34,17,17,B);txt('LEMOON LAND  乐梦之境',54,30,83,B,'left')}
const lever=$('lever'),crane=$('crane'),toys=$('toys')
function rounded(ctx,x,y,w,h,r){
 if(ctx.roundRect)return ctx.roundRect(x,y,w,h,r)
 ctx.moveTo(x+r,y)
 for(const a of [[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y],[x,y,x+w,y]])ctx.arcTo(...a,r)
 ctx.closePath()
}
function prepareControls(){
 if(prepared)return
 const ctx=lever.getContext('2d')
 ctx.scale(2,2);ctx.translate(-902,-718)
 ctx.beginPath();ctx.arc(946,761.5,38.6,0,Math.PI*2)
 rounded(ctx,932,790,28,61,10);ctx.clip()
 ctx.drawImage(images.machine,0,0)
 const trolley=crane.getContext('2d')
 trolley.scale(1.44,1.6);trolley.translate(75,-195)
 drawClaw(trolley,0,0,0)
 prepared=true
}
// Cache a small independent layer per toy. Only transform the old and new picks.
const lift=$('lift'),front=lift.getContext('2d')
function mountToys(home=false){
 toys.classList.toggle('home',home)
 const scale=home?1:1.44
 const layers=items.map(p=>{
  const layer=p.layer=document.createElement('canvas')
  layer.className='friend'
  layer.style.animationDuration=(1.36+(p.i*7%13)*.066)+'s'
  layer.style.animationDelay=(-p.i*.637)+'s'
  const size=Math.ceil(p.w*scale*1.32)
  layer.width=layer.height=size
  Object.assign(layer.style,{
   width:size/936*100+'%',height:size/1664*100+'%',
   left:((home?p.x:center(p))-size/2)/936*100+'%',
   top:((home?p.y:210.52+p.y*1.44)-size/2)/1664*100+'%'
  })
  sprite(p.i,size/2,size/2,p.w*scale,p.r,layer.getContext('2d'))
  return layer
 })
 if(home){
  const wall=document.createElement('canvas')
  wall.width=556;wall.height=370
  Object.assign(wall.style,{left:190/936*100+'%',top:808/1664*100+'%',width:556/936*100+'%',height:370/1664*100+'%'})
  wall.getContext('2d').drawImage(images.machine,82,427,612,303,0,0,556,370)
  layers.unshift(wall)
 }
 toys.replaceChildren(...layers)
 toys.hidden=false
}
const center=p=>(p.x-63)*1.44
function positionClaw(X){
 x=X
 crane.style.transform='translate3d('+((X-108)/216*100)+'%,0,0)'
}
function highlight(p){
 if(p!==target){target.layer.classList.remove('picked');target=p}
 if(!p.layer.classList.contains('picked'))p.layer.classList.add('picked')
}
function beginAim(){
 lineup=ordered(items)
 for(const p of items)p.layer.classList.remove('picked')
 // Blend physical positions with equally spaced stops so overlapping toys
 // remain individually reachable without stalling the moving claw.
 lineup.forEach((p,i)=>p.stop=center(p)*.32+.68*(118+i*700/(lineup.length-1)))
 mode='aim';target=nearest(388,true);x=center(target)
 $('grab').hidden=false
 scene()
}
function drawClaw(c,X,drop,grip){
 const paint=(a,b,w,h,l=a,t=b)=>c.drawImage(images.machine,a,b,w,h,l,t,w,h)
 paint(947,195,87,35,X-43,195)
 c.save();c.beginPath();c.rect(X-11,230,22,50+drop);c.clip()
 for(let y=230;y<281+drop;y+=38)paint(979,230,21,38,X-10,y)
 c.restore()
 c.save();c.translate(X,drop+320)
 for(let dir of [-1,1]){c.save();c.scale(dir,1);c.rotate(-.31*(1-grip));let path=new Path2D('M13 -3 L40 44 Q45 55 13 95')
 c.lineCap='round';c.lineWidth=10;c.strokeStyle='#492e1d';c.stroke(path);c.lineWidth=6;c.strokeStyle='#d0b89c';c.stroke(path);c.lineWidth=2;c.strokeStyle='#fffceb';c.stroke(path);c.restore()}
 c.beginPath();rounded(c,-24,-41,48,54,10);c.clip();paint(963,279,48,54,-24,-41);c.restore()
}
function scene(drop=0,grip=0,carried=null,angle=0,fall=0){
 if(mode==='busy'){
  front.clearRect(0,0,936,1664)
  front.save();front.translate(468-1147*1.44,95);front.scale(1.44,1.6)
  const X=x/1.44+822
  if(carried)sprite(carried.i,X,drop+399+fall,carried.w*.95,angle,front)
  drawClaw(front,X,drop,grip);front.restore()
  return
 }
 $('tip').hidden=!hint||mode!=='aim';header();c.save();c.translate(468-1147*1.44,95);c.scale(1.44,1.6)
 const paint=(a,b,w,h,l=a,t=b)=>c.drawImage(images.machine,a,b,w,h,l,t,w,h)
 paint(822,0,650,981)
 // Extend the clear rail and rear wall behind the travelling carriage.
 let g=c.createLinearGradient(946,0,1038,0);g.addColorStop(0,'#e7caa300');g.addColorStop(.5,'#f3dec1');g.addColorStop(1,'#f3dec100')
 c.save();c.beginPath();c.rect(932,195,109,233);c.clip()
 c.translate(2090,0);c.scale(-1,1);paint(1049,195,109,233);c.restore()
 c.fillStyle=g;c.fillRect(940,264,110,164)
 if(left!==2){let grad=c.createLinearGradient(1063,0,1218,0);grad.addColorStop(0,'#723216');grad.addColorStop(1,'#66290e');c.fillStyle=grad;c.fillRect(1063,801,155,85);txt('0'+left+' / 03',833,27,1141,W);for(let j=0;j<3;j++){if(j<left)paint(1090,842,40,40,1071+j*50,843);else fill(1079+j*50,851,24,24,'#431c0c')}}
 // Clear the fixed handle using the adjacent strip of enamel and rail.
 paint(991,719,85,100,904,719)
 const rim=c.createLinearGradient(930,817,962,838)
 rim.addColorStop(0,'#cec3be');rim.addColorStop(.6,'#fff8ed');rim.addColorStop(1,'#c6b6aa')
 c.fillStyle=rim;c.fillRect(930,818,32,26)
 c.beginPath();c.ellipse(946,844,21,13,0,0,Math.PI*2)
 c.fillStyle='#241610';c.fill()
 c.restore()
 lever.hidden=false
 toys.hidden=false
 lift.hidden=mode!=='busy'
 crane.hidden=mode!=='aim'
 if(mode==='aim'){highlight(target);positionClaw(x)}
}
const wait=n=>new Promise(r=>setTimeout(r,n))
function tween(ms,fn){return new Promise(resolve=>{let t=performance.now();function frame(now){let v=Math.min(1,(now-t)/ms);fn(v*v*(3-2*v));if(v<1)requestAnimationFrame(frame);else resolve()}requestAnimationFrame(frame)})}
async function start(){
 if(!['intro','receipt'].includes(mode))return
 score.start();mode="loading";if(document.fonts)await Promise.race([document.fonts.load("bold 32px Lemoon").catch(()=>{}),wait(1000)]);let slow=setTimeout(()=>msg('正在装入毛绒…',10000),300)
 if(!await ready){msg('连接中断，请轻触重试');clearTimeout(slow);mode='intro';ready=Promise.all(keys.map(load)).then(()=>true,()=>false);return}
 clearTimeout(slow);msg('');$('actions').hidden=$('cover').hidden=$('go').hidden=true;$('mute').hidden=false
 if(!images.printer)load('printer').catch(()=>{delete images.printer})
 prepareControls();left=3;plan=planRound();hint=true;won=[];x=468;tilt=0;active=null
 let ids=slots.map(p=>p[0]);if(round++){for(let group of [[0,1,2,12],[3,4,5,6],[8,9,11]])for(let j=group.length-1;j>0;j--){let a=group[j],b=group[Math.floor(Math.random()*(j+1))];[ids[a],ids[b]]=[ids[b],ids[a]]}}
 items=slots.map(([i,x,y,w,r],j)=>({i:ids[j],x,y:y-w/2,w,r:(r||0)*Math.PI/180}))
 mountToys();beginAim();sound(520);setTimeout(()=>sound(780),140)
}
$('go').onclick=$('again').onclick=start
function coords(e){let b=active?.rect||canvas.getBoundingClientRect();return [(e.clientX-b.left)*936/b.width,(e.clientY-b.top)*1664/b.height]}
function select(p){
 highlight(p);positionClaw(center(p));$('tip').hidden=!hint
}
function step(d){
 const p=lineup[lineup.indexOf(target)+d]
 if(p)select(p)
}
function glide(value){
 const pos=Math.min(lineup[lineup.length-1].stop,Math.max(lineup[0].stop,value))
 const p=lineup.reduce((best,t)=>Math.abs(t.stop-pos)<Math.abs(best.stop-pos)?t:best)
 if(target!==p){highlight(p);active.changed=true}
 active.pos=pos
 // Keep the original pickup point at rest and ease into the travel lane.
 const offset=active.offset*Math.max(0,1-Math.abs(pos-active.origin)/Math.max(100,Math.abs(active.offset)*1.5))
 positionClaw(pos+offset)
}
function drive(now){
 if(!active?.joy||mode!=='aim')return
 const dt=Math.min(34,Math.max(0,now-active.last))
 active.last=now
 const strength=Math.abs(tilt)
 if(strength<.08){anim=0;return}
 glide(active.pos+Math.sign(tilt)*(130+675*strength)*dt/1000)
 const edge=tilt>0?lineup[lineup.length-1]:lineup[0]
 anim=active.pos===edge.stop?0:requestAnimationFrame(drive)
}
function steer(delta){
 tilt=Math.max(-1,Math.min(1,delta/90))
 lever.style.transform='rotate('+(tilt*23)+'deg)'
 if(Math.abs(tilt)<.08)return
 active.dir=Math.sign(tilt)
 if(!anim){active.last=performance.now();anim=requestAnimationFrame(drive)}
}
function hit(X,Y){
 let a=X/1.44+63,b=(Y-95-72.2*1.6)/1.44
 let distance=o=>Math.hypot(o.x-a,o.y-b)
 return items.filter(o=>distance(o)<o.w*.55).sort((u,v)=>distance(u)-distance(v))[0]
}
canvas.onpointerdown=e=>{
 if(mode==='show'){card();return}
 if(mode!=='aim'||active)return
 let [X,Y]=coords(e);if(Y<395||Y>1535)return
 msg('');try{canvas.setPointerCapture(e.pointerId)}catch{};active={id:e.pointerId,X,Y,joy:Y>1235,dir:0,pos:target.stop,origin:target.stop,offset:x-target.stop,changed:false,rect:canvas.getBoundingClientRect()}
 if(active.joy)steer(X-178)
}
canvas.onpointermove=e=>{
 if(active?.id!==e.pointerId||mode!=='aim')return
 let [X,Y]=coords(e)
 if(active.joy){steer(X-178);return}
 if(Math.hypot(X-active.X,Y-active.Y)>22)active.drag=true
 if(active.drag){active.offset=0;glide(X)}
}
canvas.onpointerup=e=>{
 if(active?.id!==e.pointerId)return
 if(active.joy&&!active.changed&&active.dir)step(active.dir)
 if(!active.joy&&!active.drag&&mode==='aim'){
  let p=hit(active.X,active.Y)
  if(p){hint=false;select(p);sound(390);msg(tap[p.i])}
  else select(nearest(active.X/1.44+63))
 }
 release()
}
function release(){
 cancelAnimationFrame(anim);anim=0;active=null;tilt=0
 lever.style.transform='rotate(0deg)'
 if(mode==='aim')positionClaw(center(target))
}
window.addEventListener('blur',release)
window.addEventListener('resize',()=>{if(active)release()})
canvas.onpointercancel=canvas.onlostpointercapture=()=>{if(active)release()}
document.onkeydown=e=>{if(mode==='aim'&&e.key.startsWith('Arrow')){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}if(mode==='aim'&&e.code==='Space'){e.preventDefault();grab()}if(e.key==='Escape'&&mode==='card')closeCard()}
$('grab').onclick=grab
async function grab(){
 if(mode!=='aim')return
 release();target.layer.classList.remove('picked');msg('');mode='lower';$('grab').hidden=true
 let plush=won.filter(i=>i!==12).length,near=nearest(x/1.44+63,true)
 let res=outcome(left,won,target.i,near.i,plan)
 let p=target=items.find(o=>o.i===res.item),old=x;left--
 if(res.success){
  const im=new Image
  im.src=p.i===12?'photo.webp':'p'+pages[p.i]+'.webp'
  if(p.i===12)$('back').src='p5.webp'
 }
 if(left===0&&plush===0&&Math.abs(x-(p.x-63)*1.44)>1)msg('最后一抓，帮你对准毛绒！',1100)
 sound('press');scene();lift.hidden=false;mode='busy';await tween(330,v=>{x=old+((p.x-63)*1.44-old)*v;scene()})
 let depth=Math.max(25,72.2+p.y*.9-399)
 await tween(680,v=>scene(depth*v));sound('close')
 await tween(240,v=>scene(depth,v))
 p.layer.hidden=true;await tween(760,v=>scene(depth*(1-v),1,p,Math.sin(v*6)*.1))
 if(!res.success){
 sound('miss');await tween(440,v=>scene(0,1-v,p,v*.12,depth*v)) 
 await tween(300,v=>scene(0,0,p,p.r,depth-Math.sin(v*Math.PI)*12));p.layer.hidden=false;scene()
 msg(miss[p.i]);await wait(1400);next();return}
 p.layer.remove();won.push(p.i);items=items.filter(o=>o!==p);old=x
 await tween(500,v=>{x=old+(468-old)*v;scene(0,1,p,Math.sin(v*5)*.1)})
 await tween(410,v=>scene(0,1-v,p,0,270*v));sound('catch')
 msg("");await tween(360,v=>show(p.i,.72+.28*v));mode="show"
 flipTimer=setTimeout(card,p.i===12?1450:2500)
}
function show(i,k){toys.hidden=lift.hidden=true;lever.hidden=true;header();txt(i===12?'咦？这不是毛绒…':'抓到你啦！',233,74);txt(en[i].toUpperCase(),306,34)
 sprite(i,469,785,(i===12?530:735)*k);txt(names[i],1288,62);txt('「'+win[i]+'」',1400,Math.min(36,846/(win[i].length+2)));for(let j=0;j<3;j++)fill(428+32*j,1510,16,16,B)}
function card(){
 if(mode!=='show')return;clearTimeout(flipTimer);mode='card'
 let i=target.i,gift=i===12
 $('front').src=gift?'photo.webp':'p'+pages[i]+'.webp';$('front').alt=gift?'创始人余月':names[i]+'产品介绍'
 $('caption').innerHTML=(gift?'乐梦之境创始人 · 余月':'抓到你啦！')+'<span>'+win[i]+'</span>'
 $('overlay').hidden=false;$('flip').className=''
 if(gift)flipTimer=setTimeout(()=>$('flip').className='turn',2500)
}
$('flip').onclick=()=>{if(target.i===12){clearTimeout(flipTimer);$('flip').classList.toggle('turn')}}
$('overlay').onclick=e=>{if(e.target===$('overlay')||e.target===$('close'))closeCard()}
function closeCard(){if(mode!=='card')return;clearTimeout(flipTimer);$('overlay').hidden=true;$('flip').className='';next()}
function next(){msg('');if(!left){receipt();return}
 $('mute').hidden=$('grab').hidden=false;beginAim()
 if(left===1&&!won.some(i=>i!==12))msg('最后一抓，选一只喜欢的毛绒吧！')

}
function receipt(){toys.hidden=lift.hidden=true;
 lever.hidden=true;mode='receipt';fill(0,0,936,1664,'white');if(images.printer?.naturalWidth)c.drawImage(images.printer,0,0,936,1500)
 txt('LEMOON LAND',220,45);txt('乐梦之境 · 快乐收据',280,37);txt('DREAM STORE RECEIPT',324,22)
 for(let y of [369,642,985])for(let j=222;j<710;j+=20)fill(j,y,11,2,B)
 let pp=won.filter(i=>i!==12)
 ;['今日抓取次数','收获毛绒数量','获得拥抱额度','消耗烦恼'].forEach((s,i)=>{txt(s,430+i*54,30,225,B,'left');txt(['03','0'+pp.length,'∞','100%'][i],430+i*54,33,707,B,'right')})
 pp.forEach((i,j)=>{let X=pp.length===1?468:340+j*256;sprite(i,X,770,206);txt(names[i]+' × 1',910,Math.min(27,228/(names[i].length+3)),X)})
 if(won.includes(12))txt('隐藏款 · 创始人余月  × 1',961,25)
 txt('合计：一整天的快乐',1065,40);txt('PAYMENT： GOOD MOOD',1116,25);txt('今日快乐已到账，恕不退换。',1190,28);txt('THANK YOU FOR PLAYING！',1236,24)
 for(let i=287;i<647;i+=4+Math.random()*6)fill(i,1290,2+Math.random()*3,52,B)
 let paper=document.createElement('canvas');paper.width=936;paper.height=1500;paper.getContext('2d').drawImage(canvas,0,0)
 $('poster').src=paper.toDataURL();$('actions').hidden=false;sound(245,.4)
}
$('save').onclick=()=>{let a=document.createElement('a');a.href=$('poster').src;a.download='乐梦之境-快乐收据.png';a.click();msg('也可以长按小票保存图片',2200)}

ready.then(ok=>{
 if(!ok||mode!=='intro')return
 items=[[5,266,944,136,-9],[9,511,947,142,6],[2,622,942,149,10],[8,253,1049,132,-7],[6,360,1055,134,7],[4,566,1054,138,-7],[10,663,1059,140,7],[12,457,1042,110,3],[3,251,1119,107,0],[0,370,1116,106,0],[11,522,1101,148,-4],[1,671,1117,104,0],[7,393,915,158,-7]].map(([i,x,y,w,r])=>({i,x,y,w,r:(r||0)*Math.PI/180}))
 mountToys(true)
})
