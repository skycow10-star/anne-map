'use strict'
const gardenArt=[]
function gardenKeepsakes(add){
 const a=spring(),l=life(),img=$('gardenGifts')
 if(!img.naturalWidth)return
 if(!gardenArt.length){
  // Art coordinates from a 450px proof of the transparent sheet.
  for(const [x,y,w,h,width] of [[5,46,218,141,78],[239,8,199,203,89],[11,248,202,178,33],[293,228,88,216,27]]){
   gardenArt.push(cutArt('gardenGifts',[x,y,w,h].map(v=>v*img.naturalWidth/450),width,Math.round(h*width/w)))
  }
 }
 function prop(i,x,y,reverse=false){
  const tile=gardenArt[i]
  add(x,y,()=>{
   if(s.y<y&&s.y>y-tile.height-10&&Math.abs(s.x-x)<tile.width/2+9)c.globalAlpha*=.38
   if(reverse)c.scale(-1,1)
   stamp(tile,-Math.round(tile.width/2),-tile.height)
  })
 }
 if(a.harvest){
  prop(0,607,412)
  if(a.harvest>=3)prop(0,737,412,true)
 }
 if(a.harvest>=4)prop(2,769,539)
 if(a.bouquet)prop(1,672,410)
 if(l.birdhouse||Object.values(l.pets||{}).some(p=>p.trust>=3)){
  prop(3,333,292);prop(3,534,425)
 }
}
function moisture(){
 const w=weather(life().day)
 return {wet:w==='비'||w==='이슬',reserve:w==='비'}
}
const skyNotes={'맑음':'물을 주면 내일까지 촉촉해요','이슬':'이슬이 오늘 하루 밭을 적셔요','비':'내일까지 촉촉해요. 물통도 가득!','꽃바람':'오늘 밤 데이지 옆에서 익으면 두 배예요'}
function skyDetails(){
 const l=life(),a=spring()
 const hint=!a.harvest?'첫 수확을 하면 울타리에 꽃이 피어요.':!a.bouquet?'세 종류를 거두면 장미 아치가 생겨요.':a.harvest<4?'네 번째 수확에 바구니가 생겨요.':'울타리를 따라 장미가 피었어요.'
 const panel=paper('weatherPage')
 closeLeaf(panel)
 leaf('h2',panel,'','텃밭의 하늘')
 leaf('p',panel,'',hint)
 for(let i=0;i<3;i++){
  const w=weather(l.day+i)
  const row=leaf('section',panel,'skyLeaf')
  leaf('span',row,'',{맑음:'☀',꽃바람:'❀',비:'☂',이슬:'♧'}[w]).dataset.sky=w
  leaf('strong',row,'',['오늘','내일','모레'][i]+'  ·  '+w)
  leaf('small',row,'',skyNotes[w])
 }
 nbButton(panel,'inkButton','내 하루로',()=>dayBook())
}
function springAir(){
 const w=weather(life().day),t=reduced.matches?0:elapsed
 if(w==='이슬'&&life().time===0){
  box(camX,camY,vw,vh,'#b0e4ed20')
  for(let i=0;i<40;i++){
   const x=camX+(i*97.2)%vw,y=camY+(i*53.7)%vh
   if(Math.sin(t*2+i*6.7)>.65){oval(x,y,2,1,'#84e5ef91');box(x,y-1,1,1,'#fff')}
  }
 }
 if(w==='꽃바람'){
  for(let i=0;i<vw*vh/4200;i++){
   const x=camX+(i*101+t*(21+i%7))%(vw+15)-7,y=camY+(i*43+t*9)%(vh+20)-10+5*Math.sin(i+t*2)
   oval(x,y,2,1,'#ffb1ad');box(x+1,y-1,2,1,'#fff5ea')
  }
 }
}
