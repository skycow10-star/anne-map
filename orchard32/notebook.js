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
  if(activity.length)row(['기억할 일',activity.map(x=>x[0]).join(' · '),()=>dayBook(2)])
  row(sleep,'sleepRow')
 }else if(tab===1){
  for(const x of opts)if(x!==mail&&x!==map&&x!==sleep&&!['앤의 일기','작은 소망'].includes(x[0]))row(x)
 }else{
  if(a.study)row(read)
  if(mail)row(mail)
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
 save();bookPage(old<0?undefined:old)
}
function openLandscape(id){
 const dew=[[.36,.71],[.585,.789],[.42,.846],[.126,.775],[.3,.8],[.106,.875]]
 const water=id==='spring',d=paper('outdoors'),a=folio()
 const cv=leaf('canvas',d,'wildCanvas'),ctx=cv.getContext('2d'),img=get('landscapes')
 cv.tabIndex=0
 cv.setAttribute('aria-label',water?'돌이나 하늘에 손을 대 보세요. 방향키로도 관찰할 수 있어요.':'풀밭을 쓸거나 이슬을 톡 건드려 보세요. 방향키로도 관찰할 수 있어요.')
 leaf('header',d,'natureLabel',water?'나무요정의 샘':'토끼풀 언덕')
 closeLeaf(d)
 const bottom=leaf('footer',d,'wildFoot')
 const hint=leaf('p',bottom,'',water?'이끼 낀 돌이랑 구름이 한 샘에 사네.':'바람이 어디쯤 오고 있을까?')
 hint.setAttribute('aria-live','polite')
 const draw=nbButton(bottom,'inkButton','공책에 그리기',()=>keepPage(found))
 draw.hidden=true
 nbButton(d,'stayHere','이곳에 이름 붙이기',()=>nameWalk(id))
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
 let found=-1,w=0,h=0,side=0,x0=0,y0=0,press,age=0,prev=0,clock=0
 const waves=[],base=document.createElement('canvas'),bc=base.getContext('2d')
 function size(){
  const r=cv.getBoundingClientRect(),scale=Math.min(1.6,1200/Math.max(r.width,r.height))
  w=base.width=cv.width=Math.round(r.width*scale);h=base.height=cv.height=Math.round(r.height*scale)
  side=Math.max(w,h);x0=(w-side)/2;y0=(h-side)*(water?.5:.76)
  if(!img.naturalWidth)return
  const sw=img.naturalWidth/2
  bc.drawImage(img,water?0:sw,0,sw,img.naturalHeight,x0,y0,side,side)
 }
 function reveal(i,x,y,dir=1){
  if(found===i){waves.push({x,y,t:clock,i,dir});if(waves.length>5)waves.shift();return}
  found=i
  hint.textContent=subjects[i][1];draw.hidden=false
  draw.textContent=a.sheets.some(z=>z.i===i)?'그림 다시 보기':'공책에 그리기'
  waves.push({x,y,t:clock,i,dir})
  if(waves.length>5)waves.shift()
 }
 function touch(e){
  const r=cv.getBoundingClientRect()
  return [((e.clientX-r.left)*w/r.width-x0)/side,((e.clientY-r.top)*h/r.height-y0)/side]
 }
 cv.onpointerdown=e=>{
  if(!e.isPrimary)return
  cv.setPointerCapture(e.pointerId);press=touch(e)
 }
 cv.onpointermove=e=>{
  if(!press||!e.isPrimary)return
  const [x,y]=touch(e),dx=x-press[0]
  if(Math.abs(dx)>.055&&!water){
   reveal(2,x,y,Math.sign(dx));press=[x,y,true]
  }
 }
 cv.onpointercancel=()=>press=null
 cv.onpointerup=e=>{
  if(!press||!e.isPrimary)return
  const [x,y]=touch(e)
  if(water){const hit=Math.hypot(x-.515,y-.556)<.125;reveal(hit?0:1,hit?.514:x,hit?.568:y)}
  else if(!press[2]){
   const bead=dew.find(([dx,dy])=>Math.hypot(x-dx,y-dy)<.067)
   if(bead&&Math.abs(x-press[0])<.05)reveal(3,...bead)
   else reveal(2,x,y)
  }
  press=null
 }
 cv.onkeydown=e=>{
  if(['ArrowLeft','ArrowUp','ArrowRight','ArrowDown','Enter',' '].includes(e.key)){
   e.preventDefault()
   const second=['ArrowRight','ArrowDown'].includes(e.key)
   reveal((water?0:2)+Number(second),.51,second?(water?.36:.7):.55)
  }
 }
 function stroke(x,y,r,color,sy=1){
  ctx.beginPath();ctx.ellipse(x,y,r,r*sy,0,0,Math.PI*2);ctx.strokeStyle=color;ctx.stroke()
 }
 function ripple(q,t){
  const r=(q.i===0?.128:.014)+t*.24
  ctx.lineWidth=.002
  ctx.globalAlpha=(1-t)*.86
  stroke(q.x,q.y,r,'#fffce0',.51)
  stroke(q.x,q.y,r*.85,'#e9fdf9',.51)
  stroke(q.x,q.y,r+.003,'#548f91',.51)
  for(let j=0;j<6;j++){
   const a=j*1.04,x=q.x+Math.cos(a)*r,y=q.y+Math.sin(a)*r*.51
   ctx.fillStyle='#fffde3';ctx.fillRect(x,y,.012,.002)
  }
  ctx.globalAlpha=1
 }
 function meadow(t){
  const gust=waves.at(-1)
  for(let j=0;j<175;j++){
   const x=(j*.618)%1,y=.44+((j*83)%170)/300
   if(y>.6&&Math.abs(x-.5)<.23)continue
   const bend=gust?Math.max(0,1-Math.abs((clock-gust.t)*.84-.23-(x-gust.x)*gust.dir)*4)*gust.dir:0
   const dx=(.008*Math.sin(t*2+x*7)+.045*bend)*(reducedMotion?.15:1)
   ctx.strokeStyle=['#b1c25e','#f0da79','#789934'][j%3];ctx.lineWidth=.002
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x,y-.028,x+.01+dx,y-.043);ctx.stroke()
  }
  for(const [x,y] of dew){
   ctx.fillStyle='#ffffea'
   const r=.004+.004*Math.cos(t*2+x*17)
   ctx.fillRect(x-r,y,r*2,.002);ctx.fillRect(x,y-r,.002,r*2)
  }
 }
 function animate(now){
  if(!d.open||!cv.isConnected||cv!==d.firstChild)return
  requestAnimationFrame(animate)
  if(now-prev<32)return
  if(cv.clientWidth!==cv._width||cv.clientHeight!==cv._height||!base.width){
   size();cv._width=cv.clientWidth;cv._height=cv.clientHeight
  }
  if(!w||!h||!img.naturalWidth)return
  clock+=Math.min((now-prev)/1000,.06);prev=now
  if(!age&&clock>4&&found<0){
   age=1;hint.textContent=water?'돌을 톡 건드려 볼까? 물에 비친 구름도 만져 보고 싶어.':'풀밭을 옆으로 쓸어 볼까? 잎에 맺힌 이슬도 톡 건드려 봐야지.'
  }
  ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(base,0,0)
  ctx.setTransform(side,0,0,side,x0,y0)
  const t=reducedMotion?0:clock
  if(!water)meadow(t)
  else for(let j=0;j<5;j++){
   let x=.34+j*.087+.026*Math.sin(t*.25+j),y=.13+(j*.163+t*.01)%.69
   if(Math.hypot(x-.515,y-.55)<.12)continue
   for(const q of waves){
    const delta=Math.hypot(x-q.x,(y-q.y)*2)
    const front=(q.i===0?.11:.014)+(clock-q.t)*.133
    if(Math.abs(delta-front)<.035)y-=.006*Math.cos((front-delta)*42)
   }
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(j+t*.7)*.5)
   ctx.fillStyle='#772f3455';ctx.beginPath();ctx.ellipse(0,.005,.012,.003,0,0,Math.PI*2);ctx.fill()
   ctx.fillStyle='#ffafbc';ctx.beginPath();ctx.moveTo(-.012,0);ctx.quadraticCurveTo(0,-.013,.012,-.003);ctx.quadraticCurveTo(.004,.008,-.012,0);ctx.fill()
   ctx.fillStyle='#ffebd5';ctx.fillRect(-.006,-.005,.009,.002);ctx.restore()
  }
  for(let j=0;j<14;j++){
   const x=.5+.31*Math.sin(831*j+t*.17),y=.48+.26*Math.cos(19*j+t*.19)
   if(water&&Math.hypot(x-.51,y-.56)<.11)continue
   ctx.fillStyle='#fff9d6';ctx.globalAlpha=.53+.45*Math.sin(t*2+j*3)
   if(water)ctx.fillRect(x,y,.009,.0018)
   else{ctx.beginPath();ctx.arc(x,y,.0022,0,Math.PI*2);ctx.fill()}
  }
  ctx.globalAlpha=1
  while(waves.length&&clock-waves[0].t>1.8)waves.shift()
  for(const q of waves){
   const f=reducedMotion?.45:(clock-q.t)/1.8
   if(water)ripple(q,f)
   else if(q.i===3){
    const y=q.y
    ctx.lineWidth=.002;ctx.globalAlpha=1-f
    stroke(q.x,y,.024+.019*f,'#fff8ce');ctx.fillStyle='#d7feff29'
    ctx.fill();ctx.fillStyle='white';ctx.fillRect(q.x-.012,y-.012,.008,.005);ctx.globalAlpha=1
   }else{
    ctx.globalAlpha=(1-f)*.83;ctx.lineWidth=.0019
    for(let j=0;j<4;j++){
     const x=q.x+q.dir*(f*.4-.11),y=q.y+j*.02-.08*f
     ctx.strokeStyle='#fff7cc';ctx.beginPath();ctx.moveTo(x,y)
     ctx.quadraticCurveTo(x+.07*q.dir,y-.022,x+.15*q.dir,y);ctx.stroke()
    }
    ctx.globalAlpha=1
   }
  }
 }
 if(!img.complete)img.addEventListener('load',size,{once:true})
 requestAnimationFrame(animate)
}
