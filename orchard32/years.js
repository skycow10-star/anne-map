'use strict'
// Appearance is a projection of narrative progress. Replays never write a costume to the save.
function schoolYear(){
 if(!s.settled)return 0
 return s.quest?.n??s.novel?.resume?.n??s.novel?.done??8
}
function anneHeight(n=schoolYear()){
 if(n<12)return 57
 if(n<25)return 57+(n-12)*.48
 if(n<31)return 64+(n-25)*1.1
 return n===31&&s.quest&&s.quest.i<2?71:74+Math.min(n-31,4)*.65
}
function anneLook(){
 const n=schoolYear(),q=s.quest||s.novel?.resume,i=q?.i??99
 const speaking=!!s.quest&&!s.quest.road&&!talk.hidden
 if(n<25||n===25&&i<4)return ''
 if(n===25)return q?'gift':'school'
 if(n===26||n===27&&(i===0||i===1&&!speaking))return 'school'
 if(n===27)return i===1||i===2&&!(speaking&&dialogue.length<=1)?'green':'crop'
 if(n===28)return 'velvet'
 if(n<=30)return 'curls'
 if(n<=32)return 'school'
 if(n===33)return !q||i===0&&!(speaking&&!dialogue.length)?'school':'organdy'
 if(n===36&&i===2)return 'mint'
 if(n===37&&i>=2||n>=38&&q)return 'mourning'
 return 'crown'
}
const yearsArt=new Map()
const costumes35={
 crop:['yearAnne',0],velvet:['yearAnne',1],organdy:['yearAnne',2],crown:['yearAnne',3],
 green:['yearScenes',0],curls:['yearScenes',1],school:['yearScenes',2],mint:['yearScenes',3],
 gift:['yearScenes',2],mourning:['yearAnne',3]
}
function anneFrame(kind,view){
 const key=kind+view
 if(!yearsArt.has(key)){
  const [id,row]=costumes35[kind],x=[207,510,816][view],top=[10,387,771,1158][row]
  const tile=cutArt(id,[x-157,top,314,[360,368,371,371][row]],100,116)
  if(kind==='gift'||kind==='mourning'){
   const ctx=tile.getContext('2d')
   ctx.save();ctx.globalCompositeOperation='source-atop'
   // Tint the cloth only. Exclude hands, braids and cuffs even in file:// previews.
   ctx.beginPath();ctx.rect(0,28,100,80)
   if(view===1)ctx.rect(47,60,10,14)
   else for(const x of [31,60])ctx.rect(x,60,9,15)
   if(kind==='gift'){
    if(view===1)ctx.rect(35,28,10,31)
    else for(const x of [39,53])ctx.rect(x,28,8,31)
   }
   ctx.clip('evenodd')
   ctx.fillStyle=kind==='gift'?'#93582bb8':'#17151dba'
   ctx.fillRect(0,28,100,80);ctx.restore()
  }
  yearsArt.set(key,tile)
 }
 return yearsArt.get(key)
}
function friendHeight(id){
 const n=schoolYear()
 const target=[71,80,70,71][id]
 const first=id===1?61:56
 return first+(target-first)*cap((n-13)/19,0,1)
}
function olderFriend(id,x,y,left,frame=0){
 const key='peer'+id+frame
 if(!yearsArt.has(key)){
  const cx=[178,486,778,1097][frame],top=[0,314,625,941][id]
  yearsArt.set(key,cutArt('yearFriends',[cx-115,top,230,310],132,178))
 }
 const h=friendHeight(id)
 pose(yearsArt.get(key),castNames[id],x,y+1,h*132/178,h,left,frame!==0)
}
function familyPortrait(marilla,dir){
 const n=schoolYear(),i=s.quest?.i
 let index=-1
 if(n===36&&i===2)index=marilla?2:0
 else if(!marilla&&n===36&&i===3)index=1
 else if(marilla&&(n===37&&i>=2||n===38))index=3
 if(index<0)return false
 const key='family'+index
 if(!yearsArt.has(key))yearsArt.set(key,cutArt('yearFamily',[index%2*543,index>1?725:0,543,719],132,175))
 const h=marilla?68:74
 pose(yearsArt.get(key),marilla?'마릴라':'매슈',0,1,h*132/175,h,dir===3)
 return true
}
function olderRig(kind,view){
 const frame=anneFrame(kind,view),side=view===1
 const hem=kind==='green'||kind==='crop'?97:kind==='velvet'||kind==='curls'?101:108
 const torso=make(100,116,0,0,()=>c.drawImage(frame,0,0,100,hem,0,0,100,hem))
 let arm=null,far=null
 const sleeves=[]
 if(side){
  const outline=[[44,38],[56,38],[56,49],[58,69],[56,76],[49,76],[45,59]]
  arm=far=cutPiece(frame,outline)
  const base=torso.getContext('2d')
  base.save();base.beginPath()
  for(const p of outline)base.lineTo(...p)
  base.closePath();base.clip()
  base.drawImage(frame,44,78,13,8,43,38,16,39)
  base.restore()
 }else if(view===0){
  for(const sign of [-1,1]){
   const x=50+sign*12
   const outline=[[x-sign*2,38],[x+sign*5,38],[x+sign*6,76],[x-sign*2,76]]
   sleeves.push([x,sign,cutPiece(frame,outline)])
   const base=torso.getContext('2d')
   base.save();base.beginPath()
   for(const pt of outline)base.lineTo(...pt)
   base.closePath();base.clip()
   base.clearRect(0,38,100,38)
   for(let y=38;y<77;y++){
    const width=10+Math.max(0,y-54)*.21
    base.drawImage(frame,46,y,7,1,50-width,y,2*width,1)
   }
   base.restore()
  }
 }
 return {frame,torso,hem,arm,far,sleeves,braids:[]}
}
function mirrorAtRoom(){
 const q=s.quest
 if(!q||episode()[3]!==10||q.n<27)return
 const x=89,y=126
 c.save();c.translate(x,y)
 oval(1,58,32,5,'#50332266')
 for(const side of [-1,1]){
  const u=side*28
  box(u-2,-8,5,64,'#623927');box(u-1,-8,2,62,'#d89853')
  oval(u,-9,3,4,'#a3613b');oval(u-1,-11,1,1,'#ffdb96')
  oval(u,56,6,3,'#6b3c30')
 }
 box(-27,45,54,4,'#855331');box(-27,45,54,1,'#e3b577')
 for(const [r,color] of [[28,'#623526'],[27,'#f7ce80'],[25,'#b17848'],[23,'#fbe8ac'],[22,'#654632']])oval(0,0,r,r+11,color)
 c.save();c.beginPath();c.ellipse(0,0,21,32,0,0,2*pi);c.clip()
 const glass=c.createLinearGradient(-20,-27,16,32)
 glass.addColorStop(0,'#78909a');glass.addColorStop(.56,'#d4e1d9');glass.addColorStop(1,'#ac8772')
 c.fillStyle=glass;c.fillRect(-24,-33,48,66)
 const kind=anneLook()
 if(kind&&Math.abs(s.x-x)<76){
  const near=cap(1-(Math.abs(s.x-x)-38)/38,0,1)
  c.globalAlpha=near
  c.drawImage(anneFrame(kind,0),23,0,54,68,-26+cap((s.x-111)*.3,-16,16),-20,54,68)
  c.globalAlpha=1
 }
 line(-26,11,16,-29,'#ffffff22',4);line(-13,31,27,-9,'#ffffff39',2)
 c.restore()
 for(let k=-2;k<=2;k++)flower(k*5,-39+Math.abs(k)*2,k%2?'#ffdfaa':'#e98a85')
 c.restore()
}

function fallenHair(){
 for(const side of [-1,1]){
  const t=reduced.matches||!dialogue.length?1:cap((elapsed-lineStart-(side>0?.14:0))/.68,0,1)
  c.save()
  c.translate(s.x+side*(9+3*t),s.y-46+47*t*t)
  c.rotate(-side*1.53*t)
  for(let k=0;k<10;k++){
   const x=(k%2-.5)*1.3
   oval(x,k*1.55,1.8,1.6,'#384124')
   oval(x-.2,k*1.55,1.3,1.1,k%2?'#81964b':'#a2ac56')
  }
  for(const d of [-1,1])oval(1.7*d,13,1.7,1.1,'#602f28')
  c.restore()
 }
}
