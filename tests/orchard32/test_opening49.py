from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
out=Path(__file__).parent/'audit49'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--allow-file-access-from-files'])
 for w,h in [(390,844),(844,390)]:
  p=b.new_page(viewport=dict(width=w,height=h),has_touch=True,is_mobile=True)
  p.set_default_timeout(5000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto((Path.cwd()/'orchard32/week49.html').as_uri(),timeout=45000)
  E=p.evaluate
  def shot(n,delay=50):
   p.wait_for_timeout(delay)
   p.screenshot(path=str(out/(sys.argv[1]+str(w)+n+'.png')))
   print(n,E('document.body.innerText')[:80],errors[:1])
  def tap(id):p.locator('#'+id).tap()
  shot('start',450)
  tap('go');shot('film',260)
  tap('filmMenu');shot('tray')
  tap('filmMenu')
  for i in range(3):tap('talk')
  shot('cut',150);shot('kitchen',750)
  if E('talk.hidden'):tap('go')
  for i in range(2):tap('talk')
  shot('plates')
  if E('talk.hidden'):tap('go')
  for i in range(9):tap('talk')
  shot('transfer',120);shot('station',850)
  E("""()=>{while(!talk.hidden)more();s.stage=2;s.x=1038;s.y=446;update();act()
   while(!$('thought').open&&dialogue.length)more()}""")
  shot('options',800)
  p.locator('#options button').first.tap()
  shot('answer',180)
  assert not errors and E('s.thoughts.flowers===0 && s.stage===3')
  p.close()
 b.close()
