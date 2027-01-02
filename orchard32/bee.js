'use strict'
// A branch is attached to the actual tree the player visited. The map shortcut
// and the tree at (696,240) refer to the same place.
const treeIndex=t=>t===stops[3]?5:appleStops.indexOf(t)
const orchardNames=['첫빛','종달새','아침별','산들바람','레이스','꽃구름','은방울','노을','초승달','시냇물']
const ripenDays=3
const harvestDay=b=>b.day+(b.days??ripenDays)
function orchardState(){
 return life().orchard??={buds:[],picked:0,best:0}
}
function branchStatus(i){
 const l=life(),buds=(l.orchard?.buds||[]).filter(b=>b.tree===i)
 let ripe=0,wait=Infinity,count=0
 for(const b of buds){
  const left=harvestDay(b)-l.day
  if(left<=0)ripe+=b.count
  else{count+=b.count;wait=Math.min(wait,left)}
 }
 return {ripe,wait,count}
}
function branchLabel(t){
 const i=treeIndex(t),{ripe,wait,count}=branchStatus(i)
 return orchardNames[i]+' 나무'+(ripe?' · 사과 '+ripe+'개':count?' · '+wait+'일 뒤 수확':'')
}
function orchardSummary(){
 const o=orchardState()
 return ['수확한 사과 '+o.picked+'개',...appleStops.filter((t,i)=>o.buds.some(b=>b.tree===i)).map(branchLabel)].join('　')
}
function orchardNews(){
 const l=life(),ripe=l.orchard?.buds.filter(b=>l.day===harvestDay(b))
 return ripe?.length?orchardNames[ripe[0].tree]+' 나무에 사과가 익었어요! · ':''
}
function pickApples(t){
 const i=treeIndex(t),l=life(),o=orchardState(),n=branchStatus(i).ripe
 if(!n)return
 o.buds=o.buds.filter(b=>b.tree!==i||l.day<harvestDay(b))
 for(let j=0;j<n;j++)pack('orchardApple')
 o.picked+=n
 turnTo(t[0]<s.x?3:1)
 record('pickApple'+i,orchardNames[i]+' 나무에서 사과 '+n+'개를 땄다.')
 fieldResult(t[0],t[1]-66,'orchardApple',n)
}
function orchardOptions(t,choices){
 const l=life(),i=treeIndex(t),{ripe,count}=branchStatus(i)
 if(ripe)choices.push(['빨간 사과 '+ripe+'개 따기',()=>pickApples(t)])
 if(!l.done.includes('bee'))choices.push(['꿀벌과 꽃길 잇기',()=>beePath(i)])
 else choices.push(['꽃길 다시 놀기 · 연습',()=>beePath(i)])
 if(l.bag.orchardApple&&!l.done.includes('applePicnic'))choices.push(['사과 한 알 나눠 먹기',()=>{
  offer('나무 그늘에서 누구와 나눌까?', ['매슈','마릴라'].map((name,j)=>[name+'와 반씩',()=>{
   if(!l.bag.orchardApple||l.done.includes('applePicnic'))return
   l.bag.orchardApple--;l.friends[j]++
   familyFact(j,'apple')
   record('applePicnic',name+'와 나무 그늘에서 사과를 반씩 나눠 먹었다.')
   speak([['앤','가로로 잘라 보세요. 사과 한가운데에 별이 숨어 있었어요!'],[name,j?'씨앗 다섯 칸이 꼭 별 모양이구나. 자, 이쪽이 네 몫이다.':'허어, 네 덕에 대낮에도 별을 보는구나.']])
  }]).slice(afterLoss()?1:0))
 }])
 if(count||l.orchard?.buds.length)choices.push(['과수원 살피기',()=>{
  const growing=appleStops.map((tree,k)=>[tree,k,branchStatus(k)]).filter(([,k,b])=>b.ripe||b.count)
  springPanel('사과가 자라는 곳','나무를 고르면 앤이 걸어가요. 지금까지 딴 사과 '+orchardState().picked+'개',growing.map(([tree,k,b])=>[orchardNames[k]+' 나무', [b.ripe?'수확 가능 '+b.ripe+'개':'',b.count?b.count+'개 자라는 중 · '+b.wait+'일 뒤 첫 수확':''].filter(Boolean).join(' / '),()=>travel(tree)]))
 }])
}
const fruitCache=new Map()
function fruitTree(x,y){
 const tree=appleTree(x,y),l=life(),o=l.orchard,art=get('pollenArt')
 if(!o?.buds.length||!art.naturalWidth)return tree
 const index=grove.findIndex(p=>p[0]===x&&p[1]===y)
 const fruit=[]
 for(const b of o.buds.filter(b=>b.tree===index).sort((a,b)=>harvestDay(a)-harvestDay(b))){
  const age=l.day>=harvestDay(b)?3:l.day-b.day
  for(let j=0;j<b.count&&fruit.length<8;j++)fruit.push(age)
 }
 if(!fruit.length)return tree
 const key=quarter()+'-'+fruit.join('')
 if(fruitCache.get(index)?.key!==key){
  const d=tree.img.width,img=sheet(d,d),g=img.getContext('2d')
  g.drawImage(tree.img,0,0)
  const places=[[.32,.4],[.69,.42],[.51,.22],[.52,.51],[.2,.53],[.77,.29],[.36,.23],[.78,.54]]
  fruit.forEach((age,n)=>{
   const px=d*places[n][0],py=d*places[n][1],size=[12,9,12,16][age]
   g.save();g.translate(px,py)
   g.shadowColor=age?'#3d200e99':'#ffcf37';g.shadowBlur=age?2:7
   if(!age)g.drawImage(art,77,63,510,485,-6,-6,12,12)
   else{
    if(age<3)g.filter=age===1?'hue-rotate(82deg) brightness(1.45)':'hue-rotate(39deg) brightness(1.33)'
    g.drawImage(art,653,635,500,545,-size/2,-size/2,size,size)
   }
   g.restore()
  })
  fruitCache.set(index,{key,img})
 }
 return {...tree,img:fruitCache.get(index).img}
}

