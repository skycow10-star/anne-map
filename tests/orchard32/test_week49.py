from pathlib import Path
base=Path(__file__).with_name('test_week48.py').read_text('utf8').replace('week48.html','week49.html').replace('audit48','audit49')
start,rest=base.split('wait(400);ui()')
exec(start)
out=out/mode
out.mkdir(exist_ok=True)
wait(500)
def capture(name):
 wait(260)
 p.screenshot(path=str(out/(name+'.png')))
 print(name,E('document.body.innerText')[:115],errors[:1])
capture('intro')
seen=set()
for step in range(440):
 if errors:raise Exception(errors[:2])
 state=E("[s.intro,s.stage,s.home,s.coast?.index,s.newHome,!!s.week].join('/')")
 if state.endswith('true'):break
 if state not in seen:
  seen.add(state);print(state,flush=True)
  if state.startswith('-1/0/'):capture('station')
  if state.endswith('/5/false'):capture('arrival')
  if state.endswith('/9/false'):
   wait(500);capture('bag')
   p.reload();wait(400)
   assert E('s.newHome===9&&!farmReady()')
 if state.endswith('/9/false') and E('talk.hidden'):
  x,y=E('[(307-camX)*innerWidth/vw,(180-camY)*innerHeight/vh]')
  assert 0<x<390 and 0<y<844
  p.touchscreen.tap(x,y)
  wait(2200)
  capture('unpack')
  assert E('!talk.hidden')
 action=E("""()=>{
  if(s.returnTo||farmReady()||gateHere())throw Error('early unlock')
  if($('thought').open){$('options').children[CHOICE].click();return 'thought'}
  if(riding()||arriving49()&&talk.hidden){
   for(let i=0;i<1200&&talk.hidden&&!$('thought').open&&(riding()||arriving49());i++)move(.05)
   return 'journey'
  }
  if(memories.open){
   const words=['볼링브로크','토머스 가족','해먼드 가족','호프턴 고아원']
   words.forEach((t,i)=>{$('souvenirs').children[i].click();Array.from($('cards').children).find(b=>b.textContent===t).click()})
   $('bindStory').click();return 'memories'
  }
  if(dishes.open){washed(true);return 'dishes'}
  if(!talk.hidden)return 'talk'
  if(s.coast&&s.coast.pos<s.coast.index){
   if(!rolling)$('go').click()
   for(let i=0;i<150;i++)move(.05)
  }
  if(opening()||s.coast)$('go').click();else approach(objective())
  for(let i=0;i<800&&(path.length||pending)&&talk.hidden;i++)move(.05)
  return 'walk'
 }""".replace('CHOICE',str(int(mode=='first'))))
 if action=='talk':
  if state.endswith('/9/false'):p.locator('#talk').tap()
  else:E("$('talk').click()")
  if state.endswith('/9/false') and E('document.body.inert'):
   p.wait_for_function("document.readyState==='complete' && typeof s!=='undefined' && !!s.week && !talk.hidden",timeout=20000)
   break
 wait(25)
 if step%25==24:ui()
wait(500);capture('morning')
assert E('s.week&&!s.week.started&&s.settled&&s.watched.length===8&&life().day===1&&s.novel.done===8')
p.reload();wait(720)
p.touchscreen.tap(150,460);wait(450)
capture('prayer')
assert ('호수' if mode=='first' else '꽃길') in E('document.body.innerText')
lines()
assert E('s.week.started&&s.week.spent===0')
exec(rest)
