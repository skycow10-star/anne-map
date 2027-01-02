'use strict'
const stacyAtGate=Object.assign([286,336],{actor:6})
function teacherHere(){
 const n=s.novel?.done
 return !s.quest&&n>=24&&n<=31
}
function storyPause(){
 save()
 springPanel('잠깐 쉬어 가기',stored?'제'+s.quest.n+'장 · '+episode()[2]+'에서 다시 만나요.':'이 창을 열어 둔 동안에는 시간이 흐르지 않아요.',[['계속 걷기','지금 자리에서 이어 가기',()=>{}]])
}
const subjects=[
 ['물이 돌을 감싸는 모양','돌은 꼼짝도 않는데 물이 동그랗게 안아 주네.','돌 뒤에서 두 물결이 다시 만나는 것도 보았니?','네, 아주 멀리 돌아서 온 두 친구처럼요.'],
 ['물 밑의 뒤집힌 하늘','어머, 하늘이 내 발밑에도 있었잖아!','구름이 부서졌다가 다시 이어져요. 어떻게 그 순간을 찾았나요?','손을 가만히 두었더니 하늘이 다시 내려왔어요.'],
 ['바람이 지나가는 순서','먼저 인사한 풀잎이 옆 친구에게 바람을 전해 줘.','보이지 않는 바람을 어떻게 그렸니?','토끼풀이 고개를 숙이는 순서대로 따라 그렸어요.'],
 ['풀잎에 매달린 이슬','저 작은 유리구슬 속에 언덕이 통째로 들어갔어!','작은 물방울 속에 집까지 그렸구나!','이슬 한 방울이면 어디든 집을 데려갈 수 있겠어요.']
]
function folio(){
 const a=season().a
 if(!a.sheets){
  const i=subjects.findIndex(x=>x[0]===a.study)
  a.sheets=i<0?[]:[{i,day:life().day}]
 }
 return a
}
const classOpen=()=>season().next>=25&&season().next<=32&&!season().a.kept.lesson
function paper(type){
 if(looking)leaveLook()
 stop();hush()
 const d=playBox
 d.onpointerdown=d.onclick=null
 d.className='nb '+type
 d.replaceChildren()
 d.setAttribute('aria-label',type==='outdoors'?'자연 관찰':type==='today'?'내 하루':'관찰 공책')
 if(!d.open)d.showModal()
 d.scrollTop=0
 d.addEventListener('close',()=>{if(!d.open)d.removeAttribute('aria-label')},{once:true})
 return d
}
function leaf(tag,parent,cls,value){
 const e=document.createElement(tag)
 if(cls)e.className=cls
 if(value!=null)e.textContent=value
 parent.append(e);return e
}
function nbButton(p,cls,label,fn){
 const b=leaf('button',p,cls,label)
 b.onclick=()=>{playBox.close();fn?.()}
 return b
}
function closeLeaf(d,fn){
 const b=nbButton(d,'leafClose','×',fn);b.setAttribute('aria-label','닫기')
}
function miniature(el,id){
 const i=leaf('span',el,'mini '+id)
 i.style.backgroundImage='url("'+get('landscapes').src+'")'
 return i
}
function dayBook(tab=0){
 if(!Number.isInteger(tab))tab=0
 const d=paper('today'),a=folio(),l=life(),h=leaf('header',d,'leafHead')
 miniature(h,l.day%2?'meadow':'spring')
 leaf('small',h,'',season().label+'   ·   '+weather(l.day))
 leaf('h2',h,'',l.day+'일째  '+hours[l.time]+'  '+farmClock())
 closeLeaf(d)
 const nav=leaf('nav',d,'leafNav')
 ;['내 하루','생활','기록'].forEach((name,i)=>{
  const b=nbButton(nav,i===tab?'chosen':'',name,()=>dayBook(i))
  b.setAttribute('aria-pressed',String(i===tab))
 })
 const list=leaf('div',d,'leafList');list.id='springOpts'
 const row=([name,detail,fn],cls='')=>{
  const b=nbButton(list,'leafRow '+cls,'',fn)
  leaf('strong',b,'',name);leaf('small',b,'',detail)
  return b
 }
 const opts=dayOptions(),story=laneEntry(),map=opts.find(x=>['에이번리 지도','마을 산책'].includes(x[0]))
 const sleep=opts.find(x=>x[0]==='잠자기'),mail=opts.find(x=>x[0]==='도착한 답장')
 const activity=calendarRows(),submitted=a.kept.lesson,study=classOpen()
 const read=['관찰 공책',a.sheets.length?'그림 '+a.sheets.length+'장 · 다시 펼치기':'샘과 언덕에 그려 둔 이야기',()=>bookPage()]
 if(!tab){
  if(study){
   if(!a.study)row(['교문 앞에서','스테이시 선생님 만나기',()=>schoolWalk('school')],'highlight')
   else if(a.study==='blank')row(['관찰 공책','나무요정의 샘과 토끼풀 언덕 중 고르기',()=>bookPage()],'highlight')
   else row(['선생님께 보여 드리기',a.study+' · 학교로 걷기',()=>schoolWalk('school')],'highlight')
  }else if(mail)row(mail,'highlight')
  else if(activity.length)row(activity.shift(),'highlight')
  else if(l.plan&&!l.plan.complete)row(opts.find(x=>x[0]==='이어서 하기'),'highlight')
  else leaf('p',list,'leafThought','“'+season().hint+'”')
  if(a.study&&(a.study!=='blank'||!study))row(read)
  if(mail&&study)row(mail)
  if(a.study&&study)story[0]='제'+season().next+'장 '+(s.novel?.resume?'이어서':'먼저 시작하기')
  row(story)
  row(map)
  if(!s.quest)row(['마을을 걷다가',trailRows()[0]?.[1]||'산책의 추억',trailBook])
  if(activity.length)row(['기억할 일',activity.map(x=>x[0]).join(' · '),()=>dayBook(2)])
  row(sleep,'sleepRow')
 }else if(tab===1){
  for(const x of opts)if(x!==mail&&x!==map&&x!==sleep&&!['앤의 일기','작은 소망'].includes(x[0]))row(x)
 }else{
  if(a.study)row(read)
  if(mail)row(mail)
  if(!s.quest)row(['마을을 걷다가',trailRows()[0]?.[1]||'산책의 추억',trailBook])
  for(const x of [...activity,...opts.filter(x=>['앤의 일기','작은 소망'].includes(x[0]))])row(x)
  if(s.novel?.done>8)row(['지나온 길','읽은 장 다시 걷기',chapterShelf])
 }
}
function submitPage(){
 const a=folio(),i=subjects.findIndex(x=>x[0]===a.study)
 if(i<0)return
 const [title,,question,answer]=subjects[i]
 rememberDay('lesson');a.taught=i;save()
 speak([['스테이시 선생님','‘'+title+'’이라. '+question],['앤',answer],['스테이시 선생님','이 그림은 꼭 간직하렴. 언젠가 네가 누군가에게 보여 줄 날이 올 거야.']])
}
function studyDrawing(section,i){
 const image=leaf('div',section,'pencil')
 image.style.backgroundImage='url("'+get('pageArt').src+'")'
 image.style.backgroundPosition=(i%2?'right':'left')+' '+(i>1?'bottom':'top')
 image.setAttribute('role','img')
 image.setAttribute('aria-label',subjects[i][0])
}
function bookPage(idx){
 const a=folio(),pages=a.sheets,at=idx??Math.max(0,pages.length-1),page=pages[at]
 const d=paper('notepaper')
 closeLeaf(d)
 const head=leaf('header',d,'')
 leaf('small',head,'',page?page.day+'일째  ·  '+(page.i<2?'나무요정의 샘':'토끼풀 언덕'):'스테이시 선생님의 숙제')
 leaf('h2',head,'','앤의 관찰 공책')
 const section=leaf('section',d,'pageContent')
 if(page){
  const [title,line]=subjects[page.i]
  studyDrawing(section,page.i)
  leaf('h3',section,'',title)
  leaf('p',section,'',line)
  const nav=leaf('nav',section,'turns')
  if(pages.length>1)nbButton(nav,'','‹',()=>bookPage((at+pages.length-1)%pages.length)).ariaLabel='앞 그림'
  leaf('span',nav,'',(at+1)+' / '+pages.length+(a.taught===page.i?'   ·   선생님과 함께 본 그림':''))
  if(pages.length>1)nbButton(nav,'','›',()=>bookPage((at+1)%pages.length)).ariaLabel='뒤 그림'
 }else leaf('p',section,'','오늘은 어디에서 잠깐 걸음을 멈출까?')
 const side=leaf('section',d,'pageChoices')
 if(page&&classOpen())nbButton(side,'inkButton','이 그림을 들고 학교로',()=>{
  a.study=subjects[page.i][0];save();schoolWalk('school')
 })
 for(const [id,title,tip] of [['spring','나무요정의 샘','물 위에 손끝을 살짝'],['meadow','토끼풀 언덕','풀밭을 손으로 살랑살랑']]){
  const b=nbButton(side,'siteChoice','',()=>schoolWalk(id))
  miniature(b,id)
  const info=leaf('span',b,'')
  leaf('strong',info,'',title)
  leaf('small',info,'',tip)
 }
 if(page)nbButton(side,'quiet','공책 덮기')
}
function keepPage(i){
 const a=folio(),old=a.sheets.findIndex(x=>x.i===i)
 if(old<0){
  a.sheets.push({i,day:life().day})
  life().log.unshift('관찰 공책 · '+subjects[i][0])
  life().log.length=Math.min(24,life().log.length)
 }
 if(classOpen())a.study=subjects[i][0]
 save()
}

