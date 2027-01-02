'use strict'
const inTown=()=>s.quest?!!s.quest.road:farmReady()&&!s.room&&!s.returnTo
const townBook=()=>s.town??={names:{},seen:{},visits:{},talked:{},courage:0}
for(const [id,point] of Object.entries(hamlet))point.id=id
function enterTownAt(x,y,dir=0){
 stop();hush();delete s.returnTo
 Object.assign(s,{room:0,x,y,face:dir})
 walkVillage(0)
 if(!townClear(x,y)){s.x=1740;s.y=493}
 resize();update();save()
}
function enterTown(id){
 if(!farmReady()||s.quest)return
 if(s.life)delete s.life.together
 const [x,y]=hamlet[id]
 enterTownAt(x,y+28)
 if(!townBook().visits[id])toast('지도를 누르면 길을 골라 걸어갈 수 있어요')
}
function storyPlace(a){
 const n=s.quest?.n??laneChapter(),m=a[3]
 if([18,29,32,34,35,36,37,38].includes(n))return null
 if(m===2)return n===10?'rachel':n===22?'church':n===29?null:'barry'
 if(m===8)return ({9:'home',12:'barry',15:'birch',17:'bridge',19:'barry',20:'wood',23:'barry',24:'spring',26:'birch',27:'meadow',29:'home',30:'bridge',31:'birch',32:'post',33:'meadow',36:'home',38:'birch'})[n]||'meadow'
 if(m===5)return n===25?'store':'barry'
 if(m===6)return n===33||n===36?null:'school'
 if(m===11)return n===10&&a[0]>500?'home':'rachel'
 return ['school','wharf',null,'wood','church',null,null,null,null,'home','home'][m]
}
function roadTo(place,x,y){
 s.quest.road=place;enterTownAt(x,y,1)
 toast('제'+s.quest.n+'장 · '+hamlet[place][2]+'까지 걸어가요')
}
function arriveStory(){
 delete s.quest.road;spawnStep()
}
const walkNames={
 bridge:['저 물살을 봐. 해가 비치니까 작은 물고기들이 은빛 바늘로 변했어.','은바늘 여울','작은 배들의 길'],
 birch:['나무껍질이 종이처럼 하얘. 바람이 불면 온 숲이 편지를 쓰는 것 같아.','편지 쓰는 숲','하얀 요정 길'],
 meadow:['풀잎 끝마다 맺힌 이슬을 한 줄로 꿰면 목걸이가 되겠지?','진주 들판','토끼의 무도회'],
 willow:['잔가지가 물에 닿을 때마다 동그라미가 하나씩 생겨.','초록 커튼','버드나무 거울'],
 spring:['목이 마른 나무요정이 내려와 찻잔에 한 모금 담아 갈지도 몰라.','요정의 찻잔','속삭이는 샘'],
 wharf:['저 물빛을 내 방 창문에 조금만 가져갈 수 있으면 좋겠어.','별빛 물결','노을 주머니']
}
function localName(id){
 return townBook().names[id]||(id==='wood'&&s.novel?.done>=20?'유령의 숲':hamlet[id][2])
}
const lanes=[
 {actor:16,from:10,way:[[1110,708],[1110,766],[970,689],[881,600],[700,565],[692,490]],words:['우편을 받으러 가는 길이란다. 네가 나보다 먼저 큰길에 나왔구나.','저 언덕으로 지나가는 마차는 우리 집 창에서 다 보인단다.']},
 {actor:0,from:12,way:[[1140,301],[1140,350],[1053,373],[965,353],[887,300],[770,282],[641,268],[552,311],[496,374],[411,351],[320,365],[320,305]],words:['앤! 가방은 잠시 내려두고 저 버드나무까지 달려 볼까?','오늘은 내가 길에 이름을 붙여 볼래. 네가 먼저 웃으면 안 돼!']},
 {actor:1,from:15,way:[[320,305],[320,365],[259,427],[339,533],[446,604],[565,592],[700,565],[761,667],[771,727]],words:['학교 종이 여기까지 들리네.','호수에서 바람이 불어와. 모자를 조심해.']},
 {actor:2,from:15,way:[[692,490],[692,565],[565,592],[446,604],[339,533],[259,427],[320,365],[320,305]],words:['가게에서 편지지를 골랐어. 네가 좋아하는 제비꽃 무늬야.','새로 빌린 책은 창가에 두었어. 내일 바꿔 읽자.']},
 {actor:5,from:21,way:[[295,746],[295,830],[430,768],[514,655],[565,592],[700,565],[692,490]],words:['산책하는 길이니? 나도 잠깐 햇볕을 쬐러 나왔단다.','요즘 가장 궁금한 게 뭐니? 다음번 차 마실 때 들려주렴.']},
 {actor:18,from:8,way:[[2000,406],[2000,455],[1890,496],[1740,493],[1648,502],[1580,554],[1585,635],[1520,728],[1452,777],[1330,777],[1110,766],[1110,708]],words:['저기, 앤. 해 질 무렵엔 이 길을 걸어 보렴.','이 꽃들 좀 봐라. 어제는 죄다 봉오리였는데.']},
 {actor:10,from:8,way:[[320,305],[320,365],[411,351],[496,374],[538,464],[565,592],[700,565],[761,667],[771,727]],words:['학교에 가려면 저 샘에서 왼쪽으로 돌아가면 돼.','호수 쪽 길은 비가 온 다음 날이 제일 예뻐.']}
]
const locals=lanes.map(({actor,way},j)=>{
 const a=[...way[0],castNames[actor]+((castNames[actor].charCodeAt(castNames[actor].length-1)-44032)%28?'과':'와')+' 이야기'];a.actor=actor;a.j=j
 a.lengths=way.slice(1).map(([x,y],i)=>dist(x,y,...way[i]))
 a.span=a.lengths.reduce((n,m)=>n+m,0)
 return a
})
function villagers(){
 const n=s.quest?Math.min(s.quest.n-1,s.novel.done):s.novel?.done||8
 return locals.filter(a=>n>=lanes[a.j].from&&!(a.actor===18&&(s.quest?.n>=37||(!s.quest&&n>=37)))&&!(a.actor===0&&n>=16&&n<18)&&!(life().time===3&&a.actor!==18&&!(a.actor===0&&s.life?.together)))
}
function walkVillage(dt){
 const l=life()
 roadside(dt)
 for(const a of villagers()){
  if(passingCall?.t===a||pending===a||(!talk.hidden&&focus===a)){a.moving=false;continue}
  if(a.actor===0&&!s.quest){
   if(l.together){followFriend(a,dt,l.together);continue}
   if(a.waiting&&dist(a[0],a[1],s.x,s.y)<Math.max(vw,vh)*.6){a.moving=false;continue}
   a.waiting=false
  }
  const {way}=lanes[a.j]
  // Select a position on the route at entry. Keep a conversation partner still on approach.
  const speed=[21,37,39,31,20,26,35][a.j]
  const crossing=a.span/speed,cycle=2*crossing+24
  a.time=dt&&a.time!=null?(a.time+dt)%cycle:((s.quest?elapsed:l.seconds)+a.j*13+l.day*4)%cycle
  const t=a.time,turn=crossing+12
  const u=cap(t<turn?(t-6)/crossing:(cycle-6-t)/crossing,0,1)
  let left=u*a.span,k=0
  while(k<a.lengths.length-1&&left>a.lengths[k])left-=a.lengths[k++]
  const [x,y]=way[k],[b,d]=way[k+1],f=left/a.lengths[k]
  const oldX=a[0],oldY=a[1]
  a[0]=x+f*(b-x);a[1]=y+f*(d-y)
  a.left=(b<x)!==(t>turn);a.moving=u>0&&u<1;a.distance=u*a.span
  if(dt&&a.actor===18)adultMove(a,oldX,oldY,a[0],a[1],dt)
 }
}
function townUI(){
 const q=s.quest,goal=q&&hamlet[q.road]
 const crowd=villagers()
 const near=t=>dist(s.x,s.y,t[0],t[1])<(t.actor!=null?40:34)
 const all=[...Object.values(hamlet),...[activeFind()].filter(Boolean),...crowd,...wildflowers('town')]
 focus=pending&&all.includes(pending)&&near(pending)?pending:goal&&near(goal)?goal:all.find(t=>near(t)&&!(t.actor===0&&s.life?.together))
 const closest=Object.values(hamlet).reduce((a,b)=>dist(s.x,s.y,...a)<dist(s.x,s.y,...b)?a:b)
 const name=localName(closest.id)
 label('place',dist(s.x,s.y,...closest)<145?name:'에이번리')
 if(q){
  if(focus!==goal&&focus?.id)focus=null
  label('timeName','제'+q.n+'장');$('timeLeft').hidden=true
  label('goal','→↘↓↙←↖↑↗'[(Math.round(Math.atan2(goal[1]-s.y,goal[0]-s.x)*4/pi)+8)%8]+' '+goal[2])
 }else{
  label('goal',path.length&&pending?.id?'산책 · '+localName(pending.id):'')
 }
 go.hidden=!focus||!talk.hidden
 if(!go.hidden){
  const caption=focus===hamlet.school&&teacherHere()?'스테이시 선생님':!q&&s.arc?.study&&['spring','meadow'].includes(focus.id)?'가만히 들여다보기':['wild','seasonal'].includes(focus[3])?focus[2]:focus===goal?'이야기 계속':focus.actor!=null?(focus.actor===10&&(s.novel?.done||8)<15?'마을 아이와 이야기':focus[2]):({home:'집에 들어가기',farm:'농장으로',store:'잡화점 둘러보기'})[focus.id]||localName(focus.id)
  label('go',caption+'　›')
 }
 syncLook()
}
function townTarget(x,y){
 const obj=activeFind()
 if(obj&&dist(x,y,obj[0],obj[1]-8)<19)return obj
 if(!s.quest&&life().together&&townBook().walks?.mail&&dist(x,y,742,763)<26)return hamlet.wharf
 const site=siteAt(x,y);if(site)return hamlet[site]
 const bloom=flowerHit('town',x,y)
 if(bloom)return bloom
 const p=villagers().find(a=>Math.abs(a[0]-x)<21&&y>a[1]-77&&y<a[1]+9)
 if(teacherHere()&&Math.abs(x-286)<20&&y>261&&y<341)return hamlet.school
 if(p)return p
 return Object.values(hamlet).find((t,i)=>Math.abs(t[0]-x)<(i<6||['post','forge','station','hotel'].includes(t.id)?70:31)&&y>t[1]-(i<6||['post','forge','station','hotel'].includes(t.id)?132:66)&&y<t[1]+22)
}
function greetLocal(t,alone=false){
 passingCall=null
 if(!s.quest&&meetNeighbour(t))return
 if(t.actor===0&&!s.quest&&!alone){
  if(life().together)return offer('다이애나와 나란히',[
   ...trailRows().filter(([name])=>['비밀 우체국','꽃관 두 개'].includes(name)).map(([name,,fn])=>[name==='비밀 우체국'&&ramble().mail?'답장 찾으러 가기':name,fn]),
   ['이곳 이야기',()=>speak([['다이애나',friendComment()]])],
   ['다음에 또 만나',()=>{t.waiting=true;delete life().together;speak([['다이애나','난 여기서 조금 더 머물다 갈게. 내일 또 보자, 앤!']])}]])
  return offer('다이애나',[
   ['같이 산책할래?',()=>{
    life().together={x:t[0],y:t[1],route:[[s.x,s.y]]}
    speak([['다이애나',walkInvite()]])
   }],
   ['잠깐 이야기하기',()=>greetLocal(t,true)]])
 }
 if(t.actor===1&&(s.novel?.done||8)<38)return speak([['앤의 마음','길버트가 모자를 살짝 들었다. 나도 고개를 끄덕일까 하다가 그만 시선을 돌렸다.']])
 const book=townBook(),n=t.actor,id=n+'-'+life().day
 const who=n===10&&!(s.novel?.done>=15)?'마을 아이':castNames[n],alias=Object.values(book.names).at(-1)
 const line=book.talked[id]?['다음에 또 보자.','먼저 갈게. 길에서 또 만나!','오늘은 정말 자주 마주치는구나.'][n%3]:
 n===0&&alias?'네가 이름 붙인 ‘'+alias+'’에 이번엔 나도 데려가 줘.':
 n===0&&s.novel.choices[12]==='책 나눠 읽기'?'우리 번갈아 읽던 책 기억나? 오늘은 내가 먼저 읽을게.':
 n===18&&alias?'그래, ‘'+alias+'’라…… 네가 부르니 제법 그럴듯하구나.':lanes[t.j].words[(life().day+t.j)%2]
 s.face=t[0]<s.x?3:1
 speak([[who,line]],()=>{book.talked[id]=true})
}
function nameWalk(id){
 const [line,a,b]=walkNames[id],book=townBook()
 const recordName=name=>{
  book.names[id]=name
  life().log.unshift(life().day+'일째 · '+hamlet[id][2]+'에 ‘'+name+'’이라는 이름을 붙였다.')
  life().log.length=Math.min(24,life().log.length);save();update()
  if(life().together)speak([['다이애나','‘'+name+'’이라니! 내일부터 우리 둘 사이에선 꼭 그렇게 부르자.']])
  else toast('지도에 남겼어요 · '+name)
 }
 const custom=()=>{
  springPanel('이곳을 뭐라고 부를까?',hamlet[id][2],[])
  const form=document.createElement('form')
  form.innerHTML='<input aria-label="장소 이름" maxlength="12" required placeholder="나만의 이름"><button>지도에 쓰기</button>'
  $('springOpts').before(form)
  form.onsubmit=e=>{e.preventDefault();const v=form.firstChild.value.trim();if(v){playBox.close();recordName(v)}}
  form.firstChild.focus()
 }
 const sky=weather(life().day)
 const phrase=sky==='비'?'빗방울이 나뭇잎을 건드릴 때마다 다른 소리가 나.':life().time===3?'어둠 속에선 귀가 눈보다 먼저 이 길을 알아봐.':sky==='꽃바람'?'꽃잎 하나가 내 손바닥에 살며시 내려앉았어.':line
 speak([['앤',phrase]],()=>offer(book.names[id]||'나만의 이름을 붙여 볼까?',[[a,()=>recordName(a)],[b,()=>recordName(b)],['직접 짓기',custom]]))
}
function whisperWood(){
 const book=townBook(),l=life()
 const cases=[['저 위에서 둥근 눈 두 개가 깜박여. 후우, 후우……','부엉이'],['내 치맛자락을 누가 잡았어. 소매에 가시가 걸리네.','가시덤불'],['가만히 있던 나뭇잎들이 한꺼번에 뒤집혔어!','바람']]
 const [clue,answer]=cases[(l.day+l.time)%3]
 if(book.wood===l.day+'-'+l.time)return speak([['앤','아까 그 소리네. 이젠 무섭지 않아.']])
 offer(clue,cases.map(([,word])=>[word,()=>{
  if(answer!==word)return speak([['앤','잠깐, 무슨 소리인지 조금 더 들어 볼까?']],whisperWood)
  book.wood=l.day+'-'+l.time;book.courage++;speak([['앤','아하, '+answer+'! 나도 참, 상상이 두 발보다 먼저 달려가 버렸네.']])
 }]))
}
function townAction(){
 const t=focus
 if(!t)return
 stop()
 if(urgent()&&t.id!==s.quest.road)return toast('지금은 '+hamlet[s.quest.road][2]+'에 가야 해.')
 if(t[3]==='seasonal')return seasonalChoice(t)
 if(t[3]==='wild')return pickDaisy(t)
 if(t.actor!=null)return greetLocal(t)
 const id=t.id
 if(id===s.quest?.road)return arriveStory()
 const book=townBook();book.visits[id]=life().day;save()
 if(neighbourhood(id))return
 if(!s.quest&&id==='home')return enter(1,108,207)
 if(!s.quest&&id==='farm')return enterFarm()
 if(walkNames[id])return nameWalk(id)
 if(id==='wood')return whisperWood()
 if(id==='store')return villageShop()
 if(id==='post')return villagePost()
 if(id==='square')return townMap()
 if(id==='station'&&!s.quest)return revisitStation()
 const sayings={
  home:'마릴라가 창문을 열었네. 여기서도 갓 구운 빵 냄새가 나.',farm:'저쪽 헛간에선 건초 냄새가 나. 잘 말린 햇볕 같은 냄새야.',
  forge:'땅, 땅! 망치 소리가 꼭 말이 걸어가는 박자 같아. 헛간에 있는 암말한테 들려주고 싶어.',
  station:'저 지붕널에 앉아 있을 땐 밤이 와도 아무도 안 오면 어쩌나 했는데. 이젠 날 기다리는 집이 있어.',
  hotel:'매슈 아저씨는 내 가방을 들어 주겠다고 하셨지. 손잡이가 쑥 빠질까 봐 내가 꼭 붙들고 있었는데.',
  avenue:'그날은 말 한마디만 해도 저 하얀 지붕이 눈처럼 쏟아질 것 같았어.',
  newbridge:'저 창가에 있던 개일까? 그날도 마차 뒤를 졸졸 쫓아왔는데.',
  lakeBridge:'그날 다리 한가운데서 눈을 번쩍 떴지. 다리가 무너진다면 그 광경을 놓칠 순 없잖아!',
  school:'빈 교실 창문 너머로 칠판이 보여. 오늘은 무슨 이야기가 적힐까?',
  church:'종소리가 멎은 뒤에도 바람이 그 뒷부분을 조금씩 들려주는 것 같아.',
  rachel:'창가의 뜨개질 바늘이 잠깐 멈췄어. 분명 날 보셨을 거야.',
  barry:(s.novel?.done||8)>=12?'다이애나의 창이야. 다음엔 촛불로 신호를 보내 볼까?':'저기 사는 아이랑 언젠가 친구가 될 수 있을까?'
 }
 speak([['앤',sayings[id]]])
}
function revisitStation(){
 const b=townBook(),l=life()
 const onBench=()=>{
  const lines=[['앤','저기 지붕널 더미가 그대로야. 그날은 누가 날 데리러 올지 몰라서 모퉁이만 바라봤어.']]
  if(l.together)lines.push(['다이애나','그날 우리 둘이 알았더라면 내가 여기 앉아서 같이 기다려 줬을 텐데.'],['앤','지금이라도 조금만 나란히 앉아 있자. 그때의 나한테 보여 주고 싶어.'])
  else lines.push(['앤','그때 저기 앉아 있던 애한테 귀띔해 주고 싶어. 조금만 기다려. 네 방 창문까지 꽃가지가 닿는 집이 생길 거야.'])
  speak(lines,()=>{
   if(!b.platform){
    b.platform=true
    l.log.unshift(l.day+'일째 · 다시 찾은 브라이트 리버 역. 이번에는 돌아갈 집이 있다.')
    l.log.length=Math.min(l.log.length,24)
   }
  })
 }
 const blossom=()=>speak([['앤',s.spring?.bookmark?'수첩에 끼워 둔 꽃과 꼭 닮았네. 처음 여길 떠날 때 함께 데려간 꽃 말이야.':'아무도 오지 않으면 저 산벚나무에서 자려고 했지. 달이 뜨면 하얀 궁전 같을 거라고 생각했거든.']])
 springPanel('브라이트 리버 역','처음엔 여기서 집을 기다렸지.',[
  ['지붕널에 앉아 보기',l.together?'다이애나와 나란히':'그날 저녁을 떠올리며',onBench],
  ['산벚나무 바라보기','',blossom],
  ['초록지붕집까지 걷기','꽃길과 나무다리를 지나서',()=>approach(hamlet.home)]
 ])
}
function villageShop(){
 const l=life(),b=townBook()
 if(b.ribbons>=3)return speak([['앤','벤치마다 꽃이 피었어. 이제 어디 앉아도 꽃향기가 나겠지?']])
 if(b.ribbonDay===l.day)return speak([['앤','나무에 묶을 리본은 충분해. 내일은 어떤 색이 들어올까?']])
 springPanel('잡화점 앞 교환대','수확한 작물 하나와 리본을 바꾸면 마을 벤치에 꽃장식을 달 수 있어요.',[
 ...varieties.filter(([,id])=>l.bag[id]).map(([name,id])=>[name+' 한 개','꽃장식으로 바꾸기',()=>{
  if(!l.bag[id]||b.ribbonDay===l.day)return
  l.bag[id]--;b.ribbonDay=l.day;b.ribbons=(b.ribbons||0)+1;save();toast('벤치에 꽃을 달았어요 · '+Math.min(3,b.ribbons)+'곳')
 }]),['돌아가기','텃밭에서 기른 작물을 가져오세요',()=>{}]])
}

