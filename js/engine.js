/* 에이번리 마을 지도 · 엔진
   장 데이터는 js/chN.js 에서 CH[n] = {...} 로 넣는다. 형식은 맨 아래 「장 데이터 모양」 참고. */
const CH = [];
const $ = id => document.getElementById(id);
const IMG = k => `img/${k}.webp`;
const esc = s => String(s).replace(/[&<>"]/g, m => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;"}[m]));
const PORTRAIT = matchMedia("(orientation:portrait) and (max-width:1000px)");
/* 크롬북·태블릿: 화면을 길게 누르면 오른쪽 클릭 메뉴·글자 선택·그림 끌기가 떠서 놀이가 끊기던 것 막기 (이름 적는 칸은 그대로) */
const TYPING = e => e.target.closest && e.target.closest("input,textarea");
addEventListener("contextmenu", e => { if(!TYPING(e)) e.preventDefault(); }, true);
addEventListener("selectstart", e => { if(!TYPING(e)) e.preventDefault(); }, true);
addEventListener("dragstart", e => { if(!TYPING(e)) e.preventDefault(); }, true);

/* ---------- 장소 (지도 그림 img/map_spring.webp 위 좌표, 1600×900 기준) ---------- */
const P = {
  station:{name:"브라이트 리버 역", x:255, y:700, bg:"ch1", bgW:"ch6_morning", from:1, say:["기차역이야. 여기서 매슈 아저씨를 처음 만났지."]},
  avenue:{name:"꽃이 핀 가로수길", x:395, y:560, bg:"ch1_avenue", bgW:"ch6_morning", from:1, say:["'{avenue}'. 언제 와도 마음이 하얘져.", "꽃잎 터널 아래를 걸으면 공주가 된 기분이야."]},
  pond:{name:"배리 씨네 연못", x:515, y:430, bg:"ch1_pond", bgW:"ch6_morning", from:1, say:["'{pond}'. 물결이 오늘도 반짝반짝해."]},
  home:{name:"초록 지붕 집", x:405, y:300, bg:"ch1_home", bgS:{spring:"ch8_porch", summer:"ch8_porch", autumn:"ch10_home", winter:"home_winter"}, from:1, say:["초록 지붕 집. 이제 진짜 내 집이야.", "다락방 창문에서 벚나무가 손을 흔들어."]},
  lynde:{name:"린드 부인 집", x:205, y:520, bg:"ch2_lynde", from:2, say:["린드 부인은 오늘도 창가에서 길을 지켜보고 계실 거야.", "린드 부인의 정원은 늘 반듯반듯해."]},
  lane:{name:"연인의 오솔길", x:1090, y:430, bg:"ch2_lane", bgW:"ch6_morning", from:2, say:["'{lane}'. 나무들이 소곤소곤 이야기하는 길이야."]},
  barry:{name:"배리 씨네 집", x:800, y:240, bg:"ch3", from:3, say:["다이애나네 집이야. 창문에 불이 켜져 있으면 괜히 기뻐져."]},
  spring:{name:"통나무 다리 옆 샘", x:935, y:325, bg:"ch3_bridge", bgS:{spring:"ch7_spring", summer:"ch7_spring", autumn:"ch5_spring"}, bgW:"ch6_morning", from:3, say:["'{spring}'. 물속에 요정이 사는 것 같아."]},
  church:{name:"교회와 목사관", x:715, y:765, bg:"church_out", bgW:"ch6_morning", from:3, say:["교회 종소리가 들리면 일요일이야."]},
  birch:{name:"자작나무 길", x:1225, y:555, bg:"ch4_birch", bgW:"ch6_morning", from:4, say:["'{birch}'. 하얀 나무들이 줄지어 서 있어."]},
  school:{name:"에이번리 학교", x:1440, y:615, bg:"ch4", from:4, say:["학교야. 칠판 냄새가 나."]},
  pasture:{name:"뒷목장", x:1330, y:330, bg:"ch10_pasture", from:10, say:["뒷목장. 저녁이면 소들이 집으로 돌아와."]},
  hill:{name:"길모퉁이 언덕", x:1420, y:150, bg:"ch10_hill", from:10, say:["길이 언덕을 넘어 굽어 가. 저 너머엔 뭐가 있을까?"]}
};

/* ---------- 길 (지도 그림 속 실제 길을 따라 걷기) ----------
   점(x,y)은 1600×900 기준. 장소는 PLACE_NODE의 점에서 길에 올라탄다. */
const NODES = {
  st:[262, 668], g1:[350, 640], j1:[445, 612], av:[395, 560], a2:[360, 505], a3:[338, 445], pn:[480, 432], a4:[330, 385], a5:[345, 335], gg:[392, 310],
  lyj:[300, 545], ly:[235, 525], b1:[500, 650], b2:[560, 715], b3:[620, 775], ch:[690, 772],
  e1:[480, 268], e2:[580, 252], e3:[680, 246], br:[770, 252], b0:[825, 283], bd:[880, 292], b4:[925, 300], sp:[948, 322],
  l1:[990, 335], l2:[1045, 382], l3:[1100, 435], l4:[1145, 495], bi:[1200, 560], s1:[1260, 590], s2:[1330, 605], sc:[1405, 612],
  p1:[1285, 470], p2:[1262, 400], p3:[1232, 320], p4:[1240, 248], p5:[1310, 205], p6:[1375, 178], hl:[1412, 158], pa:[1290, 330]
};
const EDGES = "st-g1 g1-j1 j1-av av-a2 a2-a3 a3-pn a3-a4 a4-a5 a5-gg a2-lyj lyj-ly j1-b1 b1-b2 b2-b3 b3-ch " +
  "gg-e1 e1-e2 e2-e3 e3-br br-b0 b0-bd bd-b4 b4-sp b4-l1 l1-l2 l2-l3 l3-l4 l4-bi bi-s1 s1-s2 s2-sc l4-p1 p1-p2 p2-pa p2-p3 p3-p4 p4-p5 p5-p6 p6-hl";
const PLACE_NODE = {station:"st", avenue:"av", lynde:"ly", pond:"pn", spring:"sp", home:"gg", barry:"br", church:"ch", birch:"bi", school:"sc", lane:"l3", pasture:"pa", hill:"hl"};
const GRAPH = {}; EDGES.split(" ").forEach(e => { const [a, b] = e.split("-"); (GRAPH[a] = GRAPH[a] || []).push(b); (GRAPH[b] = GRAPH[b] || []).push(a); });
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function route(fromK, toK){
  const A = PLACE_NODE[fromK], B = PLACE_NODE[toK]; const pts = [[P[fromK].x, P[fromK].y]];
  if(A && B){ const D = {[A]:0}, prev = {}, done = new Set();
    while(true){ let u = null; for(const k in D) if(!done.has(k) && (u === null || D[k] < D[u])) u = k; if(u === null || u === B) break; done.add(u);
      (GRAPH[u] || []).forEach(v => { const nd = D[u] + dist(NODES[u], NODES[v]); if(D[v] === undefined || nd < D[v]){ D[v] = nd; prev[v] = u; } }); }
    const ids = []; for(let k = B; k; k = prev[k]){ ids.unshift(k); if(k === A) break; }
    if(ids[0] === A) ids.forEach(k => pts.push(NODES[k])); }
  pts.push([P[toK].x, P[toK].y]); return pts;
}

/* ---------- 말하는 사람 ---------- */
const WHO = {anne:"앤", inner:"앤 (속마음)", matthew:"매슈 아저씨", marilla:"마릴라 아주머니", diana:"다이애나", gilbert:"길버트",
  lynde:"린드 부인", barry:"배리 부인", allan:"앨런 사모님", phillips:"필립스 선생님", station:"역장", doctor:"의사 선생님",
  minnie:"미니 메이", ruby:"루비", jane:"제인", josie:"조지", peddler:"행상인", stacy:"스테이시 선생님", nar:""};
const HEARTS = {matthew:"매슈 아저씨", marilla:"마릴라 아주머니", diana:"다이애나", gilbert:"길버트", lynde:"린드 부인", barry:"배리 부인", allan:"앨런 사모님"};
const ANNE_FACES = {anne:["happy", "dreamy", "surprised", "sad", "angry"], anne_short:["happy", "dreamy", "sad"], anne_grow:["happy", "dreamy", "surprised", "sad", "angry"]};

