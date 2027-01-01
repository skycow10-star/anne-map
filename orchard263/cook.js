'use strict'
function cookStyle(id){
 return ({berry:'골라서 담기',potato:'손질해 굽기',pumpkin:'썰고 젓기',carrot:'썰고 젓기'})[id]||'모양 찍어 굽기'
}
function cook([id,name,usual,story,reply]){
 const l=life(),day=l.day,berry=id==='berry',potato=id==='potato',soup=['pumpkin','carrot'].includes(id)
 let topping=false
 const canCook=()=>l.day===day&&!l.done.includes('meal')&&(!id||l.bag[id]>0)&&(!topping||l.bag.berry>0)
 if(!farmReady()||!canCook())return
 const steps=berry?['pick','plate','serve']:soup?['cut','mix','cream','serve']:potato?['clean','score','oven','serve']:['mix','shape','oven','serve']
 springPanel(name,'',[])
 playBox.className='pantry'
 playBox.innerHTML='<div class="counter"><canvas width="720" height="720" tabindex="0" aria-label="요리판"></canvas><section><small></small><h2></h2><p aria-live="polite"></p><meter min="0" max="1" aria-label="진행"></meter><footer></footer></section></div><button class="dismiss" aria-label="요리 그만두기">×</button>'
 const find=q=>playBox.querySelector(q),cv=find('canvas'),c=cv.getContext('2d'),hint=find('p'),buttons=find('footer'),meter=find('meter')
 find('h2').textContent=name
 find('.dismiss').onclick=()=>playBox.close()
 c.scale(2,2)
 const tau=Math.PI*2,ring=(n,r,off=0)=>Array.from({length:n},(_,i)=>[180+r*Math.cos(i*tau/n+off),180+r*Math.sin(i*tau/n+off)])
 const buns=[[128,124],[231,129],[128,230],[231,231]]
 const pick=ring(8,103,Math.random()*tau).concat([[180,180]])
 const ripe=new Set(Array.from({length:9},(_,i)=>i).sort(()=>Math.random()-.5).slice(0,5))
 const spots=ring(6,66,-.5),pieces=ring(5,81,-Math.PI/2)
 let stage,marks,progress,spoon,angle,turns,active,heat=0,frame,quality='',flower=false,plate=[],key=0
 const live=()=>cv.isConnected&&playBox.open
 const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
 function action(label,fn,secondary=false){
  const b=document.createElement('button')
  b.textContent=label;b.className=secondary?'secondary':''
  b.onclick=()=>{if(live()&&b.isConnected)fn()}
  buttons.append(b)
 }
 function oval(x,y,w,h,color,stroke='',a=0){
  c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fillStyle=color;c.fill()
  if(stroke){c.strokeStyle=stroke;c.lineWidth=1.6;c.stroke()}
 }
 function glaze(x,y,r,...colors){
  const g=c.createRadialGradient(x-r*.26,y-r*.34,2,x,y,r)
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
 }
 function fruit(x,y,red=true){
  c.save();c.translate(x,y);c.rotate(Math.sin(x)*.4)
  oval(2,6,21,24,'#5b1a1430')
  const path=new Path2D('M0 26 C-12 25 -35 -13 -14 -20 Q0 -26 14 -20 C35 -13 12 25 0 26')
  c.fillStyle=red?glaze(0,0,26,'#ff9670','#ef3f2b','#9c1826'):glaze(0,0,26,'#fff9c1','#d4df74','#849740')
  c.fill(path);c.lineWidth=1.4;c.strokeStyle=red?'#922920':'#627639';c.stroke(path)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)oval(i*(12-j*3),j*10+2,1.1,2,'#ffe18a')
  for(let i=-2;i<=2;i++)oval(7*i,-18+Math.abs(i),4,10,'#619346','#416334',-i*.8)
  oval(-10,-8,3,5,'#fff8d98c','',.5);c.restore()
 }
 function bread(x,y){
  const t=heat/100
  const col=t>.85?['#dc903a','#89431c','#44241a']:t>=.55?['#ffe198','#eb9a36','#a44715']:['#fff3c5','#f7d58b','#cc8a49']
  c.save();c.translate(x,y);c.scale(.89+t*.15,.89+t*.15)
  oval(1,6,42,40,'#71371055')
  for(let layer=2;layer>=0;layer--){
   const fill=layer?layer===2?col[2]:col[1]:glaze(0,0,43,...col)
   if(flower)for(let i=0;i<6;i++)oval(24*Math.cos(i*tau/6),layer*3+24*Math.sin(i*tau/6),19,19,fill)
   oval(0,layer*3,flower?26:40,flower?26:39,fill)
  }
  for(let i=0;i<28;i++)oval(Math.cos(i*2.4)*6*Math.sqrt(i),Math.sin(i*2.4)*6*Math.sqrt(i),1+i%3,.9,i%3?'#8c390948':'#fff7cd99','',i)
  if(flower)oval(0,0,10,10,'#f7b446','#b8672599')
  if(id==='honey'&&stage==='serve'){
   c.beginPath();c.moveTo(-25,-16);c.bezierCurveTo(68,-30,-68,18,23,14)
   c.strokeStyle='#b75b00';c.lineWidth=6;c.stroke();c.strokeStyle='#ffbe21';c.lineWidth=4;c.stroke()
  }
  c.restore()
 }
 function guide(x,y,r){
  c.save();c.setLineDash([6,5]);c.lineWidth=2.5;c.strokeStyle='#fffbd8';c.shadowColor='#713119';c.shadowBlur=5
  c.beginPath();c.arc(x,y,r,0,tau);c.stroke();c.restore()
 }
 function paint(){
  const art=get('supper'),w=art.naturalWidth/2,h=art.naturalHeight/2
  const tile=berry||stage==='serve'&&!soup?3:stage==='cut'||potato||stage==='shape'||stage==='oven'?1:soup?2:0
  if(w)c.drawImage(art,(tile%2)*w,(tile>>1)*h,w,h,0,0,360,360)
  if(stage==='mix'){
   c.save();c.translate(180,180);c.rotate(turns)
   for(let i=0;i<9;i++){
    c.rotate(tau/9)
    const radius=39+14*Math.sin(i*4)
    if(i/9>=progress)oval(0,radius,8+i%5,6+i%4,soup?'#e7750f':'#fff7e4','#ac5e2644',i)
    oval(0,102,15,2,'#fff7d47a','',.15)
   }
   c.restore()
   guide(180,180,80)
   const [x,y]=spoon
   c.save();c.translate(x,y);c.rotate(-.88)
   oval(2,-37,9,72,'#4d250952')
   oval(0,-47,7,68,'#cd8540','#763914')
   oval(0,0,19,28,'#e9ac5d','#713916');oval(0,0,14,22,glaze(0,0,22,'#b26123','#803913','#d58b43'));c.restore()
  }else if(berry){
   if(stage==='pick')pick.forEach(([x,y],i)=>{if(!marks.has(i))fruit(x,y,ripe.has(i))})
   else plate.forEach(([x,y])=>fruit(x,y))
  }else if(stage==='cut'){
   pieces.forEach(([x,y],i)=>{
    const cut=marks.has(i)
    for(const dx of cut?[-19,19]:[0]){
     oval(x+dx,y+3,cut?15:32,25,'#854011')
     oval(x+dx,y,cut?15:32,25,glaze(x+dx,y,32,'#ffd470','#ff9120','#d96108'),'#ae460b')
     oval(x+dx,y,cut?6:17,14,id==='carrot'?'#ef7015':'#ffc448')
    }
    if(!cut){c.fillStyle='#fffadc';for(let j=-25;j<25;j+=9)c.fillRect(x-1.5,y+j,3,6)}
   })
  }else if(soup){
   plate.forEach(([x,y])=>{
     oval(x+2,y+2,17,16,'#a5350038')
     for(let i=0;i<5;i++){
      const a=i*tau/5+x
      oval(x+10*Math.cos(a),y+10*Math.sin(a),10,7,glaze(x,y,21,'#ffe19d','#fff9df','#f6d28d'),'',a)
     }
     oval(x,y,6,6,glaze(x,y,6,'#fff37b','#ec9410'))
   })
  }else if(potato){
   oval(182,190,105,83,'#62351755')
   oval(180,180,105,83,glaze(180,180,110,'#ffe097','#ce8236',heat>85?'#35180e':'#80421b'),'#67331a')
   for(let i=0;i<36;i++)oval(180+15*Math.sqrt(i)*Math.cos(i*2.4),180+12*Math.sqrt(i)*Math.sin(i*2.4),2.6,1.4,'#71301088')
   spots.forEach(([x,y],i)=>{
    if(stage==='clean'&&!marks.has(i))oval(x,y,19,15,'#603212cc','#94561b',i)
    if(stage==='score'&&!marks.has(i))guide(x,y,14)
    if(stage==='score'&&marks.has(i)||stage==='oven'||stage==='serve')oval(x,y,4,7,'#592312','#e3a04b',.55)
   })
   if(stage==='serve'){oval(180,180,82,26,'#fff0a8','#93421f',-.3);c.fillStyle='#ffcd46';c.fillRect(161,161,38,35)}
  }else buns.forEach(([x,y],i)=>{
   if(stage==='shape'&&!marks.has(i))guide(x,y,39)
   else {
    bread(x,y)
    if(topping){c.save();c.translate(x,y);c.scale(.64,.64);fruit(0,0);c.restore()}
   }
  })
  if(stage==='oven'){c.fillStyle='rgba(108,35,8,'+Math.max(0,(heat-58)/160)+')';c.fillRect(0,0,360,360)}
 }
 function serve(who){
  if(!canCook()||!live())return
  playBox.close()
  if(id)l.bag[id]--
  if(topping)l.bag.berry--
  const art=soup?3:berry||potato?4:5
  const shape=!soup&&!potato&&!berry?(flower?'꽃 모양 ':'동그란 '):''
  const dish=(topping?'딸기를 얹은 ':'')+shape+name,guest=who==='매슈'?0:1
  l.served={day,art,name,who,id,quality,shape,topping}
  l.friends[guest]++
  const memory=quality==='살짝 그을린'?' 가장자리가 조금 탔다.':quality?' 노릇노릇 잘 구워졌다.':''
  record('meal',who+'와 '+dish+(soup||potato?'를':'을')+' 나누었다.'+memory,id||topping?1-guest:null)
  save()
  let scene=usual===who?story:'앤은 '+who+' 앞에 '+dish+' 한 접시를 살며시 내려놓았어요.'
  let line=usual===who?reply:guest?'네가 차린 식탁이니 네 몫도 넉넉히 담으렴.':'허어, 나하고 같이 먹으려고 기다렸니? 잘 왔구나.'
  if(quality==='살짝 그을린'){
   scene='문을 열자 고소한 냄새 뒤로 연기 한 줄기가 따라 나왔어요.'
   line=guest?'다음엔 이야기의 결말을 짓기 전에 오븐부터 보자꾸나.':'음, 난 이렇게 가장자리가 바삭한 게 좋더구나.'
  }else if(topping)line=guest?'그렇게 아끼던 딸기를 내 몫에도 얹었니? 고맙구나, 앤.':'맨 위에 딸기는 마지막 한 입을 위해 아껴 둬야겠구나.'
  else if(flower)line=guest?'접시에 꽃이 피었구나. 내일도 한 송이 피워 주겠니?':'어이쿠, 꽃잎 하나씩 따 먹으면 꽤 오래가겠는걸.'
  else if(soup&&who!==usual)line=guest?'크림으로 꽃을 그렸니? 숟가락을 어디다 넣어야 할지 모르겠구나.':'내 그릇에 작은 꽃밭이 생겼구나.'
  speak([['이야기',scene],[who,line]],()=>toast(name+' · 오늘의 일기에 남겼어요'))
 }
 function advance(){
  chime(620)
  start(steps[steps.indexOf(stage)+1])
 }
 function oven(){
  let last=performance.now()
  function tick(now){
   if(!live()||stage!=='oven')return
   if(!document.hidden)heat=Math.min(100,heat+Math.min(80,now-last)/80)
   last=now
   progress=heat/100
   const message=heat<55?'아직 속이 촉촉해요. 조금만 더 기다려요.':heat<=85?'지금이에요! 노릇한 빛이 돌 때 꺼내요.':'앗, 가장자리가 그을렸어요. 얼른 꺼내요!'
   if(hint.textContent!==message)hint.textContent=message
   refresh()
   if(heat<100)frame=requestAnimationFrame(tick)
  }
  buttons.replaceChildren()
  action('꺼내기',()=>{
   if(heat<55){hint.textContent='조금 더 익혀야 해요.';return}
   cancelAnimationFrame(frame)
   quality=heat<=85?'노릇하게 구운':'살짝 그을린'
   advance()
  })
  if(reduced.matches){heat=70;tick(last);cancelAnimationFrame(frame)}
  else tick(last)
 }
 function refresh(){
  meter.value=progress
  const phase=steps.indexOf(stage)+1
  find('small').textContent=stage==='serve'?(quality||'오늘의 식탁'):phase+' / '+(steps.length-1)+'　·　'+({mix:'둥글게 젓기',shape:'모양 찍기',oven:'오븐 앞에서',clean:'흙 털기',score:'구멍 내기',pick:'딸기 고르기',plate:'접시 꾸미기',cut:'재료 썰기',cream:'크림 꽃 피우기'})[stage]
  paint()
 }
 function start(next){
  stage=next;marks=new Set();progress=turns=key=0;angle=active=null;spoon=[115,180]
  cv.dataset.stage=stage
  buttons.replaceChildren()
  hint.textContent={
   mix:'점선을 따라 손가락으로 두 바퀴 저어요. 한 점씩 짚어도 돼요.',
   shape:'모양을 고르고 점선 네 곳에 반죽을 찍어요.',
   pick:'연두빛 딸기는 더 익도록 두고 빨간 딸기 다섯 알을 골라요.',
   plate:'접시 안에 딸기 다섯 알을 마음대로 놓아요.',
   cream:'수프 위를 톡톡 짚어 크림 꽃을 세 송이 이상 피워요.',
   cut:'흰 선을 따라 쓸거나 톡 눌러 다섯 조각을 반으로 잘라요.',
   clean:'갈색 흙이 묻은 곳을 문질러 씻어요.',
   score:'점선을 짚어 김이 빠져나갈 구멍을 내요.',
   oven:'노릇한 빛이 돌면 꺼내요. 너무 오래 두면 가장자리가 타요.',
   serve:'누구와 함께 먹을까요?'
  }[stage]
  if(stage==='shape'){
   const toggle=()=>{buttons.replaceChildren();['동그라미','꽃 모양'].forEach((label,i)=>action(label,()=>{flower=!!i;toggle();paint()},!!i!==flower))}
   toggle()
  }
  if(stage==='plate'||stage==='cream'){
   action('한 수 전',()=>{plate.pop();updatePlate()},true)
   action('다 담았어요',()=>{if(progress===1)advance();else hint.textContent=berry?'딸기 '+(5-plate.length)+'알을 더 놓아요.':'꽃을 세 송이 이상 피워 보세요.'})
  }
  if(stage==='oven')action('오븐에 넣기',oven)
  if(stage==='serve'){
   progress=1
   action('매슈와',()=>serve('매슈'))
   action('마릴라와',()=>serve('마릴라'))
   if(steps.includes('shape')&&l.bag.berry>0){
    action('딸기 1개 얹기',()=>{
     topping=!topping
     buttons.lastChild.textContent=topping?'딸기 빼기':'딸기 1개 얹기'
     paint()
    },true)
   }
  }
  refresh()
 }
 function updatePlate(){
  progress=Math.min(1,plate.length/(berry?5:3))
  hint.textContent=progress===1?'예쁘게 담겼어요! 이대로 식탁에 올릴까요?':berry?'남은 딸기 '+(5-plate.length)+'알을 접시에 놓아요.':'꽃을 '+(3-plate.length)+'송이 더 피워요.'
  refresh()
 }
 function touch(p){
  const [x,y]=p,r=distance(p,[180,180])
  if(stage==='mix'){
   if(r<32||r>143){angle=null;return}
   const a=Math.atan2(y-180,x-180)
   if(angle!==null){
    const delta=Math.atan2(Math.sin(a-angle),Math.cos(a-angle))
    if(Math.abs(delta)<1.65)turns+=delta
   }
   const old=Math.floor(progress*4)
   progress=Math.min(1,Math.abs(turns)/(tau*2-.1))
   if(Math.floor(progress*4)>old)chime(420+progress*130)
   spoon=p;angle=a
   if(progress===1)return advance()
   return refresh()
  }
  if(stage==='cream'||stage==='plate'){
   if(plate.length>=(berry?5:12))return
   if(r>(berry?91:105)||plate.some(q=>distance(p,q)<(berry?44:32))){
    hint.textContent='가운데 빈 곳에 조금 띄워 놓아 봐요.';return
   }
   plate.push(p);chime(480+plate.length*36);return updatePlate()
  }
  const targets={shape:buns,clean:spots,score:spots,cut:pieces,pick}[stage]
  if(!targets)return
  const i=targets.findIndex(q=>distance(p,q)<(stage==='shape'?46:32))
  if(i<0||marks.has(i))return
  if(stage==='pick'&&!ripe.has(i)){hint.textContent='이건 아직 새콤하겠어. 빨갛게 익은 건 어디 있을까?';return}
  marks.add(i);progress=marks.size/(stage==='pick'?5:targets.length)
  if(progress===1)return advance()
  chime(400+marks.size*45);refresh()
 }
 function point(e){
  const b=cv.getBoundingClientRect()
  return [(e.clientX-b.left)*360/b.width,(e.clientY-b.top)*360/b.height]
 }
 cv.onpointerdown=e=>{
  if(active!==null||!live())return
  cv.setPointerCapture(e.pointerId);active=e.pointerId;touch(point(e))
 }
 cv.onpointermove=e=>{if(active===e.pointerId&&['mix','clean','cut'].includes(stage))touch(point(e))}
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=e=>{if(active===e.pointerId)active=null}
 cv.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))return
  e.preventDefault();e.stopPropagation()
  const targets={mix:ring(12,80),shape:buns,clean:spots,score:spots,cut:pieces,pick,plate:ring(5,72),cream:ring(8,76)}[stage]
  if(!targets)return
  const previous=stage
  if(e.key.startsWith('Arrow'))key=(key+(e.key==='ArrowLeft'?-1:1)+targets.length)%targets.length
  else{const p=targets[key];key=(key+1)%targets.length;touch(p)}
  if(previous===stage&&key<targets.length&&stage!=='mix'){paint();guide(...targets[key],28)}
 }
 start(steps[0])
 if(!get('supper').naturalWidth)get('supper').addEventListener('load',()=>{if(live())paint()},{once:true})
 cv.focus({preventScroll:true})
}
