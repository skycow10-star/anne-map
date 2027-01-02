'use strict'
// Each frame is sampled once at the game's logical resolution.
const cast=[],indoors=[],bedroom=[],adults=[],ponies=[]
function cutArt(id,rect,w,h,flip=false){
 return make(w,h,0,0,()=>{
  if(flip){c.translate(w,0);c.scale(-1,1)}
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
  c.drawImage($(id),...rect,0,0,w,h)
 })
}
function dressWorld(){
 const buildings=new Map([
 [315,[[25,14,735,480],226,138]],
 [651,[[805,4,694,493],182,128]],
 [1973,[[32,512,702,504],207,148]]
 ])
 const trees=[[0,0,621,590],[630,0,624,590],[0,618,622,609],[630,618,624,609]]
 const grove=new Map()
 for(const o of props){
  if(!o.fade)continue
  const {x,y}=o
  const house=buildings.get(x)
  if(house&&[589,574,573].includes(y)){
   const [rect,w,h]=house
   o.house34=true;o.img=cutArt('cottages',rect,w,h)
   oval(x+3,y-2,w*.49,8,'#38223450')
  }else{
   const alley=x>830&&x<1210
   const t=o.kind===3?(alley||x===1824?0:2):o.kind===1?3:1
   const h=Math.round(o.img.height/8)*8,w=Math.round(h*1.03)
   const flip=(x+y)%2,key=[h,t,flip].join()
   if(!grove.has(key))grove.set(key,cutArt('blossoms',trees[t],w,h,flip))
   o.img=grove.get(key)
   if(!water(x,y)){
    oval(x+18,y+2,w*.41,11,'#30345930')
    for(let i=0;i<26;i++)oval(x+R(w)-w*.26,y+R(30)-15,4+R(11),2+R(4),'#21355413')
   }
  }
  o.ax=Math.round(o.img.width/2);o.ay=o.img.height-4
 }
 for(let i=0;i<16;i++){
  const col=i%4,r=i>>2
  const pivot=[[159,462,770,1066],[156,468,780,1091],[160,469,780,1066],[154,465,783,1096]][r][col]
  const h=r===3?69:i===7?70:73
  // Mirror alternate steps in the front and rear views to switch the lead foot.
  adults.push(cutArt(r===3?'cuthberts':'sunday',[pivot-139,[0,313,626,939][r],278,312],
   Math.round(h*278/312)*2,h*2,i===6||i===10))
  const outsideX=[167,474,777,1089,165,465,769,1075,164,469,782,1094,155,464,774,1095][i]
  const insideX=[165,469,785,1093,165,469,775,1076,165,470,783,1092,156,464,777,1096][i]
  const y=[0,315,628,943][r]
  cast.push(cutArt('arrivalAnne',[outsideX-135,y,270,311],100,116,i===1||i===8))
  indoors.push(cutArt('indoorAnne',[insideX-135,y,270,311],100,116,false))
  const nightX=[163,460,782,1090,161,471,783,1097,166,470,786,1097,158,469,782,1095][i]
  bedroom.push(cutArt('morningAnne',[nightX-128,[0,313,624,942][r],256,311],96,116,i===6||i===14))
 }
 for(let i=0;i<4;i++){
  // Keep the back wall above the walkable floor, including the near edge of the table.
  ponies.push(cutArt('pony',[i%2*627,(i>>1)*627+54,627,506],72,57))
  const x=i%2*768+2,y=(i>>1)*512+2
  roomPics[i]=make(400,254,0,0,()=>{
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
   const base=i%2?$('interiors'):$('kitchen')
   // Lower work surfaces without moving the floor under the actors.
   const bands=i%2?[[0,0],[116,62],[207,108],[329,141],[402,175],[508,254]]:
    [[0,0],[124,53],[204,97],[309,132],[329,141],[508,254]]
   for(let row=1;row<bands.length;row++){
    const [a,top]=bands[row-1],[b,bottom]=bands[row]
    c.drawImage(base,x,y+a,764,b-a,0,top,400,bottom-top)
   }
   if(i%2===0)kitchenSet(i===2)
  })
 }
 for(let i=0;i<105;i++){
  const x=1210+R(430),y=240+R(345)
  if(y>361&&y<451||!water(x,y)||!water(x+13,y+8))continue
  box(x-8,y+3,18,1,'#fffac385')
  oval(x,y,6,3,'#2c7476');oval(x,y-1,6,2,'#7fbc77')
  box(x-3,y-3,5,1,'#cde580');box(x+2,y,5,1,'#469282')
  if(i%3===0){oval(x,y-3,3,2,'#ff91a4');box(x-2,y-5,5,2,'#fff7cf');box(x,y-4,2,2,'#ffd157')}
 }
 for(let i=0;i<460;i++){
  const x=R(W),y=ry(x)+pick([-1,1])*(34+R(36))
  if(water(x,y)||x<550&&y<635||x>1800&&y<620)continue
  const color=pick(['#d6afff','#ff91a1','#fff5bf','#fffbea'])
  for(let j=0;j<4;j++){
   const a=x+R(17),b=y+R(8),h=5+R(9)
   line(a,b,a-2,b-h,'#508052',1);box(a-4,b-4,3,2,'#779b45')
   for(let k=0;k<3;k++)box(a-3+k%2,b-h+k*2,2,2,color)
   box(a-3,b-h,2,1,'#fff9d9')
  }
 }
 for(let i=0;i<770;i++){
  let x=R(W),y=ry(x)-26+R(53)
  if(water(x,y))continue
  oval(x,y,2+R(5),1,'#ac5d4426');box(x-2,y-1,4,1,'#ffedac92')
  if(i%3===0){box(x,y,3,1,'#fff1dd');box(x+1,y-1,2,1,'#ffbbaa')}
 }
}
function anneSprite(dir,phase,step,seated){
 const side=dir%2, speaking=!talk.hidden&&$('who').textContent==='❀　앤'
 if(seated&&s.coast)return cast[s.coast.index===4?15:speaking?7:s.coast.index===3?13:5]
 if(seated)return cast[s.stage===2&&!talk.hidden?15:speaking?7:5]
 if(s.room===2&&(s.home===5||s.home===6||s.newHome<=2)){
  if(!talk.hidden&&blossom>elapsed)return indoors[15]
  return bedroom[4+(side?1:dir)*4+step]
 }
 const frames=s.room&&s.home>1?indoors:cast
 if(!phase){
  if(s.room&&s.home===1&&!talk.hidden&&focus===story[1]){
   return cast[dialogue.length?13:14]
  }
  if(s.room&&s.home>=2&&s.home<=4){
   if(s.home===2&&speaking)return bedroom[2]
   if(s.home===2&&talk.hidden&&dir===2)return indoors[9]
   return bedroom[side?1:0]
  }
  if(s.room===2&&!talk.hidden&&blossom>elapsed)return indoors[7]
  if(s.room===1&&s.home===9&&speaking&&focus===story[9]&&dialogue.length===4)return indoors[3]
  if(speaking&&(side||s.room))return frames[7]
  if(!dir&&frames===cast&&(!s.stage||speaking))return cast[3]
 }
 if(step===3&&dir!==2)step=1
 return frames[(side?1:dir)*4+step]
}
function adultFrame(role,dir,step,seated){
 if(role===2){
  if(seated)return 15
  if(!talk.hidden&&focus===story[1]&&dialogue.length===2)return 13
  if(!talk.hidden&&$('who').textContent.includes('마릴라'))return 14
  return 12
 }
 if(seated)return 11
 if(s.room)return !talk.hidden&&$('who').textContent.endsWith('매슈')?3:7
 if(!talk.hidden&&$('who').textContent.includes('매슈'))return 3
 return (dir===2?8:dir===0?4:0)+(step===3?1:step)
}
// A planted foot travels backwards at walking speed. The other foot clears
// the ground, passes under the knee and settles heel first.
function sideWalk(adult,angle){
 const body=adult?(s.returnTo?workwear:adults)[1]:anneSprite(1,angle,1,false)
 const stride=adult&&!s.returnTo?companion.stride:1
 const reach=(adult?13:10)*stride
 const rise=(adult?.65:1)*Math.sin(angle)**2*stride
 const center=adult?-3:-1
 const hipY=(adult?-31:-18)-rise
 const hem=adult?98:body===bedroom[9]?101:body===indoors[5]?99:101
 c.save()
 c.imageSmoothingEnabled=true
 c.lineCap='round';c.lineJoin='round'
 for(const far of [true,false]){
  const t=(angle/pi+(far?1:0))%2
  const swing=t>1?t-1:0
  const lift=Math.sin(swing*pi)**2*(adult?3:3.5)*stride
  const offset=t<=1?1-2*t:-Math.cos(pi*swing)
  const x=center+reach*offset+(far?1:-1)
  const y=-5-lift
  const thighX=center+(far?1:-1)
  const kneeX=(thighX+x)*.5+1+lift*1.6,kneeY=(hipY+y)*.5
  function seam(width,color,dx){
   c.beginPath();c.moveTo(thighX+dx,hipY)
   c.lineTo(kneeX+dx,kneeY);c.lineTo(x+dx,y)
   c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  seam(adult?10:5,'#392322',0)
  seam(adult?8.5:3.8,far?'#503327':adult?'#734b34':'#694030',0)
  if(!far)seam(adult?4:1.5,adult?'#895b40':'#99694d',adult?1.5:.6)
  c.save()
  c.translate(x,y)
  c.rotate(Math.sin(swing*2*pi)*.25*stride)
  if(adult){
   c.beginPath();c.moveTo(-4.6,-4);c.lineTo(3.4,-4);c.lineTo(5,-2.6)
   c.quadraticCurveTo(10,-2,10,1);c.lineTo(10,4);c.lineTo(-5,5);c.closePath();c.clip()
   c.drawImage(body,44,128,30,18,-5,-4,15,9)
   c.fillStyle='#32201d';c.fillRect(-5,3.45,15,1.3)
  }
  else if(body===bedroom[9])c.drawImage(body,39,106,22,10,-4,0,11,5)
  else c.drawImage(body,40,105,21,11,-4,-.5,10.5,5.5)
  c.restore()
 }
 // Keep the face and shoulders aligned throughout the step.
 c.translate(-body.width/4,1-rise-body.height/2)
 c.scale(.5,.5)
 const upper=()=>c.drawImage(body,0,0,body.width,hem,0,0,body.width,hem)
 upper()
 // The near arm swings opposite the near foot. Rotate about the shoulder.
 const bag=body===cast[5]
 if(adult||bag||body===indoors[5]){
  const sx=51,sy=adult?47:44
  const outline=adult?[[48,40],[58,45],[55,66],[63,94],[57,99],[39,96],[35,66],[40,48]]:
   bag?[[50,39],[57,42],[53,68],[60,79],[70,101],[29,101],[35,79],[43,69],[45,49]]:
   [[50,39],[57,44],[56,74],[48,78],[42,69],[45,47]]
  function armMask(){
   c.beginPath()
   for(const [x,y] of outline)c.lineTo(x,y)
   c.closePath();c.clip()
  }
  c.save();armMask()
  if(adult){
   c.fillStyle='#784a30';c.fillRect(34,47,30,45)
   c.fillStyle='#54321f';c.fillRect(39,91,24,7)
  }else{
   c.drawImage(indoors[5],26,51,46,48,26,51,46,50)
   c.fillStyle='#b88459';c.fillRect(43,65,13,12)
  }
  c.restore()
  c.translate(sx,sy);c.rotate(Math.cos(angle)*stride*(adult?.18:.22));c.translate(-sx,-sy)
  armMask();upper()
 }
 c.restore()
}
function paintedPerson(role,dir,phase,seated=false){
 const step=phase?Math.floor(Math.abs(phase)*2/pi)%4:1
 const img=role?(role===1&&s.returnTo?workwear:adults)[adultFrame(role,dir,step,seated)]:anneSprite(dir,phase,step,seated)
 const lift=phase?Math.sin(phase)**2*(role?.5:.8):$('who').textContent.endsWith(['앤','매슈','마릴라'][role])?reaction():0
 c.save()
 if(dir===3)c.scale(-1,1)
 if(phase&&!seated&&dir%2&&role!==2)sideWalk(role===1,phase)
 else if(seated&&role)c.drawImage(img,0,0,img.width,96,-31,-47-lift,62,48)
 else if(seated)c.drawImage(img,0,0,img.width,78,-22,-41-lift,44,39)
 else pose(img,['앤','매슈','마릴라'][role],0,1-lift,img.width/2,img.height/2,false,!!phase||dir===2)
 c.restore()
}
function buggy(phase,riders){
 const bounce=phase?Math.round(Math.sin(phase*2)*1.2)*.5:0
 oval(29,0,28,5,shadow)
 stamp(ponies[Math.floor(phase*2/pi)%4],-3,-56)
 line(-16,-31,58,-36,'#482732')
 line(-14,-16,36,-23,'#422336',3)
 line(-14,-16,36,-23,'#da964e')
 box(-55,-27,54,18,'#462535')
 box(-55,-31,5,16,'#6c3531')
 if(riders){
  if(film?.id===4){
   const seated=cast[film.index===0?15:film.index===3?13:5]
   c.drawImage(seated,0,0,seated.width,78,-64,-61+bounce,44,39)
  }else if(riders!=='alone')wrap(-42,-20+bounce,()=>person(true,1,0,true))
  wrap(-13,-21+bounce,()=>{
   if(s.coast?.index===3&&!talk.hidden&&dialogue.length<=4){
    const img=adults[14]
    c.scale(-1,1);c.drawImage(img,0,0,img.width,96,-31,-47,62,48)
   }else if(s.coast||film?.id===4)paintedPerson(2,1,0,true)
   else person(false,1,0,true)
  })
 }
 box(-56,-25,57,15,'#432831')
 box(-55,-24,55,10,'#803d30')
 for(let n=0;n<3;n++)box(-54,-23+4*n,53,2,n?'#a95333':'#d87a3a')
 box(-57,-26,59,2,'#f3b861')
 for(let x of [-53,-28,-5]){box(x,-25,3,13,'#59302a');box(x,-24,2,2,'#fbc963')}
 for(let x of [-45,-11]){
  oval(x,-10,11,11,'#392533');oval(x,-10,9,9,'#ce8140');oval(x,-10,8,8,'#55322c')
  for(let i=0;i<8;i++){let a=phase*.99+i*pi/4;line(x,-10,x+8*Math.cos(a),-10+8*Math.sin(a),'#e6aa5f')}
  oval(x,-10,3,3,'#3c2330');oval(x,-10,2,2,'#f3b45b');box(x-1,-12,2,1,'#fff0bc')
 }
}
