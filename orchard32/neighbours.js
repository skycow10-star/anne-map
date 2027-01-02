'use strict'
// In school years the chapter sets the season. After graduation the first autumn starts a repeating calendar.
const quarterNames=['봄','여름','가을','겨울']
const chapterWeather=[1,1,1,1,1,1,2,2,2,3,3,0,1,1,1,2,3,3,0,1,2,2,0,1,1,2,3,0,1,1]
function neighbours(){
 const b=townBook()
 return b.neighbours??={since:{},started:{},thanks:{},jobs:{},seen:{}}
}
function quarter(){
 const n=s.novel?.done||8
 if(n<38)return chapterWeather[n-8]??1
 const b=neighbours()
 b.autumn??=s.arc?.next===39?s.arc.since:life().day
 return (2+Math.floor((life().day-b.autumn)/4))%4
}
// A familiar act, a different recipient, then a remembered choice.
const favours=[
 {key:'window',actor:16,title:'씨앗 봉투',place:'hollow',call:'앤, 네 데이지가 씨를 맺었단다!',
 ask:'창가에 두었던 꽃 기억나니? 씨앗을 받아 뒀어. 린드 골짜기를 지날 때 조금 뿌려 주겠니?',
 hint:'린드 골짜기에 씨앗을 뿌리자.',question:'어디에 봄을 심을까?',
 choices:[['오솔길을 따라서','길을 걷는 사람마다 꽃 한 송이씩 인사를 받겠어요.','나도 모르게 꽃들에게 아침 인사를 했다니까.'],['두 무더기로','저쪽 꽃들이 이쪽 꽃들한테 말을 걸 수 있게요.','골짜기에 수다쟁이가 두 집이나 늘었구나.']]},
 {key:'bell',actor:10,title:'망치와 종의 합창',place:'forge',call:'저번에 지은 노래, 한 번만 더 불러 줄래?',
 ask:'대장간 아저씨가 네 노래를 듣고 웃으셨어. 망치 소리 사이에 우리가 한 소절 보태면 어떨까?',
 hint:'대장간에서 망치 소리에 맞춰 보자.',question:'땅, 땅… 빈 박자에는?',
 choices:[['손뼉 두 번','짝짝! 일하던 아저씨가 나를 보며 고개를 끄덕였다.','요새 아저씨도 두 번씩 손뼉을 치셔!'],['한 박자 쉬기','쉿. 멀리서 진짜 종이 대답했다.','가만히 있어도 노래가 된다니 신기해.']]},
 {key:'sign',actor:2,title:'나무에게 온 답장',place:'willow',call:'앤! 네 글씨를 닮은 편지가 왔어.',
 ask:'네가 쓴 주소 말이야. 버드나무에 답장이 걸렸어. 바람이 쓴 글씨를 읽을 줄 아니?',
 hint:'버드나무 둠벙에서 답장을 읽자.',question:'잎사귀 사이로 들리는 말은…',
 choices:[['보고 싶었어','바람이 내 뺨을 살짝 어루만졌다.','내가 지나갈 때도 뺨을 살짝 스치던걸.'],['이리 놀러 와','가지 하나가 내 쪽으로 손짓했다.','다음엔 우리 둘이 나무를 만나러 가자.']]},
 {key:'stew',actor:16,title:'빈 그릇의 긴 여행',place:'station',call:'역에 네 몫이 남아 있단다.',
 ask:'감자 수프를 얻어먹은 마부가 역에 사과를 한 바구니 맡겼대. 누구와 나눠 먹으면 좋을지 네가 정해 주렴.',
 hint:'브라이트 리버 역에서 사과를 나누자.',question:'사과 바구니를 어디에 둘까?',
 choices:[['기다리는 사람 곁에','지붕널에 사과를 놓았다. 혼자 기다리는 아이가 혹시라도 있을까 봐.','어떤 꼬마가 사과를 꼭 안고 기차에 올랐다더라.'],['마부들의 마차에','말도 한입씩 먹을 수 있게 사과를 쪼개 놓았다.','이제 역에서 말들이 사과 바구니부터 찾는다더라.']]}
]
function neighbourName(actor){return actor===10&&(s.novel?.done||8)<15?'마을 아이':castNames[actor]}
function nextFavour(actor){
 const b=neighbours(),notes=ramble().notes
 return favours.find(f=>f.actor===actor&&notes[f.key]&&!b.started[f.key]&&life().day>(b.since[f.key]??0))
}
function visitRows(){
 const b=neighbours(),rows=[]
 for(const f of favours){
  if(b.started[f.key]&&!ramble().notes['visit'+f.key])rows.push([f.title,f.hint,()=>schoolWalk(f.place)])
 }
 return rows
}
function finishVisit(id){
 const b=neighbours()
 const f=favours.find(f=>f.place===id&&b.started[f.key]&&!ramble().notes['visit'+f.key])
 if(!f)return false
 offer(f.question,f.choices.map(([label,line],i)=>[label,()=>{
  b.thanks[f.key]={day:life().day,i}
  keepsake('visit'+f.key,f.title,line)
  speak([['앤',line]])
 }]))
 return true
}
// Each pair has a different landmark and an object to find by sight.
const chances=[
 {name:'꽃비를 담은 모자',at:[965,353],hint:'버드나무 위쪽 길에 모자가 날아갔어!',prompt:'챙 안에 꽃잎이 가득해.',a:['그대로 돌려주기','모자 안에 봄이 한가득이야!'],b:['꽃비 뿌리기','머리 위에서 꽃이 한 번 더 피었어.']},
 {name:'첫 둥지',at:[1648,502],hint:'초록지붕집 서쪽 길에 파란 깃털이 떨어졌어.',prompt:'울타리에서 어린 새가 고개를 내밀었다.',a:['멀찍이 앉기','우리가 비켜 주니까 날개를 활짝 펴더라.'],b:['살금살금 지나가기','엄마 새가 그제야 먹이를 물고 돌아왔어.']},
 {name:'한여름의 돛단배',at:[756,671],hint:'호수로 내려가는 길에 종이배가 떨어졌어.',prompt:'돛에 무엇을 그려 줄까?',a:['초승달','달이 뜨기도 전에 물에 달이 떴네!'],b:['작은 창문','물고기들이 안을 기웃거릴 것 같아.']},
 {name:'바람을 기다리는 오후',at:[1585,635],hint:'농장 아래 갈림길에 바람개비를 꽂아 놨어.',prompt:'바람개비가 꼼짝도 하지 않아.',a:['입김 불기','세상에서 제일 작은 돌풍이었어!'],b:['들고 달리기','바람이 날 뒤쫓아 오잖아!']},
 {name:'단풍 우표',at:[446,604],hint:'우체국 남쪽 길에서 빨간 잎사귀를 봤어.',prompt:'잎사귀 우표로 편지를 보낸다면?',a:['내년의 나에게','내년 가을에도 이 길에서 만나자.'],b:['먼 곳의 친구에게','봉투를 열면 가을 냄새가 나겠지?']},
 {name:'작은 겨울 창고',at:[641,268],hint:'자작나무 길 서쪽에 도토리 한 알이 또르르 굴러갔어.',prompt:'다람쥐가 깜빡 잊고 간 걸까?',a:['낙엽으로 덮기','봄에 저기서 참나무가 날지도 몰라.'],b:['나무 밑에 놓기','다람쥐가 두 손으로 얼른 가져갔어!']},
 {name:'눈 위의 세 발자국',at:[320,365],hint:'학교 문 앞 눈길에 조그만 발자국이 세 개야.',prompt:'발자국 옆에 무엇을 남길까?',a:['손바닥 도장','한 마리는 장갑을 낀 짐승인가 봐!'],b:['새 발자국 그리기','갑자기 새들이 모임을 열었네.']},
 {name:'외톨이 장갑',at:[1110,766],hint:'린드 부인 댁 앞 큰길에 빨간 장갑이 있더라.',prompt:'주인이 돌아오면 잘 보이도록…',a:['가지에 걸기','장갑이 손을 흔드니 금세 찾겠지?'],b:['눈사람에 씌우기','눈사람도 손이 시렸을 거야.']}
]
const finds33=chances.map((e,i)=>Object.assign([...e.at,e.name,'seasonal'],{index:i}))
function currentJob(){return neighbours().jobs[quarter()]}
function activeFind(){
 if(s.quest||!inTown())return
 const job=currentJob()
 if(job&&!job.reply)return finds33[job.i]
}
function seasonalChoice(t){
 const b=neighbours(),job=currentJob(),e=chances[t.index]
 if(activeFind()!==t)return
 offer(e.prompt,[e.a,e.b].map(([choice,reply])=>[choice,()=>{
  job.choice=choice;job.reply=reply;b.seen[job.i]=true
  keepsake('season'+job.i,e.name,choice+' · '+reply)
  speak([['앤',reply]])
 }]))
}