function townDraw(){
 villageGround()
 const px=edgePan(s.x+west-vw*.5,mapWidth-vw,vw)-west,py=edgePan(s.y-safeFoot(vh*.55),mapHeight-vh,vh)
 trackCamera('avonlea',px,py)
 c=view;c.save();c.translate(-camX,-camY);paintQuarter()
 paintObservationSites()
 seasonalArt()
 const group=villagers(),masks=[[s.x,s.y,45],...group.map(([x,y])=>[x,y,38])]
 const visible=valleyLayers.filter(o=>o.x>camX-150&&o.x<camX+vw+150&&o.y>=camY-10&&o.y<camY+vh+235)
 const b=townBook()
 if(b.walks?.notes.window)visible.push({x:1110,y:705,img:cutBouquet(),ax:31,ay:38,small:true})
 ;[[622,659],[891,698],[1866,769]].slice(0,b.ribbons||0).forEach(([x,y])=>{
  const img=cutBouquet()
  stamp(img,x-30,y-31)
 })
 for(let i=0;i<42;i++){
  const x=772+Math.sin(i*7)*171,y=865+Math.cos(i*17)*104
  if(lakeRadius(x,y)<.9&&Math.sin(elapsed*2+i)>.55){box(x-3,y,7,1,'#fff6cd');box(x,y-3,1,7,'#ffffea')}
 }
 if(s.y>690)roadBreeze(west,south)
 for(const [x,y] of wildflowers('town'))visible.push({x,y,daisy:true})
 if(teacherHere())visible.push({x:286,y:336,a:stacyAtGate})
 for(const a of group)visible.push({x:a[0],y:a[1],a})
 visible.push({x:s.x,y:s.y,anne:true})
 visible.sort((a,b)=>a.y-b.y)
 for(const o of visible){
  if(o.daisy)fieldDaisies(o.x,o.y)
  else if(o.anne){oval(s.x,s.y,11,4,shadow);drawAnne()}
  else if(o.a){
   const a=o.a,x=a[0],y=a[1],dir=talk.hidden&&a.moving?(a.left?3:1):(x>s.x?3:1)
   oval(x,y,12,4,shadow)
   if(a.actor===18)wrap(x,y,()=>drawWalker(a,0,0,false,dir,true))
   else walkFriend(a,x,y,dir)
   if(!talk.hidden&&($('who').textContent.includes(castNames[a.actor])||focus===a&&!$('who').textContent.includes('앤')))bubble(x,y-78)
  }else if(o.small)stamp(o.img,o.x-o.ax,o.y-o.ay)
  else{
   scenery(dressedLayer(o),masks)
   if(o.house34&&o.x===hamlet.home[0]&&o.y===hamlet.home[1]-10&&quarter()===3&&!reduced.matches){
    for(let i=0;i<7;i++){
     const k=(elapsed*.22+i/7)%1
     c.save();c.globalAlpha=.49*(1-k)
     oval(o.x-72+16*k+3*Math.sin(k*7+elapsed),o.y-190-k*43,3+8*k,3+4*k,'#fff9ed')
     c.restore()
    }
   }
  }
 }
 if(!talk.hidden&&$('who').textContent.includes('앤'))bubble(s.x,s.y-anneHeight()-11)
 const hour=life().time
 box(camX,camY,vw,vh,['#ffdc8911','#fff6cb09','#e3663835','#17204599'][hour])
 if(quarter()!==3&&hour<2&&!rainToday()&&!reduced.matches){
  for(let j=0;j<44;j++){
   const left=90+(239*j)%1970+20*Math.sin(elapsed*.8+j),top=204+j*127%722+9*Math.sin(elapsed*1.7+j*2)
   if(Math.abs(left-s.x)>vw||Math.abs(top-s.y)>vh||valleyWater(left,top))continue
   const flutter=1.6+Math.cos(elapsed*11+j)
   for(const k of [-1,1])oval(left+k*flutter,top,flutter,2,j%2?'#fff6ce':'#ffb5a3')
   box(left,top,1,3,'#70472a')
  }
 }
 if(hour>=2){
  for(const [x,y] of valleyLamps)glow(x,y,54,.8)
  for(const [x,y] of Object.values(hamlet).slice(0,6))glow(x,y-48,45,.4)
  for(let i=0;i<90;i++)glow((i*89)%2160,200+i*51%745+Math.sin(i+elapsed)*5,5,.55+.34*Math.sin(elapsed*2+i))
 }
 if(quarter()===3){
  box(camX,camY,vw,vh,'#b7d5f733')
  if(rainToday())drawWeather()
 }else if(s.quest||quarter()!==2||weather(life().day)!=='꽃바람')drawWeather()
 if(path.length){
  for(let i=0;i<path.length;i+=4)oval(path[i][0],path[i][1],2,1,'#fff9bdcc')
  oval(...path[0],5,3,cream)
 }
 walkEffects();drawFieldResult()
 const dst=s.quest?.road
 if(dst&&talk.hidden)marker(hamlet[dst][0],hamlet[dst][1]-34,false)
 c.restore()
}
let benchArt
function cutBouquet(){return benchArt??=cutArt('gardenGifts',[10,101,477,322],62,38)}
function townMap(){
 if(!talk.hidden)return
 villageGround()
 const q=s.quest,book=townBook()
 springPanel('에이번리',q?'제'+q.n+'장 · '+hamlet[q.road][2]+'에서 이어져요':'가고 싶은 곳을 누르면 앤이 걸어가요.',[])
 playBox.className='villageMap'
 playBox.querySelector('small').textContent='내가 붙인 이름 '+Object.keys(book.names).length+'　·　숲에서 찾은 소리 '+book.courage
 const canvasMap=document.createElement('canvas'),ctx=canvasMap.getContext('2d')
 const ids=['home','barry','school','church','rachel','store','farm','post','forge','wharf','wood','birch','meadow','spring','willow','bridge','hollow','square','station','hotel','avenue','newbridge','lakeBridge']
 let crop,targets
 function paintMap(rail){
  crop=rail?[-west,760,1810,800]:[-west,0,mapWidth,mapHeight]
  const [left,top,width,height]=crop
  canvasMap.width=width/2;canvasMap.height=height/2
  ctx.scale(.5,.5);ctx.translate(-left,-top)
  ctx.drawImage(valleyLand,-west,0)
  for(const o of valleyLayers)ctx.drawImage(o.img,o.x-o.ax,o.y-o.ay)
  targets=[]
  ctx.save()
  ctx.strokeStyle='#fff8bd';ctx.lineWidth=8;ctx.lineCap='round';ctx.setLineDash([5,18])
  ctx.beginPath()
  for(const [x,y] of road.slice(1,11))ctx.lineTo(x-west,y+south)
  ctx.stroke();ctx.restore()
  const labels=new Set(rail?ids.slice(18):['school','home','barry','store','church','wharf','rachel','farm','station','avenue','lakeBridge',q?.road])
  for(const id of rail?ids.slice(18):ids){
   const [x,base]=hamlet[id]
   const y=base+(rail&&id==='newbridge'?153:0)
   ctx.fillStyle=q?.road===id?'#872f24':'#153d35e8'
   if(labels.has(id)){
    const text=({school:'학교',home:'초록지붕집',barry:'배리네',store:'잡화점',church:'교회',wharf:'호수',rachel:'린드네',farm:'농장',station:'기차역',hotel:'호텔',avenue:'꽃길',lakeBridge:'나무다리'})[id]||localName(id)
    ctx.font=rail?'bold 66px Menu':'bold 59px Menu';ctx.textAlign='center'
    const w=Math.min(310,ctx.measureText(text).width+46)
    const cx=cap(x,w/2-west,valleyW-w/2)
    targets.push([cx-w/2,y-8,w,83,hamlet[id]])
    ctx.beginPath();ctx.roundRect(cx-w/2,y-8,w,83,24);ctx.fill()
    ctx.fillStyle='#fff6d6';ctx.fillText(text,cx,y+55,w-18)
   }else{ctx.beginPath();ctx.arc(x,y,14,0,2*pi);ctx.fill()}
  }
  ctx.beginPath();ctx.arc(s.x,s.y-61,24,0,2*pi);ctx.fillStyle='#e94e32';ctx.fill();ctx.lineWidth=8;ctx.strokeStyle='white';ctx.stroke()
 }
 const options=$('springOpts')
 options.before(canvasMap)
 function walk(t){playBox.close();approach(t)}
 canvasMap.onclick=e=>{
  const r=canvasMap.getBoundingClientRect(),x=(e.clientX-r.left)*crop[2]/r.width+crop[0],y=(e.clientY-r.top)*crop[3]/r.height+crop[1]
  const hit=targets.find(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h)
  if(hit)return walk(hit[4])
  const t=Object.values(hamlet).sort((a,b)=>dist(x,y,...a)-dist(x,y,...b))[0]
  if(dist(x,y,...t)<110)return walk(t)
  playBox.close();stop();navigate(x,y)
 }
 function button(text,fn){
  const item=document.createElement('button');item.textContent=text;item.onclick=()=>{playBox.close();fn()};options.append(item)
 }
 if(q){
  button('걸어가기 · '+localName(q.road),()=>approach(hamlet[q.road]))
  button('이동 생략',arriveStory)
  button('저장하고 쉬기',storyPause)
  if(!urgent())button('자유 생활로',()=>exitChapter(false))
 }else{
  button('내 하루',dayBook)
  button('여행 수첩',()=>openMap(true))
  if(life().together)button('다이애나와 대화',()=>greetLocal(locals[1]))
 }
 const tabs=document.createElement('div');tabs.className='townTabs'
 options.before(tabs)
 const count=options.children.length
 function choose(k){
  paintMap(k===2)
  while(options.children.length>count)options.lastChild.remove()
  const group=k===0?ids.slice(0,9):k===1?ids.slice(9,18):ids.slice(18).reverse()
  if(k===2&&s.y>970){group.reverse();group.push('home')}
  for(const id of group)button(localName(id),()=>approach(hamlet[id]))
  Array.from(tabs.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(k===j)))
  options.scrollTop=0
 }
 for(const [i,name] of ['집과 마을','산책길','기차역 길'].entries()){
  const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);tabs.append(b)
 }
 choose(s.y>970?2:0)
}

