'use strict'
// All seasons reuse the village's collision geometry and layering.
function softenAnne(){
 const portrait=cutArt('aprilFace',[12,55,1230,1000],44,36)
 const pen=portrait.getContext('2d')
 // Two small warm pupils and cheek freckles stay legible at 1x.
 for(const [x,y] of [[18,23],[29,22]]){
  pen.fillStyle='#5c3826';pen.fillRect(x-1.5,y-1,3,3);pen.fillRect(x-2,y-1.5,4,1)
  pen.fillStyle='#fff5dd';pen.fillRect(x-1,y-1,1,1)
  pen.fillStyle='#af5c40';pen.fillRect(x-2,y+3,1,1);pen.fillRect(x+1,y+4,1,1)
 }
 for(const frames of [indoors,cast]){
  for(const i of [0,1,2]){
   const img=frames[i],ctx=img.getContext('2d')
   const hat=frames===cast
   ctx.save()
   ctx.clearRect(0,hat?11:0,100,hat?18:29)
   if(hat){
    ctx.beginPath();ctx.rect(0,10,100,24);ctx.clip()
   }
   ctx.drawImage(portrait,28,hat?0:-1)
   ctx.restore()
  }
 }
 walkRig.clear()
}
const orchardArt=new Map()
function yearArt(tree,w,h,flip=false){
 const q=quarter(),key=[q,tree,w,h,flip].join('/')
 if(!orchardArt.has(key)){
  const rect=tree?[514,q*384,472,381]:[40,q*384,462,381]
  orchardArt.set(key,cutArt('yearArt',rect,w,h,flip))
 }
 return orchardArt.get(key)
}
function orchardApple(x,y){
 const d=106+((x+y)%4)*5,flip=!!(x%2)
 const img=yearArt(true,d,d,flip)
 return {x,y,img,ax:Math.round(d*(flip?.555:.445)),ay:d-5}
}
const yearPaint=new WeakMap()
function tintScenery(img,tree,q){
 const saved=yearPaint.get(img)
 if(saved?.q===q)return saved.img
 const w=img.width,h=img.height,out=sheet(w,h),ctx=out.getContext('2d')
 ctx.drawImage(img,0,0)
 yearPaint.set(img,{q,img:out})
 let pixels
 try{pixels=ctx.getImageData(0,0,w,h)}catch{return img}
 const data=pixels.data
 const first=new Int16Array(w).fill(h)

 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
  if(data[i+3]<48)continue
  if(first[x]===h)first[x]=y
  const r=data[i],g=data[i+1],b=data[i+2],light=(r+2*g+b)/4
  const leaf=g>r*.89&&g>b*1.06
  const pink=r>g*1.13&&b>g*.84&&r>100
  const patch=Math.sin(x*.11+y*.05)+Math.sin(y*.21-x*.06)+Math.sin(x*.25+y*.26)
  if(tree&&y<h*.84&&(leaf||pink||r>130&&g>100)){
   if(q===0){
    if(leaf){data[i]=r*1.07;data[i+1]=g*1.08;data[i+2]=b*1.12}
   }else if(q===1){
    data[i]=light*.78+patch*5;data[i+1]=light*1.08;data[i+2]=light*.48
   }else if(q===2){
    data[i]=light*1.34+31;data[i+1]=light*(.76+patch*.12);data[i+2]=light*.36
   }else{
    const frost=cap((light-67+patch*10)/74,.06,1)
    data[i]=light*.56+frost*122;data[i+1]=light*.78+frost*115;data[i+2]=light*.96+frost*104
   }
  }else if(!tree&&q===3&&y<h*.52&&light<140){
   data[i]=r*.86;data[i+1]=g*.98;data[i+2]=b*1.1+16
  }else if(!tree&&leaf&&g>r*.987&&r<168&&y>h*.58&&q>=2){
   data[i]=q===2?light*1.48:light;data[i+1]=light*.89;data[i+2]=light*(q===2?.37:1.13)
  }
 }
 ctx.putImageData(pixels,0,0)
 if(!tree){
  if(q===3){
   for(let x=2;x<w-2;x++){
    const y=first[x]
    if(y>h*.57||Math.abs(first[x-1]-first[x+1])>7)continue
    const depth=6+Math.round(Math.cos(x*.32)+Math.sin(x*.091)*2)
    ctx.fillStyle='#91a4bc';ctx.fillRect(x,y,1,depth+2)
    ctx.fillStyle='#edf5ff';ctx.fillRect(x,y-1,1,depth)
    ctx.fillStyle='#fffdf6';ctx.fillRect(x,y-1,1,2)
   }
  }
  const old=c;c=ctx
  if(q===0&&h>110){
   for(let i=0;i<30;i++){
    const x=Math.round(w*(.07+.86*((i*13)%31)/31))
    const y=first[x]+2
    if(y>h*.5||y<10||i%3===0)continue
    flower(x,y+1,i%2?'#ffb2ab':'#fff8e7')
   }
  }
  for(const sign of [-1,1]){
   const a=w*(sign<0?.16:.84)
   for(let i=0;i<12;i++){
    const x=a+Math.sin(i*7)*w*.105,y=h-7+3*Math.cos(i*11)
    if(q===3)oval(x,y,6,2,i%2?'#d8e4ed':'#fffdf5')
    else if(q===2&&i%4===0){oval(x,y-2,5,4,'#a84a27');oval(x,y-3,4,3,'#ed9136');box(x,y-8,1,3,'#545328')}
    else if(q<2)flower(x,y-(q?5:2),q?'#ffcc57':i%2?'#fff8ef':'#fdaab7')
   }
  }
  c=old
 }
 return out
}
function dressedLayer(o){
 const tree=o.foliage||o.kind!=null
 if(!tree&&!o.house34)return o
 const q=quarter()
 if(tree&&o.foliage&&o.foliage!==6&&o.x%5===0&&q!==1){
  return {...o,img:yearArt(true,o.img.width,o.img.height,o.x%2===1)}
 }
 return {...o,img:tintScenery(o.img,tree,q)}
}

function skyCaption(){
 const q=quarter(),w=weather(life().day)
 return quarterNames[q]+' · '+(q===3&&w==='꽃바람'?'눈바람':q===2&&w==='꽃바람'?'잎바람':w)
}
