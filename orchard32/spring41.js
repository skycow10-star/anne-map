'use strict'
// Shared story logic from the week trial. Text always stays in the DOM.
document.body.classList.add('spring41')
const art41=$('art41'),atlas41=new Map()
const item41={twig:10,daisy:11,pebble:12,water:13,egg:14,carrot:15,potato:16,berry:17,pumpkin:18,clover:19,orchardApple:20,honey:21,blossom:22,cake:23,cloth:7,jar:9}
function icon41(i,size=44){
 const el=document.createElement('canvas');el.width=el.height=112
 el.style.width=el.style.height=size+'px';el.setAttribute('aria-hidden','true')
 if(!atlas41.has(i)){
  const x=[0,253,499,758,1001,1254],y=[0,274,535,758,997,1254],a=i%5,b=Math.floor(i/5)
  const w=x[a+1]-x[a],h=y[b+1]-y[b],k=110/Math.max(w,h),ctx=el.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(art41,x[a]*art41.naturalWidth/1254,y[b]*art41.naturalHeight/1254,w*art41.naturalWidth/1254,h*art41.naturalHeight/1254,56-w*k/2,56-h*k/2,w*k,h*k)
  atlas41.set(i,el)
 }else el.getContext('2d').drawImage(atlas41.get(i),0,0)
 return el
}
const make41=(tag,cl,parent,text='')=>{
 const el=document.createElement(tag);el.className=cl;el.textContent=text;parent.append(el);return el
}
function btn41(el,txt,fn){
 el.title=txt;el.setAttribute('aria-label',txt)
 if(fn)el.onclick=fn
 return el
}
const base41={line:showLine,speak,draw,update:weekHud,sheet:sheet40,panel:springPanel,map:townMap,more,offer}
const last41=make41('aside','echo41',document.body)
last41.hidden=true;last41.setAttribute('aria-hidden','true')
const tip41=make41('i','tail41',talk)
let point41,prev41,zoom41=1,echoTime41=0
safeFoot=y=>y
fitTalk=lines=>{fitWidth=innerWidth;linesToFit=lines.slice()}
bubble=(x,y)=>{
 const m=c.getTransform()
 point41=[(m.a*x+m.c*y+m.e)/2,(m.b*x+m.d*y+m.f)/2]
}
function chunk41(lines){
 const out=[]
 for(const [a,text] of lines){
  if(a==='?'||typeof text!=='string'){out.push([a,text]);continue}
  let rest=text
  const limit=innerWidth<360||innerHeight<360||s.large?33:48
  while(rest.length>limit){
   const cut=Math.min(limit,rest.length-12)
   const end=rest.slice(0,cut).match(/^.*[.!?。…] /)?.[0].length
   let n=end>=12?end:rest.slice(0,cut).lastIndexOf(' ')+1
   if(n<8)n=cut
   out.push([a,rest.slice(0,n)]);rest=rest.slice(n)
  }
  out.push([a,rest])
 }
 return out
}
speak=function(lines,fn,replay){
 prev41=null;last41.hidden=true
 base41.speak(chunk41(lines),fn,replay)
}
showLine=function(a,b){
 const name=$('who').textContent,words=$('words').textContent
 if(prev41&&name!==a&&name!=='이야기'&&a!=='이야기'&&words.length<=42&&innerWidth>=350&&!reduced.matches){
  last41.textContent=words;last41.hidden=false;echoTime41=elapsed
  last41.style.left=prev41.x+'px';last41.style.top=prev41.y+'px'
  last41.style.opacity='.78'
 }else last41.hidden=true
 base41.line(a,b)
 talk.dataset.narrative=a==='이야기'?'yes':'no'
 talk.dataset.think=/마음|상상/.test(a)?'yes':'no'
 talk.setAttribute('aria-label',a+' '+b)
 talk.style.visibility='hidden'
 if(!reduced.matches)talk.animate([{opacity:.3},{opacity:1}],{duration:155})
}
function speakFrame41(){
 const scene=!!s.quest&&!s.quest.road||!s.quest&&(diary().finished||opening41)
 const desired=!talk.hidden&&scene&&!reduced.matches?1.13:1
 zoom41+= (desired-zoom41)*(1-Math.exp(-dtCamera*5))
 if(Math.abs(desired-zoom41)<.001)zoom41=desired
 canvas.style.transform=zoom41===1?'':'scale('+zoom41+')'
 if(talk.hidden){last41.hidden=true;prev41=null;opening41=false;return}
 const who=$('who').textContent,anne=who.includes('앤')
 if(s.returnTo&&who==='다이애나'&&s.novel.done>=12)point41=[302-camX,425-camY]
 if(s.room===1&&!s.quest&&!anne){
  const t=peopleHere().find(a=>a.name===who)
  if(t)point41=[t[0]-camX,t[1]-camY-79]
 }
 const W=innerWidth,H=innerHeight
 let [u,v]=point41||[s.x-camX,s.y-camY-68]
 const px=(.5+(u/vw-.5)*zoom41)*W,py=(.5+(v/vh-.5)*zoom41)*H
 const detached=who==='이야기'||!point41&&!anne||px<0||px>W||py<0
 const w=talk.offsetWidth,h=talk.offsetHeight
 const maxX=W-w-9
 const left=cap(detached?(W-w)/2:px-w*(anne?.35:.65),9,maxX)
 let top=detached?Math.max(12,H*.12):py-h-7
 const below=!detached&&top<8&&py+85*H/vh+h+12<H
 if(below)top=py+85*H/vh+4
 top=cap(top,left+w>W-55?57:9,H-h-10)
 talk.dataset.loose=detached?'yes':'no'
 talk.dataset.below=below?'yes':'no'
 talk.style.left=Math.round(left)+'px';talk.style.top=Math.round(top)+'px'
 tip41.style.left=cap(px-left,22,w-22)+'px'
 talk.style.visibility='visible'
 prev41={x:left,y:top}
 if(!last41.hidden){
  const other=last41.getBoundingClientRect(),age=elapsed-echoTime41
  const x=cap(other.x,9,W-other.width-9),y=Math.min(top-other.height-9,other.y)
  if(age>1.55||y<10||below||detached||x+other.width>W-52&&y<58)last41.hidden=true
  else{
   last41.style.left=x+'px';last41.style.top=y+'px'
   last41.style.opacity=String(.76*cap((1.55-age)/.55,0,1))
  }
 }
}
draw=function(){point41=null;base41.draw();speakFrame41();if(tree41.open)placeTree41()}
const tree41=make41('dialog','tree41',document.body)
const face41=make41('div','dial41',$('hud'))
const forecast41=make41('span','forecast41',face41)
const date41=make41('b','date41',face41)
const dots41=make41('div','dots41',face41)
for(let j=0;j<3;j++)make41('i','bud41',dots41)
let clockState41='',loc41='',locTimer41
const locName41=make41('div','loc41',document.body)
const tools41=make41('button','prefs41',$('actions'),'⚙')
btn41(tools41,'설정',settings41)
function settings41(){
 const actions=[['음악',s.music?'켜짐':'꺼짐',()=>$('music').click()],['효과음',s.effects?'켜짐':'꺼짐',()=>$('effects').click()],['글자 크기',s.large?'크게':'보통',()=>$('size').click()],['길 안내',s.guide?'켜짐':'꺼짐',()=>$('guide').click()]]
 sheet40('작은 설정','',actions.map(([n,v,f])=>[n,v,()=>{f();settings41()}]).concat([['대화 기록','',()=>$('logBtn').click()],['지난 일기','',log40]]))
}
function clock41(){
 const l=life(),w=diary(),q=s.quest
 const title=q?'제'+q.n+'장 · '+$('goal').textContent:l.day+'일째 '+hours[l.time]+' · '+weather(l.day)+' · 남은 여유 '+(3-w.spent)
 const place=$('place').textContent
 const key=title+place+l.time
 if(key===clockState41)return
 clockState41=key
 face41.dataset.phase=l.time;face41.dataset.sky=weather(l.day)
 date41.textContent=q?q.n+'장':l.day+'/7'
 forecast41.textContent=({비:'☂',꽃바람:'❀',이슬:'♧',맑음:''})[weather(l.day)]||''
 dots41.hidden=!!q
 ;[...dots41.children].forEach((el,i)=>el.classList.toggle('faded',i>=3-w.spent))
 btn41($('hud'),place+' · '+title)
 if(loc41!==place||q){
  loc41=place;locName41.textContent=q?$('goal').textContent:place
  clearTimeout(locTimer41);locName41.classList.add('show')
  locTimer41=setTimeout(()=>locName41.classList.remove('show'),2700)
 }
}
weekHud=function(){
 base41.update()
 clock41()
 const w=diary(),q=s.quest
 btn41($('wander'),q?'이야기':w.finished?'일기':w.spent===3?'하루 마치기':'내 하루')
 $('wander').dataset.night=!q&&!w.finished&&w.spent===3?'yes':'no'
}
$('wander').onclick=()=>s.quest?chapterMenu():diary().finished?log40():diary().spent===3?bedtime():dayBook()
openMap=notebook=>notebook===true?log40():s.quest?chapterMenu():inTown()?townMap():farmWay40()
$('map').onclick=()=>{if(talk.hidden)openMap()}
window.addEventListener('load',()=>{
 for(const [id,i,name] of [['wishes',0,'가방'],['map',1,'지도'],['wander',2,'내 하루'],['dream',3,'상상']]){
  const b=$(id),art=icon41(i,37)
  b.style.setProperty('--icon41','url('+art.toDataURL()+')')
  btn41(b,name)
 }
 clockState41='';clock41()
})