const walkingFriends=new Map()
function walkFriend(a,x,y,dir){
 if(a.actor<4&&schoolYear()>=29){
  const step=a.moving&&talk.hidden&&!reduced.matches?Math.floor(a.distance/11)%4:0
  return olderFriend(a.actor,x,y,dir===3,step)
 }
 const row={16:0,0:1,2:2,10:3}[a.actor]
 if(row==null||!a.moving||!talk.hidden||reduced.matches)return villageActor(a.actor,x,y,dir)
 const img=$('villageWalk'),k=Math.floor(a.distance/10)%4,key=row*4+k
 if(!walkingFriends.has(key)){
  const h=row===0?71:row===3?61:56
  const size=img.naturalWidth/4,dh=img.naturalHeight/4
  const tile=cutArt('villageWalk',[k*size+size*.09,row*dh+2,size*.87,dh-4],Math.round(h*1.74),h*2)
  walkingFriends.set(key,tile)
 }
 const tile=walkingFriends.get(key)
 wrap(x,y,()=>{
  if(dir===3)c.scale(-1,1)
  const scale=a.actor<4?friendHeight(a.actor)/56:a.actor===10?1+.18*cap((schoolYear()-15)/16,0,1):1
  c.scale(scale,scale)
  c.drawImage(tile,-tile.width/4,-tile.height/2+1,tile.width/2,tile.height/2)
 })
}

