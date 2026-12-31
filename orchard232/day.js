'use strict'
// Farm clock runs only in the active walk loop. One minute of play = 80 farm minutes.
const daylight=[0,180,450,585,720]
function weather(day){return [3,6,10,13].includes((day-1)%14+1)?'비':'맑음'}
function rainToday(){return weather(life().day)==='비'}
function farmClock(){
 const minutes=360+Math.floor(life().seconds*4/3)
 return String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
}
function cropDays(p){return p.regrow?3:varieties[p.kind][2]}
function daysHint(p){
 const remaining=cropDays(p)-p.days
 return varieties[p.kind][0]+' · '+(remaining===1?'내일 아침 수확':'물 줄 날 '+(remaining-1)+'번 남음')+(rainToday()?' · 비가 와요':' · 오늘 물 주기 완료')
}
function plotStats(){
 let ripe=0,dry=0,due=0
 for(const p of spring().plots){
  if(!p)continue
  if(p.age>=1)ripe++
  else if(!p.wet)dry++
  else if(p.days+1>=cropDays(p))due++
 }
 return {dry,ripe,due}
}
function plotTip(){
 const {ripe,dry,due}=plotStats(),a=spring()
 if(!a.harvest&&a.plots.slice(3).every(p=>!p))return '반짝이는 꽃은 수확 · 왼쪽 아래에서 씨앗 선택'
 if(ripe)return '반짝이는 밭 '+ripe+'칸에서 수확할 수 있어요'
 if(dry)return a.water?'물방울이 보이는 '+dry+'칸을 눌러 물을 주세요':'물통을 눌러 물뿌리개 채우기'
 if(!a.plots.some(Boolean))return '씨앗을 고르고 빈 밭을 눌러요'
 return (rainToday()?'비가 밭을 적셨어요':'오늘 물 주기 완료')+' · '+(due?'내일 '+due+'칸 수확':'잠들면 한 단계 자라요')
}
function updateHour(){
 const l=life()
 l.time=l.seconds>=585?3:l.seconds>=450?2:l.seconds>=180?1:0
}
function tickDay(dt){
 const l=life(),before=l.time
 l.seconds=Math.min(720,l.seconds+dt)
 if(l.seconds>=720&&!chore&&!pending){nextMorning();return}
 updateHour()
 if(before!==l.time){
  const msg=[null,'한낮이에요. 매슈가 우물 쪽으로 걸어와요.','노을이 지네요. 꽃밭에 마릴라가 있어요.','밤 10시에 하루가 끝나요. 물을 안 준 밭을 살펴봐요.'][l.time]
  if(gardenActive())gardenTip(msg,4);else toast(msg)
  save()
 }
}
function waitForHour(){
 const l=life()
 if(l.time===3)return bedtime()
 l.seconds=daylight[l.time+1];updateHour();save();update()
 toast(hours[l.time]+' · '+farmClock())
}
function nextMorning(){
 const a=spring(),l=life(),dry=plotStats().dry
 let grown=0,ripe=0
 // Resolve yesterday before applying the new day's weather.
 a.plots.forEach((p,i)=>{
  if(!p||p.age>=1)return
  if(p.wet){
   p.days++
   const ratio=Math.min(1,p.days/cropDays(p))
   p.age=p.regrow?.38+.62*ratio:ratio
   grown++
   if(ratio===1){p.age=1;p.bonus=linked(i);ripe++}
  }
  p.wet=weather(l.day+1)==='비'
 })
 l.day++;l.time=0;l.seconds=0;l.done=[];newWishDay()
 l.dream=false
 if(rainToday())a.water=capacity()
 stop();resetResidents()
 s.x=640;s.y=472;s.face=0;followX=followY=null
 get('hud').dataset.rain=rainToday()?'yes':'no'
 const news=(rainToday()?'비 오는 아침':'맑은 아침')+' · '+grown+'칸 성장'+(ripe?' · '+ripe+'칸 수확 가능':'')+(dry?' · '+dry+'칸 쉬었어요':'')
 l.log.unshift(l.day+'일째 '+news);l.log.length=Math.min(24,l.log.length)
 gardenTip(news,5);update();save()
 if(!reduced.matches)canvas.animate([{opacity:.18},{opacity:1}],{duration:850})
}
function bedtime(){
 const {dry,due}=plotStats(),l=life()
 springPanel('오늘은 이만 잘까?',(dry?'아직 '+dry+'칸이 말라 있어요. 물을 주지 않으면 오늘 밤은 자라지 않아요.':'물을 준 밭은 아침에 한 단계 자라요.')+' 내일은 '+(weather(l.day+1)==='비'?'비가 와요.':'맑아요.'),[
 ['아침까지 자기',(l.day+1)+'일째 06:00 · 새로 익을 밭 '+due+'칸',nextMorning],
 [dry?'텃밭으로':'조금 더 놀기',dry?'마른 밭 돌보기':'지금 시간부터 계속',()=>{if(dry&&!gardenActive())garden()}]])
}
function dayBook(){
 const l=life(),stat=plotStats()
 const next=hours[l.time+1],tomorrow=weather(l.day+1)
 const dishes=tableMenu.filter(([id])=>l.bag[id])
 const entries=[
 ['텃밭 가기',stat.dry+'칸 물 주기 · '+stat.ripe+'칸 수확',garden],
 ['산책길','말 돌보기 · 꽃밭 · 시냇가',trails],
 ['함께 먹기',l.done.includes('meal')?'오늘 식탁을 차렸어요':dishes.length?'만들 수 있는 음식 '+dishes.length+'가지':'감자, 딸기, 호박을 키워요',familyMeal],
 ['앤의 일기','오늘의 기억과 수확 기록',readDay],
 ['작은 소망',wishSummary(),wishBook],
 ...(next?[[next+'까지 쉬기',['10:00','16:00','19:00'][l.time]+'까지 시간 보내기',waitForHour]]:[]),
 ['잠자기','내일 아침 06:00',bedtime],
 ['본편으로 돌아가기','농장 시간은 잠시 멈춰요',leaveFarm]]
 springPanel(l.day+'일째  ·  '+hours[l.time]+' '+farmClock(),'오늘 '+weather(l.day)+'　/　내일 '+tomorrow+'　·　농장의 하루는 12분이에요. 대화와 메뉴에서는 시간이 멈춰요.',entries)
 playBox.classList.add('almanac')
 const dial=document.createElement('div')
 dial.className='daystrip';dial.style.setProperty('--sun',(3+94*l.seconds/720)+'%')
 dial.innerHTML='<i></i><span>아침</span><span>한낮</span><span>노을</span><span>밤</span>'
 get('springOpts').before(dial)
}
const tableMenu=[
 ['potato','구운 감자','매슈','김이 오르는 감자를 반으로 갈라 매슈의 접시에 담았어요.','네가 기른 감자라 그런가, 꼭 밤처럼 포슬포슬하구나.'],
 ['berry','딸기 한 접시','마릴라','앤은 가장 빨간 딸기를 마릴라 앞으로 살짝 밀었어요.','내일도 한 송이씩 꽃이 피겠구나. 뿌리를 남겨 둔 보람이 있지?'],
 ['pumpkin','호박 수프','마릴라','솥에서 황금빛 수프가 보글보글 끓어요.','네가 매일 들여다보던 작은 싹이 온 식구를 먹이는구나.']
]
function familyMeal(){
 if(thread('meal')&&life().done.includes('meal'))return nextThread('meal')
 const l=life()
 if(l.done.includes('meal'))return toast('오늘은 함께 먹었어요. 내일 또 식탁을 차려요.')
 springPanel('초록지붕집의 식탁','하루 한 번, 기른 작물 한 개로 식탁을 차려요. 함께 먹은 기억은 일기에 남아요.',tableMenu.map(([id,name,who,story,reply])=>[
 name,l.bag[id]?who+'와 나누기':items[id][0]+' 필요 · 씨앗 고르기',()=>{
 if(!l.bag[id]){selectKind(varieties.findIndex(v=>v[1]===id));garden();return}
 speak([['이야기',story],[who,reply]],()=>{
  l.bag[id]--;l.friends[who==='매슈'?0:1]++;record('meal',who+'와 '+name+(id==='berry'?'을':'를')+' 나누었다.',who==='매슈'?1:0);toast(who+'와 한층 가까워졌어요')
 })
 }]))
}
function readDay(){
 const l=life(),a=spring()
 springPanel('앤의 농장 일기','수확 '+a.harvest+'회　·　'+(a.harvest>=6?'큰 물뿌리개를 받았다.':'여섯 번 수확하면 큰 물뿌리개를 받는다.'),[['하루로','날씨와 산책길',dayBook],['가방','수확한 작물 보기',()=>{openMap();switchPage('satchel')}]])
 const list=document.createElement('div');list.className='diary22'
 for(const note of l.log.length?l.log:['오늘은 무슨 일이 생길까?']){
  const line=document.createElement('p');line.textContent=note;list.append(line)
 }
 get('springOpts').after(list);addKeepsakes(list)
}
function drawWeather(){
 if(!rainToday())return
 box(camX,camY,vw,vh,'#37546e38')
 if(reduced.matches)return
 const t=elapsed
 for(let n=0;n<vw*vh/700;n++){
  const y=(n*73.31+t*(125+n%5*14))%(vh+14)
  const x=(n*141.71-y*.19+vw)%vw
  line(camX+x,camY+y-9,camX+x-1,camY+y-3,n%2?'#e8f9ff68':'#cee8ed45')
 }
 for(let i=0;i<24;i++){
  const u=(i*.31+t*1.8)%1
  if(u<.5)oval(camX+(i*43.7)%vw,camY+(i*71.5)%vh,Math.ceil(u*7),1,'#d9f6fd59')
 }
}
function specialCrop(k,t,icon){
 const ripe=t>=1
 for(let i=-1;i<=1;i++){
  const end=i*6,y=-(t<.6?7:13)+Math.abs(i)*3
  line(0,-2,end,y,'#304930',2)
  for(let d of [-1,1])frond(end,y,d,'#317147','#87bd4c')
  if(t>.58&&k===4)daisy(end,y-4)
 }
 if(!ripe)return
 if(k===3){
  for(let j of [-1,1]){
   oval(j*4,-3,6,4,'#79432b');oval(j*4,-4,5,4,'#de9644');box(j*4-3,-6,4,2,'#ffce74')
   box(j*4,-4,1,1,'#9e5724')
  }
 }else if(k===4){
  for(let j of [-1,1]){
   const x=j*5
   oval(x,-6,5,5,'#982434');oval(x-1,-7,4,4,'#f04638')
   box(x-2,-10,3,1,'#ff9772');box(x+1,-6,1,1,'#ffd982');box(x-2,-4,1,1,'#ffd982')
   box(x-3,-12,7,2,'#4a832d')
  }
 }else{
  oval(0,-6,11,8,'#943922')
  for(const j of [-6,6,0]){oval(j,-7,4,7,'#df5817');oval(j-1,-8,3,6,'#ff9621');box(j-2,-12,2,4,'#ffcd4d')}
  line(0,-13,2,-17,'#66732d',3)
 }
}
