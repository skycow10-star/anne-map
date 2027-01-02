'use strict'
// Walking coordinates share the 8-unit grid used by the original path finder.
// The hollow and the two ways across it compress the distances in chapters 1,12 and 15.
const valleyW=2200,valleyH=1016
// Keep existing save coordinates. Project the original station, avenue and bridge
// onto the south bank, using the same artwork and collision geometry in both visits.
const west=656,south=680,mapWidth=valleyW+west,mapHeight=1560
const roadPoint=(x,y,name)=>[x-west,y+south,name]
function newbridge(){
 // Leave the roadway clear for the carriage and the walking route.
 const cottages=[[1190,342,[517,76,498,425],104,89],[1287,358,[537,526,455,490],86,98]]
 for(let i=props.length-1;i>=0;i--){
  const o=props[i]
  if(o.kind!=null&&o.x>1160&&o.x<1310&&o.y<375&&o.y>310){
   props.splice(i,1)
   const j=solids.findIndex(([x,y,w])=>x+w/2===o.x&&y===o.y-11)
   if(j>=0)solids.splice(j,1)
  }
 }
 for(const [x,y,rect,w,h] of cottages){
  const img=cutArt('marketSprites',rect,w,h)
  props.push({x,y,img,ax:w/2,ay:h})
  solids.push([x-w*.43,y-39,w*.86,39])
 }
 props.sort((a,b)=>a.y-b.y)
}
const pondBend=[[934,1086],[987,1109],[1052,1093],[1130,1010],[1160,904],[1110,766]]
function southRoad(){
 const previous=trailWeight
 trailWeight=new Uint8Array(mapWidth*mapHeight).fill(25)
 const idx=(x,y)=>y*mapWidth+x+west
 for(let y=0;y<valleyH;y++)trailWeight.set(previous.subarray(y*valleyW,(y+1)*valleyW),idx(0,y))
 const woods=props.filter(o=>o.kind!=null&&o.kind!==3)
 const bankTree=(x,y)=>valleyLayers.push({...pick(woods),x,y})
 // Extend the existing lane to meet the bend beyond the pond.
 const bend=pondBend
 const fork=[[116,954],[154,1020],[234,1190]]
 valleyLand=make(mapWidth,mapHeight,west,0,()=>{
  box(-west,0,mapWidth,mapHeight,'#a2b85b')
  for(let i=0;i<23000;i++)oval(R(mapWidth)-west,R(mapHeight),8+R(32),4+R(17),pick(['#447b422d','#d8d96144','#f7d36423','#56946439']))
  for(let i=0;i<102000;i++)box(R(mapWidth)-west,R(mapHeight),1+R(4),1+R(2),pick(['#ebdd7677','#69924377','#50743c4d','#fcf39e52']))
  for(let i=0;i<530;i++)field(R(mapWidth)-west,R(mapHeight),27,13,26)
  stamp(valleyLand,0,0)
  // The northern shore of Barry’s Pond meets the original water at the bridge.
  for(let x=0;x<1650;x++){
   const top=x<660?294+Math.round(Math.sin(x*.02)*12):x<1180?295:283
   const bottom=x<1570?870:Math.round(870-(x-1570)*5.3)
   c.drawImage(land,x,top,1,bottom-top,x-west,top+south,1,bottom-top)
  }
  for(let x=640;x<910;x++){
   for(let y=935;y<986;y++){
    if(lakeRadius(x,y)>.96||!water(x+west,y-south))continue
    c.globalAlpha=cap((y-935)/28,0,1)
    box(x,y,1,1,'#53abae')
    if(!R(81))box(x,y,6,1,'#bce3b8')
   }
  }
  c.globalAlpha=1
  lakeArt(c,772,866,197,123)
  for(const [j,points] of [bend,fork].entries()){
   const r=j?16:25
   for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[a,b]=points[i],l=dist(x,y,a,b)
    for(let t=0;t<=l;t+=1){
     const u=Math.round(x+(a-x)*t/l),v=Math.round(y+(b-y)*t/l)
     oval(u,v,r+R(3),r+R(3),'#e9b978')
     for(let k=-r;k<=r;k++)trailWeight.fill(11,idx(u-r,v+k),idx(u+r,v+k))
    }
    for(let t=0;t<l*10;t++){
     const a1=rand(),off=(rand()-.5)*r*2
     box(x+(a-x)*a1+(b-y)*off/l,y+(b-y)*a1-(a-x)*off/l,1+R(4),1,pick(['#ffe7a5','#cd9052','#f6cd83']))
    }
   }
  }
  for(let i=valleyLayers.length-1;i>=0;i--){
   const {x,y}=valleyLayers[i]
   if(y>=1000&&x<1200||x===15&&y>886)valleyLayers.splice(i,1)
  }
  for(const o of props){
   if(o.x>1636||o.y<298||o.y>863)continue
   const x=o.x-west,y=o.y+south
   if(o.img.width===50&&o.img.height===40||o.x>1550&&o.y>501||x>70&&x<251&&y<1168&&o.kind!=null)continue
   valleyLayers.push({...o,x,y})
   if(o.img.height===72)valleyLamps.push([x,y-50])
  }
  for(let x=-644;x<0;x+=51)for(let y=64;y<995;y+=74)bankTree(x+R(35),y+R(37))
  for(let x=1185;x<2275;x+=53)for(let y=1017;y<1660;y+=66)bankTree(x+R(29),y+R(32))
  for(let x=970;x<1200;x+=44)for(let y=1190;y<1620;y+=61)bankTree(x+R(26),y+R(31))
  for(let x=0;x<528;x+=46)if(x<61||x>240)bankTree(x,980+R(43))
 })
 const oldMask=valleyMask
 valleyMask=new Uint8Array(mapWidth*mapHeight).fill(1)
 for(let y=0;y<valleyH;y++)valleyMask.set(oldMask.subarray(y*valleyW,(y+1)*valleyW),idx(0,y))
 for(let y=963;y<1480;y++)for(let x=-598;x<1220;x++){
  const u=x+west,v=y-south
  if(x<68&&y<1070||u<527&&v>702||x>935&&y>1185||x>1165&&y>1000)continue
  if(x<990&&water(u,v)&&(v<391||v>425))continue
  valleyMask[idx(x,y)]=0
  if(x<949&&Math.abs(ry(u)-v)<31)trailWeight[idx(x,y)]=Math.abs(ry(u)-v)<10?10:12
 }
 for(const [a,b,w,h] of solids){
  if(w===7&&h===6||a>1630||b<295||b>863||a>1550&&b>500||w===21&&a+w/2-west>70&&a+w/2-west<251&&b+11+south<1168)continue
  for(let y=Math.ceil(b);y<=b+h+3;y++)valleyMask.fill(1,idx(Math.floor(a)-4-west,y+south),idx(Math.ceil(a+w)+5-west,y+south))
 }
 valleyLayers.sort((a,b)=>a.y-b.y)
}
const hamlet={
 home:[1740,448,'초록지붕집'],barry:[1140,301,'과수원 비탈집'],school:[320,305,'에이번리 학교'],
 church:[295,746,'마을 교회'],rachel:[1110,708,'린드 부인 댁'],store:[692,490,'잡화점'],
 farm:[2000,406,'농장 입구'],wharf:[771,727,'반짝이는 호수'],wood:[1280,411,'전나무 숲'],
 birch:[770,282,'자작나무 길'],spring:[816,479,'나무요정의 샘'],willow:[1000,437,'버드나무 둠벙'],
 bridge:[1410,485,'연인의 오솔길'],hollow:[1350,777,'린드 골짜기'],meadow:[1896,784,'토끼풀 언덕'],
 square:[565,592,'에이번리 광장'],station:roadPoint(302,638,'브라이트 리버 역'),post:[437,504,'우체국'],forge:[138,562,'대장간'],
 hotel:roadPoint(671,624,'호텔 마당'),avenue:roadPoint(1038,446,'기쁨의 하얀 길'),
 newbridge:roadPoint(1236,406,'뉴브리지'),lakeBridge:roadPoint(1440,406,'호수의 나무다리')
}
const valleyRoads=[
 [[116,954],[173,893],[295,830],[430,768],[514,655],[565,592],[700,565],[881,600],[970,689],[1110,766],[1260,777],[1452,777],[1520,728],[1585,635],[1580,554],[1648,502],[1740,493],[1890,496],[2000,455],[2070,471]],
 [[1739,432],[1740,492],[1850,530],[1915,614],[1880,710],[1805,758],[1680,689],[1585,635]],
 [[2000,455],[2000,396]],[[1110,766],[1110,701]],[[295,830],[295,738]],[[692,565],[692,483]],
 [[1648,502],[1510,485],[1342,485],[1280,411],[1210,359],[1140,350],[1140,294]],
 [[1342,485],[1190,507],[1067,472],[1000,437],[965,353],[887,300],[770,282],[641,268],[552,311],[496,374],[411,351],[320,365],[320,299]],
 [[1140,350],[1053,373],[965,353]],[[320,365],[259,427],[339,533],[446,604],[565,592]],
 [[771,727],[761,667],[698,565]],[[565,592],[538,464],[496,374]],[[881,600],[1000,541],[1000,437]],
 [[420,502],[405,575]],[[138,557],[209,571],[255,558],[339,533]],[[119,372],[176,393],[259,427]],[[930,548],[940,561],[1000,541]],
 [[430,768],[537,805],[593,750],[667,699],[771,727],[873,721],[970,689]],
 [[1740,493],[1760,590],[1751,653],[1805,758],[1923,834],[2000,844]]
]
const aspenBrook=y=>1390+Math.sin(y*.015)*38+.15*(500-y)
const riverBridges=[485,777]
const lakeRadius=(x,y)=>((x-772)/203)**2+((y-866)/128)**2
const pondRadius=(x,y)=>((x-857)/88)**2+((y-414)/55)**2
function valleyWater(x,y){
 const creek=Math.abs(x-aspenBrook(y))
 return (creek<29&&!riverBridges.some(v=>Math.abs(y-v)<26))||lakeRadius(x,y)<1||pondRadius(x,y)<1
}
const valleyLayers=[],valleyLamps=[],valleyBlocks=[],valleyTiles=new Map()
let valleyLand=null,valleyMask=null,trailWeight=null
function villageGround(){
 if(valleyLand)return
 const keep=seed;seed=8058
 const atlas=(i,size)=>{
  const key=i+':'+size
  if(valleyTiles.has(key))return valleyTiles.get(key)
  const id=i<6?'townHomes':'townThings',img=$(id),n=i-6
  const w=img.naturalWidth/3,h=img.naturalHeight/3
  const rect=[[13,13,496,470],[522,28,490,455],[12,521,501,496],[550,488,441,531],[10,1070,500,428],[528,1042,478,457]][i]||[n%3*w+2,Math.floor(n/3)*h+2,w-4,h-4]
  const tile=cutArt(id,rect,Math.round(size*rect[2]/rect[3]),size)
  valleyTiles.set(key,tile);return tile
 }
 const layer=(x,y,img,depth=0,small=false)=>{
  const w=img.width,h=img.height
  const o={x,y,img,small,ax:Math.round(w/2),ay:h}
  valleyLayers.push(o)
  if(depth)valleyBlocks.push([x-w*.46,y-depth,x+w*.46,y-1])
  oval(x+5,y-(small&&x===818?27:3),w*.45,Math.max(4,w*.06),'#33412c47')
 }
 valleyLand=make(valleyW,valleyH,0,0,()=>{
  const w=valleyW,h=valleyH
  box(0,0,w,h,'#a2b85b')
  for(let i=0;i<13800;i++)oval(R(w),R(h),6+R(40),3+R(21),pick(['#447b422d','#d8d96144','#f7d36423','#56946439']))
  for(let i=0;i<120000;i++)box(R(w),R(h),1+R(5),1+R(2),pick(['#ebdd7677','#69924377','#50743c4d','#fcf39e52']))
  for(let i=0;i<580;i++)field(R(w),R(h),12+R(34),5+R(9),10+R(23))
  trailWeight=new Uint8Array(w*h).fill(25)
  const ink=(path,width,color)=>{
   c.beginPath();c.lineJoin=c.lineCap='round';c.lineWidth=width;c.strokeStyle=color
   path.forEach(([x,y])=>c.lineTo(x,y));c.stroke()
  }
  for(const [i,path] of valleyRoads.entries()){
   const r=i===0?36:i===6?21:24
   ink(path,r*2+12,'#c3bd6588');ink(path,r*2+3,'#d5ac6f');ink(path,r*2,'#e5b576')
   for(let j=1;j<path.length;j++){
    const [x,y]=path[j-1],[a,b]=path[j]
    const l=dist(x,y,a,b)
    for(let k=0;k<=l;k+=3){
     const u=Math.round(x+(a-x)*k/l),v=Math.round(y+(b-y)*k/l)
     for(let z=-r;z<=r;z++){
      const span=Math.round(Math.sqrt(r*r-z*z))
      trailWeight.fill(12,(v+z)*w+u-span,(v+z)*w+u+span)
     }
     for(let z=-9;z<=9;z++)trailWeight.fill(10,(v+z)*w+u-9,(v+z)*w+u+9)
    }
    for(let k=0;k<l*10;k++){
     const p=rand(),offset=(rand()-.5)*r*2.23
     const u=x+(a-x)*p+(y-b)*offset/l,v=y+(b-y)*p+(a-x)*offset/l
     box(u,v,1+R(5),1+R(2),pick(['#edcb87','#ffdc9b92','#c2835e7a','#f5c481']))
     if(Math.abs(offset)>r*.99&&!R(11))flower(u,v,pick(['#fffcd8','#ffdc56','#ffd5b6']))
    }
   }
  }
  for(let k=0;k<85000;k++){
   const x=R(w),y=R(h)
   if(trailWeight[y*w+x]!==25)box(x,y,2+R(4),1+R(2),pick(['#ffdc94aa','#c577527a','#eecc92']))
  }
  for(let y=0;y<h;y++){
   let x=aspenBrook(y)
   box(x-33,y,66,1,'#7b9850');box(x-30,y,60,1,'#cbba73')
   box(x-27,y,54,1,'#83bc99');box(x-22+R(5),y,41,1,'#459193')
   box(x-24+R(37),y,3+R(9),1,'#dff1bd88')
   if(!R(6))field(x+(R(2)?36:-36),y,7,6,6)
  }
  for(const [x,y,rx,ry] of [[772,866,203,128],[857,414,88,55]]){
   for(const [d,k] of [[7,'#75964c'],[3,'#cabc7b'],[0,'#79b995'],[-6,'#549e99'],[-19,'#448b93']])oval(x,y,rx+d,ry+d,k)
   for(let j=0;j<rx*3;j++){
    const u=R(rx*2)-rx,v=R(ry*2)-ry
    if((u/rx)**2+(v/ry)**2<.93)box(x+u,y+v,3+R(13),1,pick(['#aff0d988','#224f6855','#fbedb590']))
   }
   for(let j=0;j<33;j++){
    const t=rand()*pi*2,a=x+Math.cos(t)*(rx-9-R(15)),b=y+Math.sin(t)*(ry-7-R(10))
    oval(a,b,6,3,'#466f42');oval(a,b-1,5,2,'#9eb848')
    if(!R(3))flower(a,b-4,'#ffb3ce')
   }
  }
  for(const y of riverBridges){
   const x=Math.round(aspenBrook(y))
   const bridge=cutArt('marketSprites',[516,1182,496,249],162,93)
   stamp(bridge,x-81,y-48)
  }
  for(const [x,y,w,h,rect,depth] of [
    [413,494,134,142,[33,10,469,491],87],[138,555,141,115,[8,580,500,413],58],
    [117,355,140,117,[517,76,498,425],65],[912,552,121,137,[537,526,455,490],84],
    [603,705,70,66,[16,1071,477,454],0]
   ]){layer(x,y,cutArt('marketSprites',rect,w,h),depth,!depth);valleyLayers.at(-1).house34=!!depth}
  const rail=props.find(o=>o.img.height===29&&o.img.width>155)
  for(const key of ['home','rachel','barry','school','church','store']){
   const [x,y]=hamlet[key],i=Object.keys(hamlet).indexOf(key)
   const size=[211,180,185,207,164,168][i]
   for(let j=-1;j<=1;j+=2){
    field(x+93*j,y-3,42,13,109)
    if(rail&&i!==5)c.drawImage(rail.img,x+(j===1?114:-194),y-30,80,23)
   }
   layer(x,y-10,atlas(i,size),size*.61);valleyLayers.at(-1).house34=true
  }
  const woods=props.filter(p=>p.kind!=null)
  function treeAt(x,y,i){
   const img=i===-1?pick(woods).img:atlas(i,pick([112,128,148,158]))
   layer(x,y,img);valleyLayers.at(-1).foliage=i
  }
  for(let x=0;x<w;x+=52){treeAt(x,106+R(60),7);treeAt(x+20,1024+R(65),-1)}
  for(let y=170;y<1050;y+=69){treeAt(15,y,-1);treeAt(2170,y,7)}
  for(const [x,y,n,kind] of [[122,178,7,7],[436,158,6,7],[478,252,4,-1],[736,157,5,6],[879,195,3,6],[756,365,2,6],[1010,444,1,6],[1170,144,5,-1],[1312,278,6,7],[1250,322,3,7],[1202,451,2,7],[1512,362,5,7],[1800,198,5,-1],[2004,241,4,-1],[1692,816,5,-1],[2023,701,5,-1],[1976,948,6,7],[1215,947,6,7],[470,957,5,-1],[100,666,3,-1],[427,394,2,-1],[1117,593,2,-1],[586,720,2,6],[1602,930,5,7]]){
   for(let j=0;j<n;j++)treeAt(x+(j%3-1)*53+R(18),y+Math.floor(j/3)*35+R(19),kind)
  }
  for(const [x,y] of [[649,389],[940,364],[542,932],[991,837],[1507,643],[1667,353],[1877,401],[1960,610],[1255,641],[173,801],[191,416],[1095,504]])treeAt(x,y,8)
  for(const [x,y] of [[1640,477],[1867,465],[1481,449],[1359,446],[1045,746],[600,539],[386,559],[835,564],[356,330],[387,796],[757,678],[1301,743],[1195,328],[1965,424]]){
   layer(x,y,atlas(10,91));valleyLamps.push([x+8,y-73])
  }
  for(const [x,y,i,size] of [[503,362,14,52],[818,799,13,106],[489,572,12,78],[873,674,11,70],[605,637,11,64],[1850,746,11,66],[1623,556,9,54],[1180,751,9,54],[562,415,9,55],[1506,541,9,50],[2000,394,9,74],[148,874,9,62]])layer(x,y,atlas(i,size),0,true)
 })
 valleyLayers.sort((a,b)=>a.y-b.y)
 valleyMask=new Uint8Array(valleyW*valleyH)
 for(let y=0;y<valleyH;y++)for(let x=0;x<valleyW;x++){
  if(x<68||x>2132||y<163||y>962||valleyWater(x,y))valleyMask[y*valleyW+x]=1
 }
 for(const [a,b,x,y] of valleyBlocks)for(let j=Math.floor(b);j<=y;j++)valleyMask.fill(1,j*valleyW+Math.floor(a),j*valleyW+Math.ceil(x))
 southRoad()
 seed=keep
}
function townClear(x,y){
 if(!valleyMask)villageGround()
 return x>-west&&y>0&&x<valleyW&&y<mapHeight&&!valleyMask[Math.round(y)*mapWidth+Math.round(x)+west]
}

