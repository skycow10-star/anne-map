'use strict'
function animalData(id){
 const l=life()
 l.pets??={}
 return l.pets[id]??={name:'',trust:0,days:0,last:0}
}
function animalName(id){
 return animalData(id).name||(id==='mare'?'밤색 암말':'갈색 암탉')
}
function animalRank(id){
 return ['조심스러운 첫인사','익숙한 발소리','다정한 친구','둘도 없는 단짝'][Math.min(3,Math.floor(animalData(id).trust/2))]
}
function petMemory(id){
 return id==='mare'?'주머니는 비어 있었는데 먼저 울타리까지 달려와 주었다. 당근이 아니라 나를 기다렸던 거야!':'작은 발자국을 세어 보았다. 내 발자국 둘 옆에 콕콕 찍힌 커다란 별 둘, 그리고 아주 조그만 별 여섯.'
}
function coopPage(){animalCare('hen')}
const animalCuts=[
 [38,22,335,362],[433,34,349,349],[848,48,365,339],
 [49,411,320,391],[435,495,388,279],[928,478,240,300],
 [22,850,369,379],[431,872,383,322],[850,844,391,360],
 [138,120,411,419],[812,52,330,540],[76,761,490,360],[728,680,440,496]
]
function animalCare(id){
 if(!farmReady()||!s.returnTo)return
 const l=life(),day=l.day,pet=animalData(id),mare=id==='mare'
 const done=key=>l.done.includes(key)
 if(mare)remember('horse')
 springPanel('','','')
 playBox.className='byre'
 playBox.innerHTML=`<div class="petLayout"><div class="petScene"></div><section>
 <div class="petDay"></div><button class="petName"></button><div class="petHearts"></div>
 <div class="petRank"></div><p aria-live="polite"></p><footer></footer></section></div><button class="dismiss" aria-label="닫기">×</button>`
 const q=sel=>playBox.querySelector(sel),scene=q('.petScene'),bar=q('footer'),note=q('p')
 const live=()=>scene.isConnected&&playBox.open&&l.day===day
 let revision=0
 function later(ms,fn){
  const turn=revision
  setTimeout(()=>{if(live()&&turn===revision)fn()},ms)
 }
 function position(el,x,y){el.style.left=x+'%';el.style.top=y+'%'}
 function sprite(n,width){
  const atlas=get(n>=9?'plumeArt':'flockArt')
  const cv=document.createElement('canvas')
  cv.width=cv.height=200;cv.style.width=width+'%'
  const g=cv.getContext('2d')
  function pose(index){
   if(!atlas.naturalWidth)return
   const [x,y,w,h]=animalCuts[index],k=198/Math.max(w,h)
   g.clearRect(0,0,200,200);g.imageSmoothingQuality='high'
   g.drawImage(atlas,x,y,w,h,100-w*k/2,100-h*k/2,w*k,h*k)
  }
  cv.pose=pose
  if(atlas.naturalWidth)pose(n)
  else atlas.addEventListener('load',()=>pose(n),{once:true})
  return cv
 }
 function spot(label,x,y,width,fn,art=-1,cls=''){
  const b=document.createElement('button')
  b.type='button';b.className='petSpot '+cls;b.setAttribute('aria-label',label)
  position(b,x,y);b.style.width=width+'%'
  if(art>=0)b.append(sprite(art,100))
  b.onclick=()=>{if(live()&&b.isConnected)fn(b)}
  scene.append(b);return b
 }
 function action(text,fn,light=false){
  const b=document.createElement('button')
  b.textContent=text;b.className=light?'pale':''
  b.onclick=()=>{if(live()&&b.isConnected)fn()}
  bar.append(b)
  return b
 }
 function show(){
  q('.petDay').textContent=(mare?'헛간':'닭장')+'　·　'+day+'일째'
  q('.petName').textContent=animalName(id)
  q('.petName').setAttribute('aria-label',animalName(id)+' 이름 지어 주기')
  q('.petRank').textContent=animalRank(id)
  const hearts=q('.petHearts')
  hearts.setAttribute('aria-label','친밀도 '+pet.trust+' / 6')
  hearts.innerHTML=Array.from({length:6},(_,i)=>'<span class="'+(i<pet.trust?'lit':'')+'">♥</span>').join('')
 }
 function reset(tile,text){
  revision++
  bar.style.minHeight=''
  scene.classList.remove('closePet','atEase')
  scene.removeAttribute('tabindex');scene.removeAttribute('aria-label')
  scene.onpointerleave=scene.onlostpointercapture=scene.onkeydown=null
  scene.replaceChildren();bar.replaceChildren();scene.onpointerdown=scene.onpointermove=scene.onpointerup=scene.onpointercancel=null
  scene.dataset.tile=tile
  bar.style.visibility=''
  note.textContent=text
  show()
 }
 function friend(key,entry){
  if(done(key))return false
  if(pet.last!==day){pet.last=day;pet.days++}
  pet.trust=Math.min(6,pet.trust+1)
  if(pet.trust===6&&!pet.keepsake){
   pet.keepsake=day
   l.log.unshift(day+'일째 · '+animalName(id)+'와 단짝이 된 날. '+petMemory(id))
  }
  record(key,entry);show();update();return true
 }
 function sparkle(x,y){
  const heart=document.createElement('span')
  heart.className='petJoy';heart.textContent='♥';position(heart,x,y);scene.append(heart)
  setTimeout(()=>heart.remove(),960)
 }
 function movePoint(e){
  const r=scene.getBoundingClientRect()
  return [(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height]
 }
 function namePet(){
  if(!live())return
  home()
  bar.replaceChildren()
  note.textContent='내가 부를 이름을 지어 줄까?'
  const input=document.createElement('input')
  input.maxLength=8;input.placeholder=mare?'별빛':'모래알';input.value=pet.name
  input.setAttribute('aria-label','동물 이름')
  bar.append(input)
  const submit=action('이름 짓기',()=>{
   const name=input.value.trim()
   if(!name){input.focus();return}
   pet.name=name;save();update();home(name+'! 이제 이렇게 불러 줄게.')
  })
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)submit.click()}
  action('취소',()=>home(),true);input.focus()
 }
 q('.petName').onclick=namePet
 q('.dismiss').onclick=()=>{save();playBox.close();update()}
 function home(message){
  if(mare)stable(message)
  else if(l.eggReady)nest()
  else yard(message)
 }
 function switchAnimal(){
  playBox.close();goField(mare?8:2)
 }
 // Cross-fade the painted poses without moving the scenery or hit targets.
 function pose(which){
  const old=scene.querySelector('.marePose:last-of-type')||scene.querySelector('.marePose')
  if(old?.dataset.pose===which)return
  const panel=document.createElement('div')
  panel.className='marePose';panel.dataset.pose=which
  scene.append(panel)
  if(!reduced.matches)panel.animate([{opacity:0},{opacity:1}],{duration:140})
  if(old)later(145,()=>old.remove())
 }
 function strokes(initial){
  const height=bar.offsetHeight
  reset(0,'볼이나 목을 누른 채 천천히 쓸어 주세요.')
  bar.style.minHeight=height+'px'
  scene.classList.add('closePet')
  const hair=sprite(7,20),meter=document.createElement('div')
  hair.className='handBrush'
  meter.className='calmMeter'
  meter.setAttribute('role','progressbar')
  meter.setAttribute('aria-label','쓰다듬기')
  meter.setAttribute('aria-valuenow','0')
  scene.append(hair,meter)
  position(hair,36,66)
  pose('alert')
  const exit=action('돌아가기',()=>stable(undefined,phase===3),true)
  let pointer=null,prev,stamp=0,duration=0,phase=0
  // Count only movement on the animal. Very slow strokes still count, pauses don't.
  function rub(x,y,ms,travel){
   if(phase===3||!live()||x<0||x>100||y<0||y>100)return
   const cheek=((x-47)/41)**2+((y-45)/58)**2<1
   const neck=x<49&&y>34
   if(!cheek&&!neck)return
   duration+=Math.min(ms,85,travel*48)
   const pct=Math.min(100,Math.floor(duration/24))
   meter.style.setProperty('--calm',pct+'%')
   meter.setAttribute('aria-valuenow',pct)
   if(phase===0&&duration>=520){
    phase=1;pose('blink')
    note.textContent='눈을 깜빡이네. 이대로 조금만 더…'
    later(290,()=>{if(phase===1)pose('alert')})
   }
   if(phase===1&&duration>=1320){
    phase=2;pose('blink')
    note.textContent='눈을 감았네. 빗질이 마음에 드나 봐.'
   }
   if(phase===2&&duration>=2400){
    phase=3;pose('rest');scene.classList.add('atEase')
    friend('nuzzle',animalName(id)+'의 볼을 쓰다듬자 내 손에 살며시 기대 왔다.')
    sparkle(78,42)
    note.textContent=pet.trust>=4?'손을 떼려니까 코끝으로 살짝 붙들었어. 조금만 더 여기 있을게.':'고개를 내리고 가만히 기대 오네. 여기가 좋은 모양이야.'
    exit.textContent='다 쓰다듬었어'
    meter.classList.add('calm')
   }
  }
  function aim(e){
   const [x,y]=movePoint(e)
   const mobile=e.pointerType==='touch'
   position(hair,x,y-(mobile?8:3))
   hair.hidden=false
   return [x,y]
  }
  scene.onpointerdown=e=>{
   if(phase===3||pointer!==null||!e.isPrimary||e.button!==0)return
   pointer=e.pointerId
   scene.setPointerCapture(pointer)
   prev=aim(e);stamp=performance.now()
  }
  scene.onpointermove=e=>{
   if(!e.isPrimary)return
   const [x,y]=aim(e)
   if(pointer!==e.pointerId)return
   const now=performance.now(),travel=Math.hypot(x-prev[0],y-prev[1])
   if(travel>.25)hair.style.rotate=x<prev[0]?'-23deg':'-8deg'
   rub(x,y,now-stamp,travel)
   stamp=now;prev=[x,y]
  }
  scene.onpointerup=scene.onpointercancel=scene.onlostpointercapture=e=>{
   if(pointer===e.pointerId){
    pointer=null
    if(e.pointerType==='touch')hair.hidden=true
   }
  }
  scene.onpointerleave=()=>{if(pointer===null)hair.hidden=true}
  scene.tabIndex=0
  scene.setAttribute('aria-label','볼 쓰다듬기. 방향키로도 빗을 움직일 수 있어요.')
  scene.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return
   e.preventDefault()
   const move=(v,step)=>Math.max(13,Math.min(80,v+step))
   const a=parseFloat(hair.style.left),b=parseFloat(hair.style.top)
   const x=move(a,e.key==='ArrowLeft'?-4:e.key==='ArrowRight'?4:0)
   const y=move(b,e.key==='ArrowUp'?-4:e.key==='ArrowDown'?4:0)
   hair.hidden=false;position(hair,x,y);rub(x,y,80,Math.hypot(x-a,y-b))
  }
  if(initial)scene.onpointerdown(initial)
  else scene.focus({preventScroll:true})
 }
 function stable(message,afterMeal=false){
  const groomed=done('groom'),fed=done('feed')
  const greet=['귀를 쫑긋 세웠어. 갈기에 붙은 잎부터 살살 털어 줄까?','날 알아보고 코를 내미네. 오늘도 갈기를 빗어 줄게.','멀리서도 내 걸음 소리를 알아듣는구나!','눈을 감아도 나인 줄 알지? 우리만의 인사를 해 볼까?']
  reset(groomed||afterMeal?1:0,message||(!done('nuzzle')?'이마에서 볼까지 천천히 쓰다듬어 보세요.':greet[Math.floor(pet.trust/2)]))
  scene.onpointerdown=e=>{
   const [x,y]=movePoint(e)
   if(e.isPrimary&&e.button===0&&((x-48)**2+(y-46)**2<35**2||x<43&&y>35))strokes(e)
  }
  action('쓰다듬기',()=>strokes())
  if(!groomed)action('갈기 빗기',brush)
  if(!fed&&l.bag.carrot)action('당근 주기',carrot)
  if(groomed||pet.trust>=2)action(done('hoof')?'다시 인사':'발굽 인사',hoof,done('hoof'))
  if(!fed&&!l.bag.carrot)action('텃밭 가기',()=>{playBox.close();goField(4)},true)
  action('닭장으로',switchAnimal,true).classList.add('otherPet')
  if(groomed)sparkle(79,41)
 }
 function brush(){
  reset(0,'갈기를 따라 빗을 움직여요. 잎을 하나씩 눌러도 좋아요.')
  const tool=sprite(7,22);tool.className='petTool';position(tool,19,86);scene.append(tool)
  const leaves=[]
  function clearLeaf(leaf){
   if(!leaf.isConnected)return
   leaf.remove();chime(440+leaves.filter(n=>!n.isConnected).length*58)
   if(leaves.every(n=>!n.isConnected)){
    const wish=thread('feed')&&day>thread('feed').day
    friend('groom',animalName(id)+'의 헝클어진 갈기를 곱게 빗었다.')
    if(wish)grantWish('feed')
    stable(wish?'어제 당근을 준 날 기억했구나! 내 작은 소망이 이루어졌어.':'눈을 감고 목을 기댔어. 이젠 내 빗질을 좋아하나 봐.')
   }
  }
  const points=[[35,21],[22,34],[15,49],[11,65],[14,80]]
  points.forEach(([x,y],i)=>{
   const leaf=spot('갈기의 잎 '+(i+1),x+3*Math.sin(day+i),y,14,clearLeaf,8,'maneLeaf')
   leaf.firstChild.style.rotate=(day*47+i*80)+'deg'
   leaves.push(leaf)
  })
  let last=null
  function sweep(e){
   const [x,y]=movePoint(e),[a,b]=last||[x,y],dx=x-a,dy=y-b
   last=[x,y];position(tool,x,y)
   for(const leaf of leaves){
    const u=parseFloat(leaf.style.left)-a,v=parseFloat(leaf.style.top)-b
    const t=Math.max(0,Math.min(1,(u*dx+v*dy)/(dx*dx+dy*dy||1)))
    if(Math.hypot(u-t*dx,v-t*dy)<11)clearLeaf(leaf)
   }
  }
  scene.onpointerdown=e=>{last=null;scene.setPointerCapture(e.pointerId);sweep(e)}
  scene.onpointermove=e=>{if(scene.hasPointerCapture(e.pointerId))sweep(e)}
  action('잠시 쉬기',()=>stable(),true)
 }
 function carry(item,goal,finish,follow,release){
  let held=null
  item.onpointerdown=e=>{
   held=e.pointerId;item.setPointerCapture(held)
  }
  item.onpointermove=e=>{if(held===e.pointerId){position(item,...movePoint(e));follow?.(e)}}
  function putBack(){held=null;position(item,17,82);release?.()}
  item.onpointerup=e=>{
   if(held!==e.pointerId)return
   held=null
   const [x,y]=movePoint(e)
   if(Math.hypot(x-goal[0],y-goal[1])<(goal[2]||18))finish()
   else putBack()
  }
  item.onpointercancel=putBack
 }
 function carrot(){
  reset(0,'당근을 가까이 가져가 보세요. 코끝을 짚어도 돼요.')
  const target=[68,67]
  function feed(){
   if(!live()||done('feed')||!l.bag.carrot)return
   l.bag.carrot--;l.friends[0]++
   friend('feed','내가 기른 당근을 '+animalName(id)+'에게 건넸다.')
   const finish=()=>stable('아삭아삭! 손바닥까지 핥았어. 내일도 내 발소리를 기억할까?',true)
   if(reduced.matches)return finish()
   bar.style.visibility='hidden'
   note.textContent='가만, 당근 냄새를 맡고 있구나.'
   pose('lower')
   food.style.transition='left .32s ease-out,top .32s ease-out,rotate .32s'
   food.style.rotate='-90deg';food.style.scale='.62';position(food,63,93)
   later(340,()=>{food.remove();pose('bite');note.textContent='아삭, 아삭… 잘도 먹네!'})
   later(930,()=>pose('chew'))
   later(1570,()=>pose('rest'))
   later(1840,finish)
  }
  const muzzle=spot('코끝에 당근 건네기',...target,30,feed,-1,'petRing muzzle')
  const food=spot('당근',17,82,24,()=>{note.textContent='코끝으로 당근을 가져가 볼까?'},6)
  function track(e){
   if(!food.hasPointerCapture(e.pointerId)||done('feed'))return
   const [x,y]=movePoint(e)
   const near=Math.hypot(x-61,y-75)<31
   pose(near?'lower':'alert')
   position(muzzle,...(near?[56,81]:target))
   food.style.rotate=near?'-90deg':'0deg'
   food.style.scale=near?'.62':'1'
   if(near)position(food,63+(x-61)*.17,93)
  }
  carry(food,[61,75,23],feed,track,()=>{food.style.rotate='0deg';food.style.scale='1';pose('alert');position(muzzle,...target)})
  action('도로 넣기',()=>stable(),true)
 }
 function hoof(){
  reset(4,'말이 어느 발로 바닥을 두드리는지 살펴봐요.')
  const points=[[25,68],[73,68]],length=3+Math.floor(pet.trust/3)
  const pattern=[day%2,1-day%2]
  for(let k=2;k<length;k++)pattern.push((day+(day>>k)+k)%2)
  const beats=points.map((_,i)=>{
   const leg=document.createElement('span')
   leg.className='hoofLeg';leg.style.setProperty('--leg',i?'73%':'25%')
   scene.append(leg);return leg
  })
  const taps=[0,0]
  let locked=true,index=0
  function flash(i){
   const b=pads[i],leg=beats[i],token=++taps[i]
   leg.classList.remove('stamp');b.classList.remove('hit')
   void leg.offsetWidth
   leg.classList.add('stamp')
   later(reduced.matches?0:175,()=>{
    if(taps[i]!==token)return
    b.classList.add('hit');chime(i?355:255)
   })
   later(490,()=>{if(taps[i]===token){leg.classList.remove('stamp');b.classList.remove('hit')}})
  }
  const pads=points.map(([x,y],i)=>spot(['왼쪽 발굽','오른쪽 발굽'][i],x,y,44,()=>{
   if(locked)return
   if(i!==pattern[index]){
    index=0;note.textContent='앗, 순서가 엇갈렸어. 다시 한번 들어 볼까?'
    locked=true;later(750,play);return
   }
   flash(i);index++
   note.textContent='좋아, 그다음은?　'+index+' / '+length
   if(index===length){
    locked=true;again.disabled=true;note.textContent='톡톡, 우리 둘만의 인사야!'
    friend('hoof',animalName(id)+'와 둘만의 인사를 주고받았다.')
    later(420,()=>stable('앞발로 땅을 톡톡! 우리 둘만 아는 인사야.'))
   }
  },-1,'petRing hoofPad'))
  function play(){
   locked=true;index=0;again.disabled=true
   note.textContent='발굽을 톡톡! 왼쪽과 오른쪽을 잘 봐요. 모두 '+length+'번이에요.'
   pattern.forEach((v,k)=>later(440+k*760,()=>flash(v)))
   later(length*760+240,()=>{locked=false;again.disabled=false;note.textContent='이제 앤 차례! 같은 순서로 발굽을 짚어요.'})
  }
  const again=action('다시 보기',play)
  action('쉬기',()=>stable(),true);play()
 }
 function chickWalk(){
  reset(2,'마당을 짚어 암탉을 이끌어요. 모이 다섯 번 안에 병아리 셋을 만나 닭장으로 돌아와요.')
  const door=[35,43],bird=sprite(0,22),flock=[],line=[]
  const layouts=[[[16,76],[52,83],[82,50]],[[21,61],[70,83],[86,57]],[[23,85],[58,49],[81,78]]]
  let here=door,used=0,busy=false
  const trail=document.createElementNS('http://www.w3.org/2000/svg','svg')
  trail.setAttribute('viewBox','0 0 100 100')
  trail.innerHTML='<polyline fill="none" stroke="#fff1b8" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="1 3"/>'
  scene.append(trail)
  const points=[door]
  bird.className='henSprite';position(bird,...door);scene.append(bird)
  const gate=spot('닭장으로 돌아가기',...door,17,()=>lead(door),-1,'petRing')
  for(const [i,point] of layouts[day%3].entries()){
   const b=spot('병아리 '+(i+1),...point,14,()=>lead(point),12,'stray')
   flock.push({b,point})
  }
  function lead(to){
   if(busy||used>=5||to[1]<35||to[1]>94||to[0]<6||to[0]>94)return
   const [a,b]=here,dx=to[0]-a,dy=to[1]-b,len=Math.hypot(dx,dy)
   if(len<5)return
   busy=true;used++
   const ms=reduced.matches?0:Math.round(len*11)
   points.push(to);trail.firstChild.setAttribute('points',points.join(' '))
   bird.style.scale=dx<0?'-1 1':'1 1'
   bird.style.transitionDuration=ms+'ms'
   for(let t=0;t<ms;t+=110)later(t,()=>bird.pose(t%220?0:1))
   position(bird,...to)
   for(const chick of flock){
    const [x,y]=chick.point
    const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(len*len)))
    if(!chick.found&&Math.hypot(x-a-t*dx,y-b-t*dy)<12){
     chick.found=true;line.push(chick)
     later(ms*t,()=>{sparkle(x,y);chime(730)})
    }
   }
   line.forEach(({b},i)=>{
    b.style.transitionDuration=ms+'ms'
    position(b,to[0]+(to[0]>50?-1:1)*(10+i*9),to[1]+4+i%2*4)
   })
   here=to
   later(ms+60,()=>{
    bird.pose(0);busy=false
    if(line.length===3&&Math.hypot(to[0]-door[0],to[1]-door[1])<11){
     busy=true;chime(950)
     friend('chicks','병아리 세 마리를 엄마와 함께 닭장까지 데려다주었다.')
     note.textContent='하나, 둘, 셋! 조그만 솜뭉치들이 모두 돌아왔어.'
     gate.classList.remove('petRing')
    }else if(used===5)note.textContent='모이가 다 떨어졌네. 한 줄로 둘을 지나가면 모이를 아낄 수 있어!'
    else note.textContent='병아리 '+line.length+' / 3　·　모이 '+(5-used)+'번 남음. '+(line.length===3?'빛나는 닭장 입구로 돌아가요.':'다음 병아리는 어디 있지?')
   })
  }
  scene.onpointerup=e=>{if(e.target===scene)lead(movePoint(e))}
  action('다시 하기',chickWalk,true);action('마당으로',()=>yard())
 }
 function nest(){
  reset(3,'어느 둥지에 달걀이 있을까? 하얀 깃털이 두 장 붙은 자리를 찾아봐요.')
  const target=(day*7+Math.floor(day/3))%3,points=[[28,34],[71,34],[50,66]]
  let open=false
  points.forEach(([x,y],i)=>{
   const place=spot('둥지 '+(i+1)+(i===target?' 깃털 두 장':' 깃털 한 장'),x,y,32,b=>{
    if(open)return
    if(i!==target){b.disabled=true;b.style.opacity=.25;note.textContent='폭신한 지푸라기만 있네. 다른 둥지를 살펴볼까?';return}
    open=true;scene.querySelectorAll('.eggNest').forEach(el=>el.remove())
    gather(x,y)
   },-1,'eggNest')
   place.append(sprite(9,37))
   if(target===i)place.append(sprite(9,37))
  })
 }
 function gather(x,y){
  const count=l.nestEggs||1,bx=50,by=y>50?27:78
  let selected=null,held=null,origin,drag=false,placed=0
  chime(850)
  note.textContent='따뜻한 달걀이 '+count+'개! 바구니로 끌거나 달걀과 바구니를 차례로 짚어요.'
  const basket=spot('달걀 바구니',bx,by,43,()=>{
   if(selected)drop()
   else if(l.eggReady)note.textContent='먼저 짚 위에 놓인 달걀을 골라 볼까?'
  },-1,'eggBasket')
  basket.innerHTML=`<svg viewBox="0 0 160 120" aria-hidden="true">
   <defs>
    <linearGradient id="rimShade"><stop stop-color="#3b1604" stop-opacity=".7"/><stop offset=".42" stop-color="#ffdf8e" stop-opacity=".22"/><stop offset=".75" stop-color="#b15d15" stop-opacity=".15"/><stop offset="1" stop-color="#3c1304" stop-opacity=".75"/></linearGradient>
    <pattern id="eggBasketLinen" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#ffedbf"/><path stroke="#d05736" stroke-width="5" opacity=".37" d="M0 4h12M4 0v12"/></pattern>
    <pattern id="wicker" width="22" height="14" patternUnits="userSpaceOnUse">
     <rect width="22" height="14" fill="#8c441e"/>
     <path stroke="#db8c3d" stroke-width="6" d="M1 3h20M-10 10h20m2 0h20"/>
     <path stroke="#ffcc74" stroke-width="2" d="M2 2h17M0 9h8m6 0h8"/>
    </pattern>
   </defs>
   <g stroke="#713719" stroke-width="3">
    <path fill="none" stroke-width="12" d="M23 66C30 -9 130 -9 137 66"/>
    <path fill="none" stroke="#e9a24f" stroke-width="7" d="M23 65C30 -10 130 -10 137 65"/>
    <path fill="url(#wicker)" d="M9 57Q14 99 35 110Q80 122 125 110Q146 99 151 57Z"/>
    <path fill="url(#rimShade)" stroke="none" d="M9 57Q14 99 35 110Q80 122 125 110Q146 99 151 57Z"/>
    <ellipse cx="80" cy="57" rx="71" ry="21" fill="#81421d"/>
    <path fill="url(#eggBasketLinen)" d="M11 57Q31 40 51 49Q83 38 106 48Q134 42 149 57Q85 98 11 57Z"/>
    <path d="M9 57Q80 95 151 57" stroke="#ffc56a" stroke-width="6" fill="none"/>
    <path fill="#b84831" d="M55 74Q35 53 34 82L54 80L72 92Q87 65 55 74Z"/>
    <circle cx="55" cy="77" r="6" fill="#e97142"/>
   </g></svg>`
  function release(){
   held=null
   if(selected){position(selected,...origin);selected.classList.remove('lifted')}
   selected=null;basket.classList.remove('waiting')
  }
  function pick(egg){
   if(held!==null)return
   release();selected=egg;origin=[parseFloat(egg.style.left),parseFloat(egg.style.top)]
   egg.classList.add('lifted');basket.classList.add('waiting')
   note.textContent='살며시, 천 위에 내려놓자.'
  }
  function drop(){
   if(!selected||!l.eggReady)return
   const egg=selected
   release();egg.remove()
   const tucked=sprite(5,25)
   position(tucked,50+(placed%3-(Math.min(count,3)-1)/2)*22,46)
   tucked.style.rotate=(placed%3-1)*10+'deg'
   if(placed>=3)basket.querySelector("canvas").remove()
   basket.append(tucked);placed++;chime(600+placed%4*85)
   pack('egg');l.nestEggs=count-placed;l.eggReady=l.nestEggs>0
   if(l.eggReady){
    note.textContent='하나씩 폭신하게. 이제 '+l.nestEggs+'개 남았어.'
    if(!scene.querySelector('.eggFound'))fill()
   }else{
    record('egg','바구니에 따뜻한 달걀 '+count+'개를 담았다.')
    note.textContent='다 담았다! 품에 꼭 안고 가야지.'
    sparkle(bx,by-14)
    later(850,()=>yard('달걀을 담았어. 오늘도 모이를 따라올까?'))
   }
   save();update()
  }
  function fill(){
   const n=Math.min(3,count-placed)
   for(let i=0;i<n;i++){
    const egg=spot('달걀 '+(placed+i+1),x+15*(i-(n-1)/2),y-(i%2)*5,15,()=>{},5,'eggFound')
    egg.onclick=e=>{if(e.detail===0&&egg.isConnected&&live())pick(egg)}
    egg.onpointerdown=e=>{
     if(held!==null||e.button!==0)return
     pick(egg);held=e.pointerId;drag=false;egg.setPointerCapture(held)
    }
    egg.onpointermove=e=>{
     if(e.pointerId!==held)return
     const [a,b]=movePoint(e)
     if(Math.hypot(a-origin[0],b-origin[1])>9)drag=true
     if(drag)position(egg,a,b)
    }
    egg.onpointerup=e=>{
     if(e.pointerId!==held)return
     held=null
     const [a,b]=movePoint(e)
     if(Math.abs(a-bx)<23&&Math.abs(b-by)<17)drop()
     else if(drag){release();note.textContent='짚이 폭신해서 다행이야. 다시 담아 볼까?'}
    }
    egg.onpointercancel=()=>{if(selected===egg)release()}
    egg.onlostpointercapture=e=>{if(held===e.pointerId)release()}
   }
  }
  fill()
 }
 function yard(message){
  const fed=done('grain'),watered=done('drink')
  const count=l.grainTrail?.day===day?l.grainTrail.points.length:0
  const greet=pet.trust>=4?'병아리까지 마중 나왔어! 마당에 흩어진 옥수수를 가리켜 볼까?':pet.trust?'내 발소리를 알아듣네! 모이를 세 군데 다 먹으면 내일은 달걀이 두 개야.':'노란 옥수수가 보이나요? 모이가 흩어진 곳을 세 번 짚어 주세요.'
  reset(2,message||(watered?'오늘은 푹 쉬렴. 내일 아침 둥지를 살펴봐야지.':fed?'물통을 그릇까지 끌어다 놓거나 그릇을 톡 짚어 주세요.':greet))
  const trail=l.grainTrail?.day===day?l.grainTrail:(l.grainTrail={day,points:[],seeds:[]})
  const bird=sprite(0,25);bird.className='henSprite';scene.append(bird)
  const bowl=[82,74],perch=trail.perch||trail.points.at(-1)||[31,48]
  if(trail.facing)bird.style.scale=trail.facing
  position(bird,...(watered?[63,66]:perch))
  if(pet.trust>=4){
   const chick=sprite(12,11);chick.className='petChick';position(chick,watered?46:17,watered?70:48);scene.append(chick)
  }
  let busy=false
  function walk(to,finish,grain){
   busy=true
   const [x,y]=to,from=[parseFloat(bird.style.left),parseFloat(bird.style.top)]
   bird.style.scale=grain?grain.facing:'1 1'
   const ms=reduced.matches?0:Math.min(820,120+Math.hypot(x-from[0],y-from[1])*11)
   bird.style.transitionDuration=ms+'ms'
   bird.getBoundingClientRect()
   position(bird,x,y)
   for(let t=0;t<ms;t+=125)later(t,()=>bird.pose(Math.round(t/125)%2?0:1))
   later(ms,()=>{
    bird.pose(2)
    if(!reduced.matches){
     later(155,()=>{bird.pose(0);if(grain)grain.el.classList.add('pecked')})
     later(275,()=>bird.pose(2))
    }
    later(reduced.matches?190:470,()=>{bird.pose(0);busy=false;finish()})
   })
  }
  const dish=spot('물그릇',...bowl,22,()=>{
   if(!fed)note.textContent='먼저 마당에 모이를 세 번 뿌려 볼까?'
   else if(!watered)drink()
   else sparkle(65,53)
  },watered?4:11,'waterDish')

  function drink(){
   if(busy||done('drink'))return
   busy=true
   dish.replaceChildren(sprite(4,100));scene.querySelector('.pail')?.remove()
   walk([64,68],()=>{
    record('drink','물그릇에 맑은 물을 채웠다.')
    finishCare()
   })
  }
  function finishCare(){
   const bonus=trail.seeds.length===3&&pet.trust>=1
   if(bonus&&!done('henBonus'))record('henBonus','옥수수를 세 군데 다 먹었다. 내일은 달걀이 두 개!')
   friend('hen',animalName(id)+'에게 모이와 물을 주었다.')
   yard(bonus?'옥수수를 남김없이 먹었어! 내일은 달걀 두 개를 찾아보자.':'만족스러운 꼬꼬 소리! 내일은 둥지에 달걀이 있을 거야.')
  }
  if(!fed){
   const patches=[[19,64],[42,81],[65,53],[50,55],[23,81],[68,84]]
   const targets=[[0,1,2],[3,4,5],[0,3,5],[1,2,4]][(day-1)%4]
   const scatter=(x,y)=>{
    if(busy||x<5||x>95||y<39||y>92||Math.hypot(x-82,y-74)<10)return
    const k=targets.find(i=>!trail.seeds.includes(i)&&Math.hypot(x-patches[i][0],y-patches[i][1])<10)
    if(k!==undefined)scene.querySelector('[data-seed="'+k+'"]')?.remove()
    const grains=document.createElement('span')
    grains.className='crumbs';position(grains,x,y);scene.append(grains)
    const left=x>86||x>14&&x<parseFloat(bird.style.left)
    const landing=[x+(left?9:-9),y-9],facing=left?'-1 1':'1 1'
    walk(landing,()=>{
     trail.perch=landing;trail.facing=facing
     grains.remove()
     if(k!==undefined){
      trail.seeds.push(k);sparkle(x,y-11)
     }
     trail.points.push([x,y]);save()
     if(trail.points.length===3){
      record('grain','마당에 모이를 뿌리자 암탉이 쪼르르 따라왔다.')
      if(watered)finishCare()
      else yard()
     }else note.textContent='모이 '+trail.points.length+' / 3　·　옥수수 '+trail.seeds.length+' / 3'
    },{el:grains,facing})
   }
   for(const k of targets)if(!trail.seeds.includes(k)){
    const [x,y]=patches[k]
    const patch=spot('옥수수 '+(k+1),x,y,15,()=>scatter(x,y),-1,'ear')
    patch.dataset.seed=k
    patch.style.rotate=(k*37%50-25)+'deg'
   }
   scene.onpointerup=e=>{if(e.target===scene)scatter(...movePoint(e))}
   if(count)note.textContent='모이 '+count+' / 3　·　옥수수 '+trail.seeds.length+' / 3'
  }else if(!watered){
   const pail=spot('물통',17,82,22,()=>{note.textContent='오른쪽의 물그릇을 눌러 주세요.'},3,'pail')
   carry(pail,bowl,drink)
  }else{
   sparkle(62,46)
   if(pet.trust>=2){
    action(done('chicks')?'다시 소풍':'병아리 소풍',chickWalk)
    action('이름 부르기',()=>{
     if(busy)return
     note.textContent=animalName(id)+'! 여기야, 이리 와!'
     walk([44,81],()=>{sparkle(44,68);note.textContent='고개를 갸웃하더니 내 발밑까지 쪼르르 달려왔어.'})
    })
   }
   action('부엌으로',()=>{playBox.close();goHouse(1)},true)
  }
  action('말에게 가기',switchAnimal,true).classList.add('otherPet')
 }
 const visitor=pasture[id]
 const welcome=visitor.near&&visitor.contact>0
  ?mare?'코끝에 아직 손바닥 온기가 남은 것 같아. 이번엔 볼을 쓸어 줄까?':'내 손밑에 폭 앉더니 벌써 모이를 찾네!'
  :null
 home(welcome&&!(id==='hen'&&done('grain'))?welcome:null)
 playBox.scrollTop=0
}
