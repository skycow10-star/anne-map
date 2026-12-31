'use strict'
const $=id=>document.getElementById(id),screenCanvas=$('scene'),W=2280,H=1030,pi=Math.PI
const cap=(x,a,b)=>Math.max(a,Math.min(b,x)),dist=(x,y,a,b)=>Math.hypot(x-a,y-b)
function sheet(w,h){let s=document.createElement('canvas');s.width=w;s.height=h;return s}
const land=sheet(W,H),view=screenCanvas.getContext('2d',{alpha:false})
let c=land.getContext('2d'),seed=23878
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const R=n=>Math.floor(rand()*n),pick=list=>list[R(list.length)]
function box(x,y,w,h,k){c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function oval(x,y,w,h,k){for(let i=-h;i<=h;i++){let a=Math.round(w*Math.sqrt(1-(i/h)**2));box(x-a,y+i,a*2+1,1,k)}}
function line(x,y,a,b,k,w=1){const n=Math.max(Math.abs(a-x),Math.abs(b-y),1);for(let i=0;i<=n;i++)box(x+(a-x)*i/n,y+(b-y)*i/n,w,w,k)}
function stamp(img,x,y){c.drawImage(img,Math.round(x),Math.round(y))}
function wrap(x,y,f){c.save();c.translate(Math.round(x),Math.round(y));f();c.restore()}
function make(w,h,x,y,fn){let old=c,s=sheet(w,h);c=s.getContext('2d');wrap(x,y,fn);c=old;return s}
const road=[[52,660],[320,658],[490,651],[676,656],[795,602],[890,510],[1000,459],[1150,407],[1280,406],[1590,406],[1690,460],[1770,565],[1880,643],[1990,677],[2200,678]]
function ry(x){for(let i=1;i<road.length;i++){const [a,b]=road[i-1],[d,e]=road[i];if(x<=d)return b+(x-a)*(e-b)/(d-a)}return 678}
const solids=[],props=[]
function add(x,y,img,ax,ay,w=0,h=0,fade=false){props.push({x,y,img,ax,ay,fade});if(w)solids.push([x-w/2,y-h,w,h+3])}
const shadow='#24433448',dark='#483338',cream='#ffe5a6',grass=['#638c4d','#83a34e','#adc454','#c9cf61','#769b4a']
function flower(x,y,k){box(x,y,1,4,'#497743');box(x-1,y+2,1,1,'#e1da73');box(x-1,y-1,3,1,k);box(x,y-2,1,3,k);box(x,y-1,1,1,'#ffac45')}
function field(x,y,w,h,n){const k=pick(['#fff9d2','#ffa7a2','#ffde6d','#e4c0ef']);for(let i=0;i<n;i++){let t=rand()*pi*2,r=rand();flower(x+Math.cos(t)*r*w,y+Math.sin(t)*r*h,rand()<.3?'#fff8ce':k)}}
const bank=x=>1440+Math.sin(x*.016)*16
function water(x,y){let a=(x-1428)/245,b=(y-192)/165;return Math.abs(x-bank(y))<52+Math.sin(y*.039)*8||a*a+b*b<1+Math.sin(y*.09)*.035}
function base(){
 box(0,0,W,H,'#a3b854')
 for(let i=0;i<17000;i++)oval(R(W),R(H),6+R(32),4+R(13),pick(grass)+'26')
 for(let i=0;i<103000;i++){
 let x=R(W),y=R(H),k=pick(grass);box(x,y,1+R(4),1,k)
 if(i%4===0){box(x,y-2,1,2,k);box(x+2,y-1,1,1,'#e2d967')}
 }
 for(let i=0;i<480;i++)field(R(W),R(H),10+R(30),12,10+R(17))
 for(let x=0;x<W;x++){
 const y=ry(x),w=24+Math.sin(x*.014)*3+Math.cos(x*.1)*1.6
 box(x,y-w-R(4),1,w*2+3,'#caaf65');box(x,y-w+R(5),1,w*2-6,'#efc47d')
 for(let i of [-10,10])box(x,y+i,1,2,'#e3b172')
 for(let i=0;i<8;i++)box(x,y+R(60)-30,1+R(3),1,pick(['#ffd992','#daa668','#ffe2a1']))
 }
 for(let [x,y,w,h] of [[316,623,167,55],[663,608,123,64],[1970,593,85,81],[1900,650,125,40]]){
 oval(x,y,w,h,'#ebc27c')
 for(let i=0;i<900;i++){let t=rand()*pi*2,r=rand();box(x+w*r*Math.cos(t),y+h*r*Math.sin(t),1+R(4),1,pick(['#fbda91','#dea96c']))}
 }
 for(let y=0;y<H;y++)for(let x=1160;x<=1700;x++)if(water(x,y)){
 let edge=!water(x,y-7)||!water(x-6,y)||!water(x+6,y)
 let k=edge?'#79cbb0':y<320?['#568f99','#529ba9','#62abb1','#69b3b2'][Math.floor(y/80)]:'#53abae'
 box(x,y,1,1,!water(x,y-4)?'#826047':!water(x,y-6)?'#b98955':edge?k:rand()<.01?'#a1d5bd':k)
 }
 for(let i=0;i<3100;i++){
 let x=R(490)+1180,y=R(H)
 if(water(x,y)&&water(x+12,y))box(x,y,1+R(11),1,pick(['#336f9045','#fff9be77','#b9ebc499']))
 }
 for(let i=0;i<190;i++){
 let x=R(490)+1180,y=R(H)
 if(water(x,y)&&(!water(x-32,y)||!water(x+32,y))){oval(x,y,4,2,'#367c62');oval(x,y-1,3,1,'#84b566');if(i%2)flower(x,y-3,'#ffbfc2')}
 }
 for(let i=0;i<2;i++)fence(1346,390+43*i,1560)
 for(let x=1340;x<1561;x+=9){
 box(x,386,9,44,'#6d4842');box(x,387,8,42,pick(['#bc7951','#cb905c','#db9962']))
 for(let i=0;i<7;i++)box(x+R(8),389+R(32),1,6,'#ffe39a59')
 box(x+3,390,1,1,dark);box(x+3,426,1,1,dark)
 }
 // station platform and rails
 box(0,708,539,74,'#a79370')
 for(let i=0;i<5200;i++)box(R(539),708+R(74),1+R(3),2,pick(['#94735d','#b59270','#d4b68b']))
 for(let x=0;x<535;x+=10){box(x,718,6,50,'#5b4844');box(x+1,719,4,47,'#92604b')}
 for(let y of [725,755]){box(0,y,538,6,dark);box(0,y,538,3,'#a88f78');box(0,y,538,1,'#ffe2ac')}
 box(104,578,434,44,'#79493c')
 for(let x=105;x<535;x+=11){box(x,579,10,40,pick(['#cb865b','#d99766','#daa46e']));box(x+2,581,1,34,'#e4ae78');box(x+6,615,1,1,dark)}
 box(104,620,431,2,cream)
}
function fence(a,y,b){
 const s=make(b-a+12,29,6,25,()=>{
 for(let i of [-15,-8]){box(-3,i,b-a+6,5,'#765140');box(-3,i,b-a+6,3,'#e3b879');box(-3,i,b-a+6,1,cream)}
 for(let x=0;x<=b-a;x+=22){box(x-3,-20,7,22,'#70453b');box(x-2,-21,5,20,'#ce8e57');box(x-2,-21,3,19,'#f3cd8d');box(x-1,-22,3,2,cream);box(x,-13,1,1,dark)}
 })
 add((a+b)/2,y,s,6+(b-a)/2,25,b-a+6,4)
}
function tree(type){
 const pink=type===3
 const col=[['#204643','#2b6548','#498244','#77a343','#abc555','#dae673'],['#174441','#285c49','#387b55','#589b50','#89ae48','#b8cc56'],['#374838','#547339','#7b933a','#adab3e','#e2c44d','#f5d766'],['#855666','#bd7780','#dc9896','#f9b8ac','#ffe3cc','#fff7e4']][type]
 return make(118,148,59,141,()=>{
 for(let i=0;i<8;i++){let dx=R(56)-28;line(-2,-30,dx,-64-R(34),'#523936',5);line(0,-31,dx,-67,'#95603f',2)}
 for(let j=0;j<55;j++){let w=j>43?8+(j-43)*.72:8;box(-w,j-54,w*2,1,'#533834');box(-w+1,j-54,w*.65,1,'#94513a');box(-w+3,j-54,2,1,'#bf7948')}
 for(let i=0;i<13;i++)line(R(13)-6,-6,R(42)-21,1,'#693e33',2)
 function bunch(x,y,r){
 oval(x,y,r,r-2,col[0])
 for(let n=0;n<50;n++){
 let t=rand()*pi*2,d=Math.sqrt(rand())*r,dx=Math.sin(t)*d,dy=Math.cos(t)*d
 let tone=cap(Math.round(2.35-(dx*.55+dy)/r*1.8+rand()-.5),0,4)
 oval(x+dx,y+dy,4+R(4),3+R(4),col[tone])
 for(let j=0;j<6;j++)box(x+dx-5+R(9),y+dy-5+R(7),1+R(4),1+R(2),col[tone+1])
 }
 }
 for(const [x,y,r] of [[-23,-57,19],[23,-57,19],[0,-52,19],[-31,-79,18],[29,-79,18],[5,-76,21],[23,-98,18],[-20,-97,22],[0,-112,20],[-8,-83,15]])bunch(x,y,r)
 })
}
const crowns=Array.from({length:12},(_,i)=>tree(i%4))
function plant(x,y,kind=R(3),size=.8+rand()*.32){
 let w=Math.round(118*size),h=Math.round(148*size)
 let img=make(w,h,0,0,()=>{c.imageSmoothingEnabled=false;c.drawImage(crowns[kind+4*R(3)],0,0,w,h)})
 oval(x+7,y,w*.38,10,shadow);oval(x,y,18,6,shadow)
 add(x,y,img,w/2,h-6,21,11,true);props[props.length-1].kind=kind
}
function bush(x,y){
 oval(x,y,17,5,shadow)
 let s=make(42,30,21,26,()=>{
 for(let j=0;j<21;j++){let dx=R(28)-14,dy=-5-R(12)
 oval(dx,dy,6,5,'#356744');oval(dx,dy-2,5,4,pick(['#538347','#7d9f42','#a6b84a']))
 if(j%3===0)flower(dx,dy-4,pick(['#ffc4ae','#fe7675','#fff6d8']))}
 })
 add(x,y,s,21,26,20,6)
}
function building(x,y,w,style){
 const station=style===0,home=style===2
 const roof=home?['#204842','#31705a','#449063','#70ad71']:['#67383a','#9c4840','#c86142','#ed9160']
 const wall=station?'#f3bb75':home?'#fff1ca':'#d87d59',trim=home?'#2b6251':'#773f36'
 const h=station?59:88
 const img=make(w+48,h+115,w/2+24,h+108,()=>{
 box(-w/2,-h,w,h+1,dark);box(1-w/2,1-h,w-2,h-4,wall)
 for(let j=0;j<h-4;j+=5)box(1-w/2,j-h+2,w-2,1,'#8e554339')
 box(-w/2,-h,w,13,'#582e355e')
 for(let a of [-w/2,w/2-6]){box(a,-h,6,h,trim);box(a+1,-h,2,h,'#ffdd9a')}
 function windowAt(dx,dy){
 box(dx-11,dy-26,23,28,trim);box(dx-9,dy-24,19,24,cream)
 for(let a of [-7,1])for(let b of [-22,-11]){
 box(dx+a,dy+b,7,10,'#34444a');box(dx+a+1,dy+b+2,5,8,station?'#ffbd61':'#66979c')
 box(dx+a+2,dy+b+5,4,5,station?'#fff091':'#a3ccd0')
 }
 box(dx-13,dy,27,3,'#613d38');box(dx-13,dy,27,1,cream)
 if(!station){box(dx-11,dy,23,5,'#925337');for(let i=0;i<19;i++)flower(dx-10+R(21),dy-R(4),pick(['#fff6cb','#ffa796','#eb6362']))}
 }
 for(let i of [-1,1]){
 windowAt(i*47,-15);if(w>184)windowAt(i*82,-15)
 if(!station){windowAt(i*47,-55);if(w>184)windowAt(i*82,-55)}
 }
 box(-17,-42,34,42,trim);box(-15,-40,30,40,cream);box(-12,-39,24,39,trim)
 for(let i of [-9,1]){box(i,-36,8,16,'#ffc669');box(i,-17,8,14,'#48293577')}
 box(7,-21,3,3,'#fff59a');box(-20,-3,40,4,'#a07454');box(-20,-4,40,2,cream)
 box(w/4,-h-68,15,31,'#6b3e36');box(w/4+2,-h-68,9,28,'#bb6b50');box(w/4-2,-h-70,19,5,trim)
 for(let j=0;j<49;j++){
 const a=w/2+10-(48-j)*.29
 box(-a,j-h-47,a*2,1,roof[j%7===0?0:j%7===1?3:2])
 for(let i=0;i<11;i++)box(R(a*2)-a,j-h-47,2+R(4),1,roof[1])
 }
 box(-w/2-10,-h,w+20,5,roof[0]);box(-w/2-10,-h,w+20,2,cream)
 for(let j=0;j<=51;j++){
 const r=j*.8
 box(-r,-h-53+j,r*2+1,1,j%5===0?'#c69468':wall)
 for(let i of [-1,1]){box(r*i-5,-h-60+j,10,6,roof[0]);box(r*i-3,-h-63+j,7,6,roof[2]);box(r*i-2,-h-66+j,5,3,roof[3])}
 }
 for(let i of [-1,1])line(0,-h-56,i*41,-h-5,cream,3)
 if(station){
 oval(0,-h-26,11,11,trim);oval(0,-h-26,9,9,'#fff2c4')
 line(0,-h-26,-5,-h-27,dark,2);line(0,-h-26,0,-h-33,dark)
 }else windowAt(0,-h-9)
 if(!home){
 let name=station?'BRIGHT RIVER':'HOTEL',d=station?54:31
 box(-d,-h-8,2*d,17,trim);box(-d+1,-h-7,d*2-2,15,cream);box(-d+2,-h-6,2*d-4,13,'#244744')
 c.fillStyle='#fff1c4';c.textAlign='center';c.font='bold 11px Georgia';c.fillText(name,0,3-h)
 }
 for(let i of [-1,1]){
 box(26*i-3,-33,7,13,dark);box(26*i-2,-31,5,8,'#ffda71');box(26*i-1,-30,3,5,'#fffbc0')
 }
 if(!station){box(-27,-49,54,7,roof[0]);box(-27,-49,54,3,roof[2]);for(let i of [-23,21])box(i,-42,3,41,trim)}
 })
 oval(x+4,y,w/2+13,10,shadow)
 add(x,y,img,w/2+24,h+108,w,h+35,true)
}
function details(){
 for(let [x,y] of [[209,592],[418,594],[478,635],[561,590],[757,589],[928,561],[1604,365],[1880,601],[2062,601]]){
 const s=make(38,72,19,66,()=>{
 box(-3,-50,6,50,'#433339');box(-2,-47,2,45,'#bc8253')
 box(-8,-58,16,16,dark);box(-6,-56,12,12,'#ffb845');box(-4,-54,8,9,'#fff8b9')
 for(let i=0;i<7;i++)box(-i-1,i-65,2*i+3,1,'#304646')
 box(-5,-4,11,5,'#473637')
 })
 add(x,y,s,19,66,7,4);oval(x,y,9,3,shadow)
 }
 for(let [x,y] of [[260,611],[227,606],[448,606],[596,601],[1209,377],[2020,586]]){
 let s=make(47,24,23,21,()=>{
 for(let i=0;i<5;i++){box(-21+i%2*2,-4*i,41,4,'#693d32');box(-19+i%2*2,-4*i,36,2,'#cf905d')}
 })
 add(x,y,s,23,21,42,10)
 }
 for(let [x,y] of [[493,683],[817,650],[1122,382],[1281,440],[1546,498],[1910,605]]){
 let s=make(50,40,25,39,()=>{
 box(-3,-32,6,32,'#81482d');box(-3,-32,2,32,'#deb275')
 box(-17,-31,34,14,dark);box(-16,-30,32,11,'#d79355')
 line(16,-30,22,-24,dark,2);line(22,-24,16,-18,dark,2)
 line(-8,-25,9,-25,cream,2);line(5,-29,10,-25,cream,2);line(5,-21,10,-25,cream,2)
 })
 add(x,y,s,25,39,7,3)
 }
}
function buildWorld(){
 base()
 for(let i=0;i<900;i++){
 let x=R(W),y=R(H)
 if(water(x,y)||Math.abs(x-1440)<74||Math.abs(ry(x)-y)<(y>ry(x)?142:60))continue
 if(y>413&&y<830&&x<860||x>1710&&y>367&&y<785||x>1130&&x<1720&&y<560)continue
 if(props.some(o=>dist(x,y,o.x,o.y)<43))continue
 plant(x,y)
 }
 for(let x=18;x<860;x+=58)plant(x,468+R(40))
 for(let x=1760;x<2290;x+=52)plant(x,431+R(36))
 for(let x=10;x<765;x+=64)plant(x,839+R(26))
 for(let x=1750;x<2290;x+=65)plant(x,805+R(22))
 for(let x=847;x<1190;x+=63){
 plant(x,ry(x)-42,3,.92)
 plant(x+18,ry(x+18)+100,3,.8)
 for(let i=0;i<88;i++)box(x+R(60),ry(x)-31+R(65),2,1,pick(['#fff5ce','#ffc8b3']))
 }
 for(let [x,y,t] of [[122,620,3],[169,576,1],[485,568,0],[522,584,3],[780,583,2],[63,644,1],[558,734,0],[640,780,1],[737,752,2],[1218,348,1],[1286,357,3],[1630,336,0],[1724,390,2],[1824,576,3],[2101,583,0],[2150,540,3],[1797,483,1],[1755,724,2],[2115,743,3]])plant(x,y,t)
 for(let i=0;i<135;i++){
 let x=R(W),y=ry(x)+pick([-1,1])*(40+R(95))
 if(water(x,y)||x<853||x>1750||x>1300&&x<1590)continue
 bush(x,y)
 }
 for(let x of [165,196,464,509,539,564,734,789,1790,1768,1890,2074,2125])bush(x,(x===734?584:x===789?549:609)+R(10))
 for(let [x,y,b] of [[16,602,200],[431,595,565],[530,698,750],[1872,603,1934],[2015,603,2191],[1772,698,2102]])fence(x,y,b)
 building(315,589,202,0);building(651,574,160,1);building(1973,573,170,2)
 details()
 for(let i=0;i<190;i++){
 let x=R(W),y=ry(x)+pick([-1,1])*(30+R(45))
 if(!water(x,y)&&!(x>102&&x<540&&y<634))field(x,y,18,6,9)
 }
 props.sort((a,b)=>a.y-b.y)
}