function neighbourRows(){
 const b=neighbours(),rows=visitRows()
 if(currentJob()&&!currentJob().reply){
  const e=chances[currentJob().i]
  rows.push([e.name,e.hint,()=>{
   if(!inTown())enterTown(s.returnTo?'farm':'home')
   // Walk to the vicinity. Leave the last few steps to the player.
   const [x,y]=e.at
   navigate(x+(townClear(x+44,y)?44:-44),y)
  }])
 }
 for(const t of villagers()){
  const f=nextFavour(t.actor)
  if(!f)continue
  rows.push([neighbourName(t.actor)+'의 안부',f.call,()=>{
   if(!inTown())enterTown(s.returnTo?'farm':'home')
   approach(t)
  }])
 }
 return rows
}
function streetLine(t){
 const actor=t.actor,b=neighbours(),d=life().day
 const f=nextFavour(actor)
 if(f)return {kind:'start',f,text:f.call}
 const old=favours.find(x=>x.actor===actor&&b.thanks[x.key]&&!b.thanks[x.key].said&&b.thanks[x.key].day<d)
 if(old)return {kind:'thanks',f:old,text:old.choices[b.thanks[old.key].i][2]}
 if(currentJob()?.actor===actor&&!currentJob().reply)return {kind:'remind',text:chances[currentJob().i].hint}
 if(currentJob()&&(!currentJob().reply||currentJob().day===d)||![10,2].includes(actor))return
 const q=quarter(),first=2*q+((d+q)%2),other=first%2?first-1:first+1
 const i=b.seen[first]&&!b.seen[other]?other:first
 if(!b.seen[i])return {kind:'find',i,text:chances[i].hint}
}
function meetNeighbour(t){
 const line=streetLine(t)
 if(!line)return false
 const b=neighbours(),name=neighbourName(t.actor),{kind,f,text}=line
 s.face=t[0]<s.x?3:1
 const words=[[name,text]]
 if(kind==='start'){
  b.started[f.key]=true
  words.push([name,f.ask],['앤',f.hint])
 }else if(kind==='thanks')b.thanks[f.key].said=true
 else if(kind==='find'){
  b.jobs[quarter()]={day:life().day,i:line.i,actor:t.actor}
  words.push(['앤','어머, 그 길로 돌아가 볼까?'])
 }
 save();speak(words)
 return true
}
let passingCall=null
function roadside(dt){
 if(!dt||s.quest||!talk.hidden||looking||!inTown()||life().time===3||s.wishes?.quiet){passingCall=null;return}
 const b=neighbours(),d=life().day
 if(passingCall){
  const a=passingCall.t
  if(passingCall.day===d&&elapsed<passingCall.until&&dist(s.x,s.y,...a)<108&&b===passingCall.owner)return
  passingCall=null
 }
 if(b.callDay===d||pending||document.querySelector('dialog[open]'))return
 for(const t of villagers()){
  if(dist(s.x,s.y,...t)>68)continue
  const line=streetLine(t)||chanceGreeting(t)
  if(!line||line.kind==='remind')continue
  passingCall={t,day:d,until:elapsed+6,owner:b,line:['chance'+d,neighbourName(t.actor),line.text]}
  b.callDay=d;save()
  break
 }
}
function seasonalArt(){
 const b=townBook().neighbours
 if(s.quest)return
 const planted=b?.thanks.window
 if(planted&&life().day>planted.day&&quarter()!==3){
  for(let i=0;i<16;i++){
   const x=planted.i?1350+(i%2?67:-67)+Math.sin(i*5)*10:1350+(i%2?1:-1)*(50+Math.floor(i/2)*6)
   flower(x,758+Math.sin(i*7)*4,i%3?'#fffbed':'#f5b0ab')
  }
 }
 const boat=currentJob()
 if(boat?.i===2&&boat.reply){
  const time=reduced.matches?0:elapsed
  const x=730+Math.sin(time*.5)*13,y=784+3*Math.sin(time)
  oval(x,y,14,2,'#fff4bd88')
  for(let j=0;j<6;j++)box(x+j-12,y+j-6,24-j*2,1,j<2?'#fffaf3':'#d8b792')
  for(let j=0;j<10;j++)box(x-3,y+j-16,j+1,1,'#fff6db')
  if(boat.choice==='작은 창문')box(x-1,y-10,3,3,'#578eb4')
  else{oval(x,y-10,2,2,'#d49136');oval(x+1,y-11,2,2,'#fff6db')}
 }
 const t=activeFind()
 if(t){
  const [x,y]=t
  c.save();c.translate(x,y-4);oval(0,4,10,2,'#55392355')
  const wind=reduced.matches?0:Math.sin(elapsed*3)
  switch(t.index){
   case 0:oval(0,0,12,4,'#b78249');oval(0,-2,12,3,'#ffd982');oval(0,-5,7,5,'#e5ae5e');box(-7,-4,15,2,'#af543f');flower(4,-4,'#ffd5de');break
   case 1:for(let i=0;i<11;i++)oval(i-5,-i,3,2,i%3?'#539dbb':'#a6d8d8');line(-8,4,5,-11,'#fff3e2',1);break
   case 2:for(let j=0;j<6;j++)box(j-12,j-4,24-j*2,1,j<2?'#fffaf3':'#d8b792')
    for(let j=0;j<10;j++)box(-3,j-14,j+1,1,'#fff6db');break
   case 3:box(-1,-21,2,24,'#966040');c.translate(0,-20);c.rotate(wind)
    for(const col of ['#d55c41','#ffe5a2','#6695ab','#f2ae63']){c.rotate(pi/2);for(let i=0;i<10;i++)box(0,-i,1+i*.6,1,col)}
    oval(0,0,2,2,'#fff1c6');break
   case 4:c.rotate(.3*wind);for(let i=-1;i<=1;i++){oval(i*5,-6,4,5,'#b94928');oval(i*5,-8,4,4,'#ef8037')}
    oval(0,-11,4,6,'#df482b');line(0,3,0,-14,'#ffc362',1);break
   case 5:oval(0,-4,6,7,'#8c4629');oval(0,-5,5,6,'#e2a451');oval(0,-9,7,3,'#73442b');box(1,-14,2,4,'#965f34');break
   case 6:for(let i=-1;i<=1;i++){oval(10*i,i*6,9,5,'#fff8ee');oval(10*i,i*6,3,2,'#758895');oval(10*i-2,i*6-3,1,1,'#566579');oval(10*i+1,i*6-3,1,1,'#566579')}break
   case 7:oval(0,-6,6,8,'#97392f');oval(-1,-7,5,7,'#d45043');oval(-7,-5,3,4,'#c4453b');box(-5,0,11,4,'#fff6d6');box(-4,-7,8,2,'#f7c888')
  }
  c.restore()
 }
 seasonBreeze()
}
function seasonBreeze(){
 if(reduced.matches||rainToday())return
 const q=quarter()
 if(q===1)return
 for(let i=0;i<20;i++){
  const x=camX+(i*71+Math.sin(elapsed+i)*7+vw)%vw,y=camY+(i*57+elapsed*(7+i%6))%vh
  if(q===3)oval(x,y,i%3?1:1.5,1,'#fffaf0db')
  else box(x,y,3,1+Math.cos(elapsed+i),q?'#da793cb3':'#ffc8c8df')
 }
}

