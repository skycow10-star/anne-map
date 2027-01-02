'use strict'
// One gait for all playable maps. Positions are in world units, independent of the viewport.
let gait=null
const walkRig=new Map()
const anneStep={length:19,depth:14.8,width:3.35,lift:3.9}
const matthewStep={length:22,depth:14.5,width:4.25,lift:3.2}
const marillaStep={length:16.5,depth:11.8,width:2.8,lift:2.6}
function stepLength(x,y,style=anneStep){return style.length-(style.length-style.depth)*y*y}
function footAt(x,y,sign,ux,uy,lead,style){
 // Right and left footprints straddle the line of travel.
 return {x:x+ux*lead+uy*sign*style.width,y:y+uy*lead-ux*sign*1.15,z:0,pitch:0}
}
function startGait(x,y,ux,uy,style){
 return {x,y,ux,uy,side:1,t:0,length:stepLength(ux,uy,style)*.52,weight:0,
  support:footAt(x,y,1,ux,uy,0,style),origin:footAt(x,y,-1,ux,uy,0,style),
  air:footAt(x,y,-1,ux,uy,0,style),rest:0}
}
function updateGait(x,y,dt){
 if(riding()||s.coast||opening()){gait=null;return}
 const run=motion.run
 const style=run?{...anneStep,length:19+5.6*run,depth:anneStep.depth+4.2*run}:anneStep
 gait=advanceStride(gait,x,y,s.x,s.y,dt,style)
}
function advanceStride(gait,x,y,toX,toY,dt,style){
 const dx=toX-x,dy=toY-y,d=Math.hypot(dx,dy)
 if(gait&&dist(x,y,gait.x,gait.y)>.1)gait=null
 if(d<.001){
  if(!gait)return null
  gait.rest+=dt
  gait.rest=Math.min(.27,gait.rest)
  return gait
 }
 const ux=dx/d,uy=dy/d
 if(!gait||gait.rest>.06||ux*gait.ux+uy*gait.uy<-.35)gait=startGait(x,y,ux,uy,style)
 const g=gait,k=1-Math.exp(-dt*25)
 g.rest=0;g.weight=Math.min(1,g.weight+dt*7)
 g.ux+=(ux-g.ux)*k;g.uy+=(uy-g.uy)*k
 const len=Math.hypot(g.ux,g.uy)
 g.ux/=len;g.uy/=len
 g.x=toX;g.y=toY
 // Split the frame at contact so overshoot cannot slide the newly planted foot.
 let remaining=d
 while(remaining>0){
  const strideLeft=g.length*(1-g.t)
  if(remaining<strideLeft){g.t+=remaining/g.length;break}
  remaining-=strideLeft
  g.side*=-1;g.origin=g.support
  g.length=stepLength(g.ux,g.uy,style)
  g.support=footAt(toX-remaining*ux,toY-remaining*uy,g.side,g.ux,g.uy,g.length*.5,style)
  g.t=0
 }
 const ahead=g.length*(1-g.t)+stepLength(g.ux,g.uy,style)*.5
 const target=footAt(toX,toY,-g.side,g.ux,g.uy,ahead,style)
 const u=easeShot(g.t),arch=Math.sin(pi*g.t)
 g.air={x:g.origin.x+(target.x-g.origin.x)*u,y:g.origin.y+(target.y-g.origin.y)*u,
  z:(style.lift-1.5+1.5*Math.abs(g.ux))*arch**1.35,pitch:.31*Math.sin(g.t*2*pi)*arch}
 return g
}
// Cut rigid parts from existing character art once, preserving the painted outline.
function cutPiece(img,points){
 return make(img.width,img.height,0,0,()=>{
  c.beginPath()
  for(const [a,b] of points)c.lineTo(a,b)
  c.closePath();c.clip();stamp(img,0,0)
 })
}
function buildRig(view,night,bag){
 const side=view===1,back=view===2
 const set=night?bedroom:bag?cast:indoors
 const frame=set[(night?5:1)+4*view],w=frame.width
 const dress=night?frame:indoors[1+4*view]
 const hem=night?(side?101:100):side?98:back?97:96
 const torso=make(w,frame.height,0,0,()=>{
  c.drawImage(dress,0,0,w,hem,0,0,w,hem)
  if(bag){
   // Use the same hat in every direction, leaving the arms free below the shoulders.
   const head=view===0?cast[0]:frame
   c.drawImage(head,0,0,w,36,0,0,w,36)
  }
 })
 let arm=null,caseArt=null,far=null,sleeves=[]
 if(side){
  const mask=night?[[49,36],[55,39],[54,51],[55,66],[54,76],[47,78],[43,70],[41,63],[43,47]]:
   [[47,37],[54,40],[53,55],[53,65],[52,75],[46,77],[42,71],[42,60],[43,50]]
  arm=cutPiece(dress,mask)
  far=arm
  // Rebuild sleeve-hidden cloth before placing the shoulder joint.
  const saved=c;c=torso.getContext('2d')
  c.beginPath();for(const [a,b] of mask)c.lineTo(a,b)
  c.closePath();c.save();c.clip()
  c.drawImage(dress,53,38,4,33,40,37,17,36)
  c.drawImage(dress,42,79,14,10,41,60,15,19)
  c.restore();c=saved
  if(bag)caseArt=cutPiece(frame,[[45,73],[52,73],[55,79],[61,84],[68,97],[66,102],[32,102],[31,94],[36,82],[42,79]])
 }else if(bag){
  caseArt=cutPiece(frame,back?[[63,69],[69,70],[74,77],[82,88],[82,100],[62,100],[62,83],[65,77]]:
   [[32,70],[37,71],[42,83],[44,106],[14,107],[13,94],[20,83],[29,76]])
 }
 if(!side&&!night){
  // Split the free sleeve and the hand holding the handle at the shoulder.
  const base=torso.getContext('2d')
  for(const sign of [-1,1]){
   const edge=sign<0?38:62
   const outline=[[edge,43],[edge+sign*13,43],[edge+sign*13,79],[edge,79],[edge-sign,69],[edge+sign,59]]
   sleeves.push([edge,sign,cutPiece(torso,outline)])
   base.save();base.beginPath()
   for(const [a,b] of outline)base.lineTo(a,b)
   base.closePath();base.clip();base.clearRect(0,0,w,82)
   for(let j=43;j<80;j++){
    const border=sign<0?39-Math.max(0,j-56)*.33:61+Math.max(0,j-56)*.33
    base.drawImage(dress,sign<0?39:57,j,4,1,sign<0?border:border-6,j,6,1)
   }
   base.restore()
  }
  // The sleeve cutout overlaps the patch at the top of the skirt.
  base.drawImage(dress,0,76,w,hem-76,0,76,w,hem-76)
 }
 const braids=[]
 if(!night){
  const locks=side?[[44,32,[[42,31],[49,31],[44,43],[41,53],[41,62],[34,63],[36,49]]]]:
   [0,1].map(i=>{
    const x=(back?44:43)+i*(back?14:13)
    return [x,32,[[x-5,31],[x+5,31],[x+4,48],[x+3,64],[x-4,64],[x-5,44]]]
   })
  for(const [x,y,outline] of locks){
   const lock=cutPiece(torso,outline)
   braids.push([x,y,lock])
   if(side){
    // Clear the free tip to avoid drawing a second braid as it swings.
    const ctx=torso.getContext('2d')
    ctx.clearRect(31,51,9,13)
   }
  }
 }
 return {frame,torso,hem,arm,caseArt,far,braids,sleeves}
}
function walkingAnne(dir,g,bend){
 const side=dir%2===1,back=dir===2
 const night=!anneLook()&&s.room===2&&(s.home===5||s.home===6||s.newHome<=2)
 const bag=!s.returnTo&&!night&&!s.settled&&(!s.room||s.home===1)
 const view=side?1:dir,kind=anneLook(),key=kind?kind+view:view+(night?4:bag?8:0)
 if(!walkRig.has(key))walkRig.set(key,kind?olderRig(kind,view):buildRig(view,night,bag))
 const rig=walkRig.get(key),mirror=dir===3?-1:1
 const settle=easeShot(g.rest/.19),power=g.weight*(1-settle)
 const swing=g.side*Math.cos(pi*g.t)*power
 const roll=g.side*Math.sin(pi*g.t)*power
 const idle=restPose(),run=(g.run||0)*(1-settle)
 const brake=reduced.matches?0:Math.sin(pi*g.rest/.27)*Math.exp(-g.rest*8)*g.weight*(1+1.6*(g.run||0))
 const bounce=1.12*Math.sin(pi*g.t)**2-.34
 const spring=.85+1.65*Math.cos(2*pi*(g.t-.84))
 const rise=(bounce+(spring-bounce)*run)*power*(side?1:.61)-.85*bend-brake
 const lead=mirror*g.ux
 const bodyX=(side?lead*.62*power:roll*g.uy*.63)+idle.shift*.54
 const top=night?-55:-57
 const feet=[g.support,g.air].map((p,i)=>{
  const sign=i?-g.side:g.side
  let x=(p.x-s.x)*mirror,y=p.y-s.y
  const end=easeShot((g.rest-(i?0:.055))/.14)
  const z=p.z*(1-end)+Math.sin(pi*end)*(i?1.5:1)
  x+=(sign*(side?.8:back?-3:3)-x)*end
  y*=1-end
  return {x,y,z,sign,pitch:p.pitch*(1-end),near:side?sign*mirror<0:sign>0}
 })
 feet.forEach((foot,i)=>{
  runningFeet(g,foot,i,run)
  if(!side){
   // Project the stride into the depth of the painted shoes, not their full height.
   const axis=back?-1:1
   const depth=foot.y*g.uy+foot.x*g.ux
   foot.x=foot.sign*axis*3.35+(foot.x-foot.sign*axis*3.35)*.44
   foot.y=axis*cap(depth*.39,-3.4,3.4)
   foot.z*=.62
  }
 })
 c.save();c.scale(mirror,1);c.imageSmoothingEnabled=true
 // Each heel has a separate contact shadow. The long dress hides the knee.
 for(const foot of feet){
  c.save();c.globalAlpha=Math.max(.08,.86-.15*foot.z)
  c.beginPath();c.ellipse(foot.x,foot.y-.15,side?5.15:3.6,1.45,0,0,pi*2)
  c.fillStyle='#42251996';c.fill();c.restore()
 }
 feet.sort((a,b)=>a.y-b.y||Number(a.near)-Number(b.near))
 for(const foot of feet){
  const x=foot.x,y=foot.y-foot.z
  const hip=bodyX+(side?0:foot.sign*(back?-2.8:2.8))
  c.lineCap='round'
  for(const [width,color] of [[4.4,night?'#99684b':'#432928'],[3.6,night?'#f5c9a1':'#765044'],[1.3,night?'#fbe3c4':'#996b4c']]){
   c.beginPath();c.moveTo(hip,-18-rise)
   c.quadraticCurveTo((hip+x)/2+(side?foot.z*.87:0),-11,x-(side?1:0),y-2.7)
   c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  c.save();c.translate(x,y)
  if(side)c.rotate(foot.pitch)
  else c.scale(1,cap(1+foot.y*.022,.8,1.13))
  const boot=night?bedroom[5+view*4]:indoors[1+view*4]
  if(side){
   if(night)c.drawImage(boot,39,103,24,8,-5,-4,12,4)
   else c.drawImage(boot,40,105,21,10,-4.8,-5,10.5,5)
  }else{
   const right=x>0,src=night?(right?49:38):back?(right?50:38):(right?50:37)
   if(night)c.drawImage(boot,src,back?102:100,11,10,-2.75,-5,5.5,5)
   else c.drawImage(boot,src,104,back?11:13,11,back?-2.75:-3.25,-5.5,back?5.5:6.5,5.5)
  }
  c.restore()
 }
 const pet=s.returnTo&&side&&!moving&&!dreaming()&&
  [pasture.mare,pasture.hen].find(a=>a.near&&a.contact>0&&(a.x-s.x)*mirror>0)
 const gather=side?harvestBend():0
 const reach=pet&&!gather?easeShot(Math.min(2.1-pet.contact,pet.contact)/.39):0
 const tending=(chore?.task==='pick'?0:workPose())+reach*(pet?.id==='hen'?.99:.26)
 c.translate(bodyX+2*gather,top-rise+3*tending+8*gather)
 c.translate(0,29)
 if(side)c.rotate(lead*(.094*run+.024*brake)+.015*idle.shift+.43*tending+.69*gather)
 c.scale(1,1+.014*idle.breath)
 c.translate(0,-29)
 c.scale(.5,.5);c.translate(-rig.frame.width/2,0)
 function joint(img,x,y,theta,dx=0,dy=0){
  c.save();c.translate(x+dx,y+dy);c.rotate(theta);c.translate(-x,-y);stamp(img,0,0);c.restore()
 }
 const nearSwing=-mirror*swing
 const lag=(g.side*Math.cos(pi*g.t-.43))*g.weight*(1-easeShot(g.rest/.26))
 if(side)joint(rig.far,49,40,-nearSwing*(.36+.23*run)-.83*gather,4,0)
 const width=rig.frame.width
 // Keep the head steady over the loaded foot while the shoulders counter-rotate.
 c.save()
 c.translate(width/2,34)
 c.rotate((side?.014*roll:.012*roll*g.uy)-.088*idle.look+.04*bend-.17*gather+.022*brake)
 c.drawImage(rig.torso,0,0,width,35,-width/2,-34,width,35)
 c.restore()
 c.drawImage(rig.torso,0,34,width,22,0,34,width,22)
 // Let the skirt settle over bent knees while the torso leans from the waist.
 c.save()
 if(gather){c.translate(width/2,56);c.rotate(-.69*gather);c.scale(1+.19*gather,1-.32*gather);c.translate(-width/2,-56)}
 // Cloth lags the thighs, flaring slightly when the legs separate.
 for(let y=56;y<rig.hem;y+=2){
  const k=(y-56)/(rig.hem-56)
  const flare=(side?4.2+3*run:2+run)*k*k*Math.abs(swing)
  const shift=side?-(1.7*power+.95*lag+3*run)*k*k:-(roll*2+lag)*k*k
  const w=width+2*flare
  if(!side&&k>.47){
   const billow=1.8*(k-.47)*2*power
   for(let j=0;j<10;j++){
    const u=j/10,delta=billow*((u-.5)*swing-.3*Math.abs(roll))
    c.drawImage(rig.torso,width*u,y,width/10,2,shift-flare+w*u,y+delta,w/10+.3,2.16)
   }
  }else c.drawImage(rig.torso,0,y,width,2,shift-flare,y,w,2)
 }
 c.restore()
 for(const [edge,sign,sleeve] of rig.sleeves){
  const depth=-sign*swing*(back?-1:1)
  joint(sleeve,edge,43,sign*(-.035-.069*depth),0,depth*(2.65+run)-(bag&&sign===(back?1:-1)?2*idle.adjust:0))
 }
 if(side){
  const angle=nearSwing*((bag?.235:.34)+.16*run)-.16*idle.adjust-.9*tending-1.21*gather-(pet?.id==='mare'?.81*reach:0)
  if(bag)joint(rig.caseArt,48,74,-(.13+.06*run)*lag*mirror-.05*idle.adjust,-Math.sin(angle)*34,34*(Math.cos(angle)-1))
  joint(rig.arm,49,40,angle,3*gather,4*gather)
 }else if(bag){
  joint(rig.caseArt,back?66:34,72,(back?-1:1)*(.055*lag+.035*roll),-.9*swing,-swing*1.4-2*idle.adjust)
 }
 for(const [x,y,lock] of rig.braids)joint(lock,x,y,(side?.046*power+.03*nearSwing+.115*run:.035*roll+.018*swing)+.026*idle.shift-.046*brake-.5*gather)
 c.restore()
}

function drawAnne(){
 c.save();c.translate(s.x,s.y)
 const look=anneLook(),scale=anneHeight()/57
 c.scale(1+(scale-1)*.74,scale)
 if(look&&!talk.hidden){
  const tile=anneFrame(look,s.face%2?1:s.face)
  pose(tile,'앤',0,1,50,58,s.face===3)
 }else if(cast.length&&talk.hidden&&onFoot()){
  const {dir,bend}=turnPose()
  let pose=gait
  if(!pose||dist(pose.x,pose.y,s.x,s.y)>.1){
   pose=startGait(s.x,s.y,dir===3?-1:1,0,anneStep)
   pose.rest=.27
  }
  walkingAnne(dir,pose,bend)
 }
 else person(true,s.face,moving?phase:0)
 c.restore()
}

// Keep transient joints out of saved follower data.
const adultSteps=new WeakMap(),tailoring=new Map()
function adultMove(actor,x,y,a,b,dt,marilla=false){
 const g=advanceStride(adultSteps.get(actor),x,y,a,b,dt,marilla?marillaStep:matthewStep)
 if(!g||g.rest>=.23){adultSteps.delete(actor);return}
 g.facing=walkFacing(g.ux,g.uy,g.facing??actor.face??1)
 adultSteps.set(actor,g)
}
function cloth(points,fill,edge){
 c.beginPath()
 for(const [x,y] of points)c.lineTo(x,y)
 c.closePath();c.fillStyle=fill;c.fill()
 if(edge){c.strokeStyle=edge;c.lineWidth=1.6;c.lineJoin='round';c.stroke()}
}
function cotton(x,w){
 const grad=c.createLinearGradient(x,0,x+w,2)
 ;['#80634d','#b5a086','#e6dabc','#d3c3a3','#a99073'].forEach((k,i)=>grad.addColorStop(i/4,k))
 return grad
}
// Soft work shirt with rolled cuffs and button braces. The original head, hands,
// trousers and boots keep Matthew recognisable in his Sunday and farm clothes.
function workShirt(view){
 const side=view===1,back=view===2
 const left=side?42:41,right=side?79:88
 cloth([[left,80],[left-1,62],[left+4,43],[53,36],[71,36],[right-2,46],[right,66],[right-2,80],[right,84],[left+1,84]],cotton(left,right-left),'#503a2c')
 for(let x=left+3;x<right-1;x+=5)line(x,48,x-1,81,'#724d3d38')
 for(let j=0;j<5;j++)line(left+j*7,79,left+j*7+3,73+j%3,'#68483b70',1)
 if(!side&&!back)for(let i=56;i<81;i+=8)box(63,i,2,2,'#6f4e35')
 const straps=side?[[51,42,60,82],[68,42,76,82]]:back?[[48,39,73,83],[79,39,53,83]]:[[48,39,50,83],[77,39,74,83]]
 for(const [x,y,a,b] of straps){
  line(x,y,a,b,'#50301f',5);line(x+1,y,a+1,b,'#885238',3)
  line(x+1,y,a+1,b,'#bf8460')
  box(a,67,5,4,'#5f3925');box(a,68,5,1,'#eac081')
 }
 box(left+1,83,right-left-1,7,'#563827')
 box(left+2,84,right-left-3,2,'#936747')
 for(const [,,x] of straps)box(x+1,84,2,2,'#ebc489')
}
function workSleeve(){
 return make(28,63,0,0,()=>{
  cloth([[8,26],[23,25],[21,44],[24,51],[19,57],[10,56],[8,50],[10,44]],'#cc8857','#5a382a')
  line(13,32,13,48,'#efbf87',3)
  cloth([[5,32],[3,25],[4,17],[6,10],[9,6],[13,4],[17,5],[20,8],[23,13],[22,24],[24,34]],cotton(4,21),'#553a2d')
  line(8,13,11,8,'#f2e3c462',2)
  line(17,9,21,15,'#7a5e4f50',1)
  for(let i=0;i<3;i++)line(6,25-i*4,14,21-i*3,'#916d53a6')
  cloth([[3,29],[24,27],[25,34],[4,37]],cotton(1,26),'#63422c')
  line(6,32,22,30,'#ffebc8',2)
  c.beginPath()
  for(const [x,y] of [[9,46],[21,46],[25,51],[24,57],[21,60],[13,60],[9,56]])c.lineTo(x,y)
  c.clip()
  c.drawImage(workwear[1],43,83,18,15,8,46,18,15)
 })
}
function tailor(view,farm){
 const key=view+(farm?4:0)
 if(tailoring.has(key))return tailoring.get(key)
 const side=view===1,back=view===2
 const img=(farm?workwear:adults)[side?1:back?9:5]
 const head=cutPiece(img,side?[[15,0],[107,0],[100,48],[77,48],[64,36],[52,37],[33,50]]:[[19,0],[110,0],[105,39],[77,37],[64,back?44:50],[50,37],[20,44]])
 const body=make(img.width,100,0,0,()=>{
  if(farm)workShirt(view)
  else if(side){
   c.drawImage(img,33,35,48,63,33,35,48,63)
   c.drawImage(img,56,54,6,39,41,52,17,44)
   c.clearRect(36,44,6,30)
  }else c.drawImage(img,45,36,38,back?62:50,45,36,38,back?62:50)
 })
 const arm=farm?workSleeve():cutPiece(img,side?
  [[43,43],[54,40],[61,46],[54,67],[61,94],[54,100],[42,98],[36,73],[37,55]]:
  [[40,40],[48,43],[49,60],[52,98],[43,102],[31,94],[31,64]])
 if(farm){
  // Fine warm grain keeps the new cloth close to the existing painted sprites.
  for(const layer of [body,arm]){
   const q=layer.getContext('2d')
   q.save();q.globalCompositeOperation='source-atop'
   for(let i=1;i<layer.width*layer.height*.55;i++){
    q.fillStyle=i%2?'#58342319':'#fff2c825'
    q.fillRect(Math.floor(i*17.391)%layer.width,Math.floor(i*7.341)%layer.height,1,1)
   }
   q.restore()
  }
 }
 const kit={body,head,arm,img,side,farm,back}
 tailoring.set(key,kit)
 return kit
}
function coatArm(kit,x,y,angle,flip=false,far=false){
 c.save();c.translate(x,y);c.rotate(angle)
 if(flip)c.scale(-1,1)
 if(far)c.globalAlpha=.96
 stamp(kit.arm,kit.farm?-14:kit.side?-50:-41,kit.farm?-9:-47)
 c.restore()
}
function matthewTorso(kit,swing,roll,power){
 const {side,body,head,farm}=kit
 c.save();c.scale(.5,.5);c.translate(-65,-143)
 if(side)coatArm(kit,68,48,.29*swing,false,true)
 stamp(body,0,0)
 if(side){
  const speaking=farm&&!talk.hidden&&$('who').textContent.endsWith('매슈')
  const reach=speaking?Math.sin(pi*cap((film?film.age:elapsed-lineStart)/1.6,0,1)):0
  coatArm(kit,51,47,-.26*swing-.72*reach)
 }
 else{
  coatArm(kit,42,47+swing*2,-.04-.07*swing)
  coatArm(kit,86,47-swing*2,-.04+.07*swing,true)
 }
 c.translate(62,40);c.rotate(.014*roll+.013*power);stamp(head,-62,-40)
 c.restore()
}
function marillaTorso(swing,roll,power){
 const f=adults[12]
 c.save();c.scale(.5,.5);c.translate(-61,-137)
 // Keep her hands clasped. Apron and back ties trail the step.
 for(let y=84;y<132;y+=2){
  const k=(y-84)/48
  const flare=(Math.abs(swing)*3+power)*k
  const shift=k*k*(-1.9*power+1.9*roll)
  c.drawImage(f,0,y,f.width,2,shift-flare,y,f.width+2*flare,2)
 }
 c.drawImage(f,0,35,f.width,49,0,35,f.width,49)
 c.translate(61,35);c.rotate(.017*roll)
 c.drawImage(f,0,0,f.width,36,-61,-35,f.width,36)
 c.restore()
}
function trouserLeg(kit,foot,sway,marilla){
 const {x,y,z,near,pitch}=foot
 const side=marilla||kit.side,sign=x<0?-1:1
 const ax=x-(side?1.8:0),ay=y-z-4
 const hx=sway+(side?(near?-2:1):sign*4.6),hy=marilla?-16:-28
 const kx=(ax+hx)*.5+(side?z*1.35+.45:0),ky=(hy+ay)*.5
 c.lineCap='round';c.lineJoin='round'
 for(const [size,col,off] of [[10,'#3e271e',0],[8.5,near?'#754c34':'#513325',0],[3,near?'#916144':'#65402d',1.3]]){
  c.strokeStyle=col;c.lineWidth=marilla?size*.54:size
  c.beginPath();c.moveTo(hx+off,hy);c.lineTo(kx+off,ky);c.lineTo(ax+off,ay);c.stroke()
 }
 if(!marilla){
  // Shade the trouser crease and cuff with the cloth from the standing pose.
  c.save()
  c.translate(ax,ay);c.rotate(Math.atan2(kx-ax,ay-ky))
  c.globalAlpha=near?.8:.48
  c.drawImage(kit.img,side?44:48,102,16,25,-4.2,ky-ay,8.4,ay-ky+.5)
  c.restore()
 }
 c.save();c.translate(x,y-z)
 if(side)c.rotate(.8*pitch)
 if(marilla){
  c.drawImage(adults[1],44,129,29,16,-5,-5.6,10.5,5.6)
 }else if(side){
  c.beginPath();c.moveTo(-6,-8);c.lineTo(3,-8);c.lineTo(6,-5);c.lineTo(9,-4);c.lineTo(9,0);c.lineTo(-6,0);c.closePath();c.clip()
  c.drawImage(kit.img,44,128,29,17,-6,-8.5,14.5,8.5)
 }else{
  c.drawImage(kit.img,sign<0?47:65,127,17,18,-4.25,-9,8.5,9)
 }
 c.restore()
}
function adultWalk(g,marilla,farm){
 const view=marilla||g.facing%2?1:g.facing
 const mirror=view===1&&g.ux<0?-1:1
 const kit=marilla?null:tailor(view,farm)
 const power=g.weight*(1-easeShot(g.rest/.21))
 const swing=-g.side*Math.cos(pi*g.t)*power*mirror
 const roll=g.side*Math.sin(pi*g.t)*power
 const sway=view===1?0:roll*g.uy*1.2
 const breath=talk.hidden&&!reduced.matches&&g.rest>=.2?.38*Math.sin(elapsed*(marilla?1.8:1.53)):0
 const lift=(Math.sin(pi*g.t)**2-.32)*power*(marilla?.66:.82)+breath
 const feet=[g.support,g.air].map((p,i)=>{
  const sign=i?-g.side:g.side,end=easeShot((g.rest-(i?0:.04))/.16)
  const x=(p.x-g.x)*mirror,y=p.y-g.y
  const neutral=view===1?sign*(marilla?1.8:2.9):sign*(view===2?-4.4:4.4)
  return {x:x+(neutral-x)*end,y:y*(1-end),near:view===1?sign*mirror<0:y>=0,
   z:p.z*(1-end)+Math.sin(pi*end)*1.1,pitch:p.pitch*(1-end)}
 })
 c.save();c.scale(mirror,1);c.imageSmoothingEnabled=true
 for(const foot of feet){
  c.beginPath();c.ellipse(foot.x,foot.y-.15,view===1?6:4,1.6,0,0,pi*2)
  c.globalAlpha=.61-foot.z*.14;c.fillStyle='#422b1c';c.fill();c.globalAlpha=1
 }
 feet.sort((a,b)=>a.y-b.y||Number(a.near)-Number(b.near))
 for(const f of feet)trouserLeg(kit,f,sway,marilla)
 c.translate(sway,-lift)
 if(marilla)marillaTorso(swing,roll,power)
 else matthewTorso(kit,swing,roll,power)
 c.restore()
}
function drawWalker(n,x,y,marilla,face,farm){
 const g=adultSteps.get(n)
 c.save();c.translate(x,y)
 oval(0,0,marilla?12:14,4,shadow)
 if(!adults.length){if(marilla)window.marilla(face===3);else person(false,face,0)}
 else if(g&&talk.hidden)adultWalk(g,marilla,farm)
 else if(marilla)idleAdult(true,face===3?3:1)
 else if(farm&&adults.length){
  // The same shirt and braces stay visible when he stops to talk.
  const still={x:0,y:0,facing:face,ux:face===3?-1:1,uy:0,side:1,t:0,weight:0,rest:.27,
   support:{x:0,y:0,z:0,pitch:0},air:{x:0,y:0,z:0,pitch:0}}
  adultWalk(still,false,true)
 }else idleAdult(false,face)
 c.restore()
}
// Cinematic movement is sampled by distance so pausing or replaying yields the same pose.
function sceneWalk(start,y,distance,progress,farm=false){
 const x=start-distance*progress
 const g=startGait(start,y,-1,0,matthewStep)
 const step=advanceStride(g,start,y,x,y,.2,matthewStep)
 step.facing=3;step.weight=Math.min(1,progress*8)
 step.rest=Math.max(0,progress-.91)*2.3
 c.save();c.translate(x,y);oval(0,0,14,4,shadow);adultWalk(step,false,farm);c.restore()
}
