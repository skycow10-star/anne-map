'use strict'
function unfoldTree(id){
 const box23=playBox,book=!id
 box23.classList.add('tree')
 const art=box23.querySelectorAll('.fairy')
 const w=wishState()
 art.forEach((image,i)=>{
  const key=id||keepsakes[i][0]
  const btn=image.parentNode
  if(!image.classList.contains('gameArt')){
   const mount=document.createElement('div')
   mount.className='locket'
   image.before(mount);mount.append(image)
   if(!w.memories[key]){
    image.classList.add('pencil')
    const j=keepsakes.indexOf(wishById[key])
    image.style.backgroundPosition=[0,49.1,100,0,46.6,99.6][j]+'% '+(j<3?0:100)+'%'
   }
   mount.insertAdjacentHTML('beforeend',knot23(key,i))
   if(book){
    btn.style.setProperty('--tilt',[-5,4,-3,3,-4,5][i]+'deg')
    btn.setAttribute('aria-label',wishById[key][1]+(w.memories[key]?' · 일기 읽기':thread(key)?' · '+shortHint(key):''))
   }
  }
 })
 const leaves=document.createElement('div')
 leaves.className='canopy'
 leaves.setAttribute('aria-hidden','true')
 let stars=''
 for(let i=0;i<37;i++){
  const pos=(i*31+7)%97
  stars+='<i style="left:'+pos+'%;top:'+((i*43+5)%96)+'%;animation-delay:-'+(i%7)+'.3s;font-size:'+(i%4+1)*4+'px">'+(i%3?'·':'✧')+'</i>'
 }
 leaves.innerHTML=stars+twig23()+twig23()
 box23.prepend(leaves)
 if(book){
  const opts=get('springOpts')
  const buttons=opts.children
  buttons[6].firstChild.textContent='일기 펼치기'
  buttons[7].firstChild.textContent=w.quiet?'혼잣말 듣기':'조용히 걷기'
  box23.querySelector('p').textContent='내 작은 꿈들을 나뭇가지에 걸어 두었어.'
 }else if(box23.classList.contains('wishdetail')){
  const headline=box23.querySelector('h2')
  const title=document.createElement('small')
  title.textContent=w.memories[id]?'✧　꿈이 이루어진 날　✧':'✧　앤의 작은 소망　✧'
  title.className='preface'
  headline.before(title)
 }
}
function twig23(){
 let buds=''
 for(let i=0;i<18;i++){
  const x=11+i*14,y=44+x*.49-x*x*.0034
  buds+='<g transform="translate('+x+' '+y+') rotate('+(i%2?-37:36)+')"><path d="M0 0Q9 -18 24 -14Q20 -1 0 0Z" fill="'+['#758b68','#a8b884','#62907a'][i%3]+'"/><path d="M0 1L19 -11" stroke="#e1d6a3" fill="none"/></g>'
  if(i%3===1){
   buds+='<g transform="translate('+x+' '+y+') scale('+(i%2?1:.72)+')">'+[0,72,144,216,288].map(a=>'<path d="M0 0Q-12 -12 -4 -16Q0 -18 0 -14Q5 -19 7 -14Q11 -7 0 0Z" fill="'+(i%2?'#ffe2d5':'#fff4d9')+'" transform="rotate('+a+')" stroke="#da987a" stroke-width=".7"/>').join('')+'<circle r="3.6" fill="#e5a443"/></g>'
  }
 }
 return '<svg viewBox="0 0 270 110"><path d="M-10 39Q135 115 260 -60" fill="none" stroke="#885542" stroke-width="6"/><path d="M-10 36Q135 112 260 -63" fill="none" stroke="#deb783" stroke-width="2"/>'+buds+'</svg>'
}
function knot23(key,i){
 const painted=wishState().memories[key],tied=wishState().chosen===key||thread(key)
 const ink=painted?'#d18c36':tied?'#bb3d50':['#b95057','#719a92','#e2a25a','#cb7677','#789572','#aa86a4'][i]
 return '<svg class="bow" viewBox="-46 -25 92 60" aria-hidden="true">'+[1,-1].map(d=>'<g transform="scale('+d+' 1)" fill="'+ink+'" stroke="#773d36" stroke-width=".8"><path d="M0 0 Q9 2 15 15 Q22 23 33 23 L23 27 L24 33 Q10 28 7 17Z"/><path d="M0 0 Q23 -23 32 -16Q37 -10 31 3Q27 13 0 3Z"/><path d="M6 0Q22 -12 28 -12 M6 3Q14 6 24 4 M5 6L14 20" fill="none" stroke="#fff0cf" stroke-opacity=".68" stroke-width="1.6"/></g>').join('')+'<rect x="-6" y="-6" width="12" height="13" rx="4" stroke="#853a32" fill="'+ink+'"/><path stroke="#fff7de" stroke-width="2" d="M-3 -4L-3 3"/></svg>'
}
