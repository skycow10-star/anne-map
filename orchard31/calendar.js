'use strict'
// Each row opens the NEXT episode. Days count active mornings, not years of Anne's life.
const intervals=[
 ['첫여름',1,'레이철 아주머니의 감기가 다 나았다던데, 오늘은 우리 집에도 오실까?'],
 ['그날 저녁',0,'아무리 화가 나도 방에만 있으면 마음이 풀리진 않나 봐.'],
 ['첫 주일',1,'주일학교에 이 모자를 그대로 쓰고 가야 할까?'],
 ['정원 너머',2,'배리네 정원에 가면 그 애를 만날 수 있을까?'],
 ['한여름',2,'주일학교에서 굉장한 소식을 들려주신대.'],
 ['소풍 전날',1,'소풍을 기다리는 동안엔 잠자는 시간도 아까워.'],
 ['새 학기',2,'학교 가는 길을 다이애나랑 같이 걸어 봐야지.'],
 ['시월',2,'친구를 손님으로 초대하면 얼마나 어른스러운 기분일까?'],
 ['작별',0,'다이애나에게 한마디만 더 할 수 있다면……'],
 ['한겨울',1,'창문이 덜컹거려. 오늘 밤 눈길은 참 깊겠어.'],
 ['겨울 음악회',2,'다이애나네서 밤을 보내면 밤새 어떤 이야기를 할까?'],
 ['봄 저녁',2,'어스름이 내리면 가문비나무들이 서로 귓속말을 하는 것 같아.'],
 ['학기 끝',2,'선생님과 마지막 인사를 나눌 때 난 어떤 표정을 지을까?'],
 ['여름 오후',1,'목사관에선 찻잔을 어떻게 들까?'],
 ['여름 방학',2,'배리네 마당에서 아이들 목소리가 들려.'],
 ['새 선생님',2,'학교 밖에서도 배울 수 있는 게 있을까?'],
 ['성탄 전야',2,'발표회 날 매슈 아저씨도 와 주실까?'],
 ['이야기 모임',2,'내가 지은 이야기를 소리 내어 읽어 주면 어떨까?'],
 ['봄날',2,'머리 색깔만 딱 한 번 바꿀 수 있다면!'],
 ['여름 호숫가',2,'호수에 작은 배가 한 척 떠 있던데……'],
 ['가을 전람회',1,'다이애나가 편지를 들고 달려오는 꿈을 꿨어.'],
 ['진학 준비',2,'학교에 남아 좀 더 공부하고 싶다고 말씀드려 볼까?'],
 ['마지막 학기',3,'언제부터 내 치맛단이 이렇게 짧아졌을까?'],
 ['입학시험',2,'연필을 한 자루 더 깎아 놓아야겠어.'],
 ['여름 무대',2,'파도 소리보다 내 목소리가 더 멀리 가 닿을까?'],
 ['떠나기 전',2,'집을 떠날 짐을 꾸리려니 사소한 것까지 다 소중해.'],
 ['퀸스의 겨울',0,'금요일마다 집으로 가는 기차를 기다렸어.'],
 ['졸업식',0,'이제 게시판에 결과가 붙을 시간이야.'],
 ['이튿날',0,'아직도 어젯밤 산책길의 풀 냄새가 나는 것 같아.'],
 ['길모퉁이',0,'오늘은 마릴라 곁에 있어야겠어.']
]
const afterLoss=()=>s.novel?.done>=37
function season(){
 const a=s.arc??={kept:{},days:{}},next=(s.novel?.done||8)+1
 if(a.next!==next){a.next=next;a.since=life().day}
 const [label,span,hint]=intervals[next-9]||['첫 교실',Infinity,'아이들과 첫 수업을 어떻게 시작할까?']
 return {a,next,label,hint,left:Math.max(0,a.since+span-life().day)}
}
function dueText(){
 const {label,left}=season()
 return label+' · '+(left===Infinity?'방과 후':!left?'지금':left===1?'내일 아침':left+'번 더 자면')
}
function urgent(){
 const q=s.quest
 return q&&q.n>(s.novel?.done||8)&&(!season().left||(q.n===9&&q.i>=2)||[10,14,16,18,23,28,32,34,35,36,37,38].includes(q.n))
}
function turnPage(){
 if(!farmReady()||s.quest||season().left||!talk.hidden||playBox.open||$('offer').open||document.querySelector('dialog[open]'))return false
 openLane()
 return !!s.quest
}
function rememberDay(id){
 const {a}=season(),d=life().day
 if(a.days[id]!==d){a.days[id]=d;a.kept[id]=(a.kept[id]||0)+1}
}
function sideNote(){
 const {a,next}=season(),k=a.kept
 if(next===39)return '학교에 가서 아이들과 첫 수업을 해 볼까?'
 if(next>=25&&next<=32&&!k.lesson)return a.study?(a.study==='blank'?'샘이나 토끼풀 언덕엔 무엇이 있을까?':'공책을 들고 학교에 가야지.'):'학교에 들러 관찰 공책을 받아 볼까?'
 if(a.parcel&&!k.errand&&next<34)return '찬송가 책을 교회에 돌려드려야지.'
 if(life().together&&!k.bridge)return '다이애나랑 연인의 오솔길까지 가 볼까?'
 if(!k.bouquet&&next<34&&!thread('give')&&!wishState().memories.give)return a.flowers?'들판에서 데이지를 꺾어 마릴라께 가져가야지.':'마릴라가 빈 꽃병을 자꾸 바라보시네.'
 return season().hint
}
function marillaFlowers(){
 if(s.quest||!farmReady())return false
 const {a,next}=season(),l=life()
 if(a.kept.bouquet||next>=34||thread('give')||wishState().memories.give)return false
 if(!a.flowers){
  a.flowers=true;save()
  speak([['마릴라','들판에 데이지가 피었니? 지나가는 길에 한 송이만 꺾어다 주렴.'],['앤','한 송이면 충분해요. 물에 비치면 두 송이가 되니까요!']])
 }else if(l.bag.daisy){
  offer('마릴라의 꽃병',[['데이지 한 송이 건네기',()=>{
   l.bag.daisy--;l.friends[1]++;rememberDay('bouquet');record('give','마릴라에게 데이지 한 송이를 드렸다.');save()
   speak([['마릴라','고맙구나. 우물에서 물을 길어 오면 네 말대로 두 송이가 되는지 보자.']])
  }],['이야기 나누기',()=>familyChat(1)]])
 }else return false
 return true
}
function neighbourhood(id){
 if(s.quest)return false
 const {a,next}=season(),k=a.kept
 if(next===39&&id==='school'){
  if(a.classDay===life().day)speak([['앤','빈 교실에 아이들이 남기고 간 '+a.classWord+' 이야기가 아직 맴돌아.']])
  else offer('오늘은 어디에서 배워 볼까?', ['샘물 소리','풀잎의 그림자','창밖의 구름'].map((x,i)=>[x,()=>{
   a.classDay=life().day;a.classWord=x;save()
   speak([['앤',k.lesson?'선생님도 처음엔 관찰 공책 한 장으로 시작했단다.':'책을 잠깐 덮고 우리만의 문장을 써 보자.'],['아이',['돌멩이가 물한테 자장가를 불러 줘요.','선생님, 제 손가락에도 조그만 숲이 생겼어요!','제 구름은 벌써 지각이에요. 옆 마을로 가 버렸어요!'][i]]])
  }]))
  return true
 }
 if(next>=25&&next<=32&&!k.lesson){
  if(id==='school'&&!a.study){
   a.study='blank';save();speak([['스테이시 선생님','나무요정의 샘이나 토끼풀 언덕에서 눈에 띄는 것 하나만 공책에 담아 올래요? 두 사람이 똑같은 걸 볼 필요는 없답니다.']]);return true
  }
  if(a.study==='blank'&&['spring','meadow'].includes(id)){
   offer('공책 한 귀퉁이에', (id==='spring'?['물이 돌을 감싸는 모양','물 밑의 뒤집힌 하늘']:['바람이 지나가는 순서','풀잎에 매달린 이슬']).map(x=>[x,()=>{
    a.study=x;save();speak([['앤',x+'…… 이걸 학교에 가져가면 선생님은 뭐라고 하실까?']])
   }]))
   return true
  }
  if(id==='school'&&a.study&&a.study!=='blank'){
   rememberDay('lesson');save();speak([['스테이시 선생님','‘'+a.study+'’이라. 앤, 네 눈을 빌리니 내가 걷던 길이 달라 보이는군요.']]);return true
  }
 }
 if(id==='bridge'&&life().together&&!k.bridge&&next>=13&&![17,18].includes(next)){
  rememberDay('bridge');save();speak([['다이애나','앤, 여긴 우리 둘이서만 아는 비밀 우체국이야.'],['앤','그럼 나뭇잎이 편지고 물결은 우편마차겠네!']]);return true
 }
 if(id==='post'&&next>=22&&next<34&&!k.errand&&!a.parcel){
  a.parcel=true;save();speak([['린드 부인','마침 잘 만났구나. 교회에 갈 일이 있으면 이 찬송가 책을 돌려주겠니?']]);return true
 }
 if(id==='church'&&a.parcel&&!k.errand&&next<34){
  rememberDay('errand');save();speak([['앨런 부인','책갈피가 그대로네. 다음 주엔 이 곡을 함께 불러요, 앤.']]);return true
 }
 return false
}
function afterword(freeze=false){
 const {a}=season(),k=a.kept
 if(!a.ending){
  const lines=[['이야기','그해 가을, 앤은 에이번리 학교 칠판에 처음으로 자기 이름을 적었습니다.']]
  if(s.novel?.choices?.[26])lines.push(['앤','첫 작문 시간에는 ‘'+s.novel.choices[26]+'’ 이야기를 들려줄게요. 결말은 여러분이 써 볼래요?'])
  if(k.lesson)lines.push(['앤','첫 수업은 ‘'+a.study+'’. 그때의 공책을 이렇게 다시 펼치게 될 줄이야.'])
  if(k.errand)lines.push(['이야기','교회에서 아이들이 부르던 노래는 앤이 돌려준 찬송가 책에 꽂혀 있던 바로 그 곡이었어요.'])
  if(k.bridge)lines.push(['다이애나','선생님 앞으로 편지가 왔습니다! 연인의 오솔길 비밀 우체국으로 찾으러 오세요.'])
  if(k.bouquet||bond(1)>0)lines.push(['마릴라',k.bouquet?'네가 수업하는 동안 꽃병에 데이지를 한 송이 꽂아 뒀다. 아니, 두 송이랬지?':'오늘은 네가 책을 읽어 주겠니? 네 목소리로 듣고 싶구나.'])
  if(bond(0)>0)lines.push(['앤의 마음','매슈 아저씨, 오늘은 맨 뒷자리에서 제일 조용한 아이의 이야기를 끝까지 들어 주었어요. 아저씨처럼요.'])
  a.ending=lines;save()
 }
 if(freeze!==true)speak(a.ending.map(line=>line.slice()))
}

function calendarRows(){
 const {a,next,hint}=season(),k=a.kept
 if(next===39)return [['그해 가을','후일담 다시 듣기',afterword],['첫 교실',sideNote(),()=>schoolWalk('school')]]
 const rows=[]
 if(a.flowers&&!k.bouquet&&next<34)rows.push(['꽃병에 비친 두 송이','들판의 데이지를 우리 집 마릴라께',()=>schoolWalk('meadow')])
 if(a.parcel&&!k.errand&&next<34)rows.push(['빌려 온 찬송가','교회에 책 돌려드리기',()=>schoolWalk('church')])
 if(a.study&&!k.lesson&&next<=32)rows.push(['관찰 공책',a.study==='blank'?'샘이나 토끼풀 언덕에서 한 가지 발견하기':a.study+' · 학교에서 들려드리기',()=>schoolWalk(a.study==='blank'?'spring':'school')])
 return [['오늘의 마음',sideNote(),()=>speak([['앤',hint]])],...rows]
}
function schoolWalk(id){
 if(!inTown())enterTown(s.returnTo?'farm':'home')
 approach(hamlet[id])
}
