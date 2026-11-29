((r)=>{const d={
  "sessions": [
    [
      "trip",
      "Trip supplies",
      "出遊用品"
    ],
    [
      "collections",
      "Collections",
      "收集物品"
    ],
    [
      "orders",
      "Orders",
      "訂單"
    ],
    [
      "paper",
      "Paper and ribbon",
      "紙張與絲帶"
    ],
    [
      "labels",
      "Labels and amounts",
      "標籤與數量"
    ],
    [
      "displays",
      "Displays",
      "展示設計"
    ],
    [
      "shapes",
      "Paper shapes",
      "紙圖形"
    ],
    [
      "places",
      "Places and routes",
      "地點與路線"
    ],
    [
      "library",
      "Library counts",
      "圖書數量"
    ]
  ],
  "items": [
    {
      "id": "a1",
      "session": "trip",
      "prompt": [
        "Each of 24 classes needs 137 stickers. How many stickers are needed?",
        "24班，每班需要137張貼紙。共需多少張？"
      ],
      "answer": "3288",
      "feedback": [
        "137 × 24 = 3,288 stickers. Compare this with your original estimate.",
        "137 × 24 = 3288張。與原估算比較。"
      ],
      "path": "multiply",
      "lesson": "p4-productstories",
      "objectives": [
        "4N1.1",
        "4N1.3"
      ],
      "kind": "number",
      "estimate": true,
      "label": [
        "Stickers",
        "貼紙數"
      ]
    },
    {
      "id": "a2",
      "session": "trip",
      "prompt": [
        "587 pupils travel in coaches with 28 seats each. What is the fewest coaches needed?",
        "587名學生乘旅遊巴，每輛28座。最少需多少輛？"
      ],
      "answer": "21",
      "feedback": [
        "587 ÷ 28 = 20 remainder 27. Twenty coaches leave 27 pupils, so use 21.",
        "587 ÷ 28 = 20餘27。20輛尚有27人未有座位，所以需21輛。"
      ],
      "path": "division",
      "lesson": "p4-capacitydivision",
      "objectives": [
        "4N2.1",
        "4N2.3"
      ],
      "kind": "number",
      "label": [
        "Coaches",
        "旅遊巴輛數"
      ]
    },
    {
      "id": "b1",
      "session": "collections",
      "prompt": [
        "Pack 46 red cards and 69 blue cards into identical packs. Use every card. What is the greatest number of packs?",
        "把46張紅卡及69張藍卡分成相同的卡包，用盡所有卡。最多可分多少包？"
      ],
      "answer": "23",
      "feedback": [
        "Common factors of 46 and 69 are 1 and 23. Each of 23 packs has 2 red and 3 blue cards.",
        "46與69的公因數是1及23。23包，每包2張紅卡、3張藍卡。"
      ],
      "path": "common",
      "lesson": "p4-listhcf",
      "objectives": [
        "4N3.2",
        "4N4.1",
        "4N4.2"
      ],
      "kind": "number",
      "label": [
        "Packs",
        "包數"
      ]
    },
    {
      "id": "b2",
      "session": "collections",
      "prompt": [
        "Two lights flash together now. One flashes every 18 seconds; the other every 28 seconds. In how many seconds will they next flash together?",
        "兩盞燈現在同時閃亮，一盞每18秒閃一次，另一盞每28秒閃一次。再過多少秒會同時閃亮？"
      ],
      "answer": "252",
      "feedback": [
        "The first shared positive multiple of 18 and 28 is 252.",
        "18及28的最小正公倍數是252。"
      ],
      "path": "common",
      "lesson": "p4-listlcm",
      "objectives": [
        "4N4.1",
        "4N4.2"
      ],
      "kind": "number",
      "label": [
        "Seconds",
        "秒數"
      ]
    },
    {
      "id": "c1",
      "session": "orders",
      "prompt": [
        "11 identical notebooks cost $187. At the same price each, what do 16 cost?",
        "11本同款筆記簿售187元。單價相同，16本售多少元？"
      ],
      "answer": "272",
      "feedback": [
        "One costs 187 ÷ 11 = $17. Sixteen cost 17 × 16 = $272.",
        "每本187 ÷ 11 = 17元。16本售17 × 16 = 272元。"
      ],
      "path": "mixed",
      "lesson": "p4-findonefirst",
      "objectives": [
        "4N5.4"
      ],
      "kind": "number",
      "label": [
        "Cost ($)",
        "價錢（元）"
      ]
    },
    {
      "id": "c2",
      "session": "orders",
      "prompt": [
        "Work out 125 × (8 + 16) − 900 ÷ 3.",
        "計算125 × (8 + 16) − 900 ÷ 3。"
      ],
      "answer": "2700",
      "feedback": [
        "Brackets: 24. Then 125 × 24 = 3,000 and 900 ÷ 3 = 300. Finally 3,000 − 300 = 2,700.",
        "括號內是24。先算125 × 24 = 3000及900 ÷ 3 = 300，再算3000 − 300 = 2700。"
      ],
      "path": "mixed",
      "lesson": "p4-fivenumbers",
      "objectives": [
        "4N5.1",
        "4N5.2",
        "4N5.3"
      ],
      "kind": "number"
    },
    {
      "id": "d1",
      "session": "paper",
      "prompt": [
        "Each full strip is 1. Write the shaded amount as a mixed number in lowest terms.",
        "每條完整紙條表示1。用最簡帶分數寫出塗色的量。"
      ],
      "answer": "2 7/8",
      "feedback": [
        "23 eighths = 2 wholes and 7 eighths: 2 7/8. The equal wholes matter.",
        "23個八分之一 = 2個整體及八分之七，即2 7/8。各整體必須等大。"
      ],
      "path": "fractions",
      "lesson": "p4-fractionimproper",
      "objectives": [
        "4N6.2",
        "4N6.3"
      ],
      "kind": "fraction",
      "diagram": "strips",
      "form": "mixed"
    },
    {
      "id": "d2",
      "session": "paper",
      "prompt": [
        "A ribbon is 3 7/12 m long. Cut off 1 11/12 m, then join on 5/12 m. What is its new length? Use lowest terms.",
        "絲帶長3 7/12米，剪去1 11/12米，再接上5/12米。現長多少米？用最簡分數。"
      ],
      "answer": "2 1/12",
      "feedback": [
        "3 7/12 − 1 11/12 + 5/12 = 43/12 − 23/12 + 5/12 = 25/12 = 2 1/12 m.",
        "3 7/12 − 1 11/12 + 5/12 = 43/12 − 23/12 + 5/12 = 25/12 = 2 1/12米。"
      ],
      "path": "fractionops",
      "lesson": "p4-mixfractionsteps",
      "objectives": [
        "4N6.5",
        "4N6.6",
        "4N6.7"
      ],
      "kind": "fraction",
      "label": [
        "Length (m)",
        "長度（米）"
      ]
    },
    {
      "id": "e1",
      "session": "labels",
      "prompt": [
        "Compare the amounts: 0.6800 L ___ 17/25 L.",
        "比較容量：0.6800升 ___ 17/25升。"
      ],
      "answer": "equal",
      "feedback": [
        "17/25 = 68/100 = 0.68. The two trailing zeros do not change the amount.",
        "17/25 = 68/100 = 0.68，末尾兩個0不改變數值。"
      ],
      "path": "decimals",
      "lesson": "p4-comparedecimals",
      "objectives": [
        "4N7.1",
        "4N7.2",
        "4N7.3"
      ],
      "kind": "choice",
      "options": [
        [
          "less",
          [
            "<",
            "<"
          ]
        ],
        [
          "equal",
          [
            "=",
            "="
          ]
        ],
        [
          "greater",
          [
            ">",
            ">"
          ]
        ]
      ]
    },
    {
      "id": "e2",
      "session": "labels",
      "prompt": [
        "A class has $96.45. It spends $28.70, then receives $17.85. How much money does it have now?",
        "班費有96.45元，支出28.70元後，再收到17.85元。現有多少元？"
      ],
      "answer": "85.60",
      "feedback": [
        "96.45 − 28.70 + 17.85 = 85.60. Align the decimal points.",
        "96.45 − 28.70 + 17.85 = 85.60，小數點須對齊。"
      ],
      "path": "decimalops",
      "lesson": "p4-decimalstories",
      "objectives": [
        "4N8.1",
        "4N8.2",
        "4N8.3"
      ],
      "kind": "decimal",
      "estimate": true,
      "label": [
        "Money ($)",
        "金額（元）"
      ]
    },
    {
      "id": "f1",
      "session": "displays",
      "prompt": [
        "Find the perimeter of this display board. Use the labelled lengths.",
        "求這塊展示板的周界，用圖上標示長度。"
      ],
      "answer": "44",
      "feedback": [
        "Follow the outside: 11 + 4 + 4 + 3 + 15 + 7 = 44 cm. An internal join is not part of the perimeter.",
        "沿外邊：11 + 4 + 4 + 3 + 15 + 7 = 44厘米，內部接縫不計入周界。"
      ],
      "path": "perimeter",
      "lesson": "p4-joinedboundary",
      "objectives": [
        "4M1.1",
        "4M1.3"
      ],
      "kind": "number",
      "diagram": "boundary",
      "label": [
        "Perimeter (cm)",
        "周界（厘米）"
      ]
    },
    {
      "id": "f2",
      "session": "displays",
      "prompt": [
        "A rectangle has area 238 cm² and length 17 cm. Find its width and perimeter. Explain why 238 is not its perimeter.",
        "長方形面積238平方厘米，長17厘米。求闊及周界，並解釋為何238不是周界。"
      ],
      "answer": "14|62",
      "feedback": [
        "Width: 238 ÷ 17 = 14 cm. Perimeter: (17 + 14) × 2 = 62 cm. Area measures the surface; perimeter measures the boundary.",
        "闊：238 ÷ 17 = 14厘米。周界：(17 + 14) × 2 = 62厘米。面積量度表面，周界量度邊界。"
      ],
      "path": "area",
      "lesson": "p4-rectanglearea",
      "objectives": [
        "4M2.7",
        "4M1.3"
      ],
      "kind": "pair",
      "labels": [
        [
          "Width (cm)",
          "闊（厘米）"
        ],
        [
          "Perimeter (cm)",
          "周界（厘米）"
        ]
      ],
      "requiredReason": true
    },
    {
      "id": "g1",
      "session": "shapes",
      "prompt": [
        "Both frames use four equal 9 cm strips. Tick every name that applies to BOTH frames.",
        "兩個框各用四條等長9厘米紙條，勾選兩框均適用的所有名稱。"
      ],
      "answer": "para,quad,rhombus",
      "feedback": [
        "Both are quadrilaterals, parallelograms and rhombuses. Only B is also a rectangle and square; A has an acute corner.",
        "兩者均是四邊形、平行四邊形及菱形。只有B亦是長方形及正方形，A有銳角。"
      ],
      "path": "shapes",
      "lesson": "p4-allshapenames",
      "objectives": [
        "4S1.3"
      ],
      "kind": "names",
      "diagram": "rhombus",
      "options": [
        [
          "quad",
          [
            "Quadrilateral",
            "四邊形"
          ]
        ],
        [
          "para",
          [
            "Parallelogram",
            "平行四邊形"
          ]
        ],
        [
          "rhombus",
          [
            "Rhombus",
            "菱形"
          ]
        ],
        [
          "rectangle",
          [
            "Rectangle",
            "長方形"
          ]
        ],
        [
          "square",
          [
            "Square",
            "正方形"
          ]
        ],
        [
          "triangle",
          [
            "Triangle",
            "三角形"
          ]
        ]
      ]
    },
    {
      "id": "g2",
      "session": "shapes",
      "prompt": [
        "Cut this hexagon along AC and AD. Count the sides of all THREE pieces altogether.",
        "沿AC及AD剪開這個六邊形，三塊圖形合共多少條邊？"
      ],
      "answer": "10",
      "feedback": [
        "ABC and ACD are triangles; ADEF has four sides. Altogether: 3 + 3 + 4 = 10 sides. Each cut is counted on both pieces it touches.",
        "ABC及ACD是三角形，ADEF有四邊，合共3 + 3 + 4 = 10邊。每條剪口在相鄰兩塊各計一次。"
      ],
      "path": "cutbuild",
      "lesson": "p4-cutcorners",
      "objectives": [
        "4S2.1"
      ],
      "kind": "number",
      "diagram": "cut",
      "label": [
        "Sides altogether",
        "邊數總和"
      ]
    },
    {
      "id": "h1",
      "session": "places",
      "prompt": [
        "What direction is the observatory from the garden? Use the north arrow.",
        "天文台在花園的哪個方向？留意北箭嘴。"
      ],
      "answer": "SW",
      "feedback": [
        "Start at the garden. The observatory is left and up on the page. North points right, so the direction is southwest.",
        "以花園為起點，天文台在紙面左上方。北向右，所以方向是西南。"
      ],
      "path": "directions",
      "lesson": "p4-turnthemap",
      "objectives": [
        "4S3.1"
      ],
      "kind": "choice",
      "diagram": "map",
      "options": [
        [
          "N",
          [
            "N",
            "北"
          ]
        ],
        [
          "NE",
          [
            "NE",
            "東北"
          ]
        ],
        [
          "E",
          [
            "E",
            "東"
          ]
        ],
        [
          "SE",
          [
            "SE",
            "東南"
          ]
        ],
        [
          "S",
          [
            "S",
            "南"
          ]
        ],
        [
          "SW",
          [
            "SW",
            "西南"
          ]
        ],
        [
          "W",
          [
            "W",
            "西"
          ]
        ],
        [
          "NW",
          [
            "NW",
            "西北"
          ]
        ]
      ]
    },
    {
      "id": "h2",
      "session": "places",
      "prompt": [
        "From a gate, a compass guides you 7 steps west, then 7 steps north. Where is the gate from your finish?",
        "從閘門出發，按指南針先向西走7步，再向北走7步。閘門在終點的哪個方向？"
      ],
      "answer": "SE",
      "feedback": [
        "You finish northwest of the gate. Reverse the reference: the gate is southeast of your finish.",
        "終點在閘門西北方，調換參考點後，閘門在終點東南方。"
      ],
      "path": "directions",
      "lesson": "p4-reversedirection",
      "objectives": [
        "4S3.1",
        "4S3.2"
      ],
      "kind": "choice",
      "options": [
        [
          "N",
          [
            "N",
            "北"
          ]
        ],
        [
          "NE",
          [
            "NE",
            "東北"
          ]
        ],
        [
          "E",
          [
            "E",
            "東"
          ]
        ],
        [
          "SE",
          [
            "SE",
            "東南"
          ]
        ],
        [
          "S",
          [
            "S",
            "南"
          ]
        ],
        [
          "SW",
          [
            "SW",
            "西南"
          ]
        ],
        [
          "W",
          [
            "W",
            "西"
          ]
        ],
        [
          "NW",
          [
            "NW",
            "西北"
          ]
        ]
      ]
    },
    {
      "id": "i1",
      "session": "library",
      "prompt": [
        "How many more books are in Story and Science together than in Poems?",
        "故事及科學書合計比詩集多多少本？"
      ],
      "answer": "100",
      "feedback": [
        "450 + 250 − 600 = 100 books. Each small interval represents 50 books.",
        "450 + 250 − 600 = 100本，每小格表示50本。"
      ],
      "path": "bars",
      "lesson": "p4-comparelargebars",
      "objectives": [
        "4D1.1",
        "4D1.2"
      ],
      "kind": "number",
      "diagram": "bars",
      "label": [
        "More books",
        "多出的本數"
      ]
    },
    {
      "id": "i2",
      "session": "library",
      "prompt": [
        "Exact visits: East 146, West 149. The chart rounds to tens. Do equal bars mean equal exact counts? Explain.",
        "實際到訪次數：東館146，西館149。圖表四捨五入至十位。棒長相等代表實際次數相同嗎？請解釋。"
      ],
      "answer": "no",
      "feedback": [
        "Both round to 150, but 149 − 146 = 3. Rounding has hidden a difference of 3 visits.",
        "兩者均約為150，但149 − 146 = 3，四捨五入隱藏了3次的差異。"
      ],
      "path": "bars",
      "lesson": "p4-roundcounts",
      "objectives": [
        "4D1.1",
        "4D1.2",
        "4D1.3"
      ],
      "kind": "choice",
      "diagram": "rounded",
      "requiredReason": true,
      "options": [
        [
          "yes",
          [
            "Yes",
            "是"
          ]
        ],
        [
          "no",
          [
            "No",
            "否"
          ]
        ]
      ]
    }
  ],
  "stations": [
    [
      "calculate",
      "Written calculations",
      "筆算",
      "Build partial products and write fresh multiplication/division columns. Keep carries, trial digits and zeros. Compare full packs with enough seats. Solve a constant-price unitary problem and a mixed calculation; estimate first.",
      "用新題列部分乘積及乘除直式，保留進位、試商及0。比較裝滿的包數與足夠座位，解單價不變的歸一題及混合運算，先估後算。",
      "mixed",
      [
        "4N1.1",
        "4N1.2",
        "4N1.3",
        "4N2.1",
        "4N2.2",
        "4N2.3",
        "4N5.1",
        "4N5.2",
        "4N5.3",
        "4N5.4"
      ]
    ],
    [
      "factors",
      "Factors and shared values",
      "因數與共同數值",
      "Choose new counter totals. Make every factor rectangle, list multiples and explain 1. Make a prime sieve to 100. Find HCF/LCM with lists and short division, including equal, coprime and multiple pairs. Keep both methods.",
      "選新數量，拼出所有因數長方形，列倍數及解釋1。製100以內質數篩，用列舉及短除法求最大公因數與最小公倍數，包括相等、互質及倍數關係，保留兩種方法。",
      "common",
      [
        "4N3.1",
        "4N3.2",
        "4N3.3",
        "4N3.4",
        "4N4.1",
        "4N4.2",
        "4N4.3",
        "4N4.4"
      ]
    ],
    [
      "fraction",
      "Fraction models",
      "分數模型",
      "Use equal physical wholes. Name, draw and regroup amounts beyond one. Expand, reduce and compare; model up to three common-denominator quantities in a story. Keep the original drawing and corrections.",
      "用等大的實物整體，讀、畫及重組大於1的分數。擴分、約分及比較，用模型解最多三個同分母數量的故事題，保留原圖及修改。",
      "fractions",
      [
        "4N6.1",
        "4N6.2",
        "4N6.3",
        "4N6.4",
        "4N6.5",
        "4N6.6",
        "4N6.7"
      ]
    ],
    [
      "decimal",
      "Decimals and columns",
      "小數及直式",
      "Read new decimals aloud and keep the actual words. Compare suitable fractions and measure a daily quantity. Write aligned addition/subtraction columns and a three-amount story; keep an estimate before exact work.",
      "讀出新小數並記原話，與合適分數比較及量日常數量。寫對齊加減直式及三數量故事題，精算前保留估算。",
      "decimals",
      [
        "4N7.1",
        "4N7.2",
        "4N7.3",
        "4N7.4",
        "4N8.1",
        "4N8.2",
        "4N8.3"
      ]
    ],
    [
      "perimeter",
      "Boundaries",
      "邊界",
      "Trace and measure regular and irregular simple outlines. After reference experience, estimate a new outline before measuring. Derive rectangle/square rules and explain why a joined edge is not outside.",
      "描及量規則和不規則簡單圖形的邊界。有參考經驗後，先估新圖形再量度。推導長方形及正方形規則，解釋接縫為何不是外邊。",
      "perimeter",
      [
        "4M1.1",
        "4M1.2",
        "4M1.3"
      ]
    ],
    [
      "area",
      "Surfaces",
      "表面",
      "Compare by sight, full/partial overlay and a third shape. Cover with equal informal tiles. Make actual 1 cm² and 1 m² references; measure and estimate new surfaces. Derive array rules and solve a joined/missing-side case.",
      "用目測、完全或部分重疊及第三個圖形比較。用相同非標準方塊覆蓋，製實際1平方厘米及1平方米參考。量及估新表面，推導方格規則，解拼合及未知邊題。",
      "area",
      [
        "4M2.1",
        "4M2.2",
        "4M2.3",
        "4M2.4",
        "4M2.5",
        "4M2.6",
        "4M2.7"
      ]
    ],
    [
      "shape",
      "Draw, make and cut",
      "畫、製及剪",
      "Draw varied rhombuses on dot, grid and blank paper; separately make them from materials. Give every applicable name. Predict, then cut polygons and form new outlines without gaps/overlaps. Keep pieces and original traces.",
      "在點紙、方格紙及白紙畫不同菱形，另用材料製作，說出所有適用名稱。先預測再剪多邊形，拼新圖形不留空隙或重疊，保留碎片及原描圖。",
      "cutbuild",
      [
        "4S1.1",
        "4S1.2",
        "4S1.3",
        "4S2.1",
        "4S2.2"
      ]
    ],
    [
      "compass",
      "Use a real compass",
      "用真指南針",
      "Keep a prediction and named reference places. Orient and settle a real compass, repeat readings and reverse the reference. Follow a clear supervised route. Record interference/help and distinguish body turns from map turns.",
      "記下預測及參考地點，用真指南針定向、待穩定及重讀，調換參考點。在看顧下按清楚路線行走，記干擾及協助，分辨轉身與轉地圖。",
      "directions",
      [
        "4S3.1",
        "4S3.2"
      ]
    ],
    [
      "data",
      "Collect and chart",
      "收集及製圖",
      "Collect anonymous counts; keep sources, classification and raw data. Make exact/rounded frequency tables. Choose scales 10, 50 and 100 across examples; build both chart orientations with titles/units. Keep the first chart, correction and an actual reader response.",
      "收集不記名數量，保留來源、分類及原數據。製實際及約數頻數表，在不同例選10、50、100刻度，製兩種方向棒形圖及標題單位，保留首圖、修改及真實讀者回應。",
      "bars",
      [
        "4D1.1",
        "4D1.2",
        "4D1.3",
        "4D1.4"
      ]
    ]
  ]
};r.MathQuizP4ReviewData=d;if(typeof module!=="undefined")module.exports=d;})(typeof window!=="undefined"?window:globalThis);
