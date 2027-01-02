'use strict'
function goField(n){
 if(!farmReady())return
 if(!s.returnTo)enterFarm()
 if(dreaming()){life().dream=false;update()}
 travel(stops[n])
}
function goHouse(room){
 if(!farmReady())return
 if(!s.returnTo&&s.room===room)return
 if(s.returnTo){delete s.returnTo;life().dream=false;hush()}
 enter(room,room===1?164:160,205,2)
}
const planNames={grow:'흙 묻은 두 손',care:'헛간의 아침',bake:'따뜻한 한 접시',room:'내 방의 봄',bee:'벌이 가는 길'}
function planStep(id){
 const l=life()
 if(id==='grow')return [plotStats().ripe?'익은 작물 거두기':'씨앗 심고 물 주기',()=>goField(4)]
 if(id==='care')return ['닭장 돌보기',()=>goField(8)]
 if(id==='bee')return ['사과꽃에 벌 초대하기',()=>goField(3)]
 if(id==='room')return ['동쪽 방 꾸미기',()=>{goHouse(2);dressRoom()}]
 return ['부엌에서 요리하기',()=>{goHouse(1);familyMeal()}]
}
function markPlan(event){
 const l=life(),p=l.plan
 if(!p||p.complete)return
 if(({grow:/^(crop|tend)/,care:/^hen$/,bake:/^meal$/,room:/^decor/,bee:/^bee$/})[p.id].test(event)){
  p.complete=true;l.log.unshift(l.day+'일째 · '+'오늘의 기억 「'+planNames[p.id]+'」')
 }
}
function planPage(){
 const l=life()
 const opts=Object.entries(planNames).map(([id,name])=>[name,planStep(id)[0],()=>{
  l.plan={id,complete:false}
  for(const event of l.done)markPlan(event)
  save();update()
  if(l.plan.complete)return readDay()
  planStep(id)[1]()
 }])
 opts.push(['그냥 거닐래','정하지 않아도 좋아',()=>{l.plan=null;save();update()}])
 springPanel('오늘은 뭘 할까?',rainToday()?'빗소리를 들으며 부엌에서 시간을 보내도 좋겠어.':'무엇부터 해도 좋아. 마음이 바뀌면 다시 고르면 되니까!',opts)
}

const homeTiles=new Map()
function homeTile(i,d){
 const key=i*1000+d
 if(!homeTiles.has(key)){
  const img=$('homestead'),tile=sheet(d,d),ctx=tile.getContext('2d')
  const x=[0,.335,.667,1],y=[0,.331,.641,1],u=i%3,v=Math.floor(i/3)
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(img,x[u]*img.naturalWidth,y[v]*img.naturalHeight,(x[u+1]-x[u])*img.naturalWidth,(y[v+1]-y[v])*img.naturalHeight,0,0,d,d)
  homeTiles.set(key,tile)
 }
 return homeTiles.get(key)
}
function panelArt(n){
 const icon=homeTile(n,160).cloneNode()
 icon.getContext('2d').drawImage(homeTile(n,160),0,0)
 icon.className='lifeArt';playBox.querySelector('h2').before(icon)
}
function poultry(add){
 const l=life()
 add(391,230,()=>{oval(0,-4,47,9,shadow);stamp(homeTile(2,92),-46,-88)})
 const young=pasture.hen.chick
 if(young)add(young.x,young.y,drawChick)
 add(pasture.hen.x,pasture.hen.y,drawHen)
 if(nestCount())add(360,239,()=>{
  stamp(homeTile(1,33),-16,-28)
  for(let j=0;j<Math.min(3,nestCount());j++){
   const x=[-3,5,0][j],y=j===2?-17:-12
   oval(x,y,4,5,'#a86032');oval(x,y-1,3,4,'#fff0cf');box(x-1,y-3,2,2,'#fff')
  }
 })
 if(l.done.includes('drink'))add(414,242,()=>{oval(0,-3,9,5,'#743e27');oval(0,-5,9,4,'#d79658');oval(0,-5,7,3,'#77bdc3');box(-4,-6,5,1,'#fff')})
}
const kitchenSpot=[248,211,'식탁에서 요리하기'],decorSpot=[242,162,'방 꾸미기'],bedSpot=[352,188,'잠자리에 들기']
const ornaments=[
 ['조각보 쿠션',8,'',['노란 의자','침대 발치'],[[110,123,25],[358,137,28]]],
 ['데이지 꽃병',6,'daisy',['창턱','세면대'],[[210,118,26],[39,105,26]]],
 ['사과꽃 리스',7,'blossom',['침대 머리맡','창가 벽'],[[326,80,37],[149,86,34]]]]