// A* favours the red roads on long walks. Direct input can still cross meadows.
function navigateTown(tx,ty,startX=s.x,startY=s.y,passable=townClear){
 villageGround()
 const stride=mapWidth/8,n=stride*(mapHeight/8),index=(x,y)=>Math.round(y/8)*stride+Math.round((x+west)/8)
 const root=index(startX,startY),cost=new Float64Array(n).fill(Infinity),from=new Int32Array(n).fill(-1)
 const heap=[],visited=new Uint8Array(n)
 function push(v,score){
  let i=heap.length
  while(i>0){
   const up=(i-1)>>1
   if(heap[up][0]<=score)break
   heap[i]=heap[up];i=up
  }
  heap[i]=[score,v]
 }
 function pop(){
  const v=heap[0][1],last=heap.pop()
  if(heap.length){
   let i=0
   while(i*2+1<heap.length){
    let j=i*2+1
    if(j+1<heap.length&&heap[j+1][0]<heap[j][0])j++
    if(last[0]<=heap[j][0])break
    heap[i]=heap[j];i=j
   }
   heap[i]=last
  }
  return v
 }
 let best=root,gap=Infinity
 cost[root]=0;push(root,0)
 const dirs=[1,-1,stride,-stride,stride+1,stride-1,1-stride,-1-stride]
 while(heap.length){
  const u=pop()
  if(visited[u])continue
  visited[u]=1
  const x=(u%stride)*8-west,y=Math.floor(u/stride)*8,r=dist(x,y,tx,ty)
  if(r<gap){best=u;gap=r;if(r<=7)break}
  for(let k=0;k<8;k++){
   const v=u+dirs[k]
   if(visited[v])continue
   const a=(v%stride)*8-west,b=Math.floor(v/stride)*8
   if(!passable(a,b)||!passable((x+a)/2,(y+b)/2))continue
   const g=cost[u]+trailWeight[b*mapWidth+a+west]*(k<4?1:1.4143)
   if(g>=cost[v])continue
   cost[v]=g;from[v]=u;push(v,g+dist(a,b,tx,ty)*1.25)
  }
 }
 path=[]
 for(let v=best;v!==root;v=from[v])path.push([(v%stride)*8-west,Math.floor(v/stride)*8])
}
