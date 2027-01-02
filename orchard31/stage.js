'use strict'
// Optional actions play over the world. Closing leaves the same action available.
function storySkill(mode,finish){
 const boat=mode==='boat',hard=s.quest.n===33
 springPanel('','','')
 playBox.className='challenge'
 playBox.innerHTML='<h2></h2><p></p><div class="skillView"><span></span><i></i></div><small aria-live="polite"></small><button class="perform"></button><button class="pass">이야기로 계속</button><button class="dismiss" aria-label="닫기">×</button>'
 const q=sel=>playBox.querySelector(sel)
 const view=q('.skillView'),zone=q('span'),cursor=q('i'),action=q('.perform'),hint=q('small')
 view.classList.toggle('boat',boat)
 q('h2').textContent=boat?'다리 아래로!':'한 호흡, 한 구절'
 q('p').textContent=boat?'물이 차올라요. 배가 금빛 기둥에 닿을 때 붙잡아요.':'빛이 금빛 원 안에 들 때 한 구절씩 낭송해요.'
 action.textContent=boat?'기둥 잡기':'첫 구절'
 cursor.textContent=boat?'⛵':'✦'
 const targets=boat?[68]:hard?[28,64,40,76]:[34,70,49]
 let index=0,miss=0,pos=7,dir=1,then=performance.now(),closed=false
 function mark(){
  const r=(hard?9:12)+Math.min(9,miss*3)
  zone.style.left=targets[index]+'%';zone.style.width=2*r+'%'
  if(!boat)hint.textContent=(index+1)+' / '+targets.length+'　·　'+(index?'천천히, 다음 구절로':'숨을 고르고')
  else hint.textContent='다리의 기둥이 가까워지고 있어요.'
 }
 function frame(now){
  if(!playBox.open||!view.isConnected||closed)return
  const dt=Math.max(0,Math.min(.05,(now-then)/1000));then=now
  pos+=dir*dt*(reduced.matches?20:boat?33:hard?68:51)
  if(pos>=94||pos<=6){pos=cap(pos,6,94);dir*=-1}
  cursor.style.left=pos+'%'
  requestAnimationFrame(frame)
 }
 function leave(){
  if(closed)return
  closed=true;playBox.close();finish()
 }
 action.onclick=()=>{
  if(Math.abs(pos-targets[index])>(hard?9:12)+Math.min(9,miss*3)){
   miss++;mark();hint.textContent=boat?'조금만 더 가까이!':'한 번 더 숨을 고르고 해 보자.';return
  }
  index++;miss=0
  if(index===targets.length)return leave()
  mark();action.textContent=index===targets.length-1?'마지막 구절':'다음 구절'
 }
 q('.pass').onclick=leave
 q('.dismiss').onclick=()=>playBox.close()
 mark();requestAnimationFrame(frame)
}