// These short greetings never reserve a task or replace a player's destination.
function chanceGreeting(t){
 const b=neighbours(),l=life()
 if(b.helloDay===l.day||b.callDay===l.day)return
 const q=quarter(),actor=t.actor
 if(actor===0&&l.together)return
 const lines={
  0:['내 머리에 꽃잎 몇 장 붙었는지 맞혀 봐!','손 내밀어 봐. 그늘을 반 나눠 줄게.','단풍을 책에 끼웠더니 책이 두꺼워졌어.','우리 입김이 섞이면 어느 게 내 건지 모르겠어.'],
  18:['올해 첫 울새를 봤단다. 너보다 조금 일찍 일어났나 봐.','저기 나무 그늘에서 말도 한참을 쉬고 갔지.','주머니에 넣은 사과 하나가 하루 종일 향이 나는구나.','목도리를 한 번 더 감으렴. 바람이 꽤 맵구나.'],
  5:['찻잔에 꽃 한 송이를 띄워 봤어.','오늘은 차가 식어도 참 반갑구나.','우리 집 지붕에도 도토리가 똑똑 떨어져.','찬 손엔 따뜻한 찻잔이 제일이란다.'],
  16:['저 나무가 피면 꼭 재채기가 난다니까.','이런 날엔 빨래가 널기도 전에 마르겠어.','길가에 낙엽이 쌓이니 마차 소리도 작아졌구나.','두툼한 양말을 신었겠지, 앤?']
 }
 if(!lines[actor]||b.lastHello===actor+'-'+q)return
 b.helloDay=l.day;b.lastHello=actor+'-'+q
 return {kind:'hello',text:lines[actor][q]}
}

