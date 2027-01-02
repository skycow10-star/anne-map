'use strict'
function beginHome(){
 Object.assign(s,{stage:6,home:11,room:2,newHome:1,shoreDone:true,intro:-1,x:110,y:202,face:2,parked:null,coast:null})
}
const hearth=[null,
 [227,174,'촛불 곁의 마릴라에게',[
 ['마릴라','앤, 기도도 안 하고 침대에 뛰어들 셈이니?'],
 ['앤','전 한 번도 기도를 해 본 적이 없는데요.'],
 ['마릴라','세상에. 하느님이 누군지는 아니?'],
 ['앤','“하느님은 영이시며, 무한하시고 영원하시며……” 고아원 주일학교에서 배웠어요. 퍽 근사한 말이죠?'],
 ['앤','그런데 토머스 아주머니가 하느님이 일부러 제 머리를 빨갛게 만드셨대요. 그때부터 좀 서운했어요.'],
 ['앤','밤이면 쌍둥이를 돌보느라 곯아떨어졌고요. 기도를 한다면 넓은 들판 한가운데 서고 싶어요.'],
 ['?','prayer'],
 ['앤','하늘을 올려다보고 두 팔을 쭉 뻗으면, 말을 안 해도 기도하는 기분이 들 거예요.'],
 ['마릴라','그래도 오늘은 침대 곁에 무릎을 꿇으렴. 감사한 일을 먼저 말씀드리고, 바라는 걸 여쭙는 거야.']]],
 [310,174,'침대 곁에서 기도하기',[
 ['앤','제가 지어내도 돼요? 아, 그거라면 할 수 있어요!'],
 ['앤','하늘에 계신 은혜로우신 아버지, 기쁨의 하얀 길과 반짝이는 호수와 보니와 눈의 여왕을 주셔서 감사해요.'],
 ['앤','원하는 건 무척 많지만 다 말씀드리자면 밤을 새워야 하니까 딱 두 가지만 말씀드릴게요.'],
 ['앤','제가 초록지붕집에서 살게 해 주세요. 그리고 커서는 예뻐지게 해 주세요.'],
 ['앤','이만 줄이겠습니다. 앤 셜리 올림.'],
 ['이야기','마릴라는 입술을 꾹 다문 채 촛불을 들고 돌아섰습니다.'],
 ['앤','아차, 올림 대신 아멘이라고 해야 했죠? 그것 때문에 달라지는 게 있을까요?'],
 ['마릴라','그, 그렇진 않을 게다. 이제 잘 자렴.'],
 ['앤','오늘 밤은 저도 마음 놓고 안녕히 주무시라고 할 수 있어요.'],
 ['아래층에서 · 마릴라','오라버니, 저 아이를 맡아서 가르칠 사람이 꼭 필요해요. 어서 옷을 지어 주일학교에 보내야겠어요.']]],
 [108,219,'아침 일을 하러 내려가기',[
 ['앤','눈의 여왕님, 아직 아무 말씀도 없으셨어요. 오늘은 무슨 일이든 아주 야무지게 해낼 거예요.']]],
 [146,138,'점심 설거지 마무리하기',[
 ['이야기','마릴라가 보기에도 앤은 눈치가 빠르고 일도 곧잘 배웠어요. 다만 가끔씩……'],
 ['마릴라','앤! 그 접시를 닳도록 닦을 셈이냐?'],
 ['앤','비눗물 위로 조그만 무지개가 떠서요. 그 밑으로 배가 한 척 지나간다고 상상하다가 그만……'],
 ['이야기','마지막 접시를 내려놓자 앤의 손끝이 떨렸습니다. 이제는 물어봐야 했어요.']]],
 [341,177,'마릴라에게 대답을 듣기',[
 ['앤','저를 어떻게 하실 건지 제발 말씀해 주세요. 모르는 채로는 더 못 견디겠어요.'],
 ['마릴라','매슈 오라버니와 의논했다. 널 여기 두기로 했어. 착한 아이가 되려고 애써야 한다.'],
 ['앤','……여기요? 초록지붕집에요? 정말로 제가 여기 있어도 된다고요?'],
 ['마릴라','그런데 이번엔 또 왜 우니? 여기 있는 게 싫은 게냐?'],
 ['앤','아뇨! 기뻐서 그래요. 행복해도 슬플 때만큼 눈물이 난다는 걸 여태 몰랐어요.'],
 ['앤','그럼 뭐라고 불러야 해요? 마릴라 이모라고 부르면 안 될까요? 전 이모가 한 번도 없었거든요.'],
 ['마릴라','그냥 마릴라라고 부르렴. 난 네 이모가 아니잖니.'],
 ['앤','이모라고 상상하면 되잖아요.'],
 ['마릴라','없는 일을 있는 셈 치는 건 내 방식이 아니다. 자, 어젯밤 기도 얘기부터 해 보자꾸나.']]],
 [245,137,'사과꽃 곁에서 기도 배우기',[
 ['마릴라','이 카드에 적힌 주기도문을 외워 보렴. 응접실에 가서 가져오너라.'],
 ['이야기','한참 뒤에야 돌아온 앤은 사과꽃을 꽂은 물주전자에 카드를 기대어 놓았어요.'],
 ['앤','거울 속 아이에게 말을 걸었어요. 토머스네 책장 유리에 살던 케이티 모리스가 생각나서요.'],
 ['앤','해먼드네에선 골짜기 건너 비올레타가 대답해 줬어요. 메아리라고들 했지만 제 얘길 꼭 들어 줬어요.'],
 ['앤','마릴라, 여기선 진짜 단짝이 생길까요? 제 속마음을 다 털어놓을 수 있는 친구요.'],
 ['마릴라','과수원 비탈집에 다이애나 배리라는 아이가 산다. 카모디에서 돌아오면 만나 보렴.'],
 ['앤','다이애나! 이름도 얼마나 예쁜지. 그 애 머리도 빨갛진 않겠죠?'],
 ['마릴라','눈도 머리도 까맣다. 자, 그 기도문은 위층에 올라가서 마저 외워라.']]],
 [336,128,'카드를 들고 동쪽 방으로',[
 ['앤','마지막 구절은 계단을 올라가는 동안 다 외울 수 있을 것 같아!']]],
 [181,121,'눈의 여왕에게 소식 전하기',[
 ['앤','안녕, 눈의 여왕님! 골짜기 자작나무들도, 언덕 위 회색 집도 안녕!'],
 ['앤','다이애나가 내 단짝이 되면 얼마나 좋을까. 그래도 케이티와 비올레타를 잊으면 안 돼.'],
 ['앤','날마다 둘에게 입맞춤을 하나씩 보내야지. 이건 케이티에게, 이건 비올레타에게!'],
 ['이야기','벚꽃 사이로 입맞춤 두 개가 날아갔어요. 이제 앤에게는 내일도, 그다음 날도 돌아올 방이 있었습니다.']]]
]
function hearthAction(){
 const n=s.newHome
 if(n===8)blossom=elapsed+12
 speak(hearth[n][3],()=>{
  s.newHome++
  if(n===2){enter(2,300,181,3);toast('제8장　앤의 교육이 시작되다')}
  if(n===3)enter(1,333,139,0)
  if(n===7)enter(2,110,202)
  if(n===8){
   s.settled=true
   if(!s.life)Object.assign(life(),{time:1,seconds:315})
   season();save();toast('내일은 손님이 올지도 몰라. 오늘은 어디로 가 볼까?')
  }
 })
}
const personal=[
 [181,121,'창밖으로 인사하기','window','눈의 여왕에게 내일도 만나자고 약속했다.'],
 [307,185,'여행 가방 풀기','bag','가방을 비웠다. 내일 아침에 다시 쌀 필요가 없다니!'],
 [65,158,'꽃잎 책갈피 끼우기','page','역에서 받은 꽃잎을 책에 끼웠다. 그날의 나에게 여기까지 왔다고 말해 주고 싶다.']]
