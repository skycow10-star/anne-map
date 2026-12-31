'use strict'
let film=null,linesToFit=[],fitWidth=0
const filmNames=['창가를 지나간 마차','브라이트 리버의 첫 만남','동쪽 방의 첫날밤','벚꽃이 닿는 아침','화이트샌즈의 바람','불이 켜진 우리 집']
function scenes(){return [prelude[0],events[0][3],story[4][3],story[5][3],chapters[4][1],chapters[8][1]]}
const easeShot=n=>{n=cap(n,0,1);return n*n*(3-2*n)}
function fitTalk(lines){
 linesToFit=lines;fitWidth=innerWidth
 // Measure at the displayed width once, including both replies to each choice.
 talk.style.height='auto'
 const word=$('words'),original=word.textContent
 let height=0
 const measure=text=>{word.textContent=text;height=Math.max(height,talk.offsetHeight)}
 for(const [a,b] of lines){
  if(a==='?')thoughts[b].options.forEach(([,text])=>measure(text))
  else measure(b)
 }
 word.textContent=original
 talk.style.height=Math.ceil(height+2)+'px'
}
function filmControls(){
 label('autoRead',s.readManually?'수동':'자동')
 label('pauseFilm',film?.paused?'재생':'일시정지')
 label('skipFilm',film?.replay?'닫기':'건너뛰기')
 label('reading',s.readManually?'장면 읽기 · 수동':'장면 읽기 · 자동')
}
function startFilm(id,lines,replay=false){
 film={id,replay,lines,paused:false,index:-1,age:0,time:0}
 document.body.classList.add('inFilm');$('cinema').hidden=false
 label('filmTitle',(id+1)+'장　'+filmNames[id]);filmControls()
}
function finishFilm(){
 const {id,replay}=film
 film=null;document.body.classList.remove('inFilm');$('cinema').hidden=true
 if(!replay){
  s.watched??=[]
  if(!s.watched.includes(id))s.watched.push(id)
 }
 return replay
}
function cutLine(text){
 film.index++;film.age=0
 film.duration=cap(1.45+Array.from(text).length*.096,3.4,10)
 label('filmCount',(film.index+1)+' / '+film.lines.length)
}
function tickFilm(dt){
 if(film.paused||document.hidden)return
 film.time+=dt;film.age+=dt
 $('filmProgress').style.transform='scaleX('+(s.readManually?(film.index+1)/film.lines.length:(film.index+Math.min(1,film.age/film.duration))/film.lines.length)+')'
 if(!s.readManually&&film.age>=film.duration)more()
}
$('pauseFilm').onclick=()=>{film.paused=!film.paused;filmControls();$('pauseFilm').blur()}
function toggleReading(){
 s.readManually=!s.readManually
 if(film)film.age=0
 filmControls();save();document.activeElement.blur()
}
$('autoRead').onclick=$('reading').onclick=toggleReading
$('skipFilm').onclick=()=>{film.paused=false;dialogue=[];more();$('skipFilm').blur()}
function library(){
 const box=$('reels')
 box.replaceChildren()
 for(const [id,title] of filmNames.entries()){
  const button=document.createElement('button')
  button.textContent=(id+1)+'장　'+title
  button.disabled=!talk.hidden||!(s.watched?.includes(id)||chapter()>id+1||s.visitDone)
  button.onclick=()=>{
   journal.close()
   speak(scenes()[id],()=>{openMap();switchPage('entries')},true)
  }
  box.append(button)
 }
}
const periods=['아침','한낮','노을','밤']
function clockUI(){
 const field=!!s.returnTo
 const phase=field?life().time:opening()?s.intro?2:1:s.coast?s.coast.index===8?2:1:s.visitDone?2:s.home>=5?s.home>=10?1:0:s.home?3:2
 const title=field?life().day+'일째 · '+farmClock():periods[phase]
 label('timeName',title)
 $('timeIcon').dataset.phase=phase
 $('timeLeft').hidden=!field
 if(field){label('timeLeft',weather(life().day));$('hud').dataset.rain=rainToday()?'yes':'no'}
 $('hud').classList.toggle('farmclock',field)
 $('hud').title=field?'오늘의 농장 · 날씨와 잠자리':'목적지 안내'
}
const workwear=[],bonnets=[]
function costumes(){
 if(!adults.length)return
 for(let i=0;i<12;i++){
  const p=[[159,462,770,1066],[156,468,780,1091],[160,469,775,1095]][i>>2][i%4]
  workwear.push(cutArt('cuthberts',[p-139,(i>>2)*313,278,312],adults[i].width,adults[i].height,i===6||i===10))
 }
 for(let j=12;j<=14;j++){
  const f=adults[j],hat=adults[15]
  bonnets.push(make(f.width,f.height,0,0,()=>{
   c.drawImage(f,0,33,f.width,f.height-33,0,33,f.width,f.height-33)
   c.drawImage(hat,0,0,hat.width,36,14,0,hat.width,36)
  }))
 }
}
// Actors stay planted. The neck pivots a few degrees while listening.
function pose(sprite,name,x,y,w,h,mirror=false,still=false){
 const voice=$('who').textContent
 const active=!talk.hidden&&voice.endsWith(name)
 const listener=!talk.hidden&&!active&&/앤|매슈|마릴라|부인/.test(voice)
 const age=film?film.age:elapsed-lineStart
 const t=reduced.matches||still?0:age
 const tilt=(listener?.085:.045)*Math.sin(pi*cap((t-(listener?.32:.06))/.72,0,1))
 const neck=Math.round(sprite.height*(name==='앤'?.34:.265))
 const split=neck*h/sprite.height
 c.save();c.translate(x,y)
 if(mirror)c.scale(-1,1)
 if(active){c.shadowColor='#ffe9a477';c.shadowBlur=5}
 if(tilt>.001){
  c.drawImage(sprite,0,neck-1,sprite.width,sprite.height-neck+1,-w/2,-h+split-.5,w,h-split+.5)
  c.translate(0,-h+split);c.rotate(tilt)
  c.drawImage(sprite,0,0,sprite.width,neck,-w/2,-split,w,split)
 }else c.drawImage(sprite,-w/2,-h,w,h)
 c.restore()
}
function portrait(sprite,name,x,y,left=false,still=false){
 oval(x,y,12,3,shadow)
 pose(sprite,name,x,y,sprite.width/2,sprite.height/2,left,still)
}
function walkingFrame(set,base,distance){
 return set[base+[1,0,1,2][Math.floor(distance/7)%4]]
}
function filmDraw(){
 const {id,index:i,time,age}=film
 const t=reduced.matches?0:time
 const p=reduced.matches?1:easeShot(age/2.4)
 const top=$('cinema').getBoundingClientRect().bottom*vh/innerHeight
 const bottom=(talk.getBoundingClientRect().top-12)*vh/innerHeight
 const area=bottom-top,mid=(top+bottom)*.5
 c=view;c.save()
 box(0,0,vw,vh,'#1d2930')
 function frame(x,y,width,height){
  const scale=Math.min(vw/width,area/height,2.4)
  c.translate(vw/2,mid);c.scale(scale,scale);c.translate(-x,-y)
 }
 function outdoors(x,y,width,height){
  frame(x,y,width,height)
  stamp(land,0,0)
  for(const o of props)if(o.x>x-560&&o.x<x+560&&o.y<y+83)stamp(o.img,o.x-o.ax,o.y-o.ay)
 }
 function room(pic,x,y){
  frame(200+(x-200)*.58,y,284,144)
  stamp(roomPics[pic],0,0)
 }
 if(id===0){
  const x=313+164*easeShot(reduced.matches?1:t/7)
  frame(405,607,305,145)
  stamp(land,0,0)
  for(const o of props)if(o.y<650&&(o.kind!=null||o.img.height===29||o.img.height===30))stamp(o.img,o.x-o.ax,o.y-o.ay)
  const trees=props.filter(o=>o.kind!=null)
  for(let n=0;n<7;n++){const o=trees[n+5];stamp(o.img,163+n*58,587-o.ay)}
  carriage(x,653,1,t<7?t*3:0,'alone')
  for(const x of [248,555])panel(x,486,11,201,oak)
  panel(243,679,329,17,oak);panel(243,676,329,5,'#f5c480')
  pottery(282,675,'#bc6741')
 }else if(id===1){
  outdoors(365,608,236,133)
  const step=i===0?1-p:0
  portrait(cast[i===0?13:i===1?5:7],'앤',339,647)
  if(step)sceneWalk(426,650,28,1-step)
  else portrait(adults[i===1?3:1],'매슈',398,650,true)
  glow(418,546,64,.57)
 }else if(id===2){
  if(i===1||i===2){
   room(0,210,132)
   portrait(adults[i===1?13:14],'마릴라',138,170)
   portrait(adults[i===2?3:7],'매슈',334,185,true)
   glow(244,111,65,.45)
  }else{
   room(1,246,120)
   portrait(bedroom[i?0:1],'앤',278,182,true)
   box(0,0,400,254,'#14244566')
   glow(94,62,75,(i?1-p:1)*.65)
  }
 }else if(id===3){
  room(3,185,109)
  const approach=i?1:p
  portrait(approach<1?walkingFrame(bedroom,8,38*approach):i===0?indoors[15]:bedroom[9],'앤',129+38*approach,145,false,approach<1)
  glow(183,65,91,.4)
  for(let n=0;n<29;n++){
   const y=(n*41+t*15)%103+34
   box(139+(n*17)%82+Math.sin(n+t)*7,y,2,2,n%2?'#ffb9bc':'#fff4db')
  }
 }else if(id===4){
  const h=Math.max(vh,vw*.45)
  c.imageSmoothingEnabled=true
  c.drawImage($('shore'),vw-3*h+Math.max(0,100-t*5),mid-h*.61,3*h,h)
  c.imageSmoothingEnabled=false
  const z=Math.min(vw/210,area/110,1.7)
  c.translate(vw*.48,mid+z*35);c.scale(z,z)
  buggy(t*3.1,true)
  for(let j=0;j<3;j++){
   const x=29+j*19-t*4,y=-62-j*5
   line(x-5,y,x,y+Math.sin(t*3)*3,cream);line(x,y+Math.sin(t*3)*3,x+5,y,cream)
  }
 }else{
  const end=i>=4
  const rise=i===4?p:i>4?1:0
  outdoors(1970,566-rise*50,266,164)
  box(1710,325,560,405,end?'#20214891':'#aa523335')
  if(!end){
   const a=i?1:p
   portrait(bonnets[i===2?1:2],'마릴라',1911,616)
   if(a<1)sceneWalk(2046,616,35,a,true)
   else drawWalker(null,2011,616,false,3,true)
   if(!i&&a<1){
    c.save();c.globalAlpha=Math.min(1,(1-a)*6)
    portrait(walkingFrame(cast,a>.3?8:4,68*a),'앤',1942+29*Math.min(1,a*2),644-61*a,false,true)
    c.restore()
   }
  }
  glow(1970,482,64,end?.69:.25)
  for(let j=0;j<24;j++)glow(1840+j*11,535+(j*41)%90+Math.sin(j+t)*6,5,.48+Math.sin(t+j)*.24)
 }
 c.restore()
 box(0,0,vw,top,'#18252b');box(0,bottom,vw,vh-bottom,'#18252b')
 if(!reduced.matches&&i===0&&age<.45)box(0,top,vw,area,'rgba(20,24,26,'+(.7-age*1.5)+')')
}
