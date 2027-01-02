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
 p.keyboard.down('ArrowRight')
 p.wait_for_timeout(2950)
 p.keyboard.up('ArrowRight')
 snap('ride49')
 assert E('s.x>735 && s.ride49.i>0 && talk.hidden && !chatter49.hidden')
 p.locator('#walk').tap()
 p.wait_for_timeout(300)
 assert E('!!s.parked && chatter49.hidden')
 E("""()=>{stop();delete s.parked;Object.assign(s,{stage:4,x:1395,y:406,thoughts:{lake:0}});bridge49();resize();update();draw();save()}""")
 p.reload()
 snap('pond49')
 p.locator('#map').tap()
 p.wait_for_timeout(250)
 p.locator('#chart').screenshot(path=str(out/'chart49.png'))
 E("journal.close()")
 p.set_viewport_size(dict(width=844,height=390))
 snap('landscape49')
 assert E("""()=>{const r=chatter49.getBoundingClientRect()
  return r.left>=0&&r.right<=innerWidth&&r.top>0&&r.bottom<=innerHeight}""")
 p.set_viewport_size(dict(width=390,height=844))
 p.wait_for_timeout(300)
 p.keyboard.down('ArrowRight')
 print('steer',E("""()=>{for(let i=0;i<530&&focus!==events[4];i++)move(.04);return [s.x,s.y,focus?.[2]]}"""))
 p.keyboard.up('ArrowRight')
 snap('house49')
 assert E('focus===events[4]')
 p.reload()
 E("""()=>{s.x=784+yardX;s.y=1086+yardY;update();navigate(...events[4])}""")
 assert E('path.length>100')
 for x in [1120,1350,1605]:
  E("""x=>{for(let i=0;i<600&&path.length&&s.x-yardX<x;i++){move(.04);rideTick49(.04)}stop();update()}""",x)
  snap('road'+str(x))
  assert E('s.x-yardX>= '+str(x))
  E("()=>navigate(...events[4])")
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