function followFriend(a,dt,friend){
 const trail=friend.route,last=trail.at(-1)
 if(!last||dist(last[0],last[1],s.x,s.y)>4)trail.push([s.x,s.y])
 let budget=dt*cap(45+trail.length*5,55,180)
 const x=friend.x,y=friend.y
 while(trail.length&&budget>0){
  const [u,v]=trail[0],d=dist(friend.x,friend.y,u,v)
  if(trail.length<10&&dist(friend.x,friend.y,s.x,s.y)<34)break
  if(d<=budget){friend.x=u;friend.y=v;trail.shift();budget-=d}
  else{friend.x+=(u-friend.x)*budget/d;friend.y+=(v-friend.y)*budget/d;budget=0}
 }
 a[0]=friend.x;a[1]=friend.y
 const step=dist(x,y,a[0],a[1])
 if(Math.abs(a[0]-x)>.01)a.left=a[0]<x
 a.distance=(a.distance||0)+step;a.moving=step>.05
}
function friendComment(){
 const nearest=Object.keys(hamlet).sort((a,b)=>dist(s.x,s.y,...hamlet[a])-dist(s.x,s.y,...hamlet[b]))[0]
 const name=townBook().names[nearest]
 if(name)return '‘'+name+'’에 오면 다른 날보다 시간이 천천히 갔으면 좋겠어.'
 if(rainToday())return '네 쪽 어깨가 젖잖아. 이리 좀 더 붙어, 앤.'
 return ({station:'앤, 네가 그 기차를 타지 않았으면 우린 어디에서 처음 만났을까?',avenue:'머리에 꽃잎이 내려앉았어. 가만있어 봐, 하나 더 떨어진다!',lakeBridge:'저기 보이는 게 우리 집이야. 앤, 네가 처음 저 창문을 볼 때 난 뭘 하고 있었을까?',home:'저 위에 네 창문이 보여. 오늘 밤엔 내가 먼저 촛불을 켤게.',wood:'저 그림자 좀 봐. 우리 둘이 꼭 한 사람처럼 보이지 않아?',barry:'엄마가 안에서 부르실까 봐 발소리도 살금살금 내게 돼.',school:'학교에 갈 때는 제일 빠른 길로, 집에 갈 때는 제일 먼 길로 가자.',wharf:'나중에 할머니가 되어서도 우리 이 호숫가에 나란히 앉아 있을까?',store:'저기 파란 리본이 예쁘다. 넌 무슨 색을 고를 거야?'})[nearest]||'이 길을 혼자 걸을 땐 이렇게 짧지 않았는데. 조금만 더 걷다 갈까?'
}

