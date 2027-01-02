'use strict'
// These lines decorate the scene. Keep the original arrays intact for film cues.
function withMemories(lines){
 const {flowers,lake,name,prayer}=s.thoughts
 const result=lines.slice()
 if(lines===events[3][3]){
  if(flowers===0)result.unshift(['매슈','앤, 저기 좀 보렴. 저 버드나무들도 네 말마따나 손을 잡으려는 모양이구나.'])
  if(flowers===1)result.unshift(['매슈','어깨에 내려앉은 그 눈 말이다. 여기까지 왔는데도 안 녹았구나.'])
 }
 if(lines===events[4][3]){
  if(lake===0)result.unshift(['매슈','뒤를 한번 보렴. 네 보석들이 여기서도 반짝이는구나.'])
  if(lake===1)result.unshift(['매슈','저 굽이를 돌면 배리 씨네 창문은 안 보여. 한 번 더 보고 갈 테냐?'])
 }
 if(lines===story[5][3]&&s.seen.includes(4))
  result[0]=['앤','어제 마당에서 올려다보던 그 창문이잖아! 손만 뻗으면 하얀 벚꽃이 닿겠어.']
 if(lines===hearth[2][3]&&prayer===1)
  result[1]=['앤','하늘에 계신 은혜로우신 아버지, 반짝이는 호수와 기쁨의 하얀 길과 보니와 눈의 여왕을 주셔서 감사해요.']
 if(lines===hearth[4][3]&&s.cleanPlates)
  result[1]=['마릴라','앤! 아침엔 접시에 햇살이 비치도록 닦더니 이번엔 아주 닳도록 닦을 셈이냐?']
 if(lines===hearth[6][3]){
  if(name===0)result[0]=['마릴라','앤, 코딜리아를 부를 필요는 없겠다. 이만하면 네가 잘 해낼 테니까. 응접실에서 주기도문 카드를 가져와 외워 보렴.']
  if(name===1)result[0]=['마릴라','앤, 끝에 e까지 붙여서 부른 거다. 자, 응접실에서 주기도문 카드를 가져와 외워 보렴.']
  if(prayer===0)result.splice(2,0,['마릴라','어젯밤에 꽃가지 아래선 저절로 조용해진다더니, 꽃 곁에선 잘 외워지니?'])
  if(prayer===1)result.splice(2,0,['마릴라','어젯밤엔 물 위에 비친 빛이 그렇게 좋다더니, 오늘은 물주전자 속을 들여다보는구나.'])
 }
 return result
}

