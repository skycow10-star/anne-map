'use strict'
// Scenic detours are optional and never advance the story cursor.
const shoreFinds=[
 ['들장미','분홍 장미를 머리에 꽂으면 제 빨간 머리랑 싸울까요? 전 둘 다 예쁘다고 해 주고 싶어요.','꽃에겐 네 머리 색이 아무래도 좋을 게다. 가시만 조심해라.'],
 ['물결','저기 햇살이 물 위에 길을 냈어요. 끝까지 걸어가면 어디가 나올까요?','글쎄, 돌아올 길도 잘 봐 두어야겠구나.'],
 ['갈매기','제가 갈매기라면 멀리 날아갔다가도 꼭 같은 바위로 돌아올 거예요.','기다리는 누가 있나 보구나.']]
let shoreLines=null,shoreDelay=0,shoreChoice=false,shoreWait=0
const fades=[0,0,0,0]
function detailID(){
 const t=s.coast
 if(!t||t.index>4||!talk.hidden)return -1
 const id=[0,0,1,-1,2][t.index];return s.views?.includes(id)?-1:id
}
function viewSpot(){
 const id=detailID(),p=s.coast.pos%1
 return [vw*(.78-.17*p),vh*([.77,.37,.29][id]||.45)]
}
function inspectShore(){
 const id=detailID()
 if(id<0||s.views?.includes(id))return
 const [,a,b]=shoreFinds[id]
 ;(s.views??=[]).push(id);save()
 shoreChoice=true;shoreLines=[['앤',a],['마릴라',b]]
 speak(shoreLines,()=>{shoreChoice=false;shoreLines=null;shoreWait=1.2})
}
function shoreTouch(x,y){
 const [a,b]=viewSpot()
 if(detailID()>=0&&Math.hypot(x-a*innerWidth/vw,y-b*innerHeight/vh)<42)return inspectShore()
 coastAct()
}
function scenicMark(){
 const i=detailID()
 if(i<0||s.views?.includes(i))return
 const [x,y]=viewSpot(),t=reduced.matches?0:elapsed
 c.save();c.translate(x,y);c.scale(vw/innerWidth,vw/innerWidth)
 glow(0,0,29,.62+.13*Math.sin(3*t))
 if(!i){
  for(let n=0;n<5;n++){c.rotate(2*pi/5);oval(0,7,6,7,'#a7504a');oval(0,7,5,6,'#ff9c95')}
  oval(0,0,5,5,'#ffe58f')
 }else if(i===1){
  for(let j=-1;j<=1;j++)line(j*4-12,j*5,j*4+12,j*5,'#fff5ce')
 }else{
  c.lineWidth=3;c.strokeStyle='#fffef4';c.shadowColor='#364758';c.shadowBlur=4
  c.beginPath();c.moveTo(-19,-5);c.quadraticCurveTo(-8,-9+Math.sin(t*3)*4,0,3);c.quadraticCurveTo(8,-9+Math.sin(t*3)*4,19,-5);c.stroke()
 }
 c.font='14px Book';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#fff4d6';c.strokeText(shoreFinds[i][0],0,i?30:-21);c.fillStyle='#264739';c.fillText(shoreFinds[i][0],0,i?30:-21)
 c.restore()
}
function shoreBeat(dt){
 if(!s.coast||s.coast.index>4||film){fades.fill(0);return}
 const n=s.coast.index
 if(!talk.hidden&&shoreLines&&!s.readManually&&!document.hidden){
  shoreDelay-=dt
  if(shoreDelay<=0)more()
 }
 const k=!talk.hidden&&shoreLines&&!shoreChoice?shoreLines.length-dialogue.length-1:-1
 const want=k<0?-1:n===1?(k<3?0:1):n===2?(k<4?2:3):-1
 for(let i=0;i<4;i++)fades[i]=cap(fades[i]+(i===want?1:-1)*dt/(reduced.matches?.2:1.05),0,1)
}
const vignette=[]
function memoriesDraw(){
 const img=$('past')
 if(!img.naturalWidth)return
 for(let i=0;i<4;i++){
  if(!fades[i])continue
  if(!vignette[i]){
   const tile=sheet(600,600),g=tile.getContext('2d'),w=img.naturalWidth/2,h=img.naturalHeight/2
   g.drawImage(img,i%2*w,(i>>1)*h,w,h,0,0,600,600)
   const fog=g.createRadialGradient(300,300,200,300,300,300)
   fog.addColorStop(0,'white');fog.addColorStop(1,'transparent')
   g.globalCompositeOperation='destination-in';g.fillStyle=fog;g.fillRect(0,0,600,600)
   vignette[i]=tile
  }
  const tall=vh>vw,d=tall?Math.min(vw*.96,vh*.46):Math.min(vw*.42,vh*.72)
  c.save();c.imageSmoothingEnabled=true;c.globalAlpha=easeShot(fades[i])
  c.drawImage(vignette[i],vw*(tall?.5:.74)-d/2,vh*(tall?.315:.37)-d/2,d,d);c.restore()
 }
}
function score(dt){
 if(!s.music||document.hidden)return
 const n=s.coast?.index,quiet=n===3&&!talk.hidden
 const slow=film?[2,4,5,6,7].includes(film.id):s.coast!=null||s.room&&!morning()||s.returnTo&&life().time>=2
 const level=quiet?.022:talk.hidden?.36:.17
 for(const track of [bgm,letters]){
  const goal=(track===letters)===!!slow?level:0
  const gain=scoreGains.get(track)
  if(gain){
   if(gain.target!==goal){gain.target=goal;gain.gain.setTargetAtTime(goal,audioContext.currentTime,.58)}
  }else{
   const delta=goal-track.volume
   track.volume=Math.abs(delta)<.001?goal:cap(track.volume+delta*(1-Math.exp(-dt/.85)),0,1)
  }
 }
}