/* ---------- 추억 물건 ---------- */
const ITEMS = {
  carpetbag:{name:"낡은 융단 가방", img:"it_carpetbag"}, namecard:{name:"이름 카드", img:"it_namecard"}, petal:{name:"벚꽃잎", img:"it_petal"},
  auburn:{name:"희망의 한마디", img:"it_auburn"}, narcissi:{name:"흰 수선화 꽃다발", img:"it_narcissi"},
  wreath:{name:"들꽃 화관 모자", img:"it_wreath"}, vow:{name:"해와 달의 맹세", img:"it_vow"}, choco:{name:"초콜릿 반쪽", img:"it_choco"},
  slate:{name:"금 간 석판", img:"it_slate"}, candy:{name:"하트 사탕", img:"it_candy"},
  currant:{name:"빨간 병", img:"it_currant"}, lock:{name:"다이애나의 머리카락", img:"it_lock"}, pebble:{name:"이름 새긴 조약돌", img:"it_pebble"},
  jamKey:{name:"잼 찬장 열쇠", img:"it_jamKey"}, ipecac:{name:"토근 시럽 약병", img:"it_ipecac"}, star:{name:"겨울 저녁 별", img:"it_star"},
  bottle:{name:"'최고급 바닐라' 병", img:"it_bottle"}, garden:{name:"앤의 작은 꽃밭", img:"it_garden"}, rainbow:{name:"샘 위의 무지개", img:"it_rainbow"},
  dye:{name:"빈 염색약 병", img:"it_dye"}, scissors:{name:"마릴라의 가위", img:"it_scissors"}, ribbon:{name:"검은 벨벳 리본", img:"it_ribbon"},
  shawl:{name:"검은 숄", img:"it_shawl"}, iris:{name:"파란 붓꽃", img:"it_iris"}, pile:{name:"매달렸던 다리 기둥", img:"it_pile"}, oar:{name:"길버트의 노", img:"it_oar"},
  avery:{name:"에이버리 장학금", img:"it_avery"}, maple:{name:"단풍나무 가지", img:"it_maple"}, bend:{name:"길모퉁이", img:"it_bend"}
};

/* ---------- 저장 ---------- */
const FRESH = () => ({nat:{}, tips:{}, got:{}, seen:{}, v:2, ch:1, qi:0, max:1, names:{}, hearts:{matthew:1}, met:{}, items:[], hidden:[], stars:{}, tally:{canon:0, imag:0, bal:0}, res:{}, at:"station", fail:{}, over:false});
let S = FRESH();
const saveS = () => { try{ localStorage.setItem("anneMap2", JSON.stringify(S)); }catch(e){} };
try{ const d = JSON.parse(localStorage.getItem("anneMap2") || "null"); if(d && d.v === 2) S = Object.assign(FRESH(), d); }catch(e){}
if(!S.tips) S.tips = {};
if(S.qi > 0 || S.ch > 1){ S.tips.map = S.tips.talk = true; }
Object.entries(S.res || {}).forEach(([n, r]) => { S.seen[n + "_" + r.e] = true; });
/* 할 일 도중 창을 닫았다 다시 열면, 그 할 일에서 쌓인 점수·마음·물건을 할 일 시작 때로 되돌려요(다시 하면 처음부터 쌓이니까) */
const QKEYS = ["tally", "hearts", "met", "items", "hidden", "got", "names", "fail"];
function questUndo(){ const z = S.qsnap; delete S.qsnap; if(z && z.d && z.ch === S.ch && z.qi === S.qi) Object.assign(S, z.d); }
if(S.qsnap){ questUndo(); try{ localStorage.setItem("anneMap2", JSON.stringify(S)); }catch(e){} }

const C = () => CH[S.ch];
const quest = () => C() && C().quests[S.qi];
const fill = t => String(t).replace(/\{(\w+)\}/g, (m, k) => S.names[k] || (P[k] ? P[k].name : m));

/* ---------- 작은 도구 ---------- */
function show(id){ if(id !== "mini" && typeof inMini !== "undefined" && inMini){ inMini = false; MUSIC.stop(); music(); } document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id)); $("bMap").hidden = id !== "place" || busy; $("bBag").hidden = id === "mini"; $("bBook").hidden = id !== "map"; }
function toast(m){ const t = $("toast"); t.textContent = m; t.classList.add("on"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("on"), 2400); }
const toastQ = []; let toastBusy = false;
function note(m){ if(toastQ.length > 2) toastQ.shift(); toastQ.push(m); if(!toastBusy) nextNote(); }
function nextNote(){ const m = toastQ.shift(); if(!m){ toastBusy = false; return; } toastBusy = true; toast(m); setTimeout(nextNote, 2000); }
/* 표지·반짝이 수첩·앨범(화면을 덮는 판)이 열려 있을 때 연 카드는 그 판 위로(top). 카드를 먼저 열고 그 위에 앨범을 연 경우는 앨범이 위 */
function popCard(html, ok, full){ $("pop").classList.remove("lt"); $("pop").style.background = ""; $("popIn").innerHTML = html; $("pop").classList.toggle("full", !!full);
  $("pop").classList.toggle("top", ["cover", "book", "album"].some(id => $(id) && $(id).classList.contains("on"))); $("pop").classList.add("on"); const b = $("pOk"); if(b) b.onclick = () => { $("pop").classList.remove("on"); ok && ok(); }; }
function closeCard(){ $("pop").classList.remove("on"); }
function hudTitle(){ $("hudT").textContent = C() ? `${S.ch}장 · ${C().title}` : "앤의 에이번리 산책"; }
function hud(){
  const h = $("hudH"), k = (C() && C().who) || "matthew";
  h.hidden = !S.met[k]; const n = S.hearts[k] || 0;
  h.innerHTML = `<img src="${IMG("av_" + k)}" alt="" onerror="this.style.display='none'"><span>${HEARTS[k]}</span> <b>${"♥".repeat(n)}${"♡".repeat(5 - n)}</b>`;
}
function heart(k, n){ S.hearts[k] = Math.max(0, Math.min(5, (S.hearts[k] || 0) + n)); S.met[k] = true; hud(); if(n > 0){ note(`💗 ${HEARTS[k]}의 마음 +${n}`); SFX.heart(); burst(innerWidth / 2, innerHeight * .35, 12, "heart"); } }
function getItem(k){ if(S.items.includes(k)) return; S.items.push(k); (S.got[S.ch] = S.got[S.ch] || []).push(k); note(`🎒 ${ITEMS[k] ? ITEMS[k].name : k}을(를) 가방에 넣었어요`); SFX.chime(); }
function hide(id){ if(S.hidden.includes(id)) return; S.hidden.push(id); (S.got[S.ch] = S.got[S.ch] || []).push("@" + id); note("✨ 숨은 장면을 찾았어요!"); SFX.chime(); burst(innerWidth / 2, innerHeight * .4, 16); }
function eff(e){ if(!e) return; if(typeof e === "function"){ e(); return; }
  if(e.h) Object.entries(e.h).forEach(([k, n]) => heart(k, n));
  if(e.get) [].concat(e.get).forEach(getItem);
  if(e.hid) hide(e.hid);
  if(e.met) [].concat(e.met).forEach(k => { S.met[k] = true; hud(); }); }

/* ---------- 지도 ---------- */
let busy = false;
const MAPS = {spring:"map_spring", summer:"map_summer", autumn:"map_autumn", winter:"map_winter"};   // 4장 모두 같은 구도(길 좌표 공유)
function seasonPaint(){
  const s = (C() && C().season) || "spring", r = $("season"), img = $("mapImg");
  img.setAttribute("href", IMG(MAPS[s]));
  const own = MAPS[s] === "map_" + s;   // 계절 그림이 따로 있으면 덧칠하지 않음
  const look = own ? ["#fff", 0, "normal"] : {summer:["#d9e8a0", .16, "multiply"], autumn:["#f0a050", .32, "multiply"], winter:["#e8f0f8", .62, "screen"]}[s] || ["#fff", 0, "normal"];
  r.setAttribute("fill", look[0]); r.setAttribute("opacity", look[1]); r.style.mixBlendMode = look[2];
  const sn = $("snow"); if(s === "winter" && !sn.innerHTML){ let h = ""; for(let i = 0; i < 70; i++) h += `<circle cx="${Math.random() * 1600 | 0}" cy="${Math.random() * 900 | 0}" r="${2 + Math.random() * 3 | 0}" fill="#fff" opacity=".75"/>`; sn.innerHTML = h; }
  if(s !== "winter") sn.innerHTML = "";
}
/* 지도 맨 위 핀이 화면 위로 나가거나 위쪽 단추(수첩·가방·♪) 밑에 깔리면, 핀을 거꾸로(장소 점 아래로) 매달고 이름도 그 아래로 내려요.
   휴대폰 가로 화면은 지도 위아래가 조금 잘려서 길모퉁이 언덕 핀이 단추 밑에 깔렸어요. */
function pinFlip(){ if(!$("map").classList.contains("on")) return;
  const bars = [...document.querySelectorAll(".hud button, .hud .t")].filter(e => e.offsetParent).map(e => e.getBoundingClientRect());
  const barBot = Math.max(0, ...bars.map(b => b.bottom));
  document.querySelectorAll("#pins .pin").forEach(g => { const dot = g.querySelector(".dot"); if(!dot) return;
    [...dot.children].forEach(c => c.removeAttribute("transform")); const r = dot.getBoundingClientRect();
    const under = bars.some(b => r.right > b.left - 4 && r.left < b.right + 4 && r.top < b.bottom + 4);
    const flip = r.top < 0 || (under && r.top < barBot + 4);
    const nm = [...$("names").children][[...$("pins").children].indexOf(g)], k = g.dataset.k;
    /* .dot에는 통통 튀는 CSS 애니메이션이 있어서, 뒤집기는 안쪽 그림마다 따로 */
    if(flip){ const set = (d) => [...dot.children].forEach(c => c.setAttribute("transform", c.tagName === "text" ? `translate(0 ${92 + d})` : `translate(0 ${d}) scale(1 -1)`));
      set(0);
      /* 거꾸로 매달아도 아주 낮은 화면(844×330 등)에서는 여전히 단추 줄 밑에 깔려요. 그러면 단추 줄 아래까지 더 내려 매달아요. */
      let d = 0; const r2 = dot.getBoundingClientRect(), sy = (g.getScreenCTM() || {d:1}).d || 1;
      if(bars.some(b => r2.right > b.left - 4 && r2.left < b.right + 4 && r2.top < b.bottom + 4) && r2.top < barBot + 4){ d = Math.ceil((barBot + 6 - r2.top) / sy); set(d); }
      if(nm) nm.setAttribute("y", P[k].y + 92 + d); }
    else if(nm) nm.setAttribute("y", P[k].y + 36); });
  /* 아래 '할 일' 띠가 핀이나 장소 이름을 가리면 가운데 -> 오른쪽 -> 왼쪽 중 안 가리는 자리로 옮겨요 */
  const qb = $("quest"); if(!qb || !qb.textContent) return;
  const things = [...document.querySelectorAll("#pins .pin .dot, #names text")].map(e => e.getBoundingClientRect()).filter(r => r.width);
  const hits = () => { const q = qb.getBoundingClientRect(); return things.some(r => r.right > q.left - 2 && r.left < q.right + 2 && r.bottom > q.top - 2 && r.top < q.bottom + 2); };
  for(const pos of ["mid", "right", "left"]){ qb.dataset.pos = pos; if(!hits()) break; }
  if(hits()) qb.dataset.pos = "mid"; }