// Capture per-person facts before another meal/day replaces them. Repeated
// activities update a small fixed set of topics instead of growing a queue.
function familyFact(i,key,detail=''){
 const l=life()
 restoreFacts(l)
 if(s.lane?.complete&&!history[i+':lane']){
  const remark=s.lane.kept==='마릴라의 손'?'그날 네 손이 참 작더구나.':'그날 가져온 수선화 향이 아직 나는 것 같구나.'
  return {id:i+':lane',first:i?remark:'저기, 앤…… 그날 내가 네 방에 올라간 건 말이다……',reply:i?'또 그 길을 걸을 땐 제가 먼저 손을 잡아도 돼요?':'쉿, 매슈 아저씨. 우리 둘만 아는 일이잖아요.'}
 }
 const facts=l.familyFacts[i]
 if(l.heard?.[i+':'+key])return
 // Refresh a pending memory without stockpiling identical conversations.
 delete facts[key]
 facts[key]={day:l.day,detail}
}
function dishKey(m){return m.quality==='살짝 그을린'?'toast':m.topping||m.id==='berry'?'berry':'dish'}
function noteAction(id){
 const l=life(),heard=l.heard||{}
 if(id==='meal'&&l.served){
  const m=l.served,i=Number(m.who==='마릴라'),kind=dishKey(m)
  // Only the person who heard the earlier exchange can pick up its thread.
  const improved=!heard[i+':baked']&&heard[i+':toast']&&m.quality==='노릇하게 구운'
  const fromCoop=m.id==='egg'&&heard[i+':egg']&&!heard[i+':scone']
  familyFact(i,improved?'baked':fromCoop?'scone':kind,m.name)
 }
 if(id==='egg')familyFact(1,'egg')
 if(id==='give'&&s.wishes?.memories?.give&&heard['1:vase'])familyFact(1,'freshFlowers')
 if(id==='nuzzle'&&!heard['0:emptyHand']&&heard['0:feed']<l.day&&!l.done.includes('feed')){
  familyFact(0,'emptyHand')
 }else if(['feed','nuzzle','bee','chicks'].includes(id))familyFact(0,id)
 if(id==='bee'&&heard['0:bee']&&rainToday())familyFact(0,'rainBee')
 if(id.startsWith('pickApple')){
  const facts=l.familyFacts?.[0]
  if(facts?.bee||heard['0:bee']){
   if(facts){delete facts.bee;delete facts.rainBee}
   familyFact(0,'firstApple')
  }
 }
}
function harvestMemory(kind,bonus){
 const key=kind===1?'daisies':kind===2?'clover':bonus?'neighbors':
  kind===4?'berries':kind===5?'pumpkin':rainToday()?'rainCrop':'crop'
 familyFact(1,key)
}
function restoreFacts(l){
 // Recover dated actions in 2.6.5 saves, never infer a guest from affinity.
 if(!l.familyFacts){
  l.familyFacts=[{},{}]
  for(const key of ['egg','feed','nuzzle','bee','chicks']){
   if(l.shared?.[key])l.familyFacts[Number(key==='egg')][key]={day:l.shared[key]}
  }
  if(l.served){
   const m=l.served
   const guest=Number(l.served.who==='마릴라')
   l.familyFacts[guest][dishKey(m)]={day:m.day,detail:m.name}
  }
 }
}
function familyTopic(i){
 const l=life(),history=l.heard??={}
 restoreFacts(l)
 if(s.lane?.complete&&!history[i+':lane']){
  const remark=s.lane.kept==='마릴라의 손'?'그날 네 손이 참 작더구나.':'그날 가져온 수선화 향이 아직 나는 것 같구나.'
  return {id:i+':lane',first:i?remark:'저기, 앤…… 그날 내가 네 방에 올라간 건 말이다……',reply:i?'또 그 길을 걸을 땐 제가 먼저 손을 잡아도 돼요?':'쉿, 매슈 아저씨. 우리 둘만 아는 일이잖아요.'}
 }
 const facts=l.familyFacts[i]
 const place=s.wishes?.begun?.give?.place
 const options=[]
 function add(key,first,reply,day=0){
  const id=i+':'+key
  if(!history[id])options.push({id,first,reply,day})
 }
 // An action generally comes up on the next visit. Meals and apples wait overnight.
 for(const [key,{day,detail}] of Object.entries(facts).reverse()){
  const later=l.day>day
  if(history[i+':'+key]||(!later&&['dish','toast','berry','apple','scone','baked','freshFlowers','vase'].includes(key)))continue
  if(key==='give')continue // Legacy flower gift without a confirmed vase position.
  const pair={
   dish:i?['네가 만든 '+detail+' 말이다. 만드는 법을 내 요리책에 적어 두렴.','제 이름도 조그맣게 써도 돼요? 아주 조그맣게요!']:['네가 해 준 '+detail+' 생각이 나서 말이다. 점심때가 좀처럼 안 오는구나.','아저씨도 그래요? 전 시계가 아침을 두 번 세는 줄 알았어요!'],
   toast:i?['다음에 오븐을 쓸 땐 내가 시계를 봐 주마. 넌 하던 이야기나 마저 하렴.','어머, 그 이야기 끝이 궁금하셨구나!']:['다음에도 가장자리는 내 몫으로 남겨 주겠니?','조금 탄 데도요? 그럼 전 다음번엔 덜 걱정할래요.'],
   berry:i?['딸기가 하나 남았더구나. 이번엔 네 몫이다.','딱 하나라면 반으로 자르면 되잖아요.']:['딸기를 맨 나중에 먹으려니 꽤 참아야 하더구나.','그동안 아주 오래 행복하셨죠?'],
   apple:i?['사과를 자르다 나도 모르게 가로로 칼을 댔지 뭐니.','마릴라도 별이 보고 싶으셨군요!']:['글쎄, 이젠 사과를 볼 때마다 별부터 생각나는구나.','그럼 사과가 익는 동안 별도 같이 익는 걸까요?'],
   vase:place==='창가'?['아침에 커튼을 걷는데 데이지 그림자가 바닥까지 길게 뻗었더구나.','창가에 두길 잘했죠? 꽃병 하나에 꽃밭이 두 개예요.']:
    place==='식탁'?['오라버니가 식탁의 데이지를 슬쩍 옆으로 미시더라.','제 얼굴이 안 보이셨나 봐요. 다음엔 줄기를 조금 짧게 자를게요.']:null,
   freshFlowers:place==='창가'?['새 꽃도 볕 드는 창가에 두었다. 이번엔 네가 커튼을 걷어 보렴.','아침에 꽃들이 먼저 눈을 뜰지, 제가 먼저 뜰지 내기할래요.']:
    place==='식탁'?['이번엔 식탁 끝에 놓았더니 셋 다 얼굴이 잘 보이는구나.','꽃도 우리 식구 같아요. 자리가 따로 있잖아요.']:null,
   mareHello:['아까 그 녀석이 너한테 먼저 다가가던데.','아저씨도 보셨어요? 먼저 인사를 받는 건 참 근사한 일이에요.'],
   henHello:['네 발치에 암탉이 바짝 붙어 다니더라. 발을 디딜 땐 조심하렴.','제가 멈추면 그 애도 멈춰요. 둘이서 산책을 하는 것 같아요!'],
   emptyHand:['당근 없이도 반겨 줄까 걱정했지? 네 손에 이마를 기대는 걸 봤다.',later?'그날은 제가 당근보다 조금 더 좋았던 거겠죠?':'그럼 오늘은 제가 당근보다 조금 더 좋았던 거겠죠?'],
   baked:i?['이번엔 내가 시계를 볼 새도 없이 네가 먼저 꺼내더구나.','이야기는 오븐을 열고 나서 마저 지었어요!']:['이번에는 구석까지 다 노릇하더라.','그래도 아저씨 몫은 가장자리로 잘라 뒀어요.'],
   scone:['그렇게 조심조심 담아 오던 달걀이 스콘 속에 들었구나.','껍데기를 깰 땐 조금 아까웠는데 부풀어 오르는 걸 보니 괜찮아졌어요.'],
   daisies:['네가 꺾은 데이지는 줄기를 물속에서 조금 잘라 주렴.','그럼 목이 마르기도 전에 물을 마실 수 있겠네요!'],
   clover:['토끼풀을 다 뽑지는 말거라. 옆에 자라는 것들한테 좋은 이웃이란다.','식물들도 옆집에 누가 사느냐가 중요한가 봐요.'],
   neighbors:['토끼풀 옆에서 한꺼번에 두 개나 거뒀니?','둘이서 저 몰래 무슨 약속을 했나 봐요.'],
   berries:['딸기 포기는 그대로 두었지? 거기서 또 열릴 거다.','기다릴 일이 하나 더 생겼어요. 딸기를 다 먹고 나서도요!'],
   pumpkin:['그 조그만 씨에서 저만 한 호박이 나왔다니, 꽤 오래 기다렸지?','기다리는 동안 수프 냄새를 백 번은 맡았어요. 상상으로요.'],
   rainCrop:['밭에서 돌아올 땐 진흙 묻은 신을 문간에 벗어 두렴.','이런, 밭을 조금씩 부엌까지 옮기고 있었네요.'],
   rainBee:['비가 그치길 기다리다가 나도 사과꽃 밑을 들여다봤단다.','벌이랑 같은 우산을 쓰신 셈이네요, 아저씨.'],
   firstApple:['벌을 따라다니던 날엔 꽃뿐이었는데 벌써 사과를 땄구나.','그 작은 벌한테도 한 입 주고 싶어요. 어디 사는지 알면 좋을 텐데!'],
   egg:['달걀을 담아 오던 네 걸음이 어찌나 조심스럽던지.','바구니 속에 조그만 아침 해가 들어 있는 것 같았거든요.'],
   crop:['네가 거둔 건 따로 담아 뒀다. 직접 기른 건 맛이 각별하거든.','씨앗일 때부터 알던 걸 먹는 건 참 이상한 기분이에요.'],
   feed:[later?'빈손으로 갔더니 암말이 내 주머니를 한참 뒤지더구나.':'당근을 다 먹고도 네가 간 쪽만 바라보더라.','다음엔 당근 없이도 저를 반겨 줄까요?'],
   nuzzle:['네가 쓰다듬어 주고 나니 암말이 내 손에도 이마를 가만히 대더구나.','아저씨한테도 한 번 더 해 달라는 뜻이에요.'],
   bee:['네가 벌을 따라가던 걸 봤단다. 어느 나무부터 사과가 열릴까?','전 꽃마다 귀를 대 보고 싶어요. 안에서 사과가 자라는 소리가 날까 봐요.'],
   chicks:['병아리들을 한 마리도 빠뜨리지 않고 잘 데려왔더구나.','솜뭉치 셋이 이리저리 굴러다녀서 몇 번이나 다시 세었는지 몰라요!']
  }[key]
  if(pair)add(key,...pair,day)
 }
 if(i&&place&&!facts.vase&&s.wishes?.memories?.give?.day<l.day){
  if(place==='창가')add('vase','창가에 놓은 데이지가 자꾸 바깥을 향하는구나.','밖에 남은 친구들이 보고 싶은가 봐요.')
  if(place==='식탁')add('vase','식탁에 앉으니 데이지가 바로 눈앞이구나.','아침마다 우리랑 같이 식사를 하는 셈이네요!')
 }
 if(!i){
  if(s.spring?.name)add('station','역에 다녀오다 ‘'+s.spring.name+'’에 잠깐 앉아 봤단다.','거기서 누굴 기다리셨어요? 전 아저씨를 기다렸는데요.')
  if(s.nest?.includes('page'))add('page','역에서 주운 꽃잎은 아직 책 속에 있니?','네. 그 페이지를 펼치면 아직도 기차 소리가 나는 것 같아요.')
  if(s.thoughts.lake===1)add('window','배리 씨네 창문에 불이 켜질 때면 네가 마차에서 목을 쭉 빼던 게 생각나.','그 애도 이쪽을 봤을까요? 이젠 여기서 손을 흔들 수 있는데!')
  if(s.thoughts.lake===0)add('shine','연못을 지날 때마다 보석을 한 줌 주워 오고 싶더구나.','물방울이 손가락 사이로 다 빠져나가겠죠? 그래도 손은 반짝일 거예요.')
 }else{
  if(s.nest?.includes('bag'))add('bag','네가 짐을 다 풀었더구나. 빈 가방은 장롱 위에 올려 두자.','손이 안 닿는 데라도 좋아요. 내일 아침에 쌀 일이 없으니까요.')
  if(s.thoughts.name===1)add('e','실로 이름을 수놓으려는데, 끝에 e가 들어갈 자리는 이만하면 되겠니?','네! 그 한 글자 때문에 손수건이 온통 제 것이 된 것 같아요.')
  if(s.thoughts.name===0)add('cordelia','코딜리아라면 앞치마 끈을 이렇게 길게 늘어뜨리고 다녔을까?','아뇨. 하지만 앤 셜리도 매듭은 아주 잘 묶는답니다.')
  if(s.cleanPlates)add('plate','접시를 닦다가 문득 그 조그만 무지개가 보이더구나.','그 밑으로 배도 지나갔나요? 다음엔 저도 불러 주세요!')
 }
 return options.sort((a,b)=>b.day-a.day)[0]
}
