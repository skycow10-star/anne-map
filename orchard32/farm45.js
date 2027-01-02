'use strict'
// Week-only routines; all persistent choices travel with this save.
const field44=()=>diary().farm44??={fed:0,care:0,paths:0,straw:0}
const here44=()=>s.returnTo&&!s.quest&&!dreaming()&&!diary().finished
const art44=$('harvest44'),tiles44=[]
function tile44(i){
 if(!art44.naturalWidth)return
 if(tiles44[i])return tiles44[i]
 const el=document.createElement('canvas');el.width=el.height=144
 const g=el.getContext('2d'),w=art44.naturalWidth/4,h=art44.naturalHeight/4
 g.imageSmoothingQuality='high'
 g.drawImage(art44,i%4*w+1,Math.floor(i/4)*h+1,w-2,h-2,0,0,144,144)
 return tiles44[i]=el
}
function picture44(i,x,y,w,h=w,flip=false){
 const img=tile44(i)
 if(!img)return
 c.save();c.imageSmoothingEnabled=true;c.translate(x,y);if(flip)c.scale(-1,1)
 c.drawImage(img,-w/2,-h,w,h);c.restore()
}
const hive44=[605,393,'벌통 들여다보기','hive44']
const cart44=[536,478,'짚수레 살피기','cart44']
const basket44=[660,563,'소풍 바구니 채우기','basket44']
const chick44=[405,339,'병아리 부르기','chick44']
const flower44=()=>spring().plots.findIndex(p=>p&&p.age>=1&&[1,2,4].includes(p.kind))
const feeder44=()=>['clover','carrot','orchardApple'].find(count40)
const plants44=()=>spring().plots
const basicPlots44=paintPlots,oldBarrel44=drawBarrel,oldChick44=drawChick
drawBarrel=()=>art44.naturalWidth?picture44(9,0,4,32,36):oldBarrel44()
drawChick=()=>{
 const a=pasture.hen
 if(field44().lost)return
 if(!art44.naturalWidth)return oldChick44()
 picture44(14,0,1-Math.abs(Math.sin(a.phase))*1.2,16,15,a.face<0)
}
paintPlots=function(){
 if(!art44.naturalWidth)return basicPlots44()
 const f=field44()
 beds.forEach(([x,y],i)=>{
  const p=plants44()[i]
  oval(x,y+13,28,8,'#52291055')
  picture44(8,x,y+28,60,59)
  if(p?.wet){c.save();c.globalAlpha=.37;c.fillStyle='#331821';c.beginPath();c.moveTo(x-20,y-13);c.lineTo(x+20,y-13);c.lineTo(x+26,y+7);c.lineTo(x-26,y+7);c.fill();c.restore()}
  if(p?.mulch)for(let j=0;j<17;j++){
   const u=x+(j*19%41)-21,v=y+(j*11%17)-11
   line(u,v,u+4,v+1,'#eac273',1)
  }
  if(!p)return
  const ripe=p.age>=1,phase=ripe?p.kind:p.age<.48?6:7
  const size=ripe?24:!p.age?8:12+9*p.age
  for(const [u,v] of [[-12,-3],[11,-3],[0,5]]){
   oval(x+u,y+v,9,3,'#33190f70')
   if(!p.age)oval(x+u,y+v-1,2,1,'#f3c689')
   else picture44(phase,x+u+.45*Math.sin(elapsed*2+i),y+v+2,size+3,size)
  }
  if(!ripe){
   prop41(item41[varieties[p.kind][1]],x-19,y-9,12)
   if(!p.wet){oval(x+21,y-10,4,5,'#fff4d9');oval(x+21,y-10,2,3,'#499bbc')}
   else for(let k=0;k<(p.reserve?2:1);k++)oval(x+22-k*5,y-12,1.7,2.4,'#9dddea')
  }
  if(p.bonus){daisy(x+20,y-12,'#ffd59b')}
 })
}
const tip44=plotTip,finish44=finishWork
plotTip=function(){
 const f=field44()
 if(f.bee)return beeHint45()
 if(f.mulching)return mulchHint45()
 if(f.straw&&!f.mulching&&life().day<7&&can45('mulch')&&elapsed%12<5)return '왼쪽 수레에 짚이 있어. 흙이 마르지 않게 덮어 줄까?'
 if(!f.packed&&elapsed%12>8)return '텃밭 아래 바구니에 소풍 갈 음식을 담아 보자.'
 if(flower44()>=0&&can45('bee')&&!life().done.includes('bee'))return '활짝 핀 꽃에 벌이 왔어. 울타리의 벌통을 볼까?'
 if(f.straw&&!f.mulching)return '왼쪽 수레에 짚이 있어. 흙이 마르지 않게 덮어 줄까?'
 return tip44().replace('반짝이는 밭','다 자란 밭').replace('반짝이는 꽃은 수확','활짝 핀 꽃은 수확')
}
// Pay only on completion, never when a route is cancelled.
const sameDay45=task=>field44()[task+'Day']===life().day
const can45=task=>sameDay45(task)||diary().spent<3
function spend45(task,note){
 if(sameDay45(task))return true
 if(!can45(task)||diary().finished)return false
 field44()[task+'Day']=life().day
 return work40(note)
}
function dusk45(){message44('오늘은 여기까지! 물 주기와 수확은 더 할 수 있어.')}
const late45=()=>life().day+(weather(life().day)==='꽃바람'?2:3)>7
const seed45=()=>life().day===7?'수확만':life().day+varieties[spring().kind][2]>7?'소풍 뒤':sameDay45('plant')?'더 심기':diary().spent>=3?'내일 심기':'심기 ✿'
const plan44=planWork
planWork=function(i,kind,next){
 if(i<6&&!chore&&!field44().mulching&&!plants44()[i]){
  if(life().day===7)return gardenTip('오늘은 소풍날이야. 잘 익은 작물을 골라 보자.')
  if(!can45('plant')&&life().day+varieties[kind??spring().kind][2]<=7)return dusk45()
 }
 if(field44().mulching&&i<6&&!chore){
  if(!can45('mulch'))return dusk45()
  const p=plants44()[i]
  if(!p||p.age>=1||p.mulch)return gardenTip('아직 자라는 작물을 골라 줘. 수레를 다시 누르면 그만둬.')
  const [x,y]=beds[i],ax=x+(s.x<x?-27:27),ay=y+10
  stop();navigate(ax,ay);chore={i,kind,x,y,ax,ay,task:'mulch',next:[]}
  checkArrival();return
 }
 plan44(i,kind,next)
}
finishWork=function(job){
 const f=field44(),p=plants44()[job.i]
 if(job.task==='mulch'){
  if(f.straw&&p&&p.age<1&&!p.mulch){
   if(!spend45('mulch','짚을 한 아름 날랐다. 오늘은 남은 짚도 함께 깔 수 있다.'))return dusk45()
   f.straw--;f.mulching=false;p.wet=p.reserve=p.mulch=true
   jot40(varieties[p.kind][0]+' 밑에 짚을 깔았다. 다 자랄 때까지 촉촉할 거야.')
   gardenTip('짚 덮기 완료 · 수확까지 물 걱정 없어요');chime(622)
  }
  return
 }
 if(job.task==='plant'&&!p&&life().day+varieties[job.kind][2]<=7&&!spend45('plant','씨앗 주머니를 펼쳤다. 오늘은 빈 밭에 마음껏 심어야지.'))return dusk45()
 finish44(job)
 if(job.task==='pick'&&p){
  const [name,id]=varieties[p.kind]
  if(!f.first){f.first=id;jot40('첫 수확은 '+name+'! 소풍에 가져갈 몫도 남겨 둬야겠다.')}
  if(id==='clover')gardenTip('암말이 좋아하는 토끼풀이야. 헛간으로 갈까?')
 }
}
function nightFarm44(){
 const f=field44()
 for(const p of plants44())if(p?.mulch)p.wet=true
 if(f.bee)delete f.bee
 f.mulching=false
}
function morningFarm44(){
 const f=field44()
 for(const p of plants44())if(p?.mulch)p.wet=p.reserve=true
 if(f.care>=2&&!f.rescued)f.lost=true
 if(f.lost){f.called=false;chick44[0]=405;chick44[1]=339}
 save()
}
function message44(msg){if(gardenActive())gardenTip(msg,5);else toast(msg)}
function hiveAction44(){
 const f=field44(),l=life()
 if(f.bee){delete f.bee;save();return message44('벌이 집으로 돌아갔어. 벌통에서 다시 만나자.')}
 if(l.done.includes('bee'))return message44('오늘 일은 끝났어. 내일 다시 만나자!')
 if(flower44()<0)return message44('데이지나 토끼풀, 딸기가 다 자라면 벌이 올 거야.')
 if(!can45('bee'))return dusk45()
 f.bee=[];save();update();chime(650)
 message44(beeHint45())
}
function pollen44(t){
 const f=field44(),i=treeIndex(t),l=life()
 if(!f.bee||i<0)return
 if(f.bee.includes(i))return message44('여긴 벌써 왔어. 다른 나무를 찾아보자.')
 if(!can45('bee')){delete f.bee;save();return dusk45()}
 f.bee.push(i);chime(790)
 if(f.bee.length===1){
  save()
  return message44(beeHint45())
 }
 const pair=f.bee.slice(),extra=pair[0]%2!==pair[1]%2
 delete f.bee;f.paths++;pack('honey')
 record('bee','두 그루 사이로 꿀벌과 산책했다.')
 fieldResult(t[0],t[1]-58,'honey')
 if(late45()){
  const shade=extra?'복숭앗빛':i%2?'장밋빛':'눈빛'
  ;(f.flowers??=[]).push(shade)
  spend45('bee','사과꽃을 주워 '+shade+' 꽃줄을 엮었다.')
  return message44('꽃꿀 한 병! 소풍 자리에 '+shade+' 꽃줄을 걸어 두자.')
 }
 spend45('bee','두 나무 사이에 꽃가루를 옮겼다.')
 const o=orchardState(),days=weather(l.day)==='꽃바람'?2:3
 const count=1+Number(extra)+Number(plants44().some(p=>p?.kind===2&&p.age>=1))
 for(const tree of pair)o.buds.push({tree,day:l.day,days,count})
 o.best=Math.max(o.best,count)
 const when=l.day+days
 save()
 message44('꽃꿀 한 병! '+when+'일째에 사과 '+(2*count)+'개를 따자.')
}
function cartAction44(){
 const f=field44()
 if(!f.straw)return message44('암말을 쓰다듬고 먹이를 주면 짚수레를 끌어다 줄 거야.')
 if(!f.mulching){
  if(life().day===7)return message44('소풍날이야. 오늘은 다 익은 것만 따자.')
  if(!can45('mulch'))return dusk45()
 }
 f.mulching=!f.mulching;save()
 message44(f.mulching?mulchHint45():'짚을 수레에 돌려놨어.')
}
function rescue44(){
 const f=field44()
 if(!f.lost)return
 if(!f.called){
  f.called=true;save();chime(810)
  return message44('삐약! 날 따라오네. 닭장 앞 둥지까지 천천히 데려다주자.')
 }
 message44('닭장 앞 둥지 가까이 걸어가 보자.')
}
const tick44=tickPasture
tickPasture=function(dt,step){
 tick44(dt,step)
 const f=field44(),a=pasture.hen
 if(f.rescued&&!a.chick)a.chick={x:a.x+14,y:a.y+2}
 if(!f.lost||!f.called||!here44()||!talk.hidden)return
 const gap=dist(chick44[0],chick44[1],s.x,s.y)
 if(gap>16){
  const k=Math.min(dt*71/gap,1)
  chick44[0]+=(s.x-chick44[0])*k;chick44[1]+=(s.y-chick44[1])*k
 }
 if(dist(chick44[0],chick44[1],391,248)<55&&dist(s.x,s.y,391,248)<50){
  f.lost=false;f.rescued=true;f.called=false;a.heart=1.45
  a.chick={x:chick44[0],y:chick44[1]}
  jot40('길 잃은 병아리가 내 발소리를 따라 엄마에게 돌아갔다.');chime(870)
  toast('어미 품으로 쏙! 이제 둘이 함께 다니겠지?')
 }
}
const bond44=animalBond
animalBond=function(id,key,entry){
 const ok=bond44(id,key,entry)
 if(!ok)return ok
 const f=field44(),l=life()
 if(id==='hen'&&key==='hen'){
  f.care++
  if(f.care===2)jot40('닭장 옆에서 가느다란 삐약 소리가 났다. 내일 살펴봐야지.')
  toast(f.care===2?'삐약? 내일 우물 왼쪽을 살펴볼까?':'모이도 물도 든든해. 내일 둥지를 볼까?')
 }
 if(id==='mare'&&l.done.includes('feed')&&l.done.includes('nuzzle')&&f.fedDay!==l.day){
  f.fedDay=l.day;f.fed++;f.straw+=f.snack==='clover'?2:1
  jot40('밤색 암말과 텃밭에 짚을 날랐다.')
  toast('텃밭 왼쪽 수레에 짚이 도착했어!')
 }
 save();return ok
}
handCarrot=function(){
 const l=life(),a=pasture.mare,id=feeder44()
 if(!here44()||!id||focus!==stops[2]||l.done.includes('feed')||!talk.hidden)return
 stop();turnTo(a.x<s.x?3:1);l.bag[id]--;l.friends[0]++
 a.contact=2.1;a.heart=1.45;a.snack=a.age;field44().snack=id
 animalBond('mare','feed',animalName('mare')+'에게 '+name40(id)+' 한 입.')
 if(!l.done.includes('nuzzle'))toast('코끝을 내미네. 살며시 쓰다듬어 볼까?')
 chime(510);update()
}

