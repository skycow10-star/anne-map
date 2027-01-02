from pathlib import Path
from playwright.sync_api import sync_playwright

out=Path(__file__).parent/'audit49'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
 p=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path.cwd()/'orchard32/week49.html').as_uri())
 E=p.evaluate
 def snap(name):
  p.wait_for_timeout(380)
  p.screenshot(path=str(out/(name+'.png')))
  print(name,E('[s.stage,s.x,s.y,chatter49.innerText,focus?.[2]]'),errors[:2])
 E("""()=>{Object.assign(s,{intro:-1,stage:2,x:670,y:654,face:1});resize();update();draw()}""")
 snap('hotel49')
 p.wait_for_function("s.x>705 && s.ride49.i>0",timeout=15000)
 snap('ride49')
 assert E("talk.hidden&&!chatter49.hidden&&go.hidden&&$('walk').hidden")
 p.locator('#map').tap()
 p.wait_for_timeout(300)
 before=E('s.ride49.time')
 p.wait_for_timeout(300)
 assert E('s.ride49.time')==before
 E('journal.close()')
 for stage,choice in [(2,'flowers'),(3,'lake')]:
  E("""()=>{for(let i=0;i<1200&&!$('thought').open;i++)move(.05)}""")
  snap(choice)
  assert E("s.stage===%d&&$('thought').open"%stage)
  p.reload()
  p.wait_for_function("$('thought').open",timeout=6000)
  p.locator('#options button').last.tap()
  p.wait_for_timeout(350)
  assert E("s.thoughts.%s===1&&s.stage===%d"%(choice,stage+1))
 p.set_viewport_size(dict(width=844,height=390))
 snap('landscape49')
 E("()=>{for(let i=0;i<240;i++)move(.05);save()}")
 snap('hill49')
 p.reload()
 E("()=>{for(let i=0;i<900&&riding();i++)move(.05)}")
 snap('house49')
 for stage in [5,6]:
  E("""n=>{stop();Object.assign(s,{stage:n,home:0,room:0,x:1918,y:639});save()}""",stage)
  p.reload()
  p.wait_for_function("s.room===1&&!talk.hidden&&s.home===1",timeout=25000)
  snap('kitchen'+str(stage))
 E("""()=>{stop();localStorage.setItem(key,JSON.stringify(weekMorning49(s)));leaving49=true}""")
 p.reload()
 E("""()=>{while(!talk.hidden)more();enterTown('home')}""")
 for target in ['station','home']:
  visits=E("""dest=>{
   const hits=new Set()
   navigateTown(...hamlet[dest].slice(0,2))
   for(let i=0;i<2000&&path.length;i++){
    move(.05)
    for(const k of ['home','rachel','lakeBridge','newbridge','avenue','hotel','station'])
     if(dist(s.x,s.y,...hamlet[k])<(k==='rachel'?125:90))hits.add(k)
   }
   return [...hits]
  }""",target)
  print(visits,errors)
  order=['home','rachel','lakeBridge','newbridge','avenue','hotel','station']
  assert visits==(order if target=='station' else order[::-1])
 assert not errors,errors
 b.close()
