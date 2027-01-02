// Movement is driven by the distance actually travelled. Input intent only
// sets the speed limit, so a wall or a cancelled path cannot make Anne jog in place.
const motion={speed:0,run:0,autoRun:false,lastTap:null,turn:null,idle:0}
function resetMotion(){
 motion.speed=motion.run=motion.idle=0
 motion.autoRun=false;motion.lastTap=null;motion.turn=null
}
function onFoot(){return !opening()&&!s.coast&&!riding()}
function moveBudget(x,y,dt,auto){
 const mag=Math.hypot(x,y)
 if((!mag&&!auto)||riding()){
  motion.speed=0;motion.run=0
  return riding()?89*dt:0
 }
 const ux=x/(mag||1),uy=y/(mag||1),vertical=uy*uy
 const walk=62-17*vertical
 const fast=keys.has('ShiftLeft')||keys.has('ShiftRight')||drag?.run||auto&&motion.autoRun
 const analog=drag?.move&&!auto?Math.min(1,Math.hypot(vx,vy)):1
 let limit=fast?(s.room?1.38:1.78):1
 if(auto){
  const remaining=dist(s.x,s.y,...path[0])
  limit=Math.min(limit,Math.max(.46,Math.sqrt(remaining*850)/walk))
 }
 const alignment=gait&&!gait.rest?ux*gait.ux+uy*gait.uy:1
 if(alignment<.55)motion.speed=Math.min(motion.speed,walk*(alignment<-.45?.34:.78))
 const goal=walk*limit*analog
 motion.speed+=cap(goal-motion.speed,-650*dt,510*dt)
 motion.run=cap((motion.speed/walk-1)/.78,0,1)
 return motion.speed*dt
}
function turnTo(face){
 if(face===s.face)return
 // A reversal passes through a planted quarter turn rather than a one-frame flip.
 const through=(s.face+2)%4===face?(face%2?0:(gait?.ux<0?3:1)):null
 motion.turn={from:s.face,through,age:0,duration:through==null?.105:.155}
 s.face=face
}
function followMotion(dx,dy,d,dt){
 if(!onFoot()){resetMotion();return}
 if(motion.turn){
  motion.turn.age+=dt
  if(motion.turn.age>=motion.turn.duration)motion.turn=null
 }
 if(d<.001){
  motion.idle+=dt;motion.speed=0;motion.run=0
  if(!path.length)motion.autoRun=false
  return
 }
 motion.idle=0
 if(!path.length)motion.autoRun=false
 if(!gait)return
 const dir=walkFacing(gait.ux,gait.uy,s.face)
 if(dir!==s.face)turnTo(dir)
 gait.run=motion.run
}
function turnPose(){
 const t=motion.turn
 if(!t||reduced.matches)return {dir:s.face,bend:0}
 const u=t.age/t.duration
 const dir=t.through!=null&&u<.58?t.through:s.face
 return {dir,bend:Math.sin(Math.PI*u)}
}
// A foot starts pushing off slightly before the other lands when running.
// Keep the stance point fixed while it bears weight, then flex the ankle.
function runningFeet(g,foot,i,run){
 if(!run)return
 const phase=i?g.t+1:g.t
 const u=cap((phase-.72)/1.28,0,1)
 const lift=Math.sin(pi*u)
 foot.z+=(lift*7.2-(i?g.air.z:0))*run
 foot.pitch+=(.55*Math.sin(u*2*pi)*lift-(i?g.air.pitch:0))*run
}
function idleWave(seconds,period,width){
 const t=seconds%period
 return t<period-width?0:Math.sin(pi*(t-period+width)/width)**2
}
function restPose(){
 const t=motion.idle
 const alive=reduced.matches?0:easeShot((t-.25)/.55)
 return {breath:alive*Math.sin(t*2.25),look:alive*idleWave(t,7.8,2.3),
  adjust:alive*idleWave(t,5.3,1.25),shift:alive*Math.sin(t*1.2)}
}
function idleAdult(isMarilla,dir){
 if(familyPortrait(isMarilla,dir))return
 if(!talk.hidden||reduced.matches||!adults.length)return personOrMarilla(isMarilla,dir)
 const t=elapsed+(isMarilla?1.8:0)
 const breath=Math.sin(t*(isMarilla?1.8:1.53))
 const weight=Math.sin(t*.93)*.55
 const special=idleWave(t,isMarilla?9.8:11,2.8)
 const sprite=(!isMarilla&&s.returnTo?workwear:adults)[adultFrame(isMarilla?2:1,dir,1,false)]
 const w=sprite.width/2,h=sprite.height/2
 c.save()
 if(dir===3)c.scale(-1,1)
 // Keep the shoes still and shift shoulders over the supporting leg.
 c.translate(0,1);c.transform(1,0,(weight+special*.65)/h,1+.005*breath,0,0)
 c.drawImage(sprite,-w/2,-h,w,h)
 c.restore()
}
function personOrMarilla(isMarilla,dir){
 if(isMarilla)marilla(dir===3)
 else person(false,dir,0)
}
