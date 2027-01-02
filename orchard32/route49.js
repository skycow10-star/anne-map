// Keep the existing station and house interaction coordinates. Both views
// look into the same valley, changing origin on the wooden bridge.
const yardX=1973-hamlet.home[0],yardY=586-hamlet.home[1]
const lane49=[hamlet.newbridge,hamlet.lakeBridge,...pondBend,...valleyRoads[0].slice(10,17)]
function moveFinds49(){
 for(const i of [2,3]){
  finds[i][0]+=yardX-west;finds[i][1]+=yardY+south
 }
}
function bridge49(){
 moveFinds49()
 const dx=yardX-west,dy=yardY+south
 s.x+=dx;s.y+=dy;s.valley49=true
 if(followX!=null){
  frameX+=dx;followX+=dx;camX+=dx
  frameY+=dy;followY+=dy;camY+=dy
 }
 stop()
}
if(!s.week&&s.stage===4&&!s.valley49){
 // Old saves beyond the pond have no corresponding location on the north road.
 if(s.x>1590){s.x=1576;s.y=406}
 if(s.parked){
  if(s.parked[0]>1590){s.parked[0]=1576;s.parked[1]=406}
  s.parked[0]+=yardX-west;s.parked[1]+=yardY+south
 }
 s.x+=yardX-west;s.y+=yardY+south;s.valley49=true
}
function lanePoint49(x,y){
 let best=Infinity,point
 for(let i=1;i<lane49.length;i++){
  const [a,b]=lane49[i-1],[u,v]=lane49[i],dx=u-a,dy=v-b
  const t=cap(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1)
  const px=a+dx*t,py=b+dy*t,d=(px-x)**2+(py-y)**2
  if(d<best){best=d;point=[px,py,i,t,dx,dy]}
 }
 return point
}
function laneClear49(x,y,ride){
 const a=x-yardX,b=y-yardY
 if(!townClear(a,b))return false
 if(!ride&&dist(a,b,...hamlet.home)<116)return true
 if(a<550||b>1195||a>1810||b<425)return false
 const [px,py]=lanePoint49(a,b)
 return (a-px)**2+(b-py)**2<(ride?24:82)**2
}
function laneNavigate49(x,y){
 let a=x-yardX,b=y-yardY
 if(riding())[a,b]=lanePoint49(a,b)
 navigateTown(a,b,s.x-yardX,s.y-yardY,(u,v)=>clear(u+yardX,v+yardY))
 for(const p of path){p[0]+=yardX;p[1]+=yardY}
}
function laneSteer49(x,y,dir){
 if(dir>0&&dist(x,y,...events[4])<22)return [0,0]
 const [a,b,i]=lanePoint49(x-yardX,y-yardY)
 const j=dir>0?i:i-1
 const [u,v]=dist(a,b,...lane49[j])<12&&lane49[j+dir]?lane49[j+dir]:lane49[j]
 return [u+yardX-x,v+yardY-y]
}
function laneName49(){
 const x=s.x-yardX,y=s.y-yardY
 if(y>1000)return '반짝이는 호수'
 if(y>824)return '호숫가 오르막'
 if(x<1260)return '린드 부인 댁'
 if(x<1460)return '개울 다리'
 return x<1595?'전나무 언덕':'초록지붕집'
}
function roadView49(){
 villageGround()
 const x=s.stage<4?west:yardX,y=s.stage<4?-south:yardY
 const left=x-west
 trackCamera('road',left+edgePan(s.x-left-vw*.46,mapWidth-vw,vw),y+edgePan(s.y-y-safeFoot(vh*(vh>vw?.57:.56)),mapHeight-vh,vh))
 c=view;c.save();c.translate(-camX,-camY);stamp(valleyLand,left,y)
 return valleyLayers.filter(o=>o.x+x>camX-185&&o.x+x<camX+vw+185&&o.y+y>=camY-10&&o.y+y<camY+vh+270)
  .map(o=>({...o,x:o.x+x,y:o.y+y}))
}
function windowRoad49(travel,cy){
 villageGround()
 const left=1110-vw/2,top=766-cy
 c.save();c.translate(-left,-top)
 stamp(valleyLand,-west,0)
 const x=1110+vw*(.21-.24*Math.sin(Math.min(travel*.5,1.57)))
 const y=766+Math.max(0,x-1110)*11/150
 const layers=valleyLayers.filter(o=>o.x>left-160&&o.x<left+vw+160&&o.y>top&&o.y<top+vh+230)
 layers.push({x,y,cart:true});layers.sort((a,b)=>a.y-b.y)
 for(const o of layers){
  if(o.cart)carriage(x,y,3,travel<3.14?travel*5:0,'alone')
  else scenery(o,[[x,y,130]])
 }
 c.restore()
}
function routeChart49(ctx,dot){
 villageGround()
 const scaleX=620/2400,scaleY=253/1120
 const X=x=>(x+520)*scaleX,Y=y=>(y-300)*scaleY
 ctx.save();ctx.translate(X(0),Y(0));ctx.scale(scaleX,scaleY)
 ctx.drawImage(valleyLand,-west,0)
 for(const o of valleyLayers)ctx.drawImage(o.img,o.x-o.ax,o.y-o.ay)
 ctx.restore()
 const points=[...road.slice(1,8).map(([x,y])=>[x-west,y+south]),...lane49,hamlet.home]
 ctx.beginPath()
 for(const [x,y] of points)ctx.lineTo(X(x),Y(y))
 ctx.strokeStyle='#874728';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.stroke();ctx.setLineDash([])
 const stops=[['station','역'],['hotel','호텔'],['avenue','꽃길'],['newbridge','뉴브리지'],['lakeBridge','호수'],['rachel','린드네'],['home','집']]
 for(const [id,name] of stops){
  const [x,y]=hamlet[id],u=X(x),v=Y(y),w=ctx.measureText(name).width+14
  const top=Math.max(5,v+(id==='newbridge'?13:-38))
  ctx.fillStyle='#203932';ctx.fillRect(u-w/2,top,w,24);ctx.fillStyle='#fff7cd';ctx.fillText(name,u,top+18)
 }
 if(s.stage<6){
  const [a,b]=events[s.stage],u=X(a-(s.stage<4?west:yardX)),v=Y(b+(s.stage<4?south:-yardY))
  dot(u,v,'#45372b',8);dot(u,v,'#ffd14c',5)
 }
 const [x,y]=s.room?hamlet.home:inTown()?[s.x,s.y]:s.stage<4?[s.x-west,s.y+south]:[s.x-yardX,s.y-yardY]
 dot(X(x),Y(y),'white',8);dot(X(x),Y(y),'#c14a28',5)
}
