'use strict'
const gate=[2064,665,'농장 산책'],farmW=960,farmH=740
const gateHere=()=>!s.room&&!s.coast&&!s.returnTo&&s.stage>=5
const farmSigns=[[428,484,'↖ 헛간',1],[495,484,'과수원 ↗',3],[374,547,'← 꽃밭',6],[558,548,'텃밭 →',4],[465,631,'↓ 이야기',0]]
const stops=[
 [465,604,'이야기로 돌아가기','exit'],
 [215,270,'헛간 둘러보기','barn'],
 [320,310,'밤색 암말','horse'],
 [696,253,'사과나무','apple'],
 [673,488,'텃밭','veg'],
 [440,355,'우물','well'],
 [234,515,'꽃밭','flower'],
 [818,408,'시냇가','brook']
]
const hours=['아침','한낮','노을','밤']
function life(){
 return s.life??={day:1,time:0,actions:0,done:[],log:[],bag:{},book:[],friends:[0,0],secrets:[]}
}
const plans=[
 [[274,323],[562,407],[740,331],[367,542]],
 [[572,486],[480,310],[345,414],[526,569]]
]
const residents=[[274,323,'매슈와 이야기','matthew'],[572,486,'마릴라와 이야기','marilla']]
const chatter=[
 ['밤색 암말이 네 발소리를 기억하는 모양이구나. 당근을 좋아한단다.','한낮엔 밭일을 잠깐 쉬어야지. 그늘에서 나랑 좀 쉴 테냐?','글쎄다, 저 사과나무는 내가 어릴 때도 저만큼 컸던 것 같은데.','저 밝은 별이 보이니? 집에 오는 길엔 늘 저 별을 찾았단다.'],
 ['당근은 잎 가까이 쥐고 뽑아야 한다. 흙이 좀 묻어도 괜찮아.','우물물을 한 바가지 떠 두렴. 어린 싹에 줄 만큼만 말이다.','들꽃이라도 한 송이 꽂아 두면 부엌이 환해지겠구나.','찬 이슬이 내리니 조심하렴. 오늘 본 꽃 이름은 다 기억하니?']
]
function resetResidents(){
 residents.forEach((n,i)=>{[n[0],n[1]]=plans[i][life().time];n.walking=false;n.destination=life().time;n.bend=null;adultSteps.delete(n)})
}
function walkResidents(dt){
 if(!talk.hidden)return
 residents.forEach((n,i)=>{
  const hour=life().time
  if(n.destination!==hour){
   // Keep Marilla clear of the well on the way to the flower garden.
   n.bend=i===1&&hour===2&&n[0]>449?[402,279]:null
   n.destination=hour
  }
  if(n.bend&&dist(...n.bend,...n)<2)n.bend=null
  const [x,y]=n.bend||plans[i][hour],d=dist(x,y,...n)
  n.walking=d>1&&n!==pending
  if(!n.walking){adultMove(n,n[0],n[1],n[0],n[1],dt,!!i);return}
  const x0=n[0],y0=n[1]
  n.face=walkFacing(x-n[0],y-n[1],n.face||0)
  const step=Math.min(dt*43,d)
  n[0]+=(x-n[0])*step/d;n[1]+=(y-n[1])*step/d
  adultMove(n,x0,y0,n[0],n[1],dt,!!i)
 })
}
function advanceTime(){
 const l=life()
 l.actions=0
 if(++l.time===4){l.day++;l.time=0;l.done=[]}
 toast(l.day+'일째 · '+hours[l.time])
 save()
}
function record(id,entry){
 const l=life()
 if(l.done.includes(id))return
 l.done.push(id)
 l.log.unshift(l.day+'일째 '+hours[l.time]+' · '+entry)
 l.log.length=Math.min(24,l.log.length)
 if(++l.actions>=2)advanceTime()
 save()
}
function enterFarm(){
 if(!talk.hidden||s.returnTo)return
 stop();journal.close();endCoastUI()
 const {stage,x,y,face,room,coast,parked,intro}=s
 s.returnTo={stage,x,y,face,room,coast,parked,intro}
 Object.assign(s,{stage:6,x:466,y:556,face:2,room:0,coast:null,parked:null,intro:-1})
 resetResidents();followX=followY=null;resize();update();save()
 toast(s.visitDone?'농장 산책 · 두 가지 활동마다 시간이 흘러요':'앤의 상상 · 내가 초록지붕집에 산다면?')
}
function leaveFarm(){
 stop();journal.close()
 Object.assign(s,s.returnTo);delete s.returnTo
 if(s.room===1&&!roomsClear(s.x,s.y))s.y=s.y<166&&s.x>96?136:218
 followX=followY=null;resize();update();save()
 toast('이야기를 멈춘 곳으로 돌아왔어요')
}
$('farm').onclick=()=>s.returnTo?leaveFarm():enterFarm()
let farmGround
const orchardTrees=[[603,204],[696,240],[794,189],[812,321],[554,270],[149,453],[351,466]]
function farmClear(x,y){
 return x>=73&&y>=166&&x<887&&y<=635&&
 !(x>119&&x<300&&y<256)&&!(x>307&&x<356&&y>285&&y<310)&&
 !(Math.abs(x-440)<19&&Math.abs(y-345)<13)&&
 !orchardTrees.some(([a,b])=>dist(x,y,a,b)<11)&&
 x<brookX(y)-23
}
function brookX(y){return 875+Math.sin(y*.019)*31}
function barn(){
 const trim='#ffe2a1'
 oval(18,0,102,15,shadow)
 panel(-86,-82,172,83,'#983b2e')
 for(let i=-83;i<84;i+=7){
  box(i,-79,5,77,pick(['#ad4630','#c75235','#be4e36','#d36142']))
  box(i,-78,1,76,'#ee9659')
 }
 for(const dx of [-82,79])box(dx,-79,4,79,trim)
 box(-84,-6,168,4,'#683a32')
 for(let i=0;i<65;i++){
  const w=Math.round(91*i/65)
  box(-w,-144+i,w*2,1,i%5?'#a74130':'#cf6848')
 }
 for(const sign of [-1,1]){
  line(0,-146,sign*92,-82,'#412d35',6)
  line(0,-142,sign*92,-78,trim,3)
  const a=sign<0?-33:1
  panel(a,-62,33,63,'#79312b',trim)
  for(let i=0;i<4;i++)box(a+3+7*i,-60,5,58,'#a03e2e')
  line(a+1,-59,a+29,-5,trim,2);line(a+29,-59,a+1,-5,trim,2)
  const x=sign*57
  panel(x-12,-58,24,25,trim)
  panel(x-9,-55,18,19,'#394345')
  box(x,-55,2,19,trim);box(x-9,-47,18,2,trim)
 }
 box(-39,-67,80,5,trim);panel(-13,-113,28,26,'#512f2d',trim)
 for(let i=0;i<6;i++)box(-12,-111+i*4,24,2,'#945342')
 for(let i=0;i<4;i++){
  const x=-103+i%2*25,y=-14-Math.floor(i/2)*15
  panel(x,y,25,15,'#e5a345','#98542d')
  for(let j=0;j<24;j++)box(x+2+R(18),y+1+R(12),4,1,pick([cream,'#b97531']))
  box(x+10,y,2,15,'#996636')
 }
}
function buildFarm(){
 const oldSeed=seed;seed=731
 farmGround=make(farmW,farmH,0,0,()=>{
  box(0,0,farmW,farmH,'#a1b355')
  for(let i=0;i<5800;i++)oval(R(farmW),R(farmH),5+R(20),2+R(9),pick(grass)+'46')
  for(let i=0;i<34000;i++)box(R(farmW),R(farmH),1+R(3),1,pick(grass))
  for(let i=0;i<225;i++)field(R(farmW),R(farmH),26,10,20)
  for(let y=0;y<farmH;y++){
   const x=brookX(y)
   box(x-23,y,58,1,'#637e48');box(x-19,y,52,1,'#68a8a0')
   box(x-15+R(4),y,39,1,'#438d8f');box(x-16+R(29),y,4+R(9),1,'#c1dbb4')
  }
  for(const points of [[[465,710],[470,548],[412,421],[365,326],[215,267]],[[377,345],[553,363],[675,270]],[[563,358],[739,387],[815,405]],[[245,505],[471,551],[665,532],[742,390]]]){
   for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[x,y]=points[i]
    for(let j=0;j<110;j++){
     const p=a+(x-a)*j/110,q=b+(y-b)*j/110
     oval(p,q,19+R(7),14+R(6),'#dcb478')
     for(let k=0;k<54;k++)box(p+R(49)-24,q+R(37)-18,1+R(3),1,pick(['#d29a67','#eabc7c','#f4d696']))
    }
   }
  }
  const trees=props.filter(o=>o.kind!=null)
  for(let y of [96,154,728,776])for(let x=0;x<1030;x+=57){
   if(y>700&&x>379&&x<555)continue
   const o=pick(trees);stamp(o.img,x-o.ax,y-o.ay)
  }
  for(let y=222;y<650;y+=62)for(let x of [18,951]){
   let o=pick(trees);stamp(o.img,x-o.ax,y-o.ay)
  }
  const rail=props.find(o=>o.img.height===29&&o.img.width>155)
  if(rail)for(let x of [76,244,521,689])stamp(rail.img,x,631)
  wrap(215,252,barn)
  wrap(440,345,()=>{
   oval(6,1,23,6,shadow)
   panel(-16,-14,33,15,'#938772')
   for(let i=-14;i<0;i+=5)for(let j=-15;j<12;j+=8)box(j,i,7,4,'#c2af93')
   oval(0,-14,17,6,'#e2c799');oval(0,-14,13,4,'#344950')
   for(let x of [-14,12])box(x,-40,3,26,mahogany)
   for(let i=0;i<16;i++)box(-10-i,-53+i,21+i*2,1,i%4?'#42675a':'#234538')
   box(0,-37,1,19,oak)
  })
  for(let i=0;i<3;i++){
   const y=438+i*24
   panel(604,y,135,19,'#93552e','#613e2d')
   for(let j=0;j<80;j++)box(606+R(128),y+2+R(15),3,2,pick(['#ba7341','#774020']))
   for(let x=613;x<736;x+=17){
    oval(x,y+9,4,4,'#ed8533')
    for(let j=-1;j<=1;j++)oval(x+j*3,y+4+Math.abs(j)*2,3,4,j?'#487430':'#86ae3e')
   }
  }
  for(let i=0;i<48;i++)field(185+R(95),482+R(51),14,7,15)
 })
 seed=oldSeed
}
function farmUpdate(){
 go.classList.remove('boarding');$('help').hidden=true
 label('place',s.y>560?'농장 어귀':s.x<360?s.y<390?'헛간':'들꽃 정원':s.x>765&&s.y>336?'시냇가':s.x>525?s.y<370?'사과 과수원':'텃밭':'우물가')
 if(dreaming())label('goal','상상의 별 '+life().secrets.length+' / 4')
 else label('goal',s.visitDone?'자유 산책':'앤의 상상 속 농장')
 const near=t=>dist(s.x,s.y,...t)<35
 focus=pending&&near(pending)?pending:(dreaming()&&dreams.find(near))||[...residents,...stops].filter(near).sort((a,b)=>dist(s.x,s.y,...a)-dist(s.x,s.y,...b))[0]
 go.hidden=!focus||!talk.hidden
 if(focus)label('go',focus[2]+'　›')
}
function farmSign(x,y){
 if(dreaming())return
 return farmSigns.find(([a,b])=>dist(s.x,s.y,a,b)>=41&&Math.abs(a-x)<30&&Math.abs(b-y-5)<13)
}
function farmTarget(x,y){
 if(dreaming()){
  const star=dreams.find(t=>dist(x,y,t[0],t[1]-19)<26)
  if(star)return star
 }
 return residents.find(([a,b])=>Math.abs(x-a)<19&&y>b-75&&y<b+9)||stops.find(([a,b,,id])=>Math.abs(x-a)<(id==='barn'?72:30)&&y>b-(id==='barn'?130:78)&&y<b+12)
}
function farmAction(t){
 if(dreams.includes(t))return findDream(t)
 if(t[3]==='exit')return leaveFarm()
 const i=residents.indexOf(t),l=life()
 if(i>=0){
  s.face=s.x<t[0]?1:3
  const name=i?'마릴라':'매슈',id=t[3]+l.time
  if(i&&l.bag.daisy&&!l.done.includes('give'))return offer('마릴라가 꽃을 바라봐요',[
   ['데이지를 선물한다',()=>speak([['마릴라','고맙다, 앤. 식탁 위에 놓으니 여기까지 햇살이 비치는 것 같구나.']],()=>{
    l.bag.daisy--;l.friends[1]++;record('give','마릴라에게 데이지를 드렸다.')
   })],
   ['꽃 이야기를 나눈다',()=>speak([['마릴라','줄기 끝을 조금 잘라 물에 담가 두면 오래 간단다.']])]
  ])
  const greeting=!i&&l.done.includes('feed')?'유난히 기분이 좋아 보이더니 네가 당근을 줬구나. 고맙다, 앤.':chatter[i][l.time]
  return speak([[name,greeting],['앤',i?'아주머니가 말씀하시면 흔한 일도 비밀을 배우는 것 같아요.':'아저씨랑 있으면 말없이 있어도 하나도 어색하지 않아요.']],()=>{
   if(!l.done.includes(id))l.friends[i]++
   record(id,name+'와 이야기를 나눴다.')
  })
 }
 if(t[3]==='barn')return speak([['앤',l.time===3?'건초 냄새가 참 좋다. 눈을 감았다 뜨면 또 새로운 아침이겠지?':'건초 위에 누워 잠깐 구름이나 세어 볼까?']],advanceTime)
 farmExplore(t)
}
const items={
 carrot:['당근','텃밭','땅 위로 보이는 잎 아래에 주황색 뿌리가 숨어 있다.'],
 water:['우물물','우물','한 바가지면 작은 밭 한 줄을 적실 수 있다.'],
 daisy:['데이지','들꽃 정원','노란 가운데를 작은 흰 꽃들이 에워싼다.'],
 blossom:['사과꽃','과수원','분홍빛 꽃봉오리가 하얗게 벌어진다.'],
 pebble:['조약돌','시냇가','물살에 오래 구른 돌은 모서리가 둥글다.'],
 horse:['밤색 암말','헛간','말은 소리가 나는 쪽으로 귀를 돌릴 수 있다.'],
 clover:['토끼풀','물을 준 다음 날 텃밭','한 잎에 작은 잎 세 장이 모여 있다.']
}
const harvest={
 veg:['carrot','흙을 살살 털어 내니까 내 머리카락과 꼭 같은 빛이야!'],
 well:['water','두레박 속에 하늘이 한 바가지 담겼어.'],
 flower:['daisy','한 송이만 데려가야지. 나머지는 벌들 몫이니까.'],
 apple:['blossom','가지에서 막 떨어진 꽃이야. 손바닥에 내려앉았어!'],
 brook:['pebble','냇물이 얼마나 오래 다듬어야 돌이 이렇게 매끈해질까?']
}
function remember(id){
 const l=life()
 if(!l.book.includes(id))l.book.push(id)
}
function pack(id){
 const l=life()
 remember(id);l.bag[id]=(l.bag[id]||0)+1
}
function offer(title,choices){
 stop()
 const d=$('offer')
 label('offerTitle',title)
 $('acts').replaceChildren()
 for(const [text,fn] of choices){
  const btn=document.createElement('button');btn.textContent=text
  btn.onclick=()=>{d.close();fn()}
  $('acts').append(btn)
 }
 d.showModal()
}
$('backOut').onclick=()=>$('offer').close()
function farmExplore(t){
 const id=t[3],l=life(),bag=l.bag
 if(id==='horse'){
  remember('horse')
  if(bag.carrot&&!l.done.includes('feed')){
   return offer('암말이 코를 내밀어요',[
    ['당근을 건넨다',()=>speak([['앤','천천히 먹어, 내 손까지 당근인 줄 알겠다!'],['이야기','암말은 아삭아삭 당근을 씹고 앤의 손에 코끝을 비볐어요.']],()=>{
     bag.carrot--;l.friends[0]++;record('feed','암말과 당근 하나를 나눴다.');toast('매슈에게 말 이야기 해 보기')
    })],
    ['조용히 인사한다',()=>speak([['앤','안녕, 오늘도 나를 기억하고 있니?']])]
   ])
  }
  return speak([['앤',l.done.includes('feed')?'아까 당근이 그렇게 맛있었어?':'귀가 이쪽으로 돌아왔어. 텃밭에 가서 당근을 가져올까?']],()=>record('horse','암말의 귀가 나를 향했다.'))
 }
 const [item,line]=harvest[id],name=items[item][0]
 const choices=[]
 if(id==='veg'&&l.waterDay&&l.day>l.waterDay){
  choices.push(['새로 핀 토끼풀 살펴보기',()=>speak([['앤','어제는 여기에 없었는데! 내가 물을 준 자리에서 초록빛 손이 인사를 하네.']],()=>{
   delete l.waterDay;pack('clover');record('clover','토끼풀을 찾았다.')
  })])
 }
 if(id==='veg'&&bag.water&&!l.waterDay){
  choices.push(['우물물 주기',()=>speak([['앤','잘 자라렴. 내일은 어떤 잎이 올라올까?']],()=>{
   bag.water--;l.waterDay=l.day;record('watered','텃밭에 물을 줬다.');toast('다음 날 텃밭을 살펴보세요')
  })])
 }
 if(!l.done.includes(item)){
  choices.push([name+' 챙기기',()=>speak([['앤',line]],()=>{
   pack(item);record(item,name+(item==='daisy'?'를':'을')+' 가방에 담았다.');toast(name+' +1 · 가방에 담았어요')
  })])
 }
 if(choices.length>1)return offer(t[2],choices)
 if(choices.length)return choices[0][1]()
 speak([['앤',id==='veg'&&l.waterDay?'내일 아침에 다시 와 봐야지.':items[item][2]+' 내일도 여기에 올 수 있겠지?']])
}
function bagPage(){
 const l=life(),box=$('satchel')
 box.replaceChildren()
 function row(title,body){
  const div=document.createElement('div'),b=document.createElement('b'),p=document.createElement('p')
  b.textContent=title;p.textContent=body
  div.append(b,p);box.append(div)
 }
 const contents=Object.entries(l.bag).filter(([,v])=>v).map(([k,v])=>items[k][0]+' × '+v)
 row('가방',contents.join('　')||'농장에서 들꽃을 찾거나 우물물을 길어 보세요.')
 row('함께한 추억','매슈 '+l.friends[0]+'번　·　마릴라 '+l.friends[1]+'번')
 row('자연 도감　'+l.book.length+' / '+Object.keys(items).length,'텃밭에 물을 주고 다음 날 다시 와 보세요.')
 for(const [key,[name,where,fact]] of Object.entries(items)){
  const seen=l.book.includes(key)
  row(seen?name:'？　'+where,seen?where+' · '+fact:'아직 발견하지 못했어요.')
 }
}
function farmDraw(){
 if(!farmGround)buildFarm()
 const k=1-Math.exp(-dtCamera*10)
 followX=followX==null?s.x:followX+(s.x-followX)*k
 followY=followY==null?s.y:followY+(s.y-followY)*k
 camX=Math.round(cap(followX-vw*.5,0,farmW-vw))
 camY=Math.round(cap(followY-vh*(talk.hidden?.58:.49),0,farmH-vh))
 c=view;c.save();c.translate(-camX,-camY);stamp(farmGround,0,0)
 if(!dreaming()){
  c.save();c.font='11px Book';c.textAlign='center'
  for(const [x,y,name] of farmSigns){
   if(dist(s.x,s.y,x,y)<41)continue
   c.fillStyle='#6b3a22';c.fillRect(x-2,y+3,4,8)
   c.fillStyle='#ffd588';c.fillRect(x-29,y-14,58,19)
   c.fillStyle='#573325';c.fillRect(x-29,y-13,58,17)
   c.fillStyle='#ffedbc';c.fillText(name,x,y)
  }
  c.restore()
 }
 if(life().waterDay){
  for(let x=610;x<737;x+=13){
   if(life().day>life().waterDay)flower(x,503,'#fff7ce')
   else oval(x,506,5,2,'#562d2299')
  }
 }
 const list=[]
 function addActor(x,y,fn){list.push({x,y,fn})}
 addActor(320,304,()=>{oval(9,0,28,5,shadow);stamp(ponies[0],-32,-55)})
 const trees=props.filter(o=>o.kind===3)
 for(const [x,y] of orchardTrees){
  const o=trees[x%trees.length]
  list.push({...o,x,y})
 }
 residents.forEach((n,i)=>addActor(n[0],n[1],()=>{
  const facing=n.walking?n.face:s.x<n[0]?3:1
  drawWalker(n,n[0]-Math.round(n[0]),n[1]-Math.round(n[1]),!!i,facing,true)
  if(!talk.hidden&&$('who').textContent.endsWith(i?'마릴라':'매슈'))bubble(0,-81)
 }))
 list.push({x:s.x,y:s.y,player:true})
 list.sort((a,b)=>a.y-b.y)
 for(const o of list){
  if(o.player){oval(o.x,o.y,12,4,shadow);drawAnne()}
  else if(o.fn)wrap(o.x,o.y,o.fn)
  else scenery(o,[[s.x,s.y,49],...residents.map(n=>[n[0],n[1],49])])
 }
 const hour=life().time
 box(camX,camY,vw,vh,['#ffde9014','#fff08309','#ef752c42','#17214c93'][hour])
 if(hour>=2){
  glow(216,220,74,.65);glow(440,316,35,.4)
  for(let j=0;j<36;j++)glow((j*97)%940,200+(j*47)%400+Math.sin(j+elapsed)*6,5,.48+Math.sin(elapsed*2+j)*.24)
 }
 stars()
 if(path.length)oval(...path[0],5,3,cream)
 if(talk.hidden&&!dreaming())for(const t of stops)if(t!==focus)marker(t[0],t[1]-25,true)
 c.restore()
}
function farmMap(ctx){
 if(!farmGround)buildFarm()
 ctx.drawImage(farmGround,0,0,620,253)
 ctx.font='bold 19px Book';ctx.textAlign='center'
 for(let [x,y,name] of stops){
  const a=x*620/farmW,b=y*253/farmH+(name==='밤색 암말'?14:0)
  if(name===stops[0][2])name="출구"
  if(name===stops[1][2])name="헛간"
  const w=ctx.measureText(name).width+12
  ctx.fillStyle='#214634';ctx.fillRect(a-w/2,b-24,w,23)
  ctx.fillStyle=milk;ctx.fillText(name,a,b-7)
 }
 ctx.fillStyle='#b63325';ctx.strokeStyle=milk;ctx.lineWidth=3
 ctx.beginPath();ctx.arc(s.x*620/farmW,s.y*253/farmH,7,0,pi*2);ctx.fill();ctx.stroke()
 const l=life()
 label('route',l.day+'일째 '+hours[l.time]+' · 빨간 점은 나 · 헛간에서 쉬면 시간이 흘러요')
 if(dreaming()){
  label('route','헛간 남쪽 · 과수원 · 시냇물 · 꽃밭에서 빛나는 별을 찾아보세요')
  for(const [i,[x,y]] of dreams.entries()){
   ctx.fillStyle=life().secrets.includes(i)?'#ddd':'#fff8a2'
   ctx.font='bold 24px serif';ctx.fillText('★',x*620/farmW,y*253/farmH)
  }
 }
 for(const [x,y,name] of residents){
  ctx.font='bold 17px Book';ctx.fillStyle='#ffefc1';ctx.fillRect(x*620/farmW-29,y*253/farmH+3,58,20);ctx.fillStyle='#693423';ctx.fillText(name.split('와')[0],x*620/farmW,y*253/farmH+19)
 }
}

