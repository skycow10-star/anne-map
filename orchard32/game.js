'use strict'
buildWorld()
const legacyKey='orchard.episodes.231',storyKey='orchard.episodes.320',fresh=()=>({intro:0,thoughts:{},x:302,y:638,stage:0,home:0,room:0,keeps:[],seen:[],face:0,music:false})
let s=fresh()
try{let data=JSON.parse(localStorage.getItem(storyKey)??localStorage.getItem("orchard.episodes.310")??localStorage.getItem("orchard.episodes.300")??localStorage.getItem("orchard.episodes.290")??localStorage.getItem(legacyKey));if(data&&Array.isArray(data.seen)&&Number.isFinite(data.x)&&data.stage>=0&&data.stage<=6)s={...fresh(),intro:-1,...data}}catch{}
// A bookmarked preview must respect the same milestone as the journal.
const preview=previewRequested&&!!(s.coast||s.returnTo?.coast||s.shoreDone||s.visitDone)
const key=preview?'orchard.episodes.preview32':storyKey
if(preview)s={...fresh(),intro:-1,stage:6,home:11,x:1918,y:639,coast:{index:0,pos:0}}
// Earlier builds started in a farm preview. Restore its bookmark without
// discarding crops, friendships, or wishes that belong to the later free play.
const farmReady=()=>!!(s.visitDone&&s.settled)
if(s.returnTo&&!farmReady()){
 Object.assign(s,s.returnTo)
 delete s.returnTo
 if(!s.stage&&!s.observed&&!s.stationIntro&&s.intro<0&&!s.seen.length&&s.x===302&&s.y===638)s.intro=0
}
if(s.visitDone&&!s.settled&&!s.newHome)beginHome()
const stationTime=()=>!opening()&&!s.coast&&!s.room&&!s.returnTo&&s.stage<=1
const discoveryStage=[0,0,2,3,5] // station, shingles, avenue, pond, house
const canDiscover=i=>i>=0&&!opening()&&!s.coast&&!s.room&&!s.returnTo&&s.stage>=discoveryStage[i]
// Chapter 5 used to end in the yard. Continue completed saves at White Sands.
if(!s.returnTo&&s.shoreDone&&!s.visitDone&&!s.coast&&s.stage===6&&s.home===11){
 s.room=0;s.coast={index:5,pos:5}
}
let stored=false
function save(){
 if(s.stage===1)s.follower=companion
 try{localStorage.setItem(key,JSON.stringify(s));stored=true}catch{stored=false}}