addEventListener("resize", () => setTimeout(pinFlip, 120));
let pinT = 0; document.addEventListener("scroll", e => { if(e.target && e.target.id === "mw"){ clearTimeout(pinT); pinT = setTimeout(pinFlip, 150); } }, true);   /* 지도를 옆으로 밀면 다시 */
function drawMap(){
  seasonPaint();
  const q = quest(), target = q ? q.at : null;
  const known = (k) => P[k].from <= S.ch || S.over;
  const open = Object.entries(P);
  $("pins").innerHTML = open.map(([k, p]) => {
    const cur = k === target, lk = !known(k) ? "unknown" : blocked(k) ? "blocked" : "";
    if(lk) return `<g class="pin ${lk}" data-k="${k}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${lk === "unknown" ? "아직 모르는 곳" : "지금은 갈 수 없는 곳"}">
      <g class="dot"><path d="M0 0C-24-28-28-44-28-55A28 28 0 0 1 28-55C28-44 24-28 0 0Z" fill="#9a8a78" stroke="#fff" stroke-width="4"/>
      <rect x="-10" y="-58" width="20" height="16" rx="3" fill="#fff"/><path d="M-6-58v-5a6 6 0 0 1 12 0v5" stroke="#fff" stroke-width="3.5" fill="none"/></g></g>`;
    return `<g class="pin ${cur ? "new" : ""}" data-k="${k}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${esc(S.names[k] || p.name)}">
      <g class="dot"><path d="M0 0C-24-28-28-44-28-55A28 28 0 0 1 28-55C28-44 24-28 0 0Z" fill="${cur ? "#c8552f" : "#6b8a4e"}" stroke="#fff" stroke-width="4"/>
      <text y="-45" text-anchor="middle" font-size="28" fill="#fff" font-weight="700">${cur ? "!" : "·"}</text></g></g>`;
  }).join("");
  $("names").innerHTML = open.map(([k, p]) => `<text x="${p.x}" y="${p.y + 36}" font-size="${k === target ? 28 : 22}" opacity="${known(k) ? (blocked(k) ? .6 : 1) : .55}">${known(k) ? esc(S.names[k] || p.name) : "???"}</text>`).join("");
  const at = P[S.at] || P.station; if(!walking){ $("me").setAttribute("transform", `translate(${at.x + 40} ${at.y + 6})`); $("meBody").setAttribute("transform", ""); }
  $("trail").setAttribute("d", "");
  $("guide").setAttribute("d", target && target !== S.at && P[S.at] ? pathD(route(S.at, target)) : "");
  const wk = (q && q.walker) || (C() && C().walker) || "walk_anne", mi = $("meImg"); if(mi.dataset.k !== wk){ mi.dataset.k = wk; mi.onerror = () => mi.setAttribute("href", IMG("walk_anne")); mi.setAttribute("href", IMG(wk)); }
  const mw = $("mw"), sv = mw.firstElementChild, focus = P[target] || at;
  requestAnimationFrame(() => { const sc = sv.clientWidth / 1600; mw.scrollTo({left:Math.max(0, focus.x * sc - mw.clientWidth / 2), behavior:"smooth"}); });
  $("quest").innerHTML = q ? `<b>📒 할 일 ${S.qi + 1}/${C().quests.length}</b> · ${esc(fill(q.label))}` : S.over ? `<b>📒 이야기 끝!</b> 마을을 마음껏 돌아다녀 보세요` : "";
  document.querySelectorAll(".pin").forEach(g => { g.onclick = () => go(g.dataset.k); g.onkeydown = e => { if(e.key === "Enter") go(g.dataset.k); }; });
  requestAnimationFrame(pinFlip);
  hudTitle(); hud(); natureDraw();
  // 처음 하는 아이 안내: 다음 장소 핀 아래 손가락
  const hand = $("hand"), tp = P[target];
  if(!S.tips.map && tp){ hand.style.display = ""; hand.setAttribute("transform", `translate(${tp.x + 62} ${tp.y - 22})`); } else hand.style.display = "none";
}
const pathD = pts => "M" + pts.map(p => p.map(Math.round).join(" ")).join("L");
let walking = false;
function walk(pts, done){
  // 길을 따라 앤 얼굴을 걷게 하고, 지나온 길에 발자국 점선을 남긴다
  const seg = []; let total = 0; for(let i = 1; i < pts.length; i++){ const d = dist(pts[i - 1], pts[i]); seg.push(d); total += d; }
  const dur = Math.max(700, Math.min(2600, total * 2.4)); let t0 = null; walking = true; $("guide").setAttribute("d", "");
  const me = $("me"), tr = $("trail");
  const tick = t => { if(t0 === null) t0 = t; const f = Math.min(1, (t - t0) / dur), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
    let left = e * total, i = 0; while(i < seg.length - 1 && left > seg[i]){ left -= seg[i]; i++; }
    const a = pts[i], b = pts[i + 1] || a, r = seg[i] ? Math.min(1, left / seg[i]) : 1, x = a[0] + (b[0] - a[0]) * r, y = a[1] + (b[1] - a[1]) * r;
    const dir = b[0] < a[0] - 1 ? -1 : 1, ph = (t - t0) / 1000 * 9, hop = Math.abs(Math.sin(ph)) * 7;
    me.setAttribute("transform", `translate(${x} ${y})`);
    $("meBody").setAttribute("transform", `translate(0 ${-hop}) rotate(${Math.sin(ph) * 5}) scale(${dir} 1)`);
    tr.setAttribute("d", pathD(pts.slice(0, i + 1).concat([[x, y]])));
    if(f < 1) requestAnimationFrame(tick); else { walking = false; done(); } };
  requestAnimationFrame(tick);
}
/* 할 일을 시작할 때 바뀔 값들을 기억해 두고(S.qsnap), 마음 대결 카드도 새로 */
function questStart(q){ S.qsnap = {ch:S.ch, qi:S.qi, d:JSON.parse(JSON.stringify(QKEYS.reduce((o, k) => (o[k] = S[k], o), {})))}; duelReset(q.nodes); saveS(); }
function duelReset(a){ (a || []).forEach(n => { if(!n || typeof n !== "object" || Array.isArray(n)) return;
  if(n.duel){ n.duel._s = null; duelReset(n.duel.win); duelReset(n.duel.lose); }
  (n.opts || []).forEach(o => duelReset(o.then)); duelReset(n.good); duelReset(n.bad); }); }
/* 이야기 때문에 잠깐 못 가는 곳: 지금 할 일의 lock:{only:[장소], except:[장소], why:"이유"} */
function blocked(k){ const q = quest(), L = q && q.lock; if(!L || k === q.at) return false;
  if(L.only) return L.only.includes(k); if(L.except) return !L.except.includes(k); return false; }
function go(k){
  if(busy) return;
  if(!(P[k].from <= S.ch || S.over)){ toast(`아직 가 본 적 없는 곳이에요. ${P[k].from}장에서 열려요`); return; }
  if(blocked(k)){ toast(quest().lock.why); return; }
  if(!S.tips.map){ S.tips.map = true; $("hand").style.display = "none"; } const p = P[k], q = quest(); busy = true;
  const pts = S.at && P[S.at] && S.at !== k ? route(S.at, k) : null;
  const arrive = () => { S.at = k; saveS(); drawMap();
  setTimeout(() => { busy = false;
    if(q && q.at === k){ questStart(q); playScene(q.nodes, q.bg || placeBg(k), q.stage, true); }
    else { const own = typeof SAY !== "undefined" && SAY[S.ch] && SAY[S.ch][k];
      const lines = p.say || ["여기도 좋은 곳이야."];
      const first = own ? own : [{w:"inner", f:"happy", t:lines[Math.random() * lines.length | 0]}];
      playScene([...first, ...(q ? [{w:"inner", f:"dreamy", t:`이제 할 일을 하러 가 볼까?\n「${fill(q.label)}」`}] : [])], placeBg(k), null, false); }
  }, 350); };
  if(pts) walk(pts, arrive); else arrive();
}

