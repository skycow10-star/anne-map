'use strict'
// A wish describes something the player can already do. No acceptance flag gates a memory.
const keepsakes=[
 ['give','식탁 위의 햇살','마릴라 아주머니께 데이지를 드리고 싶어. 꽃 한 송이면 식탁에도 해가 뜰 테니까.','아주머니는 꽃을 한참 들여다보셨다. 조그만 해가 떴다는 말을 먼저 하신 건 아주머니였다.'],
 ['feed','주머니 속 당근','내가 기른 당근을 저 말이 먹어 준다면! 내일은 저쪽에서 먼저 아는 척할지도 몰라.','다시 찾아갔더니 먼저 코를 내밀었다. 살며시 쓰다듬으니 내 손에 기대 왔다. 이젠 정말 친구다!'],
 ['pebble','시냇물의 편지','주머니에 쏙 들어가는 매끈한 돌을 하나 찾아서 물 위를 깡충깡충 뛰게 하고 싶어.','돌이 물 위를 폴짝폴짝 건너자 동그란 편지들이 겹쳐졌다. 시냇물이 보내 온 답장이다.'],
 ['garland','꽃으로 쓴 길 안내','갈림길에 꽃고리를 걸어 두고 싶어. 누구든 저 꽃을 보면 집으로 가는 길인 줄 알 거야.','장밋빛 리본으로 마지막 매듭을 지었다. 바람이 불 때마다 이정표가 내게 손을 흔든다.'],
 ['meal','한 접시의 기쁨','내 손으로 기른 걸 식탁 한가운데 놓아 보고 싶어. 제일 맛있는 한입은 누굴 드릴까?','식탁을 치운 뒤 또 한 사람의 몫을 챙겼다. 셋이 나눠 먹으면 기쁨이 세 배로 불어나는 모양이다.'],
 ['stars','집으로 가는 별','이 농장에만 있는 별자리가 있다면 내가 제일 먼저 찾아내고 싶어.','네 개의 별을 이었더니 어느 길로 걸어도 집에 닿았다. 내가 돌아올 집이 있다니!']
]
const wishById=Object.fromEntries(keepsakes.map(w=>[w[0],w]))
function wishState(){return s.wishes??={chosen:null,memories:{},seen:{},quiet:false,unread:[]}}
function wishSummary(){
 const w=wishState()
 return w.chosen?'마음에 담은 것 · '+wishById[w.chosen][1]:'일기에 남긴 추억 '+Object.keys(w.memories).length+'편'
}
function syncWishes(){
 const b=get('wishes')
 b.hidden=!s.returnTo||!talk.hidden
 if(b.hidden)return
 const w=wishState()
 b.classList.toggle('pinned',!!w.chosen)
 b.classList.toggle('unread',!!(w.unread.length||keepsakes.some(([id])=>thread(id))))
 b.title='앤의 작은 소망 · '+wishSummary()
}
function grantWish(id){
 if(!s.returnTo||!wishById[id])return
 const w=wishState()
 if(w.memories[id])return
 const l=life()
 w.memories[id]={day:l.day,phase:l.time}
 w.unread.push(id)
 if(w.chosen===id)w.chosen=null
 recentWish=id
 syncWishes();save()
}
function addKeepsakes(list){
 const w=wishState()
 const ids=Object.keys(w.memories).reverse()
 if(!ids.length)return
 const section=document.createElement('section')
 section.className='pressed'
 const title=document.createElement('h3')
 title.textContent='소망이 이루어진 날'
 section.append(title)
 for(const id of ids){
  const memory=w.memories[id],item=wishById[id],line=document.createElement('p')
  const head=document.createElement('b')
  head.textContent=memory.day+'일째 '+hours[memory.phase]+'　·　'+item[1]
  line.append(head,document.createElement('br'),item[3]);section.append(line)
 }
 list.prepend(section)
 w.unread=[];recentWish=null;syncWishes();save()
}
function wishHint(id){
 if(thread(id))return nextHint(id)
 const l=life(),a=spring(),b=l.bag
 const ready=k=>a.plots.some(p=>p?.kind===k&&p.age===1)
 const growing=k=>a.plots.find(p=>p?.kind===k)
 if(id==='give')return b.daisy?'가방에 데이지가 있어요. '+['텃밭 옆','우물 근처','꽃밭','농장 어귀'][l.time]+'에서 마릴라를 찾아보세요.':ready(1)?'텃밭에서 반짝이는 데이지를 따 볼까요?':'서쪽 꽃밭에서 데이지를 찾거나 텃밭에서 길러 보세요.'
 if(id==='feed')return b.carrot?'당근이 준비됐어요. 헛간 옆 밤색 암말에게 다가가 보세요.':ready(0)?'당근이 다 자랐어요. 주황빛 뿌리를 눌러 수확해요.':growing(0)?(growing(0).wet?'오늘 물을 줬어요. 앞으로 '+(4-growing(0).days)+'일 동안 흙이 촉촉하면 수확할 수 있어요.':'당근 밭이 말랐어요. 물을 주면 자는 동안 자라요.'):'씨앗 주머니에서 당근을 골라 심고 나흘 동안 물을 주세요.'
 if(id==='pebble')return '농장 동쪽으로 물소리를 따라가 보세요. 시냇가에서 반짝이는 돌을 찾을 수 있어요.'
 if(id==='garland')return '꽃잎 '+Math.min(5,a.petals)+' / 5장 · 데이지 '+Math.min(1,b.daisy||0)+' / 1송이. '+(a.petals<5?'과수원에서 바구니로 꽃잎을 받아요.':!b.daisy?'꽃밭에서 데이지를 찾아요.':'산책길에서 꽃고리를 엮어 보세요.')
 if(id==='meal')return tableMenu.some(([k])=>b[k])?'식탁에 올릴 재료가 있어요. 내 하루에서 함께 요리하기를 열어 보세요.':'텃밭의 감자나 닭장의 달걀을 준비해 보세요. 감자는 물을 준 지 닷새 뒤에 익어요.'
 const left=['헛간','과수원','시냇가','꽃밭'].filter((_,i)=>!l.secrets.includes(i))
 return '별 '+l.secrets.length+' / 4개 · '+(dreaming()?'':'텃밭 밖에서 상상을 켜고 ')+left.join(', ')+' 주변을 살펴보세요.'
}
function wishBook(){
 const w=wishState()
 springPanel('앤의 작은 소망','오늘은 어떤 꿈을 주머니에 넣고 갈까?',
 keepsakes.map(([id,title])=>[title,w.memories[id]?w.memories[id].day+'일째 · 일기 읽기':thread(id)?shortHint(id):w.chosen===id?'마음에 담았어요':'',()=>wishDetail(id)]).concat([
 ['농장 일기',Object.keys(w.memories).length+'편의 추억',readDay],
 ['혼잣말 '+(w.quiet?'꺼짐':'켜짐'),w.quiet?'눌러서 다시 듣기':'눌러서 조용히 걷기',()=>{w.quiet=!w.quiet;hush();preferences();save();wishBook()}]]))
 playBox.classList.add('wishbook');playBox.tabIndex=-1;playBox.focus()
 Array.from(get('springOpts').children).slice(0,6).forEach((b,i)=>{
  const id=keepsakes[i][0]
  b.classList.toggle('chosen',w.chosen===id||!!thread(id))
  b.classList.toggle('kept',!!w.memories[id])
  b.prepend(artPage(i))
 })
 unfoldTree()
}
function wishDetail(id){
 const w=wishState(),[key,title,hope,note]=wishById[id],m=w.memories[id],pinned=w.chosen===id
 if(m){
  if(recentWish===id)recentWish=null;w.unread=w.unread.filter(k=>k!==id);syncWishes();save()
  springPanel(title,note,[['소망으로',m.day+'일째 '+hours[m.phase]+'의 기억',wishBook],['일기 펼치기','모아 둔 이야기',readDay]])
 }else{
  springPanel(title,hope,[...(thread(id)?[[shortHint(id),'다음 장면',()=>nextThread(id)]]:[]),[pinned?'마음에서 내려놓기':'마음에 담기',pinned?'언제든 다시 골라도 돼요':'관련된 장소에서 문득 떠올려요',()=>{
   w.chosen=pinned?null:key;syncWishes();save();hush()
   if(!pinned){museWait=1;toast('마음에 담았어요 · '+title)}
  }],['다른 소망','수첩으로 돌아가기',wishBook]])
  const clue=document.createElement('p');clue.className='clue';clue.textContent=(thread(id)?'✦  '+thread(id).day+'일째 시작  ·  ':'')+wishHint(id)
  get('springOpts').before(clue)
 }
 playBox.classList.add('wishdetail');playBox.focus()
 playBox.querySelector('h2').before(artPage(keepsakes.indexOf(wishById[id])))
 unfoldTree(id)
}

