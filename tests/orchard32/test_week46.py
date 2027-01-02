from pathlib import Path
t=Path.cwd()/'tests/orchard32';d=Path.cwd()/'orchard32'
from playwright.sync_api import sync_playwright
pw=sync_playwright().start()
b=pw.chromium.launch(channel="chrome",args=['--allow-file-access-from-files'])
p=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
errors=[]
p.on('pageerror',lambda x:errors.append(x.stack[:400]))
p.on("console",lambda m:errors.append(m.text[:150]) if m.type=="error" else None)
p.goto((d/'week46.html').resolve().as_uri())
E=p.evaluate
def shot(name,js=''):
 if js:E('()=>{'+js+'}')
 p.wait_for_timeout(550)
 p.screenshot(path=str(t/(name+'.png')))
 print(name,errors[:2])
p.set_default_timeout(6000)
wait=p.wait_for_timeout
def lines():
 for i in range(24):
  if E('talk.hidden'):break
  p.touchscreen.tap(180,455);wait(100)
def pick(x):
 p.get_by_text(x,exact=True).filter(visible=True).first.tap();wait(190)
def walk():
 E("()=>{for(let k=0;k<2200&&(pending||path.length);k++)move(.04)}");wait(220)
def menu(x):
 p.locator('#wander').tap();pick(x);walk()
def ui():print(E("document.body.innerText")[:280],errors[:2])
wait(400);ui()
lines()
def dest(n):
 E('()=>goField('+str(n)+')');walk();wait(650)
def hit(x,y):
 a,b1=E(f"[({x}-camX)*innerWidth/vw,({y}-camY)*innerHeight/vh]")
 print('touch',round(a),round(b1));p.touchscreen.tap(a,b1);wait(140);walk();wait(580)
def status(): print(E('[s.x,s.y,focus?.[2],field44(),life().bag]'));ui()

def use(expr):
 E('()=>approach('+expr+')');walk();wait(460);lines()
def night():
 p.locator('#wander').tap()
 if E("diary().spent<3"):pick('하루 마치기')
 pick('아침까지 자기');wait(500);lines()
def report():
 assert not errors
 assert E("life().day!==1||diary().spent===2")
 print('DAY',E('[life().day,weather(life().day),diary().spent,s.novel.done,field44(),life().bag,life().done]'),errors[:1]);ui()

def story():
 if not E('!!s.quest'):
  if E('life().day===2'):menu('저녁으로');pick('이야기 이어가기')
  else:p.touchscreen.tap(44,40);wait(360);ui();p.get_by_text(E('story40[life().day]'),exact=True).filter(visible=True).last.tap()
  wait(450)
 result=E("""()=>{
  let moves=0,dialogs=0,picks=0
  const hit=(e)=>e.dispatchEvent(new MouseEvent("click",{bubbles:true}))
  {const n=s.quest.n
   if(!s.quest||s.quest.n!==n)throw Error('start '+n)
   let k=0
   while(s.quest?.n===n&&k++<70){
    if(s.quest.road){
     const dest=s.quest.road
     approach(hamlet[dest])
     for(let u=0;u<2000&&s.quest.road&&(pending||path.length);u++)move(.04)
     if(s.quest.road)throw Error('road '+[n,dest,s.x,s.y])
     moves++;continue
    }
    const a=episode(),t=questStop()
    if(!chapterClear(s.x,s.y))throw Error('spawn '+[n,s.quest.i,s.x,s.y])
    chapterDraw()
    approach(t);moves++
    let count=0
    while(talk.hidden&&!playBox.open&&!$('offer').open&&(pending||path.length)&&count++<1600)move(.04)
    if(a!==t){picks++;if(questStop()===t)throw Error('missed item '+[n,t,s.x,s.y]);continue}
    if($('offer').open)hit($('acts').firstChild)
    if(playBox.open&&playBox.querySelector(".pass"))hit(playBox.querySelector(".pass"))
    if(playBox.open){
     const words=a[6].split(';').slice(1)
     for(const word of words){
      const btn=[...get('springOpts').children].find(b=>b.firstChild.textContent===word)
      hit(btn)
     }
    }
    if(talk.hidden)throw Error('no talk '+[n,s.quest.i,t,s.x,s.y])
    while(!talk.hidden&&dialogs<1200){draw();more();dialogs++}
   }
   if(s.novel.done!==n||(n===38&&!playBox.open))throw Error('end '+n)
  
  }
  return {moves,dialogs,picks,done:s.novel.done,notes:s.novel.notes.length}
 }""")
 print(result,errors[:3])

 wait(1350);lines()
def bees():
 dest(4);hit(605,377);dest(3);hit(696,237);hit(715,164)
def hens():
 dest(8);use('stops[8]');use('henSpot');use('henSpot')
bees()
dest(2)
p.wait_for_function('yard46().nudge===1',timeout=15000)
assert E('diary().spent===1')
p.screenshot(path=str(t/'mare46.png'))
use('stops[2]');p.locator('#fieldExtra').tap();wait(450)
dest(4);hit(536,459);hit(610,436);wait(1100)
report()
hens();report()
assert E('waiting46()')
wait(1400);p.screenshot(path=str(t/'find46.png'))
hit(458,278)
assert E('!waiting46() && diary().spent===2')
night()
assert E('!!story46(1)&&!!story46(0)')
E('()=>familyChat(0)');wait(350);ui();lines()
assert E('!story46(0)')
E("()=>familyChat(1)");wait(350);ui();lines()
assert E("!story46(1)")
dest(8);use("henSpot");use("henSpot");report();story()
for n in range(3,8):
 if E('life().day')<n:night()
 if E('!!s.quest'):story()
 if n==3:
  dest(8);hit(405,331);use("stops[8]");wait(1800)
  assert E('field44().rescued')
  E("()=>navigate(374,282)");walk()
  E("()=>navigate(405,284)");walk()
  assert E("yard46().days.steps===3")
  print("chick",E('[s.x,s.y,yard46(),pasture.hen.chick]'))
  p.screenshot(path=str(t/'flock46.png'))
  dest(4);hit(610,432);wait(1150)
 if n==4:
  dest(3);hit(696,237);dest(4);hit(660,552);ui()
  if E("$('offer').open"):p.locator('#acts button').first.tap();wait(500);lines()
 if n==5:bees()
 if n in [6,7]:
  dest(4);hit(605,377);dest(3)
  E("()=>{const k=life().day%2;for(const i of [k,k+2])pollen44(appleStops[i])}")
 report()
 if n<7:lines();dest(8)
 if E('!!waiting40()'):story()
p.touchscreen.tap(44,40);wait(380);pick("소풍으로 마무리");ui();pick("농장 소풍 꾸러미");wait(600);lines();report()
assert E("diary().finished&&new Set(field44().flowers).size===3&&diary().snack==='hamper'") and not errors
p.reload(timeout=70000);wait(700);print(E('[diary().finished,diary().snack,life().day]'),errors)
assert E("diary().finished && diary().snack==='hamper' && life().day===7 && s.novel.done===12") and not errors
assert E("yard46().days.rescue===3 && Object.keys(yard46().kept).length===1")
b.close();pw.stop()