// Recolour only visible ground tiles. Keep water, fences and bridges legible.
const seasonTiles=new Map()
function paintQuarter(farm=false){
 const source=farm?farmGround:valleyLand,offset=farm?0:west
 const q=quarter()
 if(q<2){stamp(source,-offset,0);return}
 const size=384
 for(let y=Math.floor(camY/size)*size;y<=camY+vh;y+=size){
  for(let x=Math.floor((camX+offset)/size)*size;x<=camX+offset+vw;x+=size){
   const key=Number(farm)+'/'+q+'/'+x+'/'+y
   let tile=seasonTiles.get(key)
   if(!tile){
    tile=sheet(size,size)
    const ctx=tile.getContext('2d')
    ctx.drawImage(source,-x,-y)
    try{
     const pixels=ctx.getImageData(0,0,size,size),data=pixels.data
     for(let i=0;i<data.length;i+=4){
      const r=data[i],g=data[i+1],b=data[i+2]
      if(q===3&&((r===255&&g>=220&&b>=100)||(r===255&&g===167&&b===162)||(r===228&&g===192&&b===239)||(r===255&&g===172&&b===69))){
       data[i]=220;data[i+1]=233;data[i+2]=242;continue
      }
      if(g<b+14||r>g+18||g<65)continue
      if(q===3){
       const v=cap(135+g*.55,166,250)
       data[i]=v-12;data[i+1]=v;data[i+2]=v+8
      }else{
       data[i]=r*.65+g*.57;data[i+1]=g*.86;data[i+2]=b*.85
      }
     }
     ctx.putImageData(pixels,0,0)
    }catch{
     // Local file previews can restrict pixel access.
     ctx.fillStyle=q===3?'#edf5ff54':'#ff913728'
     ctx.fillRect(0,0,size,size)
    }
    if(seasonTiles.size>=32)seasonTiles.delete(seasonTiles.keys().next().value)
    seasonTiles.set(key,tile)
   }
   stamp(tile,x-offset,y)
  }
 }
}