/* ---------- 대사 엔진 ---------- */
let Q = [], qi = 0, curBg = "", curStage = null, isQuest = false, typing = null, waitMini = false;
const ANNE_ONE = {anne_green:"anne_green_hair", anne_grown:"anne_grown"};   // 표정이 한 장뿐인 모습
function anneKey(f){
  const q = quest(), set = (q && q.anne) || (C() && C().anne) || "anne";
  if(!f) return null; if(f.includes("_") || !ANNE_FACES.anne.includes(f)) return f;
  if(ANNE_ONE[set]) return ANNE_ONE[set];
  const ok = ANNE_FACES[set] || ANNE_FACES.anne; const g = ok.includes(f) ? f : (f === "surprised" ? "happy" : f === "angry" ? "sad" : "happy");
  return `${set}_${g}`;
}
const sprKey = k => (k && C() && C().spr && C().spr[k]) || k;
const norm = n => Array.isArray(n) ? Object.assign({w:n[0], f:n[1], o:n[2], t:n[3]}, n[4] || {}) : n;
function playScene(nodes, bg, stage, quest){ Q = nodes.map(norm); qi = 0; curBg = bg; curStage = stage; isQuest = quest; setBg(bg); show("place"); step(); }
/* 배경이 바뀌면 살짝 다가가며 나타나고(camin), 머무는 동안은 아주 천천히 움직여요(kb) */
let bgNow = "";
function setBg(k){ const el = $("bg"); el.style.backgroundImage = k ? `url(${IMG(k)})` : "none";
  if(k !== bgNow){ bgNow = k; el.classList.remove("camin"); void el.offsetWidth; el.classList.add("camin"); } }
