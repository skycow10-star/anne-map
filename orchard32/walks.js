'use strict'
const ramble=()=>townBook().walks??={notes:{}}
function keepsake(key,title,text){
 const l=life()
 if(favours.some(f=>f.key===key))neighbours().since[key]=l.day
 ramble().notes[key]=[title,text]
 l.log.unshift(l.day+'일째 · '+text)
 l.log.length=Math.min(24,l.log.length)
 save()
}
function villageErrands(){
 const w=ramble(),l=life(),bag=l.bag,alias=Object.values(townBook().names).at(-1)
 return [
 ['window','창가의 작은 해','rachel','린드 부인','창가에 햇볕이 잘 안 드는구나. 해를 닮은 데이지 한 송이만 꺾어다 주겠니?',bag.daisy?'rachel':'meadow','길가의 데이지를 린드 부인께','데이지 한 송이 건네기','이제 비가 와도 우리 창가엔 해가 뜨겠구나.','daisy'],
 ['bell','마을의 두 목소리','forge','앤','땅땅, 따당! 여기다 교회 종소리를 포개면 마을 노래가 될 텐데.','church','교회에서 노래를 마저 짓자.','댕― 댕―','땅땅, 따당! 댕― 댕― 마을이 하품을 하는 것 같아.'],
 ['sign','지도에 없는 주소','newbridge','앤','상상 속 친구에게 편지를 쓰려는데 주소를 모르겠어. 길 하나에 이름을 붙여서 우체국에 가 볼까?',alias?'post':'birch','길에 이름을 붙이고 우체국에 가자.','주소 적기','‘'+alias+'’에서 제일 키가 큰 나무 아래로. 답장은 바람 편에 부탁해.'],
 ['stew','저녁 한 그릇','hotel','호텔 주인','역에서 손님을 기다리는 마부들에게 수프를 끓여 주고 싶구나. 텃밭에서 감자 한 알만 나눠 주겠니?',bag.potato?'hotel':'farm','텃밭 감자를 호텔 부엌으로','감자 한 알 건네기','따끈한 수프를 마차에 실어 보냈단다. 너도 한 숟갈 먹어 보렴.','potato']
 ].filter(([key])=>!w.notes[key]&&(key!=='window'||s.novel?.done>=10))
}
function seekFlowers(){
 if(!inTown())enterTown(s.returnTo?'farm':'home')
 const sites=wildflowers('town')
 const near=t=>dist(s.x,s.y,...t)
 sites.sort((a,b)=>near(a)-near(b))
 if(!sites.length)return toast('내일 아침에 새 꽃이 피면 다시 오자.')
 approach(sites[0])
}
function trailRows(){
 const w=ramble(),l=life(),rows=neighbourRows()
 function add(name,hint,id){rows.push([name,hint,id==='meadow'?seekFlowers:()=>schoolWalk(id)])}
 if(l.together&&w.sent!==l.day)add('비밀 우체국',w.mail?'호숫가에서 답장을 찾자.':'오솔길에서 편지를 띄우자.',w.mail?'wharf':'bridge')
 if(l.together&&w.crown!==l.day)add('꽃관 두 개','걷다가 길가의 데이지를 꺾자.','meadow')
 for(const [key,title,start,,,dest,hint] of villageErrands().sort(([a],[b])=>Number(!!w[b])-Number(!!w[a])))add(title,w[key]?hint:hamlet[start][2]+'에 들러 볼까?',w[key]?dest:start)
 return rows
}
function trailBook(){
 const rows=trailRows()
 for(const [title,text] of Object.values(ramble().notes))rows.push(['기억 · '+title,text,()=>speak([['앤의 일기',text]])])
 const d=paper('today'),h=leaf('header',d,'leafHead')
 d.setAttribute('aria-label','마을을 걷다가')
 leaf('small',h,'',quarterNames[quarter()]+' · 마음이 가는 곳부터 천천히')
 leaf('h2',h,'','마을을 걷다가')
 closeLeaf(d)
 const list=leaf('div',d,'leafList')
 for(const [title,hint,fn] of rows){
  const b=nbButton(list,'leafRow','',fn)
  leaf('strong',b,'',title);leaf('small',b,'',hint)
 }
 nbButton(list,'leafRow','내 하루로 돌아가기',()=>dayBook())
}
function walkInvite(){
 const w=ramble()
 return w.mail?'우리가 보낸 편지 기억나? 호숫가를 보러 가자.':w.sent===life().day?'저 들판까지 같이 걷자. 손을 놓으면 안 돼!':'오솔길 다리 아래로 잎사귀가 떠가더라. 우리 편지를 써 볼까?'
}
function walkingQuest(id){
 if(finishVisit(id))return true
 const w=ramble(),l=life(),alias=Object.values(townBook().names).at(-1)
 const tell=(who,line)=>{speak([[who,line]]);return true}
 if(l.together&&id==='bridge'){
  if(w.mail)return tell('다이애나','앗, 벌써 저만치 갔어! 호숫가에서 만나자.')
  if(w.sent===l.day)return tell('다이애나','오늘 배달은 끝났대. 우체부가 물속 이불을 덮었거든.')
  const sky=rainToday()?'우산에 떨어지던 빗소리':l.time>=2?'물 위의 긴 그림자':'바람에 뒤집힌 은빛 잎사귀'
  const letters=[
   ['오늘 본 풍경',(alias?'‘'+alias+'’':sky)+' 생각이 나면 넌 뭘 할 거야?','네게 들려주러 달려갈 거야. 네가 벌써 알고 있어도!'],
   ['먼 훗날의 우리','머리가 하얘져도 이 길을 걸을까?','그땐 내가 지팡이로 물을 휘저을게. 넌 여전히 편지를 써서 띄워 줘.'],
   ['비 오는 날의 약속','소풍날 비가 오면 어떡하지?','다락방에 돗자리를 펴자. 지붕을 두드리는 소리가 꼭 박수 같을 거야.']]
  offer('잎사귀에 무슨 말을 적을까?',letters.map(([title,q,a])=>[title,()=>{
   w.mail={q,a,title};save()
   speak([['앤',q],['다이애나','편지는 물결한테 맡겨. 답장은 호숫가에서 읽어 줘!']])
  }]))
  return true
 }
 if(l.together&&id==='wharf'&&w.mail){
  const {q,a,title}=w.mail
  delete w.mail;w.sent=l.day;rememberDay('bridge')
  keepsake('mail'+title,title,q+' — '+a)
  speak([['앤','저기, 배 옆에 접힌 잎사귀야!'],['앤',q],['다이애나',a]])
  return true
 }
 for(const [key,title,start,who,intro,dest,,action,reply,item] of villageErrands()){
  if(!w[key]&&id===start){w[key]=true;save();return tell(who,intro)}
  if(!w[key]||id!==dest||item&&!l.bag[item]||key==='sign'&&!alias)continue
  const finish=line=>{
   if(item)l.bag[item]--
   keepsake(key,title,line);tell(who,line)
  }
  const choices=[[action,()=>finish(reply)]]
  if(key==='bell')choices.push(['딩동, 딩동!',()=>finish('땅땅, 따당! 딩동, 딩동! 발이 자꾸만 들썩거려.')])
  offer(title,[...choices,['조금 이따가',()=>{}]])
  return true
 }
 return false
}
function weaveDaisies(){
 const w=ramble()
 if(w.crown===life().day)return
 w.crown=life().day
 keepsake('crown','꽃관 두 개','다이애나는 내 머리에, 나는 다이애나의 머리에 꽃을 꽂았다.')
 toast('다이애나  “잠깐, 네 머리에도 하나!”')
}
function lakeArt(ctx,x,y,rx,ry){
 const img=$('pondArt')
 if(!img.naturalWidth)return
 ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*pi);ctx.clip()
 ctx.drawImage(img,x-rx,y-ry,rx*2,ry*2);ctx.restore()
}
function walkEffects(){
 const w=townBook().walks
 if(!w)return
 if(!life().together||s.quest)return
 if(w.crown===life().day){
  for(const [x,y,h] of [[s.x,s.y,anneHeight()],[locals[1][0],locals[1][1],friendHeight(0)]])for(let i=-2;i<=2;i++)flower(x+i*4,y-h+i*i,'#fff4cf')
 }
 if(w.mail){
  const t=reduced.matches?0:elapsed
  for(const [x,y] of [[742+4*Math.sin(t),763+2*Math.cos(t)],[aspenBrook(538),538+5*Math.sin(t)]]){
   oval(x,y+3,13,2,'#fff8cd88');oval(x,y,9,4,'#65843e');oval(x,y-1,8,3,'#baca62')
   box(x-4,y-5,9,6,'#fff5cd');box(x-1,y-3,3,2,'#ae4940')
  }
 }
}
