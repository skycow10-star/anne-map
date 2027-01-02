from pathlib import Path

root = Path(__file__).resolve().parents[2] / 'orchard32'
page = (root/'week48.html').read_text('utf8')
head, rest = page.split("const key='orchard.week.480'")
_, week = rest.split('</script><link rel="stylesheet" href="week.css',1)
game = (root/'game.js').read_text('utf8')
game = 'const fresh='+game.split(',fresh=',1)[1]
game = game[:game.index('let s=fresh()')] + (root/'bridge49.js').read_text('utf8')+'\n'+game[game.index('// Earlier builds'):]
game = game.replace('function save(){','function save(){\n if(leaving49)return')
game = game.replace('innerWidth/282,innerHeight/295','innerWidth/(s.week?282:240),innerHeight/295')
home = (root/'home.js').read_text('utf8')
home = home.replace("trackCamera('room'+s.room,x,y)", """if(bed&&s.newHome===9&&!s.settled&&vw<400)
  x=Math.min(400-vw,Math.max(x,Math.min(s.x-32,329-vw)))
 trackCamera('room'+s.room,x,y)""")
home = home.replace('if(s.settled)showFurnishings(bed)','if(bed&&s.newHome>=8&&!s.settled)drawCase49()\n if(s.settled)showFurnishings(bed)')
head = head.replace('<script src="home.js"></script>', '<script>'+home+'</script>')
head = head.replace('src="valley.js"', 'src="valley.js?v=491"')
story = (root/'story.js').read_text('utf8')
story = story[:story.index('  const x=Math.round(vw*.31')]+'  windowRoad49(travel,cy)\n'+story[story.index('  for(const a of [0,vw-13]'):]
head = head.replace('<script src="story.js"></script>', '<script>'+story+'</script>')
game = game.replace('const events=[',(root/'route49.js').read_text('utf8')+'\nconst events=[')
head = head.replace('</style><title>',(root/'carriage49.css').read_text('utf8')+'</style><title>')
game = game.replace('const riding=()', (root/'carriage49.js').read_text('utf8')+'\nconst riding=()')
game = game.replace('speak(events[n][3],()=>{','speak(riding()?arrive49():events[n][3],()=>{')
game = game.replace('score(dt);greetTick(dt);','rideTick49(dt);score(dt);greetTick(dt);')
game = game.replace('if(salute.hidden)museTick(dt);thoughtTick(dt)', 'if(chatter49.hidden){if(salute.hidden)museTick(dt);thoughtTick(dt)}else{hush();thoughtNote.hidden=true}')
game = game.replace("if(n===3)toast('반짝이는", "if(n===3)bridge49()\n if(n===3)toast('반짝이는")
game = game.replace("label('place',x<535", "label('place',s.stage>=4?laneName49():x<535")
game = game.replace('if(x<58||', 'if(s.stage>=4)return laneClear49(x,y,ride)\n if(x>1590||x<58||')
game = game.replace('if(inTown())return navigateTown(tx,ty)', '''if(inTown())return navigateTown(tx,ty)
 if(s.stage>=4&&!s.coast&&!s.room&&!s.returnTo&&!s.quest)return laneNavigate49(tx,ty)''')
game = game.replace('if(riding()&&dx&&!dy)dy=', '''if(riding()&&s.stage===4&&dx&&!dy)[dx,dy]=laneSteer49(x,y,Math.sign(dx))
  else if(riding()&&dx&&!dy)dy=''')