// The stars can be collected in any order. Leaving the dream keeps discoveries.
const dreams=[
 [144,349,'구름을 싣는 마차','헛간을 열면 구름들이 밤색 암말 뒤를 줄지어 따라갈 거야.'],
 [629,259,'꽃잎 우체국','사과꽃 한 장에 편지를 써서 바람 편에 부쳐야지. 누구에게 제일 먼저 닿을까?'],
 [799,467,'별의 징검다리','물결 위에 별을 한 줄로 놓으면 밤하늘까지 건너갈 수 있겠어.'],
 [279,547,'요정들의 무도회','이슬 한 방울이 구두라면, 데이지가 이렇게 많은데 춤출 상대가 없겠어?']
]
const dreaming=()=>s.returnTo&&life().dream
function dreamLabel(){
 label('dream',dreaming()?'현실로':'✧ 상상')
 $('dream').setAttribute('aria-pressed',!!dreaming())
}
$('dream').onclick=()=>{
 stop();const l=life();l.dream=!l.dream;dreamLabel();save()
 toast(l.dream?'숨은 별을 찾아보세요 · 지도에 단서가 있어요':'다시 초록지붕집 농장으로')
}
function findDream(t){
 const i=dreams.indexOf(t),l=life()
 speak([['앤의 상상　·　'+t[2],t[3]]],()=>{
  if(!l.secrets.includes(i)){
   l.secrets.push(i)
   if(l.secrets.length===4){
    vision={start:elapsed,water:true}
    speak([['앤','꽃밭과 나무와 시냇물과 헛간이 별 하나로 이어졌어. 이건 나만의 별자리야!'],['앤','돌아가는 길을 잊어버리면 저 별을 따라오면 돼. 이름은…… 집으로 가는 별!']])
   }else toast('상상 수첩 · '+l.secrets.length+' / 4')
  }
 })
}
function stars(){
 if(!dreaming())return
 const t=reduced.matches?0:elapsed
 box(camX,camY,vw,vh,'#31195a59')
 c.save()
 c.globalCompositeOperation='screen'
 for(let j=0;j<6;j++)glow(135+j*151,238+Math.sin(j*3+t*.38)*116,158,.33)
 for(let j=0;j<110;j++){
  const x=(j*239+Math.sin(j+t)*11)%954,y=(j*47+t*8)%712
  box(x,y,2,1,'#fff8d9')
  if(j%7===0)glow(x,y,7,.55)
 }
 c.restore()
 if(life().secrets.length===4)for(const [a,b] of [[0,1],[1,2],[2,3],[3,0]]){
  line(dreams[a][0],dreams[a][1],dreams[b][0],dreams[b][1],'#ffe89b70')
 }
 for(const [i,[x,y]] of dreams.entries()){
  const found=life().secrets.includes(i)
  glow(x,y-19,found?16:42,found?.4:.85)
  for(let j=0;j<4;j++){
   const angle=t+j*pi/2
   box(x+Math.cos(angle)*15,y-19+Math.sin(angle)*11,2,2,'#fff6b5')
  }
  for(let j=-9;j<=9;j++){
   const w=Math.floor(9/(Math.abs(j)+1))
   box(x-w,y-19+j,w*2+1,1,found?'#f8c691':'#fffac7')
  }
 }
}

