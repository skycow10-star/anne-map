'use strict'
// Clues do not advance a step or take input away from the player.
const observations={
 '미나리아재비':'햇살을 한 줌만 모자에 얹을 수 있다면… 저 노란 빛깔처럼.',
 '들장미':'바람이 불 때마다 장미 향기가 나. 울타리 너머에서 오나?',
 '풀잎':'꽃만 꽂으면 금방 떨어질 텐데. 길고 질긴 걸로 엮어야지.',
 '찻잔':'다이애나가 오면 나도 어른처럼 새끼손가락을 들고 차를 마셔 볼까?',
 '과자':'어머, 달콤한 냄새. 부스러기까지 남김없이 먹어 버릴 것 같아.',
 '붉은 병':'햇빛이 유리를 지나니까 바닥에 빨간 얼룩이 생기네.',
 '바스락':'치맛자락을 뭔가 잡아당겼어. 꼼짝하지 말고 발밑을 보자.',
 '사각사각':'바람이 멎으면 저 긁는 소리도 멎을까?',
 '부엉':'저 동그란 눈 두 개… 방금 눈을 깜박였어!',
 '잎맥':'가느다란 길이 수십 갈래로 나뉘네. 잎사귀 한 장이 꼭 마을 지도 같아.',
 '새 둥지':'저 잔가지들을 누가 저렇게 동그랗게 엮었을까?',
 '이끼':'그늘진 돌에도 초록빛 융단이 깔렸네.',
 '숄':'물 위에 누우면 추울 텐데. 어깨를 감쌀 만한 게 없을까?',
 '붓꽃':'저 보랏빛은 꼭 왕비님 드레스 자락 같아.',
 '백합':'엘레인이라면 품에 무슨 꽃을 안았을까? 눈처럼 하얀 꽃이겠지.',
 '책':'밤에 잠이 안 오면 읽을 시집도 한 권 있어야지.',
 '손수건':'눈물은 안 보이려고 했는데… 어제 다려 둔 걸 어디에 뒀더라.',
 '편지':'집이 그리운 날에 읽으려고 그 봉투를 아껴 두었지.'
}
const travelWords=[
 '저 수염 난 분도 누군가를 기다리시는 걸까?',
 '오른쪽 호텔 마당에서 말발굽 소리가 나네. 우리 암말도 기다리다 지쳤겠구나.',
 '모퉁이 너머가 온통 하얗네. 이 계절에 눈이 올 리는 없는데!',
 '길 너머로 물빛이 보이는구나. 다리에서 보면 더 고울 텐데.',
 '나무 사이로 초록빛이 보여. 어느 집인지 내가 먼저 알아맞혀야지.',
 '창문에 불이 켜졌어. 저 문을 열면 누가 기다리고 있을까?'
]
const kitchenWords=[
 '문 안쪽에서 그릇 달그락거리는 소리가 나.',
 '오라버니가 데려온 저 애는 대체 누구지?',
 '음식은 따뜻할 때 먹어야 하는데… 저 애 자리가 비었구나.',
 '발소리가 위층에서 나는 것 같아. 저 계단 끝에 내 방이 있을까?',
 '베개에 얼굴을 묻으면 아무도 내가 우는 걸 모르겠지.',
 '뺨에 꽃 그림자가 비쳐. 유리 너머엔 뭐가 있을까?',
 '밤새 울어서 눈이 부었네. 찬물로 씻으면 좀 나아지려나?',
 '아래층에서 아침 냄새가 올라와. 벌써 다들 일어나셨나 봐.',
 '물은 받아 뒀는데 아침에 쓴 접시가 아직 그대로네.',
 '창가에서 사과 향기가 나. 꽃잎 때문일까, 잎사귀 때문일까?',
 '바깥에서 바퀴 소리가 나네. 벌써 점심이 지났나 봐.',
 '마당에서 말이 발을 구르네. 마릴라 아주머니도 곧 나오시겠지.'
]
const hearthWords=['','저 애가 기도도 없이 잠들려나. 촛불을 조금 더 켜 둬야겠구나.',
 '침대 곁에 무릎을 꿇으면 무슨 말부터 해야 할까?',
 '부엌에서 접시 부딪치는 소리가 나. 어서 내려가야지.',
 '저 접시 몇 장만 씻고 나면 마릴라 아주머니가 말씀해 주실까?',
 '저 애가 내 대답을 얼마나 기다렸을까.',
 '꽃향기를 맡으니 마음이 가라앉네. 여기서 한 줄씩 외워 볼까?',
 '이 카드를 들고 위층에 가면 조용히 읽을 수 있겠지.',
 '눈의 여왕에게도 내가 여기 살게 됐다고 알려 줘야지!']
