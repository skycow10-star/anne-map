'use strict'
// This is an independent seven-day game. The base game's rooms, field tools,
// walkers and text are shared. Only this page selects the week rules.
const diary=()=>s.week
const treeSeat=[351,487,'나무 아래','nest40']
const fallen=[[291,433],[452,518],[529,375],[227,395],[493,300],[317,546],[670,358]]
const projects={
 flag:['꽃 그네',{twig:1,daisy:2},'매슈가 두 줄을 단단히 묶고 나는 꽃을 달았다.'],
 pool:['새들의 샘',{pebble:1,water:1},'바가지 하나만 한 호수에 첫 손님이 찾아왔다.'],
 quilt:['딸기빛 돗자리',{cloth:1,daisy:1},'빨간 체크무늬 사이로 풀잎이 삐죽 솟았다.'],
 shelf:['작은 책꽂이',{twig:2},'비가 오기 전엔 책을 챙기기로 했다.'],
 lamp:['유리등',{jar:1,pebble:1},'유리병에 별 하나를 가두었다.']
}
Object.assign(items,{twig:['나뭇가지','농장','잎이 붙은 갈색 가지'],cloth:['체크 천','잡화점','돗자리 감'],jar:['유리병','잡화점','등불을 만들 수 있다.'],cake:['작은 파이','부엌','달걀과 당근으로 구운 간식']})
const place40={twig:'농장 풀밭',cloth:'잡화점',jar:'잡화점',daisy:'들꽃 정원',pebble:'시냇가',water:'우물',carrot:'텃밭',egg:'닭장'}
const hints40=['','그네에 달 데이지가 한 송이 모자라. 나무 왼쪽 꽃밭으로 가 볼까?','오늘 저녁에 린드 부인이 오신대. 그 전에 뭘 해 볼까?','비가 그치면 새들이 목을 축이러 오겠지. 냇가 돌이랑 우물물이 있으면…','주일학교에 가는 길엔 무슨 꽃이 피었을까?','저 너머에 내 또래 여자아이가 산대. 내가 만든 자리를 보여 줘도 될까?','다이애나가 나무 밑에서 기다린댔어. 무얼 가져왔을까?','오늘은 둘이 나무 밑에서 소풍을 하기로 한 날이야!']
const date40=['','첫 아침','저녁 손님','빗소리','주일 아침','울타리 너머','둘만의 집','소풍날']
const due40=()=>[0,0,9,10,11,12,0,0][life().day]
const waiting40=()=>due40()>s.novel.done
const story40=['','','린드 부인의 방문','매슈의 발소리','주일학교에 가기','배리네에 인사 가기']
const baseMorning40=nextMorning,baseLane40=openLane,baseLines40=eventLines,baseFarm40=farmAction,baseTown40=townAction,baseTarget40=farmTarget,baseUpdate40=farmUpdate,baseSeason40=season
const worth40={carrot:2,potato:3,berry:4,pumpkin:5,clover:1,daisy:1,egg:2,orchardApple:2,honey:3,blossom:1,twig:1,cake:5}
function count40(id){return life().bag[id]||0}
function name40(id){return items[id]?.[0]||id}
function has40(cost){return Object.entries(cost).every(([id,n])=>count40(id)>=n)}
function pay40(cost){for(const [id,n] of Object.entries(cost))life().bag[id]-=n}
function jot40(note){
 const w=diary()
 w.diary.push({day:life().day,note});save()
}
function work40(note){
 const w=diary(),l=life()
 if(w.spent>=3)return false
 w.spent++;l.seconds=daylight[w.spent];updateHour()
 jot40(note);update();return true
}
function room40(){
 if(diary().spent<3&&!diary().finished)return true
 offer('날이 저물었어요. 산책과 가벼운 일은 더 할 수 있어요.',[['하루 마치기',bedtime],['조금 더 걷기',()=>{}]])
 return false
}
function sheet40(title,sub,rows){
 springPanel(title,sub,rows)
 playBox.classList.add('paper40')
 playBox.querySelector('small').textContent='초록지붕집    ✽    '+life().day+' / 7    ·    '+weather(life().day)
}
function weekStart(){
 const w=diary()
 if(!w.started){
  w.started=true
  life().bag.twig=1;life().bag.daisy=1;life().bag.carrot=1
  life().nestEggs=1;life().eggReady=true
  spring().plots[2]={kind:3,days:3,age:.6,wet:false}
  speak([['매슈','그래, 앤. 이제 여기가 네 집이니 저 나무 밑도 네 마음대로 써 보렴.'],['앤','정말요? 그럼 두 사람이 앉을 자리를 만들래요. 아직 만나지도 않은 친구를 위해서요!'],['앤','데이지가 한 송이 더 있으면 그네를 만들 수 있겠어. 나무 왼쪽 풀밭에 하얀 꽃이 보이던데…']])
 }else if(w.finished)update()
 else if(s.quest)toast('제'+s.quest.n+'장 · '+episode()[2])
 update();save()
}
function weekHud(){
 if(!s.week)return
 const w=diary(),l=life(),free=!s.quest&&talk.hidden
 if(!s.quest){
  if(s.returnTo&&dist(s.x,s.y,351,487)<86)label('place',s.novel.done>=12?'둘만의 놀이터':'큰 나무 아래')
  label('timeName',l.day+'/7 · '+hours[l.time])
  label('timeLeft',weather(l.day))
  $('timeLeft').hidden=false
  label('goal',w.finished?'소풍의 추억':w.spent===3?'오늘 밤 · 하루 마치기':'여유  '+'◆'.repeat(3-w.spent)+'◇'.repeat(w.spent))
 }
 $('wishes').hidden=!free
 label('wishes','가방')
 $('wishes').classList.remove('unread')
 if(free)label('wander',w.finished?'일기':w.spent===3?'하루 마치기':'내 하루')
 $('hud').title=s.quest?'가까이 가기':'내 하루 · 가방 · 잠자기'
}
turnPage=()=>false
tickDay=()=>{if(elapsed-storedAt>6){storedAt=elapsed;save()}}
season=()=>({...baseSeason40(),left:waiting40()?1:2,label:date40[life().day],hint:hints40[life().day]})
urgent=()=>!!s.quest
quarter=()=>0
syncWishes=()=>{}
museTick=()=>{}
const oldThought40=thoughtTick
thoughtTick=(dt,ask)=>{if(s.quest)oldThought40(dt,ask)}
// Keep the familiar growing and watering rules within the short trial.
varieties[4][2]=5;varieties[5][2]=6
function bag40(){
 const rows=Object.entries(life().bag).filter(([,n])=>n>0).map(([id,n])=>[name40(id)+'  × '+n,items[id]?.[2]||'',()=>use40(id)])
 sheet40('앞치마 주머니',diary().coins+'센트  ·  '+(rows.length?'물건을 눌러 쓸 곳을 찾아봐요.':'아직 비었어요.'),[...rows,['나무 아래로','만들 수 있는 것 보기',visit40],['내 하루','시간과 일기',dayBook]])
}
function use40(id){
 const rows=[]
 if(id==='carrot')rows.push(['말에게 가져가기','헛간 옆 밤색 암말',()=>goField(2)])
 if(['carrot','egg','potato','berry','pumpkin'].includes(id))rows.push(['부엌으로','요리하고 나누기',kitchen40])
 if(Object.values(projects).some(([,cost])=>cost[id]))rows.push(['나무 아래로','친구를 위한 자리',visit40])
 if(id==='daisy')rows.push(['마릴라에게','꽃병에 꽂기',()=>{if(!s.returnTo)enterFarm();life().dream=false;approach(residents[1])}])
 if(worth40[id])rows.push(['잡화점으로','한 개에 '+worth40[id]+'센트',()=>walk40('store')])
 sheet40(name40(id),items[id]?.[2]||'',[...rows,['가방으로','다른 물건 보기',bag40]])
}
function walk40(id){
 if(!inTown())enterTown(s.returnTo?'farm':'home')
 approach(hamlet[id])
}
function visit40(){
 if(!s.returnTo)enterFarm()
 life().dream=false;approach(treeSeat)
}
function farmWay40(){
 sheet40('울타리 너머','갈 곳을 고르면 앤이 걸어가요.',[
 ['큰 나무','가지와 들꽃으로 꾸미는 자리',visit40],
 ['들꽃 정원','노란 꽃술이 달린 데이지',()=>goField(6)],
 ['텃밭','수확하고 새 씨앗 심기',()=>goField(4)],
 ['우물','새들의 샘에 쓸 물',()=>goField(5)],
 ['시냇가','둥근 조약돌',()=>goField(7)],
 ['닭장','모이를 주면 내일 달걀이 생겨요',()=>goField(8)],
 ['헛간','밤색 암말',()=>goField(2)],
 ['과수원','벌과 사과나무',()=>goField(3)],
 ['부엌','음식과 가족',kitchen40],
 ['마을 지도','농장 어귀에서 출발',()=>{enterTown('farm');townMap()}]])
}
dayBook=function(){
 if(s.quest)return chapterMenu()
 if(diary().finished)return ending40()
 const l=life(),w=diary(),d=l.day
 const entries=[
 ...(waiting40()?[[(d===2?'저녁으로 · ':'')+story40[d],'제'+due40()+'장'+(d===2?' · 오늘의 자유 생활을 마쳐요':''),d===2?bedtime:openLane]]:[]),
 ...(requestOpen40()?[[requests40[d][1],requests40[d][2]+' · '+(requests40[d][0]?'마릴라':'매슈')+'에게 걸어가기',()=>{if(!s.returnTo)enterFarm();life().dream=false;approach(residents[requests40[d][0]])}]]:[]),
 ['나무 아래로',Object.keys(w.pieces).length+'가지 장식 · '+(s.novel.done>=12?'다이애나가 기다려요':'나만의 작은 자리'),visit40],
 ...(!waiting40()?[[d===7?'소풍으로 마무리':'하루 마치기',d===7?'둘만의 첫 여름을 기록해요':'내일은 '+weather(d+1),bedtime]]:[]),
 ['농장 산책','들꽃 · 시냇가 · 동물 · 텃밭',farmWay40],
 ['잡화점으로',w.coins+'센트 · 수확물을 팔거나 천과 유리병 사기',()=>walk40('store')],
 ['부엌으로','간식 만들기와 식사',kitchen40],
 ['동쪽 방','방 꾸미기와 잠자리',()=>goHouse(2)],
 ['지난 일기',stored?'이 기기에 별도로 저장 중':'저장할 수 없어요',log40]]
 sheet40(date40[d],hints40[d]+'\n'+(3-w.spent)+'칸 남음 · ◆가 붙은 일만 한 칸씩 써요.',entries)
}
function log40(){
 sheet40('일곱 날의 기록','제8장 이후의 사건을 일곱 날로 압축한 체험판이에요.',[
 ...diary().diary.slice().reverse().map(({day,note})=>[day+'일째',note,dayBook]),
 ['처음부터 다시','체험판의 기록만 지우기',reset40],['돌아가기','오늘의 계획',dayBook]])
}
function reset40(){
 sheet40('다시 시작할까요?','3.5의 저장 기록은 그대로 남아요.',[['그대로 두기','현재 일주일로',()=>{}],['체험판만 새로 시작','현재 일주일 기록 지우기',()=>{s=fresh();save();location.reload()}]])
}
$('wishes').onclick=bag40
$('wander').onclick=()=>s.quest?chapterMenu():diary().spent===3?bedtime():dayBook()
trails=farmWay40
openMap=()=>s.quest?chapterMenu():inTown()?townMap():farmWay40()
$('map').onclick=()=>{if(talk.hidden)openMap()}

