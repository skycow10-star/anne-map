'use strict'
// Paths stop at landmarks. Only tapping a world target or pressing the nearby action acts.
const walks42={
 2:[280,350,'헛간 앞을 살펴보자. 말이 먼저 다가올지도 몰라.'],
 3:[635,300,'붉은 사과가 달린 나무가 있을까?'],
 4:[650,469,'흙을 누르면 씨앗을 심거나 작물을 돌볼 수 있어.'],
 5:[414,401,'우물에 두레박을 내려 볼까?'],
 6:[198,461,'노란 꽃술에 하얀 꽃잎. 풀밭을 눈여겨보자.'],
 7:[782,394,'물가에 동그란 돌이 보이네.'],
 8:[370,303,'둥지에 달걀이 있나 살펴보자.']
}
const gardenBase42=gardenActive
gardenActive=()=>gardenBase42()&&s.x>=563&&s.x<=764&&s.y>=404&&s.y<=542
let trip42=null
const cancel42=cancelWalk
cancelWalk=function(){trip42=null;cancel42()}
function stroll42(x,y,note){
 if(!farmReady())return
 if(!s.returnTo)enterFarm()
 stop();life().dream=false;update()
 navigate(x,y)
 trip42={note,x,y}
}
goField=function(n){
 const a=walks42[n]
 if(!a)return
 const hint=n===8&&!nestCount()?'오늘은 빈 둥지야. 암탉에게 모이를 주면 내일은 어떨까?':n===7&&life().done.includes('pebble')?'오늘 돌은 이미 주웠어. 잡화점에도 있었지.':a[2]
 stroll42(a[0],a[1],hint)
}
const moving42=move
move=function(dt){
 const trip=trip42
 moving42(dt)
 if(trip&&trip42===trip&&!path.length){
  trip42=null
  if(talk.hidden&&s.returnTo&&!s.quest&&dist(s.x,s.y,trip.x,trip.y)<38)toast(trip.note)
 }
}
function clue42(id){
 if(id==='twig'){
  const a=parts40().sort((a,b)=>dist(...a.slice(0,2),s.x,s.y)-dist(...b.slice(0,2),s.x,s.y))[0]
  if(!a)return toast('풀밭은 다 둘러봤어. 마을 숲이나 잡화점에 들러 볼까?')
  return stroll42(a[0]+(a[0]>400?-53:53),a[1]+27,'잎이 두 장 달린 갈색 가지가 풀밭에 떨어져 있었는데…')
 }
 if(id==='daisy'&&life().done.includes('daisy')){
  const a=wildflowers('farm')[0]
  if(!a)return toast('오늘은 그만 따자. 큰 나무 아래서 날리는 꽃을 받아 볼까?')
  return stroll42(a[0]+(a[0]>500?-44:44),a[1]-32,'풀 사이 하얀 데이지를 찾아보자.')
 }
 if(id==='pebble'&&life().done.includes('pebble')||id==='jar'||id==='cloth')return walk40('store')
 goField(({water:5,pebble:7,egg:8,daisy:6,carrot:4,potato:4})[id])
}
// One hand-placed encounter per day. A discovery can be used now or left for tomorrow.
const days42=[null,
 [255,368,'깃털 살펴보기','헛간 앞에 하늘빛 깃털이 떨어져 있었어.','파란 깃털','twig','새집에 깔아 주기','새가 물고 온 튼튼한 가지가 깃털 밑에 있었어!'],
 [485,394,'분홍 천 풀기','바람이 우물 오른쪽에 분홍 천을 걸어 놨어.','바람에 걸린 천','cloth','바람 리본 매기','끝을 잘라 보니 안쪽에 빨간 체크무늬가 숨어 있네.'],
 [798,333,'빗물 고인 돌 보기','비 오는 냇가엔 조약돌이 보석처럼 빛나.','무지갯빛 돌','pebble','새들의 징검돌 놓기','물기를 닦아도 무지개가 남아 있어!'],
 [187,546,'길가 꽃 살펴보기','저 왼쪽 꽃밭 아래에 분홍 꽃이 피었어.','분홍 꽃다발','daisy','꽃고리 엮기','분홍 꽃 사이에 데이지가 한 송이 숨어 있었어.'],
 [565,321,'이슬 맺힌 딸기 보기','과수원 입구에 이슬 맺힌 빨간 열매가 보여.','산딸기','berry','새에게 나눠 주기','다이애나랑 반씩 나눠 먹어야지!'],
 [300,282,'비에 씻긴 감자 캐기','헛간 오른쪽에 빗물이 흙을 파 놓았네.','비에 씻긴 감자','potato','매슈와 구워 먹기','마릴라가 찾던 감자가 이런 데 있었구나!'],
 [549,597,'바람에 구른 사과 줍기','바람이 표지판 아래 울타리까지 사과를 굴려 보냈나 봐.','빨간 사과','orchardApple','소풍 자리에 놓기','사과 향이 앞치마에 배겠어.']
]
const encounters42=days42.map((a,i)=>a&&[a[0],a[1],a[2],'find42',i])
function spot42(){
 const w=diary(),d=life().day
 return w.finished||w.finds[d]?null:encounters42[d]
}
function find42(t){
 if(t!==spot42())return
 const w=diary(),d=t[4],[,,,,name,id,leave,words]=days42[d]
 function keep(mode){
  if(spot42()!==t)return
  w.finds[d]=mode
  stop();gatherGesture={x:s.x,y:s.y,start:elapsed,face:s.face,farm:true}
  if(mode==='bag')pack(id)
  else if(d===6)life().friends[0]++
  chime(690);update()
  if(mode==='home')work40(name+' · '+leave)
  else jot40(name+' 발견 · '+name40(id)+' 한 개를 챙겼다.')
  speak([['앤',mode==='bag'?words:leaveLines42[d]]])
 }
 if(w.spent===3)return keep('bag')
 offer(name,[['챙기기 · '+name40(id),()=>keep('bag')],[leave+' · ✿',()=>keep('home')]])
}
const leaveLines42=['','새끼 새들이 이걸 베고 자면 하늘 꿈을 꾸겠지?','바람의 꼬리 같아! 나무에 매 놓으니 더 잘 보여.','물 마시러 오는 작은 새들도 발을 적시지 않겠지.','나무가 꼭 꽃 왕관을 쓴 것 같아.','내일도 나를 알아봐 줄까?','매슈 아저씨랑 반씩 먹으니 더 맛있어.','우리 찻잔 사이에 놓으니까 꼭 작은 해님 같아!']
const keeps42=['','어젯밤 깃털을 가져간 새가 나무에 앉아 노래했어.','어제 맨 리본 끝에 빗방울이 보석처럼 매달렸어.','징검돌에 작은 발자국이 찍혔어!','꽃고리 아래서 다이애나랑 만나면 좋겠다.','어제 딸기를 먹던 새가 또 왔어!','매슈 아저씨가 감자를 나눠 먹던 이야기를 또 하셨어.']
function note42(){
 const d=life().day,w=diary()
 if(w.hunt&&!dreaming())return '아직 못 만난 나비가 '+(3-w.hunt.seen.length)+'마리야. '+['왼쪽 꽃밭','우물가','텃밭 위쪽'][wings40.indexOf(flying40()[0])]+'부터 살펴볼까?'
 if(w.bird===1)return '파랑새가 들꽃 정원으로 갔어. 이번에도 조금 떨어져서 기다려 봐야지.'
 if(w.planting)return '나무 왼쪽이나 오른쪽의 작은 흙더미에 장미를 심어 보자.'
 if(!w.finds[d])return days42[d][3]
 if(birdSpot42())return '새들의 샘 근처에 파랑새가 있어. 조금 떨어져서 기다려 볼까?'
 if(d===1&&!w.pieces.flag&&count40('daisy')<2)return hints40[1]
 if(d===3&&w.pieces.pool)return '비가 샘을 가득 채웠네. 새들이 오면 목욕도 하겠지?'
 if(d===5&&s.novel.done>=12||d===6)return w.playDay===d?'둘이 놀던 자리가 마음에 들어. 내일은 또 무얼 해 볼까?':'다이애나와 큰 나무 아래서 만나기로 했어.'
 if(d===4&&!waiting40())return '꽃으로 모자를 꾸미니까 마음도 활짝 핀 것 같아.'
 return d===1?w.pieces.flag?'바람에 그네가 흔들려. 내일 누가 놀러 올까?':'나무 아래에 무엇부터 놓을까?':hints40[d]
}
const book42=pictureMenu41
pictureMenu41=function(title,sub,rows){
 book42(title,sub,rows)
 if(date40.includes(title))playBox.querySelector('p').textContent=note42()
 if(title==='오븐 옆에서')playBox.querySelector('p').textContent='당근 '+count40('carrot')+'/1 · 달걀 '+count40('egg')+'/1 · 파이 굽기 ✿ 한 칸'
}
function fieldArt42(add,w,age){
 if(!life().done.includes('pebble'))add(818,408,()=>prop41(12,0,3,29))
 birdArt42(add,w,age)
 const t=spot42(),d=life().day
 if(t)add(t[0],t[1],()=>{
  oval(0,0,11,3,shadow)
  if(d===1){
   c.save();c.rotate(.52+.09*Math.sin(age*3))
   for(let i=0;i<8;i++)line(0,-i*2-2,(i<4?4:7)-i*.4,-i*2-7,i%2?'#79b9c6':'#5186a2',3)
   line(-1,1,2,-22,'#fff5cf',1.6);c.restore()
  }else prop41(d===4?22:item41[days42[d][5]],0,1+Math.sin(age*2),d===2?34:26)
 })
 add(351,467,()=>{
  const a=w.finds
  if((a[1]==='home'||a[5]==='home'||w.bird===2)&&!birdSpot42()){
   const x=44+Math.sin(age)*3,y=-14-Math.max(0,Math.sin(age*4))*4
   oval(x,y,6,4,'#346381');oval(x+4,y-4,4,4,'#355671');oval(x,y+1,4,3,'#ffb373');box(x+5,y-5,1,1,'#fff');box(x+8,y-4,3,2,'#f5bd55')
  }
  if(a[2]==='home')for(let i=0;i<16;i++)box(5+i*1.5,-42+Math.sin(i*.35-age*3)*2,2,4,'#de5362')
  if(a[3]==='home')for(let i=0;i<4;i++)oval(40+i*7,10+Math.cos(i)*3,4,2,'#91a5ae')
  if(a[4]==='home')for(let i=0;i<6;i++)daisy(i*5-12,-52+Math.sin(i*.6)*6,'#ffe2ec')
 })
 if(w.finds[7]==='home')add(326,506,()=>prop41(20,0,0,17))
 if(w.planting)for(const a of soil42)add(a[0],a[1],()=>{oval(0,0,14,6,'#885432');oval(0,-2,11,4,'#bb8054');prop41(22,0,-1,19)})
 if(w.rose)add(...w.rose.xy,()=>{
  const grown=Math.min(3,1+life().day-w.rose.day+w.rose.care)
  for(let i=-grown;i<=grown;i++){
   const x=i*6,y=-11-(i%2)*3-grown*2
   line(x,0,x+1,y,'#395e35',2);oval(x-2,y+6,4,2,'#6c923b')
   daisy(x,y,i%2?'#ef6f76':'#ffa8a1')
  }
 })
}

