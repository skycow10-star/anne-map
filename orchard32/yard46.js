'use strict'
// Only encounters and keepsakes go in the save. Positions and gestures belong to this visit.
const yard46=()=>diary().yard46??={days:{},kept:{},greeted:{}}
const quiet46=()=>here44()&&talk.hidden&&!document.hidden&&!film&&!journal.open&&!playBox.open&&!tree41.open&&!$('offer').open&&!breeze40
const tracks46=[]
let delayedSteps46=false
const find46=[458,283,'풀잎 사이 살피기','henFind46']
function waiting46(){
 const y=yard46()
 return y.find?.day===life().day&&!y.kept[y.find.kind]
}
function remember46(key,note){
 const y=yard46()
 if(y.days[key])return
 y.days[key]=life().day
 jot40(note)
}
const priorBond46=animalBond
animalBond=function(id,key,entry){
 const ok=priorBond46(id,key,entry)
 if(!ok||!here44())return ok
 const y=yard46(),day=life().day
 if(id==='mare'&&key==='feed'){
  y.treat=field44().snack
  y.days.treat=day
 }
 if(id==='hen'&&key==='hen'){
  const hen=pasture.hen
  hen.grain=hen.age
  // The second visit already sets up the rescue. Leave room for that clue.
  if(field44().care!==2&&!field44().lost){
   const left=['plume','button'].filter(k=>!y.kept[k])
   if(left.length&&(field44().care===1||rainToday()||Math.random()<.6)){
    const kind=left[Math.floor(Math.random()*left.length)]
    y.find={day,kind}
    hen.scratch46=hen.age
    toast(kind==='plume'?'어머, 닭장 오른쪽 풀잎에 깃털이 걸렸어.':'암탉이 뭘 파냈지? 닭장 오른쪽 풀이 들썩여.')
   }
  }
 }
 save()
 return ok
}
const spots46=spots44
spots44=()=>waiting46()?[find46,...spots46()]:spots46()
const target46=farmTarget
farmTarget=function(x,y){
 if(here44()&&waiting46()&&animalAt(x,y)&&dist(x,y,find46[0],find46[1]-5)>11)return animalAt(x,y)
 return target46(x,y)
}
const act46=farmAction
farmAction=function(t,skip){
 if(t!==find46)return act46(t,skip)
 if(!here44()||!waiting46())return
 const y=yard46(),kind=y.find.kind
 y.kept[kind]=life().day
 gatherGesture={x:s.x,y:s.y,start:elapsed,face:s.face,farm:true}
 remember46(kind,kind==='plume'?'암탉이 남긴 깃털을 일기장에 끼워 두었다.':'암탉이 파낸 황동 단추를 깨끗이 닦아 두었다.')
 chime(750);update()
 toast(kind==='plume'?'일기장을 펼 때마다 간지럽겠는걸!':'작은 금화인 줄 알았는데 단추였어!')
}
const tickBefore46=tickPasture
tickPasture=function(dt,step){
 const h=pasture.hen,m=pasture.mare,wasLost=field44().lost
 // The old trust-based following movement should not pull against the chick.
 const young=h.chick
 const x0=young?.x,y0=young?.y
 tickBefore46(dt,step)
 if(dt<=0||!quiet46())return
 const y=yard46(),d=life().day
 if(wasLost&&field44().rescued)remember46('rescue','병아리가 내 구두 뒤에 딱 붙어서 닭장까지 왔다.')
 const resting=!pending&&!path.length&&step<dt*8&&!drag&&!chore
 // The mare waits for stillness. She recognises a familiar visitor sooner.
 const close=resting&&m.near&&!m.contact
 m.still46=close?(m.still46||0)+dt:0
 if(close&&$('toast').hidden&&!h.contact&&m.still46>(y.days.treat?1.1:2.2)&&y.nudge!==d){
  y.nudge=d;m.contact=2.1;m.heart=1.45
  const butterfly=!rainToday()&&weather(d)!=='이슬'&&!y.days.wing&&(d===2||Math.random()<.45)
  if(butterfly){
   m.wing46=m.age
   remember46('wing','밤색 암말의 코에 나비가 내려앉았다. 둘이 똑같이 숨을 참았다.')
   toast('쉿, 네 코에 나비가 앉았어.')
  }else if(rainToday()&&!y.days.rain){
   remember46('rain','빗소리에 귀를 기울이다가 따뜻한 콧김에 손을 녹였다.')
   toast('네 콧김이 작은 난로 같아.')
  }else if(!y.days.nose){
   remember46('nose','가만히 기다리니 암말이 먼저 손바닥에 코를 댔다.')
   toast('가만히 있으면 네가 먼저 인사하러 오는구나.')
  }else if(y.days.treat<d&&!y.days.pocket){
   remember46('pocket','암말이 간식을 넣어 두던 주머니를 기억했다.')
   toast('그 주머니에 '+name40(y.treat)+' 냄새가 아직 나니?')
  }
  save()
 }
 if(!field44().rescued||!h.chick)return
 if(delayedSteps46){
  if(y.days.steps!==d||dist(s.x,s.y,h.chick.x,h.chick.y)>48)delayedSteps46=false
  else if($('toast').hidden){
   delayedSteps46=false
   toast('한 걸음, 두 걸음…… 나랑 보폭을 맞추고 있어!')
  }
 }
 const a=h.chick
 if(young===a){a.x=x0;a.y=y0}
 const home=dist(s.x,s.y,h.x,h.y)
 // Stay on the clear strip below the coop, away from the well and the stall.
 const safe=s.y>=247&&s.y<320&&s.x>=343&&s.x<=472&&!(s.x>410&&s.y>292)
 const slow=motion.run<.35
 const follow=safe&&home<86&&slow&&dist(a.x,a.y,s.x,s.y)<88
 const tx=follow?s.x:h.x-h.face*17,ty=follow?s.y:h.y+4
 const gap=dist(a.x,a.y,tx,ty)
 const travel=Math.min(Math.max(0,gap-(follow?14:1)),dt*(follow?65:52))
 a.hopping46=travel>.01
 if(travel>0){
  a.x+=(tx-a.x)*travel/gap;a.y+=(ty-a.y)*travel/gap
  if(Math.abs(tx-a.x)>1)a.left46=tx<a.x
  a.stride46=(a.stride46||0)+travel
  if(follow&&step>.001){
   a.walk46=(a.walk46||0)+travel
   if(a.walk46>18&&!y.days.steps&&!wasLost){
    remember46('steps','구두 한 걸음에 노란 발 세 걸음. 병아리와 산책했다.')
    delayedSteps46=true
   }
   if(!reduced.matches&&a.stride46-(a.last46||0)>6){
    a.last46=a.stride46
    tracks46.push({x:a.x,y:a.y,t:elapsed})
    if(tracks46.length>8)tracks46.shift()
   }
  }
 }
}
const chickBefore46=drawChick
drawChick=function(){
 const a=pasture.hen.chick
 if(!field44().rescued||!a||!art44.naturalWidth)return chickBefore46()
 const hop=reduced.matches||!a.hopping46?0:Math.abs(Math.sin((a.stride46||0)*.32))*1.7
 oval(0,0,6,2,shadow)
 picture44(14,0,1-hop,18,17,a.left46)
}

