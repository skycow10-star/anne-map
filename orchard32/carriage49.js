// Travel and conversation share one clock. The two named views pause for a reply.
const chatter49=document.createElement('div')
chatter49.id='carriageTalk49'
chatter49.hidden=true
chatter49.setAttribute('role','status')
const rider49=document.createElement('strong'),words49=document.createElement('span')
chatter49.append(rider49,words49)
document.body.append(chatter49)

function roadLines49(stage){
 const lines=withMemories(events[stage][3])
 const split=lines.findIndex(row=>row[0]==='?')
 const moving=stage===4?lines.slice(0,-2):lines.slice(0,split)
 if(stage===2)return [
  ['매슈','자, 출발하자꾸나.'],
  ['앤','길모퉁이마다 뭐가 기다릴까요?'],
  ['앤','아저씨, 제가 너무 떠드나요?'],
  ['매슈','아니, 난 듣는 게 좋단다.'],
  ['앤','그런 말씀은 처음이에요! 제 머리 무슨 색 같아요?'],
  ['매슈','글쎄다…… 빨강 아니냐?'],
  ['앤','주근깨는 없다고 상상해도 빨간 머리는 안 돼요.'],
  ['앤','아…… 저 꽃길 좀 봐요. 가슴이 다 아파요!'],
  ['매슈','여기선 그냥 가로수 길이라고 부른단다.']
 ]
 if(stage===3)moving.splice(-4,4,
  ['매슈','뉴브리지에선 한마디도 없더구나.'],
  ['앤','아직도 눈앞에 꽃이 보여서요. 어머, 저 물 좀 봐요!'],
  ['매슈','배리 씨네 연못이란다. 저 집에 다이애나가 살아.'],
  ['앤','다이애나…… 내 마음의 친구가 되어 줄까요?'])
 if(stage===4){
  moving.push(
   ['앤','다리가 무너질까 봐 눈을 감았다가 얼른 떴어요.'],
   ['앤','정말 무너지면 그 구경을 놓치잖아요!'],
   ['앤','저 집 창가에 누가 앉아 있어요!'],
   ['매슈','린드 부인 댁이란다.'],
   ['앤','어느 집인지 말하지 마세요. 제가 맞혀 볼래요.'],
   ['앤','나무 사이로 지붕이 보이는 저 집…… 맞죠?'],
   lines.at(-1))
 }
 // Resume immediately after a choice. Its response and the naming line
 // accompany the first stretch of the next leg, including after a reload.
 const previous=stage===3?'flowers':stage===4?'lake':null
 if(previous&&s.autoReply49===previous){
  const answer=thoughts[previous].options[s.thoughts[previous]]
  if(answer)moving.unshift(['앤',answer[1]],['앤',stage===3?'‘기쁨의 하얀 길’이라고 부를래요!':'이름이 떠올랐어요. ‘반짝이는 호수’예요!'])
 }
 return moving
}
let rideCache49
function ridePath49(stage){
 if(stage===2)return [[670,654],...road.slice(3,7),events[2].slice(0,2)]
 if(stage===3)return [events[2].slice(0,2),...road.slice(7,9),events[3].slice(0,2)]
 return [...lane49.slice(1,-1).map(([x,y])=>[x+yardX,y+yardY]),events[4].slice(0,2)]
}
function rideState49(){
 if(rideCache49&&rideCache49.state===s.ride49&&s.ride49.stage===s.stage)return rideCache49
 const points=ridePath49(s.stage),lines=roadLines49(s.stage)
 const lengths=[0],times=[0]
 for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+dist(...points[i-1],...points[i]))
 // Aim for a steady trot, leaving a reading floor for each speech bubble.
 for(const [,text] of lines)times.push(times.at(-1)+Math.max(1.5,.62+text.length*.062))
 const pace=Math.max(1,lengths.at(-1)/56/times.at(-1))
 for(let i=1;i<times.length;i++)times[i]*=pace
 const duration=times.at(-1)+.45
 if(!s.ride49?.trot||s.ride49.stage!==s.stage){
  // Resume manual-drive saves on the nearest segment instead of going back to the hotel.
  let best=Infinity,along=0
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[a,b]=points[i],len=lengths[i]-lengths[i-1]
   const t=cap(((s.x-x)*(a-x)+(s.y-y)*(b-y))/(len*len),0,1)
   const d=dist(x+(a-x)*t,y+(b-y)*t,s.x,s.y)
   if(d<best){best=d;along=lengths[i-1]+t*len}
  }
  const d=(duration-.75)*along/lengths.at(-1)
  const time=d<.375?Math.sqrt(1.5*d):d>duration-1.125?duration-Math.sqrt(1.5*Math.max(0,duration-.75-d)):d+.375
  s.ride49={auto:true,trot:true,stage:s.stage,time}
 }
 return rideCache49={state:s.ride49,lines,points,lengths,times,duration}
}
function answerRide49(id,i){
 s.thoughts[id]=i
 s.autoReply49=id
 s.stage++
 if(id==='lake')bridge49()
 delete s.ride49
 stop();update();save()
}
function nextRideLine49(){
 if(chatter49.hidden||document.querySelector('dialog[open]'))return
 const {state,times,lines,duration}=rideState49()
 if(state.i==null||state.i>=lines.length)return
 state.cue=times[state.i+1]??duration
 if(state.i===lines.length-1)state.cue=duration
}
function drive49(dt){
 if(document.hidden||document.querySelector('dialog[open]')||film)return
 const {state,points,lengths,times,lines,duration}=rideState49()
 // Skipping speech moves only the cue. The horse catches up without teleporting.
 const cue=state.cue=Math.min(duration,(state.cue??state.time)+dt)
 const speed=state.speed??1
 const target=1+Math.min(.65,Math.max(0,cue-state.time-dt)*1.6)
 state.speed=speed+(target-speed)*(1-Math.exp(-5*dt))
 const t=state.time=Math.min(cue,state.time+dt*state.speed)
 // Ramp up and brake gently without changing speed at dialogue boundaries.
 const ramp=.75
 const travel=t<ramp?t*t/(2*ramp):t>duration-ramp?duration-ramp-(duration-t)**2/(2*ramp):t-ramp/2
 const distance=lengths.at(-1)*travel/(duration-ramp)
 let j=1
 while(j<points.length-1&&lengths[j]<distance)j++
 const [x,y]=points[j-1],[a,b]=points[j]
 const f=cap((distance-lengths[j-1])/(lengths[j]-lengths[j-1]),0,1)
 const beforeX=s.x,beforeY=s.y
 s.x=x+(a-x)*f;s.y=y+(b-y)*f;s.face=1
 moving=t<duration
 phase+=dist(beforeX,beforeY,s.x,s.y)*2*pi/62
 update()
 if(t>=duration){
  stop();chatter49.hidden=true
  if(s.stage===4){
   s.stage=5;s.x=1918;s.y=639;s.face=2
   delete s.ride49;delete s.autoReply49
   update();save()
  }else{
   save()
   chooseThought(s.stage===2?'flowers':'lake')
  }
  return
 }
 let i=0
 if(cue>=duration){state.i=lines.length;chatter49.hidden=true;return}
 while(i+1<lines.length&&times[i+1]<=cue)i++
 if(state.i!==i){
  state.i=i
  const [name,text]=lines[i]
  noteLine(name,text)
  if(text.includes('‘기쁨의 하얀 길’')||text.includes('‘반짝이는 호수’'))vision={start:elapsed,water:text.includes('호수')}
  save()
 }
}
function arriving49(){
 return !s.week&&!s.quest&&!s.returnTo&&!s.coast&&!s.visitDone&&
  ((!s.room&&!s.home&&(s.stage===5||s.stage===6))||(s.arrival49&&s.room===1&&s.home===1))
}
function walkHome49(){
 if(document.hidden||document.querySelector('dialog[open]'))return true
 if(s.stage===6&&!s.room){
  s.arrival49=true
  focus=doorstep;homeAction()
  return true
 }
 const target=s.room?story[1]:events[5]
 if(s.room&&document.body.classList.contains('changing49'))return true
 if(path.length&&pending===target)return false
 if(dist(s.x,s.y,...target)<(s.room?27:40)){
  stop();focus=target;act()
  return true
 }
 approach(target)
 return !path.length
}
let porchLine49='',porchTime49=0
function rideTick49(dt){
 if(s.stage===5&&!talk.hidden&&!film&&!document.hidden&&!document.querySelector('dialog[open]')){
  const text=$('words').textContent
  if(porchLine49!==text){
   porchLine49=text;porchTime49=1.2+text.length*.09
  }
  porchTime49-=dt
  if(porchTime49<=0){porchLine49='';more()}
 }
 if(s.week||!riding()||!talk.hidden||document.hidden||document.querySelector('dialog[open]')||film||opening()){
  chatter49.hidden=true;return
 }
 const {state,lines}=rideState49()
 const line=lines[state.i]
 if(!line){chatter49.hidden=true;return}
 const [name,text]=line
 if(words49.textContent!==text){
  rider49.textContent=name
  words49.textContent=text
  chatter49.dataset.speaker=name
 }
 chatter49.hidden=false
 const anchor=(s.x-camX+(s.face===3?1:-1)*(name==='매슈'?10:37))*innerWidth/vw
 const w=chatter49.offsetWidth,h=chatter49.offsetHeight
 const left=cap(anchor-w/2,9,innerWidth-w-9)
 const top=(s.y-camY-82)*innerHeight/vh-h
 const below=top<78
 chatter49.classList.toggle('below',below)
 chatter49.style.left=Math.round(left)+'px'
 chatter49.style.top=Math.round(below?Math.min(innerHeight-h-12,(s.y-camY+14)*innerHeight/vh):top)+'px'
 chatter49.style.setProperty('--tail',cap(anchor-left,24,w-24)+'px')
}