// Work directly on the tree. The scene keeps breathing while the plan is open.
let plans41=[],focus41
const cam41=trackCamera,step41=move
trackCamera=function(map,x,y){
 if(tree41.open&&map==='farm')return cam41(map,351-vw*.5,453-vh*(innerHeight<510?.43:.46))
 return cam41(map,x,y)
}
move=dt=>{if(!tree41.open)step41(dt)}
tree41.setAttribute('aria-label','나무 아래 꾸미기')
function placeTree41(){
 const scale=innerWidth/vw,x=cap((351-camX)*scale,innerWidth*.44,innerWidth*.56)
 const y=cap((453-camY)*innerHeight/vh,innerHeight*.39,innerHeight*.51)
 for(const [node,dx,dy] of plans41){
  const xx=cap(x+dx*Math.min(1.65,innerWidth/365),37,innerWidth-37)
  const yy=cap(y+dy*Math.min(1.3,innerHeight/580),50,innerHeight-(innerHeight<510?99:167))
  node.style.left=xx+'px';node.style.top=yy+'px'
 }
}
function planTree41(rows){
 stop();hush();plans41=[];tree41.replaceChildren()
 const cancel=btn41(make41('button','cancel41',tree41,'×'),'돌아가기',()=>tree41.close())
 const bar=make41('div','craft41',tree41)
 const acts=make41('div','treeActs41',tree41)
 let first,match
 for(const [title,info,fn] of rows){
  const k=Object.keys(projects).findIndex(key=>title.startsWith(projects[key][0]))
  const run=()=>{tree41.close();fn()}
  if(k<0){
   const button=btn41(make41('button','',acts),title,run)
   const n=title.includes('바람')?22:title.includes('소풍')?7:title.includes('꽃 한')?11:title.includes('나비')?3:2
   button.append(icon41(n,30),title.includes('바람')?'꽃 받기':title.includes('소풍')?'소풍':title.includes('꽃 한')?'압화':title.includes('나비')?'나비':'다이애나')
   continue
  }
  const [key,[name,cost]]=Object.entries(projects)[k]
  const b=btn41(make41('button','ghost41',tree41),name)
  b.append(icon41(k+5,64))
  plans41.push([b,...[[-63,-35],[93,35],[-33,96],[-120,42],[73,-90]][k]])
  const missing=Object.keys(cost).find(id=>count40(id)<cost[id])
  b.dataset.ready=missing?'no':'yes'
  b.onclick=()=>{
   focus41=key
   for(const [el] of plans41)el.classList.toggle('chosen',el===b)
   bar.replaceChildren()
   make41('strong','',bar,name)
   for(const [id,qty] of Object.entries(cost)){
    const part=make41('span','',bar)
    part.title=name40(id);part.append(icon41(item41[id],29),count40(id)+'/'+qty)
   }
   const label=missing?({daisy:'꽃 찾기',twig:'가지 찾기',cloth:'잡화점',jar:'잡화점',water:'우물',pebble:'돌 찾기'})[missing]:'만들기'
   btn41(make41('button','',bar,label),name+' · '+label,run)
  }
  if(!first)first=b
  if(key===focus41)match=b
 }
 ;(match||first)?.click()
 tree41.showModal();placeTree41();cancel.blur()
}
tree41.addEventListener('close',()=>{update()})
window.addEventListener('keydown',e=>{if(tree41.open)e.stopImmediatePropagation()},true)
const menuIcons41=[['나무|나뭇가지|숲|그네',5],['들꽃|꽃병|데이지',11],['우물|시냇가|물병',13],['닭장|달걀',14],['텃밭|당근',15],['과수원|사과',20],['부엌|식사|파이|소풍|빵',23],['잡화점|가방|주머니',0],['지도|마을|산책',1],['놀이|나비',3],['집|잠|하루 마치기|아침까지|방|저녁',9],['날씨|꽃',22],['헛간|암말',19],['학교|이야기|일기|하루',2],['찬장|그릇',7]]
function artIndex41(name){
 if(name.includes('새집'))return 10
 if(name==='동쪽 방')return 8
 if(name.includes('약속'))return 11
 const id=Object.keys(item41).find(id=>name.startsWith(name40(id)))
 return id?item41[id]:menuIcons41.find(([re])=>new RegExp(re).test(name))?.[1]??22
}
function pager41(rows,limit,render){
 let page=0
 const nav=make41('div','paging41',playBox)
 function flip(n){
  page=n;nav.replaceChildren()
  if(rows.length>limit){
   const back=btn41(make41('button','',nav,'‹'),'앞쪽',()=>flip(page-1))
   back.disabled=!page
   make41('span','',nav,(page+1)+' / '+Math.ceil(rows.length/limit))
   const next=btn41(make41('button','',nav,'›'),'뒤쪽',()=>flip(page+1))
   next.disabled=(page+1)*limit>=rows.length
  }
  render(rows.slice(n*limit,(n+1)*limit));playBox.scrollTop=0
 }
 flip(0)
}
function pictureMenu41(title,sub,rows){
 const grid=$('springOpts'),small=innerHeight<500,shop=title.includes('잡화점'),bag=title==='앞치마 주머니'
 const day=date40.includes(title),book=title==='일곱 날의 기록',settings=title==='작은 설정'
 if(settings)playBox.classList.add('prefsPage41')
 const cooking=title==='마릴라의 부엌'
 const seeds=title==='씨앗 주머니'
 const gallery=cooking||seeds||day||shop||bag||title==='울타리 너머'||title==='오븐 옆에서'
 playBox.classList.add('folio41')
 if(day)playBox.classList.add('day41')
 if(gallery)playBox.classList.add('gallery41')
 if(book)playBox.classList.add('diary41')
 if(shop)playBox.classList.add('shop41')
 playBox.querySelector('small').textContent=life().day+'일째 · '+hours[life().time]+' · '+weather(life().day)+'   '+('✿'.repeat(3-diary().spent))
 const p=playBox.querySelector('p')
 if(day)p.textContent=hints40[life().day]
 if(shop)p.textContent=diary().coins+'센트'
 if(bag)p.textContent=diary().coins+'센트'
 if(book)p.textContent=''
 const foot=make41('div','foot41',playBox)
 function drawRows(list){
  grid.replaceChildren()
  for(const [name,detail,fn] of list){
   const b=btn41(make41('button','choice41',grid),name+' '+detail,()=>{playBox.close();fn()})
   if(settings){
    b.dataset.active=detail==='켜짐'||detail==='크게'?'on':'off'
    const icon=({'음악':4,'효과음':3,'글자 크기':8,'길 안내':1,'대화 기록':2,'지난 일기':22})[name]
    b.append(icon41(icon,32))
   }
   if(gallery){
    const ingredient=cooking&&tableMenu.find(row=>row[1]===name)?.[0]
    b.append(icon41(cooking?item41[ingredient]??23:artIndex41(name),small?36:49))
    if(cooking&&ingredient&&!count40(ingredient))b.classList.add('need41')
    const short=seeds?name:bag?name.split(' × ')[0]:name.split(' · ')[0]
    make41('span','',b,short)
    if(seeds)make41('small','',b,detail)
    if(shop||bag&&name.includes('×'))make41('small','',b,shop?(name.includes('팔기')?'+'+(detail.match(/\d+/)?.[0]||'')+'¢ · '+name.split(' · ')[1]:'−'+name.split(' · ')[1]):name.split('×')[1]?'× '+name.split('×')[1]:detail)
    const hint=()=>{foot.textContent=detail}
    b.onfocus=hint;b.onpointerenter=hint
   }else{
    make41('span','',b,name)
    if(detail)make41('small','',b,detail)
   }
  }
 }
 pager41(rows,gallery?(small?8:innerHeight<710?6:9):book?4:settings?6:5,drawRows)
 if(cooking)foot.textContent='흐린 재료를 누르면 구하러 가요.'
 else if(gallery&&!seeds)foot.textContent=day?'시계의 꽃 한 송이가 여유 한 칸이에요.':shop?'가진 물건을 팔고, 필요한 것을 사요.':bag?'물건을 누르면 쓸 곳을 찾을 수 있어요.':'갈 곳을 누르면 앤이 걸어가요.'
 playBox.querySelector('.dismiss').onclick=()=>playBox.close()
}
sheet40=function(title,sub,rows){
 if(title==='울타리 너머')return chart41(rows)
 if(title==='나무 아래 한 자리'||title==='둘만의 놀이터')return planTree41(rows)
 base41.sheet(title,sub,[])
 pictureMenu41(title,sub,rows)
}
springPanel=function(title,sub,rows){
 if(title==='마릴라의 부엌'&&rows.length)return sheet40(title,sub,rows)
 base41.panel(title,sub,rows)
 if(rows.length)playBox.classList.add('folio41')
 if(title==='내 방의 작은 보물')playBox.classList.add('room41')
}
townMap=function(){
 base41.map()
 if(!playBox.classList.contains('villageMap'))return
 playBox.classList.add('map41')
 const note=[...playBox.querySelectorAll('button')].find(el=>el.textContent==='여행 수첩')
 if(note)note.textContent='지난 일기'
 const tabs=playBox.querySelector('.townTabs')
 if(tabs&&!s.quest){
  const extra=make41('button','',tabs,'목록')
  extra.onclick=()=>{const visible=playBox.classList.toggle('list41');extra.textContent=visible?'접기':'목록'}
  tabs.children[1].addEventListener('click',()=>{playBox.classList.add('list41');extra.textContent='접기'})
 }
}
offer=function(title,rows){
 if(rows.some(([v])=>v==='나중에 올게요'))rows=rows.filter(([v])=>v!=='나중에 올게요')
 base41.offer(title,rows)
 $('backOut').textContent='닫기'
}