items.hamper=['농장 소풍 꾸러미','텃밭','사과와 꿀, 달걀, 갓 거둔 채소']
item41.hamper=44
const iconBase44=icon41
icon41=function(i,size=44){
 if(i!==44)return iconBase44(i,size)
 const el=document.createElement('canvas')
 el.width=el.height=144;el.style.width=el.style.height=size+'px'
 const paint=()=>{el.getContext('2d').drawImage(tile44(15),0,0);atlas41.set(44,el)}
 if(art44.naturalWidth)paint();else art44.addEventListener('load',paint,{once:true})
 return el
}
function basketAction44(){
 const f=field44()
 if(f.packed)return message44(s.novel.done>=12?'소풍 꾸러미는 다 쌌어. 다이애나가 좋아할까?':'소풍 꾸러미는 다 쌌어. 누가 나와 함께 먹게 될까?')
 const veg=['carrot','potato','pumpkin','berry'].find((id,i)=>count40(id)&&spring().stock[[0,3,5,4][i]])
 const need=['orchardApple','honey','egg'].filter(id=>!count40(id)).map(name40)
 if(!veg)need.push('직접 기른 작물')
 if(need.length)return speak([['앤','우리 농장에서 난 걸로 소풍을 차리고 싶어. '+need.join(', ')+'만 더 있으면 돼!']])
 offer('소풍 꾸러미에 담을까?',[['사과 · 꽃꿀 · 달걀 · '+name40(veg),()=>{
  const cost={orchardApple:1,honey:1,egg:1,[veg]:1}
  if(f.packed||!has40(cost))return
  pay40(cost);f.packed=veg;pack('hamper')
  jot40('직접 가꾼 텃밭과 과수원에서 소풍 꾸러미를 채웠다.')
  chime(870);speak([['앤',s.novel.done>=12?'마릴라 아주머니, 이건 다이애나가 올 때까지 열면 안 돼요!':'마릴라 아주머니, 혹시 단짝이 생기면 같이 먹어도 되죠?']])
 }]])
}
const snackBase44=snack42,lineBase44=picnicLine42
snack42=id=>id==='hamper'?picture44(15,0,5,32):snackBase44(id)
picnicLine42=id=>id==='hamper'?'앤, 이걸 다 네가 길렀어? 사과 한 조각에 꿀을 발라 보자!':lineBase44(id)
function farmMemory44(){
 const f=field44()
 if(f.flowers?.length)return [['다이애나',new Set(f.flowers).size===3?'눈처럼 하얀 꽃에 장밋빛, 복숭앗빛까지! 앤, 우리 이걸로 꽃관도 만들자.':'이 꽃줄도 네가 엮었니? 우리 둘만의 무도회장 같아!'],['앤',f.rescued?'병아리도 초대했어. 저 작은 발로 춤을 얼마나 잘 추는데!':'사과꽃이 다 지기 전에 너한테 보여 주고 싶었어.']]
 if(f.rescued)return [['앤','들려? 길을 잃었던 병아리가 이젠 엄마 옆에서 제일 크게 노래해.']]
 if(f.paths&&orchardState().picked)return [['앤','내가 벌이랑 함께 고른 나무에서 첫 사과가 열렸어!']]
 return []
}
function spots44(){
 const f=field44()
 return [hive44,cart44,basket44,...(f.lost?[chick44]:[])]
}
const targetBase44=farmTarget,updateBase44=farmUpdate,actionBase44=farmAction,travelBase44=travel
travel=function(t){
 if(here44()&&t[3]==='apple')return stroll42(t[0]-31,t[1]+36,'꽃과 열매를 살펴보자.')
 travelBase44(t)
}
farmTarget=function(x,y){
 if(here44()){
  const hit=spots44().find(a=>Math.abs(a[0]-x)<(a===chick44?26:a===hive44?28:22)&&y<a[1]+(a===chick44?15:9)&&y>a[1]-(a===chick44?34:a===hive44?44:36))
  if(hit)return hit
 }
 return targetBase44(x,y)
}
farmUpdate=function(){
 updateBase44()
 if(!here44()||!talk.hidden)return
 const f=field44(),t=spots44().find(a=>dist(s.x,s.y,...a)<32&&(!pending||pending===a))
 if(t&&(pending===t||!focus||focus[3]==='apple'||focus===stops[4])){
  focus=t;go.hidden=false;label('go',t===hive44&&f.bee?'벌 돌려보내기':t===cart44&&f.mulching?'짚 내려놓기':t[2])
 }
 if(focus?.[3]==='apple'&&f.bee)label('go',orchardNames[treeIndex(focus)]+ (late45()?' · 꽃줄 엮기 ✿':' · 꽃가루 옮기기 ✿'))
 const id=feeder44(),feed=!!id&&focus===stops[2]&&!life().done.includes('feed')&&!go.hidden
 $('fieldExtra').hidden=!feed;go.classList.toggle('paired',feed)
 if(feed)label('fieldExtra',name40(id)+' 주기')
}
farmAction=function(t,skip){
 if(here44()){
  if(t===hive44)return hiveAction44()
  if(t===cart44)return cartAction44()
  if(t===basket44)return basketAction44()
  if(t===chick44)return rescue44()
  if(t[3]==='apple'&&field44().bee)return pollen44(t)
 }
 return actionBase44(t,skip)
}
function drawFarm44(add){
 if(dreaming())return
 const f=field44(),time=reduced.matches?0:elapsed
 function sprite(t,i,w,h=w){
  add(t[0],t[1],()=>{oval(0,0,w*.44,5,shadow);picture44(i,0,3,w,h)})
 }
 sprite(hive44,10,40,37)
 sprite(cart44,13,f.straw?49:38,f.straw?46:34)
 if(f.straw)add(542,479,()=>{for(let i=0;i<Math.min(3,f.straw);i++)daisy(i*6-5,-16, '#ffe982')})
 if(f.lost)add(chick44[0],chick44[1]+28,()=>{oval(0,-28,9,3,shadow);picture44(14,0,-26-(reduced.matches?0:Math.max(0,Math.sin(elapsed*5))*2),24,24,s.x<chick44[0])})
 if(f.packed||life().orchard?.picked)sprite(basket44,f.packed?15:12,42,39)
 else add(basket44[0],basket44[1],()=>prop41(7,0,2,40))
 const bloom=flower44()
 if(!f.bee&&bloom>=0&&!life().done.includes('bee')){
  const [x,y]=beds[bloom]
  add(610,410,()=>picture44(11,10+Math.sin(time*2)*11,-38+Math.cos(time*3)*5,16))
  add(x,y,()=>picture44(11,Math.sin(time*1.7)*20,-25+Math.sin(time*3)*4,14,13,Math.cos(time*1.7)<0))
 }
 if(f.bee){
  appleStops.forEach(([x,y],i)=>add(x,y+2,()=>{
   const col=i%2?'#fb8392':'#fff4d1'
   c.save();c.translate(0,-55)
   for(const [dx,dy] of [[-6,3],[6,2],[0,-5]])daisy(dx,dy,col)
   c.restore()
  }))
  add(s.x,s.y+1,()=>picture44(11,20+Math.sin(time*3)*6,-48+Math.cos(time*4)*7,19,18,true))
  for(const i of f.bee){const [x,y]=appleStops[i];add(x,y+1,()=>picture44(11,Math.sin(time)*14,-61,17))}
 }
}

