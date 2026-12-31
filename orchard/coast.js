'use strict'
const preview=location.hash==='#shore'||location.pathname.endsWith('Anne-05-Preview.html')
const departure=[1868,658,'마릴라와 마차에 오르기']
const memories=$('memories')
const chapters=[
 ['첫 들장미',[
 ['앤','전 이번 마차 여행을 즐기기로 마음먹었어요. 작정만 하면 웬만한 일은 즐길 수 있거든요.'],
 ['앤','저기 벌써 들장미가 한 송이 피었어요! 장미로 태어난 게 얼마나 기쁠까요?'],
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
 ['제5장 끝','마릴라는 아직 결심을 입 밖에 내지 않았어요. 다음 장은 스펜서 부인 댁에서 이어집니다. 지금은 마당으로 돌아가요.']]]
]
let rolling=false,coastLift=0
function leaveYard(){
 speak([['이야기','매슈는 두 사람이 탄 마차가 나가도록 마당 문을 열었습니다. 그러고는 혼잣말처럼 한마디 했어요.'],
 ['매슈','아침에 제리가 왔더구나. 올여름엔 그 애를 일꾼으로 쓰겠다고 했어.'],
 ['이야기','마릴라는 대답 대신 채찍을 휘둘렀어요. 깜짝 놀란 암말이 쏜살같이 달려 나갔습니다.']],()=>{
 s.coast={index:0,pos:0};rolling=false;save()
 })
}
function endCoastUI(){
 rolling=false;coastLift=0;document.body.classList.remove('coasting')
}
function coastUpdate(){
 const {index,pos}=s.coast
 document.body.classList.add('coasting')
 $('help').hidden=true
 label('place','제5장 · 앤의 이야기')
 label('goal',(index+1)+' / 5　'+chapters[index][0])
 go.hidden=!talk.hidden||memories.open
 label('go',pos>=index?'이야기 듣기　›':rolling?'잠깐 멈추기':'마차 몰기　›')
}
function coastAct(){
 const trip=s.coast
 if(trip.pos<trip.index){rolling=!rolling;return coastUpdate()}
 speak(chapters[trip.index][1],()=>{
  if(trip.index===2)return memoryGame()
  nextStop()
 })
}
function nextStop(){
 const trip=s.coast
 if(trip.index===4){
  delete s.coast;s.shoreDone=true;endCoastUI()
  enter(0,1918,639,0);toast('제5장 완료　·　지도에서 수첩을 펼쳐 보세요')
 }else{trip.index++;rolling=true;save();coastUpdate()}
}
function coastMove(dt){
 const trip=s.coast
 const drive=rolling||vx>.2||keys.has('ArrowRight')||keys.has('KeyD')
 const d=drive?Math.min(trip.index-trip.pos,dt*.28):0
 moving=d>0
 if(moving){
  phase+=d*32;trip.pos+=d
  if(trip.pos>=trip.index){trip.pos=trip.index;rolling=false;moving=false;save()}
 }
 coastUpdate()
}
function coastDraw(){
 c=view
 const trip=s.coast
 const h=Math.max(vh,vw*.46),w=h*3
 const progress=trip.pos/4
 const offset=Math.round((w-vw)*progress)
 const target=talk.hidden?0:Math.max(0,vh*.744-(vh-talk.offsetHeight/(innerHeight/vh)-vh*.056))
 coastLift+=(target-coastLift)*.16
 const y=Math.round(vh*.744-coastLift)
 const x=Math.round(vw*(.36+.12*progress))
 c.save()
 c.imageSmoothingEnabled=true
 c.drawImage($('shore'),-offset,Math.round(y-.744*h),w,h)
 const edge=Math.round(y+.256*h)
 if(edge<vh)c.drawImage($('shore'),0,715,2172,9,-offset,edge-1,w,vh-edge+1)
 c.imageSmoothingEnabled=false
 for(let i=0;i<85;i++){
  let u=.23+.42*((i*73)%101)/101,t=Math.sin(elapsed*2+i*7)
  if(t>.5)box(w*u-offset,y-h*(.36-(i*29%127)/1000),t*4,1,'#fffed5')
 }
 wrap(x,y,()=>{c.scale(1.15,1.15);carriage(0,0,1,moving?phase:0,true)})
 if(!talk.hidden){
  let speaker=$('who').textContent
  if(speaker.includes('앤')||speaker.includes('마릴라')){
   const a=x-(speaker.includes('앤')?48:13)
   oval(a,y-89,10,6,'#fff3ce')
   for(let j=-1;j<=1;j++)box(a+4*j-1,y-90,2,2,'#70482a')
  }
 }
 c.restore()
}
function memoryGame(){
 const names=['볼링브로크','토머스 가족','해먼드 가족','호프턴 고아원']
 const hints=['부모님과 살던 작은 노란 집이 있던 곳은?','여덟 살까지 아이 넷을 돌본 집은?','쌍둥이가 세 쌍이던 집은?','스펜서 부인을 만나기 전 넉 달을 보낸 곳은?']
 let picked=[]
 $('picked').textContent='먼저 살았던 곳부터 차례로 골라요.'
 label('clue',hints[0]);$('cards').replaceChildren()
 for(const n of [2,0,3,1]){
  const button=document.createElement('button');button.textContent=names[n]
  button.onclick=()=>{
   if(n!==picked.length){label('clue','조금 더 생각해 볼까요? '+hints[picked.length]);return}
   button.disabled=true;picked.push(names[n]);label('picked',picked.join(' → '))
   if(picked.length===4){memories.close();nextStop();return}
   label('clue',hints[picked.length])
  }
  $('cards').append(button)
 }
 go.hidden=true;memories.showModal()
}
$('listen').onclick=()=>{memories.close();speak([...chapters[1][1],...chapters[2][1]],memoryGame)}
$('chapterFive').onclick=()=>window.open(location.href.split('#')[0]+'#shore','_blank','noopener')