const soil42=[[266,472,'햇살 드는 곳에 심기','soil42'],[427,505,'나무 오른쪽에 심기','soil42']]
function rose42(){
 const w=diary()
 if(!room40())return
 if(w.rose)return tend42()
 w.planting=true;save();update()
 speak([['다이애나',w.pieces.pool?'샘 가까이에 심을까? 아니면 왼쪽 햇볕 드는 데가 좋을까?':'두 군데 흙을 파 뒀어. 어느 쪽에 심을까?'],['앤','작은 꽃을 꽂아 둔 흙더미를 골라 보자.']])
}
function tend42(a){
 const w=diary(),day=life().day
 if(w.playDay===day||!room40())return
 let note,reply,thanks
 if(!w.rose){
  if(!a||!w.planting)return
  w.rose={day,xy:a.slice(0,2),care:0}
  note='다이애나와 '+(a===soil42[0]?'햇살 드는 자리':'나무 오른쪽')+'에 들장미를 심었다.'
  reply=a===soil42[0]?'여기라면 아침 햇살을 제일 먼저 만나겠어.':w.pieces.pool?'샘에 새가 오면 장미도 같이 보겠네!':'나무가 오후엔 시원한 그늘을 만들어 줄 거야.'
  thanks='내일은 꽃들이 먼저 우리를 알아보겠다!'
 }else{
  w.rose.care++
  note=rainToday()?'비에 고개 숙인 장미를 함께 묶어 주었다.':'둘이 장미 곁의 풀을 뽑아 주었다.'
  reply=rainToday()?'앤, 빗물에 줄기가 휘었어! 내가 잡을게. 네가 이 끈을 묶어 줄래?':'어머, 풀을 걷어 내니까 여기 꽃봉오리가 또 있어!'
  thanks=rainToday()?'이제 비가 아무리 내려도 둘이 붙들어 준 걸 기억할 거야.':'소풍에 제일 먼저 온 손님이네!'
 }
 delete w.planting;w.play='plant';w.playDay=day;w.visits=(w.visits||0)+1
 gatherGesture={x:s.x,y:s.y,start:elapsed,face:s.face,farm:true}
 work40(note);chime();speak([['다이애나',reply],['앤',thanks]])
}
function snack42(id){
 oval(0,0,15,6,'#884639');oval(0,-2,15,6,'#fff4d3')
 if(id==='berry'){
  for(const [x,y] of [[0,-9],[-6,-5],[6,-5]]){
   oval(x,y,4,4,'#c63336');oval(x-1,y-1,2,2,'#ff7771');box(x-2,y-4,5,2,'#709342');box(x+1,y,1,1,'#ffce73')
  }
 }else if(id)prop41(item41[id],0,2,23)
 else {oval(0,-4,11,5,'#b95928');oval(0,-6,10,4,'#f5b444');for(let i=-1;i<2;i++)line(i*4,-9,i*4+1,-5,'#fff3b3',1)}
}
function picnicLine42(id){
 const w=diary()
 if(id==='berry')return w.helped?.includes(4)?'마릴라 아주머니가 달걀 심부름 값으로 주신 딸기구나! 제일 큰 건 네 거야.':'꼭 보석 같은 딸기야. 우리 빨간 물이 들 때까지 먹자!'
 if(id==='cake')return w.baked==='살짝 그을린'?'바삭한 가장자리는 내 몫이야. 조금 탄 데가 맛있거든!':'당근 파이! 내가 제일 좋아하는 가장자리부터 먹어도 돼?'
 if(id==='orchardApple')return '사과를 가로로 잘라 봐. 씨앗이 별 모양으로 박혀 있어!'
 if(id==='potato')return '감자를 반으로 쪼개자. 두 손에 하나씩 쥐면 따뜻하겠다!'
 return '우리 단둘이서 먹으니까 꼭 비밀 잔치 같아.'
}
function paintPie42(ctx,heat){
 if(!atlas41.has(23))icon41(23)
 ctx.save();ctx.filter='brightness('+(heat>85?.72:heat<55?1.13:1)+')'
 ctx.drawImage(atlas41.get(23),54,54,252,252);ctx.restore()
}
function packPie42(quality){
 const w=diary()
 if(!has40({egg:1,carrot:1})||!room40())return
 pay40({egg:1,carrot:1});pack('cake');w.baked=quality
 work40(quality+' 당근 파이를 바구니에 담았다.')
 speak([['마릴라',quality==='살짝 그을린'?'가장자리가 조금 탔구나. 다음엔 냄새가 날 때 바로 꺼내 보렴.':'식기 전에 자르면 다 부서져. 소풍 갈 때까지 찬장에 두자꾸나.']])
}