const events=[
 [399,649,'매슈에게 인사하기',[['앤','초록지붕집의 매슈 커스버트 아저씨시죠? 안 오시면 저 산벚나무 위에서 밤을 보내려고 했어요.'],['매슈','글쎄다…… 늦어서 미안하구나. 말은 호텔 마당에 있어. 가방을 이리 주렴.'],['앤','손잡이가 쑥 빠지니까 제가 들게요. 아저씨가 오셔서 정말 기뻐요!']]],
 [671,624,'마차에 오르기',[['매슈','자, 올라타렴. 집에 가려면 아직 한참을 달려야 해.'],['앤','처음 가는 길이라니! 길모퉁이를 돌 때마다 무슨 일이 기다릴지 상상해 볼 수 있잖아요.']]],
 [1038,446,'꽃길 올려다보기',[['앤','저, 아저씨. 제가 말을 너무 많이 하나요? 참으라면 참을 수 있어요. 힘은 좀 들겠지만요.'],
 ['매슈','아니야. 난 네가 이야기하는 걸 듣는 게 좋단다.'],
 ['앤','그렇게 말해 준 분은 처음이에요! 지금 아주 행복할 수도 있는데…… 제 머리카락은 무슨 색 같으세요?'],
 ['매슈','글쎄다…… 빨강 아니냐?'],
 ['앤','역시 그렇죠? 주근깨쯤은 없다고 상상할 수 있어요. 그런데 머리만은 아무리 까맣다고 생각해도 안 돼요.'],
 ['이야기','마차가 모퉁이를 돌자, 그렇게 쉴 새 없이 말하던 앤이 갑자기 조용해졌어요.'],
 ['앤','아…… 잠깐만요. 어떻게 이렇게 아름다울 수 있죠? 가슴이 조금 아파요. 기분 좋은 아픔이에요.'],['매슈','뉴브리지 사람들은 그냥 가로수 길이라고 부른단다.'],['?','flowers'],['앤','저는 이 길을 ‘기쁨의 하얀 길’이라고 부를래요. 상상으로도 더 아름답게 만들 수 없는 건 처음이에요!']]],
 [1440,406,'다리에서 물결 보기',[['매슈','뉴브리지에서 개들이 그렇게 짖어 대는데도 한마디가 없더구나.'],['앤','아직도 눈앞에 온통 하얀 꽃이 보여서요. 어머, 저 물 좀 보세요!'],['매슈','배리 씨네 연못이란다. 저 집에 너랑 비슷한 나이의 여자아이가 살지. 다이애나라고 해.'],['앤','다이애나…… 저 아이가 제 마음의 친구가 되면 얼마나 좋을까요?'],['?','lake'],['앤','이 연못엔 이름을 하나 떠올렸어요. ‘반짝이는 호수’예요. 말하자마자 가슴이 떨리는 걸 보니 꼭 맞아요!']]],
 [1877,644,'마차에서 내리기',[['앤','어느 집인지 말씀하지 마세요. 제 힘으로 알아보고 싶어요. 나무 사이로 지붕이 조금 보이는 저 집…… 맞죠?'],['매슈','그래, 앤. 저기가 초록지붕집이야.']]],
 [1973,586,'현관으로 다가가기',[['앤','이상해요. 한 번도 와 본 적이 없는데 꼭 집에 돌아온 것 같아요.'],['매슈','글쎄다…… 자, 안으로 들어가자꾸나.'],['이야기','앤이 가방을 꼭 쥐고 현관 앞에 섰어요. 매슈는 아직도 아이에게 착오가 있었다는 말을 꺼내지 못했지요.']]]
]
const finds=[
 [225,634,'산벚나무','달빛 궁전','저 꽃 핀 가지에 잠들면 온통 새하얀 궁전 안에 있는 것 같겠지?'],
 [451,613,'지붕널 더미','한 자리의 기다림','저기 앉아서 얼마나 많이 상상했는지 몰라. 기다리는 동안엔 몇 번이나 초록지붕집에 다녀왔어.'],
 [1210,389,'꽃잎 한 장','책갈피','이 꽃잎을 책에 끼워 두면 한겨울에도 오늘의 꽃길을 펼쳐 볼 수 있겠다.'],
 [1607,382,'물가의 불빛','저녁별','물 속에도 하늘이 하나 더 있어. 저 별은 위에 뜬 걸까, 아래에 뜬 걸까?'],
 [2058,602,'창가의 꽃','나의 창문','저 창문 중 하나가 내 방 창문일까? 내일 아침엔 어떤 풍경이 나를 깨워 줄까?']
]
const riding=()=>!s.parked&&s.stage>=2&&s.stage<=4
function walkBreak(){
 if(!talk.hidden||!riding())return
 const {x,y,face}=s
 const spots=[[0,26],[0,-26],[-30,16],[30,-16],[0,10],[0,-10]]
 const spot=spots.find(([dx,dy])=>clear(x+dx,y+dy,false))
 if(!spot)return toast('조금 더 넓은 길에서 내려 보세요')
 stop();s.parked=[x,y,'마차로 돌아가기',face]
 s.x+=spot[0];s.y+=spot[1];s.face=0;update();save()
 toast('잠시 산책해요 · 마차를 누르면 다시 출발해요')
}
$('walk').onclick=walkBreak
$('guide').onclick=()=>{s.guide=!s.guide;preferences();update();save()}
$('thoughtSwitch').onclick=()=>{
 const w=wishState()
 w.quiet=!w.quiet;hush();thoughtNote.hidden=true;preferences();save()
}
// The cart and horse span both sides of their anchor. departure is the pathfinding point below the wheels.
function boardingTarget(){
 if(s.room||s.coast)return null
 if(s.stage===1)return events[1]
 if(s.stage===6&&s.home===11&&!s.shoreDone)return departure
 return null
}
function carriageDistance(target,x,y,tap=false){
 const dx=x-target[0],dy=y-(target===departure?647:624)
 const height=tap?(dx<0?34:57):19
 return Math.hypot(dx-cap(dx,-56,68),dy-cap(dy,-height,6))
}
const roadBound=(x,y)=>Math.abs(y-ry(x))<44||x<735&&x>610&&y>=608&&y<=688
function clear(x,y,ride=riding()){
 if(inTown())return townClear(x,y)
 if(s.quest)return chapterClear(x,y)
 if(s.returnTo)return farmClear(x,y)
 if(!ride){
 if(!s.stage&&dist(x,y,399,649)<24)return false
 if(s.stage<=1&&Math.abs(x-671)<48&&y>602&&y<635)return false
 if(s.stage>=5&&((!s.settled||life().served?.day!==life().day||life().served.who!=='매슈'||!morning())&&dist(x,y,1940,604)<19||Math.abs(x-1868)<45&&y>630&&y<653))return false
 }
 if(s.room)return roomsClear(x,y)
 if(x<58||x>2220||y<115||y>940||x<527&&y>702)return false
 if(ride&&!roadBound(x,y))return false
 if(water(x,y)&&(y<391||y>425))return false
 if(solids.some(([a,b,w,h])=>x>a-5&&x<a+w+5&&y>b-1&&y<b+h+4))return false
 return true
}
let footsteps=[]
let companion={x:s.stage===1?s.x-32:399,y:s.stage===1?s.y:649,face:3,phase:0}
if(s.stage===1&&s.follower)companion=s.follower
let vw,vh,camX,camY,phase=0,moving=false,keys=new Set(),path=[],drag=null,vx=0,vy=0,focus=null,dialogue=[],done=null,elapsed=0,toastId,walkTime=0
const canvas=screenCanvas,journal=$('journal'),talk=$('talk'),go=$('go')
let followX,followY,frameMap,frameX,frameY
let shownScene='',outgoing=null
function sceneName(){
 if(inTown())return 'avonlea'
 if(s.quest)return 'episode'+episode()[3]
 if(film){
  if(film.id===0&&!film.replay)return 'window'
  return 'film'+film.id+(film.id===5&&film.index>=4?'dusk':'')
 }
 if(s.returnTo)return 'farm'
 if(opening())return s.intro===0?'window':'kitchen'
 if(s.coast&&!s.coast.returning)return s.coast.index<5?'shore':s.coast.index===5?'yard':'salon'
 return s.room?'room'+s.room+(morning()?'day':'night'):'road'
}
// Keep the interface live. Only dissolve the world behind it.
let shade=null
function clearSceneFade(){
 for(const node of [outgoing,shade]){
  if(!node)continue
  for(const anim of node.getAnimations())anim.cancel()
  node.remove()
 }
 outgoing=shade=null
}
reduced.addEventListener?.('change',clearSceneFade)
function prepareScene(){
 const next=sceneName()
 if(next===shownScene)return
 const from=shownScene
 shownScene=next
 if(!from||reduced.matches||!canvas.width||!canvas.height||!canvas.animate){
  clearSceneFade()
  return
 }
 const dawn=from==='sleep'||next==='room2day'&&['film2','film6','room2night'].includes(from)
 const cut=from.startsWith('film')||next.startsWith('film')
 const duration=dawn?980:cut?590:760
 const layer=sheet(canvas.width,canvas.height)
 const ctx=layer.getContext('2d')
 ctx.drawImage(canvas,0,0)
 // Start a second transition from what is actually visible, even on rapid taps.
 let carry=0
 if(outgoing){
  ctx.globalAlpha=Number(getComputedStyle(outgoing).opacity)
  ctx.drawImage(outgoing,0,0,layer.width,layer.height)
  carry=Number(getComputedStyle(shade).opacity)
  clearSceneFade()
 }
 const wash=document.createElement('div')
 for(const el of [layer,wash]){
  el.setAttribute('aria-hidden','true')
  el.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;pointer-events:none'
 }
 wash.style.background=dawn?
  'radial-gradient(ellipse at 50% 42%,#3c364b88,#211f38 93%)':
  'radial-gradient(ellipse at 50% 46%,#48352650,#302330cb 94%)'
 canvas.after(layer,wash)
 outgoing=layer;shade=wash
 const options={duration,easing:'cubic-bezier(.37,0,.28,1)',fill:'both'}
 layer.animate([{opacity:1},{opacity:1,offset:.21},{opacity:0,offset:.74},{opacity:0}],options)
 wash.animate([{opacity:carry},{opacity:dawn?.64:cut?.24:.43,offset:.47},{opacity:0}],options).onfinish=()=>{
  if(outgoing===layer)clearSceneFade()
 }
}
function resize(){
 if(shownScene)prepareScene()
 followX=followY=null
 fitWidth=0
 let zoom=Math.min(innerWidth/265,innerHeight/224,Math.max(2,Math.round(Math.min(innerWidth/465,innerHeight/270))))
 zoom=Math.max(zoom,innerWidth/900,innerHeight/680)
 if(inTown())zoom=Math.max(innerWidth/925,innerHeight/670,Math.min(innerWidth/287,innerHeight/257,2.1))
 else if(s.quest)zoom=Math.max(innerWidth/710,innerHeight/595,Math.min(innerWidth/264,innerHeight/230,2.5))
 else if(s.room)zoom=Math.max(innerWidth/570,innerHeight/615,Math.min(innerWidth/282,innerHeight/295))
 vw=Math.round(innerWidth/zoom);vh=Math.round(innerHeight/zoom)
 canvas.width=vw*2;canvas.height=vh*2
 view.setTransform(2,0,0,2,0,0)
 view.imageSmoothingEnabled=false
}
addEventListener('resize',()=>{clearSceneFade();resize()});resize()
function toast(t){chime();clearTimeout(toastId);$('toast').textContent=t;$('toast').hidden=false;toastId=setTimeout(()=>$('toast').hidden=true,3200)}
let pending=null
function cancelWalk(){cancelChore();motion.autoRun=false;pending=null;path=[]}
function stop(){resetMotion();gait=null;cancelWalk();keys.clear();drag=null;vx=vy=0;moving=false;$('stick').hidden=true}
function speak(lines,fn,replay=false){
 if(looking)leaveLook()
 hush()
 stop();$('dream').hidden=$('walk').hidden=true;dialogue=stationTalk(lines,withMemories(lines)).slice();done=fn;$('help').hidden=go.hidden=$('toast').hidden=true;talk.hidden=false;gardenUI();springUI()
 const id=scenes().indexOf(lines)
 if(id>=0)startFilm(id,dialogue.slice(),replay)
 label('who','이야기');fitTalk(dialogue);more()
}
function more(){
 if(film?.paused)return
 if(dialogue.length){const [a,b]=dialogue.shift();if(a==='?')return chooseThought(b);showLine(a,b);if(shoreLines)shoreDelay=cap(2+b.length*.105,4.2,10);if(film)cutLine(b);return}
 const replay=film&&finishFilm()
 talk.hidden=true;talk.style.height='';linesToFit=[]
 const f=done;done=null
 if(replay){update();f?.();return}
 f?.();save();update()
}
talk.onclick=more
function label(id,v){if($(id).textContent!==v)$(id).textContent=v}
function update(){
 if(!s.returnTo&&!$('fieldExtra').hidden){$('fieldExtra').hidden=true;go.classList.remove('paired')}
 clockUI();springUI();gardenUI();syncWishes()
 $('dream').hidden=!s.returnTo||!talk.hidden
 if(s.returnTo)dreamLabel()
 $('walk').hidden=!riding()||!talk.hidden
 if(inTown())return townUI()
 if(looking)leaveLook()
 if(s.quest)return chapterUI()
 if(s.returnTo)return farmUpdate()
 if(opening())return introUI()
 const boarding=boardingTarget()
 const atDoor=boarding===departure&&dist(s.x,s.y,...doorstep)<27
 const ready=!!boarding&&!atDoor&&carriageDistance(boarding,s.x,s.y)<=42
 go.classList.toggle('boarding',ready)
 if(ready)$('help').hidden=true
 if(s.coast)return coastUpdate()
 const x=s.x
 label('place',x<535?'브라이트 리버 역':x<816?'호텔 마당':x<1165?(s.stage>=3?'기쁨의 하얀 길':'사과꽃 길'):x<1330?'뉴브리지':x<1670?(s.stage>=4?'반짝이는 호수':'배리 씨네 연못'):'초록지붕집')
 if(gateHere()&&dist(s.x,s.y,...gate)<33){
  focus=gate;label('goal','헛간과 과수원으로');label('go','농장 산책　›');go.hidden=!talk.hidden;return
 }
 if(s.stage===6){houseUpdate(ready);return nearbyPerson()}
 let goal=objective(),arrow=''
 if(goal)arrow='→↘↓↙←↖↑↗'[(Math.round(Math.atan2(goal[1]-s.y,goal[0]-x)*4/pi)+8)%8]
 const near=goal&&(boarding?ready:dist(x,s.y,...goal)<(riding()?49:40))
 label('goal',goal&&!s.guide&&!near?'제2장 · 매슈의 마차':goal?(near?'◆':arrow)+'  '+goal[2]:'여행 완료　·　발견 '+s.seen.length+' / 5')
 focus=near?goal:null
 if(pending&&canDiscover(finds.indexOf(pending))&&dist(x,s.y,...pending)<39)focus=pending
 if(!focus)focus=finds.find((f,i)=>canDiscover(i)&&dist(x,s.y,...f)<39)
 go.hidden=!focus||!talk.hidden
 if(!go.hidden){const text=focus[2]+'　›';if(go.textContent!==text)go.textContent=text;$('help').hidden=true}
 nearbyPerson()
}
function act(){
 if(!talk.hidden)return more()
 if(opening())return introAct()
 if(s.coast)return coastAct()
 if(!focus)return
 if(inTown())return townAction()
 if(s.quest)return chapterAction()
 if(s.returnTo)return farmAction(focus)
 if(focus===gate)return enterFarm()
 if(s.parked&&focus===s.parked){
  stop();[s.x,s.y,,s.face]=s.parked;delete s.parked;update();save();return
 }
 if(focus.chat){
  s.face=s.x<focus[0]?1:3
  if(s.settled&&focus.name==='마릴라'&&marillaFlowers())return
  if(s.settled)return familyChat(focus.name==='매슈'?0:1)
  return speak([[focus.name,focus.chat]])
 }
 if(s.stage===6&&!finds.includes(focus))return homeAction()
 if(focus===events[s.stage]){
 let n=s.stage
 if(!n)s.face=s.x<399?1:3
 if(n===5)s.face=2
 speak(events[n][3],()=>{
 s.stage++
 if(n===0){footsteps=[];companion={x:399,y:649,face:3,phase:0};s.face=s.x<399?1:3}
 if(n===1){s.x=670;s.y=654;s.face=1;toast('마차를 몰고 동쪽 꽃길로 가요')}
 if(n===2)toast('기쁨의 하얀 길　·　이름을 지었어요')
 if(n===3)toast('반짝이는 호수　·　이름을 지었어요')
 if(n===4){s.x=1918;s.y=639;s.face=2}
 if(n===5)toast('현관에서 부엌으로 들어갈 수 있어요')
 })
 }else{
 const f=focus,i=finds.indexOf(f)
 if(!canDiscover(i))return
 if(stationTime()&&(i===0||i===1))return stationPlay(i)
 speak([['앤의 상상　·　'+f[3],f[4]]],()=>{if(!s.seen.includes(i)){s.seen.push(i);toast('수첩에 남겼어요　'+s.seen.length+' / 5')}})
 }
}
go.onclick=act
$('fieldExtra').onclick=()=>{
 if(!s.returnTo||!talk.hidden||!focus||go.hidden)return
 if(focus===stops[2])handCarrot()
}
// Eight-way search on the same collision field used by the joystick.
function navigate(tx,ty){
 pending=null
 if(inTown())return navigateTown(tx,ty)
 const step=8,n=285,len=n*129,from=new Int32Array(len).fill(-1),queue=new Int32Array(len)
 const root=Math.round(s.y/step)*n+Math.round(s.x/step)
 let head=0,tail=1,best=root,score=Infinity
 queue[0]=root;from[root]=root
 while(head<tail){
 const u=queue[head++],x=u%n*step,y=Math.floor(u/n)*step,d=dist(x,y,tx,ty)
 if(d<score){score=d;best=u;if(d<6)break}
 for(let k of [1,-1,n,-n,n+1,n-1,-n+1,-n-1]){
 let v=u+k
 if(from[v]!==-1)continue
 let a=v%n*step,b=Math.floor(v/n)*step
 if(!clear(a,b)||!clear((x+a)/2,(y+b)/2))continue
 from[v]=u;queue[tail++]=v
 }
 }
 path=[]
 for(let u=best;u!==root;u=from[u])path.push([u%n*step,Math.floor(u/n)*step])
 if(!path.length&&riding())toast('마차는 흙길을 따라 움직여요')
}
// Side conversations never advance the story. The current objective takes priority.
function personAt(x,y,name,chat){
 return Object.assign([x,y,name+'와 대화하기'],{name,chat})
}
function peopleHere(){
 if(s.visitDone){
  if(!s.settled||s.room===2||s.returnTo)return []
  if(afterLoss())return s.room?[personAt(morning()?341:130,morning()?177:151,'마릴라',hello(1))]:[]
  const dining=life().served?.day===life().day&&life().served.who==='매슈'&&morning()
  return s.room?[...(dining?[personAt(129,152,'매슈',hello(0))]:[]),personAt(morning()?341:130,morning()?177:151,'마릴라',hello(1)),...(morning()?[]:[personAt(341,177,'매슈',hello(0))])]:dining?[]:[personAt(1940,604,'매슈',hello(0))]
 }
 if(s.room===2||s.coast)return []
 if(s.room===1){
  if(morning())return [personAt(341,177,'마릴라',s.home===8?'접시는 조심해서 닦으렴.':'창가에 있는 화분 말이니? 잎에서 사과 향기가 난단다.')]
  return [personAt(130,151,'마릴라',s.home===2?'일단 식탁에 앉으렴.':'오늘 밤은 위층 동쪽 방을 쓰면 된다.'),
   personAt(341,177,'매슈','먼 길을 왔으니 피곤하겠구나.')]
 }
 if(s.stage===1)return [personAt(companion.x,companion.y,'매슈','호텔 마당에 말을 매어 두었단다. 같이 가자꾸나.')]
 if(s.stage>=5)return [personAt(1940,604,'매슈',s.home===11?'마차는 마당에 매어 두었단다.':'여기가 초록지붕집이란다. 어서 들어가자.')]
 return []
}
function nearbyPerson(){
 if(!talk.hidden||s.coast)return
 // A follower is always close. Don't cover the road with a permanent button.
 if(s.stage===1&&!pending?.chat)return
 const p=pending?.chat?pending:!focus&&peopleHere().find(t=>dist(s.x,s.y,t[0],t[1])<39)
 if(!p||dist(s.x,s.y,p[0],p[1])>=39)return
 focus=p;go.hidden=false;label('go',p[2]+'　›');$('help').hidden=true
}
function targetAt(worldX,worldY){
 if(inTown())return townTarget(worldX,worldY)
 if(s.quest)return chapterTarget(worldX,worldY)
 if(s.returnTo)return farmTarget(worldX,worldY)
 if(gateHere()&&dist(worldX,worldY,2064,621)<28)return gate
 const goal=objective()
 const hit=(x,y,w,h)=>Math.abs(worldX-x)<=w&&worldY>=y-h&&worldY<=y+10
 // Include the floating marker, the character's head and the full visible body.
 if(s.parked&&hit(s.parked[0],s.parked[1],65,69))return s.parked
 if(!s.stage&&hit(399,649,24,102))return events[0]
 if(s.room===1&&s.home===1&&hit(130,151,23,76))return story[1]
 if(s.visitDone&&!s.settled&&s.newHome===1&&hit(227,174,20,82))return goal
 if(goal&&hit(goal[0],goal[1],21,s.stage===1?91:!s.stage?102:s.room&&s.home===1?83:54))return goal
 if(s.settled&&s.room===1&&hit(248,201,53,77))return kitchenSpot
 if(s.settled&&s.room===2&&hit(360,178,32,88))return bedSpot
 const person=peopleHere().find(p=>hit(p[0],p[1],17,74))
 if(person)return person
 const boarding=boardingTarget()
 if(boarding&&carriageDistance(boarding,worldX,worldY,true)<=8)return boarding
 if(s.room){
  const widths=[0,23,55,31,52,54,38,30,42,35,30]
  if(goal&&hit(goal[0],goal[1],widths[s.home]??29,s.home===2?87:86))return goal
  return places().find(f=>hit(f[0],f[1],24,65))
 }
 if(s.stage>=5&&hit(1973,586,23,65))return s.stage===5?events[5]:doorstep
 return finds.find((f,i)=>canDiscover(i)&&hit(f[0],f[1],24,65))
}
function approach(t){
 stop()
 $('help').hidden=true
 if(t===focus)return act()
 if(t===departure||t===events[1]){if(carriageDistance(t,s.x,s.y)<=42){focus=t;return act()}}
 if(t.chat&&(s.stage===1||dist(s.x,s.y,t[0],t[1])<39)){focus=t;return act()}
 let [x,y]=t
 if(inTown()&&t.actor!=null)x+=s.x<x?-23:23
 if(s.quest&&t===episode()&&Number.isFinite(t[4]))x+=s.x<x?-20:20
 if(t===events[0])x+=s.x<399?-30:30
 if(t===events[1])y+=20
 if(t===departure){x+=25;y+=10}
 navigate(x,y)
 pending=t
}
function tap(x,y){
 if(opening())return introAct()
 if(s.coast&&s.coast.index<5)return shoreTouch(x,y)
 if(s.coast)return coastAct()
 const worldX=x*vw/innerWidth+camX,worldY=y*vh/innerHeight+camY
 if(s.returnTo&&gardenTap(worldX,worldY))return
 const sign=s.returnTo&&farmSign(worldX,worldY)
 if(sign){
  return trails()
 }
 const t=targetAt(worldX,worldY)
 if(t)return approach(t)
 const previous=motion.lastTap,now=performance.now()
 const twice=onFoot()&&previous&&now-previous.time<360&&Math.hypot(x-previous.x,y-previous.y)<32
 stop();navigate(worldX,worldY)
 if(twice)motion.autoRun=true
 else if(onFoot())motion.lastTap={x,y,time:now}
}
$('hud').onclick=()=>{
 $('hud').blur()
 if(!s.guide&&talk.hidden&&s.quest&&!s.quest.road&&errandsHere().length)return thoughtTick(0,true)
 if(s.quest&&talk.hidden)return approach(s.quest.road?hamlet[s.quest.road]:questStop())
 if(farmReady()&&talk.hidden)return dayBook()
 if(opening()&&talk.hidden)return introAct()
 if(s.coast&&talk.hidden)return coastAct()
 if(!talk.hidden)return
 const t=objective()
 if(!t)return openMap()
 if(!s.guide&&!s.parked){
  if(t===focus)return act()
  return thoughtTick(0,true)
 }
 $('help').hidden=true
 approach(t)
}
canvas.addEventListener('contextmenu',e=>{if(drag?.pet)e.preventDefault()})
canvas.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 if(!talk.hidden)return more()
 document.activeElement.blur()
 if(drag)return
 if(pressSite(e))return
 if(looking)leaveLook()
 $('help').hidden=true
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,move:false};canvas.setPointerCapture(e.pointerId)
 if(s.returnTo&&!dreaming()){
  const target=animalAt(e.clientX*vw/innerWidth+camX,e.clientY*vh/innerHeight+camY)
  const pet=target===stops[2]?pasture.mare:target===henSpot?pasture.hen:null
  if(pet?.near){drag.pet=pet;drag.start=performance.now()}
 }
}
canvas.onpointermove=e=>{
 if(dragSite(e,false))return
 if(!drag||drag.id!==e.pointerId)return
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y,r=Math.hypot(dx,dy)
 if(drag.pet){
  if(drag.patted||r<22)return
  drag.pet=null
 }
 if(r<(e.pointerType==='touch'?12:7)&&!drag.move)return
 drag.move=true;cancelWalk();motion.lastTap=null
 drag.run=onFoot()&&r>=(drag.run?50:68)
 $('stick').classList.toggle('running',drag.run)
 const radius=Math.max(onFoot()?34:25,r)
 vx=dx/radius;vy=dy/radius
 let stick=$('stick');stick.style.left=drag.x+'px';stick.style.top=drag.y+'px';stick.hidden=false
 $('nub').style.transform='translate('+vx*29+'px,'+vy*29+'px)'
}
canvas.onpointerup=e=>{
 if(dragSite(e,true))return
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.move&&!drag.patted)tap(e.clientX,e.clientY)
 drag=null;vx=vy=0;$('stick').hidden=true
}
canvas.onpointercancel=()=>{lookPress=null;stop()}
addEventListener('resize',stop)
window.onblur=()=>{stop();save()}
window.onpagehide=save
window.onkeydown=e=>{
 if($('offer').open&&$('offer').classList.contains('onPath')&&['Escape','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD'].includes(e.code))$('offer').close()
 if(observeKey(e))return
 if($('logBook').open||$('play').open||$('offer').open||journal.open||dishes.open||memories.open||$('thought').open)return
 if(e.target===$('logBtn')&&['Space','Enter'].includes(e.code))return
 if(film&&e.code==='KeyP'){if(!e.repeat)$('pauseFilm').click();return}
 if(e.code==='KeyM'){if(!e.repeat)openMap();return}
 if(['Space','Enter','KeyE'].includes(e.code)){
 if(e.target.tagName==='BUTTON'&&e.code!=='KeyE'&&e.target!==talk&&e.target!==go)return
 e.preventDefault();if(!e.repeat)act();return
 }
 if(!talk.hidden)return
 if(e.code==="KeyF"&&s.coast&&s.coast.index<5)return inspectShore()
 if(gardenKeys(e))return
 if(e.code==='ShiftLeft'||e.code==='ShiftRight'){keys.add(e.code);return}
 if(/^(Arrow|Key[WASD])/.test(e.code)){$('help').hidden=true;document.activeElement.blur();cancelWalk();keys.add(e.code);e.preventDefault()}
}
window.onkeyup=e=>keys.delete(e.code)
function walkFacing(dx,dy,last){
 // Keep diagonal steps in the current view instead of flashing between two views.
 const horizontal=Math.abs(dx),vertical=Math.abs(dy)
 return horizontal>vertical*(last%2?.72:1.35)?dx>0?1:3:dy>0?0:2
}
function followAnne(dt){
 const f=companion
 if(!footsteps.length||dist(s.x,s.y,...footsteps.at(-1))>=2)footsteps.push([s.x,s.y])
 // Measure the remaining trail in world units, independent of the frame rate.
 let x=f.x,y=f.y,length=0
 for(const point of footsteps){
  length+=dist(x,y,...point);[x,y]=point
 }
 const gap=dist(f.x,f.y,s.x,s.y)
 if(gap<25||length>gap+60){
  footsteps=[[s.x,s.y]];length=gap
 }
 const target=cap((length-34)*5,0,gap>94?85:68)
 f.speed=(f.speed||0)+(target-(f.speed||0))*(1-Math.exp(-dt*10))
 let budget=Math.min(Math.max(0,length-34),dt*f.speed)
 const startX=f.x,startY=f.y
 while(budget>0&&footsteps.length){
  const [tx,ty]=footsteps[0],l=dist(tx,ty,f.x,f.y)
  if(l<=budget){
   f.x=tx;f.y=ty;budget-=l;footsteps.shift()
  }else{
   f.x+=(tx-f.x)*budget/l;f.y+=(ty-f.y)*budget/l;break
  }
 }
 adultMove(f,startX,startY,f.x,f.y,dt)
 const traveled=dist(startX,startY,f.x,f.y)
 f.stride=cap(f.speed/44,0,1)
 if(traveled>.001){
  f.phase+=traveled*2*pi/52
  f.face=walkFacing(f.x-startX,f.y-startY,f.face)
 }else if(f.speed<2){
  f.stride=0
  if(Math.abs(s.x-f.x)>9)f.face=s.x>f.x?1:3
 }
}
function move(dt){
 if(looking&&keys.size)leaveLook()
 if(opening())return
 if(s.returnTo&&growTick(dt))return
 if(s.coast)return coastMove(dt)
 const down=(a,b)=>Number(keys.has(a)||keys.has(b))
 let dx=vx+down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'),dy=vy+down('ArrowDown','KeyS')-down('ArrowUp','KeyW')
 const x=s.x,y=s.y,auto=path.length>0
 // Shorten north/south steps for the elevated view, keeping cadence even.
 const stepX=auto?path.at(-1)[0]-x:dx,stepY=auto?path.at(-1)[1]-y:dy
 let speed=moveBudget(stepX,stepY,dt,auto)
 // Carry unused distance across grid nodes instead of pausing at each one.
 while(auto&&path.length&&speed>0){
  const [a,b]=path.at(-1),remaining=dist(a,b,s.x,s.y)
  if(remaining>speed)break
  if(!clear(a,b)){path=[];break}
  s.x=a;s.y=b;speed-=remaining;path.pop()
 }
 if(auto){
  dx=path.length?path.at(-1)[0]-s.x:0
  dy=path.length?path.at(-1)[1]-s.y:0
 }else{
  if(riding()&&dx&&!dy)dy=cap((ry(x+dx*12)-y)/12,-1.45,1.45)
  if(riding()&&drag?.move&&!keys.size)speed*=Math.min(1,Math.hypot(vx,vy))
 }
 const r=Math.hypot(dx,dy)
 if(r){
 dx=dx/r*speed;dy=dy/r*speed
 if(clear(s.x+dx,s.y+dy)){s.x+=dx;s.y+=dy}
 else if(clear(s.x+dx,s.y)&&Math.abs(dx)>.01)s.x+=dx
 else if(clear(s.x,s.y+dy)&&Math.abs(dy)>.01)s.y+=dy
 else path=[]
 }
 let d=dist(x,y,s.x,s.y)
 if(riding()){if(Math.abs(s.x-x)>.12)s.face=s.x>x?1:3}
 updateGait(x,y,dt)
 followMotion(s.x-x,s.y-y,d,dt)
 if(moving&&!d)save()
 moving=d>.001;phase+=d*2*pi/(riding()?62:40);walkTime+=d
 if(inTown())walkVillage(dt)
 if(s.returnTo){walkResidents(dt);tickPasture(dt,d);checkArrival()}
 if(s.stage===1)followAnne(dt)
 if(walkTime>70){save();walkTime=0}
 update()
 if(pending){
  if(focus===pending){
   stop();act()
  }else if(!path.length){
   pending=null;toast('조금 더 가까운 곳을 눌러 보세요')
  }
 }
}
function marker(x,y,star){
 y+=Math.sin(elapsed*3+x)*2
 if(star){
 for(let i of [0,1]){box(x-4,y,9,1,'#fffbd7');box(x,y-5,1,11,'#fffbd7');box(x-1,y-1,3,3,'#ffcd65')}
 }else{
 oval(x,y,9,9,'#673f35');oval(x,y-1,8,8,'#ffdf80')
 box(x-1,y-6,3,6,'#773636');box(x-1,y+2,3,2,'#773636');line(x-3,y+8,x,y+11,'#6d4238');line(x+3,y+8,x,y+11,'#6d4238')
 }
}
// Blend into each map limit with continuous speed. Small rooms stay centred.
function edgePan(x,span,screen){
 if(span<=0)return 0
 const r=Math.min(span/2,screen*.16,64)
 const near=Math.min(x,span-x)
 if(near>=r)return x
 const d=Math.max(0,near+r)**2/(4*r)
 return x<span/2?d:span-d
}
// Keep the walking composition unless the panel would cover the feet.
function safeFoot(y){
 return talk.hidden?y:Math.min(y,(talk.getBoundingClientRect().top-8)*vh/innerHeight)
}
function trackCamera(map,x,y){
 // Smooth the viewport itself so dialogue offsets also ease in and out.
 if(frameMap!==map||followX==null){
  frameMap=map;frameX=followX=x;frameY=followY=y
 }else{
  const k=1-Math.exp(-dtCamera*(talk.hidden?16:7))
  frameX+=(x-frameX)*k;frameY+=(y-frameY)*k
  followX+=(frameX-followX)*k;followY+=(frameY-followY)*k
 }
 // Two canvas pixels per world unit.
 camX=Math.round(followX*2)/2;camY=Math.round(followY*2)/2
}
function dusk(){
 const v=cap((s.x-890)/1020,0,1)
 c.save()
 c.globalAlpha=.1+v*.22
 const sky=c.createLinearGradient(camX,camY,camX+vw*.46,camY+vh)
 sky.addColorStop(0,'#ffad50');sky.addColorStop(.42,'#ff8e4a');sky.addColorStop(1,'#512862')
 c.fillStyle=sky;c.fillRect(camX,camY,vw,vh)
 c.globalCompositeOperation='screen'
 function light(x,y,r,a){
 const halo=c.createRadialGradient(x,y,0,x,y,r)
 halo.addColorStop(0,'#ffffc3');halo.addColorStop(.28,'#ffaf38');halo.addColorStop(1,'#ff7e2900')
 c.globalAlpha=a;c.fillStyle=halo;c.fillRect(x-r,y-r,2*r,2*r)
 }
 for(const o of props)if(o.img.height===72&&Math.abs(s.x-o.x)<vw*.7)light(o.x,o.y-49,30+Math.sin(elapsed*2+o.x)*2,.55+v*.23)
 if(v>.4)for(let i=0;i<29;i++){
 let x=camX+(i*159)%vw+Math.sin(elapsed*.5+i)*8,y=camY+(i*67)%vh+Math.sin(i+elapsed)*3
 light(x,y,5,v*(.5+Math.sin(i+elapsed*2)*.45))
 }
 c.restore()
}
// Mask only the foreground sprite, never the terrain, feet or contact shadows.
const cover=sheet(320,256),coverCtx=cover.getContext('2d')
const clearing=make(112,140,0,0,()=>{
 const g=c.createRadialGradient(56,70,0,56,70,56)
 g.addColorStop(0,'#000');g.addColorStop(.58,'#000');g.addColorStop(1,'#0000')
 c.fillStyle=g;c.fillRect(0,0,112,140);c.fillRect(30,52,52,36)
})
function scenery(o,walkers){
 const left=Math.round(o.x-o.ax),top=Math.round(o.y-o.ay),w=o.img.width,h=o.img.height
 let masked=false
 for(const [x,y,rx] of walkers){
  if(o.y<=y||top>y+10||y-100>top+h||x+rx<left||x-rx>left+w)continue
  if(!masked){
   coverCtx.clearRect(0,0,w,h)
   coverCtx.drawImage(o.img,0,0)
   coverCtx.globalCompositeOperation='destination-out'
   masked=true
  }
  const cx=x-left,cy=y-top
  coverCtx.drawImage(clearing,cx-rx,cy-86,2*rx,112)
  coverCtx.drawImage(clearing,cx-rx,cy-43,2*rx,74)
 }
 if(!masked)return stamp(o.img,left,top)
 coverCtx.globalCompositeOperation='source-over'
 c.drawImage(cover,0,0,w,h,left,top,w,h)
}
function roadBreeze(dx,dy){
 if(reduced.matches)return
 for(let i=0;i<34;i++){
  const t=elapsed*.23+i*.37,f=t%1
  const x=856+i*137%332+Math.sin(t*8)*12-dx,y=ry(x+dx)-108+f*143-dy
  box(x,y,2,1,'#fff8eb')
  box(x+Math.round(Math.sin(t*13)),y+1,1,1,'#ffced3')
 }
 if(!dy)return
 for(let i=0;i<60;i++){
  const x=1240+i*53%370,y=264+i*97%275
  if((y<383||y>433)&&water(x,y)&&Math.sin(elapsed*2+i)>.54)box(x-dx,y+dy,6,1,'#fff8cb')
 }
}
function draw(){
 if(inTown())return townDraw()
 if(s.quest)return chapterDraw()
 if(s.returnTo)return farmDraw()
 if(opening())return introDraw()
 if(s.coast&&!s.coast.returning)return coastDraw()
 if(s.room)return houseDraw()
 const foot=vh*(vh>vw?.57:.56)
 trackCamera('road',edgePan(s.x-vw*.46,W-vw,vw),edgePan(s.y-safeFoot(foot),H-vh,vh))
 c=view;c.save();c.translate(-camX,-camY);stamp(land,0,0)
 roadBreeze(0,0)
 if(camX+vw>1160&&camX<1700)for(let i=0;i<140;i++){
 let x=1170+(i*37)%490,y=38+(i*113)%720
 if(!water(x,y)||y>383&&y<433)continue
 let t=Math.sin(elapsed*2.1+i*33)
 if(t>.25)box(x+t*2,y,2+5*t,1,'#fffbc3')
 if(t>.9)box(x+5,y-1,1,3,'#fffde7')
 }
 if(camX+vw>1200&&camX<1660){
 for(let i=0;i<3;i++){
 let x=1420+Math.sin(elapsed*.19)*52-i*16,y=304+Math.cos(elapsed*.54+i)*6+i*6
 let dir=Math.cos(elapsed*.19)>0?1:-1
 wrap(x,y,()=>{c.scale(dir,1);box(-13,3,21,1,'#fffbd799');oval(0,0,5,3,i?'#ffda78':'#fff8d9');oval(4,-4,3,3,i?'#ffda78':'#fff8d9');box(6,-4,1,1,dark);box(7,-3,3,2,'#ec8540')})
 }
 }
 if(path.length){let [x,y]=path[0];oval(x,y,6,3,'#fff6c7');oval(x,y,4,2,'#be7837')}
 let visible=props.filter(o=>o.x>camX-144&&o.x<camX+vw+144&&o.y>=camY-10&&o.y<camY+vh+220)
 const actor=(x,y,fn)=>visible.push({x,y,fn})
 if(!s.stage)actor(399,649,()=>{oval(399,649,13,4,shadow);wrap(399,649,()=>idleAdult(false,s.x<399?3:1))})
 if(s.stage===1)actor(companion.x,companion.y,()=>{const f=companion;drawWalker(f,f.x,f.y,false,f.face,false)})
 if(s.parked)actor(s.parked[0],s.parked[1],()=>carriage(s.parked[0],s.parked[1],s.parked[3],0,'alone'))
 if(s.stage<2)actor(671,624,()=>carriage(671,624,1,0,false))
 if(s.stage>=5){
 if(s.coast?.returning)actor(1903,604,()=>{oval(1903,604,12,4,shadow);wrap(1903,604,()=>marilla(false))})
 actor(1868,647,()=>carriage(1868,647,1,0,false))
 if(!s.settled||life().served?.day!==life().day||life().served.who!=='매슈'||!morning())actor(1940,604,()=>drawWalker(null,1940,604,false,s.x<1940?3:1,morning()))
 }
 if(gateHere())actor(2064,647,()=>wrap(2064,647,orchardSign))
 actor(s.x,s.y,()=>{
 if(riding())carriage(s.x,s.y,s.face,moving?phase:0,true)
 else{oval(s.x,s.y,12,4,shadow);drawAnne()}
 })
 visible.sort((a,b)=>a.y-b.y)
 const walkers=[[s.x,s.y,riding()?128:48]]
 if(s.stage===1)walkers.push([companion.x,companion.y,51])
 if(!s.stage)walkers.push([399,649,51])
 if(s.stage>=5)walkers.push([1940,604,51])
 if(s.coast?.returning)walkers.push([1903,604,50])
 for(const o of visible){
 if(o.fn){o.fn();continue}
 if(o.fade||o.kind!=null)scenery(o,walkers)
 else stamp(o.img,o.x-o.ax,o.y-o.ay)
 }
 for(let i=0;i<48;i++){
 let x=camX+(i*193+elapsed*12)%(vw+20)-10,y=camY+(i*97+elapsed*19)%(vh+15)
 if(x>810&&x<1230||x<540||x>1770){
 box(x+Math.sin(i+elapsed*2)*8,y,2,1,i%2?'#fff4dc':'#ffbea7')
 }}
 if(s.stage>=3&&s.x>820&&s.x<1230){
 for(let i=0;i<40;i++){let x=878+(i*37+elapsed*4)%330,y=ry(x)+Math.sin(elapsed+i)*33;box(x,y,2,2,'#fffdea')}
 }
 if(!morning()||s.coast?.index===8)dusk()
 if(!talk.hidden){
 const who=$('who').textContent
 const mat=who.includes('매슈')
 const x=mat&&!s.stage?399:mat&&s.stage===1?companion.x:mat&&s.stage>=5?1940:s.x+(riding()?(s.face===3?1:-1)*(mat?10:39):0)
 const y=(mat&&!s.stage?649:mat&&s.stage===1?companion.y:mat&&s.stage>=5?604:s.y)-(riding()?79:mat?84:69)
 if(s.coast?.returning&&who.includes('마릴라')){
  bubble(1903,524)
 }else if(mat||who.includes('앤')){
 bubble(x,y)
 }
 }
 if(talk.hidden){
 if(s.guide)finds.forEach(([x,y],i)=>{if(canDiscover(i)&&finds[i]!==focus&&!s.seen.includes(i))marker(x,y-20,true)})
 const event=s.stage===6&&s.home===11&&s.shoreDone?null:objective()
 if(s.guide&&event&&event!==focus){
 let [x,y]=event
 marker(x,y-(s.stage===0?86:s.stage===1?74:24),false)
 }}
 c.restore()
}
function openMap(notebook){
 if(inTown()&&notebook!==true)return townMap()
 if(s.quest)return chapterMenu()
 if(film)return
 stop();save();switchPage('atlasPage')
 const n=chapter()
 $('chapterFive').hidden=preview||n<5
 label('chapterTitle',s.settled?'제'+(Math.max(8,s.novel?.done||8))+'장 완료 · 자유 생활':'제'+n+'장 · '+titles[n-1])
 label('saved',stored?'이 기기에 자동 저장됨':'저장 불가 · 브라우저 설정 확인')
 $('track').replaceChildren()
 titles.forEach((name,i)=>{
  const el=document.createElement('span')
  el.textContent=(i+1)+'장';el.title=name
  el.className=i+1<n||i+1<=s.novel?.done?'done':i+1===n?'now':''
  $('track').append(el)
 })
 $('chart').hidden=opening()
 const ctx=$('chart').getContext('2d')
 ctx.drawImage(land,0,0,620,253)
 for(let o of props)ctx.drawImage(o.img,(o.x-o.ax)*620/W,(o.y-o.ay)*253/H,o.img.width*620/W,o.img.height*253/H)
 ctx.textAlign='center';ctx.font='bold 17px Book'
 function dot(x,y,k,r){ctx.fillStyle=k;ctx.beginPath();ctx.arc(x,y,r,0,pi*2);ctx.fill()}
 for(let i=0;i<events.length;i++){
 const [x,y]=events[i],a=x*620/W,b=y*253/H
 const offset=i===4?61:0
 ctx.fillStyle='#203932';ctx.fillRect(a-31,b-44+offset,62,26);ctx.fillStyle='#fff7cd'
 ctx.fillText(['역','호텔','꽃길','연못','언덕','집'][i],a,b-25+offset)
 dot(a,b,'#45372b',8);dot(a,b,i<s.stage?'#a6db77':i===s.stage?'#ffd14c':'#f5e9bb',5)
 }
 if(s.coast&&!s.coast.returning){
  ctx.drawImage($('shore'),0,0,620,253)
  const pos=34+Math.min(s.coast.pos,5)*110
  dot(pos,189,'white',8);dot(pos,189,'#c14a28',5)
 }else{
  ctx.fillStyle='#203932';ctx.fillRect(298,115,78,24);ctx.fillStyle='#fff7cd';ctx.fillText('뉴브리지',337,133)
  const [x,y]=s.room?[1973,586]:inTown()?[s.x+west,s.y-south]:[s.x,s.y]
  if(!inTown()||s.y>970&&s.x<995){dot(x*620/W,y*253/H,'white',8);dot(x*620/W,y*253/H,'#c14a28',5)}
 }
 $('route').textContent=inTown()?'첫 여행의 길 · 브라이트 리버 역에서 초록지붕집까지':s.stage===6?'초록지붕집에 도착했어요':'빨강은 내 위치　·　노랑은 다음 목적지'
 $('entries').replaceChildren()
 const heading=document.createElement('b'),reels=document.createElement('div')
 heading.textContent='다시 보는 장면';reels.id='reels'
 if(s.spring?.bookmark){
  const strip=pressedStrip(s.spring.bookmark);strip.title='브라이트 리버 역에서 받은 꽃'
  $('entries').append(strip)
 }
 if(s.home>=9||s.coast||s.visitDone){
  const shelf=document.createElement('div')
  shelf.id='shelf'
  const replay=(title,fn)=>{
   const b=document.createElement('button');b.textContent=title;b.disabled=!talk.hidden
   b.onclick=()=>{journal.close();fn(true)};shelf.append(b)
  }
  if(s.novel?.done>8&&s.novel.done<38)replay('지나온 길',chapterShelf)
  if(farmReady())replay(laneEntry()[0]+' · '+laneEntry()[1],openLane)
  replay('아침 설거지',wash)
  if(s.visitDone||s.coast?.index>2)replay('앤의 여행 가방 · 기억 맞추기',memoryGame)
  $('entries').append(shelf)
 }
 $('entries').append(heading,reels);library()
 if(s.seen.length===5&&s.stage===6)$('route').textContent='❀　첫 여행의 다섯 기억을 모두 모았어요　❀'
 if(s.room)label('route',upstairs()?'초록지붕집 · 동쪽 방':'초록지붕집 · 부엌')
 const notes=[s.home>=3?'Anne　·　끝에 e가 붙는 이름':null,s.home>=10?'눈의 여왕과 보니　·　벚나무와 제라늄에게 지어 준 이름':null,...s.keeps.map(i=>extras[i][3]+'　·　'+extras[i][4]),s.stage>2?'기쁨의 하얀 길　·　사과꽃이 머리 위에서 맞닿는 길':null,s.stage>3?'반짝이는 호수　·　다이애나가 사는 집 근처 연못':null,...s.seen.map(i=>finds[i][3]+'　·　'+finds[i][4])].filter(Boolean)
 for(const id of s.views||[])notes.push('해안길의 '+shoreFinds[id][0]+'　·　'+shoreFinds[id][1])
 if(s.shoreDone)notes.unshift('앤의 발자취　·　볼링브로크 → 토머스 가족 → 해먼드 가족 → 호프턴 고아원')
 if(s.coast)label('route',s.coast.returning?'초록지붕집 · 저녁':s.coast.index>=5?'화이트샌즈 만 · 스펜서 부인 댁':'해안길　·　화이트샌즈까지 '+(5-s.coast.index)+'구간')
 if(s.settled)for(const t of personal)if(s.nest?.includes(t[3])&&t[4]!==s.firstPage)notes.unshift(t[2]+'　·　'+t[4])
 if(s.novel?.notes)notes.unshift(...s.novel.notes.slice().reverse())
 if(s.lane?.complete)notes.unshift('흰 수선화　·　'+s.lane.kept)
 if(s.settled)notes.unshift('내 방이 생겼다　·　'+(s.firstPage||'동쪽 방에서 제일 먼저 뭘 해 볼까?'))
 else if(s.visitDone)notes.unshift('마릴라의 결심　·　앤은 아직 대답을 기다리고 있어요.')
 if(s.observed)notes.unshift('세 번째 접시　·　린드 부인은 저녁 식탁을 보고 손님이 올 걸 짐작했어요.')
 for(const [id,i] of Object.entries(s.thoughts)){
  const [title,line]=thoughts[id].options[i]
  notes.push(title+'　·　'+line)
 }
 if(s.life?.echoes?.length)notes.unshift('마음에 남은 말　·　'+s.life.echoes.join('\n'))
 if(opening())notes.push('세 번째 접시를 발견하면 린드 부인의 추리가 기록돼요.')
 if(!notes.length)notes.push('산벚나무 그늘처럼 마음이 가는 곳에서 잠시 멈춰 보세요. 앤의 상상이 여기에 남아요.')
 if(opening())label('route','린드 부인과 함께 매슈의 외출에 얽힌 단서를 찾아보세요.')
 if(s.visitDone&&!s.settled)label('route',objective()[2])
 if(s.settled)label('route','자유 탐험 · 길과 집에서 찾은 상상 '+(s.keeps.length+s.seen.length)+' / 9')
 if(farmReady()&&s.life){
  for(const i of s.life.secrets)notes.push(dreams[i][2]+'　·　'+dreams[i][3])
  if(s.life.secrets.length===4)notes.unshift('집으로 가는 별　·　농장에 나만의 별자리를 완성했다.')
  if(s.life.log.length)notes.unshift('농장 일기　·　'+s.life.log.join('\n'))
 }
 for(const text of notes){
  const p=document.createElement('p'),[name,...detail]=text.split('　·　')
  if(detail.length){const title=document.createElement('b');title.textContent=name;p.append(title,detail.join(' · '))}
  else p.textContent=text
  $('entries').append(p)
 }
 $('farm').hidden=!talk.hidden||!farmReady()
 label('farm',s.returnTo?'산책 전 장소로':'농장 산책 ↗')
 if(s.returnTo){
  farmMap(ctx);label('chapterTitle','초록지붕집 농장')
 }
 $('track').hidden=!!s.returnTo
 $('farmHint').hidden=!talk.hidden||!farmReady()
 label('farmHint',s.returnTo?'시계를 눌러 오늘의 활동과 날씨를 보고 잠자리에 들 수 있어요.':'농장에서 자유롭게 놀다가 이 장면으로 돌아올 수 있어요.')
 bagPage()
 journal.showModal()
}
$('map').onclick=openMap
$('resume').onclick=()=>journal.close()
$('reset').onclick=()=>{
 $('restartAsk').hidden=false;$('reset').hidden=true
 $('neverMind').focus()
}
function hideRestart(){$('restartAsk').hidden=true;$('reset').hidden=false}
$('neverMind').onclick=hideRestart
journal.addEventListener('close',hideRestart)
$('startOver').onclick=()=>{
 if($('restartAsk').hidden||!journal.open)return
 hideRestart()
 recentLines.length=0;endCoastUI();vision=null;s={...fresh(),started23:true,music:s.music,large:s.large,effects:s.effects,guide:s.guide,readManually:s.readManually};preferences();filmControls();stop();resize();talk.hidden=true;done=null;dialogue=[];save();journal.close();update()
}
const bgm=$('bgm'),letters=$('letters');bgm.volume=letters.volume=0
function sound(){
 enableMix()
 $('music').classList.toggle('on',s.music);$('music').setAttribute('aria-pressed',s.music)
 for(const track of [bgm,letters]){
  if(s.music&&!document.hidden)track.play().catch(()=>{})
  else{track.pause();track.volume=0}
 }
}
$('music').onclick=()=>{s.music=!s.music;sound();save();$('music').blur()}
document.addEventListener('pointerdown',sound,{once:true})
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){stop();save()}sound()})
journal.onclose=()=>document.activeElement.blur()
let last=0,dtCamera=0
function loop(t){
 const real=last?cap((t-last)/1000,0,.5):0,dt=Math.min(real,.05);last=t;dtCamera=dt
 if(!$('logBook').open&&!$('play').open&&!$('offer').open&&!journal.open&&!dishes.open&&!memories.open){if(!talk.hidden&&fitWidth!==innerWidth)fitTalk(linesToFit)
 shoreBeat(dt)
 if(film){
  if(!film.paused&&$('filmTools').hidden)elapsed+=dt
  tickFilm(dt)
  prepareScene();if(film)filmDraw();else draw()
 }else{
  elapsed+=dt;if(talk.hidden){if(!s.quest&&farmReady()&&!document.hidden&&!film&&!turnPage())tickDay(real);if(talk.hidden&&!playBox.open)move(dt)}
  prepareScene();if(film)filmDraw();else{draw();imagination()}
 }}else if($('offer').open&&$('offer').classList.contains('onPath')&&!film){
  elapsed+=dt;prepareScene();draw()
 }
 if(!$('toast').hidden){
  const y=go.hidden?'':Math.ceil(innerHeight-go.getBoundingClientRect().top+9)+'px'
  if($('toast').style.bottom!==y)$('toast').style.bottom=y
 }
 score(dt);greetTick(dt);if(salute.hidden)museTick(dt);thoughtTick(dt)
 requestAnimationFrame(loop)
}
function beginJourney(){
 if([...document.images].some(img=>!img.naturalWidth))return
 
 filmControls()
 // Old saves could be standing inside the new table footprint.
 if(!s.quest&&s.room===1&&!roomsClear(s.x,s.y))s.y=s.y<166&&s.x>96?136:218
 if(s.returnTo){
  if(!clear(s.x,s.y)&&s.x>353&&s.x<424&&s.y<233)s.y=246
  if(!clear(s.x,s.y)&&grove.some(([x,y])=>dist(x,y,s.x,s.y)<11))s.y+=22
  resetResidents()
 }
 preferences()
 if([...document.querySelectorAll('.atlas')].every(img=>img.naturalWidth)){dressWorld();newbridge();costumes();softenAnne();lakeArt(land.getContext("2d"),1428,192,238,157)}
 if(inTown()){if(!townClear(s.x,s.y)){s.x=1740;s.y=489};walkVillage(0)}
 $('help').hidden=!!(s.stage||s.coast||opening())
 if(!preview){s.started23=true;save()}
 update();if(s.stationIntro)startStation()
 sound();requestAnimationFrame(loop)
 $('arrivalCover')?.remove()
}
if(document.readyState==='complete')beginJourney()
else window.addEventListener('load',beginJourney,{once:true})