const pipCache=new Map()
function pipTile(i,d){
 const key=i*1000+d
 if(!pipCache.has(key)){
  const img=$('pippin'),w=img.naturalWidth/2,h=img.naturalHeight/2
  const cv=sheet(d,d),ctx=cv.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(img,i%2*w,Math.floor(i/2)*h,w,h,0,0,d,d)
  pipCache.set(key,cv)
 }
 return pipCache.get(key)
}
function appleTree(x,y){
 const d=106+((x+y)%4)*5
 return {x,y,img:pipTile(x%2,d),ax:Math.round(d*.5),ay:Math.round(d*.79)}
}
function orchardSign(){
 c.save()
 if(Math.abs(s.x-2064)<26&&s.y<651&&s.y>596)c.globalAlpha=.44
 oval(1,0,18,4,'#61391d55')
 stamp(pipTile(3,65),-31,-58)
 c.restore()
}
function appleBlossoms(){
 if(camX+vw<455||camY>368)return
 const time=reduced.matches?0:elapsed
 for(let j=0;j<68;j++){
  const a=(time*.09+j*.217)%1
  const x=501+(j*59%319)+13*Math.sin(a*6+j),y=124+(j*47%131)+a*101
  box(x,y,2,1,j%2?'#fff7e7':'#ffc1ba')
  if(j%3===1)box(x+1,y-1,2,1,'#fffffa')
 }
}
let wonder=-1,wonderAt=0
function dreamBounds(i){
 const [x,y]=dreams[i],d=Math.min([146,130,154,121][i],vh*.47)
 return [x+(i===2?43:0),y-d*.5-6,d]
}
function dreamImage(i){
 const [x,y,d]=dreamBounds(i),img=$('wonderArt')
 if(!img.naturalWidth||Math.abs(x-camX-vw/2)>vw/2+d)return
 const active=life().secrets.includes(i)||wonder===i
 const age=elapsed-wonderAt,t=reduced.matches?0:elapsed,pulse=wonder===i&&!reduced.matches?Math.sin(Math.PI*cap(age/3,0,1)):0
 const size=d*(active?1:.74),u=img.naturalWidth/2,v=img.naturalHeight/2
 const dy=i===1?0:3*Math.sin(t*1.6+i)
 c.save()
 const topPad=wonder===i&&!talk.hidden?Math.max(0,camY+size/2+8-y-dy+pulse*6):0
 c.translate(x+(i===0?pulse*23:0),y+dy-pulse*6+topPad)
 glow(0,0,size*.61,.45+pulse*.31)
 c.globalAlpha=active?1:.86
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
 c.drawImage(img,(i%2)*u,(i>>1)*v,u,v,-size/2,-size/2,size,size)
 if(!reduced.matches)for(let n=0;n<12;n++){
  const a=(n/12+t*.16)%1
  if(i===0)oval(-size*(.28+a*.34),size*(.02-.31*a)+Math.sin(n)*5,4+a*6,4+a*4,'#fffbeb65')
  if(i===1){c.save();c.translate(Math.sin(a*8+n)*size*.49,(a-.53)*size);c.rotate(n+t);oval(0,0,3,1.6,'#ffe1df');c.restore()}
  if(i===2&&n<7)glow((n-3)*size*.109,(3-n)*size*.07,8+10*pulse,.52+.43*Math.cos(n-t*3))
  if(i===3)glow(Math.cos(a*2*pi)*size*.48,Math.sin(a*2*pi)*size*.21,6+pulse*6,.7)
 }
 c.restore()
}

const scoreGains=new Map()
function enableMix(){
 if(!s.music||document.hidden)return
 if(bgm.volume===1&&!scoreGains.size&&window.AudioContext){
  try{
   audioContext??=new AudioContext()
   for(const track of [bgm,letters]){
    const node=audioContext.createGain()
    node.gain.value=0;node.connect(audioContext.destination)
    audioContext.createMediaElementSource(track).connect(node)
    scoreGains.set(track,node)
   }
  }catch{}
 }
 if(scoreGains.size)audioContext.resume().catch(()=>{})
}
