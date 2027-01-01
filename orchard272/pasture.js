'use strict'
// Foot coordinates live only for this visit. The stall and the coop stay put.
const henSpot=[444,240,'암탉','hen']
const pasture={}
resetPasture()
function resetPasture(){
 for(const [id,x,y,spot] of [['mare',324,304,stops[2]],['hen',444,240,henSpot]]){
  pasture[id]={id,x,y,spot,homeX:x,homeY:y,face:1,age:0,phase:0,speed:0,wait:0,linger:0,
   near:false,coming:false,lean:0,heart:0,ready:true,turn:0,contact:0}
  animalSpot(pasture[id])
 }
}
function animalSpot(a){
 a.spot[0]=a.x+(a.id==='mare'?a.face*21:0)
 a.spot[1]=a.y+3
}
function animalAt(x,y){
 const {mare,hen}=pasture
 if(Math.abs(x-hen.x)<18&&Math.abs(y-hen.y+13)<19)return henSpot
 if(Math.abs(x-mare.x)<35&&y>=mare.y-55&&y<=mare.y+5)return stops[2]
}
function tickPasture(dt,step){
 if(!dt||dreaming()||document.hidden)return
 const l=life()
 for(const a of [pasture.mare,pasture.hen]){
  const horse=a.id==='mare',trust=l.pets?.[a.id]?.trust||0
  const range=(horse?119:105)+trust*7
  const homeDistance=dist(s.x,s.y,a.homeX,a.homeY)
  const gap=dist(s.x,s.y,a.x,a.y)
  const still=step<dt*8&&!path.length&&!pending
  a.age+=dt;a.heart=Math.max(0,a.heart-dt);a.turn=Math.max(0,a.turn-dt)
  // A selected animal waits while Anne walks to the tapped position.
  if(pending===a.spot){a.speed=0;continue}
  const visible=homeDistance<range&&s.y>(horse?253:222)&&s.x>(horse?190:326)
  a.wait=visible&&still?a.wait+dt:0
  if(a.wait>1.12-trust*.12){a.coming=true;a.linger=1.1+trust*.26}
  if(!still||!visible)a.linger=Math.max(0,a.linger-dt)
  if(a.linger<=0||homeDistance>range+22)a.coming=false
  if(homeDistance>range+15||gap>92)a.ready=true
  let side=s.x>=a.x?1:-1
  // Leave space for Anne's silhouette even when she is up against the yard edge.
  if(s.x<(horse?278:359))side=-1
  if(s.x>(horse?405:464))side=1
  const reach=horse?44:21
  let x=a.homeX,y=a.homeY
  if(a.coming){
   x=s.x-side*reach
   y=s.y+(horse?1:-1)
   if(horse){
    x=cap(x,246,393);y=cap(y,267,402)
   }else{
    x=cap(x,341,480);y=cap(y,x<427?246:232,319)
   }
   // Keep the animals from walking into each other or standing on a resident.
   const neighbors=horse?residents:[...residents,[pasture.mare.x,pasture.mare.y]]
   for(const other of neighbors){
    if(Math.abs(x-other[0])<(horse?43:34)&&Math.abs(y-other[1])<21)
     y=other[1]+(y>=other[1]?24:-24)
   }
   y=horse?cap(y,267,402):cap(y,Math.min(x,a.x)<427?246:232,319)
   if(!horse&&Math.abs(x-pasture.mare.x)<42&&Math.abs(y-pasture.mare.y)<22){
    x=cap(s.x+side*reach,341,480)
    side=x<s.x?1:-1
   }
  }
  // The raised well roof starts well above its ground collision footprint.
  if(!horse&&x>411&&x<470&&y>292)y=292
  const distance=dist(x,y,a.x,a.y)
  const dir=a.coming&&Math.abs(x-a.x)<10?side:Math.sign(x-a.x)
  if(dir&&a.face!==dir&&!a.turn&&(a.coming?Math.abs(s.x-a.x)>9:Math.abs(x-a.x)>5)){
   a.face=dir;a.turn=.42
  }
  const stride=horse?33:16
  const speed=horse?29+trust*1.5:48+trust*2
  const pause=!horse&&distance>14&&a.age%1.25<.22
  const desired=distance<2||pause?0:Math.min(speed,distance*4)
  a.speed+=(desired-a.speed)*(1-Math.exp(-dt*(horse?8:16)))
  const advance=Math.min(distance,a.speed*dt)
  if(advance>.001){
   a.x+=(x-a.x)*advance/distance;a.y+=(y-a.y)*advance/distance
   a.phase=(a.phase+advance/stride)%1
  }
  a.contact=Math.max(0,a.contact-dt)
  if(drag?.pet===a&&a.near&&performance.now()-drag.start>320&&!drag.patted){
   drag.patted=true
   pasture.mare.contact=pasture.hen.contact=0
   a.contact=2.1;a.heart=1.45
   turnTo(a.x<s.x?3:1)
   if(s.effects)chime(horse?470:770)
   if(horse&&finishMareWish())toast('날 기억했구나! · 주머니 속 당근')
   if(!l.pats?.[a.id]){
    l.pats??={}
    l.pats[a.id]=l.day
    l.log.unshift(l.day+'일째 · '+(horse?'손을 내밀자 암말이 코끝을 가만히 기댔다.':'암탉이 내 구두 곁에 몸을 폭 묻었다.'))
    l.log.length=Math.min(24,l.log.length);save()
   }
  }
  const close=a.coming&&still&&a.speed<6&&Math.abs(a.y-s.y)<(horse?21:17)
    &&Math.abs(a.x-s.x)<reach+7&&Math.abs(a.x-s.x)>reach-11
  a.near=close
  a.lean+=((close?1:0)-a.lean)*(1-Math.exp(-dt*3.8))
  if(close&&a.ready){
   a.ready=false;a.heart=1.45
   if(!pasture.hen.contact&&!pasture.mare.contact&&(horse||!pasture.mare.near))turnTo(a.x<s.x?3:1)
   if(!l.welcomed?.[a.id]){
    l.welcomed??={}
    l.welcomed[a.id]=l.day
    familyFact(horse?0:1,horse?'mareHello':'henHello')
    save()
   }
  }
  if(!horse&&trust>=4){
   const chick=a.chick??={x:a.x+16,y:a.y+5}
   const x=a.x-a.face*19,y=a.y-4
   const gap=dist(x,y,chick.x,chick.y)
   const follow=Math.min(gap,dt*59)
   if(follow>0){
    chick.x+=(x-chick.x)*follow/gap
    chick.y+=(y-chick.y)*follow/gap
   }
  }
  animalSpot(a)
 }
}
function helloHeart(a,x,y){
 if(a.heart<=0||reduced.matches)return
 const k=1-a.heart/1.45
 c.save();c.globalAlpha=Math.min(1,k*6,(1-k)*4)
 y-=Math.round(k*13)
 for(let i=0;i<5;i++)box(x-4+i,y+i,9-2*i,1,'#bf4240')
 for(const side of [-1,1])oval(x+side*2,y-1,2,2,'#e96a59')
 box(x-3,y-2,2,1,'#ffe3bc');c.restore()
}
const poultrySprites=[]
function drawChick(){
 const a=pasture.hen,young=a.chick
 if(!young||!$('plumeArt').naturalWidth)return
 if(!poultrySprites[12])poultrySprites[12]=cutArt('plumeArt',animalCuts[12],12,13)
 const hop=!reduced.matches&&dist(a.x-a.face*19,a.y-4,young.x,young.y)>1?Math.abs(Math.sin(a.age*14))*2:0
 oval(0,0,5,1,shadow)
 if(young.x>a.x)c.scale(-1,1)
 stamp(poultrySprites[12],-6,-13-hop)
}
function drawHen(){
 const a=pasture.hen,walking=a.speed>7&&!reduced.matches
 const cuddle=a.near&&a.contact>0
 const peck=!cuddle&&!walking&&!reduced.matches&&a.age%(a.near?2.8:5.4)<.48
 const index=walking?Math.floor(a.phase*4)%2:peck?2:0
 if(!poultrySprites[index]&&$('flockArt').naturalWidth){
  const [x,y,w,h]=animalCuts[index]
  poultrySprites[index]=cutArt('flockArt',[x,y,w,h],Math.round(w*.078),Math.round(h*.078))
 }
 const img=poultrySprites[index]||homeTile(0,29)
 oval(0,0,10,3,shadow)
 c.scale(a.face,1)
 const dip=cuddle?Math.round(4*Math.min(1,a.contact*3,(2.1-a.contact)*5)):0
 c.drawImage(img,-Math.round(img.width/2),-img.height+dip-(walking&&index?1:0),img.width,img.height-dip)
 helloHeart(a,4,-34)
}
// Use the same chestnut as the carriage. Rotate her neck around the shoulder,
// and let four offset stance phases hold each hoof still during contact.
function drawMare(){
 const a=pasture.mare
 const gait=reduced.matches?0:Math.min(1,a.speed/25)
 const t=reduced.matches?0:a.age
 const lift=Math.round(.55*Math.sin(t*2.1)+gait*.75*Math.sin(a.phase*4*pi))
 oval(0,0,30,5,shadow)
 c.scale(a.face,1)
 c.translate(-36,-55)
 function leg(front,far,offset){
  const phase=(a.phase+offset)%1
  const swing=phase>.59?(phase-.59)/.41:0
  const reach=phase<.59?.5-phase/.59:-.5*Math.cos(pi*swing)
  const thigh=front?47:22
  const hip=thigh+(far?-2:1)
  const hoof=thigh+(far?-4:3)+gait*reach*19
  const floor=54-(far?1:0)-gait*Math.sin(swing*pi)*5
  const knee=(hoof+hip)/2+(front?0:-4)+gait*Math.sin(pi*swing)*(front?4:-2)
  const joint=42+lift
  const edge=far?'#4c2a1f':'#5d301e'
  const fur=far?'#73341f':'#974523'
  const sock=far?'#b69072':'#e8c6a1'
  function stroke(x,y,u,v,color,w){line(x-w/2,y-w/2,u-w/2,v-w/2,color,w)}
  stroke(hip,32+lift,knee,joint,edge,6)
  stroke(knee,joint,hoof,floor-2,edge,4)
  stroke(hip,32+lift,knee,joint,fur,4)
  stroke(knee,joint,hoof,floor-2,sock,3)
  stroke(hoof-1,floor-2,hoof+2,floor-1,'#513226',3)
  box(hoof,floor-2,2,1,'#906c53')
 }
 leg(false,true,.5);leg(true,true,.25)
 leg(false,false,0);leg(true,false,.75)
 const img=ponies[0]
 c.translate(0,lift)
 c.save()
 c.beginPath();c.moveTo(0,16);c.lineTo(38,16);c.lineTo(55,25)
 c.lineTo(53,34);c.lineTo(48,37);c.lineTo(29,35);c.lineTo(15,35)
 c.lineTo(7,49);c.lineTo(0,49);c.closePath();c.clip()
 stamp(img,0,0);c.restore()
 c.save()
 const grazing=!a.coming&&!reduced.matches&&a.speed<1?easeShot(Math.sin(t*.72-1)*1.2):0
 const nod=reduced.matches?0:Math.sin(t*2.35)*.025+Math.sin(2*pi*a.phase)*.05*gait+.68*grazing
 const nuzzle=a.near&&!reduced.matches&&a.contact>0?Math.sin(a.contact*pi/2.1):0
 c.translate(44+nuzzle*2,26);c.rotate(.05+a.lean*.41+nod+nuzzle*.08);c.translate(-44,-26)
 c.beginPath();c.moveTo(34,0);c.lineTo(72,0);c.lineTo(72,29)
 c.lineTo(43,29);c.lineTo(34,21);c.closePath();c.clip()
 stamp(img,0,0)
 if(nuzzle>.24||(!reduced.matches&&t%5.2<.14)){
  box(61,8,3,2,'#9c5831');box(61,10,3,1,'#3c201f')
 }
 c.restore()
 helloHeart(a,62,-5)
}