/* 감정 카메라: 화나면 살짝 흔들리고, 놀라면 톡 다가가요 */
function cam(kind){ const p = $("place"); p.classList.remove("cam-shake", "cam-punch"); void p.offsetWidth; p.classList.add("cam-" + kind); setTimeout(() => p.classList.remove("cam-" + kind), 500); }
function step(){
  $("duel").classList.remove("on"); const chx = $("ch"); chx.style.top = chx.style.bottom = ""; chx.classList.remove("two", "tiny");
  const n = Q[qi]; if(!n){ endScene(); return; }
  if(n.do){ n.do(); qi++; step(); return; }
  if(n.when && !n.when()){ qi++; step(); return; }
  if(n.eff && !n.opts){ eff(n.eff); saveS(); qi++; step(); return; }
  if(n.bg && n.t === undefined && !n.opts && !n.name){ curBg = n.bg; qi++; step(); return; }
  if(n.mini){ runMini(n); return; }
  if(n.duel){ runDuel(n); return; }
  if(n.bg) curBg = n.bg;
  const still = n.still || null, was = bgNow;
  setBg(still || curBg); if(still && still !== was) SFX.whoosh();
  if(n.f === "angry" && !still) cam("shake"); else if(n.f === "surprised" && !still) cam("punch");
  $("place").classList.toggle("dream", !!n.dream);
  stage(curStage);
  const sp = n.w === "anne" || n.w === "inner", nar = n.w === "nar" || !n.w;
  setSpr($("sL"), still ? null : anneKey(n.f), !sp && !nar); setSpr($("sR"), still ? null : sprKey(n.o), sp);
  $("place").classList.toggle("solo", !still && !!n.f && !n.o && !curStage);
  const who = $("who"), nm = n.as || WHO[n.w];
  who.className = "who " + (HEARTS[n.w] || n.w === "inner" ? n.w : n.w === "anne" ? "" : "other"); who.textContent = nm == null ? n.w : nm;
  $("ch").innerHTML = ""; $("nx").hidden = false;
  if(n.opts) return choice(n);
  if(n.name) return naming(n);
  typeText(fill(n.t));
  if(!S.tips.talk){ $("nx").textContent = "▼ 화면을 누르면 다음 이야기"; $("nx").classList.add("tip"); }
}
function choice(n){
  const who = $("who"); who.className = "who sys"; who.textContent = n.lab || "선택의 순간"; $("txt").textContent = fill(n.q); $("nx").hidden = true;
  $("ch").innerHTML = `<div class="opts">${n.opts.map((o, i) => `<button data-i="${i}">${esc(fill(o.t))}</button>`).join("")}</div>`;
  $("ch").querySelectorAll("button").forEach(b => b.onclick = e => { e.stopPropagation(); const o = n.opts[+b.dataset.i];
    SFX.ok(); burst(e.clientX, e.clientY, 8);
    if(o.type){ S.tally[o.type]++; note({canon:"📖 원작 속 앤과 같은 선택이에요", imag:"✨ 상상의 날개를 펼쳤어요", bal:"⚖️ 따뜻한 선택이에요"}[o.type]); }
    eff(o.eff); Q = (o.then || []).map(norm).concat(Q.slice(qi + 1)); qi = 0; saveS(); step(); });
}
function naming(n){
  const who = $("who"); who.className = "who sys"; who.textContent = "이름 짓기"; $("txt").textContent = fill(n.q); $("nx").hidden = true;
  $("ch").innerHTML = `<div class="opts">${n.pick.map(o => `<button data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>
    <div class="namein"><input id="nmIn" maxlength="14" placeholder="직접 지어도 돼요" aria-label="직접 지을 이름"><button id="nmOk">짓기</button></div>`;
  const done = v => { v = v.replace(/[<>]/g, "").trim().slice(0, 14); if(!v) return; S.names[n.name] = v; const same = v === n.pick[0];
    S.tally[same ? "canon" : "imag"]++; note(same ? "📖 원작과 똑같은 이름이에요" : "✍️ 나만의 이름이 생겼어요 · 지도에 이름이 붙어요"); if(n.after) n.after(v); saveS(); qi++; step(); };
  $("ch").querySelectorAll("button[data-v]").forEach(b => b.onclick = e => { e.stopPropagation(); done(b.dataset.v); });
  $("nmOk").onclick = e => { e.stopPropagation(); done($("nmIn").value); };
  $("nmIn").onclick = e => e.stopPropagation(); $("nmIn").onkeydown = e => { if(e.key === "Enter") done($("nmIn").value); };
}
function typeText(t){ const el = $("txt"); clearInterval(typing); let i = 0; el.textContent = ""; el.dataset.full = t;
  typing = setInterval(() => { el.textContent = t.slice(0, ++i); if(i % 7 === 1 && /\S/.test(t[i - 1] || "")) SFX.tick(); if(i >= t.length){ clearInterval(typing); typing = null; } }, 30); }
function stage(st){ const L = $("sL").style, R = $("sR").style;
  if(st && innerWidth > innerHeight){ L.left = st.l[0] + "%"; L.bottom = st.l[1] + "%"; L.height = st.l[2] + "%"; R.left = st.r[0] + "%"; R.right = "auto"; R.bottom = st.r[1] + "%"; R.height = st.r[2] + "%"; }
  else ["left", "bottom", "height", "right"].forEach(k => { L[k] = ""; R[k] = ""; }); }
function setSpr(img, k, dim){ if(!k){ img.classList.add("off"); return; } img.onerror = () => img.classList.add("off"); img.src = IMG(k); img.classList.remove("off"); img.classList.toggle("dim", !!dim); }
function advance(){ if(!S.tips.talk && qi >= 2){ S.tips.talk = true; $("nx").textContent = "▼"; $("nx").classList.remove("tip"); saveS(); } const n = Q[qi]; if(!n || n.opts || n.name || n.mini || n.duel || $("pop").classList.contains("on")) return;
  if(typing){ clearInterval(typing); typing = null; $("txt").textContent = $("txt").dataset.full; return; } SFX.page(); qi++; step(); }

function endScene(){
  if(!isQuest){ show("map"); drawMap(); return; }
  isQuest = false; delete S.qsnap; S.qi++; saveS();
  if(S.qi >= C().quests.length){ chapterEnd(); return; }
  show("map"); drawMap(); setTimeout(() => note(`📒 새 할 일: ${fill(quest().label)}`), 300);
}

/* ---------- 미니게임 연결 ---------- */
/* 장소 배경: 그 장의 계절 배경(bgS) > 겨울 배경(bgW) > 기본 */
const placeBg = k => { const p = P[k], se = C() && C().season; return (p.bgS && p.bgS[se]) || (se === "winter" && p.bgW) || p.bg; };
function runMini(n, best = 0){   /* best: '한 번 더'로 다시 할 때, 이번 미니게임에서 앞서 받은 가장 높은 별 */
  const m = n.mini; show("mini"); $("hudT").textContent = "미니게임 · " + m.title;
  const mini = $("mini"); mini.style.backgroundImage = m.bg === false ? "none" : `url(${IMG(m.bg || curBg)})`; mini.classList.toggle("roll", !!m.roll); mini.classList.toggle("k-dz", m.kind === "decorate");
  miniStopAll(); const of = $("field"), nf = of.cloneNode(false); of.replaceWith(nf); $("mh").textContent = "";   /* 새 판: 이전 놀이가 남긴 타이머·글은 떼어 낸 옛 판에만 닿음 */
  const ses = runMini.ses = (runMini.ses || 0) + 1, live = () => ses === runMini.ses;
  let rollOn = !!m.roll, rx = 0, last = 0;
  const roll = t => { if(!rollOn) return; if(last && !PORTRAIT.matches && !$("pop").classList.contains("on")) rx -= (t - last) * .09; last = t; $("road").style.backgroundPositionX = rx + "px"; requestAnimationFrame(roll); };
  if(rollOn) requestAnimationFrame(roll);
  inMini = true; music(); SFX.pop(); popCard(`<span class="lab">미니게임</span><h2>${esc(m.title)}</h2><p>${esc(m.how)}</p><button class="big-btn sub" id="pOk">시작!</button>`, () => {
    MINI[m.kind](m, {
      hud: t => { if(live()) $("mh").textContent = t; }, field: nf,
      end: (st, msg) => { if(!live()) return; runMini.ses++; miniStopAll(); inMini = false; MUSIC.stop(); setTimeout(music, 1800);
        nf.innerHTML = ""; rollOn = false; mini.classList.remove("roll");
        st = Math.max(1, Math.min(3, st)); const id = m.id || ("m" + S.ch + "_" + S.qi); S.stars[id] = Math.max(S.stars[id] || 0, st); saveS();
        const line = (m.res && m.res[st]) || msg || ""; SFX.stars(st); setTimeout(() => { for(let k = 0; k < st; k++) setTimeout(() => burst(innerWidth / 2 + (k - (st - 1) / 2) * 40, innerHeight * .32, 10), 120 + k * 220); }, 50);
        /* 별이 3개가 아니면 '한 번 더'. 별은 가장 높은 것만 남고, 이야기(good/bad)와 eff2도 이번 미니게임에서 해 본 판 중 가장 높은 별로 골라요.
           하트·eff2는 '이야기 계속하기'를 누를 때 한 번만 적용돼요 */
        const top = Math.max(best, st);
        popCard(`<span class="lab">미니게임 끝</span><h2>${"⭐".repeat(st)}${"☆".repeat(3 - st)}</h2>${msg && m.res ? `<p>${esc(msg)}</p>` : ""}<p>${esc(line)}</p>
          <div class="btns">${st < 3 ? `<button class="big-btn ghost" id="pAgain">한 번 더 해 볼래요</button>` : ""}<button class="big-btn sub" id="pOk">이야기 계속하기</button></div>`, () => {
          hudTitle(); const add = top >= 2 ? n.good : n.bad; if(n.eff2 && top >= 2) eff(n.eff2);
          Q = (add || []).map(norm).concat(Q.slice(qi + 1)); qi = 0; show("place"); step(); });
        if($("pAgain")) $("pAgain").onclick = () => { closeCard(); SFX.ok(); runMini(n, top); };
      }});
  });
}

/* ---------- 마음 대결 ---------- */
function runDuel(n){
  const d = n.duel; if(!d._s) d._s = {melt:0, turn:0, used:[]};
  const s = d._s, need = d.need || 5;
  $("duel").classList.add("on"); $("duelN").textContent = `${WHO[d.who]}의 마음`; $("duelBar").style.width = (s.melt / need * 100) + "%";
  setBg(curBg); stage(curStage); setSpr($("sL"), anneKey(d.f || "sad"), true); setSpr($("sR"), sprKey(d.o), false);
  const who = $("who"); who.className = "who " + (HEARTS[d.who] ? d.who : "other"); who.textContent = WHO[d.who]; $("nx").hidden = true;
  $("txt").textContent = fill(s.turn === 0 ? d.open : s.last);
  const left = d.cards.filter((c, i) => !s.used.includes(i));
  $("ch").innerHTML = `<div class="opts">${d.cards.map((c, i) => s.used.includes(i) ? "" : `<button data-i="${i}"><small>${esc(c.k)}</small>${esc(c.t)}</button>`).join("")}</div>`;
  fitDuel();
  $("ch").querySelectorAll("button").forEach(b => b.onclick = e => { e.stopPropagation(); const i = +b.dataset.i, c = d.cards[i];
    s.used.push(i); s.turn++; s.melt = Math.max(0, Math.min(need, s.melt + (c.d || 0))); s.last = c.r;
    $("duelBar").style.width = (s.melt / need * 100) + "%";
    if((c.d || 0) < 0 && d.hint) setTimeout(() => note("💡 " + d.hint), 1200);
    const after = [];
    after.push({w:"anne", f:c.f || "happy", o:d.o, t:c.say || c.t});
    if(s.melt >= need && !d.never){ after.push({w:d.who, f:"happy", o:d.o, t:c.r}); after.push(...d.win.map(norm)); d._s = null; }
    else if(s.turn >= (d.turns || 4) || s.used.length >= d.cards.length){
      after.push({w:d.who, f:"sad", o:d.o, t:c.r});
      const id = d.id || ("d" + S.ch); S.fail[id] = (S.fail[id] || 0) + 1; d._s = null;
      if(d.never || S.fail[id] >= 2) after.push(...(d.lose || d.win).map(norm));
      else { after.push({w:"inner", f:"sad", t:"마음이 아직 꽁꽁 얼어 있어.\n다른 말을 골라서 다시 해 보자."}, {do:() => note("💡 " + (d.hint || "상대의 마음을 생각해 봐요"))}, n); }
      saveS();
    } else after.push({w:d.who, f:"sad", o:d.o, t:c.r}, n);
    Q = after.map(norm).concat(Q.slice(qi + 1)); qi = 0; step();
  });
}

/* 마음 대결 카드가 위 단추줄·마음 막대·대사창을 덮지 않게: 막대 아래부터 대사창 위까지만 쓰고, 모자라면 두 줄(two)·작은 글씨(tiny)로 */
function fitDuel(){ const ch = $("ch"), o = ch.firstElementChild; if(!$("duel").classList.contains("on") || !o) return;
  const pl = $("place").getBoundingClientRect(), du = $("duel").getBoundingClientRect(), bx = $("box").getBoundingClientRect();
  ch.style.top = Math.round(du.bottom - pl.top + 6) + "px"; ch.style.bottom = Math.round(pl.bottom - bx.top + 6) + "px"; ch.classList.remove("two", "tiny");
  if(o.offsetHeight > ch.clientHeight) ch.classList.add("two");
  if(o.offsetHeight > ch.clientHeight) ch.classList.add("tiny"); }
addEventListener("resize", () => setTimeout(fitDuel, 150));

/* ---------- 장 시작·끝 ---------- */
function chapterIntro(){
  const c = C(); hudTitle(); music(); toastQ.length = 0;
  popCard(`<img class="big" src="${IMG(c.img)}" alt="" onerror="this.style.visibility='hidden'"><span class="lab">${S.ch}장 · ${esc(c.when)}</span><h2>${esc(c.title)}</h2><p>${esc(c.intro)}</p>
    <button class="big-btn" id="pOk">지도로 가기</button>`, () => { show("map"); drawMap(); setTimeout(() => note(`📒 할 일: ${fill(quest().label)}`), 500); }, true);
}
function endingOf(t){ return t.canon >= t.imag && t.canon >= t.bal ? (t.canon > t.imag && t.canon > t.bal ? "canon" : t.imag === t.canon ? "imag" : "bal") : t.imag > t.bal ? "imag" : "bal"; }
function chapterEnd(){
  const c = C(), t = S.tally, e = endingOf(t), E = c.end[e];
  S.res[S.ch] = {e, title:E[0], t:{...t}}; S.seen[S.ch + "_" + e] = true; saveS();
  const got = (S.got[S.ch] || []).map(x => x[0] === "@" ? `<img src="${IMG("sc_" + x.slice(1))}" alt="" title="${esc(HID[x.slice(1)] || "숨은 장면")}" class="sc" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'sc nopic',textContent:'✨'}))">` : ITEMS[x] ? `<img src="${IMG(ITEMS[x].img)}" alt="" title="${esc(ITEMS[x].name)}" onerror="this.style.display='none'">` : "").join("");
  const hidAll = countHidden(c), hidGot = S.hidden.filter(h => hidAll.includes(h)).length;
  const stars = Object.entries(S.stars).filter(([k]) => (c.minis || []).includes(k)).map(([, v]) => v);
  const names = (c.names || []).map(k => S.names[k]).filter(Boolean);
  const k = c.who || "matthew", hn = S.hearts[k] || 0;
  popCard(`<img class="big" src="${IMG(`ed_ch${S.ch}_${e}`)}" alt="" onerror="this.style.visibility='hidden'">
    <span class="lab">${{canon:"원작 결말", imag:"상상 결말", bal:"균형 결말"}[e]}</span><h2>${esc(E[0])}</h2><p>${esc(E[1])}</p>
    <dl class="sum"><dt>📖 원작 · ✨ 상상 · ⚖️ 균형</dt><dd>${t.canon} · ${t.imag} · ${t.bal}</dd>
    ${names.length ? `<dt>✍️ 내가 지은 이름</dt><dd>${names.map(esc).join(", ")}</dd>` : ""}
    <dt>💗 ${HEARTS[k]}</dt><dd style="color:#d9645c">${"♥".repeat(hn)}${"♡".repeat(5 - hn)}</dd>
    ${stars.length ? `<dt>⭐ 미니게임</dt><dd>${stars.map(v => "⭐".repeat(v)).join(" · ")}</dd>` : ""}
    ${hidAll.length ? `<dt>✨ 숨은 장면</dt><dd>${hidGot}/${hidAll.length}</dd>` : ""}</dl>
    ${got ? `<div class="gotrow"><span>이번 장에서 모은 것</span><div>${got}</div></div>` : ""}
    <p style="font-size:14px">${esc(c.teaser)}</p>
    <div class="btns"><button class="big-btn" id="pOk">${S.back ? "하던 곳으로 돌아가기" : S.ch >= 10 ? "이야기를 마치며" : S.over ? "앤의 편지로 돌아가기" : "다음 장으로"}</button><button class="big-btn ghost" id="pAl">앨범</button></div>`, () => {
      if(S.back){ resumeAt(S.back); return; }
      if(S.ch >= 10){ finale(); return; }
      if(S.over){ annLetter(); return; }
      S.ch++; S.qi = 0; S.max = Math.max(S.max, S.ch); S.tally = {canon:0, imag:0, bal:0}; saveS(); chapterIntro(); }, true);
  $("pAl").onclick = () => album(S.ch);
}
function countHidden(c){ const out = []; const walk = a => (a || []).forEach(n => { if(!n || typeof n !== "object") return; if(Array.isArray(n)){ if(n[4]) walk([n[4]]); return; }
  if(n.eff && n.eff.hid) out.push(n.eff.hid); if(n.hid) out.push(n.hid); (n.opts || []).forEach(o => { if(o.eff && o.eff.hid) out.push(o.eff.hid); walk(o.then); });
  walk(n.good); walk(n.bad); if(n.duel){ walk(n.duel.win); walk(n.duel.lose); } });
  c.quests.forEach(q => walk(q.nodes)); return [...new Set(out)]; }
