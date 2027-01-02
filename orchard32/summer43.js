'use strict'
// Shop stock and purse share the existing week inventory.
const goods43=[['cloth',3],['jar',4],['twig',2],['pebble',2],['egg',3],['carrot',2]]
shop40=function(){
 const w=diary()
 if(w.finished)return ending40()
 springPanel('에이번리 잡화점','',[])
 playBox.className='store43'
 playBox.setAttribute('aria-label','에이번리 잡화점')
 playBox.replaceChildren()
 playBox.addEventListener('close',()=>playBox.removeAttribute('aria-label'),{once:true})
 const make=(tag,cl,el,txt)=>make41(tag,cl,el,txt)
 const btn=(el,cl,text,name,fn)=>btn41(make('button',cl,el,text),name,fn)
 const purse=make('span','coin43',playBox)
 const shut=btn(playBox,'close43','×','가게 나가기',()=>playBox.close())
 const swap=btn(playBox,'swap43','','',()=>{sell=!sell;page=0;refresh()})
 const shelf=make('div','shelf43',playBox)
 const receipt=make('div','receipt43',playBox)
 const name=make('div','name43',receipt)
 const desc=make('div','desc43',receipt)
 desc.setAttribute('aria-live','polite')
 const pay=btn(receipt,'pay43','','거래',trade)
 const turn=btn(playBox,'turn43','›','다음 상품',()=>{page=(page+1)%Math.ceil(stock.length/6);refresh()})
 let sell=false,page=0,stock,chosen
 function choose(id){
  chosen=id
  const price=stock.find(a=>a[0]===id)[1]
  for(const b of shelf.children)b.setAttribute('aria-pressed',String(b.dataset.id===id))
  name.textContent=name40(id)+'　·　'+price+'센트'
  desc.textContent=!sell&&price>w.coins?(price-w.coins)+'센트가 더 필요해요.':sell?'가방에 '+count40(id)+'개 있어요.':({cloth:'둘이 앉을 돗자리 감',jar:'작은 등불을 담을 병',twig:'그네와 책꽂이에 쓸 가지',pebble:'새들의 샘에 놓을 돌',egg:'파이를 구울 때 써요.',carrot:'말에게 줄까, 파이를 구울까?'})[id]
  pay.hidden=false;pay.disabled=!sell&&w.coins<price
  pay.textContent=sell?'하나 팔기':'하나 사기'
  btn41(pay,name40(id)+' '+pay.textContent)
 }
 function refresh(message){
  chosen=null
  stock=sell?Object.entries(worth40).filter(([id])=>count40(id)):goods43
  page=Math.min(page,Math.max(0,Math.ceil(stock.length/6)-1))
  purse.textContent=w.coins+'센트'
  swap.replaceChildren(icon41(sell?1:0,38),sell?'진열대':'내 물건 팔기')
  btn41(swap,sell?'진열대로':'내 물건 팔기')
  turn.hidden=stock.length<=6
  turn.textContent=(page+1)+' / '+Math.ceil(stock.length/6)+' ›'
  name.textContent=sell?'내 앞치마 주머니':'에이번리 잡화점'
  desc.textContent=message||(!stock.length?'오늘은 팔 물건이 없어요.':sell?'팔 물건을 골라 보렴.':'마음에 드는 게 있니?')
  pay.hidden=true
  shelf.replaceChildren()
  for(const [id,price] of stock.slice(page*6,page*6+6)){
   const b=btn(shelf,'goods43','',name40(id)+' '+price+'센트',()=>choose(id))
   b.dataset.id=id
   b.append(icon41(item41[id],80))
   make('span','tag43',b,price+'¢')
   if(sell)make('span','qty43',b,'×'+count40(id))
  }
 }
 function trade(){
  if(!chosen)return
  const id=chosen,price=stock.find(a=>a[0]===id)[1]
  if(sell){
   if(!count40(id))return
   life().bag[id]--;w.coins+=price
  }else{
   if(w.coins<price)return
   w.coins-=price;pack(id)
  }
  jot40('잡화점에서 '+name40(id)+' 한 개를 '+price+'센트에 '+(sell?'팔았다.':'샀다.'))
  chime(sell?650:820);refresh(name40(id)+' 한 개 '+(sell?'팔았어요.  +':'샀어요.  −')+price+'센트')
 }
 refresh();shut.focus({preventScroll:true});shut.blur()
}
villageShop=shop40