game = game.replace('if(riding()){if(Math.abs(s.x-x)>.12)', 'if(riding()){if(Math.abs(s.x-x)>.12&&(s.stage!==4||Math.abs(s.x-x)>Math.abs(s.y-y)*.65))')
game = game.replace('const canDiscover=i=>i>=0','const canDiscover=i=>i>=0&&(s.stage<4||i>=2)')
game = game.replace('const riding=()', 'if(s.stage>=4)moveFinds49()\nconst riding=()')
game = game.replace('const foot=vh*(vh>vw?.57:.56)', 'const layers49=roadView49()\n if(s.stage<4){')
game = game[:game.index(" trackCamera('road',edgePan")] + game[game.index(' roadBreeze(0,0)'):]
game = game.replace(' if(path.length){let [x,y]=path[0]', ' }\n if(path.length){let [x,y]=path[0]')
game = game.replace('let visible=props.filter','let visible=layers49.filter').replace('for(const o of props)if(o.img.height===72','for(const o of layers)if(o.img.height===72').replace('function dusk(){','function dusk(layers){').replace('index===8)dusk()', 'index===8)dusk(layers49)')
game = game.replace('if(s.stage>=3&&s.x>820','if(s.stage===3&&s.x>820')
game = game[:game.index(' ctx.drawImage(land,0,0,620')] + game[game.index(" ctx.textAlign='center';ctx.font='bold 17px Book'"):]
a=game.index(' for(let i=0;i<events.length;i++){',game.index(' function dot('))
game=game[:a]+game[game.index(' if(s.coast&&!s.coast.returning){',a):]
a=game.index("  ctx.fillStyle='#203932';ctx.fillRect(298")
game=game[:a]+'  routeChart49(ctx,dot)\n'+game[game.index(" }\n $('route').textContent",a):]
game = game.replace('function update(){','function update(){baseUpdate();if(s.week)weekHud()}\nfunction baseUpdate(){')
game = game.replace('walkResidents(dt);tickPasture','walkResidents(dt);if(!diary().finished)tickPasture')
game = game.replace('update();if(s.stationIntro)', 'update();if(s.week)weekStart();else if(s.stationIntro)')
# Keep week-specific overrides inert during the journey, including the map and time controls.
page = head + game + """</script>
<script>if(!s.week)document.write('<template id="later49">')</script>
<link rel="stylesheet" href="week.css""" + week.replace('</html>','</template></html>')
page = page.replace('일주일 4.8','일주일 4.9').replace('앤　·　4.3','앤　·　4.9')
page = page.replace('4.8의 일주일만 다시 시작해요. 이전 버전의 기록은 남아요.', '첫날 아침으로 돌아가요. 역에서부터 가져온 기억은 남아요.')
page = page.replace('s=fresh();save();location.reload()', 's=weekMorning49(s);save();location.reload()')
a = page.index("speak([['매슈','그래, 앤. 이제 여기가")
page = page[:a]+"speak(welcome49(),()=>{w.started=true;save()})"+page[page.index('\n',a):]
page = page.replace('w.started=true\n  life().bag.twig=1','life().bag.twig=1')
page = page.replace("season=()=>({...baseSeason40()", """if(s.thoughts.prayer===1)hints40[1]='새들이 마실 물을 담을 작은 샘을 만들까? 냇가에서 돌을 찾고 우물에 들러야지.'
season=()=>({...baseSeason40()""")
a = page.index("['앤',w.pieces.flag?'나 혼자")
page = page[:a]+"picnicMemory49(w.pieces)"+page[page.index(',...(w.rose',a):]
page = page.replace('네가 누군지 알기도 전에 말이야!', '네 이름만 알던 때부터 꿈꾸던 자리야!')
page = page.replace('저 너머에 내 또래 여자아이가 산대.', '다이애나가 돌아왔을까?')
page = page.replace('let timer\n function progress(){',"""let timer
 try{
  const arrival=JSON.parse(localStorage.getItem('orchard.week.490'))?.week
  if(arrival&&!arrival.started){
   cover.style.background='#203b33'
   cover.querySelector('strong').textContent='큰 나무 아래'
   bar.hidden=true
   note.textContent='초록지붕집의 아침'
  }
 }catch{}
 function progress(){
  if(bar.hidden)return""")
page = page.replace("$('arrivalCover')?.remove()", """const curtain=$('arrivalCover')
 if(curtain?.querySelector('progress').hidden){
  curtain.id='morning49'
  curtain.style.cssText='position:fixed;inset:0;background:#203b33;z-index:1000;pointer-events:none'
  curtain.replaceChildren()
  curtain.animate([{opacity:1},{opacity:0}],450).onfinish=()=>curtain.remove()
 }else curtain?.remove()""").replace('if(!cover.isConnected)return',"if(!cover.isConnected||cover.id==='morning49')return")
for marker in ('if(leaving49)return', 'drawCase49()', 'if(s.week)weekStart()', 'speak(welcome49(),',
               'picnicMemory49(w.pieces)', 'if(bar.hidden)return\n', 's=weekMorning49(s);save()'):
    assert marker in page, marker
assert 'orchard.week.480' not in page
(root/'week49.html').write_text(page,'utf8')
