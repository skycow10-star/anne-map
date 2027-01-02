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
 if(stage===2){
  moving.splice(0,1,['앤','아저씨, 제가 말을 너무 많이 하나요?'])
  moving.splice(2,1,['앤','그런 말씀은 처음이에요! 제 머리는 무슨 색 같으세요?'])
  moving.splice(4,1,['앤','주근깨는 없다고 상상할 수 있는데, 빨간 머리는 아무리 해도 안 돼요.'])
 }
 if(stage===4){
  if(!moving.length)moving.push(['앤','아저씨, 호수가 아직도 보여요!'])
  moving.push(
   ['앤','다리가 무너질까 봐 눈을 감았다가 얼른 떴어요.'],
   ['앤','정말 무너지면 그 구경을 놓치잖아요!'],
   ['앤','저 집 창가에 누가 앉아 있어요!'],
   ['매슈','린드 부인 댁이란다.'],
   ['앤','그럼 저를 데리러 가실 때도 보셨겠네요!'],
   ['앤','저 개울도 집에 가는 길일까요? 물소리가 꼭 콧노래 같아요.'],
   ['앤','이제 저 나무들 뒤에 뭐가 나올지 맞혀 볼까요?'])
 }
 if(stage===4)moving.push(...lines.slice(-2))
 // Resume immediately after a choice. Its response and the naming line
 // accompany the first stretch of the next leg, including after a reload.
 const previous=stage===3?'flowers':stage===4?'lake':null
 if(previous&&s.autoReply49===previous){
  const answer=thoughts[previous].options[s.thoughts[previous]]
  if(answer)moving.unshift(['앤',answer[1]],events[stage-1][3].at(-1))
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
 for(const [,text] of lines)times.push(times.at(-1)+cap(.95+text.length*.08,2.35,5.5))
 const duration=times.at(-1)+.45
 if(!s.ride49?.auto||s.ride49.stage!==s.stage){
  // Resume manual-drive saves on the nearest segment instead of going back to the hotel.
  let best=Infinity,along=0
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[a,b]=points[i],len=lengths[i]-lengths[i-1]
   const t=cap(((s.x-x)*(a-x)+(s.y-y)*(b-y))/(len*len),0,1)
   const d=dist(x+(a-x)*t,y+(b-y)*t,s.x,s.y)
   if(d<best){best=d;along=lengths[i-1]+t*len}
  }
  s.ride49={auto:true,stage:s.stage,time:duration*along/lengths.at(-1)}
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
function drive49(dt){
 if(document.hidden||document.querySelector('dialog[open]')||film)return
 const {state,points,lengths,times,lines,duration}=rideState49()
 const t=state.time=Math.min(duration,state.time+dt)
 // Ramp up and brake gently without changing speed at dialogue boundaries.
 const ramp=1.6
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
 while(i+1<lines.length&&times[i+1]<=t)i++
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