let recentWish=null,museWait=2.6,stillTime=0,museLife=0
const aside23=get('musing')
get('wishes').onclick=wishBook
function hush(){
 aside23.hidden=true;museLife=stillTime=0
}
function newWishDay(){hush();wishState().seen={};museWait=5;recentWish=null}
function linesNearby(){
 const w=wishState(),l=life(),a=spring(),b=l.bag
 const close=(t,r=74)=>dist(s.x,s.y,t[0],t[1])<r
 const options=[]
 function say(key,words,related){
  if(!w.seen[key])options.push({key,words,related})
 }
 if(recentWish&&w.unread.includes(recentWish)){
  const id=recentWish
  return {key:'memory-'+id,words:({
   give:'아주머니가 꽃을 보며 웃으셨어. 이건 꼭 적어 둬야지!',
   feed:'내 발소리였어! 날 기다렸던 거야.',
   pebble:'물 위에 동그라미가 몇 개나 생겼지?',
   garland:'이 길을 걸을 때마다 조금씩 웃게 될 것 같아.',
   meal:'같이 먹으니 맛도 두 배야. 오늘은 일기가 길어지겠어!',
   stars:'집으로 가는 별이라니. 정말 근사한 이름이지?'})[id],memory:true}
 }
 if(dreaming()){
  const i=dreams.findIndex((d,i)=>close(d,100)&&!l.secrets.includes(i))
  if(i>=0)say('star'+i,['건초 사이로 별빛이 새는 것 같아.','꽃 속에 반짝이는 편지가 든 걸까?','저 별은 발이 젖어도 괜찮을까?','저 꽃들이 빙글빙글 도는 것 좀 봐!'][i],'stars')
  return options[0]
 }
 if(pasture.mare.contact||pasture.hen.contact)return
 if(l.eggReady&&close(stops[8],94))say('nest','저 짚이 어제보다 볼록하네. 안쪽에 하얀 게 살짝 보여.')
 if(close(henSpot,75)&&l.done.includes('grain')&&!l.done.includes('drink'))say('thirst','모이를 먹고 나서 왜 자꾸 빈 그릇을 쪼는 걸까?')
 if(appleStops.some((t,i)=>close(t,92)&&branchStatus(i).ripe))say('ripeTree','빨갛게 물든 가지가 이렇게 낮아졌어. 발끝을 세우면 닿겠다!')
 if(pasture.mare.near&&!life().pats?.mare)say('reachMare','코끝을 가만히 누르고 있으면 내 손에 기댈까?')
 else if(pasture.hen.near&&!life().pats?.hen)say('reachHen','살며시 손을 얹은 채 조금만 기다려 볼까?')
 else if(pasture.hen.near)say('helloHen','발끝에서 콕, 콕. 내 구두 단추가 모이로 보이니?')
 if(pasture.mare.near)say('helloMare',b.carrot?'코끝이 간질간질해! 당근 냄새를 맡았니?':'빈손인데도 내게 먼저 와 주었어.')
 else if(close(stops[2],82)){
  if(l.done.includes('feed'))say('fed','저 귀 좀 봐. 내 발소리를 기억하는 걸까?')
  else if(b.carrot)say('carrot','쉿, 내 주머니에서 당근 냄새가 나니?','feed')
  else say('horse','주머니가 비어서 미안해. 당근을 길러 올까?','feed')
 }
 if(close(stops[7],78))say('brook',b.pebble?'이 돌은 물속에서 몇 번이나 여름을 보냈을까?':'물 밑에 동그란 편지 하나가 반짝이네.','pebble')
 if(close(stops[1]))say('hay','건초 더미에 쏙 파묻히면 구름도 이런 냄새가 날까?')
 if(close(stops[6]))say('field','꽃밭에 해가 조그맣게 백 개나 떴어!','give')
 if(close(stops[3]))say('apple','치맛자락을 펼치면 꽃비를 얼마나 받을 수 있을까?','garland')
 if(close(stops[5]))say('well',a.water?'두레박에 하늘이 통째로 들어갔어!':'이 우물물 한 바가지면 새싹들이 기뻐하겠지?')
 if(close(residents[1],80)&&b.daisy&&!l.done.includes('give'))say('gift','아주머니께 이 데이지를 드리면 뭐라고 하실까?','give')
 if(close([515,562],55)&&!a.wreath&&a.petals>=5&&b.daisy)say('wreath','여기 꽃고리를 걸면 바람도 길을 잃지 않겠지?','garland')
 if(gardenActive()){
  const ripe=k=>a.plots.some(p=>p?.kind===k&&p.age>=1)
  if(w.chosen==='feed'&&b.carrot)say('carry','이 당근을 보면 헛간 옆 그 애가 귀를 쫑긋하겠지?','feed')
  if(w.chosen==='feed'&&!b.carrot&&a.plots.some(p=>p?.kind===0&&p.age<1))say('grow',a.plots.some(p=>p?.kind===0&&!p.wet)?'말에게 줄 당근이 목마르겠어. 물부터 줘야지.':'한숨 자고 나면 당근도 조금 더 자라 있겠지?','feed')
  if(ripe(0)&&!w.memories.feed)say('pull','주황빛이 보여! 말에게 제일 큰 걸 골라 줘야지.','feed')
  if(ripe(1)&&!w.memories.give)say('daisy','저 데이지 한 송이면 마릴라 아주머니도 웃으실까?','give')
  if(!a.water&&plotStats().dry)say('can','텅 빈 소리가 나네. 물통까지 달려갔다 올까?')
  if(plotStats().dry&&!rainToday())say('dry','흙이 바싹 말랐네. 한 모금씩 나눠 줘야지.')
  if(!plotStats().dry&&plotStats().due)say('growth','내일은 눈을 뜨자마자 여기로 달려와야지!')
  if(w.chosen==='feed'&&!b.carrot&&!a.plots.some(p=>p?.kind===0))say('sow','여기 한 줄은 그 밤색 말 몫으로 당근을 심을까?','feed')
 }
 if(!l.done.includes('meal')&&tableMenu.some(([id])=>b[id]))say('table','가장 맛있는 한입은 누구에게 양보할까?','meal')
 if(rainToday())say('rain','오늘은 하늘이 내 물뿌리개를 빌려 갔나 봐!')
 if(l.time===3)say('night','졸려도 저 별 하나만 더 보고 잘래.','stars')
 if(l.time===2)say('dusk','해가 지기 전에 저 빛을 병에 담아 둘 수 있다면!')
 if(l.time===1)say('noon','내 그림자가 발끝에 바짝 달라붙었네.')
 const hint=nearbyThread();if(hint)say('thread'+hint[0],hint[1],hint[0])
 const pinned=options.find(o=>o.related===w.chosen)
 return options.find(o=>o.key.startsWith('thread'))||pinned||options.find(o=>o.key==='rain')||options[0]
}
function museTick(dt){
 if(!s.returnTo||!talk.hidden||film||document.hidden||playBox.open||journal.open||get('offer').open||wishState().quiet){
  hush();return
 }
 museWait=Math.max(0,museWait-dt)
 if(moving||path.length||pending||chore||drag?.move||!get('toast').hidden){hush();return}
 if(museLife>0){
  museLife-=dt
  if(museLife<=0)hush()
  return
 }
 stillTime+=dt
 if(stillTime<1.3||museWait&&!recentWish)return
 const line=linesNearby()
 if(!line){museWait=1;return}
 const x=(s.x-camX)*innerWidth/vw,top=(s.y-camY-61)*innerHeight/vh
 const width=Math.min(216,innerWidth-28)
 const left=cap(x-width/2,10,innerWidth-width-10)
 aside23.style.width=width+'px'
 aside23.textContent=line.words
 aside23.classList.toggle('remember',!!line.memory)
 aside23.hidden=false
 const h=aside23.offsetHeight
 let y=top-h-9
 if(y<77&&(left<get('hud').getBoundingClientRect().right+3||left+width>get('actions').getBoundingClientRect().left-3)){
  const side=x+width+45<innerWidth?1:x-width-45>0?-1:0
  if(side){aside23.style.left=(side===1?x+31:x-31-width)+'px';y=Math.max(78,top)}
  else{aside23.hidden=true;museWait=2;return}
 }else aside23.style.left=left+'px'
 aside23.style.top=Math.max(6,y)+'px'
 aside23.style.setProperty('--tail',cap(x-parseFloat(aside23.style.left),18,width-22)+'px')
 museLife=4.6;museWait=30
 if(line.memory)recentWish=null
 wishState().seen[line.key]=true
 save()
}
addEventListener('resize',()=>{hush();if(playBox.open&&s.returnTo)draw()})