function showFurnishings(bed){
 const l=life()
 if(!bed){
  if(l.served?.day===l.day){
   if(l.served.art===4){
    oval(230,147,11,4,'#fff5d3')
    for(let k=0;k<6;k++)oval(224+k%3*5,146-(k%2)*3,3,2,l.served.id==='berry'?'#c74232':'#ae6c32')
   }else stamp(homeTile(l.served.art,22),218,130)
  }
  return
 }
 for(const [i,[,art,,,spots]] of ornaments.entries()){
  const pos=l.deco?.[i]
  if(pos==null||pos<0)continue
  const [x,y,size]=spots[pos]
  stamp(homeTile(art,size),x-size/2,y-size)
 }
}
function dressRoom(){
 const l=life(),deco=l.deco??={}
 springPanel('내 방의 작은 보물','물건을 골라 놓을 자리를 정해요. 한 번 만든 장식은 언제든 옮길 수 있어요.',ornaments.map(([name,art,id,where],i)=>{
  const owned=!id||deco[i]!=null
  const have=owned||l.bag[id]>0
  return [name,owned?where[deco[i]]||'꺼내 놓기':have?items[id][0]+' 한 송이로 만들기':items[id][0]+' 한 송이 필요',()=>{
   if(!have){
    const daisy=id==='daisy',flower=items[id][0],picked=l.done.includes(id)
    const opts=[['방 꾸미기로 돌아가기','다른 장식 살펴보기',dressRoom]]
    if(daisy&&wildflowers('farm').length&&picked)opts.push(['들꽃 찾으러 가기','들판에서 데이지 찾기',()=>{if(!s.returnTo)enterFarm();life().dream=false;const t=wildflowers('farm')[0];if(t)travel(t)}])
    if(!picked)opts.push([daisy?'꽃밭으로 가기':'과수원으로 가기','농장에서 '+flower+' 찾기',()=>goField(daisy?6:3)])
    else if(daisy&&spring().plots.some(p=>p?.kind===1&&p.age>=1))opts.push(['텃밭으로 가기','다 자란 데이지 수확하기',()=>goField(4)])
    springPanel(name,flower+' 한 송이가 필요해요. '+(picked?(daisy&&wildflowers('farm').length?'들판에도 데이지가 피어 있어요.':opts.length>1?'텃밭에 다 자란 데이지가 있어요.':'오늘은 이미 땄으니 내일 다시 피면 따러 가요.'):daisy?'농장 꽃밭에서 따거나 텃밭에서 기를 수 있어요.':'농장 과수원의 사과나무에서 딸 수 있어요.'),opts)
    panelArt(art);return
   }
   const put=n=>{
    if(n===deco[i])return
    if(!owned){if(!l.bag[id])return;l.bag[id]--}
    deco[i]=n
    if(n>=0)record('decor'+i+'-'+n,where[n]+'에 '+name+' 장식을 놓았다.')
    save();update();toast(n<0?'소중히 넣어 두었어.':where[n]+'에 두니 꼭 내 방 같아!')
   }
   const opts=where.map((spot,n)=>[spot,deco[i]===n?'지금 여기 있어요':'여기에 놓기',()=>put(n)])
   if(deco[i]>=0)opts.push(['보관하기','재료가 다시 들지 않아요',()=>put(-1)])
   springPanel(name,'어디에 두면 좋을까?',opts);panelArt(art)
  }]
 }))
 for(const [i,b] of [...get('springOpts').children].entries()){
  const tile=homeTile(ornaments[i][1],104).cloneNode()
  tile.getContext('2d').drawImage(homeTile(ornaments[i][1],104),0,0);b.prepend(tile)
 }
 get('springOpts').className='kept'
}
tableMenu.push(['egg','달걀 스콘','매슈','달걀을 푼 반죽이 노릇노릇 부풀었어요.','내 몫을 이렇게 큼직하게 잘라 줬구나. 반은 네가 먹으렴.'],
 ['honey','꿀 스콘','마릴라','갓 구운 스콘 사이로 꿀이 한 줄기 흘렀어요.','단것을 좋아하는 건 너뿐인 줄 알았니? 내 몫도 좀 남겨 다오.'],
 ['carrot','당근 수프','매슈','주황빛 수프 위에 김이 서렸어요.','그 녀석이 내 그릇까지 탐내겠는걸.'])
const easyBread=['','버터 스콘','마릴라','밀가루 묻은 코끝을 보고 마릴라가 입꼬리를 살짝 올렸어요.','다음번엔 조금 더 빚어 두자. 매슈 오라버니도 좋아하시겠어.']
function familyMeal(){
 if(!farmReady())return
 if(s.room!==1||s.returnTo)goHouse(1)
 const l=life()
 if(l.done.includes('meal')){
  if(thread('meal'))return springPanel('한 자리 더','사과꽃 한 송이를 들고 다른 식구도 초대할까?',[
   ['초대하러 가기',nextHint('meal'),()=>{enterFarm();nextThread('meal')}],['식탁에서 쉬기','오늘의 한 접시',()=>speak([['앤','함께 먹고 나니 부엌에 따뜻한 냄새가 가득해요.']])]])
  return speak([['마릴라','오늘은 수고했어. 나머지는 내가 치울 테니 가서 놀아라.']])
 }
 const recipes=[...tableMenu.filter(([id])=>l.bag[id]),easyBread,...tableMenu.filter(([id])=>!l.bag[id])]
 springPanel('마릴라의 부엌','하루 한 번, 식탁에 올릴 음식을 골라요. 버터와 밀가루는 찬장에 있어요.',recipes.map(r=>{
  const [id,name]=r,ready=!id||l.bag[id]
  return [name,ready?(id?items[id][0]+' 1개 · ':'찬장 재료 · ')+cookStyle(id):items[id][1]+'에서 '+items[id][0]+' 찾기',()=>{
   if(ready)return cook(r)
   if(id==='egg'||id==='honey')return goField(id==='egg'?8:3)
   selectKind(varieties.findIndex(v=>v[1]===id));goField(4)
  }]
 }))
 playBox.classList.add('cookbook')
 playBox.querySelector('small').textContent='초록지붕집　 /　오늘의 식탁'
}