function dawn40(){
 baseMorning40()
 const d=life().day,w=diary()
 w.spent=0;delete w.planting
 const surprise=w.delivery
 if(w.delivery){
  const id=w.delivery;delete w.delivery
  w.received??=[]
  w.received.push(id)
  pack(id)
  jot40('아침 선물로 '+name40(id)+' 하나를 받았다.')
 }
 if(d===6)w.gift=w.pieces.shelf||s.novel.choices[12]==='책 나눠 읽기'?'book':'rose'
 if(d===7)w.gift2=w.play==='read'?'note':w.play==='plant'?'bud':'cups'
 if(!s.returnTo)enterFarm()
 s.x=397;s.y=496;s.face=3;followX=followY=null;update();save()
 if(d===3&&waiting40())return openLane()
 speak([...(w.finds[d-1]==='home'?[['앤',keeps42[d-1]]]:[]),...(surprise?[['앤','내 주머니에 '+name40(surprise)+' 선물이 들어 있어! 어제 약속을 기억하셨구나.']]:[]),[d===2?'마릴라':'앤',d===2?'레이철이 저녁에 들른단다. 해가 지기 전에 집으로 돌아오렴.':hints40[d]]])
}
nextMorning=()=>bedtime()
bedtime=function(){
 if(s.quest)return
 if(diary().finished)return ending40()
 const d=life().day
 if(d===7)return picnic40()
 const required=waiting40()
 sheet40(required?story40[d]:'오늘은 이만 잘까?',required?(d===2?'린드 부인을 만나고 밤을 보내요.':'오늘 이야기를 마치고 나면 잠들기 전까지 더 놀 수 있어요.'):'내일은 '+weather(d+1)+' · '+date40[d+1]+'\n'+(plotStats().dry?'마른 밭은 오늘 밤 자라지 않아요.':'물을 준 작물이 밤새 자라요.'),[
 [required?'이야기 이어가기':'아침까지 자기',required?'제'+due40()+'장':'내일 아침으로',required?openLane:dawn40],['조금 더 머물기','아직 하고 싶은 일이 있어요',()=>{}]])
}
openLane=function(){
 if(!waiting40()||s.quest)return
 if(due40()===9){life().time=2;life().seconds=450}
 baseLane40(due40())
}
exitChapter=function(finished){
 if(!finished||!s.quest)return
 const {n,home}=s.quest
 stop();delete s.quest;Object.assign(s,home)
 s.novel.done=n;delete s.novel.resume
 s.novel.notes.push(titles[n-1])
 if(s.returnTo)resetResidents()
 resize();update()
 jot40(['린드 부인 앞에서 그만 소리를 지르고 말았다.',s.novel.choices[10]==='흰 수선화'?'사과하고 돌아오는 길에 흰 수선화를 받았다.':'마릴라의 손이 참 따뜻했다.','모자에 여름을 잔뜩 얹고 주일학교에 갔다.','다이애나와 단짝이 되었다. '+(s.novel.choices[12]||'')][n-9])
 if(n===9)return dawn40()
 if(n===12){
  if(!s.returnTo)enterFarm()
  life().dream=false;s.x=395;s.y=493;s.face=3;followX=followY=null;update();save()
  return speak([['다이애나',diary().pieces.flag?'정말 그네가 있네! 우리 여기서 매일 만나자.':'저 나무 아래로 가 보자. 내일은 나도 뭔가 가져올게.']])
 }
 toast(n===10?'빗소리가 들려. 마당에 나가 볼까?':'주일학교에서 돌아왔어요 · 남은 시간은 자유롭게')
}
eventLines=function(a,q){
 const lines=baseLines40(a,q),p=diary().pieces
 if(q.n===10&&q.i===0&&diary().finds[2]==='home')lines.push(['앤',keeps42[2]])
 if(q.n===10&&q.i===0&&diary().helped?.includes(2))lines.push(['앤','어제 꽃을 드렸더니 마릴라가 체크 천을 놓고 가셨어. 아직 화가 나셨을 텐데…….'])
 if(q.n===10&&q.i===1&&diary().helped?.includes(1))lines.unshift(['매슈','네가 주워 준 가지로 새집을 지었단다. 아침에 작은 새가 벌써 들여다보더구나.'])
 else if(q.n===10&&q.i===1&&p.flag)lines.unshift(['매슈','그네가 비를 맞기에 줄을 다시 매고 왔단다. 아무도 안 타니 좀 쓸쓸하더구나.'])
 if(q.n===11&&q.i===1&&diary().pressed)lines.push(['앤','책에 눌러 둔 꽃은 친구가 생기면 주고, 모자엔 갓 핀 꽃을 달자.'])
 if(q.n===12&&q.i===2&&diary().pressed)lines.push(['앤','이 꽃은 널 만나기 전부터 너한테 주려고 책 속에 눌러 뒀어.'],['다이애나','그럼 첫 장에 오늘 날짜를 써 놓자. 우리 둘이 단짝이 된 날!'])
 if(q.n===12&&q.i===2&&Object.keys(p).length)lines.push(['앤','우리 집 큰 나무 아래에 네 자리도 만들어 뒀어. 네가 누군지 알기도 전에 말이야!'])
 return lines
}
function shop40(){
 const w=diary()
 const rows=Object.entries(worth40).filter(([id])=>count40(id)).map(([id,price])=>[name40(id)+' 팔기 · '+count40(id)+'개 보유','한 개에 '+price+'센트',()=>{
  if(!count40(id))return
  life().bag[id]--;w.coins+=price;chime();save();shop40()
 }])
 for(const [id,price] of [['cloth',3],['jar',4],['twig',2],['pebble',2],['egg',3],['carrot',2]])rows.push([name40(id)+' 사기 · '+price+'센트',items[id][2],()=>{
  if(w.coins<price){playBox.querySelector('p').textContent='주머니에 '+w.coins+'센트 · '+(price-w.coins)+'센트가 더 필요해요. 들꽃을 팔아 볼까요?';return}
  w.coins-=price;pack(id);jot40(name40(id)+' 한 개를 샀다.');chime();shop40()
 }])
 sheet40('에이번리 잡화점','주머니에 '+w.coins+'센트 · 값은 한 개씩 계산해요.',rows)
}
villageShop=shop40
const meal40=familyMeal
function kitchen40(){
 goHouse(1)
 sheet40('오븐 옆에서','소풍에 가져갈 파이는 미리 구워 둘 수 있어요.',[
 ['작은 당근 파이 · ◆','달걀 '+count40('egg')+'/1 · 당근 '+count40('carrot')+'/1',()=>{
  if(!room40())return
  if(!has40({egg:1,carrot:1}))return toast('닭장에서 달걀을, 텃밭에서 당근을 찾아보자.')
  cook(['picnicPie','작은 당근 파이'])
 }],['식탁에 함께 앉기','요리해서 가족과 나누기',meal40],['농장으로','닭장과 텃밭',farmWay40]])
}
familyMeal=kitchen40
townAction=function(){
 if(!s.quest){
  if(focus===hamlet.store)return shop40()
  if(waiting40()&&focus===hamlet[({9:'home',11:'church',12:'barry'})[due40()]])return due40()===9?bedtime():openLane()
  if(focus===hamlet.wood||focus===hamlet.birch)return timber40()
 }
 baseTown40()
}
function timber40(){
 if(life().done.includes('wood40'))return whisperWood()
 offer('비탈에 마른 가지가 수북이 쌓였어!',[['두 묶음 줍기 · ◆',()=>{
  if(!room40())return
  pack('twig');pack('twig');life().done.push('wood40');work40('숲에서 튼튼한 가지 두 개를 골랐다.');toast('나뭇가지 +2')
 }],['숲에 귀 기울이기',whisperWood]])
}
function parts40(){
 const w=diary(),d=life().day
 if(w.cacheDay!==d||!w.cache){
  w.cacheDay=d
  w.cache=Array.from({length:3},(_,j)=>[...fallen[(d-1+j*2)%7],'나뭇가지 줍기','stick40',j])
 }
 return w.cache.filter(a=>!life().done.includes('stick'+a[4]))
}
farmTarget=function(x,y){
 if(!dreaming()){
  if(diary().planting){
   const soil=soil42.find(a=>dist(x,y,a[0],a[1]-7)<23)
   if(soil)return soil
  }
  const found=spot42();if(found&&dist(x,y,found[0],found[1]-9)<21)return found
  const wing=flying40().find(t=>dist(t[0],t[1]-18,x,y)<23)
  if(wing)return wing
  if((Math.abs(x-351)<45&&y>380&&y<504)||(s.novel.done>=12&&Math.abs(x-302)<20&&y>427&&y<503))return treeSeat
  const stick=parts40().find(([a,b])=>dist(a,b,x,y)<17)
  if(stick)return stick
 }
 return baseTarget40(x,y)
}
farmUpdate=function(){
 baseUpdate40()
 if(dreaming()||!talk.hidden)return
 const list=[...(diary().planting?soil42:[]),spot42(),...flying40(),...parts40(),treeSeat].filter(Boolean)
 const target=list.find(a=>pending===a&&dist(s.x,s.y,...a)<28)||(!pending&&list.find(a=>dist(s.x,s.y,...a)<26))
 if(!target)return
 focus=target;go.hidden=false;label('go',target===treeSeat&&s.novel.done>=12?'둘만의 놀이터':target[2])
}
farmAction=function(t,skip){
 if(t[3]==='soil42')return tend42(t)
 if(t[3]==='find42')return find42(t)
 if(wings40.includes(t))return seeWing40(t)
 if(!skip&&residents.includes(t)&&request40(t))return
 if(t===treeSeat)return under40()
 if(t[3]==='stick40'){
  if(life().done.includes('stick'+t[4]))return
  pack('twig');life().done.push('stick'+t[4]);turnTo(t[0]<s.x?3:1)
  gatherGesture={x:s.x,y:s.y,start:elapsed,face:s.face,farm:true}
  save();update();chime();toast('나뭇가지 +1 · '+count40('twig')+'개')
  return
 }
 if(t===stops[5]&&!count40('water')){pack('water');save()}
 if(t===stops[1])return dayBook()
 baseFarm40(t,skip)
}
function under40(){
 const w=diary(),friend=s.novel.done>=12
 if(w.finished)return ending40()
 const rows=[]
 if(friend&&life().day===7)rows.push(['소풍 펼치기','일곱 날의 마지막 장면',picnic40])
 if(w.hunt)rows.push(['나비 따라가기 · '+w.hunt.seen.length+'/3','날개가 보이면 나비를 누르세요',()=>{const [x,y]=flying40()[0];navigate(x-32,y+10)}])
 if(friend&&w.playDay!==life().day)rows.push(['다이애나와 놀기 · ◆',w.gift==='book'?'작은 책 한 권을 들고 왔어!':w.gift==='rose'?'장미를 가져왔어!':'오늘은 우리 둘이서',play40])
 if(!w.finished)rows.push(['바람에 날린 꽃 받기','좌우로 움직여요 · 금빛은 두 점 · 하루 한 번 5점 보상',beginWind40])
 if(!friend&&!w.pressed&&count40('daisy'))rows.push(['꽃 한 송이 눌러 두기','데이지 한 송이 · 책갈피 만들기',()=>{
  if(!count40('daisy'))return
  life().bag.daisy--;w.pressed=true;jot40('미래의 친구에게 줄 꽃을 책 속에 끼웠다.');toast('책갈피에 작은 여름을 간직했어요.')
 }])
 for(const [id,[name,cost,note]] of Object.entries(projects)){
  if(w.pieces[id])continue
  const needed=Object.keys(cost).find(k=>count40(k)<cost[k])
  rows.push([name+(needed?'':' 만들기 · ◆'),Object.entries(cost).map(([k,n])=>name40(k)+' '+count40(k)+'/'+n).join(' · ')+(needed?'  〉'+place40[needed]:''),()=>{
   if(needed){
    return clue42(needed)
   }
   if(!room40()||w.pieces[id]||!has40(cost))return
   pay40(cost);w.pieces[id]=life().day;work40(note);chime(710)
   speak([[friend?'다이애나':'앤',({flag:'한 번만 더 높이! 구름이 내 신발 코에 걸릴 것 같아!',pool:'쉿, 저 새 좀 봐. 벌써 제 것인 줄 아나 봐.',shelf:'첫 칸은 시집, 다음 칸은 우리가 지을 이야기야.',quilt:'이 위에 누우면 나뭇잎 사이로 하늘이 조각조각 보여.',lamp:'해가 지면 이 작은 별을 따라 집에 올 수 있겠어.'})[id]]])
  }])
 }
 
 sheet40(friend?'둘만의 놀이터':'나무 아래 한 자리','◆ 한 칸으로 하나씩 만들어요. 단서를 따라 근처에서 직접 찾아봐요.\n'+(3-w.spent)+'칸 남음 · '+Object.keys(w.pieces).length+'가지 완성',rows)
}

