// Two rooms share a footprint so walking, pathfinding and taps use world units.
const oak='#764332',pine='#315d53',mahogany='#512f30',milk='#fff1c8',gold='#e7ab56'
function panel(x,y,w,h,fill,edge=mahogany){
 box(x,y,w,h,edge);box(x+2,y+2,w-4,h-4,fill)
 box(x+2,y+2,w-4,1,'#fff3b861');box(x+2,y+h-3,w-4,1,'#50283355')
}
function shelf(x,y,w){
 panel(x,y,w,7,'#b56841')
 for(let i of [x+5,x+w-12])box(i,y+7,6,5,oak)
}
function pottery(x,y,k){
 oval(x,y,7,3,mahogany);oval(x,y-5,6,7,k);box(x-4,y-14,9,5,k);box(x-5,y-14,11,2,milk);box(x-4,y-8,2,5,'#fffadf99')
}
function lamp(x,y){
 oval(x,y,9,3,oak);oval(x,y-1,7,2,gold);box(x-2,y-12,5,11,milk)
 oval(x,y-16,2,4,'#ff9031');box(x,y-17,1,5,'#fff7bd')
}
function glow(x,y,r,a){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'#fff8bb');g.addColorStop(.35,'#ffb63e');g.addColorStop(1,'#ff942400')
 c.save();c.globalCompositeOperation='screen';c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function roomWindow(x,y,day,bed){
 wrap(x,y,()=>{
 panel(-43,-68,86,68,oak)
 panel(-39,-65,78,64,day?'#99d7da':'#384561')
 if(day){
 c.save();c.beginPath();c.rect(-37,-63,74,60);c.clip()
 oval(9,-12,55,20,'#96ab55')
 box(-37,-17,75,15,'#90a54e')
 for(let i=0;i<30;i++)box(R(70)-35,-14+R(11),2,1,cream)
 c.restore()
 }else{
 for(let i=0;i<17;i++)box(R(70)-35,-58+R(33),1,1,milk)
 oval(16,-50,6,6,'#ffefb6');oval(19,-52,6,6,'#384561')
 }
 c.save();c.beginPath();c.rect(-37,-63,74,60);c.clip()
 line(-28,2,-13,-58,day?oak:'#2b3414',6);line(-23,-24,34,-55,day?oak:'#2b3414',3)
 for(let i=0;i<110;i++){
 let x=R(78)-39,y=R(43)-66
 if(!bed&&x>0)continue
 oval(x,y,5,3,pick(day?['#678c46','#acbe60','#ddd97a']:['#354358','#263848']))
 if(bed)for(let j=0;j<3;j++)oval(x+R(8)-4,y+R(7)-4,2,2,pick(day?['#ffe8d6','#fff8e9','#ffc3ab']:['#b29ca8','#877993']))
 }
 c.restore()
 for(let i of [-13,12])box(i,-64,3,62,day?milk:'#93604a')
 box(-38,-34,77,3,day?milk:'#93604a')
 if(!bed)for(let side of [-1,1]){
 for(let j=0;j<63;j++){
 const w=13+Math.round(6*Math.cos(j*.08)),a=side===1?45-w:-45
 box(a,-65+j,w,1,'#b75b43');box(a+2,-65+j,3,1,'#ffb790');box(a+w-4,-65+j,3,1,cream)
 if(j%8===0)box(a,-65+j,w,1,'#fcd7ad')
 }}
 shelf(-47,-2,94)
 })
}
function roomBase(bed,day){
 let before=seed;seed=4147
 let img=make(400,254,0,0,()=>{
 panel(9,6,382,238,'#562e2c','#35232a')
 box(15,11,370,225,bed?(day?'#f7e5bd':'#a89799'):day?'#f4bd77':'#be794c')
 for(let i=0;i<38;i++)box(16+i*10,12,1,92,'#794a3d19')
 if(!bed)for(let y=19;y<88;y+=13)for(let x=19;x<380;x+=14){
 box(x,y,1,5,'#86413750');box(x-2,y+2,5,1,'#86413750')
 }
 for(let y=108;y<236;y+=11){
 box(15,y,370,11,bed&&!day?'#6e5256':'#96553b')
 for(let x=15-(y%3)*23;x<385;x+=82){
 const l=Math.max(15,x),r=Math.min(x+81,385)
 box(l,y,r-l,10,pick(bed&&!day?['#956d64','#865e5c','#966f63']:['#c68350','#d6915c','#ca814f']))
 box(l,y,r-l,1,'#ffda9355')
 for(let i=0;i<8;i++)box(l+R(Math.max(2,r-l-12)),y+R(8)+1,5+R(7),1,'#61312d26')
 }}
 panel(14,89,372,20,oak)
 for(let i=17;i<385;i+=8)box(i,92,2,16,'#a45e3a')
 box(15,89,370,2,gold)
 for(let x of [13,378])panel(x,8,9,231,oak)
 box(10,6,380,6,mahogany);box(10,239,380,7,mahogany)
 roomWindow(bed?181:242,80,day,bed)
 if(day){
 for(let j=0;j<118;j++){
 let x=(bed?144:205)+j*.6
 box(x,108+j,84,1,'#fff4ac37')
 for(let a of [24,51])box(x+a,108+j,3,1,'#8e63322b')
 }}
 if(bed){
 for(let i=0;i<12;i++)oval(194,169,53-i*4,29-i*2,['#784243','#c57a5a','#e0af79','#66857a'][i%4])
 // Patchwork and spindle bed
 oval(311,151,48,13,shadow)
 panel(274,56,75,63,'#a15e3d')
 panel(278,74,68,79,milk)
 for(let x of [274,344]){box(x,55,6,62,oak);oval(x+2,54,4,4,gold)}
 panel(284,77,54,17,'#fff3cc','#d3a472')
 const cloth=['#d67663','#759994','#ffcd88','#fff0c9','#a55e58']
 for(let j=0;j<5;j++)for(let i=0;i<6;i++){
 let x=279+i*11,y=98+j*10
 box(x,y,11,10,cloth[(i+j*3)%5]);box(x+4,y+4,3,3,cream)
 }
 panel(274,143,75,12,'#a5633e')
 for(let x of [274,344])box(x,137,5,25,oak)
 panel(230,100,32,25,'#a16545');shelf(227,96,38);if(!day)lamp(246,94)
 panel(45,31,49,48,'#846454');panel(50,36,39,38,day?'#a1c7c2':'#53596a')
 line(55,64,77,42,'#fffce658',2)
 panel(34,91,75,34,'#a46440');shelf(31,88,81)
 oval(68,89,19,6,'#62898a');oval(68,87,17,5,milk);oval(68,87,14,3,'#8ebdc0')
 pottery(96,86,'#e1ceac')
 // Yellow chair
 panel(40,156,28,34,'#cf9640')
 for(let x of [43,63])box(x,184,4,16,oak)
 panel(38,177,32,12,'#ffcd68')
 }else{
 // Stove, copper kettle, hot coals
 panel(44,10,20,65,'#4f4040');panel(27,68,66,61,'#494047')
 panel(34,82,51,31,'#702f28')
 for(let i=0;i<34;i++)oval(39+R(41),106-R(12),2,3,pick(['#e55d30','#ffba3c','#f58538']))
 for(let x=36;x<85;x+=7)box(x,82,2,29,'#392930')
 panel(22,64,76,9,'#67504b')
 oval(73,57,12,10,mahogany);oval(73,57,10,8,'#bd6338');box(65,53,4,7,'#ffd58c')
 line(66,55,56,48,oak,3);box(67,46,13,3,oak)
 for(let i=0;i<2;i++){shelf(107,42+i*31,74);for(let j=0;j<4;j++)pottery(117+j*17,40+i*31,pick([milk,'#bd6944','#608a80']))}
 panel(103,92,90,34,'#b56e43');shelf(100,86,96)
 oval(147,85,26,8,mahogany);oval(147,84,23,6,'#65918c');oval(147,83,19,4,'#bde5db')
 panel(238,70,19,14,'#c46140')
 for(let i=0;i<21;i++){let x=R(28)+232,y=R(14)+51;line(247,70,x,y,'#3b6645');oval(x,y,4,3,'#578649');if(i%2)flower(x,y-2,'#ff6453')}
 panel(311,30,52,79,'#422e31')
 for(let j=0;j<9;j++){box(313,38+j*8,48,7,'#754338');box(312,40+j*8,49,2,'#d79051')}
 panel(305,106,64,8,oak)
 oval(225,185,67,14,shadow)
 for(let x of [172,275])box(x,165,6,30,oak)
 panel(166,135,119,46,'#d99359');box(169,139,113,36,'#f8d598')
 for(let i=0;i<12;i++)box(170+9*i,139,2,36,'#c3564552')
 for(let x of [187,230,266]){
 oval(x,155,12,7,'#906452');oval(x,154,11,6,'#fff8d0');oval(x,154,8,4,'#d3aa6d')
 }
 oval(211,147,11,6,'#ab5f32');box(207,142,2,6,cream);box(213,142,2,6,cream)
 if(!day)lamp(244,162)
 }
 panel(82,227,52,19,oak)
 for(let i=0;i<4;i++)box(86,230+i*4,44,1,gold)
 })
 seed=before;return img
}
function marilla(left){
 if(cast.length)return paintedPerson(2,left?3:1,0)
 c.save();if(left)c.scale(-1,1)
 oval(0,0,14,4,shadow)
 for(let j=0;j<32;j++){
 let w=6+Math.floor(j/5)
 box(-w,j-33,2*w+1,1,dark);box(1-w,j-33,w,1,pine);box(0,j-33,w,1,'#819380')
 if(j>12)box(2,j-33,w-2,1,'#ecd6ab')
 }
 oval(-2,-40,10,11,dark);oval(2,-40,8,9,'#efbd8b')
 oval(-3,-46,9,6,'#6c493f');oval(-12,-49,6,6,dark);oval(-13,-50,4,4,'#926354')
 box(-9,-44,6,8,'#6c493f');box(5,-41,2,3,dark);box(4,-43,4,1,dark);box(8,-38,4,2,'#efbd8b')
 box(5,-34,3,1,'#9c5942');box(1,-31,6,3,milk);box(-6,-27,5,16,'#436c63');box(-5,-12,4,4,'#e5ae82')
 c.restore()
}
const roomPics=[roomBase(false,false),roomBase(true,false),roomBase(false,true),roomBase(true,true)]
const morning=()=>s.visitDone?(s.settled?life().time<3:s.newHome>=3):s.home>=5
const upstairs=()=>s.room===2
const doorstep=[1973,586,'초록지붕집 들어가기']
const story=[
 doorstep,
 [96,157,'마릴라에게 다가가기',[
 ['마릴라','매슈 오라버니, 저 아이는 누구예요? 남자아이는 어디 있어요?'],
 ['매슈','역에는 이 아이뿐이었어. 혼자 두고 올 수는 없잖니.'],
 ['앤','그럼 절 원하지 않으시는 거예요? 제가 여자아이라서요? 늘 그랬어요. 아무도 절 원하지 않았어요!']]],
 [249,218,'식탁 곁에 앉기',[
 ['이야기','앤은 의자에 털썩 앉아 식탁에 두 팔을 포개고 얼굴을 묻었어요. 난로 앞의 두 사람은 서로를 바라봤습니다.'],
 ['마릴라','자, 울지 말고. 네 이름은 뭐니?'],
 ['앤','코딜리아라고 불러 주시겠어요? 제 진짜 이름은 앤 셜리예요. 하지만 잠깐만 여기 있을 거라면……'],
 ['?','name'],
 ['마릴라','앤은 참 좋은 이름이다. 네 이름을 부끄러워하지 마라.'],
 ['앤','그럼 끝에 꼭 e를 붙여 주세요. 전 이름을 들으면 글자가 보이거든요. Anne이 훨씬 멋져요.'],
 ['마릴라','그런데 왜 한 숟갈도 안 드니?'],
 ['앤','절망의 구렁텅이에 빠져서요. 아주머니는 그럴 때도 저녁이 넘어가세요?'],
 ['마릴라','그런 구렁텅이에 빠져 본 적이 없으니 모르겠구나.'],
 ['앤','그럼 상상해 보신 적은요? 목에 커다란 덩어리가 꽉 걸려 있는 기분이에요.'],
 ['매슈','아무래도 아이가 지친 모양이야. 마릴라, 그만 재우지 그래.']]],
 [336,126,'동쪽 방으로 올라가기',[['마릴라','오늘 밤은 동쪽 방에서 자렴. 촛불은 내가 끄러 오마.']]],
 [310,174,'잠자리에 들기',[
 ['앤','오늘은 좋은 밤일 수가 없는걸요. 제 평생 가장 나쁜 밤이에요.'],
 ['아래층에서 · 마릴라','오라버니, 여자아이가 우리한테 무슨 도움이 되겠어요?'],
 ['아래층에서 · 매슈','글쎄다. 우리가 저 아이한테 도움이 될 수도 있지 않겠니?'],
 ['이야기','마릴라는 내일 스펜서 부인에게 가 보기로 했어요. 위층의 작은 베개는 밤이 깊도록 젖어 있었습니다.']]],
 [181,121,'창문을 활짝 열기',[
 ['앤','저것 좀 봐! 하얀 꽃이 가지마다 눈처럼 쌓였어. 창문으로 손을 내밀면 닿을 것 같아.'],
 ['앤','저 아래 시냇물도 있네! 방금은 여기서 영영 살게 됐다고 상상했어. 정말 나를 원하셨던 것처럼.'],
 ['앤','어젯밤엔 아무것도 안 보였는데…… 아침이 있다는 건 참 좋은 일이야.'],
 ['문밖에서 · 마릴라','앤, 벌써 일어났어야지. 옷을 입고 세수한 다음에 아래층으로 내려오너라.']]],
 [68,137,'세숫대야에서 씻기',[['앤','오늘 떠나야 할지도 몰라. 그래도 지금 창가에 핀 꽃은 얼마든지 볼 수 있잖아.']]],
 [108,219,'부엌으로 내려가기',[['이야기','어젯밤과 같은 식탁에 아침 햇살이 내려앉았습니다. 앤은 식사를 마치자 소매를 걷었어요.']]],
 [146,138,'아침 설거지하기'],
 [244,119,'창가의 꽃과 인사하기',[
 ['마릴라','점심때까지 밖에 나가 놀아도 좋다.'],
 ['앤','안 나갈래요. 나무와 꽃을 전부 사랑하게 되면 어떻게 작별하겠어요?'],
 ['앤','이 꽃은 이름이 뭐예요?'],
 ['마릴라','사과 향이 나는 제라늄이야.'],
 ['앤','그런 이름 말고요. 그냥 여자라고만 불리면 아주머니도 섭섭하시잖아요. 제가 보니라고 불러도 되죠?'],
 ['앤','동쪽 방 창밖의 벚나무는 벌써 이름이 있어요. 눈의 여왕이에요. 하얀 꽃 드레스를 입었으니까요.']]],
 [108,219,'점심 뒤 현관으로',[
 ['이야기','점심이 지나자 매슈가 밤색 암말에 마차를 매었어요. 마릴라와 앤은 스펜서 부인을 만나러 갈 참이었지요.'],
 ['마릴라','앤, 짐을 챙겨서 마차로 오너라.']]]
]
const extras=[
 [63,141,'난로','따뜻한 자리','불빛이 벽에 춤추는 것 좀 봐요. 저 불꽃들에게도 이야기가 있을 거예요.'],
 [246,123,'창가의 화분','사과 향기','잎을 살짝 스치기만 해도 사과 냄새가 나네.'],
 [109,166,'노란 의자','노란 의자','아침마다 여기에 앉아 신발 끈을 묶는다면 얼마나 좋을까?'],
 [195,192,'둥근 깔개','빙글빙글 감긴 천','낡은 천들이 손을 잡고 원을 만들었어요. 어디서부터 시작한 걸까요?']
]
const roomExits=[[108,220,'마당으로'],[336,125,'동쪽 방으로'],[108,220,'부엌으로']]
function places(){
 if(s.visitDone&&!s.settled)return []
 if(s.settled&&upstairs())return [...extras.slice(2),roomExits[2],...myRoom()]
 if(!s.room)return s.home===11&&!s.shoreDone?[doorstep,departure]:[doorstep]
 const list=upstairs()?extras.slice(2):s.home===9?[extras[0]]:extras.slice(0,2)
 if(s.home===11)list.push(...(upstairs()?[roomExits[2],story[5]]:roomExits.slice(0,2)))
 return list
}
function roomsClear(x,y){
 if(x<32||x>368||y<118||y>224)return false
 const furniture=upstairs()?[[28,98,116,131],[221,80,269,132],[268,75,356,168],[92,125,123,149]]:
 [[20,80,96,137],[97,80,368,127],[168,151,325,204],[227,204,269,213],
    [329,167,353,185],...(morning()?[]:[[117,151,142,164]])]
 return !furniture.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b)
}
function enter(room,x,y,dir=2){
 stop();Object.assign(s,{room,x,y,face:dir});resize();update();save()
}
function objective(){
 if(s.parked)return s.parked
 if(s.visitDone)return s.settled?null:hearth[s.newHome]
 if(s.home===11&&!s.room&&!s.shoreDone)return departure
 return s.stage<6?events[s.stage]:!s.room?doorstep:story[s.home]
}
function houseUpdate(ready=false){
 let goal=objective(),list=places()
 if(s.home===11&&!s.room&&s.shoreDone)goal=null
 if(s.room)label('place',upstairs()?'동쪽 방':'초록지붕집 부엌')
 const near=t=>t===departure?ready:t&&dist(s.x,s.y,t[0],t[1])<27
 focus=list.includes(pending)&&near(pending)?pending:near(goal)?goal:list.find(near)
 if(!s.room&&!focus)focus=finds.find((f,i)=>canDiscover(i)&&dist(s.x,s.y,...f)<39)
 label('goal',goal?(near(goal)?'◆':'→↘↓↙←↖↑↗'[(Math.round(Math.atan2(goal[1]-s.y,goal[0]-s.x)*4/pi)+8)%8])+'  '+goal[2]:'자유 탐험　·　수첩 '+(s.seen.length+s.keeps.length)+' / 9')
 go.hidden=!focus||!talk.hidden
 if(!go.hidden){label('go',focus[2]+'　›');$('help').hidden=true}
}
let blossom=0
function homeAction(){
 if(s.visitDone&&!s.settled)return hearthAction()
 if(personal.includes(focus))return rememberRoom(focus)
 const t=focus
 if(t===departure)return leaveYard()
 if(t===doorstep){
 if(!s.home)s.home=1
 enter(1,108,207);if(s.home===1)toast('제3장　마릴라의 놀라움')
 return
 }
 if(roomExits.includes(t)){
 if(t===roomExits[0])enter(0,1973,593,0)
 if(t===roomExits[1])enter(2,110,202)
 if(t===roomExits[2])enter(1,333,139,0)
 return
 }
 if(extras.includes(t)){
 const n=extras.indexOf(t)
 speak([['앤의 상상　·　'+t[3],t[4]]],()=>{
 if(!s.keeps.includes(n)){s.keeps.push(n);toast('수첩에 남겼어요　·　'+t[3])}
 });return
 }
 if(s.home===11&&t===story[5]){blossom=elapsed+7;speak([['앤','좋은 아침, 눈의 여왕!']]);return}
 const n=s.home
 s.face=n===1?1:n===7||n===10?0:2
 if(n===8){speak([['앤','접시는 제가 닦아도 될까요?'],['마릴라','제대로 할 줄 아니? 뜨거운 물을 넉넉히 써야 한다.']],wash);return}
 if(n===5)blossom=elapsed+10
 speak(t[3],()=>{
 s.home++
 if(n===2)toast('Anne　·　끝에 e가 붙는 이름')
 if(n===3)enter(2,107,211)
 if(n===4){enter(2,300,181,3);toast('제4장　초록지붕집의 아침')}
 if(n===7)enter(1,333,142,0)
 if(n===9)toast('눈의 여왕과 보니　·　수첩에 남겼어요')
 if(n===10)enter(0,1973,593,0)
 })
}
// Paint the near edge of the furniture over the back aisle using the room artwork.
function tableFront(day){
 c.save()
 c.beginPath()
 const edge=[[172,163],[172,114],[186,111],[188,134],[199,118],
  [208,118],[215,111],[222,108],[231,113],[232,118],
  [242,118],[243,101],[246,101],[247,118],[257,118],
  [253,105],[269,99],[280,106],[272,117],[298,118],
  [309,134],[311,110],[324,114],[324,164]]
 for(const [x,y] of edge)c.lineTo(x,y)
 c.closePath();c.clip()
 stamp(roomPics[day?2:0],0,0)
 c.restore()
}
function houseDraw(){
 const day=morning(),bed=upstairs()
 let x=vw>400?(400-vw)/2:edgePan(s.x-vw*.5,400-vw,vw)
 let y=vh>254?(254-vh)*.48:edgePan(s.y-vh*.6,254-vh,vh)
 if(!talk.hidden){
  // Reframe only when a conversation partner would be outside the shot.
  if(!bed&&vw<400){
   const partner=day?341:130
   const low=Math.max(0,Math.max(s.x,partner)+20-vw)
   const high=Math.min(400-vw,Math.min(s.x,partner)-20)
   if(low<=high)x=cap(x,low,high)
  }
  y=Math.max(y,Math.max(bed?0:177,s.y)-safeFoot(vh))
 }
 trackCamera('room'+s.room,x,y)
 c=view;box(0,0,vw,vh,day?'#33584c':'#242636')
 for(let x=0;x<vw;x+=20)for(let y=0;y<vh;y+=20)box(x+(y%40?0:10),y,2,2,'#ffd99812')
 if(vh>425){
 c.save()
 c.textAlign='center';c.font='12px Book';c.fillStyle='#ffdb93'
 c.fillText(s.visitDone?(s.settled?'초록지붕집　·　'+hours[life().time]:'제'+chapter()+'장　'+titles[chapter()-1]):day?'제4장　초록지붕집의 아침':'제3장　마릴라의 놀라움',vw/2,-camY-31)
 box(vw/2-38,-camY-19,76,1,'#ebc38487')
 c.fillStyle='#ffefcd';c.font='10px Book'
 c.fillText(s.visitDone?(bed?'눈의 여왕이 지키는 방':'보니가 있는 창가'):bed?(day?'벚꽃이 닿을 듯 가까운 창':'낯선 방에서의 첫날밤'):(day?'아침 햇살과 사과 향기':'세 사람 몫의 저녁'),vw/2,285-camY)
 c.restore()
 }
 c.save();c.translate(-camX,-camY)
 stamp(roomPics[(bed?1:0)+(day?2:0)],0,0)
 if(!day){glow(bed?66:244,bed?78:104,57,.34+Math.sin(elapsed*5)*.05);if(!bed)glow(47,115,57,.36)}
 if(day)for(let i=0;i<30;i++){
 let x=(bed?151:214)+i*11%84+Math.cos(elapsed+i)*5,y=38+(i*53+elapsed*8)%147
 box(x,y,1,1,'#ffface')
 }
 const people=[[s.x,s.y,()=>person(true,s.face,moving?phase:0)]]
 if(bed&&s.newHome<=2)people.push([227,174,()=>idleAdult(true,s.x<227?3:1)])
 if(!bed){
 people.push(day?[341,177,()=>idleAdult(true,s.x<341?3:1)]:[130,151,()=>idleAdult(true,s.x<130?3:1)])
 if(!day)people.push([341,177,()=>idleAdult(false,3)])
 }
 people.sort((a,b)=>a[1]-b[1])
 for(const [x,y,f] of people){oval(x,y,12,4,shadow);if(x===s.x&&y===s.y)drawAnne();else wrap(x,y,f)}
 if(!bed&&s.y<=151)tableFront(day)
 if(bed&&blossom>elapsed){
 glow(181,50,118,.24)
 for(let i=0;i<54;i++){
 let t=(i*31+elapsed*23)%188
 box(175+Math.sin(i)*30+Math.cos(i*10+elapsed)*t*.47,40+t,3,2,i%2?'#fff7ea':'#ffd4c9')
 }}
 if(talk.hidden){
 const goal=objective()
 if(goal&&focus!==goal)marker(goal[0],goal[1]-(s.home===1?67:38),false)
 for(const f of places())if(focus!==f&&(!personal.includes(f)||!s.nest?.includes(f[3]))&&(roomExits.includes(f)||!s.keeps.includes(extras.indexOf(f))))marker(f[0],f[1]-22,true)
 }else{
 const speaker=$('who').textContent
 const a=bed&&s.newHome<=2&&speaker.includes("마릴라")?[227,174]:!bed&&(speaker==='❀　마릴라'?(day?[341,177]:[130,151]):speaker==='❀　매슈'&&!day?[341,177]:null)
 const [x,y]=a||[s.x,s.y],bubbleY=y-(a?80:67)
 if(a||speaker.includes('앤'))bubble(x,bubbleY)
 }
 c.restore()
}
const dishes=$('dishes'),plate=$('plate'),washCtx=plate.getContext('2d',{willReadFrequently:true})
let rinseJob
function wash(replay=false,round=1){
 stop()
 rinseJob={replay,round,step:0,pointer:null}
 dishes.querySelector('h1').textContent='아침 설거지　'+round+' / 3'
 const g=washCtx
 g.clearRect(0,0,400,400)
 g.save()
 // Thin berry preserve, toast crumbs and two streaks of butter.
 function smear(x,y,a,w,h,colors){
  g.save();g.translate(x,y);g.rotate(a);g.scale(w/100,h/40)
  const shade=g.createLinearGradient(0,0,100,30)
  colors.forEach((v,i)=>shade.addColorStop(i/(colors.length-1),v))
  g.fillStyle=shade
  g.fill(new Path2D('M0 23 Q6 15 12 16 Q27 3 48 7 C73 0 96 9 99 13 Q67 7 44 17 Q82 9 94 18 C76 16 62 22 43 30 L20 38 Q8 43 0 32Z'))
  g.strokeStyle='#fff5d67d';g.lineWidth=2
  g.stroke(new Path2D('M6 26 Q20 14 47 12 M8 32 L21 25 M34 24 Q56 17 77 17'))
  g.restore()
 }
 const berry=['#a33029','#c14833ee','#de5e4370','#ffaf7850']
 g.translate(200,200);g.rotate([0,0,1.95,-1.35][round]);g.translate(-200,-200)
 if(round>=2){
  smear(163,85,.15,116,48,['#99502e','#c27a31bd','#d692448c'])
  smear(87,219,.61,93,51,berry)
 }
 if(round===3){
  g.save();g.lineWidth=12;g.strokeStyle='#98511da1';g.lineCap='round'
  g.beginPath();g.arc(200,200,119,-1.08,1.49);g.stroke();g.restore()
 }
 smear(99,143,-.26,117,58,berry);smear(164,251,.07,97,40,berry)
 smear(246,162,.59,74,36,['#be761eb0','#e7aa28a8','#ffd96655'])
 for(const [x,y,r] of [[135,217,8],[149,227,4],[127,235,3],[179,204,5],[230,148,4],[254,238,7],[227,232,3],[260,224,4],[196,153,3]]){
  g.save();g.translate(x,y);g.rotate(x);g.scale(r,r)
  const crumb=new Path2D('M-1 0L-.6 -.8L0 -.65L.6 -1L1 .2L.4 .55L-.1 1L-.9 .5Z')
  g.fillStyle='#98511e';g.fill(crumb);g.translate(0,-.2);g.scale(.87,.88)
  g.fillStyle='#da923c';g.fill(crumb);g.fillStyle='#ffdb8f';g.fillRect(-.6,-.3,.6,.6)
  g.restore()
 }
 g.restore()
 rinseJob.total=residue()
 if(round===3){
  const crust=sheet(400,400),ink=crust.getContext('2d')
  ink.strokeStyle='#a35929c9';ink.lineWidth=16;ink.lineCap='round'
  ink.beginPath();ink.arc(200,200,113,.82,2.46);ink.stroke()
  plate.style.background='center/100% no-repeat url('+crust.toDataURL()+')'
  rinseJob.crust=crust
 }else plate.style.background=''
 dishes.dataset.step='0';$('cloth').hidden=true
 label('washNote',['','잼과 빵 부스러기를 문질러 닦아요.','가장자리의 버터 자국도 닦아 봐요.','말라붙은 자국은 물에 불려야 해요.'][round])
 label('washStep','행주로 닦기');label('pass',replay?'수첩으로':'건너뛰기')
 $('washStep').disabled=false
 if(!dishes.open)dishes.showModal()
}
function residue(){
 const px=washCtx.getImageData(0,0,400,400).data
 let sum=0
 for(let i=3;i<px.length;i+=4)sum+=px[i]
 return sum
}
function clothStroke(x,y){
 const job=rinseJob,g=washCtx
 const rag=$('cloth')
 rag.hidden=false;rag.style.left=x/4+'%';rag.style.top=y/4+'%'
 g.save();g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineWidth=[0,70,58,52][job.round]
 g.beginPath();g.moveTo(job.x??x,job.y??y);g.lineTo(x+.02,y);g.stroke();g.restore()
 job.x=x;job.y=y
 const remaining=residue()/job.total
 if(remaining<[0,.055,.038,.025][job.round]){
  if(job.round===3&&!job.soaked){
   g.clearRect(0,0,400,400)
   plate.style.background=''
   g.drawImage(job.crust,0,0)
   job.total=residue();job.step=4;rag.hidden=true
   label('washNote','굳은 자국에 따뜻한 물을 부어요.')
   label('washStep','물에 불리기')
   return
  }
  g.clearRect(0,0,400,400)
  job.step=1;dishes.dataset.step='1';rag.hidden=true
  label('washNote','잼이 다 닦였어요. 맑은 물로 헹궈 볼까요?')
  label('washStep','물로 헹구기')
 }else label('washNote',(job.soaked?'불린 자국':job.round===3?'잼과 버터':'접시')+' · '+Math.floor(100*(1-remaining))+'% 닦았어요'+(remaining<.18?'　조금만 더!':''))
}
function washAt(e){
 const r=plate.getBoundingClientRect()
 return [(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*400/r.height]
}
plate.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||rinseJob.step===3)return
 const j=rinseJob
 j.pointer=e.pointerId;j.x=j.y=null;j.start=j.step
 plate.setPointerCapture(e.pointerId)
 if(!j.step)clothStroke(...washAt(e))
}
plate.onpointermove=e=>{
 const j=rinseJob
 if(j.pointer===e.pointerId&&!j.step)clothStroke(...washAt(e))
}
plate.onpointerup=e=>{
 const j=rinseJob
 if(j.pointer!==e.pointerId)return
 j.pointer=null;$('cloth').hidden=true
 if(j.step&&j.start===j.step)washAction()
}
plate.onpointercancel=()=>{rinseJob.pointer=null;$('cloth').hidden=true}
function washAction(){
 const j=rinseJob
 if(!j.step){
  // Keyboard and tap alternative to dragging.
  const px=washCtx.getImageData(0,0,400,400).data
  let i=3
  for(let k=3;k<px.length;k+=4)if(px[k]>px[i])i=k
  j.x=j.y=null
  clothStroke((i>>2)%400,Math.floor(i/1600))
  setTimeout(()=>{if(j===rinseJob&&j.pointer===null)$('cloth').hidden=true},230)
  return
 }
 if(j.step===3)return
 if(j.step===4){
  j.step=3;dishes.dataset.step='rinse';$('washStep').disabled=true
  label('washNote','따뜻한 물에 자국이 풀려요.')
  setTimeout(()=>{
   if(!dishes.open||j!==rinseJob)return
   j.step=0;j.soaked=true;j.pointer=null;j.x=j.y=null
   dishes.dataset.step='0';$('washStep').disabled=false
   label('washNote','불어난 자국을 따라 닦아 봐요.');label('washStep','행주로 닦기')
  },reduced.matches?60:1050)
  return
 }
 const rinse=j.step===1
 j.step=3;$('washStep').disabled=true
 if(s.effects)chime(rinse?540:730)
 dishes.dataset.step=rinse?'rinse':'rack'
 label('washNote',rinse?'맑은 물이 꽃무늬 위를 흘러요.':'햇살에 접시가 반짝여요.')
 setTimeout(()=>{
  if(!dishes.open||j!==rinseJob)return
  if(!rinse)return j.round<3?wash(j.replay,j.round+1):washed(true)
  $('washStep').disabled=false;j.step=2;dishes.dataset.step='2'
  label('washNote','접시를 건조대에 올려놓아요.')
  label('washStep','건조대에 놓기')
 },reduced.matches?60:rinse?1000:800)
}
dishes.oncancel=e=>{e.preventDefault();washed(false)}
$('washStep').onclick=washAction
dishes.onkeydown=e=>{
 if(e.code==='Space'&&e.target!==$('pass')){e.preventDefault();if(!e.repeat)washAction()}
}
function washed(clean){
 dishes.close()
 if(rinseJob.replay){openMap();switchPage('entries');return}
 s.home=9;save()
 speak([['마릴라',clean?'접시에 햇살이 다 비치네. 참 야무지게 닦았구나, 앤.':'다 씻은 접시는 이쪽에 두렴.'],['앤','아주머니, 저 창가에 있는 꽃 말이에요……']])
}
$('pass').onclick=()=>washed(false)