/* ---------- 이야기 끝: 앤과 함께한 한 해(장마다 아이가 받은 결말 그림) -> 앤의 편지 ---------- */
function finale(){
  S.over = true; saveS(); music();
  const slides = CH.slice(1).map((c, i) => S.res[i + 1] ? {n:i + 1, c, r:S.res[i + 1]} : null).filter(Boolean);
  if(!slides.length){ annLetter(); return; }
  const box = document.createElement("div"); box.id = "year"; box.innerHTML = `<div class="yr-pic" id="yrA"></div><div class="yr-pic" id="yrB"></div>
    <div class="yr-cap" id="yrCap"></div><div class="yr-title">앤과 함께한 한 해</div><div class="yr-dots">${slides.map(() => "<i></i>").join("")}</div>
    <button class="yr-skip" id="yrSkip">건너뛰기</button>`;
  ($("game") || document.body).appendChild(box); let k = -1, t = 0, flip = false;
  const done = () => { clearTimeout(t); box.classList.add("out"); setTimeout(() => { box.remove(); annLetter(); }, 700); };
  const next = () => { clearTimeout(t); k++; if(k >= slides.length){ done(); return; }
    const sl = slides[k], el = $(flip ? "yrA" : "yrB"), old = $(flip ? "yrB" : "yrA"); flip = !flip;
    el.style.backgroundImage = `url(${IMG(`ed_ch${sl.n}_${sl.r.e}`)})`; el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); old.classList.remove("on");
    $("yrCap").innerHTML = `<small>${sl.n}장 · ${esc(sl.c.title)}</small><b>${esc(sl.r.title)}</b><em>${{canon:"원작 결말", imag:"상상 결말", bal:"균형 결말"}[sl.r.e]}</em>`;
    $("yrCap").classList.remove("on"); void $("yrCap").offsetWidth; $("yrCap").classList.add("on");
    box.querySelectorAll(".yr-dots i").forEach((d, j) => d.classList.toggle("on", j <= k)); SFX.page();
    t = setTimeout(next, 3600 / FAST); };
  box.onclick = e => { if(e.target.id === "yrSkip"){ done(); return; } next(); };
  setTimeout(next, 300);
}
/* 앤의 편지: 아이가 가장 많이 고른 길에 따라 내용이 달라지고, 아이가 지은 이름이 들어가요(이름 뒤엔 조사를 붙이지 않음) */
const LETTER = {
  canon:["너는 나와 같은 길을 참 많이 골랐지. 꼭 내 마음속을 들여다본 것처럼!", "석판을 두 동강 낸 날도, 머리가 초록색이 된 날도 너는 내 곁에 있었어. 실수투성이 앤이라도 괜찮다고 말해 주는 것 같아서 정말 고마웠어."],
  imag:["너는 나처럼 상상의 날개를 활짝 펼쳤지.", "우리가 함께 본 탑이 일곱 개인 성과 별빛 아래의 코델리아는 지금도 내 마음속에서 반짝여. 상상할 거리가 많은 세상은 정말 멋져, 그렇지?"],
  bal:["너는 늘 다른 사람의 마음까지 함께 생각했어.", "마릴라 아주머니도, 다이애나도, 매슈 아저씨도 네 덕분에 조금 더 따뜻해졌을 거야. 나도 너에게서 정말 많이 배웠어."]};
function annLetter(){
  const tl = Object.values(S.res).reduce((a, r) => (a[r.e]++, a), {canon:0, imag:0, bal:0}), big = endingOf(tl), L = LETTER[big];
  const nm = ["avenue", "pond", "lane", "spring", "birch"].filter(k => S.names[k]).map(k => `'${esc(S.names[k])}'`);
  // 아직 못 본 것: 결말·숨은 장면·가방·반짝이 수첩, 그리고 못 본 것이 가장 많은 장 두 개
  const per = CH.slice(1).map((c, i) => { const n = i + 1, e = ["canon", "imag", "bal"].filter(x => !S.seen[n + "_" + x]).length, hs = countHidden(c), h = hs.filter(x => !S.hidden.includes(x)).length;
    return {n, c, e, h, all:hs.length}; });
  const eSeen = per.reduce((a, x) => a + 3 - x.e, 0), hAll = per.reduce((a, x) => a + x.all, 0), hSeen = per.reduce((a, x) => a + x.all - x.h, 0);
  const tips = per.filter(x => x.e + x.h > 0).sort((a, b) => (b.e * 2 + b.h) - (a.e * 2 + a.h)).slice(0, 2)
    .map(x => `<li>${x.n}장 「${esc(x.c.title)}」에는 ${[x.e ? `못 본 결말 ${x.e}개` : "", x.h ? `숨은 장면 ${x.h}개` : ""].filter(Boolean).join(", ")}가 남아 있어요.</li>`).join("");
  popCard(`<div class="letter"><div class="lt-paper">
      <p class="lt-to">내 마음의 친구에게</p>
      <p>${L[0]} ${L[1]}</p>
      ${nm.length ? `<p>${nm.join(", ")}… 네가 붙여 준 이름들 덕분에 에이번리는 이제 우리 둘만의 마을이 되었어.</p>` : `<p>함께 걸은 길 하나하나가 이제 우리 둘만의 길이 되었어.</p>`}
      <p>길은 이제 모퉁이를 돌아. 하지만 그 너머에도 분명 좋은 것이 기다리고 있을 거야. 언제든 초록 지붕 집에 놀러 와.</p>
      <p class="lt-from">초록 지붕 집에서, 끝에 e가 붙는 앤 셜리가</p></div>
    <div class="lt-more"><b>다른 길도 궁금하다면</b>
      <span>결말 그림 ${eSeen}/${per.length * 3} · 숨은 장면 ${hSeen}/${hAll} · 가방 ${S.items.length}/${Object.keys(ITEMS).length} · 반짝이 수첩 ${Object.keys(S.nat || {}).length}/${NATURE.length}</span>
      ${tips ? `<ul>${tips}</ul><span class="lt-hint">'장 고르기'로 그 장만 다시 해 볼 수 있어요. 이름과 가방은 그대로예요.</span>` : `<span>모든 결말과 숨은 장면을 다 찾았어요. 정말 대단해요!</span>`}</div>
    <div class="btns"><button class="big-btn ghost" id="ltAl">나의 앨범</button><button class="big-btn sub" id="ltPick">다른 길 가 보기</button><button class="big-btn ghost" id="pRe">처음부터</button></div>
    <p class="lt-maker">만든이 하늘소</p></div>`, null);
  $("pop").classList.add("lt"); $("pop").style.background = `linear-gradient(rgba(40,25,12,.45),rgba(40,25,12,.45)),url(${IMG("ed_ch10_" + big)}) center/cover`;
  $("ltAl").onclick = () => album(); $("ltPick").onclick = () => { $("pop").classList.remove("lt"); chapterPick(); }; $("pRe").onclick = () => confirmNew(annLetter);
}
function restart(){ S = FRESH(); saveS(); closeCard(); location.reload(); }

/* ---------- 가방·장 고르기 ---------- */
function bag(){
  const its = S.items.map(k => ITEMS[k] ? `<div><img src="${IMG(ITEMS[k].img)}" alt="" onerror="this.style.visibility='hidden'">${esc(ITEMS[k].name)}</div>` : "").join("");
  const hs = Object.keys(HEARTS).filter(k => S.met[k]).map(k => `<dt>${HEARTS[k]}</dt><dd style="color:#d9645c">${"♥".repeat(S.hearts[k] || 0)}${"♡".repeat(5 - (S.hearts[k] || 0))}</dd>`).join("");
  popCard(`<h2>🎒 앤의 가방</h2>${its ? `<div class="bag">${its}</div>` : "<p>아직 비어 있어요.</p>"}${hs ? `<h2 style="font-size:20px">💗 마음</h2><dl class="sum">${hs}</dl>` : ""}
    <div class="btns"><button class="big-btn ghost" id="pAl">나의 앨범</button><button class="big-btn sub" id="pOk">닫기</button></div>`);
  $("pAl").onclick = () => { closeCard(); album(); };
}