// Postcards are in-world memories. Recipients and replies live only in this save.
function villagePost(){
 const b=townBook(),l=life(),mail=b.letter
 if(mail){
  if(mail.to==='다이애나'&&[16,17].includes(s.novel?.done))return speak([['앤','배리 부인이 허락하실 때까지 편지도 기다려야겠지.']])
  if(mail.day===l.day)return speak([['앤','내일이면 편지가 닿겠지? 상상 속에선 벌써 세 번이나 답장을 받았어.']])
  const reply=mail.to==='다이애나'?'네가 말한 ‘'+mail.name+'’에 간다면 내가 먼저 도착해도 꼭 기다릴게. 우리 둘이 함께 봐야 더 예쁠 테니까.':
   mail.to==='매슈'?'네 엽서를 마구간에 놔두었다. ‘'+mail.name+'’을 지날 때마다 네가 생각나겠구나.': 
   '‘'+mail.name+'’이라니, 처음엔 웃었단다. 그런데 오늘은 나도 모르게 그 이름으로 부르고 있더구나.'
  return speak([[mail.to+'의 답장',reply]],()=>{
   l.log.unshift(l.day+'일째 · '+mail.to+'의 답장 — '+reply)
   l.log.length=Math.min(l.log.length,24)
   delete b.letter
  })
 }
 const names=Object.values(b.names)
 if(!names.length)return speak([['앤','마을에서 제일 예쁜 곳에 이름을 지어 주고 엽서에 써서 보내야지. 호숫가부터 가 볼까?']])
 const people=['마릴라']
 if((s.novel?.done||8)<37)people.push('매슈')
 if(s.novel?.done>=12&&![16,17].includes(s.novel.done))people.unshift('다이애나')
 springPanel('우체국의 그림엽서','내가 이름 붙인 곳을 누구에게 소개할까?',people.map(to=>[to,'엽서 쓰기',()=>{
  springPanel(to+'에게','어느 곳을 그려 보낼까?',names.map(name=>[name,'내일 답장이 와요',()=>{
   b.letter={to,name,day:l.day};save();toast('엽서를 부쳤어요 · 내일 내 하루에서 답장 읽기')
  }]))
 }]))
}