// Keep recipe ingredients distinct from the finished lantern and picnic rug.
Object.assign(item41,{cloth:25,jar:26})
const baseIcon43=icon41
icon41=function(i,size=44){
 if(i!==25&&i!==26)return baseIcon43(i,size)
 const img=$('wares43'),el=document.createElement('canvas')
 el.width=el.height=144;el.style.width=el.style.height=size+'px';el.setAttribute('aria-hidden','true')
 function paint(){
  const half=img.naturalWidth/2
  el.getContext('2d').drawImage(img,i===25?0:half,0,half,img.naturalHeight,0,0,144,144)
  atlas41.set(i,el)
 }
 if(img.naturalWidth)paint();else img.addEventListener('load',paint,{once:true})
 return el
}

// Chapter twelve opens visits. Only choices and memories persist, never the moving sprite.
const diana43=Object.assign([302,493,'다이애나와 이야기','pal43'],{actor:0,left:false,distance:0})
const pal43=()=>diary().pal??={gifts:[],paths:[],notes:[],games:[]}
const canSee43=()=>s.novel.done>=12&&s.returnTo&&!s.quest&&!dreaming()
let route43={x:302,y:493,route:[]}
function place43(x,y){
 Object.assign(diana43,{0:x,1:y,moving:false})
 route43={x,y,route:[]}
}
function resetPal43(){
 const p=pal43()
 delete p.hide;p.walk=false
 place43(302,493)
}
function finishPal43(){resetPal43();pal43().invited=life().day}
const hiding43=[[225,313,'헛간 아래 키 큰 풀에서 웃음소리가 났어.'],[480,339,'우물 뒤에서 치맛자락이 보인 것 같아.'],[663,295,'사과꽃이 떨어지는데 웃음소리가 났어.']]
function drawPal43(add){
 const p=pal43()
 if(p.hide!=null){
  const [x,y]=hiding43[p.hide]
  add(x,y,()=>{oval(0,-5,21,12,'#55733c');oval(-6,-12,13,10,'#819949');oval(9,-10,11,8,'#7a953b')
   for(let i=-2;i<=2;i++)daisy(i*7,-6-Math.abs(i)*2,'#fff3b3')
   const h=reduced.matches?0:Math.sin(elapsed*3)*2
   oval(-5,-22+h,5,3,'#b72b39');oval(4,-22+h,5,3,'#e15b54');oval(0,-22+h,2,2,'#ffe5aa')})
  return
 }
 const [x,y]=diana43
 add(x,y,()=>{
  walkFriend(diana43,0,0,diana43.moving?diana43.left?3:1:s.x<x?3:1)
  if(p.crown){
   c.save();c.translate(diana43.left?-1:1,-56);c.scale(.62,.62)
   for(let i=-2;i<=2;i++)daisy(i*5,Math.abs(i)*2,i%2?p.crown:'#fff6da')
   c.restore()
  }
 })
}
const baseTarget43=farmTarget,baseUpdate43=farmUpdate,baseAction43=farmAction,baseMove43=move
farmTarget=function(x,y){
 if(canSee43()&&!diary().finished){
  const hide=pal43().hide!=null
  if(Math.abs(x-diana43[0])<19&&y>diana43[1]-(hide?33:68)&&y<diana43[1]+7)return diana43
 }
 return baseTarget43(x,y)
}
farmUpdate=function(){
 baseUpdate43()
 if(!canSee43()||diary().finished||!talk.hidden)return
 if(dist(s.x,s.y,...diana43)<36&&(pending===diana43||(!pending&&!focus&&pal43().hide==null))){
  focus=diana43;go.hidden=false;label('go',pal43().hide==null?diana43[2]:'찾았다!')
 }
}
farmAction=function(t,skip){
 if(t!==diana43)return baseAction43(t,skip)
 if(pal43().hide!=null)return found43()
 chat43()
}
const destinations43=[[233,515,'꽃밭','여기선 누가 제일 먼저 봄 소식을 들었을까?','아마 제일 작은 꽃일걸. 땅에 귀를 대고 있으니까.'],[818,408,'시냇가','돌에 우리 이름을 붙여서 한 쌍으로 놓아둘까?','물이 불어도 둘이 나란히 굴러가겠지?'],[690,272,'과수원','앤, 눈을 감아 봐. 사과꽃 냄새가 나니?','이 냄새를 병에 담아 뒀다가 한겨울에 열어 보고 싶어!']]
move=function(dt){
 baseMove43(dt)
 if(!canSee43()||diary().finished||!talk.hidden||tree41.open||playBox.open||$('offer').open||breeze40)return
 const p=pal43(),day=life().day
 if(p.hide!=null)return
 const come=p.invited!==day&&dist(s.x,s.y,351,487)<102
 if((p.walk||come)&&pending!==diana43){
  if(dist(s.x,s.y,...diana43)>290)place43(s.x>480?s.x-39:s.x+39,s.y)
  followFriend(diana43,dt,route43)
 }else diana43.moving=false
 if(come&&dist(s.x,s.y,...diana43)<42&&!moving&&!pending&&!path.length){
  p.invited=day;save()
  const line=day===5?'앤, 우리 둘이 아무한테도 말하지 않을 비밀 장소를 찾으러 갈까?':day===6?(diary().rose?'어제 심은 장미가 비를 맞았어. 같이 보러 갈래?':'비가 오네! 우리 둘만 읽을 수 있는 편지를 써 볼까?'):'오늘은 내가 먼저 왔어! 소풍 전에 조금 걸을까?'
  speak([['다이애나',line]])
  return
 }
 if(p.walk&&!moving&&!pending&&!path.length){
  const place=destinations43.find(a=>dist(s.x,s.y,...a)<88&&!p.paths.includes(a[2]))
  if(place){
   p.paths.push(place[2]);jot40('다이애나와 '+place[2]+'에서 둘만의 비밀을 만들었다.')
   speak([['다이애나',place[3]],['앤',place[4]]])
  }
 }
}
function walk43(){
 const p=pal43()
 if(p.hide!=null)return toast(hiding43[p.hide][2])
 p.invited=life().day;p.walk=!p.walk
 if(!p.walk)place43(302,493)
 else if(dist(s.x,s.y,...diana43)>90)place43(s.x-36,s.y)
 save();toast(p.walk?'꽃밭이나 시냇가, 과수원 쪽으로 걸어 볼까?':'큰 나무 아래에서 기다릴게!')
}
function crown43(){
 const p=pal43()
 if(!count40('daisy'))return speak([['다이애나','꽃밭에 가서 데이지부터 한 송이 가져올까?']])
 const recipes=[['하얀 데이지 화관','daisy','#fff9de'],['사과꽃 섞기','blossom','#ffbcb1'],['토끼풀 섞기','clover','#96cc6b']]
 offer('어떤 꽃을 엮을까?',recipes.map(([name,id,col])=>[name+' · '+(id==='daisy'?'데이지 두 송이':name40(id)+' 하나'),()=>{
  const need=id==='daisy'?{daisy:2}:{daisy:1,[id]:1}
  if(!has40(need))return speak([['앤',id==='daisy'?'데이지가 한 송이 더 있어야겠어.':id==='clover'?'텃밭에 토끼풀을 심어 볼까?':'사과나무 아래 꽃잎이 떨어져 있던데!']])
  pay40(need);p.crown=col;p.gifts.push({id:'crown',day:life().day});jot40('다이애나에게 직접 엮은 꽃관을 씌워 주었다.')
  speak([['다이애나','내 머리 위에 봄이 앉았어! 나도 네게 어울리는 꽃을 찾아볼게.']])
 }]))
}
function gift43(){
 const p=pal43(),day=life().day
 const gifts={daisy:'책을 펼칠 때마다 네가 생각나겠어.',berry:'둘이 먹을 거니까 꼭 반으로 나누자!',orchardApple:'가운데 별이 숨어 있는지 잘라 볼까?',cake:'파이 냄새가 좋아서 집에 가는 길이 짧아지겠어.',cloth:'이걸로 우리 둘의 손수건을 만들자.'}
 const rows=Object.keys(gifts).filter(count40).map(id=>[name40(id)+' 건네기',()=>{
  if(!count40(id)||p.gifts.some(a=>a.day===day))return
  pay40({[id]:1});p.gifts.push({id,day});jot40('다이애나에게 '+name40(id)+' 선물.')
  speak([['다이애나',gifts[id]]])
 }])
 if(!p.crown)rows.unshift(['꽃관 엮어 주기',crown43])
 if(!rows.length)return speak([['앤','꽃밭에 가서 책갈피로 쓸 데이지를 찾아볼까?']])
 offer('다이애나에게 줄 선물',rows)
}
function note43(){
 const p=pal43(),day=life().day
 const replies=['밤이 길어도 네 쪽 창문을 보면 아침이 올 것 같아.','물론이지. 우리의 비밀은 바다보다 깊은 데에 묻어 둘게.','내가 어른이 돼도 네 옆자리는 누구에게도 안 줄 거야.']
 offer('편지 끝에 쓸 한마디',['오늘 밤 같은 별을 보자','우리 비밀을 지켜 줄래?','어른이 돼도 친구로 지내자'].map((line,i)=>[line,()=>{
  p.notes.push({day,line,reply:replies[i]});jot40('다이애나에게 쓴 편지  “'+line+'”')
  speak([['앤','쪽지를 접어서 네 책 속에 넣었어.'],['다이애나','그럼 내 답장은 내일 아침에 읽어 줘.']])
 }]))
}
function chat43(){
 const p=pal43(),day=life().day
 p.invited=day;save()
 if(p.hide!=null)return offer('다이애나가 어디 숨었을까?',[['힌트 듣기',()=>toast(hiding43[p.hide][2])],['이제 그만 찾을래',()=>{resetPal43();save();update()}]])
 const rows=[[p.walk?'산책 마치기':'같이 걷자',walk43],['함께 놀기',play40]]
 if(!p.gifts.some(a=>a.day===day))rows.push(['선물 건네기',gift43])
 if(day<7&&!p.notes.some(a=>a.day===day))rows.push(['비밀 편지 쓰기',note43])
 offer(p.gifts.length+p.paths.length>=2?'앤, 너한테만 들려줄 얘기가 있어!':'앤, 오늘은 뭐 하고 놀까?',rows)
}
function memory43(){
 const p=pal43(),lines=[]
 if(p.gifts.length)lines.push(['다이애나','네가 준 '+(p.gifts[0].id==='crown'?'꽃관':name40(p.gifts[0].id))+', 기억나? 난 그날을 일기에 적어 뒀어.'])
 if(p.paths.length)lines.push(['앤','우리 내일도 '+p.paths[0]+'에서 만나자. 오늘보다 더 일찍!'])
 if(p.story)lines.push(['다이애나','우리 이야기 속 '+p.story+'한테도 한 자리 내줘야 하지 않을까?'])
 return lines
}

