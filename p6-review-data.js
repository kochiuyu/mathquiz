((r)=>{const d={
  "sessions": [
    [
      "packs",
      "Packs and leftovers",
      "包裝與餘量"
    ],
    [
      "matching",
      "Matching quantities",
      "配對數量"
    ],
    [
      "changes",
      "Changing amounts",
      "數量改變"
    ],
    [
      "hidden",
      "Hidden lengths",
      "未知長度"
    ],
    [
      "turns",
      "Turns and openings",
      "轉動與張角"
    ],
    [
      "water",
      "Water records",
      "水量紀錄"
    ],
    [
      "round",
      "Round designs",
      "圓形設計"
    ],
    [
      "events",
      "Event plans",
      "活動計劃"
    ],
    [
      "journeys",
      "Journey records",
      "行程紀錄"
    ],
    [
      "folds",
      "Folded outlines",
      "摺合輪廓"
    ],
    [
      "observations",
      "Shared observations",
      "共同觀測"
    ],
    [
      "findings",
      "Presenting findings",
      "呈現結果"
    ]
  ],
  "items": [
    {
      "id": "a1",
      "session": "packs",
      "path": "division",
      "lesson": "p6-scaledown",
      "objectives": [
        "6N1.2",
        "6N1.4",
        "6N1.5"
      ],
      "prompt": [
        "There is 19.8 m of ribbon. Keep at least 1.2 m unused. Each display uses 2.4 m. How many complete displays can you make? How much ribbon remains?",
        "有19.8米絲帶，最少保留1.2米不用。每個展示用2.4米。最多做多少個完整展示？剩下多少米？"
      ],
      "answer": "7|3",
      "feedback": [
        "Only 18.6 m is available. Seven displays use 16.8 m, leaving 3 m in all. Eight would leave only 0.6 m.",
        "可用18.6米。七個用16.8米，共餘3米；八個只餘0.6米。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "estimate": true,
      "parts": [
        {
          "kind": "number"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "Complete displays",
          "完整展示（個）"
        ],
        [
          "Ribbon left (m)",
          "餘下絲帶（米）"
        ]
      ]
    },
    {
      "id": "a2",
      "session": "packs",
      "path": "division",
      "lesson": "p6-scaledown",
      "objectives": [
        "6N1.3",
        "6N1.5"
      ],
      "prompt": [
        "Share three 1.8 L jugs equally among four pots. Then remove 0.25 L from each pot. Find the amount in one pot and the total left.",
        "三壺各1.8升水平均分入四個盆，再從每盆取走0.25升。每盆及四盆合共剩多少升？"
      ],
      "answer": "1.1|4.4",
      "feedback": [
        "3 × 1.8 ÷ 4 − 0.25 = 1.1 L in each pot. Four pots hold 4.4 L. The removal happens four times.",
        "每盆3 × 1.8 ÷ 4 − 0.25 = 1.1升，四盆共4.4升；共取水四次。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "decimal"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "One pot (L)",
          "每盆（升）"
        ],
        [
          "All four pots (L)",
          "四盆合共（升）"
        ]
      ]
    },
    {
      "id": "b1",
      "session": "matching",
      "path": "conversion",
      "lesson": "p6-decimalfraction",
      "objectives": [
        "6N2.1"
      ],
      "prompt": [
        "Share 0.65 L equally between two cups. Write one cup’s amount as a fraction of a litre in lowest terms, then as a decimal.",
        "0.65升平均分入兩杯。把每杯的升數寫成最簡分數，再寫成小數。"
      ],
      "answer": "13/40|0.325",
      "feedback": [
        "0.65 ÷ 2 = 0.325 = 325/1000 = 13/40 L. The whole unit is one litre, not the original jug.",
        "0.65 ÷ 2 = 0.325 = 325/1000 = 13/40升；整體單位是一升，不是原來的一壺。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "fraction"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "Fraction (L)",
          "分數（升）"
        ],
        [
          "Decimal (L)",
          "小數（升）"
        ]
      ]
    },
    {
      "id": "b2",
      "session": "matching",
      "path": "conversion",
      "lesson": "p6-decimalfraction",
      "objectives": [
        "6N2.2"
      ],
      "prompt": [
        "Strip A is 3/8 m; strip B is 0.38 m. Rounded to hundredths, both labels say 0.38 m. Which is longer, and by how many metres? Explain why the labels hide the difference.",
        "A帶長3/8米，B帶長0.38米。取至百分位，兩標籤均為0.38米。哪條較長，差多少米？解釋標籤為何隱藏差異。"
      ],
      "answer": "B|0.005",
      "feedback": [
        "3/8 = 0.375 exactly. B is longer by 0.380 − 0.375 = 0.005 m. The hundredth labels are approximations, not proof of equal lengths.",
        "3/8 = 0.375是精確值。B長0.380 − 0.375 = 0.005米；百分位約數不是原長相等的證明。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "label"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "Longer strip: A or B",
          "較長：A或B"
        ],
        [
          "Difference (m)",
          "相差（米）"
        ]
      ]
    },
    {
      "id": "c1",
      "session": "changes",
      "path": "percent",
      "lesson": "p6-percentwhole",
      "objectives": [
        "6N3.1",
        "6N3.2",
        "6N3.3"
      ],
      "prompt": [
        "A sample label says 0.4% of 2,500 seeds sprouted. A pupil used 0.4 × 2,500. Repair the decimal multiplier and find the number of seeds.",
        "示例標籤：2 500粒種子有0.4%發芽。有人列式0.4 × 2 500。改正小數乘數，再找發芽粒數。"
      ],
      "answer": "0.004|10",
      "feedback": [
        "0.4% = 0.004, so 2,500 × 0.004 = 10. The whole is all 2,500 seeds.",
        "0.4% = 0.004，所以2 500 × 0.004 = 10；整體是全部2 500粒。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "decimal"
        },
        {
          "kind": "number"
        }
      ],
      "labels": [
        [
          "Decimal multiplier",
          "小數乘數"
        ],
        [
          "Seeds sprouted",
          "發芽粒數"
        ]
      ]
    },
    {
      "id": "c2",
      "session": "changes",
      "path": "percentuse",
      "lesson": "p6-partpercent",
      "objectives": [
        "6N4.1"
      ],
      "prompt": [
        "A game starts with 80 points. Add 25% of those 80 points, then subtract 12 points. Find the increase and the final score. Name the reference whole.",
        "遊戲開始有80分，先加原來80分的25%，再扣12分。增加多少分？最後有多少分？說明百分數的整體。"
      ],
      "answer": "20|88",
      "feedback": [
        "The increase is 80 × 25% = 20. The final score is 80 + 20 − 12 = 88; 25% refers to 80.",
        "增加80 × 25% = 20分，最後80 + 20 − 12 = 88分；25%以80為整體。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "number"
        },
        {
          "kind": "number"
        }
      ],
      "labels": [
        [
          "Increase (points)",
          "增加（分）"
        ],
        [
          "Final score",
          "最後分數"
        ]
      ]
    },
    {
      "id": "d1",
      "session": "hidden",
      "path": "equations",
      "lesson": "p6-keepequal",
      "objectives": [
        "6A1.1",
        "6A1.2"
      ],
      "prompt": [
        "Use 35% of a strip, then cut 6 cm from what remains. Now 20 cm is left. Let x be the original length in cm. Write the direct equation for the final piece, solve and substitute.",
        "紙帶先用了35%，再從餘下部分剪去6厘米，最後剩20厘米。設原長x厘米。列出最後餘長的直接方程，求解並代入。"
      ],
      "answer": "0.65x-6=20|40",
      "feedback": [
        "65% remains before the extra cut: 0.65x − 6 = 20. x = 40; checking gives 26 − 6 = 20 cm. The 6 cm is not 6%.",
        "額外剪去前剩65%：0.65x − 6 = 20。x = 40，代入26 − 6 = 20厘米；6厘米不是6%。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "equation"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "Equation for the remaining length",
          "剩下長度的方程"
        ],
        [
          "Original length x (cm)",
          "原長x（厘米）"
        ]
      ]
    },
    {
      "id": "d2",
      "session": "hidden",
      "path": "equations",
      "lesson": "p6-keepequal",
      "objectives": [
        "6A1.1",
        "6A1.2"
      ],
      "prompt": [
        "A rectangle is (x + 2) cm long and 1.5x cm wide. Its perimeter is 19 cm. Write a perimeter equation, solve for x, and check both side lengths.",
        "長方形長(x + 2)厘米、闊1.5x厘米，周界19厘米。列周界方程、求x，並檢查兩邊長。"
      ],
      "answer": "5x+4=19|3",
      "feedback": [
        "2(x + 2) + 2(1.5x) = 19 simplifies to 5x + 4 = 19. x = 3 gives sides 5 and 4.5 cm; their perimeter is 19 cm.",
        "2(x + 2) + 2(1.5x) = 19，可化成5x + 4 = 19。x = 3，邊長5及4.5厘米，周界19厘米。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "equation"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "Perimeter equation",
          "周界方程"
        ],
        [
          "x",
          "x"
        ]
      ]
    },
    {
      "id": "e1",
      "session": "turns",
      "path": "angles",
      "lesson": "p6-degree",
      "objectives": [
        "6M1.2"
      ],
      "prompt": [
        "Read the smaller and reflex openings from OA to OB. A pupil turns the whole page upside down and says the smaller opening becomes 60°. Is that claim right? Explain.",
        "讀OA至OB的較小角和反角。有人把整頁倒轉後，說較小角變成60°。這說法對嗎？解釋。"
      ],
      "answer": "120|240",
      "feedback": [
        "The smaller opening is 120°; the reflex is 240°. Turning the whole page keeps both rays together and changes neither opening. Read from the zero on OA.",
        "較小角120°，反角240°。整頁轉動時兩射線一同轉，張角不變；須從OA的0°起讀。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "diagram": "protractor",
      "parts": [
        {
          "kind": "number"
        },
        {
          "kind": "number"
        }
      ],
      "labels": [
        [
          "Smaller opening (°)",
          "較小張角（度）"
        ],
        [
          "Reflex opening (°)",
          "反角（度）"
        ]
      ]
    },
    {
      "id": "e2",
      "session": "turns",
      "path": "angles",
      "lesson": "p6-degree",
      "objectives": [
        "6M1.1",
        "6M1.3"
      ],
      "prompt": [
        "Asked to draw ∠ABC, a pupil draws rays AB and AC from A. Tick both ways to make the name agree with the drawing. Explain the vertex in each repair.",
        "要畫∠ABC，有人從A畫AB及AC射線。勾選兩個使名稱與圖吻合的方法，分別說明頂點。"
      ],
      "answer": "move,rename",
      "feedback": [
        "Moving the vertex to B makes ∠ABC; retaining A as vertex makes ∠BAC (or ∠CAB). The middle letter names the vertex. Changing scale alone fixes neither name nor vertex.",
        "頂點改B便是∠ABC；保留A為頂點便是∠BAC（或∠CAB）。中間字母為頂點，只換刻度不能修正名稱或頂點。"
      ],
      "kind": "names",
      "requiredReason": true,
      "options": [
        [
          "move",
          [
            "Redraw from B with rays BA and BC; keep ∠ABC",
            "從B重畫BA及BC，保留名稱∠ABC"
          ]
        ],
        [
          "rename",
          [
            "Keep the rays and rename it ∠BAC",
            "保留原射線，改名∠BAC"
          ]
        ],
        [
          "scale",
          [
            "Keep the rays and name; use the other scale",
            "射線和名稱不變，只換刻度"
          ]
        ]
      ]
    },
    {
      "id": "f1",
      "session": "water",
      "path": "volume",
      "lesson": "p6-cubicmillilitre",
      "objectives": [
        "6M2.1",
        "6M2.2"
      ],
      "prompt": [
        "Example tank: inside base 12 cm × 8 cm. The first stone raises water from 3.5 to 5 cm. Adding a second raises it to 5.75 cm. Both are fully submerged; no spills. Find the first stone’s volume in cm³ and both stones’ total in L.",
        "示例水槽內底12 × 8厘米。第一石令水深由3.5升至5厘米；再放第二石升至5.75厘米。兩石完全浸沒且無溢水。第一石體積多少立方厘米？兩石合共多少升？"
      ],
      "answer": "144|0.216",
      "feedback": [
        "First rise: 1.5 cm, so 144 cm³. Total rise: 2.25 cm, so 216 cm³ = 0.216 L. Do not add both final heights: they share the same initial water.",
        "首次上升1.5厘米，體積144立方厘米。總升幅2.25厘米，合共216立方厘米 = 0.216升。兩次讀數共用原水，不能把最後高度相加。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "diagram": "tank",
      "parts": [
        {
          "kind": "number"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "First stone (cm³)",
          "第一石（立方厘米）"
        ],
        [
          "Both stones (L)",
          "兩石合共（升）"
        ]
      ]
    },
    {
      "id": "f2",
      "session": "water",
      "path": "volume",
      "lesson": "p6-cubicmillilitre",
      "objectives": [
        "6M2.2"
      ],
      "prompt": [
        "Cork floats. Tie it to a 20 cm³ sinker so both are fully underwater. A full overflow cup collects 52 mL; ignore the thread volume. Find the cork’s volume. Would this repair work for dissolving salt? Explain.",
        "軟木會浮起，把它綁在20立方厘米沉物上，使兩者完全浸沒。滿溢水杯收集52毫升水，忽略線的體積。軟木體積多少？此方法適用於會溶解的鹽嗎？解釋。"
      ],
      "answer": "32",
      "feedback": [
        "Both objects displace 52 cm³, so cork is 52 − 20 = 32 cm³. Full immersion repairs floating, but does not stop salt dissolving; the solid must keep its volume.",
        "兩物共排52立方厘米水，軟木52 − 20 = 32立方厘米。完全浸沒可處理浮起問題，卻不能防止鹽溶解；固體須保留其體積。"
      ],
      "kind": "number",
      "requiredReason": true,
      "label": [
        "Cork volume (cm³)",
        "軟木體積（立方厘米）"
      ]
    },
    {
      "id": "g1",
      "session": "round",
      "path": "circumference",
      "lesson": "p6-circlemeasure",
      "objectives": [
        "6M3.2"
      ],
      "prompt": [
        "Trace the outside of this sign, including the notch. Use π = 3.14. What is its perimeter? Explain which straight edges and arc you counted.",
        "沿招牌外邊（包括凹口）走一圈。取π = 3.14。周界是多少？說明所算直邊及圓弧。"
      ],
      "answer": "60.56",
      "feedback": [
        "The straight edges total 18 + 18 + 8 + 2 + 2 = 48 cm. The semicircle arc is 3.14 × 4 = 12.56 cm. Total: 60.56 cm. The shared diameter is inside.",
        "直邊共18 + 18 + 8 + 2 + 2 = 48厘米；半圓弧長3.14 × 4 = 12.56厘米，合共60.56厘米。共有直徑在內部。"
      ],
      "kind": "decimal",
      "requiredReason": true,
      "diagram": "boundary",
      "label": [
        "Perimeter (cm)",
        "周界（厘米）"
      ]
    },
    {
      "id": "g2",
      "session": "round",
      "path": "circlearea",
      "lesson": "p6-rearrangecircle",
      "objectives": [
        "6M5.2"
      ],
      "prompt": [
        "Cut two circles of radius 3 cm from a 14 cm square. They do not overlap and lie inside it. Find the remaining area, using π = 3.14. Does that area alone prove that 46 labels of area 3 cm² will fit? Explain.",
        "從邊長14厘米的正方形內剪去兩個半徑3厘米的圓，兩圓不重疊。取π = 3.14，剩餘面積是多少？只憑面積可否保證放得下46張各3平方厘米的標籤？解釋。"
      ],
      "answer": "139.48",
      "feedback": [
        "196 − 2 × 3.14 × 3² = 139.48 cm². Although 46 × 3 = 138 cm², area alone does not prove fitting: label shapes and remaining spaces matter.",
        "196 − 2 × 3.14 × 3² = 139.48平方厘米。雖然46 × 3 = 138平方厘米，但能否放下還要看標籤形狀及剩餘空間。"
      ],
      "kind": "decimal",
      "requiredReason": true,
      "diagram": "cutouts",
      "label": [
        "Remaining area (cm²)",
        "剩餘面積（平方厘米）"
      ]
    },
    {
      "id": "h1",
      "session": "events",
      "path": "time",
      "lesson": "p6-hourminute",
      "objectives": [
        "6M4.1",
        "6M4.2"
      ],
      "prompt": [
        "A timer starts on Tuesday at 23:42 and runs for 58 minutes. Its warning sounds 15 minutes before it ends. When does the warning sound?",
        "計時器星期二23:42開始，運作58分鐘，結束前15分鐘響起提示。提示在何時響？"
      ],
      "answer": "wed25",
      "feedback": [
        "The warning is 43 minutes after 23:42: 18 minutes to midnight, then 25 minutes. It sounds Wednesday at 00:25.",
        "提示在開始43分鐘後：先18分鐘至午夜，再25分鐘，即星期三00:25。"
      ],
      "kind": "choice",
      "requiredReason": true,
      "options": [
        [
          "tue25",
          [
            "Tuesday 00:25",
            "星期二00:25"
          ]
        ],
        [
          "wed25",
          [
            "Wednesday 00:25",
            "星期三00:25"
          ]
        ],
        [
          "wed40",
          [
            "Wednesday 00:40",
            "星期三00:40"
          ]
        ]
      ]
    },
    {
      "id": "h2",
      "session": "events",
      "path": "speed",
      "lesson": "p6-speedmeaning",
      "objectives": [
        "6M4.4",
        "6M4.5",
        "6M4.6"
      ],
      "prompt": [
        "Example trials: A moves 44 m in 10 s; B moves 63 m in 15 s. Which is faster? Describe an equal-time trial that would check your comparison.",
        "示例試驗：A在10秒行44米；B在15秒行63米。誰較快？描述一個時間相同的試驗來檢查比較。"
      ],
      "answer": "a",
      "feedback": [
        "A: 4.4 m/s; B: 4.2 m/s. A is faster despite travelling less. Compare both over the same time, with the same distance unit.",
        "A為4.4米／秒，B為4.2米／秒；A雖路程較短但較快。可用相同時間及距離單位再比較。"
      ],
      "kind": "choice",
      "requiredReason": true,
      "options": [
        [
          "a",
          [
            "A",
            "A"
          ]
        ],
        [
          "b",
          [
            "B",
            "B"
          ]
        ],
        [
          "same",
          [
            "Same speed",
            "一樣快"
          ]
        ]
      ]
    },
    {
      "id": "i1",
      "session": "journeys",
      "path": "travel",
      "lesson": "p6-travelread",
      "objectives": [
        "6M4.8",
        "6M4.9"
      ],
      "prompt": [
        "The graph shows distance from the start. How many minutes were spent stopped? How far did the traveller move back towards the start?",
        "圖示離起點的距離。合共停了多少分鐘？向起點返回了多少米？"
      ],
      "answer": "6|120",
      "feedback": [
        "Stops last 4 and 2 minutes, totalling 6. The return goes from 180 m to 60 m from the start: 120 m travelled back, without reaching the start.",
        "停了4及2分鐘，共6分鐘。離起點由180米變60米，即返回120米，但未到起點。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "diagram": "journey",
      "parts": [
        {
          "kind": "number"
        },
        {
          "kind": "number"
        }
      ],
      "labels": [
        [
          "Stopped time (min)",
          "停留時間（分鐘）"
        ],
        [
          "Distance travelled back (m)",
          "返回路程（米）"
        ]
      ]
    },
    {
      "id": "i2",
      "session": "journeys",
      "path": "travel",
      "lesson": "p6-travelread",
      "objectives": [
        "6M4.1",
        "6M4.7",
        "6M4.8"
      ],
      "prompt": [
        "A 3.6 km walk takes 30 minutes moving and 6 minutes resting. Find the average speed for the whole trip and for moving time only. Explain why they differ.",
        "步行3.6公里，行走30分鐘，休息6分鐘。求全程平均速率及只計行走時間的速率，說明不同原因。"
      ],
      "answer": "6|7.2",
      "feedback": [
        "Whole trip: 36 min = 0.6 h; 3.6 ÷ 0.6 = 6 km/h. Moving: 30 min = 0.5 h; 3.6 ÷ 0.5 = 7.2 km/h. The trip includes the rest.",
        "全程36分鐘 = 0.6小時，速率6公里／小時；行走30分鐘 = 0.5小時，速率7.2公里／小時。全程包括休息。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "parts": [
        {
          "kind": "decimal"
        },
        {
          "kind": "decimal"
        }
      ],
      "labels": [
        [
          "Whole trip (km/h)",
          "全程（公里／小時）"
        ],
        [
          "Moving only (km/h)",
          "只計行走（公里／小時）"
        ]
      ]
    },
    {
      "id": "j1",
      "session": "folds",
      "path": "symmetry",
      "lesson": "p6-foldmatch",
      "objectives": [
        "6S1.1"
      ],
      "prompt": [
        "P and R have equal areas. Tick every dashed line that is an axis of symmetry. Explain why equal area does not settle the question; describe a matching or non-matching vertex.",
        "P與R面積相等。勾選所有是對稱軸的虛線。說明面積相等為何不足以判斷，並描述一個重合或不重合的頂點。"
      ],
      "answer": "R",
      "feedback": [
        "Only R’s horizontal midline is an axis. P’s other two vertices do not meet across its diagonal. Both shapes have the same base and height, but symmetry depends on matching the outline.",
        "只有R橫中線是對稱軸。P另兩頂點沿對角線摺合不重合。兩圖底和高相同，面積一樣，但對稱要看輪廓重合。"
      ],
      "kind": "names",
      "requiredReason": true,
      "diagram": "falseaxis",
      "options": [
        [
          "P",
          [
            "P: the parallelogram’s diagonal",
            "P：平行四邊形對角線"
          ]
        ],
        [
          "R",
          [
            "R: the rectangle’s horizontal midline",
            "R：長方形橫中線"
          ]
        ]
      ]
    },
    {
      "id": "j2",
      "session": "folds",
      "path": "symmetry",
      "lesson": "p6-foldmatch",
      "objectives": [
        "6S1.2"
      ],
      "prompt": [
        "Complete the shaded shape by reflecting it in the horizontal dashed line. Tick every square to shade below the line. Explain one matching pair.",
        "以橫虛線作對稱軸，完成陰影圖形。勾選軸下所有應塗格，並解釋一對對應格。"
      ],
      "answer": "A6,B5,B6,C4,C5,D4",
      "feedback": [
        "Rows 1 and 6 match, 2 and 5 match, 3 and 4 match. Columns stay the same. Check the complete outline.",
        "第1及6行、第2及5行、第3及4行對應，列不變。要檢查整個輪廓。"
      ],
      "kind": "names",
      "requiredReason": true,
      "diagram": "mirror",
      "options": [
        [
          "A4",
          [
            "A4",
            "A4"
          ]
        ],
        [
          "B4",
          [
            "B4",
            "B4"
          ]
        ],
        [
          "C4",
          [
            "C4",
            "C4"
          ]
        ],
        [
          "D4",
          [
            "D4",
            "D4"
          ]
        ],
        [
          "E4",
          [
            "E4",
            "E4"
          ]
        ],
        [
          "A5",
          [
            "A5",
            "A5"
          ]
        ],
        [
          "B5",
          [
            "B5",
            "B5"
          ]
        ],
        [
          "C5",
          [
            "C5",
            "C5"
          ]
        ],
        [
          "D5",
          [
            "D5",
            "D5"
          ]
        ],
        [
          "E5",
          [
            "E5",
            "E5"
          ]
        ],
        [
          "A6",
          [
            "A6",
            "A6"
          ]
        ],
        [
          "B6",
          [
            "B6",
            "B6"
          ]
        ],
        [
          "C6",
          [
            "C6",
            "C6"
          ]
        ],
        [
          "D6",
          [
            "D6",
            "D6"
          ]
        ],
        [
          "E6",
          [
            "E6",
            "E6"
          ]
        ]
      ]
    },
    {
      "id": "k1",
      "session": "observations",
      "path": "averages",
      "lesson": "p6-equalgroups",
      "objectives": [
        "6D1.1",
        "6D1.2",
        "6D1.3"
      ],
      "prompt": [
        "Four visits recorded 0, 6, ?, 10 birds. Their average was 5 birds. Find the missing count. Then find the new average if the zero is corrected to 8.",
        "四次觀察記錄0、6、?、10隻鳥，平均5隻。找未知數；若把0修正為8，新平均是多少？"
      ],
      "answer": "4|7",
      "feedback": [
        "The original total is 4 × 5 = 20; the missing count is 4. The corrected total is 28, still divided by four visits, giving 7. Zero is a recorded count, not missing data.",
        "原總數4 × 5 = 20，未知數4。修正後總數28，仍有四次觀察，平均7。0是有效記錄，不是缺漏。"
      ],
      "kind": "pair",
      "requiredReason": true,
      "estimate": true,
      "parts": [
        {
          "kind": "number"
        },
        {
          "kind": "number"
        }
      ],
      "labels": [
        [
          "Missing count (birds)",
          "未知隻數"
        ],
        [
          "Corrected average (birds)",
          "修正後平均（隻）"
        ]
      ]
    },
    {
      "id": "k2",
      "session": "observations",
      "path": "linegraphs",
      "lesson": "p6-barslines",
      "objectives": [
        "6D2.1",
        "6D2.3"
      ],
      "prompt": [
        "The graph uses example temperatures at 0, 2, 5 and 9 minutes. When is the gap between A and B greatest? Explain how you compared both series.",
        "圖示第0、2、5及9分鐘的示例溫度。A與B在哪些時間相差最大？說明怎樣比較兩線。"
      ],
      "answer": "zero-five",
      "feedback": [
        "The gaps are 2, 1, 2 and 1 °C. The largest gap occurs at both 0 and 5 minutes. Unequal time gaps use unequal horizontal spacing.",
        "溫差依次2、1、2及1°C，最大在第0及5分鐘。時間間隔不同，橫向距離也不同。"
      ],
      "kind": "choice",
      "requiredReason": true,
      "diagram": "lines",
      "options": [
        [
          "zero",
          [
            "Only 0 minutes",
            "只有第0分鐘"
          ]
        ],
        [
          "five",
          [
            "Only 5 minutes",
            "只有第5分鐘"
          ]
        ],
        [
          "zero-five",
          [
            "0 and 5 minutes",
            "第0及5分鐘"
          ]
        ],
        [
          "two-nine",
          [
            "2 and 9 minutes",
            "第2及9分鐘"
          ]
        ]
      ]
    },
    {
      "id": "l1",
      "session": "findings",
      "path": "piecharts",
      "lesson": "p6-piewhole",
      "objectives": [
        "6D3.1",
        "6D3.2"
      ],
      "prompt": [
        "Example surveys: A has 80 pupils, with 30% choosing walking. B has 45% choosing walking, but its total is missing. Which conclusion is supported? Give two possible B totals: one with fewer walkers than A, one with more.",
        "示例調查：A有80人，30%步行；B有45%步行，總數不詳。哪個結論有根據？舉兩個可能B總數，一個令B步行人數較少，一個較多。"
      ],
      "answer": "unknown",
      "feedback": [
        "A has 24 walkers. If B has 40 pupils, 18 walk; if B has 80 pupils, 36 walk. Both fit B’s 45%. The missing total prevents a count comparison.",
        "A有24人步行。若B共40人，18人步行；若共80人，36人步行，都符合45%。欠總數便不能比較人數。"
      ],
      "kind": "choice",
      "requiredReason": true,
      "diagram": "pies",
      "options": [
        [
          "b",
          [
            "B must have more walkers",
            "B步行人數必較多"
          ]
        ],
        [
          "a",
          [
            "A must have more walkers",
            "A步行人數必較多"
          ]
        ],
        [
          "unknown",
          [
            "We cannot decide the counts from these shares alone",
            "單憑份額不能比較人數"
          ]
        ]
      ]
    },
    {
      "id": "l2",
      "session": "findings",
      "path": "statistics",
      "lesson": "p6-chartpurpose",
      "objectives": [
        "6D4.1",
        "6D4.2"
      ],
      "prompt": [
        "Example counts: Tuesday 5, Wednesday 7, Saturday 6. A bar chart starting at 4 makes Wednesday look three times Tuesday. Tick both valid repairs for showing change. Explain a supported conclusion.",
        "示例數據：星期二5、星期三7、星期六6。棒形圖由4起畫，使星期三看似星期二的三倍。勾選兩個可用來顯示變化的修正，並說一個有根據結論。"
      ],
      "answer": "bars,line",
      "feedback": [
        "Use zero-based bars, or a labelled line graph with correct day spacing. Keep 5, 7 and 6 unchanged. Wednesday is 2 above Tuesday, not three times as many. Neither chart explains the cause.",
        "可用由0開始的棒形圖，或按實際日距畫折線圖，並保留5、7、6。星期三多2，不是三倍。圖不能解釋原因。"
      ],
      "kind": "names",
      "requiredReason": true,
      "options": [
        [
          "bars",
          [
            "Bars from zero; keep 5, 7, 6",
            "棒形圖由0開始，保留5、7、6"
          ]
        ],
        [
          "line",
          [
            "Line graph; use real day gaps and keep all values",
            "折線圖按實際日距，保留原數"
          ]
        ],
        [
          "round",
          [
            "Change the counts to 5, 10, 5",
            "把數據改成5、10、5"
          ]
        ]
      ]
    }
  ],
  "stations": [
    [
      "p1",
      "Number representations and division",
      "數的表示與除法",
      "In short visits: show all four decimal-division types with place-value materials and columns. Keep a first estimate, exact/rounded answers, whole-item leftovers and four-quantity order. Compare equal fractions/decimals and a rounded tie. Record the actual example for each objective.",
      "分短次進行：用位值材料及直式展示四類小數除法。保留先估後算、精確／近似值、完整件數與餘量、四數混合運算。比較相等分數／小數及約數相同的例子。逐項記實際任務。",
      "division",
      [
        "6N1.1",
        "6N1.2",
        "6N1.3",
        "6N1.4",
        "6N1.5",
        "6N2.1",
        "6N2.2"
      ]
    ],
    [
      "p2",
      "Percentages and reference wholes",
      "百分數與整體",
      "Build reference wholes; convert fraction, decimal and percent forms. Include above 100% and below 1%. Model parts, original amounts and given increases/decreases; keep change separate from new total.",
      "製作參照整體，轉換分數、小數及百分數，包括大於100%和小於1%。展示部分、原量及指定增減，分清改變量與新總量。",
      "percentuse",
      [
        "6N3.1",
        "6N3.2",
        "6N3.3",
        "6N4.1"
      ]
    ],
    [
      "p3",
      "Balanced equations",
      "平衡方程",
      "Use equal changes for ax ± b = c, ax = c, x/a = c, a(x ± b) = c, (x ± b)/a = c and dx ± ex = f. Use fraction/decimal values where appropriate; d and e are whole numbers. Define unknowns in a new original-amount and shape problem. Keep first steps, units and correct/incorrect substitutions.",
      "用相等改變處理ax ± b = c、ax = c、x/a = c、a(x ± b) = c、(x ± b)/a = c、dx ± ex = f。適當用分數／小數，d和e為整數。用新的原量及圖形題設未知數，保留首次步驟、單位及正誤代入。",
      "equations",
      [
        "6A1.1",
        "6A1.2"
      ]
    ],
    [
      "p4",
      "Real angle work",
      "實際量角畫角",
      "Fold reference angles. Estimate, position a real protractor, measure/name rotated and reflex angles. Draw new targets and measure again without erasing first marks. Keep tools, targets, original and repeat measurements.",
      "摺參照角。先估計，再用實體量角器量度及命名轉向角、反角。畫新角後覆量，不擦原線；記工具、目標及首次／覆量讀數。",
      "angles",
      [
        "6M1.1",
        "6M1.2",
        "6M1.3"
      ]
    ],
    [
      "p5",
      "Capacity and displacement",
      "容量與排水",
      "Use real cm³/mL and litre references, inside dimensions and tank/cup/overflow methods. Select suitable solids. Predict first; keep original and repeat readings, units, spill/dissolving/floating problems and actual assistance.",
      "用實際立方厘米／毫升及升參照、內部尺寸和水槽／量杯／溢水方法。選適合固體，先預測，再記首次及重測、單位、溢漏／溶解／浮起問題及協助。",
      "volume",
      [
        "6M2.1",
        "6M2.2"
      ]
    ],
    [
      "p6",
      "Circles and rearrangements",
      "圓與重排",
      "Measure three real circles and repeat to investigate π. Trace a new composite boundary. Rearrange all paper sectors; explain approximate base πr and height r. Compare area methods and square units. Keep predictions, diagrams and actual measurements separately.",
      "量三個實體圓並覆量，探討π；沿新複合圖外邊走一圈。重排所有紙扇形，解釋近似底πr及高r。比較面積方法與平方單位，分開保留預測、圖及實測。",
      "circlearea",
      [
        "6M3.1",
        "6M3.2",
        "6M5.1",
        "6M5.2"
      ]
    ],
    [
      "p7",
      "Time and movement",
      "時間與移動",
      "Across short trials: convert units, time an actual interval, watch speed differences and compare equal time/distance. Use consistent tiles/beats and interpret m/s or km/h. Measure a toy/walking journey with a stop and draw a labelled distance-from-start graph. Keep first timing, repeats, roles and uncertainty.",
      "分短次試驗：換算單位、量實際時段、觀察快慢及比較相同時間／路程。用一致磚格／拍子，解釋米／秒或公里／小時。量玩具／步行含停留的行程，畫離起點距離圖。記首次、覆量、分工及誤差。",
      "travel",
      [
        "6M4.1",
        "6M4.2",
        "6M4.3",
        "6M4.4",
        "6M4.5",
        "6M4.6",
        "6M4.7",
        "6M4.8",
        "6M4.9"
      ]
    ],
    [
      "p8",
      "Symmetric making",
      "製作對稱圖形",
      "Fold and test varied outlines and every proposed axis. Challenge an equal-area false axis. Complete vertical, horizontal and sloping halves; cut a pupil-designed shape with suitable help. Retain original drawings and revisions.",
      "摺合不同輪廓並檢查每條候選軸，反駁等面積假軸。完成直、橫、斜軸的另一半，適當協助下剪自設圖形；保留原圖及修改。",
      "symmetry",
      [
        "6S1.1",
        "6S1.2"
      ]
    ],
    [
      "p9",
      "Average as sharing",
      "平均與均分",
      "Move counters without changing the total or group count. Predict an average line, use a real zero entry, recover a hidden datum and explain the actual source, units and group count. Keep first predictions and changes.",
      "移動籌碼而保留總數和組數。預測平均線，包含有效0數據，找未知項並解釋實際來源、單位和組數；保留先預測及修改。",
      "averages",
      [
        "6D1.1",
        "6D1.2",
        "6D1.3"
      ]
    ],
    [
      "p10",
      "Present and question data",
      "呈現及質疑數據",
      "Keep a suitable source table, dates and units. Construct one and two line series with correct spacing; interpret supplied pies. Choose another valid display, compare scales, repair misleading features, communicate a supported claim and limitation. Record actual response or no response.",
      "保留合適原表、日期及單位，按正確間距畫單線及雙線圖，讀提供的圓形圖。另選有效圖，對比刻度、修正誤導，表達有根據結論和限制；記實際回應或未有回應。",
      "statistics",
      [
        "6D2.1",
        "6D2.2",
        "6D2.3",
        "6D3.1",
        "6D3.2",
        "6D4.1",
        "6D4.2"
      ]
    ]
  ]
};d.objectiveLabels={"6N1.1": ["Divide by 10, 100, 1000", "除以10、100、1000"], "6N1.2": ["Divide by 0.1, 0.01, 0.001", "除以0.1、0.01、0.001"], "6N1.3": ["Four decimal-division types", "四類小數除法"], "6N1.4": ["Order with up to four quantities", "最多四數運算次序"], "6N1.5": ["Decimal division problems", "小數除法應用"], "6N2.1": ["Fraction and decimal forms", "分數小數互換"], "6N2.2": ["Compare fractions and decimals", "比較分數小數"], "6N3.1": ["Meaning of percentage", "百分數意義"], "6N3.2": ["Convert percent and decimal", "百分數小數互換"], "6N3.3": ["Convert percent and fraction", "百分數分數互換"], "6N4.1": ["Percentage problems", "百分數應用"], "6A1.1": ["Solve the six equation forms", "解六類方程"], "6A1.2": ["Use equations in problems", "用方程解題"], "6M1.1": ["Degrees and angle references", "角度單位與參照"], "6M1.2": ["Measure angles", "量度角"], "6M1.3": ["Draw angles", "畫角"], "6M2.1": ["Volume and capacity units", "體積容量單位"], "6M2.2": ["Displaced water", "排水體積"], "6M3.1": ["Explore circumference and π", "探索圓周與π"], "6M3.2": ["Circle boundaries", "圓形邊界計算"], "6M4.1": ["Time unit conversion", "時間單位換算"], "6M4.2": ["Time intervals", "時間間隔"], "6M4.3": ["Observe speed", "觀察快慢"], "6M4.4": ["Compare speed", "比較速率"], "6M4.5": ["Consistent speed units", "一致速率單位"], "6M4.6": ["Standard speed units", "標準速率單位"], "6M4.7": ["Distance, time and speed", "路程時間速率關係"], "6M4.8": ["Journey problems", "行程應用"], "6M4.9": ["Travel graphs", "行程圖"], "6M5.1": ["Explore circle area", "探索圓面積"], "6M5.2": ["Circle area problems", "圓面積應用"], "6S1.1": ["Identify symmetry", "辨認軸對稱"], "6S1.2": ["Make symmetric figures", "製作軸對稱圖形"], "6D1.1": ["Average as sharing", "平均與均分"], "6D1.2": ["Calculate averages", "計算平均數"], "6D1.3": ["Average problems", "平均數應用"], "6D2.1": ["Read line graphs", "讀折線圖"], "6D2.2": ["Construct line graphs", "製作折線圖"], "6D2.3": ["Interpret two series", "判讀雙線圖"], "6D3.1": ["Read pie charts", "讀圓形圖"], "6D3.2": ["Interpret pie charts", "判讀圓形圖"], "6D4.1": ["Choose suitable charts", "選合適統計圖"], "6D4.2": ["Question misleading charts", "判讀誤導統計圖"]};r.MathQuizP6ReviewData=d;if(typeof module!=="undefined")module.exports=d;})(typeof window!=="undefined"?window:globalThis);