/* ---------- 나의 앨범: 결말 그림과 숨은 장면 ---------- */
const HID = {cherry:"벚나무 위 대리석 궁전", mirror:"노을 거울 연못", castle:"탑이 일곱 개인 성",
  sunsetHair:"노을빛 머리의 노래", curse:"빨간 머리 마녀의 저주", quietHurt:"떨리는 목소리", rehearsal:"매슈 아저씨의 린드 부인 연기", biggerPerson:"더 큰 사람",
  flowerQueen:"들꽃 나라의 여왕", askFirst:"다음엔 먼저 여쭤볼게요", withE:"끝에 e가 붙는 앤", cordelia:"다시 나타난 코델리아", lilyCrown:"참나리 왕관의 맹세", pinky:"새끼손가락 약속", starSisters:"같은 별에서 온 자매", treasure:"우정의 보석 상자",
  rival:"1등을 걸고", knight:"길버트 경의 전설", fair:"만나 보고 판단하기", dragon:"불을 뿜는 용", sayIt:"\"당장 사과해!\"", glassWall:"보이지 않는 유리벽", returned:"돌려준 하트 사탕", needTime:"아직은 시간이 필요해", starQuest:"별 백 개의 시험",
  careful:"꼼꼼한 안주인", banquet:"여왕의 연회장", appleFace:"얼굴 그린 사과", rubyPotion:"마법의 루비 물약", oddTaste:"어딘가 이상한 맛", factsOnly:"있는 그대로", silence:"백 일의 침묵", mailbox:"통나무 다리 비밀 우체통", pebble:"이름 새긴 조약돌",
  rescueTeam:"겨울밤 구조대", braveTale:"용감한 공주 이야기", teamwork:"셋이 나눈 일",
  farewellTragedy:"비극의 작별 연설", dryadScarf:"요정의 무지개 스카프", lessonLearned:"다음엔 꼭 냄새부터",
  magicPotion:"까마귀 물약", testStrand:"한 가닥 먼저 시험", spaRumor:"샘물 요정의 장난", ravenPrincess:"까마귀 머리 공주",
  sunsetElaine:"노을빛 일레인", ladyOfLake:"호수의 여인", lancelotHorse:"백마 탄 랜슬롯",
  restMatthew:"\"오늘은 제가 몰게요\"", starLetter:"별에게 쓴 편지", namedMap:"이름 지은 길들의 지도"};
let alCh = 1;
function album(ch){
  const tot = {e:0, eg:0, h:0, hg:0};
  CH.slice(1).forEach((c, i) => { tot.e += 3; tot.eg += ["canon", "imag", "bal"].filter(e => S.seen[(i + 1) + "_" + e]).length; const hs = countHidden(c); tot.h += hs.length; tot.hg += hs.filter(h => S.hidden.includes(h)).length; });
  $("alCount").textContent = `결말 ${tot.eg}/${tot.e} · 숨은 장면 ${tot.hg}/${tot.h}`;
  alCh = ch || alCh || S.ch;
  $("alTabs").innerHTML = CH.slice(1).map((c, i) => `<button data-n="${i + 1}" class="${i + 1 === alCh ? "on" : ""}" ${i + 1 > S.max && !S.over ? "disabled" : ""}>${i + 1}장</button>`).join("");
  $("alTabs").querySelectorAll("button").forEach(b => b.onclick = () => album(+b.dataset.n));
  const c = CH[alCh], L = {canon:"원작 결말", imag:"상상 결말", bal:"균형 결말"};
  const ends = ["canon", "imag", "bal"].map(e => { const ok = S.seen[alCh + "_" + e];
    return `<button class="al-it ${ok ? "" : "lock"}" ${ok ? `data-img="ed_ch${alCh}_${e}" data-cap="${esc(L[e] + " · " + c.end[e][0])}"` : ""}>${ok ? `<img src="${IMG(`ed_ch${alCh}_${e}`)}" alt="" onerror="this.style.visibility='hidden'">` : "<i>?</i>"}<b>${L[e]}</b><span>${ok ? esc(c.end[e][0]) : "아직 못 봤어요"}</span></button>`; }).join("");
  const hids = countHidden(c).map(h => { const ok = S.hidden.includes(h);
    return `<button class="al-it ${ok ? "" : "lock"}" ${ok ? `data-img="sc_${h}" data-cap="${esc(HID[h] || "숨은 장면")}"` : ""}>${ok ? `<img src="${IMG("sc_" + h)}" alt="" onerror="this.replaceWith(Object.assign(document.createElement('i'),{textContent:'✨'}))">` : "<i>?</i>"}<b>숨은 장면</b><span>${ok ? esc(HID[h] || "") : "상상의 길을 골라 보세요"}</span></button>`; }).join("");
  $("alBody").innerHTML = `<h3>${alCh}장 · ${esc(c.title)}</h3><div class="al-grid">${ends}${hids}</div>`;
  $("alBody").querySelectorAll(".al-it[data-img]").forEach(b => b.onclick = () => { $("alImg").src = IMG(b.dataset.img); $("alImg").onerror = () => { $("alImg").removeAttribute("src"); }; $("alCap").textContent = b.dataset.cap; $("alView").classList.add("on"); });
  $("album").classList.add("on");
}

/* 하던 장(cur)을 두고 지난 장을 다시 하면, 하던 자리를 S.back에 기억해 두었다가 그 장이 끝나면 돌아가요. 하던 장을 고르면 하던 곳에서 이어서 */
function chapterPick(){
  const cur = S.back || (S.over ? null : {ch:S.ch, qi:S.qi, at:S.at, tally:{...S.tally}});
  const list = CH.slice(1).map((c, i) => `<button data-n="${i + 1}" ${i + 1 > S.max ? "disabled" : ""}><b>${i + 1}장 · ${esc(c.title)}</b>${cur && cur.ch === i + 1 ? "하던 곳에서 이어서" : S.res[i + 1] ? esc(S.res[i + 1].title) : i + 1 > S.max ? "아직 못 가요" : "하는 중"}</button>`).join("");
  popCard(`<h2>장 고르기</h2><p>지난 장을 다시 할 수 있어요. 이름·가방·마음은 그대로 남아요.${cur ? " 다 하면 하던 곳으로 돌아와요." : ""}</p><div class="chlist">${list}</div><button class="big-btn ghost" id="pOk">닫기</button>`);
  document.querySelectorAll(".chlist button").forEach(b => b.onclick = () => { const n = +b.dataset.n;
    if(cur && cur.ch === n){ resumeAt(cur); return; }
    if(cur && !S.back) S.back = cur;
    S.ch = n; S.qi = 0; S.tally = {canon:0, imag:0, bal:0}; S.at = C().quests[0].at; saveS(); closeCard(); $("cover").classList.remove("on"); chapterIntro(); });
}
function resumeAt(z){ S.ch = z.ch; S.qi = z.qi; S.at = z.at || S.at; S.tally = z.tally || {canon:0, imag:0, bal:0}; delete S.back; saveS();
  closeCard(); $("cover").classList.remove("on"); hud(); music();
  if(S.qi >= C().quests.length){ chapterEnd(); return; }
  show("map"); drawMap(); note(`${S.ch}장 · ${C().title}에서 이어서 해요`); }

/* ---------- 음악 ---------- */
let bgm = null, bgmSrc = "", musicOn = true, inMini = false;
async function music(){
  const src = (C() && C().bgm) || "bgm_ch1.mp3"; if(!musicOn) return;
  if(inMini){ if(bgm) bgm.pause(); MUSIC.start(); return; }
  try{ if(bgm && bgmSrc !== src){ bgm.pause(); bgm = null; }
    if(!bgm){ bgmSrc = src; bgm = new Audio(src); bgm.loop = true; bgm.volume = .35; } await bgm.play(); }catch(e){}
}

/* ---------- 시작 ---------- */
/* 화면 높이 맞추기: 휴대폰에서 껐다 켜거나 돌렸을 때 위에 빈 띠가 생기지 않게 */
function fitScreen(){ const h = (window.visualViewport && visualViewport.height) || innerHeight;
  document.documentElement.style.setProperty("--vh", Math.round(h) + "px"); if(scrollY || scrollX) scrollTo(0, 0); }