const goBase44=goField
goField=function(n){
 const f=field44()
 if(n===3&&f.bee)return stroll42(635,300,beeHint45())
 if(n===8&&f.lost)return stroll42(377,315,f.called?'닭장 가까이 천천히 가자.':'우물 왼쪽에서 작은 삐약 소리가 들려.')
 if(n===2&&!life().done.includes('feed'))return stroll42(280,350,'암말을 쓰다듬고 당근이나 토끼풀을 줄까?')
 if(n===4)return stroll42(650,469,'텃밭 아래 바구니에 소풍 갈 음식을 담아 보자.')
 goBase44(n)
}
const fieldTalk44=note42
note42=function(){
 const f=field44()
 if(f.lost)return f.called?'작은 발소리가 따라와. 닭장 앞 둥지까지 함께 가자.':'우물 왼쪽에서 삐약 소리가 들려. 혼자 남은 병아리가 있나 봐.'
 if(f.bee)return beeHint45()
 const ripe=appleStops.findIndex((a,i)=>branchStatus(i).ripe)
 if(ripe>=0)return '과수원의 '+orchardNames[ripe]+' 나무에 사과가 빨갛게 익었어!'
 return fieldTalk44()
}
// Keep the snack in Anne’s hand consistent with the inventory choice.
const originalFeed44=drawFeed
drawFeed=function(){
 const m=pasture.mare,id=field44().snack,age=m.age-m.snack
 if(!id||id==='carrot'||!(age>=0&&age<1.45))return originalFeed44()
 const start=m.snack
 m.snack=undefined
 try{originalFeed44()}finally{m.snack=start}
 const u=reduced.matches?1:Math.min(1,age*2.5)
 c.save();c.globalAlpha=Math.min(1,(1.45-age)*3)
 prop41(item41[id],s.x+(m.x+m.face*27-s.x)*u,s.y-28+(m.y-s.y+12)*u,16)
 c.restore()
}

