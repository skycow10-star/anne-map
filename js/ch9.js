/* 9장 · 불운한 백합 아가씨 (원작 28장) */
CH[9] = {
  title:"불운한 백합 아가씨", when:"한여름", season:"summer", img:"ch9", bgm:"bgm_ch9.mp3", anne:"anne_grow", walker:"walk_curl", who:"gilbert",
  intro:"열세 살 여름. 앤과 친구들은 연못에서 시 속 '백합 아가씨 일레인' 연극을 하기로 했어요. 앤이 배에 누워 물길을 따라 흘러가는 일레인 역을 맡았대요!",
  teaser:"시간은 흘러 앤은 열다섯 살. 퀸스 학교를 마치고 초록 지붕 집으로 돌아오는 앤 앞에, 생각지 못한 길모퉁이가 기다리고 있어요.",
  end:{canon:["조금은 간직하렴", "매슈 아저씨 말처럼 낭만을 조금은 간직하기로 했어요. 원작 속 앤처럼 한 뼘 자랐어요."],
       imag:["스스로 노를 젓는 일레인", "다음엔 구조를 기다리지 않고 스스로 노를 저을 거래요! 씩씩한 상상이에요."],
       bal:["새 평저선을 위한 약속", "모두에게 미안하고 고마운 마음을 전했어요. 책임감 있는 선택이에요."]},
  names:[], minis:["boat", "bail"],
  quests:[
  {at:"barry", label:"다이애나네 배터에서 연극 준비하기", bg:"ch9", nodes:[
    ["diana", "happy", "diana", "\"앤, 네가 일레인을 해. 너처럼 용감한 애가 배에 누워야 해.\""],
    ["anne", "sad", "diana", "\"하지만 일레인은 금발인데… 빨간 머리 일레인이 어디 있어?\""],
    ["diana", "happy", "diana", "\"네 머리는 이제 예전보다 훨씬 진해졌어. 적갈색이야!\""],
    {mini:{kind:"decorate", id:"boat", title:"일레인의 배 꾸미기", how:"평저선을 일레인의 배처럼 꾸며요. 숄·꽃·천을 끌어다 배에 놓으면 어울리는 자리에 쏙 들어가요.",
      q:"일레인의 배를 꾸며요", baseImg:"mini_boat", base:"🛶", size:22, say:"끌어다 배에 올려요", btn:"출발 준비 끝!",
      spots:[{x:47, y:47, s:2.4, r:-4, z:1, for:["검은 숄"]}, {x:47, y:66, s:2.4, r:-6, z:3, for:["초록 덩굴"]}, {x:24, y:52, s:1.9, r:-10, z:2, for:["금빛 천"]}, {x:63, y:36, s:1.5, r:-12, z:4, for:["파란 붓꽃"]}, {x:76, y:31, s:1.5, r:-8, z:4, for:["하얀 백합"]}, {x:36, y:40, s:1.3, r:-10, z:4}],
      items:[{img:"boat_shawl", e:"🖤", t:"검은 숄"}, {img:"boat_iris", e:"💐", t:"파란 붓꽃"}, {img:"boat_lily", e:"🌷", t:"하얀 백합"}, {img:"boat_cloth", e:"🧣", t:"금빛 천"}, {img:"boat_garland", e:"🌿", t:"초록 덩굴"}],
      res:{1:"수수한 배예요.", 2:"제법 그럴듯한 일레인의 배!", 3:"정말 시 속 장면 같아요!"}},
     good:[{eff:{get:"shawl"}}]},
    {q:"배에 눕기 전, 앤은 어떤 마음일까요?", opts:[
      {t:"\"좋아, 내가 일레인 할게!\" 하고 숄을 덮고 눕는다.", type:"canon", then:[["inner", "dreamy", "diana", "나는 숄을 덮고 붓꽃을 손에 쥔 채 누웠어.\n친구들이 배를 살짝 밀었지."]]},
      {t:"노을빛 일레인이 되는 상상을 한다.", type:"imag", eff:{hid:"sunsetElaine"}, then:[["inner", "dreamy", "diana", "노을이 내 머리를 비추면 금빛인지 붉은빛인지 아무도 모를 거야.\n나는 노을빛 일레인!", {dream:true}]]},
      {t:"무서워하는 루비를 먼저 안심시킨다.", type:"bal", eff:{h:{diana:1}}, then:[["anne", "happy", "diana", "\"루비, 걱정 마. 연극일 뿐이야.\n금방 아래쪽 물가에서 만나자!\""]]}
    ]}
  ]},
  {at:"pond", label:"배를 타고 물길을 따라 흘러가기", bg:"ch9_drift", nodes:[
    ["inner", "dreamy", null, "배는 천천히 물길을 따라 흘러갔어.\n하늘이 참 파랗다…"],
    ["inner", "surprised", null, "그런데 등이 축축해. 어? 배에 물이 들어오고 있어!\n배 밑바닥에 구멍이 났나 봐!"],
    {mini:{kind:"bail", id:"bail", title:"물 새는 배", how:"화면 아무 데나 빠르게 톡톡 두드려 물을 퍼내요. 다리 기둥에 닿을 때까지 버텨요!",
      q:"다리 기둥까지 버텨요!", say:"톡톡톡! 버텨요!", time:20, rise:8, grow:1.8, scoop:2.6, wave:9, sink:"물이 너무 많아요! 다리 기둥으로 뛰어요!",
      res:{1:"아슬아슬! 그래도 다리 기둥을 붙잡았어요.", 2:"잘 버텼어요!", 3:"침착하게 끝까지 버텼어요!"}}},
    ["inner", "surprised", null, "배가 다리 기둥을 스치는 순간, 나는 기둥을 꽉 붙잡았어.\n배는 그대로 가라앉아 버렸어.", {bg:"ch9_bridge"}],
    {eff:{get:"pile"}},
    {q:"미끄러운 다리 기둥에 매달려 있어요. 앤은 어떻게 할까요?", opts:[
      {t:"이를 악물고 조용히 버티며 누가 오기를 기다린다.", type:"canon", then:[["inner", "sad", null, "팔이 아프고 무서웠어.\n일 분이 한 시간 같았지."]]},
      {t:"\"사람 살려요!\" 하고 크게 외친다.", type:"bal", then:[["anne", "surprised", null, "\"여기요! 다리 밑이에요! 도와주세요!\"\n목이 쉬도록 외쳤어."]]},
      {t:"호수의 여인이 구해 주러 오는 상상을 한다.", type:"imag", eff:{hid:"ladyOfLake"}, then:[["inner", "dreamy", null, "물속에서 호수의 여인이 나타나 나를 구해 줄 거야.\n…제발 빨리 와 주세요!", {dream:true}]]}
    ]},
    {bg:"ch9_bridge"},
    ["gilbert", "surprised", "gilbert", "그때 노 젓는 소리가 들렸어.\n길버트 블라이스가 배를 저어 다가오고 있었어!"],
    ["gilbert", "surprised", "gilbert", "\"앤 셜리! 어쩌다 거기 매달려 있는 거야? 얼른 타!\""],
    ["inner", "sad", "gilbert", "하필이면 길버트라니…\n하지만 나는 길버트의 손을 잡고 배에 올랐어."],
    {eff:{get:"oar"}},
    ["gilbert", "happy", "gilbert", "물가에 내려 주며 길버트가 말했어.\n\"앤, 그때 홍당무라고 놀린 거 정말 미안해. 우리 친구 할래?\""],
    {q:"길버트가 친구가 되자고 해요. 앤의 대답은요?", opts:[
      {t:"\"아니, 너랑은 절대 친구 안 해!\"", type:"canon", then:[["anne", "angry", "gilbert", "\"싫어! 나는 너랑 친구 안 할 거야, 길버트 블라이스!\""], ["gilbert", "sad", "gilbert", "\"…알았어. 다시는 안 물어볼게.\"\n길버트는 얼굴이 빨개져서 노를 저어 가 버렸어."], ["inner", "sad", null, "이상해. 이겼는데 왜 이렇게 마음이 아프지?"]]},
      {t:"\"생각해 보겠어요\" 하고 기사처럼 인사한다.", type:"imag", eff:{h:{gilbert:1}, hid:"lancelotHorse"}, then:[["anne", "dreamy", "gilbert", "\"구해 주셔서 감사해요, 랜슬롯 경.\n친구가 되는 건… 생각해 보겠어요.\"", {dream:true}]]},
      {t:"\"구해 줘서 고마워. 하지만 아직은 시간이 필요해.\"", type:"bal", eff:{h:{gilbert:2}}, then:[["gilbert", "happy", "gilbert", "\"그래, 기다릴게.\"\n길버트가 처음으로 쑥스럽게 웃었어."]]}
    ]}
  ]},
  {at:"home", label:"초록 지붕 집에 돌아가 이야기하기", bg:"ch8_porch", nodes:[
    ["diana", "sad", "diana", "다이애나와 친구들은 내가 물에 빠진 줄 알고 울며 어른들을 부르러 갔었대.", {bg:"ch9"}],
    ["marilla", "sad", "marilla_strict", "\"앤, 넌 언제 철이 들려고 그러니?\"", {bg:"ch8_porch"}],
    ["anne", "happy", "marilla_warm", "\"아주머니, 저 이번에 큰 걸 배웠어요.\n에이번리에서는 낭만을 부려 봤자 소용없다는 거요.\""],
    ["matthew", "happy", "matthew", "\"앤, 낭만을 다 버리지는 마라.\n조금은 간직하렴. 조금은 말이다.\""],
    {eff:{h:{matthew:1}}},
    {q:"매슈 아저씨의 말씀에 앤은 무엇을 다짐할까요?", opts:[
      {t:"\"네, 아저씨. 조금은 간직할게요.\"", type:"canon", eff:{h:{matthew:1}}, then:[["anne", "happy", "matthew", "\"네, 아저씨. 낭만은 조금만, 아주 소중하게 간직할게요.\""]]},
      {t:"\"다음엔 제가 직접 노를 저을 거예요!\"", type:"imag", then:[["anne", "happy", "matthew", "\"다음 일레인은 구조를 기다리지 않아요.\n스스로 노를 저어 카멜롯까지 갈 거예요!\""]]},
      {t:"배리 씨네 평저선을 갚을 방법을 생각한다.", type:"bal", eff:{h:{marilla:1}}, then:[["anne", "sad", "marilla_warm", "\"배리 아저씨 배가 가라앉았어요.\n제가 용돈을 모아서 꼭 갚을게요.\""]]}
    ]}
  ]}
]};
