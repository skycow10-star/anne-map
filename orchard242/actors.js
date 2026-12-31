function person(anne,dir,phase,seated=false){
 if(cast.length)return paintedPerson(anne?0:1,dir,phase,seated)
 const red='#9a3825',copper='#e3692c',skin='#ffcc92',blush='#ee9469',boot='#553335',ink='#402833'
 const step=Math.round(Math.sin(phase)*3),side=dir===1||dir===3,back=dir===2
 c.save()
 if(dir===3)c.scale(-1,1)
 if(!seated)for(let i of [-1,1]){
 let x=side?i*(step*1.35):3*i,y=side?-Math.max(0,Math.round(Math.cos(phase)*i*2)):Math.round(step*i*.7)
 box(x-2,-12,4,12+y,anne?'#985d4a':'#343343');box(x-2,-5+y,5,5,boot);box(x-2,-2+y,side?7:5,2,ink)
 }
 c.translate(0,Math.abs(step)>=2?-1:0)
 if(anne){
 if(!seated)for(let j=0;j<14;j++){
 let w=5+Math.floor(j*.32),dx=side?-Math.abs(step)*j/23:step*j/21
 box(dx-w,j-19,2*w+1,1,ink);box(dx-w+1,j-19,2*w-1,1,j===12?'#ffe5c8':'#ad7a81')
 box(dx-w+2,j-19,w+1,1,j===12?'#fff2d4':'#dfaba1')
 if(j>7)box(dx+2,j-19,2,1,'#bf837b')
 }
 box(-5,-23,11,9,'#7a4950');box(-4,-23,9,7,'#e3aaa0');box(-2,-22,5,2,'#ffe3c2')
 box(-6,-15,13,2,'#844b4b')
 }else{
 box(-8,-28,17,19,ink);box(-7,-27,15,17,'#4e6361');box(-5,-27,4,16,'#758783')
 if(!back){box(-3,-27,7,11,'#f8dfac');box(-1,-25,3,9,'#76413a')}
 }
 for(let i of (side?[1]:[-1,1])){
 let dx=side?-step*1.55:i*(anne?6:8),y=anne?-21:-26
 box(dx-2,y,5,12,ink);box(dx-1,y+1,3,9,anne?'#ebbaab':'#8c8071');box(dx-1,y+10,3,3,skin)
 if(anne&&!seated&&i===1&&!s.room){
 box(dx-2,y+12,6,5,'#6c4037');box(dx-1,y+13,4,2,'#d89565')
 box(dx-4,y+15,11,7,ink);box(dx-3,y+16,9,5,'#e9ae75');box(dx,y+17,3,3,'#c84845');box(dx-2,y+18,2,1,'#6a8544')
 }
 }
 c.translate(0,anne?-29:-34)
 oval(0,0,10,9,ink);oval(0,-1,9,8,anne?red:'#735449')
 if(!back){
 let f=side?3:0
 oval(f,1,side?7:8,7,skin)
 if(anne){box(-7,-6,15,4,copper);box(-6,-3,5,2,copper);box(-6,-1,2,2,red)}
 else{oval(f,6,8,5,'#b58b66');oval(f,6,6,4,'#ebc894');box(f-4,4,10,2,'#9c684d')}
 for(let i of (side?[1]:[-1,1])){
 let eye=side?7:i*4
 box(eye-1,-1,2,4,ink);box(eye-1,-1,1,1,'#fff')
 box(eye-2,3,4,1,blush);if(anne)box(eye-1,4,1,1,'#ba6242')
 }
 box(side?9:-1,5,2,1,'#924437')
 if(side){box(9,2,3,2,skin);box(-6,-4,5,9,anne?copper:'#9e8066')}
 }else if(anne)oval(0,1,8,6,copper)
 if(anne)for(let i of (side?[-1]:[-1,1])){
 for(let j=0;j<5;j++){
 let dx=(side?-5:i*8)+(j%2)*i+(side?-1:1)*Math.round(j*step/6)
 oval(dx,3+j*3,2,2,red);box(dx-1,2+j*3,2,2,copper);box(dx-1,2+j*3,1,1,'#ffac4c')
 if(j===4)box(dx-2,15,5,2,'#523238')
 }}
 if(!anne){
 box(-7,-5,3,5,'#c49d6b')
 if(side)box(-7,-1,4,4,'#ebc894')
 }
 if(s.room){oval(0,-7,8,4,anne?copper:'#775445');c.restore();return}
 const hat=anne?'#efad51':'#8a5e39'
 oval(0,-7,14,4,ink);oval(0,-8,13,4,hat);oval(0,-11,9,6,ink);oval(0,-11,8,5,hat)
 box(-6,-14,11,2,anne?'#ffdf85':'#b38a56');box(-9,-10,19,3,anne?'#a54c31':'#503337')
 box(-12,-7,25,2,anne?'#ffe18d':'#c08b54')
 c.restore()
}
function carriage(x,y,dir,phase,riding){
 wrap(x,y,()=>{
 if(dir===3)c.scale(-1,1)
 oval(0,0,43,7,shadow)
 if(cast.length)return buggy(phase,riding)
 const skin='#934934',hoof='#3d2e30'
 for(let i=0;i<4;i++){
 const t=phase+((i===0||i===3)?0:pi)
 const x=7+(i%2)*20+(i<2?-2:2),swing=Math.sin(t)*5,lift=phase?Math.max(0,Math.cos(t))*5:0
 const knee=x+swing*.55+(i%2?1:-1)*lift*.6
 const coat=i<2?'#663b30':skin
 line(x,-16,knee,-10-lift/2,coat,4)
 line(knee,-10-lift/2,x+swing,-5-lift,coat,3)
 box(x+swing,-4-lift,5,4,hoof)
 }
 oval(19,-18,17,9,hoof);oval(19,-19,16,8,skin);oval(15,-22,11,4,'#b7653e')
 line(25,-20,31,-35,skin,9);line(23,-24,29,-35,hoof,4)
 oval(36,-32,8,6,skin);box(39,-33,9,7,skin);box(44,-31,5,6,'#d79367')
 box(35,-41,3,6,skin);box(38,-34,2,2,hoof);box(42,-34,2,9,cream)
 line(4,-21,-3-Math.sin(phase)*3,-8,hoof,3);line(-9,-22,42,-28,hoof);line(-8,-12,21,-12,dark,2)
 box(14,-27,4,17,dark)
 box(-39,-24,32,14,dark)
 if(riding){wrap(-39,-13,()=>person(true,1,0,true));wrap(-10,-13,()=>person(false,1,0,true))}
 box(-48,-23,46,15,'#5c3831');box(-48,-22,46,9,'#a76440');box(-48,-24,46,3,'#d9a063')
 for(let n of [-38,-10]){
 oval(n,-9,10,10,hoof);oval(n,-9,8,8,'#b57344');oval(n,-9,7,7,'#604238')
 for(let i=0;i<8;i++){let t=phase*.72+i*pi/4;line(n,-9,n+7*Math.cos(t),-9+7*Math.sin(t),'#e3a756')}
 oval(n,-9,2,2,cream)
 }
 })
}
