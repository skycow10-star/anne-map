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
 const l=life(),t=reduced.matches?0:elapsed
 add(391,230,()=>{oval(0,-4,47,9,shadow);stamp(homeTile(2,92),-46,-88)})
 add(444,240,()=>{
  const x=Math.sin(t*.66)*10
  oval(x,-1,10,3,shadow)
  c.save();c.translate(x,Math.sin(t*5)*.65)
  if(Math.cos(t*.66)<0)c.scale(-1,1)
  stamp(homeTile(0,29),-14,-28);c.restore()
 })
 if(l.eggReady)add(360,239,()=>stamp(homeTile(1,28),-14,-24))
}
function coopPage(){
 const l=life(),fed=l.done.includes('grain'),wet=l.done.includes('drink')
 const opts=[]
 if(l.eggReady)opts.push(['달걀 담기','어제 돌본 암탉의 선물',()=>{
  l.eggReady=false;pack('egg');record('egg','아직 따뜻한 달걀을 앞치마에 담았다.');coopPage()
 }])
 for(const [id,title,detail] of [['grain','모이 뿌리기','주머니에서 한 줌'],['drink','물그릇 씻어 채우기','우물에서 길어 온 맑은 물']]){
  if(!l.done.includes(id))opts.push([title,detail,()=>{
   record(id,id==='grain'?'모이를 뿌리니 암탉이 졸졸 따라왔다.':'물그릇에 비친 하늘을 암탉이 콕콕 쪼았다.')
   if(l.done.includes('drink')&&l.done.includes('grain'))record('hen','암탉이 둥지에 폭 안겼다. 내일 또 와야지.')
   coopPage()
  }])
 }
 opts.push(['암말에게 가기','헛간 옆',()=>goField(2)],['부엌으로','식탁 살피기',()=>goHouse(1)])
 springPanel('헛간 옆 작은 둥지',l.eggReady?'짚 사이에 달걀이 보인다!':fed&&wet?'모이도 물도 넉넉해. 내일 아침 둥지에 뭐가 있을까?':wet?'이제 모이를 한 줌 줄까?':fed?'모이를 먹었으니 목이 마르겠지?':'쪼르르 달려오는 발소리가 꼭 빗방울 같아.',opts)
 panelArt(l.eggReady?1:0);update()
}
function beePath(){
 const l=life()
 if(l.done.includes('bee'))return
 springPanel('사과꽃 사이로','왼쪽 위에서 출발해요. 흰 꽃과 분홍 꽃을 번갈아 짚으며 오른쪽 아래까지 벌을 데려다주세요.',[])
 const grid=get('springOpts'),note=playBox.querySelector('p')
 grid.className='beeGrid'
 const path=[0],rose=i=>[[1,3,4,7],[1,5,6,7],[1,3,5,6]][(l.day-1)%3].includes(i)
 function display(){
  const last=path.at(-1)
  grid.replaceChildren()
  for(let i=0;i<9;i++){
   const btn=document.createElement('button')
   btn.textContent=i===last?'🐝':path.includes(i)?'✓':i===8?'✿ ⚑':'✿'
   btn.dataset.pink=rose(i)
   btn.setAttribute('aria-label',(rose(i)?'분홍':'흰')+' 꽃 '+(i+1)+(i===8?' 도착':''))
   btn.onclick=()=>{
    if(path.includes(i)){path.splice(path.indexOf(i)+1);display();return}
    if(Math.abs(i%3-last%3)+Math.abs(Math.floor(i/3)-Math.floor(last/3))!==1){note.textContent='바로 옆이나 위아래 꽃으로 가요. 지나온 꽃을 누르면 돌아가요.';return}
    if(rose(i)===rose(last)){note.textContent='다른 색 꽃으로 가요. 막히면 지나온 꽃을 눌러 돌아가세요.';return}
    path.push(i)
    if(i===8){
     playBox.close();pack('honey');record('bee','벌이 사과꽃 사이에 꽃가루를 옮기는 길을 따라갔다.')
     speak([['앤','저 조그만 발에 금빛 가루가 묻었어! 다음 꽃에도 조금씩 나눠 주겠지?'],['이야기','매슈가 찬장에 아껴 둔 꿀을 한 숟갈 내주었어요. 갓 구운 스콘에 발라 먹으라면서요.']]);return
    }
    note.textContent=rose(i)?'다음은 흰 꽃이야.':'이제 분홍 꽃으로!';display()
   }
   grid.append(btn)
  }
 }
 display()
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
  return [name,owned?where[deco[i]]||'꺼내 놓기':have?items[id][0]+' 한 송이로 만들기':id==='daisy'?'꽃밭에서 데이지 찾기':'과수원에서 사과꽃 찾기',()=>{
   if(!have)return goField(id==='daisy'?6:3)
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