["resize", "orientationchange", "pageshow", "focus"].forEach(ev => addEventListener(ev, () => { fitScreen(); setTimeout(fitScreen, 300); }));
document.addEventListener("visibilitychange", () => { if(!document.hidden){ fitScreen(); setTimeout(fitScreen, 300); } });
if(window.visualViewport) visualViewport.addEventListener("resize", fitScreen);
fitScreen();
const GAME = {boot(){
  $("cover").querySelector(".cv-petals").innerHTML = Array.from({length:14}, () => `<i style="left:${Math.random() * 110 | 0}%;animation-duration:${7 + Math.random() * 7}s;animation-delay:-${Math.random() * 12}s"></i>`).join("");
  $("box").onclick = advance;
  $("place").onclick = e => { if(e.target === $("bg") || e.target.classList.contains("spr")) advance(); };
  $("bMusic").onclick = () => { musicOn = !musicOn; $("bMusic").style.opacity = musicOn ? 1 : .45; if(!musicOn) MUSIC.stop(); if(musicOn) music(); else if(bgm) bgm.pause(); };
  $("bMap").onclick = () => { clearInterval(typing); if(isQuest){ isQuest = false; questUndo(); saveS(); hud(); } show("map"); drawMap(); };
  $("bBag").onclick = bag;
  $("bBook").onclick = () => natureBook();
  $("bkClose").onclick = () => $("book").classList.remove("on");
  $("alClose").onclick = () => $("album").classList.remove("on");
  $("alView").onclick = () => $("alView").classList.remove("on");
  const started = S.qi > 0 || S.ch > 1 || S.over;
  if(started){ $("bStart").textContent = "이어서 하기";
    $("coverMore").innerHTML = `<button id="bAlbum">나의 앨범</button><button id="bNat">반짝이 수첩</button><button id="bPick">장 고르기</button><button id="bNew">처음부터</button>`;
    $("bAlbum").onclick = () => album(1); $("bNat").onclick = () => natureBook();
    $("bPick").onclick = chapterPick; $("bNew").onclick = () => confirmNew(); }
  $("bStart").onclick = () => { $("cover").classList.remove("on"); hud();
    if(!started){ chapterIntro(); return; }
    // 장의 할 일을 다 끝내고 '다음 장으로'를 누르기 전에 나갔으면, 장 끝 화면부터 다시 보여 줌
    if(!S.over && S.qi >= C().quests.length){ music(); chapterEnd(); return; }
    if(S.over && (S.qi >= C().quests.length || S.ch >= 10)){ annLetter(); return; }
    note(`${S.ch}장 · ${C().title}에서 이어서 해요`);
    music(); show("map"); drawMap(); };
  if(/test/.test(location.hash)) testMenu();
}};
/* '처음부터': 기록이 있으면 한 번 더 물어요. back = '아니요'를 누르면 돌아갈 화면(없으면 카드만 닫기) */
function confirmNew(back){
  const has = S.qi > 0 || S.ch > 1 || S.over || S.items.length || Object.keys(S.nat || {}).length;
  if(!has){ restart(); return; }
  popCard(`<span class="lab">처음부터</span><h2>정말 처음부터 할까요?</h2><p>지은 이름, 가방 속 물건, 앨범과 반짝이 수첩이 모두 지워져요.<br>한 번 지우면 다시 되돌릴 수 없어요.</p>
    <div class="btns"><button class="big-btn sub" id="pNo">아니요, 이어서 할래요</button><button class="big-btn ghost" id="pOk">네, 처음부터 할래요</button></div>`, restart);
  $("pNo").onclick = () => { closeCard(); if(back) back(); };
}

/* ---------- 시험용 메뉴: 주소 끝에 #test 를 붙이면 왼쪽 아래 🔧 단추가 생김 ---------- */
function testMenu(){
  const b = document.createElement("button"); b.id = "tBtn"; b.textContent = "🔧 시험"; document.getElementById("game").appendChild(b);
  const quests = CH.map((c, n) => c ? c.quests.map((q, i) => ({n, i, q})) : []).flat();
  const findIn = (nodes, key, out, n, i, bg) => (nodes || []).forEach(x => { if(!x || typeof x !== "object" || Array.isArray(x)) return;
    if(x[key]) out.push({n, i, node:x, bg}); (x.opts || []).forEach(o => findIn(o.then, key, out, n, i, bg)); });
  const minis = [], duels = [];
  quests.forEach(({n, i, q}) => { findIn(q.nodes, "mini", minis, n, i, q.bg || P[q.at].bg); findIn(q.nodes, "duel", duels, n, i, q.bg || P[q.at].bg); });
  const jump = (n, i) => { delete S.back; delete S.qsnap; S.ch = n; S.qi = i; S.max = Math.max(S.max, n); S.tally = {canon:0, imag:0, bal:0};
    S.at = i > 0 ? CH[n].quests[i - 1].at : "home"; S.tips.map = S.tips.talk = true; saveS();
    $("cover").classList.remove("on"); closeCard(); $("tPanel").remove(); hud(); music(); show("map"); drawMap(); };
  const play = (it, nodeKey) => { S.ch = it.n; S.max = Math.max(S.max, it.n); saveS(); $("cover").classList.remove("on"); closeCard(); $("tPanel").remove(); hud();
    const node = nodeKey === "duel" ? Object.assign({}, it.node, {duel:Object.assign({}, it.node.duel, {_s:null})}) : it.node;
    curStage = null; isQuest = false; curBg = it.bg; Q = [node]; qi = 0; setBg(it.bg); show("place"); step(); };
  b.onclick = () => { if($("tPanel")){ $("tPanel").remove(); return; }
    const p = document.createElement("div"); p.id = "tPanel";
    p.innerHTML = `<h3>시험용 메뉴 <small>(주소에 #test 가 있을 때만 보여요)</small></h3>
      <details open><summary>장·할 일로 바로 가기</summary>${CH.map((c, n) => c ? `<div class="tRow"><b>${n}장</b>${c.quests.map((q, i) => `<button data-j="${n},${i}">${i + 1}. ${esc(fill(q.label))}</button>`).join("")}<button data-e="${n}">장 끝 화면</button></div>` : "").join("")}</details>
      <details><summary>미니게임 바로 하기 (${minis.length})</summary><div class="tRow">${minis.map((m, k) => `<button data-m="${k}">${m.n}장 · ${esc(m.node.mini.title)}</button>`).join("")}</div></details>
      <details><summary>마음 대결 바로 하기 (${duels.length})</summary><div class="tRow">${duels.map((d, k) => `<button data-d="${k}">${d.n}장 · ${esc(WHO[d.node.duel.who])}</button>`).join("")}</div></details>
      <div class="tRow"><button id="tAll">모든 장 열기</button><button id="tNat">반짝이 다 찾기</button><button id="tWipe">기록 모두 지우기</button><button id="tClose">닫기</button></div>`;
    document.getElementById("game").appendChild(p);
    p.querySelectorAll("[data-j]").forEach(x => x.onclick = () => { const [n, i] = x.dataset.j.split(",").map(Number); jump(n, i); });
    p.querySelectorAll("[data-e]").forEach(x => x.onclick = () => { S.ch = +x.dataset.e; S.qi = CH[S.ch].quests.length; S.max = Math.max(S.max, S.ch); saveS(); $("cover").classList.remove("on"); p.remove(); chapterEnd(); });
    p.querySelectorAll("[data-m]").forEach(x => x.onclick = () => play(minis[+x.dataset.m], "mini"));
    p.querySelectorAll("[data-d]").forEach(x => x.onclick = () => play(duels[+x.dataset.d], "duel"));
    $("tAll").onclick = () => { S.max = 10; saveS(); toast("모든 장을 열었어요"); };
    $("tNat").onclick = () => { NATURE.forEach(n => { S.nat[n.id] = S.nat[n.id] || {nm:"", ch:S.ch}; }); saveS(); toast("반짝이를 다 찾았어요"); };
    $("tWipe").onclick = () => { localStorage.removeItem("anneMap2"); location.reload(); };
    $("tClose").onclick = () => p.remove(); };
}

/* ---------- 장 데이터 모양 ----------
CH[n] = {
  title, when:"초여름", season:"spring|summer|autumn|winter", img:"장 시작 그림", bgm:"bgm_chN.mp3", walker:"지도 위를 걷는 꼬마 앤 그림(없으면 walk_anne)",
  anne:"anne|anne_short|anne_grow|anne_green|anne_grown"(할 일마다 quests[].anne 로 바꿀 수 있음), spr:{diana:"diana_grown"}(장마다 다른 인물 그림), who:"하트를 보여 줄 인물",
  intro:"장 시작 카드 글", teaser:"장 끝 다음 이야기 예고",
  end:{canon:["제목","설명"], imag:[...], bal:[...]},   // 결말 그림은 img/ed_chN_canon|imag|bal.webp
  names:["이 장에서 이름 짓는 장소 key"], minis:["이 장 미니게임 id"],
  quests:[{at:"장소 key", label:"할 일", bg:"배경", walker:"걷는 앤", lock:{only|except:[장소], why:"잠긴 이유"}, stage:{l:[x,바닥,키], r:[...]}, nodes:[...]}]
}
대사 노드: [말하는사람, 앤표정, 오른쪽인물그림, "대사", {덧붙임}]   예) ["marilla","sad","marilla_strict","앤, 방으로 올라가거라."]
  앤 표정은 happy|dreamy|surprised|sad|angry (장의 anne 그림 묶음에 맞춰 바뀜)
  덧붙임: still(장면 그림), bg(배경 바꾸기), dream(상상 장면), as(이름표 바꾸기)
선택: {q, opts:[{t, type:"canon|imag|bal", eff:{h:{marilla:1}, get:"auburn", hid:"id"}, then:[노드...]}]}
이름 짓기: {name:"장소key", q, pick:["원작 이름", ...]}
효과만: {eff:{...}}
미니게임: {mini:{kind, title, how, id, ...}, good:[2별 이상일 때 노드], bad:[1별일 때 노드]}
마음 대결: {duel:{who, o, f, need, turns, open, hint, cards:[{k:"사과", t, say, d, r}], win:[...], lose:[...], never:false}}
*/
