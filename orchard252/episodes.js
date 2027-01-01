'use strict'
function thread(id){const w=wishState();return !w.memories[id]&&w.begun?.[id]}
function beginThread(id,guest){
 if(!wishById[id]||wishState().memories[id]||thread(id))return
 const w=wishState(),l=life()
 w.begun??={}
 w.begun[id]={day:l.day,guest}
 syncWishes();save()
}
function shortHint(id){
 const p=thread(id)
 return {give:p.water?'마릴라에게 돌아가기':'꽃병에 담을 물',feed:p.day===life().day?'내일 다시 만나기':'갈기 빗겨 주기',pebble:'물수제비 뜨기',garland:'리본 매듭짓기',meal:'한 사람의 몫',stars:'별 잇기'}[id]
}
function nextHint(id){
 const p=thread(id),l=life()
 return {
 give:p.water?'물이 찰랑찰랑해. 마릴라 아주머니와 꽃병 놓을 자리를 골라야지.':'꽃이 목마르기 전에 우물에서 맑은 물을 길어 오자.',
 feed:p.day===l.day?'내일 빈손으로 와도 날 알아볼까? 하룻밤 자고 다시 헛간에 가 봐야지.':'내 발소리만 듣고 귀를 움직였어! 갈기에 붙은 지푸라기를 털어 줄까?',
 pebble:'시냇가에서 동그라미가 포개지는 순간 돌을 던져 보자. 세 번쯤 통통 뛰면 좋겠어.',
 garland:'바람이 꽤 부네. 갈림길에서 빨간 리본이 풀리지 않게 엮어야겠어.',
 meal:l.bag.blossom?'사과꽃을 들고 '+(p.guest?'마릴라 아주머니':'매슈 아저씨')+'를 식탁으로 모셔 와야지.':'한 자리 더 차릴까? 과수원에서 사과꽃을 따서 초대장 대신 드려야지.',
 stars:l.time===3?'이제 밤하늘에 네 개의 별을 이어 볼까?':'네 개의 별을 다 찾았어. 밤이 되면 하늘에도 같은 길이 보일까?'
 }[id]
}
function nearbyThread(){
 for(const id of ['give','feed','pebble','garland','meal','stars']){
  const p=thread(id)
  if(!p)continue
  const target={give:p.water?residents[1]:stops[5],feed:stops[2],pebble:stops[7],garland:[515,562],meal:stops[3],stars:stops[1]}[id]
  if(dist(s.x,s.y,...target)<66)return [id,nextHint(id)]
 }
}
function takeVaseWater(){
 const p=thread('give')
 if(p&&!p.water){p.water=true;save();toast('꽃병에 담을 물도 길었어요. 마릴라에게 돌아가요.')}
}
function nextThread(id){
 const l=life(),p=thread(id)
 if(!p)return
 if(id==='give')return travel(p.water?residents[1]:stops[5])
 if(id==='feed')return p.day===l.day?bedtime():travel(stops[2])
 if(id==='pebble')return travel(stops[7])
 if(id==='meal'){
  if(!l.bag.blossom)return travel(stops[3])
  return travel(residents[p.guest])
 }
 if(id==='stars'&&l.time!==3)return dayBook()
 return illustratedGame(id)
}
function shareWith(i){
 const l=life()
 if(!l.bag.blossom)return
 speak([[i?'마릴라':'매슈',i?'꽃 한 송이 덕에 우리 식탁이 과수원이 되었구나.':'내 자리도 남겨 두었니? 참 고맙구나.'],['앤','둘이 먹을 때도 좋았는데, 세 사람이 되니 식탁이 꼭 집 같아요!']],()=>{
  l.bag.blossom--;l.friends[i]++;grantWish('meal')
 })
}
function visitThread(t){
 const l=life()
 if(thread('meal')&&t===residents[thread('meal').guest]&&l.bag.blossom){
  offer('세 번째 자리',[['사과꽃을 건네고 식탁에 초대한다',()=>shareWith(thread('meal').guest)],['다른 이야기 나누기',()=>farmAction(t,true)]])
  return true
 }
 if(t===residents[1]&&thread('give')?.water){
  const put=place=>speak([['마릴라',place+'에 두니 조그만 해가 하나 떴구나.'],['앤','아주머니도 그렇게 생각하셨어요? 저도 꼭 그 말을 하고 싶었어요!']],()=>{
   wishState().begun.give.place=place;grantWish('give')
  })
  return offer('꽃병은 어디가 좋을까?', [['창가에 놓기',()=>put('창가')],['식탁에 놓기',()=>put('식탁')]]),true
 }
 if(t===stops[2]&&thread('feed')&&l.day>thread('feed').day){
  offer('먼저 고개를 내미는 밤색 암말',[['갈기를 빗겨 준다',()=>illustratedGame('feed')],['가만히 쓰다듬는다',()=>speak([['앤','내일도 날 기다려 줄 거지?']])]])
  return true
 }
 if(t===stops[7]&&thread('pebble')){
  offer('손바닥에 꼭 맞는 조약돌',[['물수제비 뜨기',()=>illustratedGame('pebble')],['냇물에 귀 기울이기',()=>speak([['앤','돌멩이들끼리 소곤거리는 소리 같아.']])]])
  return true
 }
 return false
}
function ponyHeart(){
 if(!wishState().memories.feed||dist(s.x,s.y,320,304)>88)return
 const y=-64+Math.round(2*Math.sin(elapsed*2))
 for(let i=0;i<6;i++)box(24+i,y+i,11-i*2,1,'#df5250')
 oval(26,y-1,2,2,'#f36855');oval(32,y-1,2,2,'#f36855');box(25,y-2,2,1,'#fff3cd')
}
function mementoArt(){
 const w=wishState()
 if(w.memories.garland)wrap(515,517,()=>{
  for(let d of [-1,1]){oval(d*4,0,4,3,'#b72823');line(d,1,4*d,10,'#e73b32',2)}
  box(-1,-2,4,4,'#ff9b50')
 })
 if(w.memories.give)wrap(w.begun.give.place==='창가'?446:432,331,()=>{
  oval(0,0,4,4,'#4985a3');box(-3,-6,6,4,'#9ad3d9')
  for(let i=-1;i<2;i++)flower(i*3,-9+Math.abs(i)*2,'#fffced')
 })
}
function artPage(i){
 const art=document.createElement('span');art.className='fairy'
 art.style.backgroundPosition=(i%3)*50+'% '+(i<3?0:100)+'%'
 return art
}
function illustratedGame(id){
 const i=keepsakes.findIndex(v=>v[0]===id)
 const instructions={feed:'갈기에 붙은 지푸라기를 손끝으로 쓸어 주세요.',pebble:'작아지는 물결이 금빛 원에 닿을 때 물을 톡 눌러요.',garland:'리본을 따라 왼쪽에서 오른쪽으로 매듭을 이어요.',stars:'별빛이 지나가는 순서를 기억하고 그대로 짚어 보세요.'}
 springPanel(wishById[id][1],instructions[id],[])
 playBox.classList.add('illustrated')
 const art=artPage(i),note=document.createElement('div')
 note.className='gameNote';art.classList.add('gameArt')
 get('springOpts').replaceWith(art,note);unfoldTree(id)
 const current=()=>art.isConnected&&playBox.open
 let won=false
 function finish(){
  if(won||!current())return
  won=true;grantWish(id);chime(835)
  note.textContent='소망이 이루어진 날　·　일기에 남겼어요'
  const read=document.createElement('button')
  read.textContent='일기 펼치기';read.onclick=()=>{playBox.close();wishDetail(id)};note.append(read)
 }
 function dot(x,y,label,cls){
  const btn=document.createElement('button');btn.className=cls;btn.style.left=x+'%';btn.style.top=y+'%';btn.textContent=label
  art.append(btn);return btn
 }
 if(id==='feed'){
  let left=5
  note.textContent='가볍게 문지르거나 지푸라기를 톡 눌러요.'
  const sweep=b=>{
   if(!b||!b.isConnected||!current())return
   b.remove();left--;chime(430+(5-left)*55)
   note.textContent=left>2?'가만히 귀를 기울이네.':'눈을 스르르 감을 것 같아.'
   if(!left)finish()
  }
  for(const [x,y] of [[16,53],[20,35],[31,22],[47,21],[59,32]]){
   const b=dot(x,y,'','straw');b.setAttribute('aria-label','지푸라기 털기');b.onclick=()=>sweep(b)
  }
  const brush=e=>{
   if(!e.buttons&&e.type!=='pointerdown')return
   const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('.straw')
   if(b&&art.contains(b))sweep(b)
  }
  art.onpointerdown=brush;art.onpointermove=brush
 }else if(id==='pebble'){
  let count=0,start=performance.now(),miss=0
  const ring=dot(30,76,'','ripple');ring.setAttribute('aria-label','돌 던지기')
  const scale=()=>reduced.matches?1:1.4+.85*Math.cos((performance.now()-start)/420)
  function pulse(){
   if(!current()||won)return
   const ok=Math.abs(scale()-1)<(.28+miss*.1)
   ring.style.setProperty('--ring',scale());ring.classList.toggle('hit',ok)
   requestAnimationFrame(pulse)
  }
  art.onclick=()=>{
   if(won)return
   if(!reduced.matches&&Math.abs(scale()-1)>.28+miss*.1){miss++;note.textContent='조금만 더 기다렸다가 빛날 때!';return}
   count++;chime(410+count*110);miss=0
   if(count===3){ring.remove();return finish()}
   note.textContent=count===1?'퐁! 한 번 더.':'퐁당! 이제 한 번만 더.'
   ring.style.left=(30+count*21)+'%';ring.style.top=(76-count*14)+'%';start=performance.now()
  }
  note.textContent=reduced.matches?'금빛 원을 차례로 눌러요.':'금빛 원이 환해지면 던져요.';pulse()
 }else{
  const stars=id==='stars'
  const pts=stars?[[19,33],[37,15],[64,14],[83,33]]:[[18,51],[34,69],[49,53],[64,69],[82,51]]
  const order=stars?[1,3,0,2]:[0,1,2,3,4]
  let pos=0,showing=false
  const nodes=pts.map(([x,y],j)=>{
   const b=dot(x,y,stars?'✦':'❀',stars?'shine':'knot')
   b.setAttribute('aria-label',(stars?'별 ':'매듭 ')+(j+1))
   b.onclick=()=>{
    if(showing||won||b.disabled)return
    if(j!==order[pos]){note.textContent=stars?'어디였더라? 다음 별을 살짝 보여 줄게.':'빛나는 꽃부터 이어요.';nodes[order[pos]].classList.add('lit');return}
    b.disabled=true;b.classList.add('done');chime(395+pos*68)
    if(pos){
     const [x0,y0]=pts[order[pos-1]],r=document.createElement('i')
     r.className='strand';r.style.cssText='left:'+x0+'%;top:'+y0+'%;width:'+Math.hypot(x-x0,y-y0)+'%;transform:rotate('+Math.atan2(y-y0,x-x0)+'rad);background:'+(stars?'#fff5a3':'#ba3830')
     art.append(r)
    }
    if(++pos===order.length)return finish()
    note.textContent=stars?'별빛을 따라가요.':'리본이 조금씩 이어지고 있어요.'
    if(!stars||reduced.matches)nodes[order[pos]].classList.add('lit')
   }
   return b
  })
  if(stars&&!reduced.matches){
   showing=true;note.textContent='먼저 반짝이는 순서를 살펴봐요.'
   order.forEach((j,k)=>setTimeout(()=>{if(!current())return
    nodes[j].classList.add('lit');chime(395+k*68)
    setTimeout(()=>{nodes[j].classList.remove('lit');if(k===3){showing=false;note.textContent='이제 앤의 차례예요.'}},620)
   },500+850*k))
  }else{nodes[order[0]].classList.add('lit');if(stars)order.forEach((j,k)=>nodes[j].textContent=k+1)}
 }
}
