'use strict'
// The opening is separate from the station save coordinates.
const opening=()=>Number.isInteger(s.intro)&&s.intro>=0
const titles=['린드 부인의 놀라움','매슈의 마차','마릴라의 놀라움','초록지붕집의 아침','앤의 이야기','마릴라의 결심','앤의 기도','앤의 교육이 시작되다','린드 부인이 기겁하다','앤의 사과']
function chapter(){
 const context=s.returnTo||s
 return context.intro>=0?1:context.coast?context.coast.index<5?5:6:s.visitDone?(s.newHome<3?7:s.settled?laneChapter():8):s.home>=5?4:s.home?3:2
}
const prelude=[
 [['이야기','6월의 어느 오후, 린드 부인은 창가에서 뜨개질을 하다가 바늘을 멈췄어요.'],
 ['린드 부인','저건 매슈잖아? 오늘은 순무를 심는다고 했는데. 흰 깃에 외출복까지 차려입고 밤색 암말을 몰다니!'],
 ['린드 부인','마릴라가 아파서 의사를 부르러 가는 걸까? 저녁을 먹고 초록지붕집에 들러 봐야겠어.']],
 [['마릴라','어서 와요, 레이철. 앉으시겠어요?'],
 ['린드 부인의 마음','멀쩡하잖아! 그런데 저 식탁 좀 봐. 매슈와 마릴라, 둘이 사는 집에……']],
 [['린드 부인의 마음','접시가 셋이야! 평소 쓰는 접시에 꽃사과 조림과 케이크 한 가지라니, 귀한 손님은 아닌 모양인데.'],
 ['린드 부인','매슈가 나가는 걸 보고 혹시 어디 아픈가 했지요.'],
 ['마릴라','브라이트 리버 역에 갔어요. 오늘 다섯 시 반 기차로 고아원에서 남자아이가 오거든요.'],
 ['이야기','린드 부인은 꼬박 다섯 초 동안 한마디도 못 했어요.'],
 ['린드 부인','두 사람이 아이를 키우겠다고요?'],
 ['마릴라','겨우내 의논했어요. 오라버니도 예순이고 심장이 안 좋으니 일손이 필요해요. 집을 마련해 주고 학교에도 보낼 거예요.'],
 ['마릴라','스펜서 부인에게 열 살이나 열한 살쯤 된 아이를 부탁했어요. 오늘 전보가 왔지요.'],
 ['린드 부인','어떤 아인지도 모르는데 걱정이네요. 마릴라, 나중에 후회하지 않아야 할 텐데요.'],
 ['린드 부인의 마음','그나저나 이런 외딴집에 오게 될 그 아이도 딱하구나.']],
 [['이야기','그 무렵, 기차가 이미 떠난 브라이트 리버 역. 매슈는 승강장 끝에 놓인 지붕널 더미를 흘끗 보았어요.'],
 ['매슈','저…… 혹시 남자아이 하나가 내리지 않았나요?'],
 ['역장','여자아이 하나가 커스버트 씨를 기다리고 있어요. 대합실보다 바깥에 상상할 게 더 많다더군요.'],
 ['매슈의 마음','여자아이라니. 저 아이한테 어떻게 말해야 좋담……']]
]
function introUI(){
 label('place',s.intro?'초록지붕집 부엌':'린드 부인의 창가')
 label('goal','제1장 · '+titles[0])
 label('go',['지나가는 마차 살피기','마릴라에게 인사하기',s.guide?'식탁 살펴보기':'조금 더 살펴보기'][s.intro]+'　›')
 go.hidden=!talk.hidden;$('help').hidden=true;focus=null
}
function introAct(){
 speak(prelude[s.intro],()=>{
  s.intro++
  if(s.intro===3){
   s.observed=true;s.intro=-1;followX=followY=null;s.stationIntro=true
   startStation()
  }
 })
}
function introDraw(windowShot=false){
 c=view;c.save()
 const area=vh*(vh>vw?.84:.73)
 const cy=vh*(vh>vw?.48:.43)
 if(windowShot||!s.intro){
  const travel=windowShot&&film?.replay?film.time:elapsed
  const x=Math.round(vw*.31+Math.sin(Math.min(travel*.5,1.57))*vw*.19)
  const top=Math.round(658-cy-27),left=Math.round(455-vw/2)
  c.translate(-left,-top);stamp(land,0,0)
  for(const o of props)if(o.y<650&&(o.kind!=null||o.img.height===29||o.img.height===30))stamp(o.img,o.x-o.ax,o.y-o.ay)
  const grove=props.filter(o=>o.kind!=null)
  for(let i=0;i<6;i++){const o=grove[i+6];stamp(o.img,151+i*57,594-o.ay-i%2*18)}
  const fencePic=props.find(o=>o.img.height===29&&o.img.width>150)
  if(fencePic)for(let i=0;i<4;i++)stamp(fencePic.img,i*(fencePic.img.width-8),578)
  carriage(left+x,655,1,travel<3.14?travel*5:0,'alone')
  for(const o of props)if(o.y>=730&&o.kind!=null)stamp(o.img,o.x-o.ax,o.y-o.ay)
  c.translate(left,top)
  for(const a of [0,vw-13])panel(a,-4,13,vh+8,oak)
  panel(0,vh-23,vw,24,oak);panel(0,vh-25,vw,6,'#d09558')
  for(let i=0;i<9;i++)oval(14+i*4,vh-22-i*4,6,4,i%2?pine:'#789342')
  pottery(26,vh-25,'#c27248')
 }else{
  box(0,0,vw,vh,'#243d36')
  const scale=Math.min(vw/243,Math.max(1,area/150),2.1)
  c.translate(vw/2,cy);c.scale(scale,scale);c.translate(-204,-128)
  stamp(roomPics[2],0,0)
  if(vh>420){
   c.save();c.textAlign='center';c.fillStyle='#ffe7a5';c.font='12px Book'
   c.fillText('제1장　린드 부인의 놀라움',204,-27)
   box(163,-16,82,1,'#ddba78')
   c.restore()
  }
  wrap(130,157,()=>marilla(false))
  for(const px of [218,234,250]){
   oval(px,151,7,2.6,'#885840');oval(px,150,7,2.6,'#fff8de')
   oval(px,150,6,2,'#92abac');oval(px,150,5,1.6,'#fff5da')
  }
  if(s.guide&&s.intro===2&&talk.hidden)marker(232,131,true)
  if(!talk.hidden&&$('who').textContent.endsWith('마릴라'))bubble(130,76)
 }
 c.restore()
}
const thoughts={
 prayer:{title:'눈을 감으면 무엇이 먼저 떠오르나요?',options:[
 ['꽃이 터널을 이루던 길','하얀 꽃가지들이 머리 위로 맞닿던 길이요. 그 아래선 저절로 조용해졌어요.'],
 ['저녁 햇살이 흩어지던 호수','호수에 반짝이던 빛이요. 그걸 처음 봤을 땐 가슴이 벅차서 숨도 못 쉬겠더라고요.']]},
 flowers:{title:'꽃길에서 무엇이 먼저 눈에 들어왔나요?',options:[
 ['맞닿은 꽃가지','두 줄로 선 사과나무들이 꼭 손을 잡은 것 같아요. 그 아래를 마차로 지나고 있다니!'],
 ['내리는 꽃잎','아저씨, 어깨 위에 꽃잎이 내려앉았어요. 눈이 온 것 같은데 하나도 춥지 않아요!']]},
 lake:{title:'앤의 눈으로 물가를 바라보세요',options:[
 ['물 위의 빛','햇빛이 물 위에서 잘게 부서져요. 보석을 한 움큼 뿌려 놓은 것 같아요.'],
 ['건너편의 집','저 창문에서도 이 물결이 보이겠죠? 다이애나도 지금 여길 보고 있을까요?']]},
 name:{title:'앤은 왜 이름을 바꾸고 싶을까요?',options:[
 ['다른 사람을 상상하고 싶어서','코딜리아라면 이런 때도 우아하게 고개를 들 수 있을 것 같아요.'],
 ['내 이름이 조금 더 특별했으면 해서','앤은 너무 짧고 평범하잖아요. 저한테도 근사한 이름이 하나쯤 있으면 좋겠어요.']]}
}
function chooseThought(id){
 const item=thoughts[id],modal=$('thought')
 label('prompt',item.title);$('options').replaceChildren()
 item.options.forEach(([title,line],i)=>{
  const button=document.createElement('button')
  button.textContent=title
  button.onclick=()=>{
   s.thoughts[id]=i;modal.close()
   if(id==='name'&&dialogue[0]?.[0]==='마릴라'){
    dialogue[0]=['마릴라',i?'짧다고 평범한 건 아니란다. 앤은 참 좋은 이름이야.':'고개를 좀 들어 보렴. 앤이라는 이름도 고개를 들고 말할 만큼 좋은 이름이다.']
    fitTalk([['앤',line],...dialogue])
   }
   dialogue.unshift(['앤',line]);more()
  }
  $('options').append(button)
 })
 modal.showModal()
 $('prompt').focus({preventScroll:true})
}
$('thought').oncancel=()=>more()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let lineStart=0,vision=null
function showLine(a,b){
 lineStart=elapsed
 label('who',a);label('words',b)
 talk.dataset.voice=a.includes('마릴라')?'green':a.includes('매슈')?'blue':a.includes('앤')?'red':'brown'
 talk.classList.toggle('inner',a.includes('마음')||a==='이야기'||a.includes('상상'))
 noteLine(a,b)
 if(!film&&!s.returnTo&&!opening()&&!s.coast&&!s.room&&!riding()&&a==='매슈')s.face=s.x<(s.stage===1?companion.x:s.stage?1940:399)?1:3
 if(b.includes('‘기쁨의 하얀 길’')||b.includes('‘반짝이는 호수’')||b.includes('눈의 여왕이에요')){
  vision={start:elapsed,water:b.includes('호수')}
 }
}
function imagination(){
 if(!vision||reduced.matches)return
 const t=elapsed-vision.start
 if(t>4){vision=null;return}
 const ctx=view
 ctx.save();ctx.globalAlpha=Math.min(1,t*3,(4-t)*.65)
 const g=ctx.createLinearGradient(0,0,0,vh)
 g.addColorStop(0,vision.water?'#bffbff77':'#fff6b688');g.addColorStop(1,'#ffcb7900')
 ctx.fillStyle=g;ctx.fillRect(0,0,vw,vh)
 for(let i=0;i<65;i++){
  const x=(i*97+18*Math.sin(t+i))%vw,y=(i*43+(vision.water?-12:45)*t+vh)%vh
  ctx.fillStyle=i%3||vision.water?'#fffbd9':'#ffa5a0'
  const d=2+Math.sin(t*4+i)*1.7
  ctx.fillRect(x-d,y,2*d,1.5);ctx.fillRect(x,y-d,1.5,2*d)
 }
 ctx.restore()
}
function reaction(){
 if(talk.hidden||reduced.matches)return 0
 const t=elapsed-lineStart
 if(t>=.42)return 0
 const line=$('words').textContent
 const lift=/기뻐요|아름다울|정말 그렇게|어머나/.test(line)?3:/원하지|절망|가장 나쁜/.test(line)?-2:0
 return Math.sin(t*Math.PI/.42)*lift
}
function bubble(x,y){
 const age=elapsed-lineStart
 const b=$('words').textContent
 const mark=/[!?]/.exec(b)?.[0]
 y-=reduced.matches?0:Math.sin(Math.min(age*8,Math.PI))*3
 oval(x,y,10,6,dark);oval(x,y,9,5,milk)
 if(mark&&age<1.4){
  c.save();c.fillStyle=mahogany;c.textAlign='center';c.font='bold 11px serif';c.fillText(mark,x,y+4);c.restore()
 }else for(let j=-1;j<=1;j++)box(x+j*4-1,y-1+(!reduced.matches&&Math.round(age*5)%3===j+1?-1:0),2,2,oak)
}