// Memories add short lines to existing scenes without gating a chapter.
function withMemories(lines){
 const l=s.life
 if(!l||s.returnTo)return lines
 const extra=[]
 if(lines===events[1][3]&&l.friends[0])extra.push('아저씨, 이상하죠? 전부터 아저씨랑 헛간 앞에서 이야기를 나눴던 것만 같아요.')
 if(lines===events[2][3]&&l.book.includes('blossom'))extra.push('상상 속 과수원에서 손에 받았던 꽃잎이 여기서는 하늘을 다 덮었어요!')
 if(lines===events[3][3]&&l.book.includes('pebble'))extra.push('저 잔잔한 물에 납작한 돌을 하나 던지면 빛의 동그라미가 몇 개나 생길까요?')
 if(lines===story[5][3]&&l.secrets.includes(1))extra.push('꽃잎 우체국에 편지를 맡긴다면 이 방에 더 있게 해 달라고 써야지.')
 if(lines===story[9][3]&&l.friends[1])extra.push('상상 속에서는 아주머니께 데이지도 드렸어요. 언젠가 진짜로 드릴 수 있을까요?')
 if(lines===chapters[4][1]&&l.secrets.length===4)extra.push('밤길에 집으로 가는 별을 찾으면, 그 별이 저도 데려다줄까요?')
 return extra.length?[...lines.slice(0,-1),...extra.map(text=>['앤',text]),lines.at(-1)]:lines
}
