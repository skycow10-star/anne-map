'use strict'
const beds=Array.from({length:6},(_,i)=>[610+62*(i%3),443+54*Math.floor(i/3)])
const varieties=[
 ['당근','carrot',4,'말에게 줄 달콤한 간식'],
 ['데이지','daisy',2,'마릴라에게 선물하거나 꽃고리를 엮어요'],
 ['토끼풀','clover',3,'곁에서 자라는 작물에 수확 보너스'],
 ['감자','potato',5,'매슈와 따뜻한 감자를 나눠요'],
 ['딸기','berry',7,'첫 수확 뒤 물을 주면 3일마다 또 열려요'],
 ['호박','pumpkin',10,'마릴라와 호박 수프를 만들어요']
]
const capacity=()=>spring().harvest>=6?6:4
let chore=null,sprinkles=[],gardenNotice='',gardenUntil=0,storedAt=0,toolbarKey=''
function gardenActive(){return !!s.returnTo&&!dreaming()&&Math.abs(s.x-673)<124&&Math.abs(s.y-470)<84&&talk.hidden}
function garden(){if(!s.returnTo||!farmReady())return;stop();navigate(640,471);gardenTip('씨앗을 고르고 빈 흙을 눌러 보세요',4)}
function gardenTip(str,t=2.4){gardenNotice=str;gardenUntil=elapsed+t}
function cancelChore(){chore=null}
function workPose(){return chore?.doing?Math.sin(pi*chore.age/.82):0}
function linked(i){
 const plots=spring().plots
 return beds.some(([x,y],j)=>(plots[j]?.kind===2||(plots[j]?.kind===1&&weather(life().day)==="꽃바람"))&&i!==j&&Math.hypot(x-beds[i][0],y-beds[i][1])<65)
}
function growTick(dt){

 if(elapsed-storedAt>6){storedAt=elapsed;save()}
 if(!chore?.doing)return false
 chore.age+=dt
 if(chore.age>=.82){
  const job=chore;chore=null
  finishWork(job)
  const q=job.next
  while(q.length&&!chore){
   const next=q.shift()
   planWork(next.i,next.kind,q)
  }
  update();save()
 }
 return true
}
function checkArrival(){
 if(!chore||chore.doing||path.length)return
 const job=chore
 if(dist(s.x,s.y,job.ax,job.ay)>10){chore=null;gardenTip('조금 더 가까이 다가가세요');return}
 stop();chore=job;chore.doing=true;chore.age=0
 s.face=job.x>s.x?1:3
}
function fillCan(well=false){
 const a=spring()
 a.water=capacity();remember('water')
 if(well){toast('우물물로 물뿌리개를 가득 채웠어요');record('water','우물물을 길었다.')}
 else gardenTip('물뿌리개를 가득 채웠어요')
 save()
}
function gardenTap(x,y){
 if(dreaming()||!talk.hidden)return false
 const i=beds.findIndex(([bx,by])=>Math.abs(x-bx)<=28&&y>=by-29&&y<=by+20)
 const barrel=Math.abs(x-776)<18&&y>440&&y<485
 if(i<0&&!barrel)return false
 planWork(barrel?6:i)
 return true
}
function planWork(i,kind=spring().kind,next=[]){
 if(chore){
  if(chore.next.length<10){
   chore.next.push({i,kind})
   gardenTip('할 일 '+(chore.next.length+1)+'개  ·  길을 누르면 멈춰요',1.5)
  }
  return
 }
 const a=spring(),p=a.plots[i]
 let task=i===6?'fill':!p?'plant':p.age>=1?'pick':p.wet?'check':'water'
 if(task==='water'&&!a.water){
  gardenTip('물뿌리개가 비었어요 · 오른쪽 물통을 눌러요')
  return
 }
 const [x,y]=i===6?[776,465]:beds[i]
 const ax=x+(s.x<=x||i===6?-25:25),ay=y+10
 stop();navigate(ax,ay)
 chore={i,x,y,ax,ay,task,kind,next}
 checkArrival()
}
function finishWork({i,task,x,y,kind}){
 const a=spring(),p=a.plots[i]
 if(task==='fill')return fillCan()
 if(task==='plant'){
  a.plots[i]={kind,days:0,age:0,...moisture()};if(a.plots[i].wet)record('tend','촉촉한 흙에 씨앗을 심었다.')
  gardenTip(varieties[kind][0]+(a.plots[i].wet?' · 흙이 촉촉해요':' · 한 번 더 눌러 물 주기'))
 }else if(p.age>=1){
  const [name,id]=varieties[p.kind]
  const qty=p.bonus?2:1
  a.harvest++;a.stock[p.kind]+=qty
  for(let j=0;j<qty;j++)pack(id)
  a.plots[i]=p.kind===4?{kind:4,days:0,age:.38,regrow:true,...moisture()}:null
  const full=a.harvest===6,all=a.stock.filter(Boolean).length>=3&&!a.bouquet
  if(full)a.water=capacity()
  if(all){a.bouquet=true;life().bag.blossom=(life().bag.blossom||0)+1;remember('blossom')}
  const change=all?'울타리에 장미 아치가 생겼어요':({1:'울타리에 첫 꽃이 피었어요',3:'꽃밭이 더 넓어졌어요',4:'밭 옆에 바구니를 놓았어요'})[a.harvest]
  if(change)life().log.unshift(life().day+'일째 · '+change)
  harvestMemory(p.kind,p.bonus)
  record('crop'+a.harvest,name+' 수확')
  gardenTip(name+' +'+qty+'  ·  '+(change|| (full?'큰 물뿌리개를 얻었어요!':all?'세 가지 수확! 사과꽃 선물 도착':varieties[p.kind][3])),3.6)
 }else if(task==='water'&&a.water){
  p.wet=true;p.reserve=true;a.water--;record('tend','어린 싹에 물을 주었다.')
  gardenTip(daysHint(p))
 }else{
  gardenTip(daysHint(p))
 }
 sprinkles.push({x,y,born:elapsed,task,kind:p?.kind??kind})
 chime(task==='pick'?885:545)
}
function gardenKeys(e){
 if(!gardenActive())return false
 if(/^Digit[1-6]$/.test(e.code)){selectKind(+e.code.at(-1)-1);return true}
 if(e.code==='KeyR'){planWork(6);return true}
 if(e.code==='KeyF'){
  const d=beds.map(b=>dist(s.x,s.y,...b))
  planWork(d.indexOf(Math.min(...d)));return true
 }
 return false
}
function selectKind(i){
 spring().kind=i;gardenTip(varieties[i][0]+' · '+varieties[i][2]+'일 · '+varieties[i][3]);save();gardenUI()
}
function openNotes(){
 const a=spring(),l=life()
 springPanel('씨앗 주머니','물을 주면 이틀간 촉촉해요. 토끼풀 옆에서 익으면 두 배, 꽃바람 부는 밤엔 데이지도 같은 힘을 내요. 금빛 ×2를 찾아보세요.',
 varieties.map(([name,id,days,info],i)=>[name+' · '+days+'일',info+'  /  보유 '+(l.bag[id]||0),()=>selectKind(i)]))
 get('springOpts').querySelectorAll('button').forEach((b,i)=>{const icon=document.createElement('canvas');icon.width=36;icon.height=32;b.prepend(icon);seedImage(icon,i)})
 playBox.classList.add('seeds')
}
function seedImage(icon,i){
 const old=c;c=icon.getContext('2d');c.clearRect(0,0,36,32)
 wrap(18,26,()=>cropSprite(i,1,true));c=old
}
function gardenUI(){
 const root=get('tools'),active=gardenActive()
 root.hidden=!active
 document.body.classList.toggle('gardening',active)
 if(!active)return
 const a=spring()
 if(!root.children.length){
  root.innerHTML='<span id="tip21"></span><div><button id="chooseSeed"><canvas width="36" height="32"></canvas><span></span></button><button id="refill"><canvas width="36" height="32"></canvas><span></span></button><button id="today22">하루</button><button id="sleep22">잠자기</button></div>'
  get('chooseSeed').onclick=openNotes;get('chooseSeed').title='씨앗 고르기'
  get('refill').onclick=()=>{get('refill').blur();planWork(6)}
  const old=c;c=get('refill').firstChild.getContext('2d');wrap(17,18,drawCan);c=old
  get('today22').onclick=dayBook;get('sleep22').onclick=bedtime
 }
 const tip=elapsed<gardenUntil?gardenNotice:plotTip()
 const next=tip+a.kind+a.water+capacity()
 if(next!==toolbarKey){
  toolbarKey=next;label('tip21',tip)
  get('chooseSeed').lastChild.textContent=varieties[a.kind][0]+' ▾'
  seedImage(get('chooseSeed').firstChild,a.kind)
  get('refill').lastChild.textContent='물 '+a.water+'/'+capacity()

 }
}