// Choose a guaranteed short route and a longer route with three special flowers.
// The remaining petals can be dead ends. Never require guessing to finish.
const beeSide=i=>i%4+(i>>2)
const beeNear=(a,b)=>Math.abs(a%4-b%4)+Math.abs((a>>2)-(b>>2))===1
function flowerBoard(day,round=0){
 let seed=(day*16091+round*8009+179)>>>0
 function random(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
 function sample(a){return a[random(a.length)]}
 const start=[0,3,12,15][(day-1+round)%4],end=15-start
 const cells=Array.from({length:16},(_,i)=>i),routes=[]
 function walk(path){
  const last=path.at(-1)
  if(last===end){routes.push(path);return}
  if(path.length>=15)return
  for(const k of cells)if(beeNear(last,k)&&!path.includes(k))walk([...path,k])
 }
 walk([start])
 const quick=routes.filter(a=>a.length===7)
 const longer=routes.filter(a=>a.length===11)
 // Make the detour pay. Even the best six-hop route must miss two golden flowers.
 while(longer.length){
  const long=longer.splice(random(longer.length),1)[0]
  const nearby=quick.filter(a=>a.filter(i=>!long.includes(i)).length<=2)
  while(nearby.length){
   const short=nearby.splice(random(nearby.length),1)[0]
   const spare=long.filter(i=>!short.includes(i))
   const flip=random(2)
   const pink=cells.map(i=>!!((beeSide(i)+flip+Number(!long.includes(i)&&!short.includes(i)))%2))
   const paths=routes.filter(a=>a.every((v,i)=>!i||pink[v]!==pink[a[i-1]]))
   const fast=paths.filter(a=>a.length===7),options=[]
   for(const a of spare)for(const b of spare)if(a<b)for(const k of spare)if(b<k){
    const trio=[a,b,k]
    if(fast.every(p=>trio.filter(i=>p.includes(i)).length<=1))options.push(trio)
   }
   if(options.length)return {start,end,gold:sample(options),pink,paths}
  }
 }
}
function beePath(tree=5,round=0){
 if(!farmReady()||!s.returnTo)return
 const l=life(),day=l.day,practice=l.done.includes('bee')
 const {start,end,gold,pink,paths}=flowerBoard(day,round)
 let route=[start],drag=null,lastHover=-1,hinted=-1,closed=false
 const score=()=>route.filter(i=>gold.includes(i)).length
 const fits=a=>route.every((v,i)=>a[i]===v)
 const early=()=>paths.some(a=>a.length===7&&fits(a))
 springPanel('','','')
 playBox.className='orchardBee'
 playBox.innerHTML=`<div class="beeLayout"><div class="beeCanopy"><svg viewBox="0 0 400 400" aria-hidden="true"><polyline/></svg><div class="flight"></div><span class="bumble"></span></div>
 <section><small></small><h2>사과꽃 사이로</h2><div class="nectar"><b></b><span></span></div><p aria-live="polite"></p><div class="wingTools"><button>한 걸음 전</button><button>길 힌트</button></div></section></div><button class="dismiss" aria-label="닫기">×</button>`
 const q=sel=>playBox.querySelector(sel),field=q('.flight'),bee=q('.bumble'),note=q('p'),tools=q('.wingTools'),[back,hint]=tools.children
 const active=()=>!closed&&field.isConnected&&playBox.open&&day===l.day
 q('.dismiss').onclick=()=>playBox.close()
 q('small').textContent=orchardNames[tree]+' 나무　·　'+(practice?'연습':'봄 '+day+'일째')
 function pos(i){return [i%4*21+18,(i>>2)*21+18]}
 const nodes=pink.map((rose,i)=>{
  const btn=document.createElement('button')
  btn.className=(rose?'rose':'white')+(gold.includes(i)?' prize':'')+(i===end?' nest':'')
  btn.setAttribute('aria-label',(rose?'분홍':'흰')+' 꽃 '+(i+1)+(gold.includes(i)?' 황금 꽃가루':'')+(i===end?' 도착':''))
  btn.innerHTML='<i></i>'
  btn.onclick=e=>{if(!e.detail)visit(i)}
  field.append(btn)
  return btn
 })
 function draw(message){
  const last=route.at(-1),[x,y]=pos(last),number=score(),arrived=last===end
  nodes.forEach((btn,i)=>{
   btn.classList.toggle('past',route.includes(i))
   btn.classList.toggle('tip',hinted===i)
   btn.classList.toggle('current',last===i)
   btn.classList.toggle('nextFlower',!arrived&&!route.includes(i)&&beeNear(last,i)&&pink[last]!==pink[i])
   btn.setAttribute('aria-pressed',String(route.includes(i)))
  })
  bee.style.left=x+'%';bee.style.top=y+'%'
  bee.classList.toggle('reverse',route.length>1&&route.at(-2)%4>last%4)
  q('polyline').setAttribute('points',route.map(i=>pos(i).map(v=>v*4).join(',')).join(' '))
  const fast=early(),fruit=q('.nectar b')
  while(fruit.children.length>number+1)fruit.lastChild.remove()
  while(fruit.children.length<number+1)fruit.append(document.createElement('i'))
  q('.nectar span').textContent=(number+1)+'개  ·  '+(fast?'이틀':'사흘')+' 뒤'+(practice?' (연습)':'')
  back.disabled=route.length===1
  hint.textContent=arrived?(practice?'다시 놀기':'꽃가루 전하기'):'길 힌트'
  hint.classList.toggle('ready',arrived)
  const blocked=!pink.some((v,i)=>beeNear(last,i)&&pink[last]!==v&&!route.includes(i))
  if(message)note.textContent=message
  else if(arrived)note.textContent=practice?'연습 성공! 내일 또 꿀을 받을 수 있어요.':fast?'여섯 걸음 만에 도착! 하루 일찍 사과를 따러 와요.':number===3?'황금 꽃을 다 찾았어요! 사흘 뒤 사과 네 개가 열려요.':'사흘 뒤에 따러 와요. 돌아가서 금빛 꽃을 더 찾아도 좋아요.'
  else if(blocked)note.textContent='막다른 길이에요. 지나온 꽃을 짚어 돌아가요.'
  else if(route.length===1)note.textContent='깃발까지 흰 꽃과 분홍 꽃을 번갈아 이어요. 여섯 걸음이면 하루 일찍 익어요.'
  else note.textContent=(route.length-1)+'걸음 · 다음은 '+(pink[last]?'흰 꽃':'분홍 꽃')+'이에요. 금빛 꽃마다 사과가 하나 더 열려요.'
 }
 function visit(i){
  if(!active()||i<0||i===route.at(-1))return
  const last=route.at(-1)
  hinted=-1
  if(route.includes(i))route.splice(route.indexOf(i)+1)
  else{
   if(last===end)return
   if(!beeNear(last,i))return draw('바로 옆이나 위아래 꽃으로 날아가요.')
   if(pink[last]===pink[i])return draw('다른 빛깔의 꽃을 찾아볼까?')
   route.push(i)
   if(!reduced.matches&&gold.includes(i)){
    for(let n=0;n<8;n++){
     const fleck=document.createElement('span'),a=n*Math.PI/4
     fleck.className='pollenDust'
     nodes[i].append(fleck)
     const burst=fleck.animate([{transform:'scale(1)'},{transform:'translate('+Math.cos(a)*32+'px,'+Math.sin(a)*32+'px) scale(.2)',opacity:0}],{duration:570,easing:'ease-out'})
     burst.onfinish=()=>fleck.remove()
    }
   }
   chime(gold.includes(i)?880:430+route.length*26)
  }
  draw()
 }
 function follow(e,press=false){
  const r=field.getBoundingClientRect(),x=(e.clientX-r.left)*4/r.width,y=(e.clientY-r.top)*4/r.height
  if(x<0||x>=4||y<0||y>=4)return
  const i=Math.floor(y)*4+Math.floor(x)
  if(i===lastHover)return
  // Leave a margin near the corners so a bend doesn't undo an earlier turn.
  if(!press&&Math.hypot(x%1-.5,y%1-.5)>.47)return
  const last=route.at(-1)
  if(!press&&route.includes(i)&&i!==route.at(-2))return
  if(!press&&!beeNear(last,i)&&!route.includes(i)){
   const step=last%4===i%4?4:(last>>2)===(i>>2)?1:0
   if(!step)return
   const stride=step*Math.sign(i-last)
   for(let k=last+stride;k!==i;k+=stride){
    if(route.includes(k)||pink[k]===pink[route.at(-1)]||k===end)return
    visit(k)
   }
  }
  lastHover=i;visit(i)
 }
 field.onpointerdown=e=>{
  if(drag!==null||!e.isPrimary)return
  drag=e.pointerId;field.setPointerCapture(drag);lastHover=-1;follow(e,true)
 }
 field.onpointermove=e=>{if(e.pointerId===drag)follow(e)}
 field.onpointerup=e=>{if(e.pointerId===drag){follow(e);drag=null}}
 field.onlostpointercapture=field.onpointercancel=e=>{if(e.pointerId===drag)drag=null}
 back.onclick=()=>{if(route.length>1)visit(route.at(-2))}
 hint.onclick=()=>{
  if(!active())return
  if(route.at(-1)===end){
   if(practice)return beePath(tree,round+1)
   if(l.done.includes('bee'))return
   closed=true
   const o=orchardState(),count=1+score(),days=early()?2:ripenDays
   o.buds.push({tree,day,count,days});o.best=Math.max(o.best,count)
   pack('honey')
   record('bee',orchardNames[tree]+' 나무에 꽃가루를 옮겼다. '+(day+days)+'일째에 사과 '+count+'개를 따러 가야지.')
   playBox.close();update();chime(940)
   const line=days===2?'세상에, 내 눈이 쫓아가는 것보다 네 날개가 더 빠르구나!':count===4?'꽃가루를 잔뜩 묻힌 네 다리는 꼭 황금빛 바지 같아!':'이 조그만 벌이 꽃과 꽃 사이로 봄을 배달하고 있었구나!'
   speak([['앤',line],['이야기','앤의 이야기를 들은 마릴라는 스콘에 발라 먹으라며 아껴 둔 꽃꿀을 한 숟갈 덜어 주었어요.']],()=>toast('꽃꿀 +1 · '+orchardNames[tree]+' 나무에서 '+(days===2?'이틀':'사흘')+' 뒤에 만나요'))
   return
  }
  const fit=paths.filter(fits)
  if(!fit.length){
   let n=route.length-1
   while(n>1&&!paths.some(a=>route.slice(0,n).every((v,i)=>a[i]===v)))n--
   hinted=route[n-1]
   return draw('테두리가 빛나는 꽃을 눌러 갈림길로 돌아가요.')
  }
  const value=a=>gold.filter(i=>a.includes(i)).length*20-a.length
  const options=early()?fit.filter(a=>a.length===7):fit
  hinted=options.sort((a,b)=>value(b)-value(a))[0][route.length]
  draw(early()?'빛나는 꽃을 따라가면 하루 일찍 익어요.':'금빛 꽃을 더 많이 지나는 길을 표시했어요.')
 }
 draw()
 playBox.scrollTop=0
 playBox.focus({preventScroll:true})
}
