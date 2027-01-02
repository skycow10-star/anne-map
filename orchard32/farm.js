'use strict'
const gate=[2064,665,'농장 산책'],farmW=960,farmH=740
const gateHere=()=>farmReady()&&!s.room&&!s.coast&&!s.returnTo&&s.stage>=5
const stops=[
 [465,604,'산책 전 장소로','exit'],
 [215,270,'헛간 둘러보기','barn'],
 [320,310,'밤색 암말','horse'],
 [696,253,'사과나무','apple'],
 [672,471,'텃밭','veg'],
 [440,355,'우물','well'],
 [234,515,'꽃밭','flower'],
 [818,408,'시냇가','brook'],[391,248,'닭장','coop']
]
const hours=['아침','한낮','노을','밤']
function life(){
 return s.life??={day:1,time:0,seconds:0,done:[],log:[],bag:{},book:[],friends:[0,0],secrets:[]}
}
const plans=[
 [[274,323],[562,407],[740,331],[367,542]],
 [[572,486],[480,310],[345,414],[526,569]]
]
const residents=[[274,323,'매슈와 이야기','matthew'],[572,486,'마릴라와 이야기','marilla']]
const chatter=[
 ['암말한테 갈 참이니? 그 녀석은 당근이라면 사족을 못 쓴단다.','한낮엔 밭일을 잠깐 쉬어야지. 그늘에서 나랑 좀 쉴 테냐?','글쎄다, 저 사과나무는 내가 어릴 때도 저만큼 컸던 것 같은데.','저 밝은 별이 보이니? 집에 오는 길엔 늘 저 별을 찾았단다.'],
 ['당근은 잎 가까이 쥐고 뽑아야 한다. 흙이 좀 묻어도 괜찮아.','우물물을 한 바가지 떠 두렴. 어린 싹에 줄 만큼만 말이다.','들꽃이라도 한 송이 꽂아 두면 부엌이 환해지겠구나.','찬 이슬이 내리니 조심하렴. 오늘 본 꽃 이름은 다 기억하니?']
]
function resetResidents(){
 resetPasture()
 residents.forEach((n,i)=>{if(!i&&afterLoss()){n[0]=n[1]=-999;n.walking=false;return}[n[0],n[1]]=plans[i][life().time];n.walking=false;n.destination=life().time;n.bend=null;adultSteps.delete(n)})
}
function walkResidents(dt){
 if(!talk.hidden)return
 residents.forEach((n,i)=>{
  if(!i&&afterLoss()){n[0]=n[1]=-999;return}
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
function record(id,entry,guest){
 const l=life()
 if(l.done.includes(id))return
 rememberDay(id);noteAction(id)
 l.done.push(id);markPlan(id);(l.shared??={})[id]=l.day
 if(id!=='meal'||guest!==null)beginThread(id,guest)
 l.log.unshift(l.day+'일째 '+hours[l.time]+' · '+entry)
 l.log.length=Math.min(24,l.log.length)

 save()
}
function enterFarm(){
 if(!farmReady()||!talk.hidden||s.returnTo)return
 if(s.life)delete s.life.together
 stop();journal.close();endCoastUI()
 const {stage,x,y,face,room,coast,parked,intro}=s
 s.returnTo={stage,x,y,face,room,coast,parked,intro}
 Object.assign(s,{stage:6,x:466,y:556,face:2,room:0,coast:null,parked:null,intro:-1})
 resetResidents();followX=followY=null;resize();update();save()
 toast('왼쪽 시계를 누르면 내 하루가 열려요')
}
function leaveFarm(){
 stop();journal.close()
 Object.assign(s,s.returnTo);delete s.returnTo
 if(s.room===1&&!roomsClear(s.x,s.y))s.y=s.y<166&&s.x>96?136:218
 followX=followY=null;resize();update();save()
 toast('산책을 시작한 곳으로 돌아왔어요')
}
$('farm').onclick=()=>s.returnTo?leaveFarm():enterFarm()
let farmSeason=-1,farmGround
const grove=[[505,186],[608,181],[715,186],[816,183],[515,263],[696,240],[805,262],[518,337],[711,333],[814,341]]
const appleStops=grove.map(([x,y])=>[x,y+14,'사과나무','apple'])
const orchardTrees=[...grove,[149,453],[351,466]]
function farmClear(x,y){
 return x>=73&&y>=166&&x<887&&y<=635&&
 !(x>353&&x<424&&y>172&&y<233)&&!(x>119&&x<300&&y<256)&&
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
 farmSeason=quarter()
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
  for(const points of [[[465,710],[470,548],[412,421],[365,326],[215,267]],[[377,345],[553,363],[616,270],[628,165]],[[557,295],[785,293]],[[563,358],[739,387],[815,405]],[[245,505],[471,551],[665,532],[742,390]]]){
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
   const o=pick(trees);stamp(dressedLayer(o).img,x-o.ax,y-o.ay)
  }
  for(let y=222;y<650;y+=62)for(let x of [18,951]){
   let o=pick(trees);stamp(dressedLayer(o).img,x-o.ax,y-o.ay)
  }
  const rail=props.find(o=>o.img.height===29&&o.img.width>155)
  if(rail)for(let x of [76,244,521,689])stamp(rail.img,x,631)
  stamp(yearArt(false,202,163),114,93)
  const well=$('yearWell'),size=well.naturalWidth/2
  oval(441,342,27,7,shadow)
  c.drawImage(well,(farmSeason%2)*size,Math.floor(farmSeason/2)*size,size,size,406,278,68,68)
  for(const [x,y] of grove){
   oval(x,y,43,9,'#40522444')
   for(let i=0;i<39;i++)box(x+R(76)-38,y+R(20)-10,2,1,pick(['#fffcee','#ffdad1','#fad1b1']))
  }
  paintGarden()
  for(let i=0;i<48;i++)field(185+R(95),482+R(51),14,7,15)
 })
 seed=oldSeed
}
function farmUpdate(){
 go.classList.remove('boarding');$('help').hidden=true
 label('place',dist(s.x,s.y,391,248)<75?'헛간 옆 닭장':s.y>560?'농장 어귀':s.x<360?s.y<390?'헛간':'들꽃 정원':s.x>765&&s.y>336?'시냇가':s.x>525?s.y<370?'사과 과수원':'텃밭':'우물가')
 if(dreaming())label('goal','상상의 별 '+life().secrets.length+' / 4')
 else label('goal',life().plan&&!life().plan.complete?planStep(life().plan.id)[0]:'자유 산책')
 const near=t=>dist(s.x,s.y,...t)<(t===stops[8]?32:35)
 focus=pending&&near(pending)?pending:(dreaming()&&dreams.find(near))||[...residents,henSpot,...stops,...appleStops,...wildflowers('farm')].filter(t=>near(t)&&(t!==stops[6]||!life().done.includes('daisy'))).sort((a,b)=>dist(s.x,s.y,...a)-dist(s.x,s.y,...b))[0]
 go.hidden=!focus||!talk.hidden
 if(!pending&&(focus===stops[2]||focus===henSpot)){
  const facing=[pasture.mare,pasture.hen].find(a=>a.near&&near(a.spot)&&s.face===(a.x<s.x?3:1))
  if(facing)focus=facing.spot
 }
 const feedable=!go.hidden&&focus===stops[2]&&!!life().bag.carrot&&!life().done.includes('feed')
 go.classList.toggle('paired',feedable)
 $('fieldExtra').hidden=!feedable
 if(feedable)label('fieldExtra','당근 주기')
 if(focus){
  const horse=focus===stops[2],apple=focus[3]==='apple'
  const ripe=apple&&branchStatus(treeIndex(focus)).ripe
  const caption=horse?'쓰다듬기':focus===henSpot||focus===stops[8]?henAction(focus):focus===stops[6]?'데이지 따기':ripe?'사과 따기 · '+ripe:apple?branchLabel(focus):focus[2]
  label('go',caption+(horse||ripe||focus[3]==='wild'?'':'　›'))
 }
 if(gardenActive()&&focus===stops[4])go.hidden=true
}
function farmSign(x,y){
 if(dreaming())return
 return Math.abs(x-515)<27&&y>=498&&y<=569
}
function farmTarget(x,y){
 if(dreaming()){
  const star=dreams.find((t,i)=>{
   const [a,b,d]=dreamBounds(i)
   return dist(x,y,t[0],t[1]-19)<26||dist(x,y,a,b)<d*.45
  })
  if(star)return star
 }
 if(!dreaming()){
  const bloom=flowerHit('farm',x,y)
  if(bloom)return bloom
  if(nestCount()&&Math.abs(x-360)<19&&Math.abs(y-225)<20)return stops[8]
  const pet=animalAt(x,y)
  if(pet)return pet
 }
 if(!dreaming()&&x>344&&x<464&&y>144&&y<266)return stops[8]
 if(!dreaming()){
  const tree=appleStops.filter(([a,b])=>Math.abs(x-a)<49&&y>b-104&&y<b).sort((a,b)=>dist(x,y,a[0],a[1]-58)-dist(x,y,b[0],b[1]-58))[0]
  if(tree)return tree
 }
 return residents.find(([a,b])=>Math.abs(x-a)<19&&y>b-75&&y<b+9)||stops.find(([a,b,,id])=>id!=='horse'&&(id!=='flower'||!life().done.includes('daisy'))&&Math.abs(x-a)<(id==='barn'?72:30)&&y>b-(id==='barn'?130:78)&&y<b+12)
}
function farmAction(t,skipStory=false){
 if(dreams.includes(t))return findDream(t)
 if(t[3]==='wild')return pickDaisy(t)
 if(t===stops[8]||t===henSpot)return coopOnMap(t)
 if(t===stops[2])return petOnMap(pasture.mare)
 if(t===stops[6])return pickDaisy(t)
 if(t[3]==='apple'&&branchStatus(treeIndex(t)).ripe)return pickApples(t)
 if(t[3]==='well'){fillCan(true);takeVaseWater();return}
 if(t[3]==='exit')return leaveFarm()
 if(!skipStory&&visitThread(t))return
 const i=residents.indexOf(t),l=life()
 if(i>=0){
  if(i===1&&marillaFlowers())return
  s.face=s.x<t[0]?1:3
  const name=i?'마릴라':'매슈',id=t[3]+l.time
  if(i&&l.bag.daisy&&!l.done.includes('give')&&!thread('give'))return offer('마릴라가 꽃을 바라봐요',[
   ['데이지를 선물한다',()=>speak([['마릴라',wishState().memories.give?'꽃병에 새 꽃을 꽂아야겠구나. 고맙다, 앤.':'고맙다, 앤. 우물에서 물을 좀 길어 오겠니? 이 꽃에 어울릴 병이 하나 있단다.']],()=>{
    l.bag.daisy--;l.friends[1]++;record('give','마릴라에게 데이지를 드렸다.')
   })],
   ['이야기 나누기',()=>familyChat(1)]
  ])
  return familyChat(i)
 }
 if(t[3]==='barn')return dayBook()
 farmExplore(t)
}
const items={
 orchardApple:['사과','사과 과수원','꽃가루가 닿은 사과꽃에서 작은 열매가 자랐다.'],
 egg:['달걀','닭장','닭장에 깨끗한 물과 모이를 챙겨 둔 날의 선물.'],
 honey:['꽃꿀','사과 과수원','벌이 꽃을 옮겨 다닐 때 꽃가루도 함께 건너간다.'],
 carrot:['당근','텃밭','땅 위로 보이는 잎 아래에 주황색 뿌리가 숨어 있다.'],
 water:['우물물','우물','한 바가지면 작은 밭 한 줄을 적실 수 있다.'],
 daisy:['데이지','들꽃 정원','노란 가운데를 작은 흰 꽃들이 에워싼다.'],
 blossom:['사과꽃','과수원','분홍빛 꽃봉오리가 하얗게 벌어진다.'],
 pebble:['조약돌','시냇가','물살에 오래 구른 돌은 모서리가 둥글다.'],
 horse:['밤색 암말','헛간','말은 소리가 나는 쪽으로 귀를 돌릴 수 있다.'],
 potato:['감자','텃밭','흙 속에서 굵어진 줄기를 캐서 먹는다.'],
 berry:['딸기','텃밭','첫 수확 뒤에도 뿌리를 남기면 다시 열매를 맺는다.'],
 pumpkin:['호박','텃밭','넓은 잎 아래에서 열매가 익는다.'],
 clover:['토끼풀','텃밭','한 잎에 작은 잎 세 장이 모여 있다.']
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
 if(looking)leaveLook()
 const d=$('offer')
 label('offerTitle',title)
 $('acts').replaceChildren()
 for(const [text,fn] of choices){
  const btn=document.createElement('button');btn.textContent=text
  btn.onclick=()=>{d.close();fn()}
  $('acts').append(btn)
 }
 d.classList.toggle('onPath',farmReady()&&!s.quest&&choices.length<=4)
 if(d.classList.contains('onPath'))d.show()
 else d.showModal()
}
document.addEventListener('pointerdown',e=>{
 const d=$('offer')
 if(d.open&&d.classList.contains('onPath')&&!d.contains(e.target))d.close()
},true)
$('backOut').onclick=()=>$('offer').close()
function farmExplore(t,skipStory=false){
 const id=t[3],l=life(),bag=l.bag
 if(id==='horse')return petOnMap(pasture.mare)
 const [item,line]=harvest[id],name=items[item][0]
 const choices=[]
 if(id==='apple')orchardOptions(t,choices)
 if(id==='apple')choices.push(['꽃잎을 바구니로 받기',()=>catchPetals(true)])
 if(id==='veg')return garden()
 if(!l.done.includes(item)){
  choices.push([name+' 챙기기',()=>speak([['앤',line]],()=>{
   pack(item);record(item,name+(item==='daisy'?'를':'을')+' 가방에 담았다.');toast(name+' +1 · 가방에 담았어요')
  })])
 }
 if(choices.length>1)return offer(id==='apple'?branchLabel(t):t[2],choices)
 if(choices.length)return choices[0][1]()
 speak([['앤',items[item][2]+' 내일도 여기에 올 수 있겠지?']])
}
function bagPage(){
 const box=$('satchel')
 box.replaceChildren()
 function row(title,body){
  const div=document.createElement('div'),b=document.createElement('b'),p=document.createElement('p')
  b.textContent=title;p.textContent=body
  div.append(b,p);box.append(div)
 }
 if(!farmReady()){
  if(opening())return row('린드 부인의 창가','매슈가 어디로 가는지 살펴보세요.')
  if(s.spring?.name)row('지붕널 더미에 붙인 이름',s.spring.name)
  if(s.spring?.stationCatch)row('산벚나무 아래','책갈피로 간직한 꽃잎 한 장')
  if(stationTime())row('기차가 떠난 뒤','산벚나무 아래서 꽃을 받거나 지붕널 더미에 이름을 붙여 보세요.')
  else if(!box.children.length)row('여행 수첩','길에서 발견한 장면은 수첩에 남아요.')
  return
 }
 const l=life(),a=spring()
 row('나의 봄날','꽃잎 '+a.petals+'장　·　최고 기록 '+a.best+'점　·　수확 '+a.harvest+'회'+(a.wreath?'　·　꽃고리 완성':''))
 if(l.pets)for(const id of ['mare','hen']){
  const pet=l.pets[id]
  if(pet)row(animalName(id),animalRank(id)+' · '+pet.days+'일 동안 돌봤어요'+(pet.keepsake?'　'+petMemory(id):''))
 }
 if(l.orchard)row('사과 과수원',orchardSummary())
 if(a.name)row('내가 붙인 이름',a.name+'　·　브라이트 리버 역')
 const contents=Object.entries(l.bag).filter(([,v])=>v).map(([k,v])=>items[k][0]+' × '+v)
 row('물뿌리개',spring().water+' / '+capacity()+'　·　물통과 우물에서 채울 수 있어요')
 row('가방',contents.join('　')||'농장에서 들꽃을 찾거나 우물물을 길어 보세요.')
 for(const [i,name] of ['매슈','마릴라'].entries())row(name,['조금씩 알아가는 중',i?'내 몫을 챙겨 주신다':'내 발소리를 알아보신다',i?'내 상상 이야기를 기다리신다':'함께 별을 찾는 사이'][bond(i)])
 row('자연 도감　'+l.book.length+' / '+Object.keys(items).length,'텃밭에 물을 주고 다음 날 다시 와 보세요.')
 for(const [key,[name,where,fact]] of Object.entries(items)){
  const seen=l.book.includes(key)
  row(seen?name:'？　'+where,seen?where+' · '+fact:'아직 발견하지 못했어요.')
 }
}
function farmDraw(){
 if(!farmGround||farmSeason!==quarter())buildFarm()
 // Crossing the garden boundary changes tools only, never the camera target.
 const looking=dreaming()&&wonder>=0&&!talk.hidden
 const aim=looking?dreamBounds(wonder):[s.x,s.y,0]
 const above=looking?Math.min(s.y-vh*.53,aim[1]-aim[2]*.5-9):s.y-vh*.53
 const dy=looking?Math.max(above,s.y-safeFoot(vh)+6):s.y-safeFoot(vh*.53)
 trackCamera('farm',edgePan((s.x+aim[0])*.5-vw*.5,farmW-vw,vw),edgePan(dy,farmH-vh,vh))
 c=view;c.save();c.translate(-camX,-camY);paintQuarter(true)
 paintPlots()
 const list=[]
 function addActor(x,y,fn){list.push({x,y,fn})}
 gardenKeepsakes(addActor)
 for(const [x,y] of wildflowers('farm'))addActor(x,y,()=>fieldDaisies(0,0))
 if(!life().done.includes('daisy'))addActor(234,515,()=>fieldDaisies(0,0))
 addActor(776,474,drawBarrel);poultry(addActor)
 if(!dreaming())addActor(515,562,waypost)
 addActor(pasture.mare.x,pasture.mare.y,drawMare)
 const trees=props.filter(o=>o.kind===3)
 for(const [x,y] of orchardTrees){
  const o=x>460?fruitTree(x,y):dressedLayer(trees[x%trees.length])
  list.push({...o,x,y})
 }
 addActor(752,261,()=>stamp(tintScenery(pipTile(2,63),false,quarter()),-31,-55))
 residents.forEach((n,i)=>addActor(n[0],n[1],()=>{
  const facing=n.walking?n.face:s.x<n[0]?3:1
  drawWalker(n,n[0]-Math.round(n[0]),n[1]-Math.round(n[1]),!!i,facing,true)
  if(!talk.hidden&&$('who').textContent.endsWith(i?'마릴라':'매슈'))bubble(0,-81)
 }))
 if(dreaming())dreams.forEach(([x,y],i)=>list.push({x,y:y-32,fn:()=>{c.save();c.translate(-x,32-y);dreamImage(i);c.restore()}}))
 list.push({x:s.x,y:s.y,player:true})
 list.sort((a,b)=>a.y-b.y)
 for(const o of list){
  if(o.player){oval(o.x,o.y,12,4,shadow);drawAnne()}
  else if(o.fn)wrap(o.x,o.y,o.fn)
  else scenery(o,[[s.x,s.y,49],[pasture.mare.x,pasture.mare.y,51],[pasture.hen.x,pasture.hen.y,26],...residents.map(n=>[n[0],n[1],49])])
 }
 drawFeed();if(quarter()===0&&!rainToday())appleBlossoms();gardenFX();mementoArt();drawFieldResult()
 const hour=life().time
 box(camX,camY,vw,vh,['#ffde9014','#fff08309','#ef752c42','#17214c93'][hour])
 if(hour>=2){
  glow(562,394,61,.85);glow(782,394,61,.85)
  glow(216,220,74,.65);glow(440,316,35,.4)
  for(let j=0;j<36;j++)glow((j*97)%940,200+(j*47)%400+Math.sin(j+elapsed)*6,5,.48+Math.sin(elapsed*2+j)*.24)
 }
 if(quarter()===3)box(camX,camY,vw,vh,"#b8d8ff21")
 if(quarter()===0||rainToday()||weather(life().day)!=="꽃바람")drawWeather()
 seasonBreeze()
 stars()
 if(path.length)oval(...path[0],5,3,cream)

 c.restore()
}
function farmMap(ctx){
 if(!farmGround||farmSeason!==quarter())buildFarm()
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
 stop();const l=life();l.dream=!l.dream;wonder=-1;dreamLabel();update();save()
 toast(l.dream?'풍경 속 상상을 눌러 보세요':'다시 초록지붕집 농장으로')
}
function findDream(t){
 const i=dreams.indexOf(t),l=life()
 wonder=i;wonderAt=elapsed
 speak([['앤의 상상　·　'+t[2],t[3]]],()=>{
  if(!l.secrets.includes(i)){
   l.secrets.push(i)
   if(l.secrets.length===4)beginThread("stars")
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
 box(camX,camY,vw,vh,'#31195a39')
 c.save()
 c.globalCompositeOperation='screen'
 for(let j=0;j<6;j++)glow(135+j*151,238+Math.sin(j*3+t*.38)*116,158,.13)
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
  if(!found)glow(x,y-12,10,.65+.22*Math.sin(t*3))
 }
}