function switchPage(id){
 for(const b of journal.querySelectorAll('[data-page]')){
  const active=b.dataset.page===id
  $(b.dataset.page).hidden=!active
  b.setAttribute('aria-pressed',active)
 }
}
for(const b of journal.querySelectorAll('[data-page]'))b.onclick=()=>switchPage(b.dataset.page)
function preferences(){
 document.body.classList.toggle('large',!!s.large)
 fitWidth=0
 for(const [id,name,active] of [['thoughtSwitch','앤의 혼잣말',!s.wishes?.quiet],['guide','길 안내',s.guide],['size','큰 글씨',s.large],['effects','효과음',s.effects]]){
  label(id,name)
  $(id).setAttribute('aria-pressed',String(!!active))
  $(id).dataset.state=active?'켜짐':'꺼짐'
 }
}
let audioContext
function chime(hz=680){
 if(!s.effects||!window.AudioContext)return
 try{
  audioContext??=new AudioContext()
  const a=audioContext,t=a.currentTime,o=a.createOscillator(),g=a.createGain()
  o.frequency.value=hz;g.gain.setValueAtTime(.045,t)
  g.gain.exponentialRampToValueAtTime(.0001,t+.24)
  o.connect(g).connect(a.destination);o.start(t);o.stop(t+.25)
 }catch{}
}
$('size').onclick=()=>{s.large=!s.large;preferences();save()}
$('effects').onclick=()=>{s.effects=!s.effects;preferences();chime();save()}

function startStation(){
 speak(prelude[3],()=>{delete s.stationIntro;toast('제2장　·　매슈의 마차')})
}

// Keep only lines already displayed in this session. Nothing from future scenes.
const recentLines=[]
function noteLine(name,text){
 recentLines.push([name,text])
 if(recentLines.length>80)recentLines.shift()
}
$('logBtn').onclick=()=>{
 const list=$('logRows');list.replaceChildren()
 for(const [name,text] of recentLines){
  const p=document.createElement('p'),b=document.createElement('b')
  b.textContent=name;p.append(b,text);list.append(p)
 }
 $('logBook').showModal()
 list.scrollTop=list.scrollHeight
}
$('logClose').onclick=()=>$('logBook').close()
$('logBook').onclose=()=>{last=0;document.activeElement.blur()}