const uiBase44=gardenUI
gardenUI=function(){
 uiBase44()
 if(!gardenActive())return
 if($('offer').open||!talk.hidden)$('tools').hidden=true
 const caption=$('chooseSeed').lastChild
 const txt=varieties[spring().kind][0]+' ▾ '+seed45()
 if(caption.textContent!==txt)caption.textContent=txt

 if($('today22').textContent!=='내 하루')$('today22').textContent='내 하루'
 if($('toast').textContent==='텃밭 아래 바구니에 소풍 갈 음식을 담아 보자.')$('toast').hidden=true
}
$('offer').addEventListener('close',()=>gardenUI())

function mulchHint45(){
 return (sameDay45('mulch')?'남은 짚도 함께':'✿ 한 송이로 오늘 쓸 짚을 모두')+' 덮자. 어린 싹을 골라 봐.'
}
function beeHint45(){
 const pair=field44().bee
 if(late45())return pair?.length?'같은 색은 한 빛깔, 다른 색은 복숭앗빛 꽃줄 ✿':'소풍 꽃줄과 꽃꿀 ✿ · 과수원에서 두 그루를 고르자.'
 if(pair?.length)return (pair[0]%2?'흰':'분홍')+' 꽃으로 이으면 사과가 더 많이 열려! ✿'
 return '두 그루를 이으면 꽃꿀 ✿ · '+(life().day+(weather(life().day)==='꽃바람'?2:3))+'일째 사과 수확'
}
function garland45(){
 const flowers=field44().flowers||[]
 for(let j=0;j<flowers.length;j++){
  const tone={'복숭앗빛':'#ffb29a','장밋빛':'#f57696','눈빛':'#fffde4'}[flowers[j]]
  const y=13+5*j
  for(let i=-5;i<=5;i++){
   const h=y-0.24*i*i
   line(i*6-3,h-1,i*6+3,h,'#567840',2)
   oval(i*6+2,h-2,2,1,'#8dba57')
   daisy(i*6,h,tone)
  }
 }
}
const daysBase45=daysHint
daysHint=function(p){
 if(life().day+cropDays(p)-p.days>7)return varieties[p.kind][0]+' · 소풍 뒤에 익을 거야.'
 return daysBase45(p)
}
const seedBase45=selectKind
selectKind=function(i){
 seedBase45(i)
 const [name,,days]=varieties[i]
 gardenTip(life().day+days>7?name+' · 소풍 뒤에 익어요 · 심어 두기는 무료':name+' · '+days+'일 · '+(sameDay45('plant')?'오늘은 더 심어도 돼!':'✿ 한 송이로 빈 밭에 모두 심기'))
}
const dailyBase45=note42
note42=function(){
 const f=field44()
 if(diary().spent>=3&&!f.lost)return '해가 저물었네. 물을 주고 잘 익은 것들을 따 볼까?'
 if(f.lost||f.bee||diary().hunt||diary().planting)return dailyBase45()
 if(!diary().spent&&life().day===1&&flower44()>=0)return '씨를 심을까, 벌을 따라갈까? 물 주기와 수확은 나중에도 할 수 있어.'
 if(late45()&&!life().done.includes('bee')&&flower44()>=0&&can45('bee'))return '사과꽃이 지기 전에 벌과 함께 소풍 꽃줄을 엮을까?'
 return dailyBase45()
}
