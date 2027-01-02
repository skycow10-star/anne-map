const bloomNames49=['흰 꽃','금빛 꽃','분홍 꽃']
function bloom49(k){
 const [fill,edge,n]=[['#fffdf3','#af9360',11],['#ffce56','#bd6c23',8],['#f6a7a1','#b65b56',5]][k]
 let petals=''
 for(let i=0;i<n;i++){
  const d=k===2?'M0 0Q-16-17-4-20L0-17Q7-25 9-15Q11-8 0 0':'M0 0Q-10-22 0-20Q8-18 0 0'
  petals+='<g transform="rotate('+360*i/n+') scale(1 '+(1-i%3*.05)+')"><path d="'+d+'" fill="'+fill+'"/><path d="M0-3L-1-14" opacity=".45"/></g>'
 }
 return '<svg viewBox="-26 -24 52 56" aria-hidden="true"><path fill="#758859" d="M0 4Q1 28 21 27Q14 15 3 19L1 15Q-18 13-22 25Q-10 26 0 17L-4 32Z"/><g stroke="'+edge+'" stroke-width=".75">'+petals+'</g><circle r="6" fill="#b4702d"/><circle r="4" fill="#f3b745"/><path stroke="#fff0ae" stroke-width="2" d="M-3-1h2m2-2h1M0 2h2"/></svg>'
}
function pressedStrip(seq){
 const strip=document.createElement('div')
 strip.className='flowerStrip keepsake49'
 strip.setAttribute('role','img')
 strip.setAttribute('aria-label','꽃 책갈피 · '+seq.map(k=>bloomNames49[k]).join(', '))
 for(let i=0;i<3;i++){
  const bud=document.createElement('span')
  if(seq[i]!=null)bud.innerHTML=bloom49(seq[i])
  strip.append(bud)
 }
 return strip
}
function pressFlowers(){
 const a=spring(),seq=[],stock=a.pressStock.slice()
 springPanel('책갈피에 담은 봄','세 송이를 골라 나란히 눌러 볼까?',[])
 const opts=get('springOpts')
 opts.className='pressOpts'
 function refresh(){
  opts.replaceChildren(pressedStrip(seq))
  const button=(name,fn,disabled)=>{
   const b=document.createElement('button');b.textContent=name;b.disabled=disabled;b.onclick=fn;opts.append(b)
   return b
  }
  stock.forEach((n,i)=>{
   const b=button(bloomNames49[i]+' · '+n,()=>{stock[i]--;seq.push(i);refresh()},!n||seq.length===3)
   b.insertAdjacentHTML('afterbegin',bloom49(i))
  })
  button('한 송이 빼기',()=>{stock[seq.pop()]++;refresh()},!seq.length)
  button('수첩에 끼우기',()=>{
   a.bookmark=seq.slice();save();playBox.close()
   speak([['앤',seq[1]===1?'한가운데에 햇살을 한 방울 숨겨 뒀어. 비 오는 날에 펼쳐 봐야지!':seq[1]===2?'이 분홍빛은 꼭 누가 내 이름을 다정하게 불러 줄 때의 기분 같아.':'이 책을 펼치면 언제라도 이 나무 아래로 돌아올 수 있을 거야.']])
  },seq.length!==3)
 }
 refresh()
}