function play40(){
 const w=diary()
 if(!room40())return
 const choose=(kind,note,reply)=>{
  delete w.planting;if(kind==='read')w.chapters=(w.chapters||0)+1;w.play=kind;w.playDay=life().day;w.visits=(w.visits||0)+1
  work40(note);speak([['다이애나',reply],['앤',kind==='plant'?'내일은 꽃들이 먼저 우리를 알아보겠다!':'우리 이야기엔 끝을 쓰지 말자. 내일 또 이어 쓰게.']])
 }
 offer('다이애나가 손을 내밀어요.',[
  [w.pieces.shelf?'책꽂이에서 시집 꺼내기':'이야기 이어 짓기',()=>choose('read','다이애나와 한 문장씩 이야기를 지었다.',w.chapters===1?'어제 그 공주가 그림자를 찾았어. 달빛에 비친 호수 속에 숨어 있었대!':w.chapters>=2?'그림자와 공주는 손을 잡고 숲 끝까지 걸었대. 꼭 우리처럼 말이야.':w.pressed?'네가 눌러 둔 꽃이야? 이 꽃이 책 밖으로 걸어 나오는 얘기부터 시작하자.':'옛날에, 자기 그림자를 잃어버린 작은 공주가 있었어.')],
  [w.rose?'우리 장미 돌보기':'작은 정원 가꾸기',rose42],
  ['나비 숨바꼭질',()=>hunt40(true)]])
}
const wings40=[[224,490,'호랑나비 바라보기'],[424,370,'물빛나비 바라보기'],[600,392,'노랑나비 바라보기']]
const shades40=['#ff9461','#83dbff','#ffee84']
function hunt40(friend){
 const w=diary()
 if(w.hunt)return toast('아직 풀밭에 나비가 남았어!')
 if(!room40())return
 delete w.planting;w.hunt={seen:[],friend};work40('풀숲의 나비를 따라 나섰다.')
 if(friend){w.playDay=life().day;w.play='hunt';w.visits=(w.visits||0)+1}
 save();speak([[friend?'다이애나':'앤','나비 세 마리가 날아갔어! 왼쪽 꽃밭, 우물, 텃밭 위쪽을 살펴보자. 날개를 펼치면 살짝 눌러 봐.']])
}
function flying40(){
 const hunt=diary().hunt
 return hunt&&!dreaming()?wings40.filter((t,i)=>!hunt.seen.includes(i)):[]
}
function seeWing40(t){
 const w=diary()
 if(!flying40().includes(t))return
 w.hunt.seen.push(wings40.indexOf(t));chime(620+90*w.hunt.seen.length);update();save()
 if(flying40().length)return toast('다음 날갯짓은 '+['왼쪽 꽃밭','우물가','텃밭 북쪽'][wings40.indexOf(flying40()[0])]+'에서 보여!')
 delete w.hunt;w.butterflies=true;w.flutters=(w.flutters||0)+1;
 if(w.pieces.quilt||count40('cloth')){jot40('나비들이 우리 나무로 이사 왔다.');return speak([['앤','우릴 따라오잖아! 소풍에 손님이 셋이나 더 생겼어.']])}
 pack('cloth');jot40('나비 세 마리를 따라가다가 풀에 걸린 체크 천을 찾았다.')
 speak([['앤','날아간 자리에 빨간 체크 천이 걸려 있어! 나비들도 소풍 가는 걸까?']])
}
function picnic40(){
 const w=diary()
 if(w.finished)return ending40()
 const food=['cake','berry','orchardApple','potato'].filter(count40)
 const serve=id=>{
  if(id)life().bag[id]--
  w.snack=id;w.food=id?name40(id):'마릴라의 빵'
  w.finished=true;delete w.hunt;delete w.planting
  if(!s.returnTo)enterFarm()
  stop();life().dream=false;s.x=384;s.y=493;s.face=3;life().time=2;life().seconds=462
  followX=followY=null;update();jot40('다이애나와 나무 아래서 '+w.food+' 한 접시를 나눴다.')
  speak([['다이애나',picnicLine42(id)],['앤',w.pieces.flag?'나 혼자 그네를 매던 날에도 네가 올 줄 알았어. 이름만 몰랐을 뿐이야.':'난 여기에 오자마자 두 사람이 앉을 자리를 찾았어. 그중 한 사람이 너였구나.'],...(w.rose&&w.rose.care?[['다이애나','우리 손으로 돌본 장미야. 이제 우리 키만큼 자라면 어떡하지?']]:[]),['다이애나',w.rose?'내년엔 이 장미가 필 때 꼭 여기서 만나자.':w.play==='read'?'우리 이야기는 내일 또 쓰는 거야. 약속했지?':'내일은 내가 먼저 와서 기다릴게, 앤.']],()=>{stop();update();save()})
 }
 sheet40('어떤 간식을 나눌까?','소풍을 펼치면 일곱 날이 끝나요. 지금까지 만든 자리는 남아 있어요.',[...food.map(id=>[name40(id),'한 개 나누기',()=>serve(id)]),['마릴라의 빵','부엌에서 챙겨 주셨어요',()=>serve(null)],['아직 더 놀래','소풍은 조금 뒤에',()=>{}]])
}
function ending40(){
 const w=diary()
 sheet40('두 사람이 앉을 자리','다이애나와 '+w.food+' 한 접시를 나누었다. '+(w.helped?.length?'어른들 심부름을 '+w.helped.length+'번 했더니 이제는 내게도 맡겨 주는 일이 생겼다. ':'')+(w.butterflies?'낮에 보았던 나비들이 다시 왔다. ':'')+(w.pieces.lamp?'유리등을 켜자 우리 그림자가 나란히 길어졌다.':'노을에 우리 둘의 그림자가 길어졌다.'),[
 ['나무 아래 머물기','마지막 풍경으로 돌아가기',()=>{}],['일곱 날의 일기','내가 남긴 '+w.diary.length+'개의 기억',log40],['한 번 더 살아보기','다른 선택으로 다시 시작',reset40]])
}
function wing40(x,y,i){
 const f=reduced.matches?1:.65+.35*Math.sin(elapsed*8+i)
 for(const dir of [-1,1]){
  for(const [a,b,r] of [[4,-3,5],[3,2,3]]){
   oval(x+dir*a*f,y+b,r*f,r,'#613f43')
   oval(x+dir*a*f,y+b,r*f*.82,r*.8,shades40[i])
   oval(x+dir*(a+1)*f,y+b-1,1,1,'#fff8cc')
  }
 }
 box(x-1,y-4,2,8,'#593537')
}
function weekArt(add){
 if(dreaming())return
 const w=diary(),p=w.pieces,age=reduced.matches?0:elapsed
 fieldArt42(add,w,age)
 for(const [x,y] of parts40())add(x,y,()=>{
  oval(0,1,13,3,shadow)
  for(const [a,b,h,k] of [[-10,3,9,-5],[-3,0,-6,-6],[3,-3,8,0]]){
   line(a,b,h,k,'#673824',4);line(a,b-1,h,k-1,'#d29551',2)
  }
  oval(-7,-7,4,2,'#527235');oval(-6,-8,3,1,'#d3db59')
 })
 for(const t of flying40())add(t[0],t[1],()=>wing40(Math.sin(age*2)*7,-18+Math.cos(age*3)*4,wings40.indexOf(t)))
 if(p.quilt||w.finished||w.gift2==='cups')add(347,498,()=>{
  oval(0,0,43,15,shadow);box(-34,-11,68,22,'#fff2c8')
  for(let i=-4;i<4;i++)for(let j=-2;j<2;j++)box(i*8,j*5,8,5,(i+j)%2?'#d35e50':'#ffbaa2')
  if(w.gift2==='cups'||w.finished)for(const dx of [-23,23]){oval(dx+4,0,4,4,'#976444');oval(dx+4,0,3,3,'#fff6dc');oval(dx,2,5,3,'#a87554');box(dx-5,-3,10,6,'#fff2cb');oval(dx,-3,5,2,'#fff6dc');oval(dx,-3,4,1,'#8b492e')}
  if(w.finished){
   snack42(w.snack)
  }
 })
 add(351,467,()=>{
  if(p.flag){
   const sx=-32+Math.sin(age*1.5)*3
   for(const a of [-10,10]){line(a-32,-66,sx+a,0,'#693924',2);line(a-31,-66,sx+a+1,0,'#ffe097',1)}
   box(sx-13,-1,26,5,'#794124');box(sx-13,-2,26,3,'#df9551')
   for(let k=0;k<5;k++)daisy(sx-10,k*6-60,k%2?'#fff2ab':'#efa6a6')
  }
  if(p.lamp){
   line(27,-72,27,-43,'#64442d',2)
   box(20,-44,14,19,'#70412a');box(22,-42,10,14,'#ffd483');box(25,-41,3,10,'#fffdd6')
   glow(27,-35,life().time>=2?45:15,.65+.12*Math.sin(age*3))
  }
  if(p.shelf){
   box(-9,-20,26,22,'#613a28');box(-10,-22,28,4,'#da9652')
   for(let i=0;i<5;i++)box(-6+i*4,-14+i%3,3,11-i%3,['#bc5047','#7b9f80','#f7cb6c','#96c1c9','#db9073'][i])
   box(-10,-4,28,3,'#c38043')
  }
  if(p.pool){
   oval(49,1,17,7,shadow);oval(49,-2,16,7,'#756355');oval(49,-4,16,6,'#dfccb1');oval(49,-4,13,4,'#69b4b0')
   line(45,-4,53,-4,'#fffbdb',1)
   const h=-10-Math.max(0,Math.sin(age*3))*4
   oval(57,h,6,4,'#305267');oval(54,h-4,4,4,'#345769');oval(56,h,4,3,'#e59557');box(52,h-5,1,1,'white');box(48,h-3,4,2,'#f6ac45')
  }
  if(w.gift==='rose'&&!w.rose)for(let i=0;i<7;i++)daisy(-58+i*4,5-8*Math.sin(i*.55),'#f88984')
  if(w.gift==='book'||w.gift2==='note'){box(-6,7,17,9,'#884932');box(-5,5,15,8,'#fff3c2');box(2,5,1,8,'#c69a64')}
  if(w.helped?.includes(1)&&life().day>1){
   box(5,-69,16,17,'#9f5529');box(6,-69,14,15,'#e5aa54')
   for(let i=0;i<10;i++)box(2+i,-68-i,22-2*i,2,i===0?'#703722':'#a1432c')
   oval(13,-63,3,3,'#5e3a25');box(9,-58,8,1,'#fff0ba')
  }
  if(w.butterflies)for(let i=0;i<3;i++)wing40(17+Math.cos(age+i*2)*35,-32+Math.sin(age*2+i*2)*12,i)
 })
 if(s.novel.done>=12)add(302,493,()=>villageActor(0,0,0,1))
}