let opening41=false
const start41=weekStart
weekStart=function(){
 opening41=!diary().started
 if(opening41){
  residents[0][0]=330;residents[0][1]=492
  s.face=3
 }
 start41()
}
function chart41(rows){
 base41.panel('초록지붕집','',[])
 playBox.className='chart41'
 if(!farmGround||farmSeason!==quarter())buildFarm()
 const map=make41('div','fields41',playBox)
 const bg=make41('canvas','',map);bg.width=960;bg.height=740
 const dc=bg.getContext('2d')
 dc.drawImage(farmGround,0,0,960,740)
 const old=c;c=dc
 for(const [x,y] of orchardTrees){
  dc.save();dc.translate(x,y)
  const o=x>460?fruitTree(x,y):dressedLayer(props.find(o=>o.kind===3))
  dc.drawImage(o.img,-o.ax,-o.ay);dc.restore()
 }
 c=old
 const points=[[36,66],[15,75],[68,66],[46,47],[89,53],[40,26],[17,38],[70,29]]
 rows.slice(0,8).forEach(([n,,fn],i)=>{
  const b=btn41(make41('button','mapPin41',map,n),n,()=>{playBox.close();fn()})
  b.style.left=points[i][0]+'%';b.style.top=points[i][1]+'%'
 })
 if(s.returnTo){
  const pin=make41('span','here41',map);map.prepend(pin)
  pin.style.left=(s.x/9.6)+'%';pin.style.top=(s.y/7.4)+'%'
 }
 const bar=make41('div','links41',playBox)
 for(const [n,,fn] of rows.slice(8))btn41(make41('button','',bar,n),n,()=>{playBox.close();fn()})
 playBox.querySelector('.dismiss').onclick=()=>playBox.close()
}

function prop41(i,x,y,w,h=w){
 if(!atlas41.has(i))icon41(i)
 c.save()
 c.imageSmoothingEnabled=true
 c.drawImage(atlas41.get(i),x-w/2,y-h,w,h)
 c.restore()
}

openNotes=function(){
 sheet40('씨앗 주머니','물을 주면 이틀 동안 촉촉해요. 토끼풀 옆에서는 수확이 두 배예요.',
 varieties.map(([name,id,days],i)=>[name+' · '+days+'일','보유 '+count40(id),()=>selectKind(i)]))
}
