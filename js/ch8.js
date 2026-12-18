/* 8장 · 초록 머리 (원작 27장) */
CH[8] = {
  title:"초록 머리", when:"4월", season:"spring", img:"ch8", bgm:"bgm_ch8.mp3", anne:"anne", who:"marilla",
  intro:"앤의 가장 큰 고민은 언제나 빨간 머리였어요. 마릴라 아주머니가 외출한 어느 오후, 초록 지붕 집 뒷문에 물건을 파는 행상인이 찾아와요.",
  teaser:"짧은 머리도 금방 자라요. 여름이 오면 앤과 친구들은 연못에서 연극 놀이를 하기로 했어요!",
  end:{canon:["이젠 익숙해진 수다", "원작 속 앤처럼 솔직하게 털어놓고 실수를 받아들였어요. 짧은 머리도 앤다워요."],
       imag:["까마귀 머리 공주의 비밀", "까마귀처럼 까만 머리를 꿈꾸던 공주의 비밀 이야기. 상상은 늘 앤의 편이에요."],
       bal:["서로를 돌보는 저녁", "마릴라 아주머니와 서로 위로하며 보낸 저녁. 따뜻한 마음이 오갔어요."]},
  names:[], minis:["peddler", "haircut", "ribbon", "tease"],
  quests:[
  {at:"home", label:"뒷문에 찾아온 행상인 만나기", bg:"ch8_porch", nodes:[
    ["peddler", "happy", null, "\"아가씨, 좋은 물건 구경하고 가요!\n이 염색약만 바르면 어떤 머리든 까마귀처럼 새까매진다오!\"", {as:"행상인"}],
    ["inner", "dreamy", null, "까마귀처럼 새까만 머리…\n이제 아무도 나를 홍당무라고 놀리지 않을 거야!"],
    {mini:{kind:"pick", id:"peddler", title:"행상인의 말 따져 보기", how:"행상인이 솔깃한 말을 늘어놓아요. 귀가 솔깃해도 꾹 참고, 믿어도 되는 생각을 골라요.",
      say:"솔깃해도 따져 봐요",
      rounds:[
        {q:"\"런던 귀부인들도 몰래 쓰는 염색약이라오! 바르기만 하면 까마귀처럼 새까매진다오!\"", opts:[{t:"런던 귀부인이 쓴다니 정말 좋은 약일 거야", ok:0}, {t:"누가 썼는지 확인할 방법이 없는 말이야", ok:1}], yes:"맞아요, 확인할 수 없는 자랑은 조심!"},
        {q:"\"원래 1달러인데 예쁜 아가씨한테만 75센트! 오늘이 지나면 이 값엔 못 사오.\"", opts:[{t:"나한테만 싸게 준대! 오늘 꼭 사야 해", ok:0}, {t:"서두르게 하려고 하는 말일 수도 있어", ok:1}], yes:"맞아요, 서두르면 실수해요."},
        {q:"\"한 번 바르면 평생 지워지지 않는다오!\"", opts:[{t:"평생이라니 다시 안 발라도 되겠다", ok:0}, {t:"색이 이상하게 나오면 평생 못 지우는 거잖아?", ok:1}], yes:"맞아요, 좋은 점 뒤에 숨은 걱정도 생각해요."},
        {q:"마릴라 아주머니는 외출 중이에요. 지금 살까요?", opts:[{t:"아주머니가 오시면 깜짝 놀라게 해 드리자", ok:0}, {t:"처음 보는 물건은 어른께 먼저 여쭤보자", ok:1}], yes:"맞아요!"}
      ],
      res:{1:"앤처럼 행상인의 말에 홀딱 넘어갔어요.", 2:"조금 흔들렸지만 꽤 잘 따져 봤어요!", 3:"모두 잘 따져 봤어요! 행상인이 깜짝 놀라요."}},
     good:[["peddler", "happy", null, "\"허허, 장사꾼 말을 그대로 믿지 않는 똑똑한 아가씨로구먼!\n그 똑똑함이 마음에 드니, 이건 덤으로 그냥 주리다.\"", {as:"행상인"}],
           ["inner", "surprised", null, "공짜라니! 나는 물건을 사지 않았으니 괜찮은 거지?\n…까마귀처럼 새까만 머리, 딱 한 번만 시험해 볼까?"]],
     bad:[["inner", "happy", null, "나는 75센트를 내고 염색약을 샀어.\n까마귀처럼 새까만 머리가 되는 거야!"]]},
    {eff:{get:"dye"}},
    {q:"염색약을 손에 쥐었어요. 앤은 어떻게 할까요?", opts:[
      {t:"얼른 방으로 올라가 머리 전체에 바른다.", type:"canon", then:[["inner", "happy", null, "나는 다락방으로 뛰어 올라가 염색약을 듬뿍 발랐어.\n드디어 까만 머리가 되는 거야!"]]},
      {t:"까마귀 물약이라고 상상하며 바른다.", type:"imag", eff:{hid:"magicPotion"}, then:[["inner", "dreamy", null, "이건 마법의 까마귀 물약이야.\n한 방울이면 까마귀 머리 공주로 변신!", {dream:true}]]},
      {t:"머리카락 한 가닥에만 먼저 발라 보기로 한다.", type:"bal", eff:{hid:"testStrand"}, then:[["inner", "surprised", null, "한 가닥에 발라 봤더니… 어? 색이 좀 이상한데?\n하지만 나는 결국 머리 전체에 발라 버렸어."]]}
    ]},
    {bg:"ch8_mirror"},
    ["inner", "anne_green_hair", null, "거울을 본 순간 나는 비명을 지를 뻔했어.\n내 머리가… 초록색이야!"],
    ["inner", "anne_green_hair", null, "빨간 머리보다 백 배는 더 끔찍한 초록 머리.\n어떡해, 어떡해!"],
    ["marilla", "anne_green_hair", "marilla_strict", "\"앤 셜리! 네 머리가 왜 그 모양이냐?\"", {bg:"ch8"}],
    {q:"마릴라 아주머니가 놀라셨어요. 앤은 어떻게 할까요?", opts:[
      {t:"행상인에게 염색약을 산 일을 솔직하게 다 말한다.", type:"canon", eff:{h:{marilla:1}}, then:[["anne", "anne_green_hair", "marilla_strict", "\"제가 나빴어요. 빨간 머리가 너무 싫어서 그만…\n허영심 때문에 벌을 받은 거예요.\""]]},
      {t:"책 속 여주인공처럼 비극적으로 한탄한다.", type:"imag", then:[["anne", "anne_green_hair", "marilla_strict", "\"오, 저는 세상에서 가장 불행한 소녀예요!\n초록 머리의 비극이여!\"", {dream:true}]]},
      {t:"\"그래도 눈은 예쁘대요…\" 하고 작게 말한다.", type:"bal", then:[["marilla", "anne_green_hair", "marilla_warm", "\"…그래, 눈은 예쁘지.\"\n아주머니가 한숨을 쉬며 살짝 웃으셨어."]]}
    ]}
  ]},
  {at:"spring", label:"샘물에서 머리 감아 보기", bg:"ch7_spring", walker:"walk_green", anne:"anne_green", lock:{except:["home"], why:"초록 머리로는 사람들 앞에 나갈 수 없어요"}, nodes:[
    ["inner", "anne_green_hair", null, "샘물에 머리를 감으면 초록색이 빠질지도 몰라.\n나는 몰래 나무 요정의 샘으로 달려갔어."],
    ["inner", "anne_green_hair", null, "첨벙첨벙, 비누로 박박.\n…하나도 안 빠져. 오히려 더 초록색으로 반짝여!"],
    ["diana", "anne_green_hair", "diana", "\"앤? 너 머리가 왜… 초록색이야?\"\n하필 그때 다이애나가 샘가로 왔어."],
    {q:"초록 머리를 다이애나에게 들켰어요. 앤은 어떻게 할까요?", opts:[
      {t:"\"아무한테도 말하지 마!\" 하고 부탁한다.", type:"canon", then:[["diana", "anne_green_hair", "diana", "\"응, 절대 말 안 할게. 약속!\"\n다이애나가 내 손을 꼭 잡아 주었어."]]},
      {t:"\"샘물의 요정이 마법을 건 거야\" 하고 둘러댄다.", type:"imag", eff:{hid:"spaRumor"}, then:[["inner", "anne_green_hair", "diana", "\"샘물의 요정이 장난을 친 거야!\"\n다이애나는 웃음을 꾹 참으며 고개를 끄덕였어.", {dream:true}]]},
      {t:"솔직하게 행상인한테 산 염색약 이야기를 한다.", type:"bal", eff:{h:{diana:1}}, then:[["diana", "anne_green_hair", "diana", "\"그랬구나. 앤, 많이 속상하겠다.\"\n다이애나는 놀리지 않고 걱정해 주었어."]]}
    ]}
  ]},
  {at:"home", label:"마릴라 아주머니와 머리 손질하기", bg:"ch8", walker:"walk_green", anne:"anne_green", lock:{except:["spring"], why:"초록 머리로는 사람들 앞에 나갈 수 없어요"}, nodes:[
    ["marilla", "anne_green_hair", "marilla_strict", "일주일 동안 날마다 머리를 감았지만 초록색은 빠지지 않았어.\n\"앤, 이제는 자를 수밖에 없구나.\""],
    {eff:{get:"scissors"}},
    {mini:{kind:"trace", id:"haircut", title:"초록 머리 자르기", bg:"ch8", how:"반짝이는 시작점에 손가락을 대고 점선을 따라 천천히 그어요. 선에서 벗어나면 머리가 삐뚤어져요!",
      say:"점선을 따라 천천히 잘라요", img:"anne_green_hair", after:"anne_short_sad", crop:.42, tool:"✂", tol:13, wig:{amp:8, n:7}, offSay:"앗, 삐뚤어질라!",
      path:[[31, 30], [29, 45], [30, 60], [34, 74], [42, 86], [50, 90], [58, 86], [66, 74], [70, 60], [71, 45], [69, 30]],
      res:{1:"조금 삐뚤빼뚤하지만 괜찮아요. 머리는 다시 자라요.", 2:"제법 반듯하게 잘랐어요!", 3:"아주 반듯하게 잘랐어요! 마릴라 아주머니도 놀라셨어요."}}},
    ["inner", "anne_short_sad", "marilla_warm", "싹둑, 싹둑.\n나는 울지 않았어. 아니, 아주 조금만 울었어."],
    ["inner", "anne_short_sad", "marilla_warm", "거울 속에는 머리가 짧은 낯선 아이가 있었어."],
    {mini:{kind:"trace", id:"ribbon", title:"리본 묶기", bg:"ch8_attic", how:"짧아진 머리에 검은 리본을 나비 모양으로 묶어요. 시작점에서 점선을 따라 고리 두 개를 그려요.",
      say:"리본 고리를 따라 그어요", img:"anne_short_happy", crop:.36, tool:"🎀", tol:24, offSay:"리본이 풀리겠어요!",
      path:[[47.0, 31.0], [42.2, 23.0], [35.8, 16.6], [31.0, 19.8], [31.0, 31.0], [35.8, 37.4], [42.2, 35.8], [47.0, 31.0], [51.8, 23.0], [58.2, 16.6], [63.0, 19.8], [63.0, 31.0], [58.2, 37.4], [51.8, 35.8], [47.0, 31.0], [43.8, 42.2], [40.6, 51.8]],
      afterSvg:'<g fill="#2b2420" stroke="#111" stroke-width=".6" transform="translate(47 31) scale(.77 .96) translate(-52 -22)"><path d="M52 22 C44 10 30 8 31 18 C32 28 46 27 52 22Z"/><path d="M52 22 C60 10 74 8 73 18 C72 28 58 27 52 22Z"/><circle cx="52" cy="22" r="2.6"/><path d="M51 23 L45 38 L48 37 L52 25Z"/><path d="M53 23 L58 37 L55 36 L52 25Z"/></g>',
      res:{1:"조금 삐뚤지만 귀여워요.", 2:"예쁘게 묶었어요!", 3:"마릴라 아주머니: \"…생각보다 잘 어울리는구나.\""}},
     good:[{eff:{get:"ribbon"}}]},
    {q:"짧아진 머리를 보며 앤은 무슨 생각을 할까요?", opts:[
      {t:"\"그래도 머리는 다시 자라요\" 하고 웃어 본다.", type:"canon", then:[["anne", "anne_short_happy", "marilla_warm", "\"머리는 다시 자라잖아요.\n그동안 거울은 안 볼래요!\""]]},
      {t:"까마귀 머리 공주의 비밀 이야기를 지어낸다.", type:"imag", eff:{hid:"ravenPrincess"}, then:[["inner", "anne_short_dreamy", null, "옛날에 마법에 걸려 머리를 잘린 공주가 있었대.\n그 공주의 머리는 봄이 오면 다시 자랐지…", {dream:true}]]},
      {t:"아주머니께 \"자르느라 힘드셨죠\" 하고 말한다.", type:"bal", eff:{h:{marilla:2}}, then:[["marilla", "anne_short_happy", "marilla_warm", "\"…녀석, 별걱정을 다 하는구나.\"\n아주머니가 내 짧은 머리를 쓰다듬어 주셨어."]]}
    ]}
  ]},
  {at:"school", label:"짧은 머리로 학교 가기", bg:"ch4", walker:"walk_short", anne:"anne_short", nodes:[
    ["inner", "anne_short_sad", null, "학교에 가자 모두 내 머리를 쳐다봤어.\n조지 파이가 킥킥 웃었지."],
    {mini:{kind:"shield", id:"tease", title:"응원 방패로 놀림 막기", bg:"ch4", how:"화면을 위아래로 끌어 하트 방패로 놀림 말을 막아요. 다이애나의 초록 응원 말은 막지 말아요!",
      say:"방패로 놀림을 막고, 초록 응원은 통과!", img:"anne_short_sad", gauge:"앤의 속상함", time:26, ok:"막았다!", goodBlock:"응원은 막지 마요!", yum:"다이애나 고마워!", boom:"속상해서 눈물이 났어요.",
      bad:["허수아비 같아!", "머리가 왜 그래?", "초록 머리였대!", "남자애 같아!", "까까머리!", "이상해!", "킥킥킥!", "거울 봤니?"],
      good:["넌 짧은 머리도 예뻐", "힘내, 앤!", "머리는 금방 자라", "난 네 편이야"],
      res:{1:"속상한 게 당연해요. 그래도 끝까지 견뎠어요.", 2:"잘 막아 냈어요!", 3:"놀림은 막고 응원은 받아 냈어요!"}}},
    ["diana", "anne_short_happy", "diana", "\"앤, 나는 네 짧은 머리 좋아.\n얼굴이 더 잘 보여서 예쁜걸!\""],
    {eff:{h:{diana:1}}},
    ["inner", "anne_short_happy", "diana", "다이애나 말 한마디에 마음이 사르르 풀렸어.\n친구란 정말 좋은 거야."]
  ]}
]};
