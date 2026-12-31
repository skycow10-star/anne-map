'use strict'
const get=id=>document.getElementById(id)
function spring(){return s.spring??={petals:0,best:0,harvest:0,plots:[{kind:0,days:2,age:.5,wet:false},{kind:1,days:2,age:1,wet:true},{kind:2,days:1,age:1/3,wet:false},null,null,null],water:4,kind:0,stock:[0,0,0,0,0,0]}}
function springUI(){
 const button=get('wander')
 button.hidden=!talk.hidden||opening()||!!s.coast||riding()
 const text=s.returnTo?'산책길':s.stage<=1?'둘러보기':'내 하루'
 if(button.textContent!==text)button.textContent=text
 const phase=get('timeIcon').dataset.phase
 get('hud').dataset.light=phase
 get('hud').classList.toggle('storyGoal',!s.returnTo&&(opening()||s.stage>0))
}
const playBox=get('play')
function springPanel(title,sub,choices){
 // Opening on canvas pointerup can deliver the same tap's click into this modal.
 let pressedInside=false
 playBox.onpointerdown=()=>{pressedInside=true}
 playBox.onclick=null
 stop();get('help').hidden=get('toast').hidden=true
 playBox.className='sheet'
 playBox.innerHTML='<small>사 과 꽃 너 머　 /　'+(s.returnTo?'앤의 농장':'첫 번째 봄')+'</small><h2></h2><p></p><div id="springOpts"></div><button class="dismiss" aria-label="닫기">×</button>'
 playBox.querySelector('h2').textContent=title
 playBox.querySelector('p').textContent=sub
 playBox.querySelector('.dismiss').onclick=e=>{if(!e.isTrusted||!e.detail||pressedInside)playBox.close()}
 for(const [name,detail,fn] of choices){
  const b=document.createElement('button')
  b.innerHTML='<span></span><small></small>'
  b.firstChild.textContent=name;b.lastChild.textContent=detail
  b.onclick=e=>{if(e.isTrusted&&e.detail&&!pressedInside)return;playBox.close();fn()}
  get('springOpts').append(b)
 }
 if(!playBox.open)playBox.showModal()
}
function travel(t){if(t===stops[4])return garden();stop();approach(t)}
get('wander').onclick=()=>{
 if(s.returnTo)return trails()
 const a=spring(),opts=[]
 const station=!s.room&&s.stage<=1
 if(station){
  opts.push(['산벚나무',a.best?'꽃잎 받기 · 최고 '+a.best+'점':'바람에 흩날리는 꽃잎 받기',()=>travel(finds[0])],
  ['지붕널 더미',a.name||'나만 아는 장소에 이름 붙이기',()=>travel(finds[1])],
  [s.stage?'마차에 오르기':'매슈에게 가기',s.stage?'호텔 마당으로':'첫인사를 나눠요',()=>travel(events[s.stage])])
 }
 opts.push(['텃밭으로','내가 가꾸는 작은 정원',()=>{enterFarm();garden()}],['농장으로','놀고 돌아오면 지금 자리에 있어요',enterFarm])
 if(!s.stage&&!s.observed)opts.push(['제1장부터 읽기','린드 부인이 궁금해한 것',()=>{s.intro=0;save();update();introAct()}])
 if(!station)opts.push(['여행 수첩','지도와 발견한 것들',openMap])
 springPanel('어디로 가 볼까?',station?'기차는 떠났고, 아직 해가 지려면 조금 남았어.':'잠시 길을 벗어나도 좋아요.',opts)
}
function trails(){
 const a=spring(),l=life()
 springPanel('갈림길',l.day+'일째 '+hours[l.time]+'　·　꽃잎 '+a.petals+'장　·　수확 '+a.harvest+'회',
 [[4,'텃밭',a.plots.some(Boolean)?'심어 둔 작물 보기':'씨앗 심기'],[3,'과수원','꽃잎 받기'],[1,'헛간','쉬며 시간 보내기'],[2,'밤색 암말','당근 건네기'],[6,'꽃밭','데이지 찾기'],[5,'우물','물 긷기'],[7,'시냇가','조약돌 찾기']].map(([i,t,d])=>[t,d,()=>travel(stops[i])]).concat([
 ['오늘의 농장','시간 보내기 · 잠자기',dayBook],['꽃고리',a.wreath?'이정표에 걸어 두었어요':'이정표에 걸 꽃 장식 만들기',weave],
 ['이야기로 돌아가기','산책을 시작한 곳으로',leaveFarm]]))
}
function weave(){
 const a=spring(),b=life().bag
 if(a.wreath)return thread('garland')?nextThread('garland'):toast('갈림길 이정표에 내 꽃고리가 걸려 있어요')
 const ready=a.petals>=5&&b.daisy
 springPanel('봄을 엮는 꽃고리','꽃잎 '+a.petals+' / 5장　·　데이지 '+(b.daisy||0)+' / 1송이',
 [...(ready?[['꽃고리 엮기','갈림길에 내 흔적 남기기',()=>{a.petals-=5;b.daisy--;a.wreath=true;record('garland','이정표에 꽃고리를 걸었다.');save();navigate(482,553);toast('산책길에 봄을 걸어 두었어요')}]]:[]),
 ['과수원','꽃잎 받기',()=>travel(stops[3])],['꽃밭','데이지 따기',()=>travel(stops[6])]])
}
function stationPlay(i){
 const a=spring(),f=finds[i]
 function keep(){if(!s.seen.includes(i))s.seen.push(i);save()}
 if(!i)return springPanel('산벚나무',f[4],[['꽃잎 받기','바구니를 움직여 봐요',()=>{keep();catchPetals(false)}],['가지 아래서 상상하기',f[3],()=>{keep();speak([['앤',f[4]]])}]])
 const choices=['달빛 궁전','기다림의 섬','내일의 발코니'].map(name=>[name,'',()=>{a.name=name;keep();toast('수첩에 적었어요 · '+name)}])
 springPanel('지붕널 위에서','여기 앉아 누군가를 기다리는 동안, 이 자리에 이름을 붙인다면?',choices)
 const field=document.createElement('form')
 field.innerHTML='<input maxlength="12" placeholder="내가 지은 이름" aria-label="내가 지은 이름" required><button>기록</button>'
 field.onsubmit=e=>{e.preventDefault();const v=field.firstChild.value.trim();if(!v)return;a.name=v;keep();playBox.close();toast('수첩에 적었어요 · '+v)}
 playBox.append(field)
}
function stationTalk(lines,base){
 if(lines!==events[0][3]||!s.spring)return base
 const a=spring(),extra=[]
 if(a.name)extra.push(['앤','저 지붕널에 앉아서 이름까지 지었어요. ‘'+a.name+'’ 어때요?'],['매슈','글쎄다, 이름이 생기니 저 자리가 좀 달라 보이는구나.'])
 if(a.stationCatch)extra.push(['앤','아저씨가 오실 때까지 꽃잎을 받았어요. 한 장은 책에 끼워 둘래요.'],['매슈','그럼 오늘을 펼쳐 볼 수 있겠구나.'])
 return [...base.slice(0,2),...extra,...base.slice(2)]
}
function waypost(){
 c.save()
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 oval(4,-1,20,4,'#4c2e204f')
 rect(-4,-60,8,60,'#553224');rect(-3,-59,5,58,'#ad6c39');rect(-3,-58,1,51,'#e8ac62')
 rect(-5,-61,10,3,'#673720');rect(-4,-61,8,1,'#ffc176')
 for(const [y,d,col,ink] of [[-54,-1,'#af6335','#ffd797'],[-39,1,'#466858','#eae2ad'],[-24,-1,'#985432','#fcd690']]){
  c.save();c.translate(0,y);c.scale(d,1)
  for(let j=0;j<13;j++){
   const w=39+6-Math.abs(j-6)
   rect(-19,j,w,1,j===0||j>=11?'#573022':j===1?ink:col)
   if(j>1&&j<11)rect(-18+j*7%21,j,4+j%5,1,j%2?'#ffd09933':'#31181228')
  }
  rect(-18,2,1,8,'#653b24');rect(-16,5,2,2,'#47362a');rect(-16,5,1,1,'#fff1ba')
  rect(6,5,11,2,ink)
  for(let i=0;i<5;i++)rect(13+i,2+i,2,9-2*i,ink)
  c.restore()
  if(y===-54){rect(0,y+5,7,5,'#ffdb92');rect(2,y+7,3,3,'#81462c');for(let i=0;i<4;i++)rect(3-i,y+2+i,2+2*i,1,'#723326')}
  else if(y===-39){oval(-5,y+7,3,3,'#fa7552');rect(-5,y+3,3,1,'#c8db6d');rect(-6,y+6,1,1,'#fff5ce')}
  else {oval(3,y+6,3,3,'#ffefd0');oval(3,y+6,1.5,1.5,'#ef9130')}
 }
 for(let i=0;i<10;i++)rect(-10+i*2,-(i*7%6),2,3,'#758335')
 flower(-9,-3,'#fff8db');flower(6,0,'#ffba79')
 if(spring().wreath)for(let j=0;j<15;j++)flower(Math.round(7*Math.cos(j*.42)),Math.round(-51+8*Math.sin(j*.42)),j%2?'#fff7d9':'#ff9da7')
 c.restore()
}
let gameFrame
function catchPetals(farm){
 stop();playBox.className='wind'
 playBox.innerHTML='<canvas id="windField" tabindex="0" aria-label="꽃잎 받기"></canvas><div id="tally"></div><button class="dismiss" aria-label="그만두기">×</button>'
 playBox.showModal()
 const cv=get('windField'),ctx=cv.getContext('2d'),a=spring()
 let x=.5,target=x,age=0,score=0,count=0,combo=0,last=0,held=0,finished=false
 const drops=Array.from({length:19},(_,j)=>({x:.15+Math.random()*.7,start:j*.78,kind:j%5===4?2:j%4===2?1:0,rate:2.6+Math.random()*.8}))
 function finish(){
  if(finished)return
  finished=true;cancelAnimationFrame(gameFrame);playBox.close()
  if(!farm&&count)a.stationCatch=true
  a.petals+=count;a.best=Math.max(score,a.best)
  if(farm&&count){remember('blossom');record('wind'+life().time,'사과꽃 아래에서 꽃잎을 받았다.')}
  save()
  springPanel('바구니 속의 봄',score+'점　·　최고 '+a.best+'점　·　꽃잎 '+count+'장 획득',[
   ['다시 해 보기','바람의 방향이 바뀌어요',()=>catchPetals(farm)],
   farm?['꽃고리 만들기','모은 꽃잎 '+a.petals+'장',weave]:[s.stage?'마차로':'매슈에게 가기',s.stage?'호텔 마당':'역에서 만난 사람',()=>travel(s.stage?events[1]:events[0])],
   ['더 둘러보기','',()=>{}]])
 }
 playBox.querySelector('.dismiss').onclick=()=>{finished=true;cancelAnimationFrame(gameFrame);playBox.close()}
 const moveTo=e=>{target=Math.min(.96,Math.max(.04,e.clientX/innerWidth))}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);moveTo(e)}
 cv.onpointermove=e=>{if(e.buttons)moveTo(e)}
 cv.onkeydown=e=>{if(['ArrowLeft','KeyA'].includes(e.code))held=-1;if(['ArrowRight','KeyD'].includes(e.code))held=1}
 cv.onkeyup=()=>held=0;cv.focus()
 function frame(ms){
  if(finished||!playBox.open||!cv.isConnected)return
  const dt=last?Math.min(.05,(ms-last)/1000):0;last=ms;age+=dt
  const w=innerWidth,h=innerHeight,base=h*.83,bw=Math.max(72,Math.min(w*.19,120))
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  if(held)target=cap(target+held*dt*.84,0,1)
  x=cap(x+(target-x)*(1-Math.exp(-17*dt)),bw/2/w,1-bw/2/w)
  ctx.clearRect(0,0,w,h)
  for(const o of drops){
   const t=(age-o.start)/o.rate
   if(t<0||o.gone)continue
   const px=(o.x+.084*Math.sin(6*t+o.start))*w,py=t*base
   if(t>=1){
    o.gone=true
    if(Math.abs(x*w-px)<bw*.54){
     if(o.kind===2)combo=0
     else{count++;combo++;score+=(o.kind?3:1)+(combo>=3?1:0)}
    }else if(o.kind!==2)combo=0
    continue
   }
   ctx.save();ctx.translate(px,py);ctx.rotate(t*5);ctx.shadowColor='#67321f';ctx.shadowBlur=5
   ctx.fillStyle=['#fff4eb','#ffcd56','#77ae51'][o.kind]
   if(o.kind===2){ctx.beginPath();ctx.ellipse(0,0,7,16,0,0,7);ctx.fill();ctx.fillStyle='#305d38';ctx.fillRect(-1,-9,2,24)}
   else{
    for(let i=0;i<5;i++){ctx.rotate(1.2566);ctx.beginPath();ctx.ellipse(0,7,6,9,0,0,7);ctx.fill()}
    ctx.fillStyle='#e58039';ctx.beginPath();ctx.arc(0,0,4,0,7);ctx.fill()
   }
   ctx.restore()
  }
  ctx.save();ctx.translate(x*w,base);ctx.scale(bw/100,bw/100)
  ctx.lineWidth=5;ctx.strokeStyle='#7c4020';ctx.beginPath();ctx.ellipse(0,0,36,34,0,Math.PI,Math.PI*2);ctx.stroke()
  for(let i=0;i<6;i++){
   ctx.fillStyle=i%2?'#ad602b':'#e8ac59';ctx.fillRect(-50+i*3,i*6,100-i*6,6)
   ctx.fillStyle='#67311e88';for(let j=-42+i*3;j<45-i*3;j+=13)ctx.fillRect(j,i*6,2,6)
  }
  ctx.fillStyle='#ffda84';ctx.fillRect(-51,-2,102,5);ctx.restore()
  get('tally').textContent=age<3?'좌우로 끌어 꽃을 받으세요 · 잎은 피하기':score+'점　'+combo+' 연속　·　'+Math.max(0,Math.ceil(17.8-age))+'초'
  if(age>17.8)return finish()
  gameFrame=requestAnimationFrame(frame)
 }
 gameFrame=requestAnimationFrame(frame)
}

