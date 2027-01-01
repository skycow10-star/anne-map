'use strict'
const previewRequested=location.hash==='#shore'||location.pathname.endsWith('Anne-05-Preview.html')
const departure=[1868,658,'마릴라와 마차에 오르기']
const memories=$('memories')
const chapters=[
 ['첫 들장미',[
 ['앤','전 이번 마차 여행을 즐기기로 마음먹었어요. 작정만 하면 웬만한 일은 즐길 수 있거든요.'],
 ['앤','저기 벌써 들장미가 한 송이 피었어요! 장미로 태어난 게 얼마나 기쁠까요?'],
 ['앤','분홍색이 세상에서 제일 예쁜데 빨강 머리에는 안 어울린대요. 자라면서 머리 색이 바뀐 사람도 있을까요?'],
 ['앤','오늘도 반짝이는 호수를 지나가나요?'],
 ['마릴라','아니, 오늘은 해안길로 간다. 화이트샌즈까지 오 마일이야.'],
 ['마릴라','그렇게 이야기가 하고 싶거든 네 얘기를 해 보렴. 어디서 태어났니?']]],
 ['작은 노란 집',[
 ['앤','제가 상상한 제 이야기는 훨씬 재미있는데요.'],
 ['마릴라','이번엔 정말로 있었던 일을 듣고 싶구나. 처음부터 말해 보렴.'],
 ['앤','지난 삼월에 열한 살이 됐어요. 노바스코샤의 볼링브로크에서 태어났고요.'],
 ['앤','아버지는 월터 셜리, 어머니는 버사 셜리예요. 두 분 다 선생님이었어요. 작은 노란 집에 사셨대요.'],
 ['앤','전 눈만 커다란 아기였는데 어머니 눈에는 아주 예뻤대요. 어머니가 제일 잘 아셨을 거예요.'],
 ['앤','제가 석 달 됐을 때 어머니가 열병으로 돌아가셨어요. 나흘 뒤엔 아버지도요. 엄마라고 불러 본 기억이 있으면 참 좋을 텐데.']]],
 ['두 가족과 고아원',[
 ['앤','토머스 아주머니가 저를 거두셨어요. 메리즈빌에서 여덟 살까지 저보다 작은 아이 넷을 돌봤죠.'],
 ['앤','토머스 아저씨가 돌아가시고는 강 상류에 사는 해먼드 아주머니 댁으로 갔어요. 거긴 아이가 여덟이었어요.'],
 ['앤','쌍둥이만 세 쌍이었어요! 아기들을 안고 다니느라 팔이 얼마나 아팠는지 몰라요.'],
 ['앤','이 년 넘게 살다가 해먼드 아저씨도 돌아가셨어요. 아주머니는 아이들을 친척들에게 나눠 맡기고 미국으로 가셨고요.'],
 ['앤','전 호프턴 고아원에서 넉 달을 지냈어요. 스펜서 부인이 오실 때까지요.']]],
 ['마릴라의 질문',[
 ['마릴라','학교에는 다녔니?'],
 ['앤','조금요. 강 상류에 살 때는 학교가 너무 멀어서 겨울엔 갈 수 없었어요. 그래도 언니들이 빌려 준 책에 나온 시는 줄줄 외워요.'],
 ['마릴라','토머스 부인과 해먼드 부인은…… 네게 잘해 주셨니?'],
 ['이야기','앤은 얼굴이 빨개졌습니다. 대답이 바로 나오지 않았어요.'],
 ['앤','그, 그러려고 하셨어요. 분명히요. 쌍둥이가 세 쌍이면 누구라도 힘들잖아요.'],
 ['이야기','마릴라는 더 묻지 않았습니다. 고삐를 쥔 채로, 처음으로 그 아이가 살아온 날들을 헤아려 보았어요.'],
 ['마릴라의 마음','오라버니 말대로 이 아이를 우리 집에 두면 어떨까……?']]],
 ['화이트샌즈 호텔',[
 ['앤','저 갈매기들 좀 보세요! 해가 뜨면 바다 위를 온종일 날다가 밤에는 자기 둥지로 돌아가는 거예요.'],
 ['앤','그런데 저기 저 커다란 집은 어디예요?'],
 ['마릴라','커크 씨가 운영하는 화이트샌즈 호텔이란다. 아직 철이 일러서 손님이 없지.'],
 ['앤','스펜서 부인 댁일까 봐 걱정했어요. 도착하고 싶지 않아요. 거기 가면 모든 게 끝날 것만 같아요.'],
 ['이야기','마차는 호텔을 지나 화이트샌즈 만으로 내려갔습니다. 저만치 커다란 노란 집이 보였어요.']]],
 ['노란 집 앞에서',[
 ['스펜서 부인','어머나, 이게 누구예요! 어서 들어와요. 앤, 잘 지냈니?'],
 ['앤','그럭저럭 지냈어요. 고맙습니다.'],
 ['마릴라','어디서 말이 엇갈렸나 봐요. 저희는 농사일을 거들 남자아이를 부탁했거든요.'],
 ['스펜서 부인','세상에! 로버트가 딸 낸시를 시켜 전한 말은 여자아이였어요. 그렇지, 플로라 제인?'],
 ['플로라 제인','네, 저도 분명히 그렇게 들었어요.'],
 ['마릴라','중요한 부탁을 직접 와서 했어야 했는데요. 앤을 고아원으로 돌려보낼 수 있을까요?'],
 ['스펜서 부인','그럴 필요까지야! 블루잇 부인이 아이들을 돌봐 줄 여자아이를 찾고 있거든요. 마침 저기 오네요.']]],
 ['응접실의 낯선 손님',[
 ['이야기','짙은 초록색 블라인드를 걷어 올려도 응접실은 서늘했어요. 앤은 작은 의자에 앉아 두 손을 꼭 모았습니다.'],
 ['블루잇 부인','이름이 뭐냐? 나이는?'],
 ['앤','앤 셜리예요. 열한 살이에요.'],
 ['이야기','이번에는 이름 끝에 꼭 e를 붙여 달라는 말도 나오지 않았어요.'],
 ['블루잇 부인','말랐어도 야무져 보이는구나. 우리 집에 오면 부지런히 일해서 네 밥값은 해야 한다. 오늘 데려가도 되겠죠?'],
 ['이야기','마릴라는 앤의 얼굴을 보았습니다. 또다시 누군가에게 맡겨지기만 기다리는 창백한 얼굴을요.'],
 ['마릴라','잠깐만요. 우리가 이 아이를 키우지 않겠다고 결정한 건 아니에요. 오라버니는 오히려 앤이 남기를 바라세요.'],
 ['마릴라','오늘은 앤을 데리고 돌아가서 의논하겠어요. 내일까지 연락이 없으면 저희와 지내는 줄 아세요.']]],
 ['앤의 작은 목소리',[
 ['앤','아주머니, 제가 초록지붕집에 살 수도 있다고 하셨어요? 정말 그렇게 말씀하셨어요? 제가 상상한 건가요?'],
 ['마릴라','네가 들은 대로다. 하지만 아직 결정된 건 아니야.'],
 ['앤','저분과 살 바엔 차라리 고아원으로 돌아가겠어요. 꼭…… 송곳 같잖아요!'],
 ['이야기','마릴라는 웃음이 새어 나오려는 걸 겨우 참았어요.'],
 ['마릴라','처음 뵙는 어른을 두고 그렇게 말하면 못쓴다.'],
 ['앤','절 데리고 있어 주신다면 뭐든지 아주머니가 바라시는 대로 해 볼게요.']]],
 ['저녁 무렵의 마중',[
 ['이야기','저녁이 되어 두 사람이 돌아오자 길목을 서성이던 매슈의 얼굴이 환해졌어요. 마릴라가 그날 일을 들려주었습니다.'],
 ['매슈','내가 아끼는 개라도 그 블루잇 부인한테는 안 맡기겠어.'],
 ['마릴라','저도 그분은 내키지 않아요. 그렇다면 우리가 앤을 데리고 살아야겠죠. 다만 아이를 가르치는 일은 제게 맡겨 주세요.'],
 ['매슈','물론이지. 그저 그 애한테 다정하게 대해 줘. 마음을 주면 뭐든 해낼 아이 같거든.'],
 ['마릴라의 마음','오늘 밤은 비밀로 해 두자. 지금 알려 주면 저 아이는 좋아서 한숨도 못 잘 테니.'],
 ['제6장 끝','앤은 아직 모르지만, 이제 초록지붕집이 앤의 집입니다.']]]
]
let rolling=true
function leaveYard(){
 speak([['이야기','매슈는 두 사람이 탄 마차가 나가도록 마당 문을 열었습니다. 그러고는 혼잣말처럼 한마디 했어요.'],
 ['매슈','아침에 제리가 왔더구나. 올여름엔 그 애를 일꾼으로 쓰겠다고 했어.'],
 ['이야기','마릴라는 대답 대신 채찍을 휘둘렀어요. 깜짝 놀란 암말이 쏜살같이 달려 나갔습니다.']],()=>{
 s.coast={index:0,pos:0};rolling=true;shoreWait=3;save();toast('빛나는 풍경을 눌러 보세요')
 })
}
function endCoastUI(){
 rolling=false;document.body.classList.remove('coasting')
}
function coastUpdate(){
 const {index,pos}=s.coast
 document.body.classList.add('coasting')
 $('help').hidden=true
 label('place',index<5?'제5장 · 앤의 이야기':s.coast.returning?'제6장 · 초록지붕집':'제6장 · 스펜서 부인 댁')
 label('goal',(index<5?(index+1)+' / 5　':'')+chapters[index][0])
 go.hidden=!talk.hidden||memories.open
 label('go',index>=5?['스펜서 부인에게 인사하기','블루잇 부인의 말 듣기','마릴라에게 속삭이기',s.coast.returning?'매슈에게 다가가기':'초록지붕집으로 돌아가기'][index-5]+'　›':pos>=index?'이야기 듣기　›':rolling?'잠깐 멈추기':'계속 가기　›')
}
function coastAct(){
 const trip=s.coast
 if(trip.pos<trip.index){rolling=!rolling;return coastUpdate()}
 if(trip.index===8&&trip.returning!==true){
  trip.returning=true
  enter(0,1987,621,3)
  coastUpdate()
 }
 shoreLines=trip.index<4?chapters[trip.index][1]:null
 speak(chapters[trip.index][1],()=>{
  shoreLines=null;shoreWait=.75
  nextStop()
 })
}
function nextStop(){
 const trip=s.coast
 if(trip.index===8){
  delete s.coast;s.visitDone=true;endCoastUI()
  beginHome();enter(2,110,202);toast('제7장　앤의 기도')
 }else if(trip.index>=4){
  s.shoreDone=true;trip.index++;trip.pos=trip.index;rolling=false
  moving=false;coastUpdate()
 }else{trip.index++;rolling=true;save();coastUpdate()}
}
function coastMove(dt){
 const trip=s.coast
 if(trip.index<5&&trip.pos>=trip.index){
  shoreWait-=dt
  if(!s.readManually&&!document.hidden&&shoreWait<=0)return coastAct()
  return coastUpdate()
 }
 const drive=rolling||vx>.2||keys.has('ArrowRight')||keys.has('KeyD')
 const d=drive?Math.min(trip.index-trip.pos,dt*(trip.index===2||trip.index===3?.155:.19)):0
 moving=d>0
 if(moving){
  phase+=d*32;trip.pos+=d
  if(trip.pos>=trip.index){trip.pos=trip.index;rolling=false;moving=false;shoreWait=1.6;save()}
 }
 coastUpdate()
}
let guests
function visitDraw(index){
 if(!guests)guests=[294,780,1274,270,744,1255].map((x,i)=>{
  const h=[68,68,63,59,47,47][i]
  return cutArt('guests',[x-205,i<3?0:512,410,512],Math.round(h*1.6),h*2,i===3)
 })
 const yard=index===5,who=talk.hidden?'':$('who').textContent
 const area=vh*(vh>vw?.82:.64)
 const tall=vh>vw*1.12
 const scale=Math.min(vw/243,Math.max(1,area/192),vw/355+.36)
 const width=Math.max(vw,scale*490),height=width/2
 const base=tall?vh*.49+height*.3:Math.min(vh*.79,area-4)
 const left=cap(vw*.5-width*(yard?.575:.5),vw-width,0)
 const top=base-height*.80
 box(0,0,vw,vh,yard?'#285746':'#382634')
 c.save()
 if(tall&&top>88){
  c.fillStyle='#ffe6b4';c.font='14px Book';c.textAlign='center'
  c.fillText(yard?'화이트샌즈 만':'스펜서 부인의 응접실',vw/2,top-29)
  box(vw/2-35,top-16,70,1,'#d59863')
  if(top+height+34<area){
   c.font='11px Book';c.fillText('❀　마릴라의 결심　❀',vw/2,top+height+29)
  }
 }
 c.imageSmoothingEnabled=true
 c.drawImage($('cove'),0,yard?0:629,1254,624,left,top,width,height)
 c.imageSmoothingEnabled=false
 c.translate(vw/2,base);c.scale(scale,scale)
 function show(sprite,x,y,name,mirror=false){
  const h=sprite.height/2,w=sprite.width/2
  oval(x,y,13,3,shadow)
  wrap(x,y,()=>{
   if(mirror)c.scale(-1,1)
   pose(sprite,name,0,0,w,h)
  })
  if(who.endsWith(name)){
   bubble(x,y-h-10)
  }
 }
 if(yard){
  show(guests[3],89,-17,'플로라 제인')
  show(guests[!talk.hidden&&dialogue.length<=3?1:0],39,-9,'스펜서 부인')
  show(bonnets[0],-83,-9,'마릴라')
  show(cast[13],-32,0,'앤')
 }else{
  const hope=index>6||!talk.hidden&&dialogue.length<=1
  if(index===6){
   show(guests[1],94,-11,'스펜서 부인')
   show(guests[2],45,-1,'블루잇 부인')
  }
  show(guests[hope?5:4],-56,0,'앤')
  show(bonnets[hope?2:0],index===6?-6:15,-5,'마릴라',true)
 }
 c.restore()
}
function coastDraw(){
 c=view
 const trip=s.coast
 if(trip.index>=5)return visitDraw(trip.index)
 const h=Math.max(vh,vw*.46),w=h*3
 const u=trip.pos%1,progress=(Math.floor(trip.pos)+u*.65+easeShot(u)*.35)/4
 const offset=Math.round((w-vw)*progress)
 const y=Math.round(vh*(vh>vw?.70:.60))
 const x=Math.round(vw*(.36+.12*progress))
 c.save()
 c.imageSmoothingEnabled=true
 const coastPic=$('shore'),cut=Math.floor(coastPic.height*.77),join=Math.round(y+.026*h)
 const top=Math.round(y-.744*h)
 c.drawImage(coastPic,0,0,coastPic.width,cut,-offset,top,w,join-top)
 c.drawImage(coastPic,0,cut,coastPic.width,coastPic.height-cut,-offset,join,w,Math.max(h*.23,vh-join+1))
 c.imageSmoothingEnabled=false
 for(let i=0;i<85;i++){
  let u=.23+.42*((i*73)%101)/101,t=Math.sin(elapsed*2+i*7)
  if(t>.5)box(w*u-offset,y-h*(.36-(i*29%127)/1000),t*4,1,'#fffed5')
 }
 wrap(x,y,()=>{c.scale(1.15,1.15);carriage(0,0,1,moving?phase:0,true)})
 scenicMark();memoriesDraw()
 if(!talk.hidden){
  let speaker=$('who').textContent
  if(speaker.includes('앤')||speaker.includes('마릴라')){
   const a=x-(speaker.includes('앤')?48:13)
   bubble(a,y-89)
  }
 }
 c.restore()
}
function memoryGame(replay=false){
 const places=['볼링브로크','토머스 가족','해먼드 가족','호프턴 고아원']
 const tokens=['노란 집','아이 넷','쌍둥이 세 쌍','넉 달']
 const voices=['아버지와 어머니가 살던 작은 집은 노란색이었대요.','여덟 살까지 아이 넷을 돌봤어요.','쌍둥이가 세 쌍이나 있었어요. 정말 바빴지요.','스펜서 부인을 만나기 전, 여기서 넉 달을 보냈어요.']
 let picked=[],active=0
 const order=[0,1,2,3]
 for(let j=3;j>0;j--){const i=Math.floor(Math.random()*(j+1));[order[i],order[j]]=[order[j],order[i]]}
 if(order.every((n,i)=>n===i))order.reverse()
 function show(){
  const done=picked.length===4
  $('cards').replaceChildren()
  label('clue',done?'앤이 들려준 이야기가 한 줄로 이어졌어요.':voices[active])
  label('picked',done?places.join(' → '):'기억을 골라 어울리는 장소를 찾아요　'+picked.length+' / 4')
  $('listen').hidden=done;$('bindStory').hidden=!done
  $('bindStory').textContent=replay?'수첩으로':'마릴라와 길 떠나기'
  $('souvenirs').replaceChildren()
  if(done)return
  for(const n of [0,1,2,3]){
   const b=document.createElement('button')
   b.textContent=tokens[n];b.disabled=picked.includes(n);b.setAttribute('aria-pressed',n===active)
   b.onclick=()=>{active=n;show()}
   $('souvenirs').append(b)
  }
  for(const n of order){
   const b=document.createElement('button')
   b.textContent=places[n];b.disabled=picked.includes(n)
   b.onclick=()=>{
    if(n!==active){label('picked',places[n]+'의 단서는 ‘'+tokens[n]+'’예요. 다시 짝지어 봐요.');return}
    picked.push(n);active=order.find(i=>!picked.includes(i))
    if(s.effects)chime()
    show()
   }
   $('cards').append(b)
  }
 }
 $('bindStory').onclick=()=>{
  if(picked.length!==4)return
  memories.close()
  if(replay){openMap();switchPage('entries')}
  else nextStop()
 }
 $('listen').onclick=()=>{
  memories.close()
  speak([...chapters[1][1],...chapters[2][1]],()=>{show();memories.showModal()})
 }
 memories.oncancel=e=>{e.preventDefault();memories.close();if(replay){openMap();switchPage('entries')}else coastUpdate()}
 if(!replay)go.hidden=true
 show();memories.showModal()
}
$('chapterFive').onclick=()=>window.open(location.href.split('#')[0]+'#shore','_blank','noopener')