function mail43(day){
 if(day<6)return []
 const p=pal43(),gift=p.gifts.find(a=>a.day===day-1),note=p.notes.find(a=>a.day===day-1),out=[]
 if(note){
  out.push(['다이애나의 편지',note.reply])
  jot40('다이애나의 답장  “'+note.reply+'”')
 }
 if(gift){
  const id=gift.id==='berry'?'daisy':'berry'
  pack(id);jot40('다이애나가 창가에 '+name40(id)+' 선물을 두고 갔다.')
  out.push(['앤','창가에 '+name40(id)+' 선물이 있어. 어제 준 '+(gift.id==='crown'?'꽃관':name40(gift.id))+' 생각이 났나 봐!'])
 }
 return out
}
function found43(){
 const p=pal43()
 delete p.hide;place43(diana43[0],diana43[1])
 p.walk=true;p.games.push('숨바꼭질')
 jot40('나뭇잎 사이로 보이는 다이애나의 리본을 찾았다.')
 speak([['앤','찾았다! 빨간 리본이 바람에 살랑거렸어.'],['다이애나','웃음 참느라 혼났어! 다음번엔 리본을 꼭 풀어야겠다.']])
}
function hide43(){
 const p=pal43(),w=diary()
 if(!room40())return
 delete w.planting;p.walk=false;p.hide=(life().day+p.games.length)%3
 const [x,y,hint]=hiding43[p.hide]
 place43(x,y);w.play='hide';w.playDay=life().day;w.visits=(w.visits||0)+1
 work40('다이애나와 숨바꼭질을 시작했다.')
 speak([['앤','열, 스물, 서른… 다 숨었니?'],['앤',hint+' 빨간 리본이 보이려나?']])
}
function tale43(){
 const p=pal43(),w=diary()
 const subjects=['달빛 여우','꽃잎 요정','바다 인어']
 const options=p.story?['숲속 길을 따라갔어','하늘로 편지를 띄웠어']:subjects
 offer(p.story?'그다음엔 어떻게 됐을까?':'이야기의 주인공을 골라 보자',options.map((name,i)=>[name,()=>{
  if(!room40())return
  const first=!p.story
  if(first)p.story=name
  p.games.push(name);w.play='read';w.playDay=life().day;w.visits=(w.visits||0)+1;delete w.planting
  work40('둘이 쓴 이야기 『'+p.story+'』 · '+name)
  const reply=first?['그 여우가 달빛을 꼬리에 담아 길 잃은 아이에게 나눠 주었대.','장미 한 송이에 요정이 잠들어 있었어. 그런데 비가 내리기 시작한 거야!','그 인어는 소라껍데기에 바다의 목소리를 모았대.'][i]:i?'별들이 답장을 썼어. 밤하늘에 한 글자씩!':'길 끝엔 우리 둘이 만든 것과 똑같은 놀이터가 있었어.'
  speak([['앤',first?'옛날에 '+name+' 이야기를 들은 적 있니?':name+'.'],['다이애나',reply],['앤',life().day===7?'우리 책 첫 장에 둘의 이름을 나란히 쓰자.':'다음 장은 내일 쓰자. 밤새 꿈으로 뒤를 생각해 올게.']])
 }]))
}
play40=function(){
 const w=diary()
 if(w.playDay===life().day)return speak([['다이애나',w.play==='plant'?'장미가 자리 잡게 오늘은 이대로 두자. 산책은 어때?':'우리 조금 더 걸을까? 아직 할 얘기가 많아.']])
 if(!room40())return
 offer('우리 오늘은 뭘 해 볼까?',[
  [pal43().story?'어제 이야기 이어 쓰기':'이야기 이어 짓기',tale43],
  [w.rose?'우리 장미 돌보기':'작은 정원 가꾸기',rose42],
  ['나비 숨바꼭질',()=>hunt40(true)],
  ['다이애나 찾기',hide43]])
}
if(diary().pal?.hide!=null)place43(...hiding43[pal43().hide])