// The two places belong to the village. Camera, paths and residents keep running.
let looking=null,lookPress=null
const waterSite=[857,414],grassSite=[1951,771]
const taskStrip=leaf('aside',document.body,'fieldStrip')
taskStrip.hidden=true
function leaveLook(){
 looking=lookPress=null
 taskStrip.hidden=true
 document.body.classList.remove('looking')
}
function onSite(){
 return !s.quest&&!!s.arc?.study&&inTown()&&talk.hidden
}
function openLandscape(id){
 if(!onSite())return
 $('toast').hidden=true;stop()
 looking={id,start:elapsed,i:-1,waves:[]}
 if(id!=='school')turnTo(id==='spring'?2:1)
 renderStrip()
}
function renderStrip(){
 const {i,id}=looking,a=folio()
 taskStrip.replaceChildren()
 taskStrip.hidden=false
 document.body.classList.add('looking')
 const text=leaf('div',taskStrip,'fieldLine')
 text.setAttribute('aria-live','polite')
 const buttons=leaf('div',taskStrip,'fieldButtons')
 const act=(label,fn)=>{
  const b=leaf('button',buttons,'',label)
  b.onclick=fn
  return b
 }
 function route(to){leaveLook();schoolWalk(to)}
 if(id==='school'){
  text.textContent='어디부터 걸어 볼까?'
  act('나무요정의 샘',()=>route('spring'))
  act('토끼풀 언덕',()=>route('meadow'))
 }else if(i<0){
  text.textContent=id==='spring'?'이끼 낀 돌을 톡, 아니면 물에 비친 하늘을 만져 볼까?':'풀밭을 쓸어 볼까? 잎사귀에 이슬도 맺혔어.'
  act('이름 붙이기',()=>{leaveLook();nameWalk(id)})
 }else{
  text.textContent=subjects[i][1]
  if(!looking.saved)act('공책에 그리기',()=>{
   keepPage(i);looking.saved=true;renderStrip()
  })
  else{
   const pic=leaf('span',text,'fieldPic')
   pic.style.backgroundImage='url("'+get('pageArt').src+'")'
   pic.style.backgroundPosition=(i%2?'right':'left')+' '+(i>1?'bottom':'top')
   text.prepend(pic)
   text.childNodes[1].textContent=subjects[i][0]+' · 그려 두었어!'
   if(classOpen())act('학교로',()=>route('school'))
   act(id==='spring'?'언덕으로':'샘으로',()=>route(id==='spring'?'meadow':'spring'))
   act('공책 보기',()=>{leaveLook();bookPage(a.sheets.findIndex(x=>x.i===i))})
  }
 }
 act('×',leaveLook).setAttribute('aria-label','그만 둘러보기')
}
function syncLook(){
 if(!looking)return
 if(!onSite()||dist(s.x,s.y,...hamlet[looking.id])>76||moving||path.length)return leaveLook()
 go.hidden=true
}
function siteAt(x,y){
 if(!onSite())return null
 if(((x-857)/88)**2+((y-414)/55)**2<1)return 'spring'
 if(((x-1951)/77)**2+((y-771)/49)**2<1)return 'meadow'
}
function pressSite(e){
 const x=camX+e.clientX*vw/innerWidth,y=camY+e.clientY*vh/innerHeight,id=siteAt(x,y)
 if(!id)return false
 const near=dist(s.x,s.y,...hamlet[id])<77
 if(!near)return false
 if(looking?.id!==id)openLandscape(id)
 lookPress={x,y,id:e.pointerId};canvas.setPointerCapture(e.pointerId)
 return true
}
function discover(x,y,sweep=false){
 const q=looking
 if(!q)return
 const water=q.id==='spring',bead=dewSpots.find(([u,v])=>dist(x,y,u,v)<15)
 q.i=water?(dist(x,y,854,422)<21?0:1):(bead&&!sweep?3:2)
 if(q.i===3)[x,y]=bead
 if(q.i===0){x=854;y=422}
 q.waves.push({x,y,start:elapsed,i:q.i})
 if(q.waves.length>5)q.waves.shift()
 q.saved=false
 renderStrip()
}
function dragSite(e,last){
 if(lookPress?.id!==e.pointerId)return false
 const x=camX+e.clientX*vw/innerWidth,y=camY+e.clientY*vh/innerHeight
 if(!last&&looking?.id==='meadow'&&Math.abs(x-lookPress.x)>10){
  discover(lookPress.x,lookPress.y,true)
  lookPress.x=x;lookPress.swept=true
 }
 if(last){
  if(!lookPress.swept)discover(lookPress.x,lookPress.y)
  lookPress=null
 }
 return true
}
function observeKey(e){
 if(!looking||looking.id==='school'||playBox.open||journal.open)return false
 if(!['1','2','Escape'].includes(e.key))return false
 if(e.key==='Escape')leaveLook()
 else if(looking.id==='spring')discover(e.key==='1'?854:815,421)
 else discover(1930,777,e.key==='1')
 return true
}
const dewSpots=[[1930,777],[1977,790],[1914,756]]
function paintObservationSites(){
 const img=get('landscapes'),r=img.naturalWidth/2
 if(!r)return
 const now=reduced.matches?0:elapsed
 const waves=looking?.waves||[]
 const wind=waves.filter(q=>q.i===2)
 if(Math.abs(camX+vw*.5-857)<vw*.5+100&&Math.abs(camY+vh*.5-414)<vh*.5+70){
  c.save()
  c.beginPath();c.ellipse(857,414,79,47,0,0,Math.PI*2);c.clip()
  c.drawImage(img,r*.12,r*.13,r*.78,r*.66,774,367,166,100)
  for(let j=0;j<22;j++){
   const x=785+(j*39)%149+Math.cos(now+j)*1.5,y=373+j*37%87
   if(dist(x,y,854,422)>15)box(x,y,2+j%6,.8,'#fffad499')
  }
  for(const q of waves){
   const f=(elapsed-q.start)/1.6
   if(f>=1||q.i>1)continue
   c.globalAlpha=1-f
   for(let j=0;j<2;j++){
    const radius=(q.i?2:17)+f*41+4*j
    c.beginPath();c.ellipse(q.x,q.y,radius,radius*.59,0,0,Math.PI*2)
    c.lineWidth=1;c.strokeStyle=j?'#f8ffe7':'#abdada';c.stroke()
   }
  }
  c.restore()
 }
 if(Math.abs(camX+vw*.5-1951)>vw*.5+100||Math.abs(camY+vh*.5-771)>vh*.5+70)return
 c.save()
 for(let j=0;j<150;j++){
  const a=j*2.4,b=Math.sqrt(j/150)
  const x=1951+Math.cos(a)*76*b,y=771+Math.sin(a)*43*b
  oval(x,y,7,3,j%2?'#79984485':'#b3bf5899')
 }
 for(let j=0;j<108;j++){
  const x=1951+Math.cos(j*2.39996)*72*Math.sqrt(j/108),y=773+Math.sin(j*2.39996)*40*Math.sqrt(j/108)
  if(((x-1951)/75)**2+((y-774)/44)**2>1)continue
  let bend=Math.sin(now*2+x*.12)*1.2
  if(!reduced.matches)for(const q of wind)bend+=Math.max(0,1-Math.abs((elapsed-q.start)*2-(x-q.x)/105-.28)*4)*3
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x,y-5,x+bend,y-9)
  c.strokeStyle='#668037';c.lineWidth=1;c.stroke()
  oval(x-2,y-3,3,1.7,'#5e913c');oval(x+2,y-4,3,2,'#afd452')
  if(j%3===1){
   oval(x+bend,y-9,3,4,'#ae4564');oval(x+bend,y-10,2.8,3,'#f09cad');oval(x+bend-1,y-11,1.5,1.6,'#ffe1ce')
  }
 }
 for(const [x,y] of dewSpots){
  for(const [u,v] of [[-6,-3],[5,-4],[0,4]]){
   oval(x+u,y+v,7,5,'#527433');oval(x+u,y+v-1,6,4,'#83ad43')
  }
  oval(x,y,4,4,'#4d8174');oval(x,y-1,3.6,3.6,'#bce6cb');oval(x,y,2.8,2.6,'#77aca3')
  box(x-2,y-3,2,2,'#fff');box(x+1,y+1,2,1,'#ffefac')
  if(waves.some(q=>q.i===3&&q.x===x&&elapsed-q.start<.9)){
   const phase=elapsed-waves.filter(q=>q.x===x).at(-1).start
   const size=3+4*Math.sin(phase*Math.PI)
   box(x-size,y-2,size*2,1,'#ffffef');box(x,y-2-size,1,size*2,'#ffffef')
  }
 }
 c.restore()
}
