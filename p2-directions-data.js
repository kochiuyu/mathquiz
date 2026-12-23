((root)=>{'use strict';const P=(en,zh)=>[en,zh],levels=['easy','normal','difficult'],dirs=['N','E','S','W'],names=[P('north','北'),P('east','東'),P('south','南'),P('west','西')],options=dirs.map((d,i)=>[d,P(names[i][0]+' ('+d+')',names[i][1]+'（'+d+'）')]);
const q=(id,prompt,answer,opts,hint,visual)=>({id,type:'choice',prompt,answer,options:opts,hint,visual,explain:true});
const name=(id,d,reverse=false)=>q(id,reverse?P('Which direction does '+dirs[d]+' stand for?','簡寫'+dirs[d]+'代表哪個方向？'):P('Which short form means '+names[d][0]+'?','哪個簡寫表示'+names[d][1]+'方？'),dirs[d],reverse?dirs.map((v,i)=>[v,names[i]]):dirs.map(v=>[v,P(v,v)]),P('Match the four names and short forms: north N, east E, south S, west W.','配對四個名稱與簡寫：北N、東E、南S、西W。'));
const map=(id,d,turn=0,reverse=false)=>q(id,reverse?P('O is to which direction of P? Start at P.','O在P的哪個方向？由P看起。'):P('P is to which direction of O? Start at O.','P在O的哪個方向？由O看起。'),dirs[(d+(reverse?2:0))%4],options,P('First find the north arrow. Locate the reference object, then look towards the other object. Reversing the two objects reverses the direction. Say the full sentence.','先找北箭嘴，再找參照物，從它看向另一物件。交換兩物件，方向也相反。用完整句子說明。'),{kind:'dirmap',direction:d,turn,reverse});
const turnQ=(id,facing,right=true,rotation=0)=>q(id,P('You face '+names[facing][0]+'. Make one quarter-turn '+(right?'right':'left')+' without moving. Which direction do you face now?','你面向'+names[facing][1]+'，原地向'+(right?'右':'左')+'轉四分之一圈，現在面向哪方？'),dirs[(facing+(right?1:3))%4],options,P('Keep compass directions fixed. Follow the person’s facing arrow, then make the stated turn. Right is not always east. Stop and check a real compass before walking.','方位保持不變。跟著人物面向箭嘴，再按指示轉身。右方不一定是東。實際行走前先停下並用指南針確認。'),{kind:'dirperson',facing,turn:rotation});
const procedures=[
 [P('Before a real compass reading, what should you do?','實際讀指南針前應怎樣？'),'level',P('Hold it level and wait for the needle to settle','拿平並等指針穩定'),P('Tilt it and read while it swings','傾斜拿著，指針擺動時讀')],
 [P('How do you identify the north-seeking end?','怎樣辨認指向北的指針端？'),'instructions',P('Check that compass’s instructions with an adult','與成人查看該指南針的說明'),P('Assume every compass uses the same colour','假設所有指南針都用同一顏色')],
 [P('What establishes north in the room?','甚麼能確定房間的北方？'),'measure',P('A checked reading from a real compass','經檢查的真指南針讀數'),P('The top of a phone screen','手機畫面的上方')],
 [P('The needle changes near metal equipment. What next?','指針在金屬設備附近改變，應怎樣？'),'recheck',P('Ask an adult to move to a suitable place and recheck','請成人轉到適合地點再檢查'),P('Keep the first reading without checking','不檢查，沿用首次讀數')],
 [P('After measuring north, how do you place N/E/S/W floor cards?','量出北方後，怎樣放N/E/S/W地面卡？'),'align',P('Align the cards with the measured directions','依量出的方位放卡'),P('Put N wherever you happen to face','把N放在自己正面')],
 [P('You turn your body. What happens to the room’s north?','你轉身後，房間的北方怎樣？'),'fixed',P('It stays in the same direction; recheck it','方向不變，再檢查'),P('It turns with your body','跟著身體轉')],
 [P('Before walking along a measured direction, what do you need?','沿量出的方向行走前，需要甚麼？'),'clear',P('An adult-checked clear route and a confirmed direction','成人確認路線暢通及方向正確'),P('Only a correct screen answer','只需螢幕答對')],
 [P('How should you check direction during the short walk?','短程行走期間怎樣檢查方向？'),'stop',P('Stop before looking down to read the compass','先停步再低頭讀指南針'),P('Keep walking while looking down','一邊走一邊低頭看')],
 [P('What should you record after compass work?','指南針活動後應記錄甚麼？'),'observed',P('Actual readings, actions, words and any help','實際讀數、動作、說明及協助'),P('A screen score as proof of walking','以螢幕分數證明行走能力')],
 [P('If a partner walks from your instructions, what should be recorded separately?','伙伴按你的指示行走，甚麼應分開記錄？'),'separate',P('Your compass reading and the partner’s walking','你的指南針讀數與伙伴的行走'),P('Claim that you walked independently','聲稱你獨立行走')],
 [P('Does this diagram measure the actual room’s north?','此圖能量出真實房間的北方嗎？'),'model',P('No; it is a model, so use a real compass','不能；這是模型，要用真指南針'),P('Yes; screen up is always north','能；畫面上方永遠是北')]
];
const procedure=(id,i)=>{const[p,a,good,bad]=procedures[i];return q(id,p,a,[[a,good],['other',bad]],P('Read the steps in the correct answer. Think about what you would do first.','看看正確答案的步驟。想想第一步要做甚麼。'));};
const sets=(prefix,make,rows)=>({together:rows.slice(0,2).map((r,i)=>make(prefix+'-g'+i,...r)),practice:Object.fromEntries(levels.map((s,k)=>[s,rows.slice(2+k*3,5+k*3).map((r,i)=>make(prefix+'-'+s[0]+i,...r))]))});
const lessons=[
 {id:'p2-cardinal',title:P('Four directions and their short forms','四個方位與簡寫'),objective:[1],teach:[
 {text:P('North, east, south and west are four main directions. Their short forms are N, E, S and W. Read each name and point to its letter.','北、東、南、西是四個主要方位，簡寫為N、E、S、W。讀出名稱並指出字母。'),visual:{kind:'dirrose',turn:0}},
 {text:P('North and south are opposite; east and west are opposite. Going clockwise from north, the order is N, E, S, W. Walk your finger around the model.','北與南相反，東與西相反。由北順時針依次是N、E、S、W，用手指沿模型走一圈。'),visual:{kind:'dirrose',turn:0}},
 {text:P('Turn the paper. The north arrow now points to a different part of the page, but the order and opposite pairs remain. A diagram is not a measurement of your room.','轉動紙張，北箭嘴指向頁面的另一方，但次序及相反方位不變。示意圖不是房間方位的量度。'),visual:{kind:'dirrose',turn:1}}],practical:P('Make four name/letter cards and arrange opposite pairs around a paper compass. Read all four names aloud; rotate the paper and repeat. Record spoken names separately from screen choices.','製作四張名稱／字母卡，按相反方位放在紙指南針周圍。大聲讀四名稱，轉紙再試。口述另記。'),...sets('dn',name,[[0],[1,true],[2],[3],[0,true],[1],[2,true],[3,true],[0],[1,true],[2]])},
 {id:'p2-northarrow',title:P('Find north before reading a map','先找北，再看圖'),objective:[1],teach:[
 {text:P('The arrow marked N tells us north on this map. Start at O and look towards P. Here P is north of O. North is at the top in this example only.','標N的箭嘴表示圖中的北。從O看向P，此例P在O北方。這個例子的北方在上。'),visual:{kind:'dirmap',direction:0,turn:0}},
 {text:P('This map has been turned. The N arrow points right on the page. P is still north of O. Page up and geographical north are different ideas.','這圖轉動了，N箭嘴指向頁面右方，P仍在O北方。頁面向上與地理北方不同。'),visual:{kind:'dirmap',direction:0,turn:1}},
 {text:P('Use the N arrow to find the other directions. In this turned map P is east of O. Check the whole compass model, then try a map showing only N.','用N箭嘴找其他方位。在此轉動圖中，P在O東方。先查看完整方位模型，再試只有N的圖。'),visual:{kind:'dirmap',direction:1,turn:1}}],practical:P('Draw O and a point north of O with an N arrow. Turn the paper four ways and explain why the same sentence remains true. Then draw east, south and west examples.','畫O、O北方的一點及N箭嘴。把紙轉四個方向，解釋同一句為何仍正確，再畫東南西例子。'),...sets('da',map,[[0,0],[1,0],[2,0],[3,0],[0,0],[1,1],[2,1],[3,1],[0,2],[1,3],[2,3]])},
 {id:'p2-relativecompass',title:P('Say where one object is from another','說出兩物件的相對方位'),objective:[1],teach:[
 {text:P('Say the whole sentence: P is east of O. O is the reference object. Put your finger on O first, then look towards P.','說完整句：P在O東方。O是參照物，先把手指放在O，再看向P。'),visual:{kind:'dirmap',direction:1,turn:0}},
 {text:P('Swap the reference and target: O is west of P. The objects have not moved. Changing where you start reverses the direction.','交換參照物與目標：O在P西方。物件沒有移動，改變起點令方向相反。'),visual:{kind:'dirmap',direction:1,turn:0,reverse:true}},
 {text:P('Turn the diagram and repeat both sentences. Read the N arrow, not your own left or right. Explain which object you started from.','轉圖再說兩句。看N箭嘴，不用自己的左右判斷，說明由哪個物件看起。'),visual:{kind:'dirmap',direction:1,turn:3,reverse:true}}],practical:P('Use two labelled objects placed along a measured main direction. Say both relative-position sentences, then turn your body and repeat. Record the actual sentences and prompts.','把兩個有標記的物件放在量出的主要方位上。說兩句互換參照的句子，轉身後再說，記錄原句及提示。'),...sets('dr',map,[[1,0,false],[1,0,true],[0,0,true],[2,0,true],[3,0,false],[0,1,true],[1,2,true],[2,3,false],[3,1,true],[0,2,false],[2,2,true]])},
 {id:'p2-realcompass',title:P('Measure with a real compass','用真指南針量方位'),objective:[2],teach:[
 {text:P('Find the end of the needle that points north. A compass works best when it is held flat.','找出指針指向北方的那一端。拿平指南針，等指針停下來。')},
 {text:P('Find north, then the other three directions. Place removable N/E/S/W cards in the measured directions. Turn your body and recheck: north in the room has not changed.','找北，再找其他三方，依量出的方位放可移除N/E/S/W卡。轉身再查，房間北方不變。'),visual:{kind:'dirrose',turn:0}},
 {text:P('If the needle keeps moving, wait for it to settle. Nearby metal can change what it shows.','如果指針還在動，等它停下來。附近的金屬可能影響指針方向。')}],practical:P('Use a real compass to measure all four directions with an adult. Record place, instrument, each direction and recheck after turning, pupil’s actions/words and help (independent/prompted/not yet/not observed). A paper diagram or correct choice does not prove compass use.','與成人用真指南針量四方，記錄地點、儀器、各方位、轉身後重查、動作／原話及協助（獨立／提示／未能／未觀察）。紙圖及選對答案不能證明會用指南針。'),...sets('dc',procedure,Array.from({length:11},(_,i)=>[i]))},
 {id:'p2-turnwalk',title:P('Turn, check and follow a direction','轉身、確認及沿方位走'),objective:[1,2],teach:[
 {text:P('Try a quarter-turn right: north → east; south → west. Your facing changes; compass directions stay fixed. The model gives no marks.','試向右轉四分之一圈：面北→面東，面南→面西。面向改變，方位不變；模型不給分。'),visual:{kind:'dirturn',facing:0,turn:0}},
 {text:P('Plan a short route: from O go two small steps north to A. Stop. Turn and check east with the compass, then go two small steps east to B. Name each leg, not one diagonal direction for the whole route.','計劃短路線：從O向北走兩小步到A，停下，轉身並用指南針確認東，再向東走兩小步到B。逐段說方位，不把整條路說成斜方向。'),visual:{kind:'dirroute'}},
 {text:P('Trace the way back on the map. Go west from B to A. Then go south from A to O.','沿地圖看看回程。由 B 向西到 A，再由 A 向南到 O。'),visual:{kind:'dirroute'}}],practical:P('An adult checks a short route away from roads, stairs, water and vehicles. Measure north/east, walk the two legs, stopping to recheck, then explain the return. If a partner walks from the pupil’s instructions, record reading and walking separately. Keep observed actions and assistance, not a screen score.','成人先查短路線，遠離道路、樓梯、水及車輛。量北／東，分兩段行走，停下重查，再解釋回程。如伙伴代走，讀方位及行走分開記錄。記下觀察動作及協助，不以螢幕分數代替。'),...sets('dt',turnQ,[[0,true],[2,true],[0,false],[1,true],[3,false],[2,false],[3,true],[1,false],[0,true,1],[2,true,2],[1,false,3]])}
];
const directionPractice={
  "dn-n0": {
    "answer": "S",
    "prompt": [
      "North is marked N. Which letter goes directly opposite N on a compass?",
      "北方標上 N。指南針上正對 N 的位置要放哪個字母？"
    ],
    "hint": [
      "Think of the north–south pair.",
      "想想南北這一對方位。"
    ],
    "solution": [
      "South is opposite north, so use S.",
      "南和北相對，所以用 S。"
    ]
  },
  "dn-n1": {
    "answer": "W",
    "prompt": [
      "The east card is on one side of a table. Which letter belongs on the opposite side?",
      "桌子的一邊放了東方卡。對面應放哪個字母？"
    ],
    "hint": [
      "Which two directions form a pair across from each other?",
      "哪兩個方位互相相對？"
    ],
    "solution": [
      "West is opposite east. Its letter is W.",
      "西和東相對，西的簡寫是 W。"
    ]
  },
  "dn-n2": {
    "answer": "E",
    "prompt": [
      "A compass has cards N, S and W. Which letter is missing?",
      "方位盤上已有 N、S 和 W。還欠哪個字母？"
    ],
    "hint": [
      "Name each direction already shown.",
      "先說出已有的三個方位。"
    ],
    "solution": [
      "North, south and west are present. East is missing, so choose E.",
      "已有北、南、西，欠東方的 E。"
    ]
  },
  "dn-d0": {
    "answer": "W",
    "prompt": [
      "Jo puts S opposite E. Keep E in place. Which letter should replace S? Explain how you know.",
      "小欣把 S 放在 E 的對面。E 不動，應用哪個字母代替 S？說明理由。"
    ],
    "hint": [
      "Find the partner of E, then check where S belongs.",
      "先找 E 的對面，再想 S 應放在哪裏。"
    ],
    "solution": [
      "E means east. West is opposite east, so use W. S belongs opposite N.",
      "E 是東，對面是西，應放 W。S 應放在 N 的對面。"
    ]
  },
  "dn-d1": {
    "answer": "N",
    "prompt": [
      "Four cards are in a circle. Going clockwise they read E, S, W, □. Which letter goes in the gap? Explain how you know.",
      "四張卡圍成一圈，順時針依次是 E、S、W、□。空位要放哪個字母？說明理由。"
    ],
    "hint": [
      "Which card is opposite the gap?",
      "空位正對哪張卡？"
    ],
    "solution": [
      "The gap is opposite S. North is opposite south, so N fits.",
      "空位正對 S。北和南相對，所以填 N。"
    ]
  },
  "dn-d2": {
    "answer": "E",
    "prompt": [
      "A compass card is upside down. N points down the page and W points right. Which letter points left? Explain how you know.",
      "方位卡倒轉了，N 指向紙的下方，W 指向右方。哪個字母指向左方？說明理由。"
    ],
    "hint": [
      "Turning the paper keeps opposite pairs together.",
      "紙張轉動後，相對的方位仍然相對。"
    ],
    "solution": [
      "Left is opposite right. E is opposite W, so E points left.",
      "左和右相對，E 和 W 相對，所以 E 指向左方。"
    ]
  },
  "da-n0": {
    "answer": "E",
    "prompt": [
      "O is a school and P is a park. Which direction is the park from the school?",
      "O 是學校，P 是公園。公園在學校的哪一方？"
    ],
    "hint": [
      "Find N and turn a quarter turn clockwise to locate east.",
      "找出 N，順時針轉四分之一圈找東方。"
    ],
    "solution": [
      "N points right, so east points down the page from O to P.",
      "N 向右，東方便向下，正是從 O 到 P 的方向。"
    ]
  },
  "da-n1": {
    "answer": "S",
    "prompt": [
      "Start at O and look at P. Which direction are you facing?",
      "站在 O 望向 P，你面向哪一方？"
    ],
    "hint": [
      "Compare your line of sight with the N arrow.",
      "把視線和 N 箭嘴比較。"
    ],
    "solution": [
      "The N arrow points right. P is left of O on the page, opposite north, so you face south.",
      "N 向右，P 在紙上 O 的左邊，和北相對，所以面向南。"
    ]
  },
  "da-n2": {
    "answer": "W",
    "prompt": [
      "A train runs from O to P. Which compass direction does it travel?",
      "列車由 O 駛往 P，朝哪個方位行駛？"
    ],
    "hint": [
      "Use the north arrow as the starting point for the compass.",
      "依北箭嘴找出其他方位。"
    ],
    "solution": [
      "North points right. A quarter turn left from north points up the page, towards P. That is west.",
      "北向右，從北向左轉四分之一圈便指向紙的上方，即 P 的方向，這是西方。"
    ]
  },
  "da-d0": {
    "answer": "N",
    "prompt": [
      "Kit says P is south of O because it is lower on the page. Which direction is P from O? Explain how you know.",
      "小傑說 P 在圖中較低，所以在 O 的南方。P 實際在 O 的哪一方？說明理由。"
    ],
    "hint": [
      "Check what the arrow says about the bottom of the page.",
      "看看箭嘴指向紙的哪一邊。"
    ],
    "solution": [
      "The N arrow points down, just like the route from O to P. P is north of O.",
      "N 向下，與 O 到 P 的方向相同，所以 P 在 O 的北方。"
    ]
  },
  "da-d1": {
    "answer": "W",
    "prompt": [
      "Jo walks from P back to O. Which compass direction should she follow? Explain how you know.",
      "小欣由 P 走回 O，應朝哪一方走？說明理由。"
    ],
    "hint": [
      "Start at P. Check the N arrow before naming the return direction.",
      "從 P 出發，先看 N 箭嘴再說出回程方向。"
    ],
    "solution": [
      "N points left. East is up the page. The return path points down, so it goes west.",
      "N 向左，東方便向上。回程向下，所以向西走。"
    ]
  },
  "da-d2": {
    "answer": "S",
    "prompt": [
      "Turn the paper in your mind until N points up. Which direction is P from O after the turn? Explain how you know.",
      "想像把紙轉至 N 向上。轉動後 P 在 O 的哪一方？說明理由。"
    ],
    "hint": [
      "Turn both points and the arrow together.",
      "兩點要和箭嘴一起轉動。"
    ],
    "solution": [
      "O to P points right while N points left. They stay opposite, so P is south of O.",
      "O 到 P 向右，N 向左。轉動後兩者仍相對，所以 P 在 O 的南方。"
    ]
  },
  "dr-n0": {
    "answer": "S",
    "prompt": [
      "The library is at O. The bus stop is at P. Which direction is the library from the bus stop?",
      "圖書館在 O，巴士站在 P。圖書館在巴士站的哪一方？"
    ],
    "hint": [
      "Begin at the bus stop.",
      "由巴士站出發。"
    ],
    "solution": [
      "From P to O points left on the page, opposite the N arrow. The library is south.",
      "P 到 O 向左，與 N 箭嘴相反，圖書館在南方。"
    ]
  },
  "dr-n1": {
    "answer": "W",
    "prompt": [
      "A friend stands at P. Which way should they look to see O?",
      "朋友站在 P，要望向哪一方才看到 O？"
    ],
    "hint": [
      "Find P first. The arrow shows where north is.",
      "先找 P，箭嘴指示北方。"
    ],
    "solution": [
      "North points down. From P to O points right on the page, which is west.",
      "北向下，P 到 O 在紙上向右，即向西。"
    ]
  },
  "dr-n2": {
    "answer": "S",
    "prompt": [
      "You are at O. In which direction would you send a toy car straight to P?",
      "你在 O，要讓玩具車直駛到 P，應朝哪一方？"
    ],
    "hint": [
      "Use O as the starting point.",
      "以 O 為起點。"
    ],
    "solution": [
      "From O to P points away from north, so the car goes south.",
      "O 到 P 的方向與北相反，所以玩具車向南。"
    ]
  },
  "dr-d0": {
    "answer": "E",
    "prompt": [
      "Jo gives the direction from O to P as west. Kit needs the way back from P to O. What direction should Kit use? Explain how you know.",
      "小欣說由 O 到 P 向西。小傑要從 P 回到 O，應向哪一方？說明理由。"
    ],
    "hint": [
      "Swap the start and finish. What happens to the direction?",
      "交換起點和終點，方向會怎樣變？"
    ],
    "solution": [
      "The return direction is opposite west. Kit goes east.",
      "回程方向和西相反，小傑要向東。"
    ]
  },
  "dr-d1": {
    "answer": "S",
    "prompt": [
      "A sign at P should point to O. Kit copies the direction from O to P instead. Which way should the sign point? Explain how you know.",
      "P 的路牌要指向 O。小傑卻照抄了由 O 到 P 的方向。路牌應指向哪方？說明理由。"
    ],
    "hint": [
      "Put your finger where the sign stands.",
      "把手指放在路牌所在的位置。"
    ],
    "solution": [
      "O to P follows N. The sign points back from P to O, so it must point south.",
      "O 到 P 跟 N 同向。路牌要由 P 指回 O，所以指向南。"
    ]
  },
  "dr-d2": {
    "answer": "N",
    "prompt": [
      "O is a shop and P is a home. A child at home says the shop is south because it is lower on the page. Which direction is the shop from home? Explain how you know.",
      "O 是商店，P 是家。小朋友說商店在圖中較低，所以在家的南方。商店在家的哪一方？說明理由。"
    ],
    "hint": [
      "Compare the route from home to the shop with the arrow.",
      "把家到商店的方向和箭嘴比較。"
    ],
    "solution": [
      "From P to O points down, just like N. The shop is north of home.",
      "P 到 O 向下，和 N 同向，所以商店在家的北方。"
    ]
  },
  "dt-n0": {
    "answer": "N",
    "prompt": [
      "Start facing south. Make a half turn. Which way do you face?",
      "起初面向南，轉半圈後面向哪方？"
    ],
    "hint": [
      "A half turn takes you to the opposite direction.",
      "轉半圈後會面向相反方向。"
    ],
    "solution": [
      "South and north are opposite. You finish facing north.",
      "南和北相對，所以最後面向北。"
    ]
  },
  "dt-n1": {
    "answer": "E",
    "prompt": [
      "Face west. Make two quarter turns to the right. Which direction do you face?",
      "面向西，向右轉四分之一圈兩次，最後面向哪方？"
    ],
    "hint": [
      "Move one compass position at a time.",
      "每次移到下一個方位。"
    ],
    "solution": [
      "West to north, then north to east. You face east.",
      "從西轉到北，再從北轉到東，最後面向東。"
    ]
  },
  "dt-n2": {
    "answer": "E",
    "prompt": [
      "Face east. Turn a quarter turn left, then a quarter turn right. Which way do you face?",
      "面向東，先向左轉四分之一圈，再向右轉四分之一圈，最後面向哪方？"
    ],
    "hint": [
      "Compare the sizes and directions of the turns.",
      "比較兩次轉動的大小和方向。"
    ],
    "solution": [
      "The left turn takes you north. The right turn brings you back east.",
      "左轉後面向北，再右轉就回到東方。"
    ]
  },
  "dt-d0": {
    "answer": "W",
    "prompt": [
      "Start facing north. Kit says three quarter turns right give the same result as one quarter turn right. Which way do you face after three? Explain how you know.",
      "起初面向北。小傑說向右轉四分之一圈三次和一次的結果相同。轉三次後面向哪方？說明理由。"
    ],
    "hint": [
      "Trace three steps clockwise, starting at N.",
      "由 N 起順時針走三步。"
    ],
    "solution": [
      "North to east to south to west. One turn ends east, but three end west.",
      "從北轉到東、南、西。轉一次面向東，轉三次面向西。"
    ]
  },
  "dt-d1": {
    "answer": "E",
    "prompt": [
      "You start facing south. After a quarter turn you face west. If you had turned the other way instead, which direction would you face? Explain how you know.",
      "起初面向南，轉四分之一圈後面向西。如果改向另一邊轉四分之一圈，會面向哪方？說明理由。"
    ],
    "hint": [
      "Start both turns at S.",
      "兩次都要由 S 開始想。"
    ],
    "solution": [
      "From south, right leads west and left leads east. The other turn ends east.",
      "面向南時，右轉向西，左轉向東。改向另一邊轉就面向東。"
    ]
  },
  "dt-d2": {
    "answer": "S",
    "prompt": [
      "Face east. Turn a quarter turn left, then half a turn. Jo says you end facing north. Which way do you actually face? Explain how you know.",
      "面向東，先向左轉四分之一圈，再轉半圈。小欣說最後面向北。實際面向哪方？說明理由。"
    ],
    "hint": [
      "Use the direction after the first turn to start the second.",
      "從第一次轉身後的方位再轉。"
    ],
    "solution": [
      "The first turn ends north. A half turn from north ends south.",
      "第一次轉身後面向北，再轉半圈便面向南。"
    ]
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(item=>{
  const task=directionPractice[item.id];
  if(!task)return item;
  const updated={...item,...task,id:item.id+'-r2',options};
  if(item.id.startsWith('dn-'))updated.options=dirs.map(v=>[v,P(v,v)]);
  if(item.visual?.kind==='dirmap')updated.visual={...item.visual,reverse:['da-d1','dr-n0','dr-n1','dr-d0','dr-d1','dr-d2'].includes(item.id)};
  return updated;
 });
}
const check=[name('dk-1',1),name('dk-2',3,true),map('dk-3',0,1),map('dk-4',2,3),map('dk-5',1,2,true),map('dk-6',3,1,true),procedure('dk-7',1),procedure('dk-8',10),turnQ('dk-9',2,true),turnQ('dk-10',1,false,1)];
const D={version:1,path:'directions',code:'2S3',storageKey:'mathquiz-p2-directions-v1',title:P('Compass directions and positions','指南針方位與位置'),checkTitle:P('Direction sample check','方位抽樣小測'),intro:P('Name the four directions, read north arrows, describe relative positions, then measure and walk with a real compass. Practical observations remain separate from screen answers.','認識四方、讀北箭嘴及說相對位置，再用真指南針量方位及行走。實際觀察與螢幕答案分開。'),activity:'activities/p2-directions-ii.html',levels,lessons,check,checkRevisits:[0,0,1,1,2,2,3,3,4,4]};const compassPractice={
  "dc-n0": {
    "id": "dc-n0-r2",
    "type": "choice",
    "answer": "B",
    "prompt": [
      "A compass shows that the gate is north of you. You turn to face south. Where is the gate now?",
      "指南針顯示大門在你的北面。你轉身面向南。大門現在在哪裏？"
    ],
    "options": [
      [
        "A",
        [
          "Ahead",
          "前方"
        ]
      ],
      [
        "B",
        [
          "Behind",
          "後方"
        ]
      ],
      [
        "C",
        [
          "On your left",
          "左方"
        ]
      ]
    ],
    "hint": [
      "Which direction is opposite south?",
      "南的相反方向是哪一方？"
    ],
    "solution": [
      "The gate stays north. When you face south, north is behind you.",
      "大門仍在北面。面向南時，北在後方。"
    ],
    "explain": true
  },
  "dc-n1": {
    "id": "dc-n1-r2",
    "type": "choice",
    "answer": "C",
    "prompt": [
      "You face the north card. A friend puts the east card on your left. Where should it go?",
      "你面向北字卡。同學把東字卡放在你左方。應放在哪裏？"
    ],
    "options": [
      [
        "A",
        [
          "Behind you",
          "後方"
        ]
      ],
      [
        "B",
        [
          "On your left",
          "左方"
        ]
      ],
      [
        "C",
        [
          "On your right",
          "右方"
        ]
      ]
    ],
    "hint": [
      "Picture the four directions in clockwise order.",
      "想想四個方向的順時針次序。"
    ],
    "solution": [
      "One clockwise quarter turn from north points east. That is your right.",
      "從北順時針轉四分之一圈便是東，即你的右方。"
    ],
    "explain": true
  },
  "dc-n2": {
    "id": "dc-n2-r2",
    "type": "choice",
    "answer": "A",
    "prompt": [
      "Your compass needle points in different directions beside a metal cabinet. What should you do before marking north?",
      "在金屬櫃旁，指南針的指針指向不定。標出北方前應怎樣做？"
    ],
    "options": [
      [
        "A",
        [
          "Move away and check again",
          "離開金屬櫃再量度"
        ]
      ],
      [
        "B",
        [
          "Use the first reading",
          "用第一次讀數"
        ]
      ],
      [
        "C",
        [
          "Choose the middle direction",
          "選中間的方向"
        ]
      ]
    ],
    "hint": [
      "What nearby object might affect the needle?",
      "附近甚麼物件可能影響指針？"
    ],
    "solution": [
      "Metal can affect the reading. Move away, hold the compass level and let the needle settle before checking again.",
      "金屬可能影響讀數。遠離金屬櫃，平放指南針，待指針靜止後再核對。"
    ],
    "explain": true
  },
  "dc-d0": {
    "id": "dc-d0-r2",
    "type": "choice",
    "answer": "C",
    "prompt": [
      "A compass points north towards the door. Ho faces the door and puts east on his right. Yan faces Ho and says east must now be on her right. Where is east for Yan? Explain.",
      "指南針顯示門在北面。小豪面向門，把東字卡放在右方。欣欣面向小豪，說東也在她右方。東在欣欣哪一方？解釋原因。"
    ],
    "options": [
      [
        "A",
        [
          "Ahead",
          "前方"
        ]
      ],
      [
        "B",
        [
          "Right",
          "右方"
        ]
      ],
      [
        "C",
        [
          "Left",
          "左方"
        ]
      ]
    ],
    "hint": [
      "Which way is Yan facing? Does turning move the card?",
      "欣欣面向哪一方？轉身會移動字卡嗎？"
    ],
    "solution": [
      "Yan faces south. Her left is Ho’s right. The east card stays in the same place.",
      "欣欣面向南。她的左方就是小豪的右方，東字卡的位置沒有改變。"
    ],
    "explain": true
  },
  "dc-d1": {
    "id": "dc-d1-r2",
    "type": "choice",
    "answer": "A",
    "prompt": [
      "The compass confirms that the board is north of you. You face west. A friend says to turn left to face the board. Which turn works? Explain the error.",
      "指南針確認黑板在你的北面。你面向西。朋友叫你左轉面向黑板。應怎樣轉？解釋錯處。"
    ],
    "options": [
      [
        "A",
        [
          "Quarter turn right",
          "右轉四分之一圈"
        ]
      ],
      [
        "B",
        [
          "Quarter turn left",
          "左轉四分之一圈"
        ]
      ],
      [
        "C",
        [
          "Half turn",
          "轉半圈"
        ]
      ]
    ],
    "hint": [
      "Trace the directions around the compass starting at west.",
      "由西開始，沿指南針找出相鄰的方向。"
    ],
    "solution": [
      "From west a left turn points south. North is one quarter turn clockwise, to your right.",
      "面向西時左轉四分之一圈便向南。順時針右轉四分之一圈才向北。"
    ],
    "explain": true
  },
  "dc-d2": {
    "id": "dc-d2-r2",
    "type": "choice",
    "answer": "B",
    "prompt": [
      "A group marks north by a window. Their compass points elsewhere beside a steel shelf. Which check would help them decide? Explain why.",
      "一組同學在窗邊標出北方。在鋼架旁，指南針卻指向另一方。哪種核對方法較有用？解釋原因。"
    ],
    "options": [
      [
        "A",
        [
          "Vote on the two readings",
          "投票選一個讀數"
        ]
      ],
      [
        "B",
        [
          "Repeat away from metal",
          "遠離金屬再量幾次"
        ]
      ],
      [
        "C",
        [
          "Always trust the latest reading",
          "只相信最後的讀數"
        ]
      ]
    ],
    "hint": [
      "What changed between the two readings?",
      "兩次量度的環境有甚麼不同？"
    ],
    "solution": [
      "Steel may disturb the needle. Compare several steady readings away from metal before accepting a direction. A vote cannot test the compass.",
      "鋼架可能影響指針。遠離金屬，比較幾次穩定讀數才判斷方向。投票不能核對指南針。"
    ],
    "explain": true
  }
};
for(const level of ['normal','difficult']){
 const practice=lessons.find(l=>l.id==='p2-realcompass').practice;
 practice[level]=practice[level].map(q=>compassPractice[q.id]||q);
}
D.all=[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check];root.MathQuizP2Directions=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