// Wind game stays in the same field, with one camera and the same basket rig.
let breeze40=null
const requests40={
 1:[0,'새집을 지을 가지','나뭇가지 한 개','twig','pebble','새집에 쓸 짧은 가지 하나 구해 주겠니? 내일 개울에서 반질반질한 돌을 하나 골라 오마.'],
 2:[1,'손님맞이 꽃병','데이지 한 송이','daisy','cloth','손님 오시기 전에 꽃 한 송이 꽂아 주겠니? 아침에 자투리 천을 찾아 놓으마.'],
 3:[0,'비에 젖은 암말','당근 한 개','carrot','jar','저 녀석이 빗소리에 놀랐나 봐. 당근이 있으면 좀 주겠니? 내일은 등불에 쓸 병을 챙겨 주마.'],
 4:[1,'마릴라의 부엌','달걀 한 개','egg','berry','내일 구울 빵에 달걀이 하나 모자라는구나. 잘 익은 딸기는 네 몫으로 남겨 두마.'],
 5:[0,'헛간 창문','나뭇가지 한 개','twig','cloth','창문을 받쳐 두려는데 가지 하나만 주겠니? 돗자리로 쓸 만한 천도 찾아보마.'],
 6:[1,'소풍 준비','감자 한 개','potato','cake','감자를 하나 캐 오렴. 너희가 놀 동안 작은 파이를 구워 놓을게.']
}
function requestOpen40(){
 const d=life().day
 return !!requests40[d]&&!diary().helped?.includes(d)
}
function request40(t){
 const w=diary(),d=life().day
 if(!requestOpen40()||t!==residents[requests40[d][0]])return false
 const [i,,label,id,gift,line]=requests40[d],who=i?'마릴라':'매슈'
 speak([[who,line]],()=>offer(who+'의 부탁',[
  ...(count40(id)?[[label+' 건네기',()=>{
   if(!count40(id)||!requestOpen40())return
   life().bag[id]--;life().friends[i]++
   ;(w.helped??=[]).push(d);w.delivery=gift
   jot40(who+'에게 '+label+'를 건넸다.')
   speak([[who,i?'고맙다, 앤. 아침에 네 몫도 잊지 않으마.':'그래, 고맙구나. 아침에 네 주머니를 한번 보렴.']])
  }]]:[[label+' 찾으러 가기',()=>clue42(id)]]),['다른 얘기 하기',()=>baseFarm40(t,true)],['나중에 올게요',()=>{}]]))
 return true
}
const normalDraw40=drawAnne,normalMove40=move,normalFarm40=farmDraw,normalTrack40=trackCamera
const windBar40=document.createElement('button')
windBar40.id='wind40';windBar40.hidden=true;document.body.append(windBar40)
function beginWind40(){
 stop();hush()
 breeze40={age:0,score:0,phase:0,aim:351,rig:buildRig(0,false,false),drops:Array.from({length:14},(_,j)=>({
   start:.6+j*.96,spot:j===0?0:(Math.random()-.5)*165,gold:j%4===3,span:2.45-.047*j
 }))}
 s.x=351;s.y=515;s.face=0
 document.body.classList.add('breeze40')
 windBar40.hidden=false;windBar40.textContent='좌우로 움직여 꽃 받기  ·  그만'
}
function finishWind40(cancel=false){
 const g=breeze40
 if(!g)return
 breeze40=null;stop();document.body.classList.remove('breeze40');windBar40.hidden=true
 const w=diary()
 if(!cancel){
  w.high=Math.max(w.high||0,g.score)
  if(!life().done.includes('wind40')&&g.score>=5){
   life().done.push('wind40');pack('daisy');spring().petals+=g.score
   jot40('바람이 실어 온 꽃을 받았다. '+g.score+'점')
   toast('꽃고리 재료 +'+g.score+' · 데이지 한 송이 · 최고 '+w.high+'점')
  }else toast(g.score+'점 · 최고 '+w.high+'점'+(g.score<5?' · 5점부터 꽃을 얻어요':''))
 }
 update();save()
}
windBar40.onclick=()=>finishWind40(true)
function windTouch40(e){
 if(!breeze40)return
 e.preventDefault();e.stopImmediatePropagation()
 if(e.type==='pointerdown')canvas.setPointerCapture(e.pointerId)
 if(e.type==='pointerdown'||e.buttons)breeze40.aim=cap(e.clientX*vw/innerWidth+camX,253,449)
}
for(const type of ['pointerdown','pointermove','pointerup'])canvas.addEventListener(type,windTouch40,true)
window.addEventListener('keydown',e=>{
 if(!breeze40)return
 if(e.key==='Escape')finishWind40(true)
 if(!['ArrowRight','ArrowLeft','KeyA','KeyD'].includes(e.code))e.stopImmediatePropagation()
},true)
move=function(dt){
 const g=breeze40
 if(!g)return normalMove40(dt)
 if(document.hidden)return
 g.age+=dt*(reduced.matches?.72:1)
 const dir=Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'))
 if(dir)g.aim=cap(s.x+dir*dt*146,253,449)
 const dx=cap(g.aim-s.x,-dt*146,dt*146)
 s.x+=dx;g.speed=dx;g.phase+=Math.abs(dx)*.23
 for(const drop of g.drops){
  if(drop.done)continue
  const t=(g.age-drop.start)/drop.span
  if(t<0)continue
  drop.x=351+drop.spot+Math.sin(t*6+drop.start)*9
  drop.y=489-(1-t)*134
  if(t>=.96&&t<1.05&&Math.abs(drop.x-s.x)<19){
   drop.done=true;g.score+=drop.gold?2:1;chime(drop.gold?910:615)
  }
  if(t>1.16)drop.done=true
 }
 if(g.drops.every(d=>d.done))return finishWind40()
 if(g.age>2)label('wind40','꽃 '+g.score+'점　·　남은 꽃 '+g.drops.filter(d=>!d.done).length+'　·　그만')
}
trackCamera=(map,x,y)=>breeze40?normalTrack40(map,351-vw/2,450-vh/2):normalTrack40(map,x,y)
drawAnne=()=>{
 const g=breeze40
 if(!g)return normalDraw40()
 carryBasket(c,g.rig,s.x,489,.52,34,g.phase,Math.min(1,Math.abs(g.speed)),Math.sign(g.speed),g.score)
}
farmDraw=()=>{
 normalFarm40()
 if(!breeze40)return
 c=view;c.save();c.translate(-camX,-camY)
 for(const d of breeze40.drops)if(!d.done&&d.y){
  oval(d.x,512,7,2,'#63403855')
  if(d.gold)glow(d.x,d.y,16,.68)
  c.save();c.translate(d.x,d.y);c.scale(1.5,1.5);daisy(0,0,d.gold?'#ffe36b':'#fff4db');c.restore()
 }
 c.restore()
}