// Each non-Anne line is assigned to the actor present in that scene.
const sceneThoughts={
 '9.1':'매슈가 데려온 아이가 저 아이구먼. 어디 얼굴 좀 보자.',
 '10.1':'글쎄다… 노란 의자에 저렇게 웅크리고만 있으면 어쩌나.',
 '11.0':'튼튼하게 지었으니 오래 입겠지. 저 애는 소매만 보고 있네.',
 '12.2':'둘만 아는 약속이라면… 어디서 해야 제일 근사할까?',
 '13.3':'바느질할 땐 이 핀을 풀어 둬야지. 빛을 받으면 제법 곱구나.',
 '14.3':'가만, 검은 천 끝에 뭐가 걸렸나? 실이 자꾸 당겨지네.',
 '15.0':'큰길로 가면 늦겠어. 자작나무 사이로 가면 종 치기 전에 닿을 텐데.',
 '16.0':'찻잔은 손 닿는 데 뒀고… 앤이 혼자 손님을 맞는 건 처음이구나.',
 '17.2':'앤 자리를 비워 두길 잘했어. 여기서 손을 흔들면 보일까?',
 '18.0':'불이 켜져 있어! 누가 내 목소리를 좀 들어 줬으면…',
 '19.1':'글쎄다, 아이들이 음악회 얘기만 나오면 귀가 쫑긋하네.',
 '20.1':'바느질을 마치려면 배리네 본이 있어야 할 텐데.',
 '21.2':'병마다 모양이 비슷하네. 뚜껑을 열어 향부터 맡아 볼까?',
 '22.0':'봉투에 쓴 이름 좀 봐. 이걸 보면 앤이 얼마나 좋아할까!',
 '23.1':'지붕이 아래서 볼 때보다 훨씬 가파른데…',
 '24.0':'교실 밖에도 읽을 게 많지. 오늘은 공책 한 권이면 충분하겠어.',
 '25.0':'다른 아이들과 어디가 다른 걸까. 옷소매가…',
 '26.1':'주인공이 둘이라면 둘 다 행복해져도 되는 거 아닐까?',
 '27.1':'유리 속 저 색깔이 햇빛 탓이면 좋겠는데…',
 '28.0':'저 배에 누우면 누가 가장 엘레인처럼 보일까?',
 '29.0':'할머니 편지를 어디 뒀더라. 앤한테 제일 먼저 읽어 줘야지.',
 '30.1':'칠판에 이름을 적을 자리를 조금 더 남겨 둬야겠어.',
 '31.2':'지난번에 접어 둔 옷단을 다 풀어도 짧겠는걸.',
 '32.2':'신문이 구겨지겠어. 그래도 앤에게 빨리 보여 줘야지!',
 '33.0':'흰 옷에 저 꽃을 한 송이 꽂으면 얼굴이 더 환해 보일 것 같아.',
 '34.3':'게시판 앞에 왜 저렇게들 모여 있을까?',
 '35.0':'금요일만 되면 앤의 발걸음이 저렇게 가벼워지네.',
 '36.2':'이 많은 사람 사이에서 우리 앤이 여길 찾아볼 수 있으려나.',
 '38.5':'오늘 밤에도 나뭇가지 사이로 다이애나의 불빛이 보일까?'
}
function passingThought(){
 if(opening())return ['intro'+s.intro,'린드 부인',[
  '저런, 순무를 심을 날에 흰 깃을 달고 어디를 가는 걸까?',
  '아픈 사람이 있는 집치곤 부엌이 참 평온하네.',
  '잠깐, 이 집에 사는 사람은 분명 둘인데…'
 ][s.intro]]
 if(inTown()&&!s.quest&&passingCall&&!looking)return passingCall.line
 if(s.coast||s.returnTo||inTown())return
 if(s.quest){
  const q=s.quest,items=errandsHere()
  if(!items.length){
   const key=q.n+'.'+q.i,words=sceneThoughts[key],npc=episode()[4]
   if(words)return ['story'+key,castNames[npc]||'앤',words]
   return
  }
  const t=items[0]
  const marilla=t[2]==='손수건'
  return ['find'+q.n+'.'+q.i+'.'+items.map(a=>a[3]).join(''),marilla?'마릴라':'앤',observations[t[2]]]
 }
 if(s.settled)return ['season'+season().next+'-'+life().day,'앤',sideNote()]
 if(s.parked)return ['park','앤','말이 기다리겠다. 아까 내린 자리까지 돌아가 볼까?']
 if(s.visitDone)return ['hearth'+s.newHome,[1,5].includes(s.newHome)?'마릴라':'앤',hearthWords[s.newHome]]
 if(s.stage===1&&s.x>=570)return ['yard','매슈',s.x>740?'호텔을 지나쳤구나. 왼쪽 마당으로 돌아가야겠어.':'저 녀석, 마차를 끌고 얼른 집에 가고 싶은 모양이구나.']
 if(s.stage<6)return ['ride'+s.stage,[1,3].includes(s.stage)?'매슈':'앤',travelWords[s.stage]]
 return ['home'+s.home,[1,2,8].includes(s.home)?'마릴라':'앤',kitchenWords[s.home]]
}
const thoughtNote=$('passingThought')
let thoughtKey='',thoughtDelay=0,thoughtLife=0,thoughtShown=false
function thoughtTick(dt,request=false){
 const blocked=!talk.hidden||film||document.hidden||!salute.hidden||!aside23.hidden||document.querySelector('dialog[open]')||!$('toast').hidden
 if(request)$('toast').hidden=true
 const line=blocked&&!request?null:passingThought()
 if(!line?.[2]||(!request&&s.wishes?.quiet)){
  thoughtNote.hidden=true;thoughtLife=thoughtDelay=0
  return
 }
 const [id,who,text]=line
 if(thoughtKey!==id){
  thoughtKey=id;thoughtShown=false;thoughtLife=thoughtDelay=0;thoughtNote.hidden=true
 }
 if(!request&&thoughtLife>0){
  thoughtLife-=dt
  if(thoughtLife<=0)thoughtNote.hidden=true
  return
 }
 const greeting=id.startsWith('chance')
 if(!request&&(thoughtShown||(!greeting&&(moving||path.length||pending||drag||keys.size)))){
  thoughtDelay=0;return
 }
 thoughtDelay+=dt
 if(!request&&thoughtDelay<(greeting ? .12 : opening()?1.1:s.quest?3:4))return
 thoughtShown=true;thoughtLife=5.8
 thoughtNote.querySelector('b').textContent=who
 thoughtNote.querySelector('span').textContent=text
 thoughtNote.hidden=false
}
function observationY(y,name){
 if(['붉은 병','편지','찻잔'].includes(name))return 101
 if(['과자','손수건'].includes(name))return 146
 if(name==='책')return 102
 return y
}
function trialThought(words,n){
 const thoughts={
  '바늘에 실 꿰기':['빈 바늘로는 아무리 찔러도 두 조각이 붙지 않겠지?','매듭을 짓기 전에 두 조각부터 붙여야지.','끝을 그냥 두면 실이 풀려 버릴 거야.'],
  Anne:['첫 글자가 같으면 두 번째 글자를 보랬지. N이랑 V라…','아직 A로 시작하는 이름이 남았어.','B 다음에 A가 먼저였나, L이 먼저였나?','이젠 한 이름만 남았네.'],
  '첫 빵 놓기':['잼부터 바르면 접시에 달라붙어 버리겠지.','두 장 사이에 달콤한 걸 숨겨야지!','이제 잼이 보이지 않게 하면 되겠다.'],
  '30도':['부채를 아주 조금만 펼쳤을 때가 가장 좁은 각이야.','책 모서리처럼 반듯한 각은 마지막에 놓아야지.','직각 하나가 남았네.']
 }
 return thoughts[words[0]]?.[n]||'지금까지 한 일을 다시 떠올려 볼까?'
}
function drawObservation(x,y,name){
 y=observationY(y,name)
 wrap(x,y-6,()=>{
  const stem='#3b622e',brown='#6f4229',ivory='#fff4d6'
  oval(0,4,12,3,'#2c231951')
  if(['미나리아재비','들장미','붓꽃','백합','풀잎','잎맥'].includes(name)){
   const color=({'미나리아재비':'#ffcd3b','들장미':'#f57880','붓꽃':'#9a7ee6','백합':ivory})[name]
   for(let i=-1;i<=1;i++){
    const u=i*7,v=i?-11:-18
    line(0,3,u,v,stem,2);oval(u*.55-2,-4,4,2,'#78a140')
    if(color){
     for(let k=0;k<5;k++)oval(u+Math.cos(k*1.257)*3,v+Math.sin(k*1.257)*3,2,3,color)
     oval(u,v,2,2,'#d78132')
    }else{oval(u,v+4,4,6,'#497535');line(u,v+8,u,v-1,'#d7dd83')}
   }
  }else if(name==='찻잔'){
   oval(0,1,12,3,ivory);oval(8,-6,5,4,ivory);oval(8,-6,3,2,brown)
   oval(0,-5,7,6,ivory);oval(0,-9,8,3,'#94c1be');oval(0,-9,6,2,'#743725')
  }else if(name==='과자'){
   oval(0,1,14,4,ivory)
   for(const [a,b] of [[-6,-2],[5,-2],[0,-7]]){oval(a,b,6,4,'#a55724');oval(a,b-1,5,3,'#efae58');box(a-2,b-2,2,1,brown)}
  }else if(name==='붉은 병'){
   box(-3,-23,6,12,'#6f2531');box(-4,-24,8,4,'#bf894e')
   oval(0,-10,7,6,'#923041');box(-7,-9,14,12,'#762235');box(-6,-7,12,7,'#edce92');box(-4,-13,2,5,'#ffb7a2')
  }else if(name==='부엉'){
   oval(0,-7,9,12,'#553930');oval(0,-4,6,7,'#b88e60')
   for(const a of [-4,4]){oval(a,-14,4,4,'#e2b65f');oval(a,-14,2,3,'#2c1e22')}
   box(-1,-11,3,3,'#f79d3c')
  }else if(name==='새 둥지'||name==='이끼'){
   oval(0,-2,13,7,name==='이끼'?'#557438':brown)
   for(let j=-1;j<=1;j++)oval(6*j,-7+Math.abs(j)*2,name==='이끼'?6:3,4,name==='이끼'?'#8fac46':'#d0e9d7')
  }else if(name==='바스락'||name==='사각사각'){
   const sway=reduced.matches?0:Math.sin(elapsed*4)*2
   for(let i=-1;i<=1;i++){line(-3,3,i*11+sway,-17,brown,2);oval(i*10+sway,-15,5,3,i?'#84954d':'#abbf68')}
  }else{
   const color=({'편지':ivory,'숄':'#994c61','책':'#27534e','손수건':'#f6d1bc'})[name]
   box(-12,-13,25,17,brown);box(-11,-12,23,14,color)
   if(name==='손수건'){
    box(-10,-12,21,13,'#fff2dc');box(-8,-10,1,10,'#ae8781');box(-8,-1,18,1,'#ae8781')
    for(const a of [-3,3,9]){box(a,-5,2,3,'#bf6167');box(a-1,-4,4,1,'#c96764')}
    return
   }
   if(name==='편지'){line(-11,-12,0,-4,brown);line(0,-4,11,-12,brown);oval(0,-4,2,2,'#b35539')}
   else{box(-8,-12,2,14,'#deaa69');box(-11,-2,23,2,ivory)}
  }
 })
}
