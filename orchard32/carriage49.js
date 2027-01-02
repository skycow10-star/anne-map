// Road dialogue has its own clock. It never owns the canvas, keys or path.
const chatter49=document.createElement('div')
chatter49.id='carriageTalk49'
chatter49.hidden=true
chatter49.setAttribute('role','status')
const rider49=document.createElement('strong'),words49=document.createElement('span')
chatter49.append(rider49,words49)
document.body.append(chatter49)

function roadLines49(stage){
 const lines=withMemories(events[stage][3])
 // Keep naming the road, naming the lake and recognising the house interactive.
 const split=stage===4?lines.length-events[4][3].length:lines.findIndex(row=>row[0]==='?')
 const moving=lines.slice(0,split),arrival=lines.slice(split)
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
 return {moving,arrival}
}
let ridingScript49,lastRider49
function rideState49(){
 if(s.ride49?.stage!==s.stage)s.ride49={stage:s.stage,i:0,left:0}
 if(ridingScript49?.state!==s.ride49){
  ridingScript49={state:s.ride49,...roadLines49(s.stage)}
  lastRider49=null
 }
 return ridingScript49
}
function arrive49(){
 const {state,moving,arrival}=rideState49()
 chatter49.hidden=true
 const i=state.i+(state.left>0&&state.read>=1.15?1:0)
 // A quick driver can reach the landmark before hearing all the story.
 // Leave the optional chatter on the road, but retain every essential line.
 return [...moving.slice(i,s.stage===4?1:moving.length),...arrival]
}
function rideTick49(dt){
 if(s.week||!riding()||!talk.hidden||document.hidden||document.querySelector('dialog[open]')||film||opening()){
  chatter49.hidden=true;return
 }
 const {state,moving}=rideState49()
 if(state.left>0){
  state.read=(state.read||0)+dt
  state.left=Math.max(0,state.left-dt)
  if(!state.left){state.i++;state.read=0}
 }
 if(!state.left&&s.stage===4){
  // Keep the window exchange together, even if a fast driver has passed it.
  const x=s.x-yardX,y=s.y-yardY
  if(state.i===3&&x>1300)state.i=6
  if(state.i===6&&x>1520)state.i=7
  if(state.i===3&&y>880||state.i===6&&x<1275||state.i===7&&x<1450){
   chatter49.hidden=true;return
  }
 }
 const line=moving[state.i]
 if(!line){chatter49.hidden=true;return}
 if(!state.left&&(
   (s.stage===2&&state.i>=5&&s.x<889)||
   (s.stage===3&&state.i>=1&&s.x<1240))){
  chatter49.hidden=true;return
 }
 const [name,text]=line
 if(lastRider49!==line){
  lastRider49=line
  state.left=state.left||cap(.85+text.length*.077,2.1,5.2)
  rider49.textContent=name
  words49.textContent=text
  chatter49.dataset.speaker=name
  noteLine(name,text)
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
