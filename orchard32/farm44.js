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
 if(f.bee)return f.bee.length?'다른 사과꽃으로 벌을 데려가자.':'벌이 따라와! 사과나무를 골라 보자.'
 if(f.mulching)return '짚을 덮어 줄 어린 작물 한 칸을 고르자.'
 if(f.straw&&!f.mulching&&elapsed%12<5)return '왼쪽 수레에 짚이 있어. 흙이 마르지 않게 덮어 줄까?'
 if(!f.packed&&elapsed%12>8)return '텃밭 아래 바구니에 소풍 갈 음식을 담아 보자.'
 if(flower44()>=0&&!life().done.includes('bee'))return '활짝 핀 꽃에 벌이 왔어. 울타리의 벌통을 볼까?'
 if(f.straw&&!f.mulching)return '왼쪽 수레에 짚이 있어. 흙이 마르지 않게 덮어 줄까?'
 return tip44().replace('반짝이는 밭','다 자란 밭').replace('반짝이는 꽃은 수확','활짝 핀 꽃은 수확')
}
const plan44=planWork
planWork=function(i,kind,next){
 if(field44().mulching&&i<6&&!chore){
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
   f.straw--;f.mulching=false;p.wet=p.reserve=p.mulch=true
   jot40(varieties[p.kind][0]+' 밑에 짚을 깔았다. 다 자랄 때까지 촉촉할 거야.')
   gardenTip('짚 덮기 완료 · 수확까지 물 걱정 없어요');chime(622)
  }
  return
 }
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
 f.bee=[];save();update();chime(650)
 message44('벌이 날 따라와! 과수원에서 꽃 핀 나무 두 그루를 고르자.')
}
function pollen44(t){
 const f=field44(),i=treeIndex(t),l=life()
 if(!f.bee||i<0)return
 if(f.bee.includes(i))return message44('여긴 벌써 왔어. 다른 나무를 찾아보자.')
 f.bee.push(i);save();chime(790)
 if(f.bee.length===1)return message44(orchardNames[i]+' 나무야. 이번엔 '+(i%2?'흰':'분홍')+' 꽃송이를 찾으면 더 많이 열려!')
 const o=orchardState(),days=weather(l.day)==='꽃바람'?2:3
 const pair=f.bee.slice(),extra=pair[0]%2!==pair[1]%2,count=1+Number(extra)+Number(plants44().some(p=>p?.kind===2&&p.age>=1))
 delete f.bee;f.paths++;pack('honey')
 for(const tree of pair)o.buds.push({tree,day:l.day,days,count})
 o.best=Math.max(o.best,count);record('bee','두 그루에 꽃가루를 옮겼다.')
 const when=l.day+days
 jot40(pair.map(i=>orchardNames[i]).join('와 ')+' 나무에 벌이 다녀갔다. 꽃꿀도 한 병 얻었다.')
 fieldResult(t[0],t[1]-58,'honey')
 message44(when<=7?'꽃꿀 한 병! '+when+'일째에 사과 '+(2*count)+'개를 따자.':'꽃꿀 한 병! 이 나무들은 소풍이 끝난 뒤 열매를 맺겠어.')
}
function cartAction44(){
 const f=field44()
 if(!f.straw)return message44('암말을 쓰다듬고 먹이를 주면 짚수레를 끌어다 줄 거야.')
 f.mulching=!f.mulching;save()
 message44(f.mulching?'짚을 덮어 줄 어린 작물을 눌러 보자.':'짚을 수레에 돌려놨어.')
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
  chime(870);speak([['앤','마릴라 아주머니, 이건 다이애나가 올 때까지 열면 안 돼요!']])
 }]])
}
const snackBase44=snack42,lineBase44=picnicLine42
snack42=id=>id==='hamper'?picture44(15,0,5,32):snackBase44(id)
picnicLine42=id=>id==='hamper'?'앤, 이걸 다 네가 길렀어? 사과 한 조각에 꿀을 발라 보자!':lineBase44(id)
function farmMemory44(){
 const f=field44()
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
  const hit=spots44().find(a=>Math.abs(a[0]-x)<(a===chick44?17:22)&&y<a[1]+9&&y>a[1]-(a===chick44?23:36))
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
 if(focus?.[3]==='apple'&&f.bee)label('go',orchardNames[treeIndex(focus)]+' · 꽃가루 옮기기')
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
 if(n===3&&f.bee)return stroll42(635,300,f.bee.length?'아까와 다른 빛깔의 꽃을 찾아보자.':'분홍 꽃과 흰 꽃을 이으면 열매가 더 많이 열려.')
 if(n===8&&f.lost)return stroll42(377,315,f.called?'닭장 가까이 천천히 가자.':'우물 왼쪽에서 작은 삐약 소리가 들려.')
 if(n===2&&!life().done.includes('feed'))return stroll42(280,350,'암말을 쓰다듬고 당근이나 토끼풀을 줄까?')
 if(n===4)return stroll42(650,469,'텃밭 아래 바구니에 소풍 갈 음식을 담아 보자.')
 goBase44(n)
}
const fieldTalk44=note42
note42=function(){
 const f=field44()
 if(f.lost)return f.called?'작은 발소리가 따라와. 닭장 앞 둥지까지 함께 가자.':'우물 왼쪽에서 삐약 소리가 들려. 혼자 남은 병아리가 있나 봐.'
 if(f.bee)return '벌이 나를 따라와! 과수원에서 분홍 꽃과 흰 꽃을 이어 보자.'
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
 if($('offer').open)$('tools').hidden=true
 if($('toast').textContent==='텃밭 아래 바구니에 소풍 갈 음식을 담아 보자.')$('toast').hidden=true
}
$('offer').addEventListener('close',()=>gardenUI())