// Small pixel clusters, painted at the same world scale as the original sprites.
function daisy(x,y,petal='#fff9db'){
 for(const [a,b] of [[0,3],[-3,1],[3,1],[2,-2],[-2,-2]]){
  oval(x+a,y+b+1,2,2,'#a26048')
  oval(x+a,y+b,2,2,petal)
 }
 oval(x,y,2,2,'#e8912d');box(x-1,y-1,2,2,'#ffe277')
}
function frond(x,y,d,col,lit){
 for(let j=0;j<6;j++){
  const h=[1,3,5,5,3,2][j]
  box(x+j*d,y-Math.floor(.6*j)-h,1,h,col)
  box(x+j*d,y-Math.floor(.6*j)-h,1,1,lit)
 }
}
function cropSprite(k,t,icon=false){
 const deep='#2b5734',mid='#648b2f',light='#c9d951'
 if(k>=3&&t>=.36)return specialCrop(k,t,icon)
 if(t<.10){box(-2,-1,4,2,'#613421');box(-1,-2,3,1,'#ffdda1');return}
 if(t<.36){
  box(0,-4,1,5,deep);frond(-1,-2,-1,deep,'#99c547');frond(1,-1,1,mid,light);return
 }
 const ripe=t>=1
 if(k===0){
  if(ripe){
   for(let j=0;j<(icon?14:7);j++){
    const r=6-Math.floor(j*.41)
    box(-r,-7+j,r*2,1,'#8e3b1f');box(-r+1,-7+j,r*2-2,1,'#e8611e')
    box(-r+1,-7+j,Math.max(1,r-1),1,'#ff9f2b')
    if(j%3===1)box(-r+2,-7+j,2,1,'#ffd471')
   }
  }
  const base=ripe?-7:-1
  for(let j=-2;j<=2;j++){
   const h=(t<.64?7:13)-Math.abs(j)*2
   line(0,base,j*4,base-h,deep,2)
   for(let b=0;b<4;b++){
    const x=j*(4-b),y=base-h+b*2
    box(x-2,y-1,5,3,b%2?mid:deep);box(x-2,y-2,4,2,j<1?'#89b832':'#699e29');box(x-1,y-2,2,1,light)
   }
  }
 }else{
  for(let j=-1;j<=1;j++){
   const x=j*6,y=(t>.62?-19:-10)+Math.abs(j)*5+(j===1?2:0)
   line(0,-1,x,y,deep,2);line(0,-1,x,y,'#8ba731')
   if(k===1){
    if(ripe)daisy(x,y)
    else if(t>.62){oval(x,y,3,4,deep);oval(x,y-2,2,2,'#fff3c5')}
   }else{
    for(let [dx,dy] of [[-3,1],[3,1],[0,-3]]){
     oval(x+dx,y+dy,3,3,'#215537');oval(x+dx,y+dy-1,3,2,'#60a642');box(x+dx-1,y+dy-1,3,1,'#cce375')
    }
    if(ripe&&j===0){oval(1,y-4,4,4,'#aa4861');oval(0,y-5,3,3,'#ff9eae');box(-1,y-7,2,2,'#ffe5ce')}
   }
  }
 }
 for(let d of [-1,1]){frond(d,-1,d,deep,light);frond(d*4,0,d,mid,'#acd744')}
}
function paintGarden(){
 // Curving gravel margin and patches of worn earth.
 function mottled(x,y,w,h){
  oval(x,y,w,h,'#c79b5e')
  for(let j=-h;j<=h;j++){
   const r=Math.round(w*Math.sqrt(1-j*j/h/h))
   box(x-r+R(4),y,r*2+R(3),1,pick(['#e0ae71','#e2b374','#e4b577']))
   for(let m=0;m<r/4;m++)box(x-r+R(2*r+1),y,1+R(4),1,pick(['#f5cd8e','#cd905c','#ecc483','#c28c58']))
  }
 }
 mottled(671,472,115,72)
 for(const [bx,by] of beds)mottled(bx,by,38,30)
 for(let i=0;i<3000;i++){
  const x=555+R(235),y=398+R(145)
  const q=((x-671)/116)**2+((y-472)/74)**2
  if(q<1)box(x,y,1+R(3),1,pick(['#c38e5b77','#fdd39488','#9e674744']))
  if(q>.85&&q<1.19&&R(4)===0)box(x,y,1+R(4),1,pick(grass))
 }
 for(let j=0;j<38;j++){
  const x=575+R(196),y=463+R(14)
  oval(x,y,4,2,'#b78652');oval(x-1,y-1,4,2,'#e5bd8b');box(x-3,y-2,4,1,'#ffe2a7')
 }
 function green(x,y,size){
  oval(x+2,y+1,size,6,'#48583466')
  for(let j=0;j<32;j++){
   let a=x-size+R(2*size),b=y-R(12)
   oval(a,b,4,4,pick(['#4b753d','#3f6939','#688633']))
   oval(a-1,b-2,3,3,pick(['#8ba535','#729b39','#9eb643']))
   box(a-2,b-5,3,2,'#c8cc5d')
  }
 }
 for(let j=0;j<13;j++)green(557+j*19,399+R(6),13)
 // Whitewashed fence, brass lanterns and climbing roses.
 for(let y of [395,405]){
  box(558,y,228,6,'#886047');box(558,y,228,4,'#d19b6b');box(558,y,228,2,'#ffe2ad')
 }
 for(let x=562;x<=782;x+=11){
  const y=389+R(4)
  box(x-3,y,7,415-y,'#8c563d');box(x-3,y,5,412-y,'#ffdb9c');box(x-3,y,2,411-y,'#fff2c9')
  box(x-1,y-2,3,2,'#ffefc3');box(x,398,1,1,'#91634f')
 }
 for(const x of [562,782]){
  box(x-5,381,10,36,'#784335');box(x-4,381,7,35,'#b56b3d');box(x-3,382,2,31,'#f1ad61')
  box(x-7,378,14,6,'#543727');box(x-6,378,12,2,'#e7a653')
  box(x-5,364,10,14,'#60392b');box(x-4,365,8,11,'#ffc45c');box(x-3,366,4,8,'#fffbc3')
  for(let i=0;i<7;i++)box(x-i,358+i,1+2*i,1,i<5?'#284b44':'#192f34')
  box(x-1,356,3,4,'#ce9946');box(x-2,367,4,6,'#fffbdc');box(x+3,385,1,24,'#69422b');for(let n=0;n<14;n++)box(x-3+R(6),386+R(25),1,R(5)+1,'#73342577')
 }
 function roses(x,y,size){
  green(x,y,size)
  for(let j=0;j<17;j++){
   let u=x+R(size*2)-size,v=y-7-R(15)
   oval(u,v+1,3,3,'#a14a40');oval(u,v,3,3,pick(['#ee7863','#f69473','#df5d58']))
   box(u-2,v-2,3,2,'#ffce9b');box(u,v,2,1,'#bc4640')
  }
 }
 for(let x of [561,582,764,784])roses(x,417,11)
 for(let x of [599,648,700]){
  for(let i=0;i<16;i++){
   const a=x+i*3,y=392+Math.round(Math.sin(i*.21)*9)+R(4)
   oval(a,y,3,3,'#366844');box(a-1,y-3,3,2,'#9db844');box(a-2,y-3,1,1,'#ffe89e')
   if(i%3===0)flower(a,y-3,'#ffe5c4')
   if(i%5===0){oval(a,y,3,3,'#d75f49');oval(a-1,y-1,2,2,'#ffb397');box(a,y,1,1,'#fffac8')}
  }
 }
 for(const x of [564,782])for(let y of [435,509,529]){
  green(x,y,10)
  for(let j=0;j<10;j++){
   const a=x-10+R(21),b=y-R(11),h=9+R(18)
   box(a,b-h,1,h,'#568133')
   for(let k=0;k<5;k++)box(a+(k%2?0:-2),b-h+2*k,3,2,['#fff7d1','#f8c5db','#c597c0','#965c91','#734573'][k])
  }
 }
 for(let i=0;i<45;i++)flower(570+R(200),533+R(10),pick(['#fff1cd','#eea3a0','#f4ce68']))
 for(let x of [573,613,725,766])for(let j=0;j<7;j++)frond(x+R(9),539+R(5),j%2?1:-1,'#578635','#bcd058')
}
function drawBarrel(){
 oval(1,0,17,5,shadow)
 for(let j=0;j<24;j++){
  const r=12+Math.round(2*Math.sin(j/24*pi))
  box(-r,j-24,r*2,1,'#73402c');box(-r+1,j-24,r*2-4,1,'#ac643b')
  for(let x=-10;x<11;x+=5){box(x,j-24,1,1,'#e8a755');box(x+1,j-24,1,1,'#70402e')}
  if((j>=7&&j<=9)||(j>=19&&j<=21)){box(-r,j-24,r*2,3,'#53403b');if(j===7||j===19)box(-r+1,j-24,r*2-4,1,'#b8bd94')}
 }
 oval(0,-24,13,5,'#efbb77');oval(0,-24,11,4,'#45322d');oval(0,-23,10,3,'#3c94a5')
 box(-7,-24,9,1,'#87ded7');box(1,-23,5,1,'#e2fff3')
 const y=-37+Math.sin(elapsed*3)
 for(let j=0;j<7;j++)box(-j/2,y+j,j+1,1,'#317394')
 oval(0,y+7,4,3,'#3dbad3');box(-2,y+5,2,3,'#fcfffb')
}
function drawCan(){
 box(-11,-8,18,15,'#204947');box(-10,-7,16,12,'#398386');box(-9,-6,5,10,'#77c4ad')
 box(-11,-9,18,3,'#b0e1c8');box(-10,5,16,2,'#27665d')
 line(5,1,14,-7,'#286567',4);line(5,0,14,-8,'#91c9b6',2)
 line(12,-10,17,-5,'#f6bf68',2)
 line(-9,-6,-7,-13,'#254c4b',2);line(-7,-13,2,-13,'#254c4b',2);line(2,-13,5,-6,'#254c4b',2)
}
const soilCache=[]
function soilTile(i,wet,tilled){
 const key=i+6*Number(wet)+12*Number(tilled)
 if(soilCache[key])return soilCache[key]
 const original=seed;seed=1244+i*47
 const tile=make(64,49,32,24,()=>{
  oval(2,6,29,15,'#7648276b')
  const colors=wet?['#3e2927','#65382c','#844336','#9e5940','#693d30']:['#6c3b26','#96502d','#b3693b','#ce8551','#a65e3c']
  for(let y=-15;y<19;y++){
   const w=26-Math.round(Math.max(0,Math.abs(y-1)-12)*1.5)
   box(-w,y,w*2,1,y>16?'#77432b':'#a45d35')
   if(y<15)box(1-w,y,w*2-3,1,colors[1])
  }
  for(let j=0;j<4;j++){
   const y=j*7-12
   box(-23,y,46,6,colors[2]);box(-22,y,45,1,colors[3])
   for(let b=0;b<32;b++)box(R(43)-22,y+R(6),R(3)+1,1,pick(colors))
  }
  for(const d of [-1,1]){
   box(d*25-1,-12,3,26,'#75422c');box(d*25-1,-13,2,27,'#d79358')
   const y=d===1?13:-17
   box(-25,y,50,5,'#793e2a');box(-25,y,50,3,'#c78046');box(-25,y,49,1,'#f5b963')
   for(let t=0;t<12;t++)box(R(44)-23,y+1,1+R(6),1,'#a9643b')
   for(const q of [-24,23]){
    box(q-2,y-2,5,6,'#673923');box(q-2,y-2,4,4,'#ecaf68');box(q-1,y-1,2,2,'#8c5030')
   }
  }
  if(!tilled)for(let j=0;j<6;j++){
   let x=R(38)-19,y=R(21)-10;oval(x,y,2,1,'#82412d');box(x-1,y-1,2,1,'#e9a762')
  }
 })
 seed=original
 return soilCache[key]=tile
}
function paintPlots(){
 const a=spring()
 beds.forEach(([x,y],i)=>{
  const p=a.plots[i]
  stamp(soilTile(i,!!p?.wet,!!p),x-32,y-24)
  if(p){
   for(let j=0;j<5;j++){
    const dx=j<2?-10+j*21:-15+(j-2)*15,dy=j<2?-4:9
    oval(x+dx,y+dy,7,2,'#48221f77')
    wrap(x+dx,y+dy,()=>{c.scale(.81,.81);cropSprite(p.kind,p.age)})
   }
   if(p.bonus||(p.age<1&&p.wet&&p.days+1>=cropDays(p)&&linked(i))){
    c.save();oval(x-19,y-14,9,6,'#76441c');oval(x-19,y-15,9,6,'#ffda74')
    c.fillStyle='#653319';c.font='bold 9px sans-serif';c.textAlign='center';c.fillText('×2',x-19,y-12);c.restore()
   }
   if(p.age>=1){
    for(let j=0;j<3;j++){
     const b=x-18+17*j,y2=y-17-Math.round(4*Math.sin(elapsed*2+j))
     box(b-2,y2,5,1,'#fff6b1');box(b,y2-3,1,7,'#fffde2')
    }
   }else if(p.wet){
    for(let k=0;k<(p.reserve?2:1);k++){
     const bx=x+21-k*6
     oval(bx,y-13,2,2,'#6dd2dd');box(bx,y-15,1,2,'#d2ffff')
    }
   }else if(!p.wet){
    oval(x+20,y-13,4,4,'#ffebbf');oval(x+20,y-13,2,2,'#389eba');box(x+20,y-16,1,2,'#389eba')
   }
  }
  if(chore?.i===i||(!a.harvest&&!a.plots.some(Boolean)&&i===4&&gardenActive())){
   for(const dx of [-1,1])for(const dy of [-1,1]){
    const xx=x+dx*27,yy=y+dy*19
    line(xx,yy,xx-dx*6,yy,'#fff1ab',2);line(xx,yy,xx,yy-dy*5,'#fff1ab',2)
   }
  }
 })
}
function gardenFX(){
 if(chore)chore.next.forEach(({i},n)=>{
  if(chore.next.findIndex(j=>j.i===i)!==n)return
  const [x,y]=beds[i]||[776,456];oval(x,y-6,8,8,'#fff5cd');oval(x,y-6,7,7,'#234539');c.save();c.fillStyle='#fff7d4';c.font='bold 10px sans-serif';c.textAlign='center';c.fillText(n+2,x,y-2);c.restore()
 })
 if(chore?.doing){
  const d=s.face===1?1:-1,u=chore.age/.82,m=workPose()
  const water=chore.task==='water'||chore.task==='fill'
  c.save();c.translate(s.x,s.y);c.scale(d,1)
  if(water){
   c.translate(13,-21+3*m);c.rotate(.7*m);c.scale(.63,.63);drawCan()
  }else if(chore.task==='plant'){
   const xx=15+6*m,yy=-26+17*m
   line(8,-23,xx,yy,'#69412b',3);line(8,-23,xx,yy,'#dfad65')
   box(xx-3,yy-1,8,5,'#58423c');box(xx-3,yy-1,7,3,'#aec2b4')
  }
  c.restore()
  if(chore.task==='water')for(let j=0;j<13;j++){
   const v=(u*2+j/13)%1
   box(s.x+d*(22+v*7+j%3),s.y-17+v*v*14,1,2,'#c4f9ff')
  }
 }
 sprinkles=sprinkles.filter(o=>elapsed-o.born<1.1)
 for(const o of sprinkles){
  const u=(elapsed-o.born)/1.1
  c.save();c.globalAlpha=1-u
  if(o.task==='pick')wrap(o.x,o.y-22-24*u,()=>cropSprite(o.kind,1,true))
  for(let j=0;j<16;j++)box(o.x+Math.sin(j*14)*u*24,o.y-u*33+u*u*34+Math.cos(j*7)*u*17,2,2,o.task==='water'?'#baf8ff':o.task==='plant'?'#ad6639':'#fff299')
  c.restore()
 }
 if(!reduced.matches)for(let j=0;j<4;j++){
  const x=585+54*j+11*Math.cos(elapsed*.86+j),y=424+Math.sin(j*31+elapsed*.61)*15
  if(Math.abs(x-s.x)<17&&Math.abs(y-(s.y-46))<17)continue
  const w=1+Math.round(2*Math.abs(Math.sin(elapsed*9+j)))
  for(let d of [-1,1]){oval(x+d*w,y-2,w,2,j%2?'#fff8d3':'#ffbf48');box(x+d*w,y,2,2,'#ffe291')}
  box(x,y-2,1,4,'#7d5936')
 }
}
