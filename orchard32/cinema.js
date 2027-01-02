'use strict'
let film=null,linesToFit=[],fitWidth=0
document.fonts?.addEventListener('loadingdone',()=>{
 if(linesToFit.length&&!talk.hidden)fitTalk(linesToFit)
})
const filmNames=['창가를 지나간 마차','브라이트 리버의 첫 만남','동쪽 방의 첫날밤','벚꽃이 닿는 아침','화이트샌즈의 바람','불이 켜진 우리 집','앤 셜리 올림','여기 있어도 된단다']
function scenes(){return [prelude[0],events[0][3],story[4][3],story[5][3],chapters[4][1],chapters[8][1],hearth[2][3],hearth[5][3]]}
const easeShot=n=>{n=cap(n,0,1);return n*n*(3-2*n)}
function fitTalk(lines){
 // more() consumes dialogue with shift(). Keep a separate copy for rotation and font changes.
 linesToFit=lines.slice();fitWidth=innerWidth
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
 document.documentElement.style.setProperty('--line-h',talk.style.height)
}
function filmControls(){
 label('autoRead',s.readManually?'수동':'자동')
 const bar=$('cinema')
 bar.classList.toggle('paused',!!film?.paused)
 bar.classList.toggle('replay',!!film?.replay)
 function describe(id,name){
  const b=$(id);b.title=name;b.setAttribute('aria-label',name)
 }
 describe('filmMenu',film?.paused?'재생':'장면 메뉴')
 describe('pauseFilm',film?.paused?'재생':'일시정지')
 describe('skipFilm',film?.replay?'다시 보기 닫기':'건너뛰기')
 describe('autoRead',s.readManually?'자동 읽기로 변경':'수동 읽기로 변경')
 label('reading','장면 읽기');$('reading').dataset.state=s.readManually?'한 줄씩':'자동';$('reading').setAttribute('aria-pressed',String(!s.readManually))
}
function showFilmTools(open){
 $('filmTools').hidden=!open
 $('filmMenu').setAttribute('aria-expanded',String(open))
}
$('filmMenu').onclick=()=>{
 if(film?.paused){$('pauseFilm').click();return}
 showFilmTools($('filmTools').hidden)
}
document.addEventListener('pointerdown',e=>{
 if($('filmTools').hidden||$('cinema').contains(e.target))return
 showFilmTools(false)
 // The tap dismissing the tray must not advance the scene.
 if(e.target===screenCanvas){e.stopPropagation();e.preventDefault()}
},true)
document.addEventListener('keydown',e=>{
 if(e.code==='Escape'&&!$('filmTools').hidden){
  showFilmTools(false);$('filmMenu').focus()
 }
})
function startFilm(id,lines,replay=false){
 film={id,replay,lines,paused:false,index:-1,age:0,time:0}
 document.body.classList.add('inFilm');$('cinema').hidden=false
 showFilmTools(false);filmControls()
}
function finishFilm(){
 const {id,replay}=film
 showFilmTools(false);film=null;document.body.classList.remove('inFilm');$('cinema').hidden=true
 if(!replay){
  s.watched??=[]
  if(!s.watched.includes(id))s.watched.push(id)
 }
 return replay
}
function cutLine(text){
 film.index++;film.age=0;if(film.id===5&&film.index===4)film.sunsetAt=film.time
 film.duration=cap(1.45+Array.from(text).length*.096,3.4,10)
 $('cinema').setAttribute('aria-label',(film.id+1)+'장 '+filmNames[film.id]+' '+(film.index+1)+' / '+film.lines.length)
}
function tickFilm(dt){
 if(film.paused||!$('filmTools').hidden||document.hidden)return
 film.time+=dt;film.age+=dt

 if(!s.readManually&&film.age>=film.duration)more()
}
$('pauseFilm').onclick=()=>{film.paused=!film.paused;showFilmTools(false);filmControls();$('pauseFilm').blur()}
function toggleReading(){
 s.readManually=!s.readManually
 if(film){film.age=0;showFilmTools(false)}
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
  button.disabled=!talk.hidden||!(s.watched?.includes(id)||chapter()>id+1||s.settled)
  button.onclick=()=>{
   journal.close()
   speak(scenes()[id],()=>{openMap();switchPage('entries')},true)
  }
  box.append(button)
 }
}
const periods=['아침','한낮','노을','밤']
function clockUI(){
 const field=farmReady()
 const seasonInk=String(field?quarter():0)
 if(document.body.dataset.quarter!==seasonInk)document.body.dataset.quarter=seasonInk
 const phase=field?life().time:opening()?s.intro?2:1:s.coast?s.coast.index===8?2:1:s.visitDone?(s.settled?life().time:s.newHome<3?3:s.newHome<5?0:1):s.home>=5?s.home>=10?1:0:s.home?3:2
 const title=field?life().day+'일째 · '+farmClock():periods[phase]
 label('timeName',title)
 $('timeIcon').dataset.phase=phase
 $('timeLeft').hidden=!field
 if(field){label('timeLeft',skyCaption());$('hud').dataset.rain=rainToday()?'yes':'no'}
 $('hud').classList.toggle('farmclock',field)
 $('hud').title=field?'내 하루 · 날씨와 잠자리':'목적지 안내'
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
 const p=reduced.matches?1:easeShot(time/2.6)
 const top=0
 const bottom=(talk.getBoundingClientRect().top-3)*vh/innerHeight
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
  introDraw(true)
 }else if(id===1){
  outdoors(365,608,236,133)
  const step=1-p
  portrait(cast[i===0?13:i===1?5:7],'앤',339,647)
  if(step)sceneWalk(426,650,28,1-step)
  else portrait(adults[i===1?3:1],'매슈',398,650,true)
  glow(418,546,64,.57)
 }else if(id===2){
  // Stay beside Anne while the voices come up through the floor.
  room(1,246,120)
  portrait(bedroom[i===3?0:1],'앤',278,182,true)
  box(0,0,400,254,'#14244566')
  glow(94,62,75,.63+.035*Math.sin(t*2))
 }else if(id===6||id===7){
  const night=id===6
  if(night)room(1,241,124)
  else{frame(155,125,224,137);stamp(roomPics[2],0,0)}
  portrait(adults[13],'마릴라',night?198:145,174,!night)
  portrait(night?bedroom[1]:indoors[5],'앤',night?274:83,177,night)
  if(night)glow(94,62,75,.62)
 }else if(id===3){
  room(3,185,109)
  const approach=p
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
  const rise=!end?0:reduced.matches?1:easeShot((time-film.sunsetAt)/3.6)
  outdoors(1970,566-rise*50,266,164)
  box(1710,325,560,405,end?'#20214891':'#aa523335')
  if(!end){
   const a=p
   portrait(bonnets[i===2?1:2],'마릴라',1911,616)
   if(a<1)sceneWalk(2046,616,35,a,true)
   else drawWalker(null,2011,616,false,3,true)
   if(a<1){
    c.save();c.globalAlpha=Math.min(1,(1-a)*6)
    portrait(walkingFrame(cast,a>.3?8:4,68*a),'앤',1942+29*Math.min(1,a*2),644-61*a,false,true)
    c.restore()
   }
  }
  glow(1970,482,64,end?.69:.25)
  for(let j=0;j<24;j++)glow(1840+j*11,535+(j*41)%90+Math.sin(j+t)*6,5,.48+Math.sin(t+j)*.24)
 }
 c.restore()


}
