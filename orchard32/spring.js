'use strict'
const get=id=>document.getElementById(id)
function spring(){return s.spring??={petals:0,best:0,harvest:0,plots:[{kind:0,days:2,age:.5,wet:false},{kind:1,days:2,age:1,wet:true},{kind:2,days:1,age:1/3,wet:false},null,null,null],water:4,kind:0,stock:[0,0,0,0,0,0]}}
function springUI(){
 const button=get('wander')
 if(s.quest){button.hidden=!talk.hidden;button.textContent='이야기';return}
 button.hidden=!talk.hidden||(!stationTime()&&!farmReady())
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
 playBox.innerHTML='<small>사 과 꽃 너 머　 /　'+(farmReady()?season().label:'첫 번째 봄')+'</small><h2></h2><p></p><div id="springOpts"></div><button class="dismiss" aria-label="닫기">×</button>'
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
 playBox.scrollTop=0
}
function travel(t){if(t===stops[4])return garden();stop();approach(t)}
get('wander').onclick=()=>{
 if(s.quest)return chapterMenu()
 if(farmReady())return s.returnTo?trails():dayBook()
 const a=spring(),opts=[]
 const station=stationTime()
 if(station){
  opts.push(['산벚나무',a.best?'꽃잎 받기 · 최고 '+a.best+'점':'바람에 흩날리는 꽃잎 받기',()=>travel(finds[0])],
  ['지붕널 더미',a.name||'나만 아는 장소에 이름 붙이기',()=>travel(finds[1])],
  [s.stage?'마차에 오르기':'매슈에게 가기',s.stage?'호텔 마당으로':'첫인사를 나눠요',()=>travel(events[s.stage])])
 }

 if(!station)opts.push(['여행 수첩','지도와 발견한 것들',openMap])
 springPanel('어디로 가 볼까?',station?(s.stage?'매슈 아저씨와 마차에 오르기 전에 조금 더 둘러볼까?':'기차는 떠났고, 아직 해가 지려면 조금 남았어.'):'잠시 길을 벗어나도 좋아요.',opts)
}
function trails(){
 const a=spring(),l=life()
 springPanel('갈림길',l.day+'일째 '+hours[l.time]+'　·　꽃잎 '+a.petals+'장　·　수확 '+a.harvest+'회',
 [[4,'텃밭',a.plots.some(Boolean)?'심어 둔 작물 보기':'씨앗 심기'],[3,'과수원','벌과 꽃길 잇기 · 꽃잎 받기'],[8,'닭장',l.eggReady?'둥지 살피기':'모이와 물'],[1,'헛간','쉬며 시간 보내기'],[2,'밤색 암말','쓰다듬기 · 당근 주기'],[6,'꽃밭','데이지 찾기'],[5,'우물','물 긷기'],[7,'시냇가','조약돌 찾기']].map(([i,t,d])=>[t,d,()=>travel(stops[i])]).concat([
 ['말과 놀기','발굽 인사 · 이름 짓기',()=>animalCare('mare')],['닭과 놀기','병아리 찾기 · 이름 짓기',()=>animalCare('hen')],
 ['내 하루','집으로 가기 · 시간 보내기',dayBook],['꽃고리',a.wreath?'이정표에 걸어 두었어요':'이정표에 걸 꽃 장식 만들기',weave],
 ['산책 전 장소로','처음 출발한 곳으로',leaveFarm]]))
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
 if(!i)return springPanel('산벚나무',f[4],[...(a.pressStock?[['책갈피 꾸미기','받아 둔 꽃으로 꾸며요',pressFlowers]]:[]),['꽃잎 받기','바구니를 움직여 봐요',()=>{keep();catchPetals(false)}],['가지 아래서 상상하기',f[3],()=>{keep();speak([['앤',f[4]]])}]])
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
 if(a.bookmark)extra.push(['앤','아저씨, 제 수첩에 오늘을 눌러 두었어요. 여기 꽃 세 송이 보이세요?'],['매슈','그래, 참 곱구나.'])
 else if(a.stationCatch)extra.push(['앤','아저씨가 오실 때까지 꽃잎을 받았어요. 한 장은 책에 끼워 둘래요.'],['매슈','그럼 오늘을 펼쳐 볼 수 있겠구나.'])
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
// Render the same Anne as the map, with both hands free and the basket in front.
function petalScene(farm){
 if(farm&&(!farmGround||farmSeason!==quarter()))buildFarm()
 const trees=props.filter(o=>o.kind===3)
 return make(480,320,0,0,()=>{
  if(farm){
   stamp(farmGround,-442,-58)
   for(const [x,y] of grove.slice().sort((a,b)=>a[1]-b[1])){
    const o=appleTree(x,y)
    stamp(o.img,x-442-o.ax,y-58-o.ay)
   }
  }else{
   stamp(land,-150,-380)
   for(const o of props)if(o.x<780&&o.y>370&&o.y<710)stamp(o.img,o.x-o.ax-150,o.y-o.ay-380)
  }
  const wash=c.createLinearGradient(0,0,0,320)
  wash.addColorStop(0,'#23322977');wash.addColorStop(.7,'#45321939');wash.addColorStop(1,'#ffe6ae19')
  c.fillStyle=wash;c.fillRect(0,0,480,320)
 })
}
function carryBasket(ctx,rig,x,base,z,bw,phase,pace,lean,count){
 ctx.save();ctx.translate(x,base);ctx.scale(z,z)
 ctx.imageSmoothingEnabled=false
 const step=Math.sin(phase)*pace,rise=Math.abs(step)*2
 ctx.fillStyle='#43230f55';ctx.beginPath();ctx.ellipse(0,51,24,4,0,0,7);ctx.fill()
 for(const d of [-1,1]){
  const foot=d*(6+Math.abs(step)*4),lift=Math.max(0,d*step)*5
  ctx.drawImage(indoors[1],d<0?37:50,94,13,21,foot-6.5,29-rise,13,21+rise-lift)
 }
 ctx.translate(0,-65-rise)
 ctx.transform(1,0,-lean*.07,1,lean*4.55,0)
 ctx.drawImage(rig.torso,-50,0)
 for(const [edge,d,sleeve] of rig.sleeves){
  ctx.save();ctx.translate(edge-50,44);ctx.rotate(-d*.16)
  ctx.drawImage(sleeve,-edge,-44);ctx.restore()
 }
 ctx.translate(0,65)
 const rect=(x,y,w,h,k)=>{ctx.fillStyle=k;ctx.fillRect(x,y,w,h)}
 const ellipse=(x,y,a,b,k)=>{ctx.fillStyle=k;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,7);ctx.fill()}
 ctx.save();ctx.scale(bw/(58*z),1)
 for(let i=0;i<18;i++){
  const width=28-Math.floor(i*.18+4*(i/17)**4)
  rect(-width,i,width*2,1,'#552d1a')
  rect(1-width,i,width*2-2,1,['#9e5124','#e7a95c','#c37a36'][i%3])
  for(let j=-width+3+(Math.floor(i/3)%2)*3;j<width-2;j+=6)rect(j,i,2,1,i%3?'#a7532188':'#feca74')
 }
 rect(-20,18,40,1,'#592e20')
 ellipse(0,0,29,6,'#59301e');ellipse(0,0,28,5,'#f4bf71');ellipse(0,0,26,4,'#79421d')
 for(let j=0;j<Math.min(count,10);j++){
  const fx=(j*13+20)%39-13,fy=-1-Math.floor(j/3)
  ellipse(fx,fy,4,2,j%3?'#fff9cf':'#ffb1af');ellipse(fx,fy,1,1,'#e99b44')
 }
 ctx.restore()
 for(const d of [-1,1]){
  const hand=d*19
  ellipse(hand,1,4,4,'#643522');ellipse(hand,0,3.3,3.7,'#dc8962')
  for(let i=-2;i<=2;i+=2)rect(hand+i,-2,1.5,4,'#ffcea0')
  ellipse(hand-d*3,-2,2,1.5,'#ffcc9d')
 }
 ctx.restore()
}
let gameFrame
function catchPetals(farm){
 if(farm?(!farmReady()||!s.returnTo):!stationTime())return
 stop();playBox.className='wind'
 playBox.innerHTML='<canvas id="windField" tabindex="0" aria-label="꽃잎 받기"></canvas><div id="tally"></div><button class="dismiss" aria-label="그만두기">×</button>'
 playBox.showModal()
 const cv=get('windField'),ctx=cv.getContext('2d'),a=spring()
 const scene=petalScene(farm),rig=buildRig(0,false,!farm)
 const bunch=[0,0,0]
 let phase=0,pace=0,lean=0,flash=0,tag=''
 let x=.5,target=x,age=0,score=0,count=0,combo=0,last=0,held=0,finished=false
 const drops=Array.from({length:19},(_,j)=>({x:.15+Math.random()*.7,start:j*.78,kind:j%5===4?2:j%4===2?1:0,rate:2.6+Math.random()*.8}))
 function finish(){
  if(finished)return
  finished=true;cancelAnimationFrame(gameFrame);playBox.close()
  if(!farm&&count){
   a.stationCatch=true
   a.pressedTotal=bunch.map((n,i)=>n+(a.pressedTotal?.[i]||0))
   if(a.pressedTotal.reduce((a,b)=>a+b,0)>=3)a.pressStock=a.pressedTotal.slice()
  }
  a.petals+=count;a.best=Math.max(score,a.best)
  if(farm&&count){remember('blossom');record('wind'+life().time,'사과꽃 아래에서 꽃잎을 받았다.')}
  save()
  springPanel('바구니 속의 봄',score+'점　·　최고 '+a.best+'점　·　꽃잎 '+count+'장 획득',[
   ...(!farm&&a.pressStock?[['책갈피 꾸미기','내가 받은 꽃 세 송이로',pressFlowers]]:[]),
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
  const w=innerWidth,h=innerHeight,bw=Math.max(72,Math.min(w*.19,120,h*.275)),z=Math.min(bw/58,h*.00385),base=h-54*z-Math.max(12,h*.03)
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  if(held)target=cap(target+held*dt*.84,0,1)
  const prev=x
  x=cap(x+(target-x)*(1-Math.exp(-17*dt)),bw/2/w,1-bw/2/w)
  const dx=(x-prev)*w,k=1-Math.exp(-dt*18)
  const speed=dt?cap(dx/(dt*z*160),-1,1):0
  lean+=(speed-lean)*k;pace+=(Math.abs(speed)-pace)*k
  phase+=Math.min(dt*21,Math.abs(dx)/z*.16)
  const zoom=Math.max(w/480,h/320),sw=w/zoom,sh=h/zoom
  ctx.drawImage(scene,(480-sw)/2,320-sh,sw,sh,0,0,w,h)
  carryBasket(ctx,rig,x*w,base,z,bw,phase,pace,lean,count)
  for(const o of drops){
   const t=(age-o.start)/o.rate
   if(t<0||o.gone)continue
   const px=(o.x+.084*Math.sin(6*t+o.start))*w,py=t*base
   if(t>=1){
    o.gone=true
    if(Math.abs(x*w-px)<bw*.54){
     if(o.kind===2)combo=0
     else{
      count++;combo++;score+=(o.kind?3:1)+(combo>=3?1:0)
      bunch[o.kind]++
      const bonus=combo%3===0
      if(bonus&&!farm)bunch[2]++
      tag=bonus&&!farm?'분홍 꽃 한 송이 더!':combo+' 연속'
      flash=age+.55
      if(s.effects)chime(510+Math.min(combo,7)*50)
     }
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
  if(age<flash){
   ctx.save();ctx.font='bold 16px Menu';ctx.textAlign='center'
   ctx.shadowColor='#451a20';ctx.shadowBlur=6;ctx.fillStyle='#fff0c7'
   ctx.fillText(tag,cap(x*w,76,w-76),base-72*z-(flash-age)*-18-15);ctx.restore()
  }
  get('tally').textContent=age<3&&!farm?'꽃 세 송이로 책갈피 만들기 · 잎은 피해요':age<3?'좌우로 끌어 꽃 받기 · 잎은 피해요':score+'점　'+combo+' 연속　·　'+Math.max(0,Math.ceil(17.8-age))+'초'
  if(age>17.8)return finish()
  gameFrame=requestAnimationFrame(frame)
 }
 gameFrame=requestAnimationFrame(frame)
}


// Keep one pressed-flower strip in the journal, editable while still at the station.
function pressedStrip(seq){
 const strip=document.createElement('div')
 strip.className='flowerStrip'
 strip.setAttribute('aria-label','꽃 책갈피')
 for(let i=0;i<3;i++){
  const bud=document.createElement('span')
  bud.className='petal'+(seq[i]??'Blank')
  bud.textContent=seq[i]==null?'·':['✿','❀','✽'][seq[i]]
  strip.append(bud)
 }
 return strip
}
function pressFlowers(){
 const a=spring(),seq=[],stock=a.pressStock.slice()
 springPanel('책갈피에 담은 봄','꽃 세 송이를 차례로 눌러 책갈피에 놓아 봐요.',[])
 const opts=get('springOpts')
 opts.className='pressOpts'
 function refresh(){
  opts.replaceChildren(pressedStrip(seq))
  const button=(name,fn,disabled)=>{
   const b=document.createElement('button');b.textContent=name;b.disabled=disabled;b.onclick=fn;opts.append(b)
  }
  stock.forEach((n,i)=>{
   button(['흰 꽃','금빛 꽃','분홍 꽃'][i]+' · '+n,()=>{stock[i]--;seq.push(i);refresh()},!n||seq.length===3)
  })
  button('한 송이 빼기',()=>{stock[seq.pop()]++;refresh()},!seq.length)
  button('수첩에 끼우기',()=>{
   a.bookmark=seq.slice();save();playBox.close()
   speak([['앤',seq[1]===1?'한가운데에 햇살을 한 방울 숨겨 뒀어. 비 오는 날에 펼쳐 봐야지!':seq[1]===2?'이 분홍빛은 꼭 누가 내 이름을 다정하게 불러 줄 때의 기분 같아.':'이 책을 펼치면 언제라도 이 나무 아래로 돌아올 수 있을 거야.']])
  },seq.length!==3)
 }
 refresh()
}
