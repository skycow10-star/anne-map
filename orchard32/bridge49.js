const key='orchard.week.490',storyKey=key,preview=false
let s=fresh(),leaving49=false
try{
 const saved=JSON.parse(localStorage.getItem(key))
 if(saved&&Array.isArray(saved.seen)&&Number.isFinite(saved.x))s=saved
}catch{}

function weekMorning49(from){
 const memories=from.week?.arrival??{
  thoughts:from.thoughts,keeps:from.keeps,seen:from.seen,watched:from.watched,observed:from.observed,
  cleanPlates:from.cleanPlates,stationCatch:from.spring?.stationCatch,bookmark:from.spring?.bookmark
 }
 const past=structuredClone(memories)
 delete past.stationCatch
 delete past.bookmark
 return {...fresh(),...past,intro:-1,stage:6,home:11,settled:true,shoreDone:true,visitDone:true,
  newHome:9,room:0,x:396,y:491,face:3,started23:true,
  music:from.music,large:from.large,effects:from.effects,guide:from.guide,readManually:from.readManually,
  nest:['bag'],firstPage:personal[1][4],novel:{done:8,choices:{},notes:[]},
  returnTo:{x:2000,y:434,face:0,room:0,stage:6,intro:-1},
  week:{finds:{},pieces:{},diary:[{day:1,note:personal[1][4]}],coins:2,spent:0,arrival:memories}}
}
let luggage49
const journeySprite49=anneSprite
anneSprite=function(dir,phase,step,seated){
 if(!s.week||s.room||seated)return journeySprite49(dir,phase,step,seated)
 const side=dir%2
 if(!phase&&side&&!talk.hidden&&$('who').textContent.endsWith('앤'))return indoors[7]
 return indoors[(side?1:dir)*4+(step===3&&dir!==2?1:step)]
}
function drawCase49(){
 luggage49??=buildRig(1,false,true).caseArt
 oval(307,185,14,3,shadow)
 c.drawImage(luggage49,31,73,38,30,293,163,28,22)
}
function welcome49(){
 const lake=s.thoughts.prayer===1
 const petals=diary().arrival.stationCatch||diary().arrival.bookmark
 if(petals)Object.assign(spring(),{bookmark:true,stationCatch:diary().arrival.stationCatch})
 return [['매슈','앤, 창문으로 보던 나무가 이거란다. 이 그늘은 네 마음대로 써 보렴.'],
  ['앤',lake?'나뭇잎 사이로 빛이 반짝여요. 기도할 때 떠올렸던 그 호수처럼요!':'고개를 드니까 그날 마차로 지나온 하얀 꽃길 같아요!'],
  ['앤','두 사람이 앉을 자리를 만들래요. 다이애나가 돌아오면 같이 앉게요.'],
  ['앤',lake?'작은 호수를 만들면 새들이 올까? 냇가에서 둥근 돌을 찾아봐야지.':'데이지를 한 송이 더 따서 꽃 그네를 매 볼까? 왼쪽 풀밭에 하얀 꽃이 보이던데…']]
}
function picnicMemory49(p){
 if(p.flag)return ['다이애나','앤, 네가 꽃을 단 그네 말이야. 돌아갈 때 한 번만 더 밀어 줄래?']
 if(p.pool)return ['앤','쉿, 저기 봐. 우리가 앉기도 전에 새들이 먼저 자리를 잡았어!']
 if(p.quilt)return ['다이애나','돗자리 이쪽 끝에 네가 앉아. 바람이 불어도 이젠 안 날아가겠지?']
 if(p.shelf)return ['앤','책꽂이에서 한 권 골라 봐. 마지막 장은 우리 둘이 새로 쓰자.']
 if(p.lamp)return ['다이애나','해가 지면 네 유리등을 켜자. 집에서도 우리 자리가 보일까?']
 return ['앤','멋진 자리를 만들어 주고 싶었는데…… 네가 먼저 풀밭에 털썩 앉아 줘서 참 좋았어.']
}
hearth[8][3].push(['앤','참, 침대 옆에 둔 가방! 이젠 짐을 풀어도 되잖아.'])
hearth.push([307,185,'여행 가방 풀기'])
const originalHearth49=hearthAction
hearthAction=function(){
 if(s.newHome<8)return originalHearth49()
 if(s.newHome===8){
  blossom=elapsed+12
  return speak(hearth[8][3],()=>{s.newHome=9;save();update()})
 }
 const petals=s.spring?.stationCatch||s.spring?.bookmark
 speak([['앤',petals?'역에서 주운 꽃잎은 책 사이에 넣어 둬야지.':'손잡이가 빠질까 봐 역에서부터 꼭 붙들고 왔는데……'],
  ['앤','내일 아침엔 이 가방을 다시 싸지 않아도 돼!'],
  ['이야기','그 뒤로 앤은 아침마다 창문을 열고 눈의 여왕에게 인사를 했어요. 초록지붕집에 온 지 두 주가 다 되어 가던 어느 아침……'],
  ['아래층에서 · 매슈','앤, 잠깐 저 큰 나무 밑으로 와 보겠니?']],()=>{
   const next=weekMorning49(s)
   try{localStorage.setItem(key,JSON.stringify(next))}
   catch{toast('저장 공간을 확인하고 가방을 다시 열어 주세요.');return}
   leaving49=true
   document.body.inert=true
   const dusk=document.createElement('div')
   dusk.style.cssText='position:fixed;inset:0;background:#203b33;z-index:9999'
   document.body.append(dusk)
   dusk.animate([{opacity:0},{opacity:1}],450)
   setTimeout(()=>location.reload(),480)
  })
}