// A visitor to the spring. Watches distance and stillness, never advances while reading.
let birdWait42=0,birdFlight42=0,birdNear42=false
const perch42=[[410,459],[218,536]]
function birdSpot42(){
 const w=diary()
 return w.pieces.pool&&!w.finished&&perch42[w.bird||0]
}
function birdArt42(add,w,age){
 const a=birdSpot42()
 if(!a)return
 const [x,y]=a
 const u=birdFlight42&&!reduced.matches?Math.min(1,(elapsed-birdFlight42)/1.65):1
 const xx=x+(410-x)*(1-u),yy=y+(459-y)*(1-u)-Math.sin(Math.PI*u)*55
 add(xx,yy+16,()=>{
  const lift=-16-Math.max(0,Math.sin(age*4))*3
  oval(0,lift,8,5,'#355b79');oval(-5,lift-5,5,5,'#4c85a7')
  oval(-3,lift+1,5,4,'#f6b651');box(-7,lift-7,2,2,'#392e30');box(-13,lift-5,4,2,'#ffa650')
  line(4,lift,12,lift-4,'#284668',3)
  oval(3,lift-2-(u<1?Math.sin(age*24)*5:0),6,3,'#7db6c4')
  if(birdWait42>.35)for(let i=0;i<Math.min(3,Math.ceil(birdWait42*1.5));i++){
   const j=i*7;oval(j,lift-14-i*3,2,1.6,'#56321f');box(j+1,lift-20-i*3,1.5,6,'#56321f')
  }
 })
}
const oldMove42=move
move=function(dt){
 const x=s.x,y=s.y
 oldMove42(dt)
 if(!s.returnTo||s.quest||dreaming()||!talk.hidden||tree41.open||playBox.open||$('offer').open||breeze40)return
 const a=birdSpot42()
 if(!a){birdWait42=0;birdNear42=false;return}
 if(elapsed-birdFlight42<1.7)return
 const gap=dist(s.x,s.y,...a)
 if(gap>93){birdNear42=false;birdWait42=0;return}
 if(!birdNear42){birdNear42=true;toast('파랑새다! 조금 떨어져서 가만히 들어 보자.')}
 if(gap<24||x!==s.x||y!==s.y){birdWait42=0;return}
 if((birdWait42+=dt)<2.35)return
 birdWait42=0;birdNear42=false
 const w=diary()
 if(!w.bird){
  w.bird=1;birdFlight42=elapsed;save();chime(720)
  toast('노랫소리가 들꽃 정원 쪽으로 멀어져…')
 }else{
  w.bird=2;pack('berry');jot40('파랑새의 노래를 따라 꽃밭에서 산딸기를 찾았다.')
  chime(910);speak([['앤','저기, 파랑새가 앉았던 자리에 산딸기가 있어! 한 알은 네 몫으로 남겨 둘게.']])
 }
}
