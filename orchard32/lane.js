'use strict'
// A chapter visit borrows Anne's controls, never the saved farm's calendar.
const towns=['에이번리 학교','반짝이는 호수','응접실','유령의 숲','교회 가는 길','눈 내린 마을','공연장','퀸스 학교','자작나무 길','초록지붕집 부엌','동쪽 방','린드 부인의 집']
const castNames=['다이애나','길버트','제인','루비','배리 부인','앨런 부인','스테이시 선생님','필립스 선생님','조세핀 할머니','미니 메이','무디','의사','다이애나','길버트','앤','앤','린드 부인','마릴라','매슈']
const storySteps={}
for(const [index,block] of avonleaText.trim().split('\n#').entries()){
 const [heading,...lines]=block.replace(/^#/,'').split('\n')
 const n=index+9
 titles[n-1]=heading
 storySteps[n]=lines.map(line=>{
  const [info,goal,script,task]=line.split('|'),[map,x,npc]=info.split(' ').map(Number)
  const y=map===11?184:map>=9?209:map===1?224:217
  return [x,y,goal,map,npc,script.split('/').map(t=>{
   const k=t.indexOf(':')
   return k<0?['이야기',t]:[t.slice(0,k),t.slice(k+1)]
  }),task]
 })
}
function laneChapter(){return s.quest?.n||Math.min(38,(s.novel?.done||8)+1)}
function laneEntry(){
 const n=laneChapter()
 return [s.novel?.done===38?'이야기 다시 걷기':'제'+n+'장 · '+(s.novel?.resume?'이어서':'시작'),s.novel?.done===38?'다시 만나는 이야기':dueText()+' · '+titles[n-1],openLane]
}
const episode=()=>storySteps[s.quest.n][s.quest.i]
const chapterWidth=()=>episode()[3]===11?762:400
function chapterClear(x,y){
 const m=episode()[3]
 if(m===9||m===10)return roomsClear(x,y)
 return x>=20&&x<=chapterWidth()-20&&y>=(m===11?168:m===1?203:188)&&y<=(m===11?201:238)&&!(m===2&&x>303&&y<221)
}
function openLane(start){
 if(!farmReady()||s.quest)return
 const book=s.novel??={done:8,notes:[],choices:{}}
 if(!Number.isInteger(start)&&book.done===38)return chapterShelf()
 const resume=Number.isInteger(start)?null:book.resume
 const n=resume?.n??(Number.isInteger(start)?start:book.done+1)
 if(!storySteps[n]||n>book.done+1)return
 stop();hush();if(s.life)delete s.life.together
 const {x,y,room,returnTo,face}=s
 s.quest={n,i:0,...resume,home:{x,y,room,returnTo,face}}
 delete s.returnTo
 if(s.quest.road){const [tx,ty,dir]=resume.pos;enterTownAt(tx,ty,dir)}
 else if(!resume&&!room&&!returnTo&&storyPlace(episode())&&dist(x,y,...hamlet[storyPlace(episode())])>86)roadTo(storyPlace(episode()),x,y)
 else spawnStep(resume?.pos)
}
function spawnStep(pos){
 const [x,y,,m]=episode()
 s.room=m===9?1:m===10?2:0
 const sx=x<200?chapterWidth()-56:56
 ;[s.x,s.y,s.face]=pos||[sx,m===2?232:y,sx>x?3:1]
 stop();resize();update();save()
 if(!s.quest.i)toast('제'+s.quest.n+'장　'+titles[s.quest.n-1])
}
function chapterShelf(){
 const book=s.novel
 springPanel('지나온 길','다시 걷는 동안에는 첫 선택과 농장의 시간이 그대로 남아요.',Array.from({length:book.done-8},(_,i)=>['제'+(9+i)+'장',titles[8+i],()=>openLane(9+i)]))
}
function chapterMenu(){
 if(!talk.hidden)return
 const q=s.quest
 if(q.road)return townMap()
 springPanel('제'+q.n+'장 · '+titles[q.n-1],towns[episode()[3]]+' · '+episode()[2],[
 ['계속 걷기','여기서 이어 가기',()=>{}],['저장하고 쉬기','이 위치에 책갈피 꽂기',storyPause],['목적지로','앤이 직접 걸어가요',()=>approach(questStop())],
 ...(!urgent()?[['자유 생활로','지금 위치를 기억해요',()=>exitChapter(false)]]:[])])
}
function exitChapter(finished){
 if(!finished&&urgent())return
 const {home,...q}=s.quest,b=s.novel
 const first=q.n>b.done
 if(first){
  if(!finished)b.resume={...q,pos:[s.x,s.y,s.face]}
  else{
   b.done=q.n;delete b.resume;season()
   if(q.n===38)afterword(true)
   if(q.n===37){
    if(s.town?.letter?.to==='매슈'){s.arc.oldLetter=s.town.letter;delete s.town.letter}
    if(life().served?.who==='매슈')delete life().served
    if(wishState().begun)delete wishState().begun.meal
   }
   b.notes.push(q.n+'장 · '+titles[q.n-1]+(q.detail?' — '+q.detail:''))
   if(q.n===10)s.lane={complete:true,kept:q.detail||'마릴라의 손'}
  }
 }
 stop();delete s.quest;Object.assign(s,home)
 if(s.returnTo)resetResidents()
 resize();update();save()
 if(first&&finished&&!season().left)return openLane()
 if(!finished)return toast('자유 생활 · 왼쪽 시계에서 이어 가요')
 const last=q.n===38
 if(first&&!last)return toast('제'+q.n+'장 · '+titles[q.n-1]+'　✓　'+dueText())
 const opts=season().left?[['자유 생활로',last?'첫 수업을 준비하러 학교로':'내가 있던 곳에서 계속하기',()=>{}]]:[]
 if(last)opts.unshift(['그해 가을','내가 걸어온 길에 따라 달라진 후일담',afterword])
 if(!last&&!first)opts.unshift(['제'+(q.n+1)+'장',titles[q.n],()=>openLane(q.n+1)])
 if(last||!first)opts.push(['다시 걷기','지나온 이야기 고르기',chapterShelf])
 springPanel(last?'길모퉁이 너머로':'제'+q.n+'장 · '+titles[q.n-1],last?'앤은 에이번리에서 아이들을 가르치며 공부를 이어 갑니다. 앤과 함께 걸어온 길이 수첩에 남았어요.':[q.detail,first?season().hint:'다시 걸어 본 이야기',first?dueText():''].filter(Boolean).join('　'),opts)
}
let errands=null
function errandsHere(){
 const a=episode()
 if(!a[6]?.startsWith('+'))return []
 if(errands?.a!==a){
  const names=a[6].slice(1).split(',')
  const spots=a[3]===9?[[114,136],[232,139],[310,138]]:a[3]===10?[[111,161],[196,143],[279,200]]:[[83,a[1]+8],[197,a[1]-12],[318,a[1]+5]]
  errands={a,list:names.map((name,i)=>[...spots[i],name,i])}
 }
 return errands.list.filter(t=>!s.quest.found?.includes(t[3]))
}
const questStop=()=>errandsHere()[0]||episode()
function chapterTarget(x,y){
 const t=episode()
 if(s.quest.n===27&&s.quest.i===1&&Math.abs(x-89)<32&&Math.abs(y-126)<48)return t
 return errandsHere().find(a=>Math.hypot(x-a[0],y-observationY(a[1],a[2])+14)<24)||(Math.abs(x-t[0])<26&&y>=t[1]-96&&y<t[1]+15?questStop():null)
}
function qRoom(){
 const n=s.quest.n
 return n===10?'린드 부인 댁':n===22?'목사관':n===29?'조세핀 할머니 댁':n===34?'하숙집':'배리네 집'
}
function chapterUI(){
 const a=episode(),items=errandsHere(),list=items.length?items:[a]
 const t=list.includes(pending)?pending:list.find(v=>dist(s.x,s.y,...v)<32)||list[0]
 const dx=t[0]-s.x,dy=t[1]-s.y
 focus=Math.hypot(dx,dy)<32?t:null
 label('timeName','제'+s.quest.n+'장');$('timeLeft').hidden=true
 const where=({2:qRoom(),6:s.quest.n===33?'화이트샌즈 호텔':'공연장',7:s.quest.n===32?'입학시험장':'퀸스 학교'})[a[3]]
 label('place',where||towns[a[3]])
 const hasVoice=!s.guide&&!items.length&&sceneThoughts[s.quest.n+'.'+s.quest.i]
 label('goal',hasVoice?titles[s.quest.n-1]:items.length&&!s.guide?({11:'모자 꾸미기',16:'다과회 준비',20:'숲의 소리',24:'자연 관찰',28:'배에 꽃 놓기',34:'여행 짐 꾸리기'}[s.quest.n]||'주변 살피기'):(focus?'◆':'→↘↓↙←↖↑↗'[(Math.round(Math.atan2(dy,dx)*4/pi)+8)%8])+' '+(items.length?'찾기 · '+items.length+'개':a[2]))
 go.hidden=!focus||!talk.hidden
 if(focus)label('go',t[2]+'　›')
 $('hud').title=items.length&&!s.guide?'혼잣말 다시 듣기':'이야기 장소로 걷기'
}
function eventLines(a,q){
 const lines=a[5].slice(),past=s.novel.choices,k=s.arc?.kept||{}
 if(!q.i&&q.n===17&&k.bridge)lines.unshift(['앤의 마음','다리 밑을 지나는 나뭇잎도 오늘은 붙잡아 읽을 수 없겠구나.'])
 if(!q.i&&q.n===31&&k.lesson)lines.unshift(['앤의 마음','공책 첫 장에 적은 ‘'+s.arc.study+'’. 이걸 쓰던 내가 벌써 졸업이라니.'])
 if(q.n===17&&q.i===0&&past[12])lines.unshift(['다이애나',past[12]==='책 나눠 읽기'?'혼자서도 한 쪽씩 건너뛰어 읽을 것 같아. 그다음은 네 차례잖아.':'우리 정원에 꽃이 피면 같이 볼 줄 알았는데……'])
 if(q.n===32&&q.i===0&&past[30])lines.unshift(['앤의 마음',past[30]==='기하학'?'처음 그리던 삼각형을 생각하자. 한 줄씩 그으면 돼.':'떨릴수록 좋아하는 문장을 천천히 떠올려 보자.'])
 if(q.n===38&&q.i===1&&past[35])lines.unshift(['앤의 마음',past[35]==='부엌 창의 불빛'?'겨울에 쓴 글이 떠올랐다. 언덕을 넘으면 가장 먼저 나를 반기는 작은 창.':'겨울에 쓴 글 속 호수처럼 지금 내 마음도 잠시 멈춘 것 같아.'])
 return lines
}
function chapterAction(){
 const a=episode(),q=s.quest,t=focus
 if(!t)return
 stop()
 if(t!==a){
  ;(q.found??=[]).push(t[3]);chime(520+q.found.length*100)
  toast(t[2]+(errandsHere().length?'':' · '+a[2]));update();save();return
 }
 s.face=q.n===27&&q.i===1?2:s.x<a[0]?1:3
 const finish=()=>{
  const old=a[3],from=storyPlace(a)
  delete q.found
  if(q.i+1===storySteps[q.n].length)return exitChapter(true)
  q.i++
  const to=storyPlace(episode())
  if(from&&to&&from!==to&&q.n!==37&&dist(...hamlet[from].slice(0,2),...hamlet[to])>150)roadTo(to,...hamlet[from])
  else if(episode()[3]!==old)spawnStep()
  else{update();save()}
 }
 const task=a[6],lines=eventLines(a,q)
 if(task?.startsWith('%'))return storySkill(task.slice(1),()=>speak(lines,finish))
 if(task?.startsWith('?')){
  const [title,...answers]=task.slice(1).split(';')
  return offer(title,answers.map(ans=>{
   const [label,reply]=ans.split('~')
   return [label,()=>{
    q.detail=label
    if(q.n>s.novel.done)s.novel.choices[q.n]=label
    speak([['앤',reply],...lines],finish)
   }]
  }))
 }
 if(task?.startsWith('!'))return tinyTrial(task.slice(1),()=>speak(lines,finish))
 speak(lines,finish)
}
function tinyTrial(task,finish){
 const [prompt,...words]=task.split(';')
 const tray=words.slice(1).concat(words[0])
 function pick(chosen,miss=false){
  const left=tray.filter(v=>!chosen.includes(v))
  springPanel(prompt,miss?'잠깐, 그전에 무엇을 해야 할까요?':chosen.join(' → ')||'순서대로 골라 보세요.',left.map(v=>[v,'',()=>{
   if(v!==words[chosen.length]){chime(250);return pick(chosen,true)}
   chime(510+chosen.length*90)
   if(left.length===1)finish()
   else pick([...chosen,v])
  }]).concat([['혼잣말','앤의 생각 듣기',()=>springPanel('앤의 마음',trialThought(words,chosen.length),[['계속하기','',()=>pick(chosen)]])]]))
 }
 pick([])
}
const visitors=[]
function villageActor(n,x,y,direction){
 if(n===12||n===13)n-=12
 if(n<4&&schoolYear()>=29)return olderFriend(n,x,y,direction?direction===3:s.x<x)

 if(n===17||n===18)return wrap(x,y,()=>idleAdult(n===17,s.x<x?3:1))
 if(!visitors[n]){
  const img=$(n===16?'mrsLynde':'classmates'),w=img.naturalWidth/4,h=img.naturalHeight/4
  const size=n===16?71:n===9?42:n<4?56:n===10?61:69
  const rect=n===16?[0,0,img.naturalWidth,img.naturalHeight]:[w*(n%4)+w*.13,h*Math.floor(n/4)+2,w*.74,h-4]
  visitors[n]=cutArt(img.id,rect,Math.round(size*2*rect[2]/rect[3]),size*2)
 }
 const tile=visitors[n]
 wrap(x,y,()=>{
  const scale=n<4?friendHeight(n)/56:n===10?1+.18*cap((schoolYear()-15)/16,0,1):1
  pose(tile,castNames[n],0,0,tile.width*scale/2,tile.height*scale/2,direction?direction===3:s.x<x)
 })
}
function chapterDraw(){
 const [x,y,,m,n]=episode(),w=chapterWidth(),h=254
 const px=w<vw?(w-vw)/2:edgePan(s.x-vw/2,w-vw,vw)
 const py=vh>h?(h-vh)*.48:Math.max(0,s.y-vh*.72)
 trackCamera('episode'+m,px,Math.max(py,s.y-safeFoot(vh)+6))
 c=view
 const paper=c.createLinearGradient(0,0,0,vh)
 paper.addColorStop(0,'#1e3637');paper.addColorStop(.6,'#3d5847');paper.addColorStop(1,'#1f3438')
 c.fillStyle=paper;c.fillRect(0,0,vw,vh)
 for(let u=0;u<vw;u+=22)for(let v=0;v<vh;v+=22)box(u+(v%44?11:0),v,2,2,'#ffe3af10')
 c.save();c.translate(-camX,-camY)
 if(m===9||m===10){stamp(roomPics[m-7],0,0);if(m===10){showFurnishings(true);mirrorAtRoom()}}
 else if(m===11)c.drawImage($('laneRoad'),0,0,w,h)
 else{
  const bg=$('village'),bw=bg.naturalWidth/3,bh=bg.naturalHeight/3
  c.drawImage(bg,bw*(m%3)+2,bh*Math.floor(m/3)+2,bw-4,bh-4,0,0,w,h)
 }
 if(vh>415){
  c.fillStyle='#ffe8bb';c.textAlign='center';c.font='12px Book'
  c.fillText(titles[s.quest.n-1],camX+vw/2,-27)
  c.font='10px Book';if(s.guide||!sceneThoughts[s.quest.n+'.'+s.quest.i])c.fillText(!s.guide&&errandsHere().length?$('goal').textContent:episode()[2],camX+vw/2,284)
 }
 if(m===5||m===8||m===11){
  for(let k=0;k<34;k++){
   const t=reduced.matches?0:elapsed
   const a=(k*73+t*8+4*Math.sin(k+t))%w,b=(k*43+t*(m===5?18:8))%h
   oval(a,b,m===5?1:1.7,1,m===5?'#ffffffbc':'#ffd5c8bc')
  }
 }
 const items=errandsHere()
 for(const [a,b,v] of items){
  drawObservation(a,b,v)
  if(s.guide){const h=observationY(b,v);glow(a,h-12,16,.45);marker(a,h-12,true)}
  if(s.guide&&dist(s.x,s.y,a,b)<66){c.font='10px Menu';c.textAlign='center';c.fillStyle='#244739';c.fillRect(a-27,b-40,54,15);c.fillStyle='#fff2cd';c.fillText(v,a,b-29)}
 }
 const who=$('who').textContent
 const q=s.quest
 if(q.n===9&&q.i===1)wrap(313,148,()=>idleAdult(true,3))
 if(q.n===10&&q.i===3)wrap(96,214,()=>idleAdult(true,1))
 if(q.n===15&&q.i===1)villageActor(7,327,192)
 if(q.n===18&&q.i===2)villageActor(0,88,197)
 if(q.n===36&&q.i===2)wrap(224,213,()=>idleAdult(true,1))
 function guest(){
  if(!Number.isFinite(n))return
  oval(x,y,12,4,shadow);villageActor(n,x,y)
 }
 if(s.y>=y)guest()
 oval(s.x,s.y,12,4,shadow)
 drawAnne()
 if(q.n===27&&q.i===2&&!talk.hidden&&anneLook()==='crop')fallenHair()
 if(s.y<y)guest()
 if(m===9&&s.y<=157)tableFront(true)
 if(talk.hidden&&!items.length&&!(q.n===27&&q.i===1)&&(s.guide||!sceneThoughts[q.n+'.'+q.i]))marker(x,y-(Number.isFinite(n)?82:24),false)
 if(!talk.hidden&&who.includes('앤'))bubble(s.x,s.y-anneHeight()-11)
 else if(!talk.hidden&&Number.isFinite(n)&&who.includes(castNames[n]))bubble(x,y-80)
 c.restore()
}