// A greeting can hint at yesterday's event. Only a finished conversation consumes it.
const stories46={
 wing:[0,'나비가 꽤 오래 앉아 있더구나.','그 녀석이 파리 한 마리만 앉아도 고개를 흔드는데…… 어젠 가만있더라.','나비인 줄 알아본 거예요. 저도 코가 간지러운 걸 꾹 참았거든요.'],
 rain:[0,'손은 좀 녹았니?','어제 헛간에서 둘이 비를 피하더구나.','세상에서 제일 다정한 난로였어요. 건초 냄새가 조금 나긴 했지만요.'],
 nose:[0,'벌써 네 발소리를 아는구나.','어제 네 손에 코를 대던데…… 겁이 많은 녀석이란다.','저도 먼저 손을 내밀기가 겁났어요. 그래서 둘이 한참 생각했지요.'],
 pocket:[0,'또 주머니를 뒤지더냐?','녀석이 내 주머니에는 코도 안 대더라.','아저씨도 한쪽 주머니만 간식 전용으로 정해 보세요!'],
 button:[1,'어디서 그 단추를 찾았니?','내가 봄 내내 찾던 앞치마 단추구나. 닭장까지 굴러갔을 줄이야.','찾아낸 건 암탉이에요. 모이 한 줌을 사례로 주면 어떨까요?'],
 plume:[1,'책 밖으로 깃털이 삐죽 나왔더구나.','네 일기장에 깃털이 꽂혀 있길래 먼지떨이로 털 뻔했지 뭐니.','그건 절대로 털면 안 돼요. 어제의 마지막 줄을 지키고 있거든요.'],
 steps:[1,'구두 뒤를 좀 보렴.','네가 멈출 때마다 작은 녀석도 발을 딱 모으더라.','행진 연습을 했어요. 아직 뒤로 돌기는 둘 다 서툴지만요.'],
 rescue:[1,'작은 녀석은 잘 잤단다.','어젯밤엔 암탉 날개 밑으로 부리만 쏙 내밀고 있더구나.','집에 돌아온 첫날에는 눈을 감기 아깝지요. 저도 그랬어요.']
}
function story46(i){
 const y=yard46(),l=life()
 if(diary().finished||s.quest)return
 const keys=Object.keys(stories46).filter(k=>stories46[k][0]===i)
 if(keys.some(k=>l.heard?.['yard46:'+k]===l.day))return
 const key=keys.find(k=>y.days[k]===l.day-1&&!l.heard?.['yard46:'+k])
 if(key)return {id:'yard46:'+key,hello:stories46[key][1],first:stories46[key][2],reply:stories46[key][3]}
}
const helloBefore46=hello,topicBefore46=familyTopic
hello=function(i){
 const event=story46(i),y=yard46()
 if(!event||y.greeted[i]===life().day)return helloBefore46(i)
 y.greeted[i]=life().day
 return event.hello
}
familyTopic=function(i){return story46(i)||topicBefore46(i)}
const memoryBefore46=memory43
memory43=function(){
 const lines=memoryBefore46(),y=yard46()
 if(s.novel.done<12)return lines
 if(y.days.steps)lines.push(['다이애나','앗, 우리 뒤에 손님이 하나 더 있어. 저 조그만 발자국 좀 봐!'])
 else if(y.days.wing)lines.push(['다이애나','나비랑 말이 친구가 됐다는 이야기, 우리 둘이 써 볼까?'])
 else if(y.kept.plume)lines.push(['다이애나','우리도 깃털 책갈피를 하나씩 만들자. 같은 페이지에 꽂아 두게.'])
 return lines
}
function keepsake46(kind,x,y){
 c.save();c.translate(x,y)
 if(kind==='plume'){
  c.rotate(.62)
  for(let j=0;j<11;j++){
   const w=1+Math.sin(j*.3)*3
   line(0,-j,-w,-j-2,'#b47944',2)
   line(0,-j,w,-j-2,j>7?'#f5cc94':'#fff0ca',2)
  }
  line(0,4,0,-12,'#fff7db',1)
 }else{
  oval(0,0,6,5,'#734423');oval(0,-1,5,4,'#ffd77c')
  oval(0,-1,4,3,'#d89645')
  for(const a of [-1.5,1.5])oval(a,-1,1,1,'#714026')
 }
 c.restore()
}
const drawBefore46=drawFarm44
drawFarm44=function(add){
 drawBefore46(add)
 if(dreaming())return
 const h=pasture.hen,m=pasture.mare,y=yard46()
 if(waiting46())add(find46[0],find46[1],()=>{
  const lift=reduced.matches||h.scratch46==null?0:Math.max(0,1.6-(h.age-h.scratch46))
  oval(0,0,9,2,shadow)
  for(const k of [-1,1])oval(k*6,-2,6,3,'#799043')
  c.save();c.translate(0,-5-lift*9);c.scale(1.32,1.32);keepsake46(y.find.kind,0,0);c.restore()
  for(const k of [-1,1])line(k*5,0,k*10,-6,'#a6b250',2)
 })
 const butterfly=m.age-m.wing46
 if(butterfly>=0&&butterfly<5)add(m.x,m.y+1,()=>{
  const u=reduced.matches?0:Math.max(0,butterfly-2.3)
  wing40(m.face*(20+10*u),-32-u*13,0)
 })
 if(y.days.steps&&diary().finished)add(396,515,()=>{for(let i=0;i<5;i++)foot46(i*4,-i*3+i%2*3)})
 if(!reduced.matches)for(const mark of tracks46){
  const fade=1-(elapsed-mark.t)/2.5
  if(fade>0)add(mark.x,mark.y,()=>{c.save();c.globalAlpha*=fade;foot46(0,0);c.restore()})
 }
}
function foot46(x,y){
 for(const dx of [-2,0,2])line(x,y,x+dx,y-2,'#996739',1)
}