function myRoom(){return personal.slice(0,s.spring?.stationCatch||s.spring?.bookmark?3:2)}
function rememberRoom(t){
 if(t===personal[0])blossom=elapsed+8
 const nest=s.nest??=[]
 speak([['앤',nest.includes(t[3])?['오늘도 안녕, 눈의 여왕!','저렇게 홀쭉한 가방이라니. 꼭 나 같아!','책을 펼칠 때마다 역에서 불어오던 바람 냄새가 나.'][personal.indexOf(t)]:t[4]]],()=>{
  if(!nest.includes(t[3])){nest.push(t[3]);s.firstPage??=t[4];toast('내 방의 기억을 수첩에 남겼어요')}
 })
}

const welcomes=[
 [['잘 잤니, 앤?','앤, 그늘이 시원하구나.','벌써 저녁이구나.','발밑을 조심하렴.'],
 ['네 발소리인 줄 알았다.','옆에 좀 앉을 테냐?','같이 노을을 보자꾸나.','별 하나 찾아 놨단다.'],
 ['우리 앤이 왔구나.','네 얘길 기다렸단다.','오늘 하늘엔 무슨 이름을 줄까?','네 별이 먼저 떴더구나.']],
 [['일어났구나, 앤.','모자는 챙겼니?','이슬이 내리겠구나.','밤바람이 차다.'],
 ['빵이 아직 따뜻하단다.','네 몫도 남겨 뒀어.','앞치마에 꽃잎이 붙었구나.','숄을 걸치렴, 앤.'],
 ['네가 있어 아침이 참 빠르구나.','오늘은 무슨 상상을 했니?','같이 집까지 걷자꾸나.','네 얘기 하나쯤은 더 듣지 뭐.']]
]
function bond(i){const n=life().friends[i];return n>=5?2:n>=2?1:0}
function hello(i){
 const l=life()
 if(l.time===0){
  if(i&&s.wishes?.memories?.give?.day===l.day-1)return '꽃병 물은 내가 갈아 놨어.'
  if(!i&&l.shared?.feed===l.day-1)return '헛간에서 널 기다리던데.'
 }
 return welcomes[i][bond(i)][l.time]
}
function familyChat(i,onFinish){
 const l=life(),n=residents[i][3],name=i?'마릴라':'매슈'
 const timeKey=n+l.time
 const counts=l.chats??=[0,0]
 const recent=(l.recentChats??=[[],[]])[i]
 const topic=familyTopic(i)
 const level=bond(i)
 // A conversation gives friendship once a day, regardless of how often we stop by.
 const repeated=l.done.includes(timeKey)
 const short=[
  ['글쎄다…… 이따 또 얘기하자꾸나.','옆에 잠깐 앉았다 가렴.','쉿, 저 새 소리 좀 들어 보렴.','그래, 앤. 듣고 있단다.'],
  ['또 무슨 생각이 났니, 앤?','소맷단을 좀 봐라. 이리 와, 접어 주마.','그새 또 키가 큰 게냐?','잠깐만, 여기 내 옆에 앉아 보렴.']
 ]
 const everyday=[
  [['한마디도 안 해도 괜찮단다.','그럼 딱 한마디만 할게요. 고마워요.'],['저 구름 좀 보렴. 이번엔 나도 뭔가 보이는 것 같은데.','말씀하지 마세요. 저도 같은 걸 보는지 맞혀 볼래요!'],['네가 안 보이면 집이 너무 조용해.','그럼 제가 돌아올 땐 대문부터 말을 시작할게요!']],
  [['치맛단에 풀이 잔뜩 묻었구나.','풀밭에 잠깐 앉았을 뿐인데 풀밭도 따라오고 싶었나 봐요.'],['네가 흥얼거리던 노래가 자꾸 입에 붙는구나.','그럼 뒷부분은 우리 둘이 지어 볼까요?'],['이리 와 보렴. 머리끈 한쪽이 풀렸어.','마릴라가 매 주시면 하루 종일 풀리지 않아요.']]
 ]
 const hint=!i&&wishState().chosen==='feed'&&!l.done.includes('feed')&&!thread('feed')&&!wishState().memories.feed
 const line=chatter[i][l.time]
 const answer=[
  ['주머니에 넣으면 냄새부터 맡을까요?','옆에 조금만 비켜 주세요. 저도 그늘 한 조각만 빌릴래요.','그럼 저 나무는 아저씨 어릴 적 얘기를 다 알겠네요!','저도 길을 잃으면 제일 먼저 저 별부터 찾을래요.'],
  ['아, 잎만 쏙 빠지지 않게 말이죠?','싹들한테도 목이 마른 만큼만 주는 거군요.','그럼 제일 환한 꽃은 부엌 몫으로 남겨 둘게요.','이름을 모르는 꽃은 제가 지어 줘도 돼요?']
 ][i][l.time]
 const tip=['저 녀석은 당근을 참 좋아한단다.','제 주머니에 하나 넣어 가 볼까요?']
 const rainy=i?
  ['창틀에 빗물이 고였더구나. 창을 조금만 열어 두렴.','빗소리만 들어올 만큼이요? 그 정도라면 자신 있어요.']:
  ['비 오는 날엔 헛간 지붕 밑이 제일 좋더구나.','들어 봤어요. 빗방울이 수백 개의 작은 북을 치는 것 같아요!']
 const indoors=i?
  ['다 마른 행주는 서랍 두 번째 칸에 있단다.','이젠 눈을 감아도 찾을 수 있어요. 제 집이라는 게 이런 기분인가 봐요.']:
  ['셋이 둘러앉으니 식탁이 꼭 알맞구나.','예전엔 이 식탁에 제 자리가 있는 꿈만 꿨는데요.']
 const options=[]
 if(hint)options.push(tip)
 if(rainToday())options.push(rainy)
 if(s.room)options.push(indoors)
 if((l.day+2*i)%3===l.time)options.push(everyday[i][level])
 if(!s.room&&!(rainToday()&&l.time===3))options.push([line,answer])
 if(l.time!==3||i)options.push(everyday[i][level])
 // Keep the last three openers across time changes and save/load.
 const offset=counts[i]%short[i].length
 const small=short[i].slice(offset).concat(short[i].slice(0,offset)).find(text=>!recent.includes(text))
 const ordinary=!repeated&&options.find(([text])=>!recent.includes(text))
 const pair=topic?[topic.first,topic.reply]:ordinary||[small]
 const lines=[[name,pair[0]]]
 if(pair[1])lines.push(['앤',pair[1]])
 return speak(lines,()=>{
  recent.unshift(pair[0]);if(recent.length>3)recent.pop()
  counts[i]++
  if(topic){
   l.heard??={}
   l.heard[topic.id]=l.day
   const quotes=l.echoes??=[]
   quotes.unshift(name+' “'+topic.first+'”')
   quotes.length=Math.min(4,quotes.length)
  }
  if(!l.done.some(id=>id.startsWith(n)))l.friends[i]++
  record(timeKey,name+'와 이야기를 나눴다.')
  onFinish?.()
 })
}
const salute=document.createElement('div')
salute.id='salute';salute.hidden=true;salute.setAttribute('role','status');document.body.append(salute)
let greetingTime=0,visitor=-1
function greetTick(dt){
 salute.hidden=true
 if(!s.returnTo||!talk.hidden||film||journal.open||playBox.open||get('offer').open||dreaming()||document.hidden||chore){greetingTime=0;return}
 const l=life(),stamp=l.day+'-'+l.time,seen=l.salutes??={}
 greetingTime-=dt
 if(greetingTime<=0){
  visitor=residents.findIndex(([x,y],i)=>seen[i]!==stamp&&dist(s.x,s.y,x,y)<68&&x>camX&&x<camX+vw&&y>camY+64&&y<camY+vh)
  if(visitor<0)return
  seen[visitor]=stamp;greetingTime=3.6
  salute.textContent=hello(visitor);save();hush()
 }
 const [x,y]=residents[visitor]
 if(dist(s.x,s.y,x,y)>96){greetingTime=0;return}
 salute.hidden=false
 const half=salute.offsetWidth/2
 salute.style.left=cap((x-camX)*innerWidth/vw,half+6,innerWidth-half-6)+'px'
 salute.style.top=Math.max(65,(y-camY-78)*innerHeight/vh-salute.offsetHeight)+'px'
}
