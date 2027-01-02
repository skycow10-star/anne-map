'use strict'
// Targets stay stable while Anne approaches. Only the picked IDs live in the save.
const wildSites={
 farm:[[[160,510],[204,468],[154,548]],[[321,578],[283,595],[402,500]],[[588,382],[553,417],[630,314]],[[809,502],[797,560],[835,458]]],
 town:[[[1643,584],[1824,560],[1668,637]],[[1843,695],[1746,726],[1836,787]],[[1232,612],[1255,698],[1260,553]],[[525,690],[612,606],[479,626]],[[400,402],[541,335],[367,393]],[[95,1405],[129,1210],[514,1152]]]
}
const wildCache={}
function wildflowers(zone){
 const l=life()
 if(s.quest||dreaming())return []
 if(wildCache[zone]?.day!==l.day){
  const sites=wildSites[zone].map((set,i)=>{
   const [x,y]=set[(l.day-1+i)%set.length]
   return [x,y,'데이지 따기','wild',zone+i]
  })
  wildCache[zone]={day:l.day,sites}
 }
 return wildCache[zone].sites.filter(t=>!l.done.includes('bloom'+t[4]))
}
function flowerHit(zone,x,y){
 return wildflowers(zone).find(t=>Math.abs(t[0]-x)<17&&Math.abs(t[1]-12-y)<20)
}
function fieldDaisies(x,y){
 oval(x,y,11,3,'#36563163')
 for(const [dx,h] of [[-8,13],[8,15],[0,22]]){
  const u=x+dx,v=y-h
  line(x,y,u,v,'#315637',2)
  oval(x+dx*.55-3,y-5,4,2,'#528739')
  line(x+dx*.55-5,y-6,x+dx*.55-1,y-5,'#c1d663')
  for(let j=0;j<7;j++){
   const a=j*2*pi/7,b=u+Math.cos(a)*4,d=v+Math.sin(a)*3.5
   oval(b,d+1,2,2,'#837b5b')
   oval(b,d,2,2,j%2?'#fffef5':'#ffeecf')
  }
  oval(u,v,2,2,'#ed991f');box(u-1,v-1,2,1,'#fff78c')
 }
}
// Harvest is credited once. The pose only follows a stationary Anne in that scene.
let gatherGesture
function harvestBend(){
 if(reduced.matches)return 0
 let u=0
 if(chore?.doing&&chore.task==='pick')u=chore.age/.82
 else if(gatherGesture){
  const q=gatherGesture
  if(moving||s.face!==q.face||s.room||s.quest||!!s.returnTo!==q.farm||dist(s.x,s.y,q.x,q.y)>1||elapsed-q.start>=.78){gatherGesture=null;return 0}
  u=(elapsed-q.start)/.78
 }
 return u<.45?easeShot(u/.45):u<.56?1:1-easeShot((u-.56)/.44)
}
let fieldEffect
function fieldResult(x,y,item,n=1){
 fieldEffect={x,y,item,n,start:elapsed,scene:s.returnTo?'farm':'town'}
 chime(760);save();update()
}
function drawFieldResult(){
 const f=fieldEffect
 if(!f||f.scene!==(s.returnTo?'farm':'town'))return
 const delay=f.item==='daisy'&&!reduced.matches?.4:0
 if(elapsed-f.start<delay){
  const bend=harvestBend()
  fieldDaisies(f.x,f.y+11-2*bend);return
 }
 const t=(elapsed-f.start-delay)/1.45
 if(t<0||t>=1||dist(f.x,f.y,s.x,s.y)>128)return
 c.save()
 c.globalAlpha=Math.min(1,(1-t)*4)
 const u=reduced.matches?1:Math.min(1,t*2.5)
 const x=f.x+(s.x-f.x)*u,y=f.y+(s.y-73-f.y)*u-26*Math.sin(pi*u)
 if(f.item==='daisy'){
  c.save();c.translate(x,y);c.scale(.7,.7);fieldDaisies(0,0);c.restore()
 }
 if(f.item==='egg'){oval(x,y,5,7,'#bd8353');oval(x,y-1,4,6,'#fff1cb');oval(x-1,y-3,2,2,'#fff')}
 if(f.item==='orchardApple')c.drawImage($('pollenArt'),653,635,500,545,x-10,y-10,20,20)
 c.fillStyle='#fff7d9';c.strokeStyle='#493224';c.lineWidth=3;c.font='bold 12px Menu'
 c.strokeText('+'+f.n,x+10,y);c.fillText('+'+f.n,x+10,y)
 c.restore()
}
function pickDaisy(t){
 const l=life(),key=t===stops[6]?'daisy':'bloom'+t[4]
 if(l.done.includes(key))return
 stop();turnTo(t[0]<s.x?3:1)
 gatherGesture={x:s.x,y:s.y,start:elapsed,face:s.face,farm:!!s.returnTo}
 pack('daisy')
 record(key,'들판에서 데이지를 한 송이 꺾었다.')
 fieldResult(t[0],t[1]-11,'daisy')
 if(inTown()&&l.together&&!s.quest)weaveDaisies()
}
function nestCount(){return life().nestEggs??Number(!!life().eggReady)}
function collectEgg(){
 const l=life(),n=nestCount()
 if(!n)return
 l.nestEggs=n-1;l.eggReady=n>1
 pack('egg');turnTo(2)
 if(!l.eggReady)record('egg','둥지에서 따뜻한 달걀을 챙겼다.')
 fieldResult(360,226,'egg')
}
function petOnMap(a){
 const horse=a.id==='mare',l=life()
 pasture.mare.contact=pasture.hen.contact=0
 a.contact=2.1;a.heart=1.45
 turnTo(a.x<s.x?3:1)
 chime(horse?470:770)
 l.pats??={};l.pats[a.id]=l.day
 if(horse){
  remember('horse')
  animalBond('mare','nuzzle',animalName('mare')+'의 볼을 쓰다듬었다.')
  if(finishMareWish())toast('내 발소리를 기억했구나!')
 }
 save()
}
function handCarrot(){
 const l=life(),a=pasture.mare
 if(!s.returnTo||focus!==a.spot||!l.bag.carrot||l.done.includes('feed')||!talk.hidden)return
 stop();turnTo(a.x<s.x?3:1)
 l.bag.carrot--;l.friends[0]++;a.contact=2.1;a.heart=1.45;a.snack=a.age
 remember('horse');animalBond('mare','feed','내가 기른 당근을 '+animalName('mare')+'에게 건넸다.')
 chime(510);update()
}
function coopOnMap(t){
 const l=life(),a=pasture.hen
 if(t===stops[8]&&nestCount())return collectEgg()
 if(l.done.includes('hen'))return petOnMap(a)
 if(t===stops[8]&&dist(s.x,s.y,...a.spot)>34)return approach(a.spot)
 turnTo(a.x<s.x?3:1)
 if(!l.done.includes('grain')){
  a.grain=a.age
  record('grain','암탉 앞에 모이를 한 줌 뿌렸다.')
  chime(640)
 }else{
  record('drink','암탉의 물그릇을 채웠다.')
  if(animalData('hen').trust>=1)record('henBonus','암탉이 모이를 남김없이 먹었다.')
  animalBond('hen','hen',animalName('hen')+'에게 모이와 물을 주었다.')
  a.heart=1.45;chime(810)
 }
 update()
}
function henAction(t){
 const l=life()
 return t===stops[8]&&nestCount()?'달걀 줍기 · '+nestCount():!l.done.includes('grain')?'모이 주기':!l.done.includes('drink')?'물 주기':'암탉 쓰다듬기'
}
function drawFeed(){
 const a=pasture.hen
 if(a.age-a.grain<2){
  const t=Math.min(1,(a.age-a.grain)*2)
  for(let i=0;i<12;i++){
   const x=a.x+a.face*(10+i%4*3),y=a.y-3+(i*7)%6-(1-t)*13
   box(x,y,2,2,'#9d5025');box(x,y,2,1,'#ffdf68')
  }
 }
 const m=pasture.mare,k=m.age-m.snack
 if(k>=0&&k<1.45){
  const t=reduced.matches?1:Math.min(1,k*2.5)
  const x=s.x+(m.x+m.face*27-s.x)*t,y=s.y-32+(m.y-s.y+12)*t
  wrap(x,y,()=>{c.scale(m.face,1);c.globalAlpha=Math.min(1,(1.45-k)*3)
   line(-10,-3,-5,0,'#40803e',3);line(-11,2,-6,0,'#82ac44',2)
   for(let i=0;i<12;i++){const r=Math.floor((12-i)/4);box(i-6,-r,1,r*2+1,'#e57822');box(i-6,-r,1,1,'#ffca6c')}
  })
 }
}
