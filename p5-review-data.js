((r)=>{const d={
  "sessions": [
    [
      "collections",
      "Collections",
      "物件收集"
    ],
    [
      "ribbon",
      "Ribbon plans",
      "絲帶計劃"
    ],
    [
      "designs",
      "Shared designs",
      "分享設計"
    ],
    [
      "costs",
      "Labels and costs",
      "標籤與價錢"
    ],
    [
      "packs",
      "Packs and pieces",
      "包裝與分段"
    ],
    [
      "hidden",
      "Hidden amounts",
      "未知的量"
    ],
    [
      "displays",
      "Displays",
      "展示設計"
    ],
    [
      "blocks",
      "Building blocks",
      "積木設計"
    ],
    [
      "round",
      "Round and folded",
      "圓與摺紙"
    ],
    [
      "records",
      "Comparing records",
      "比較紀錄"
    ]
  ],
  "items": [
    {
      "id": "a1",
      "session": "collections",
      "prompt": [
        "A counter shows 79,999,980. Add 10 four times. What does it show?",
        "計數器顯示79 999 980，連續四次加10。最後顯示多少？"
      ],
      "answer": "80000020",
      "feedback": [
        "Four tens add 40: 79,999,980 + 40 = 80,000,020.",
        "四個十是40：79 999 980 + 40 = 80 000 020。"
      ],
      "path": "numbers",
      "lesson": "p5-countcompare",
      "objectives": [
        "5N1.1",
        "5N1.2"
      ],
      "kind": "number",
      "label": [
        "Final number (no commas)",
        "最後的數（不用逗號）"
      ]
    },
    {
      "id": "a2",
      "session": "collections",
      "prompt": [
        "There are 36 trays. One full front tray holds 24 seeds. Two trays chosen from different parts hold 17 and 19. Which estimate has better sampling evidence? Explain its limits.",
        "有36盤種子。前面一滿盤有24粒，從不同位置選的兩盤有17及19粒。哪個估計有較好的抽樣根據？說明限制。"
      ],
      "answer": "648",
      "feedback": [
        "The two different positions suggest about 18 per tray: 18 × 36 = 648. One full tray may overestimate. Two samples still cannot prove the actual total.",
        "兩個不同位置的樣本平均約18粒，18 × 36 = 648。只用一滿盤可能高估，兩盤樣本仍不能證明實際總數。"
      ],
      "path": "numbers",
      "lesson": "p5-compareestimates",
      "objectives": [
        "5N1.4"
      ],
      "kind": "choice",
      "requiredReason": true,
      "options": [
        [
          "864",
          [
            "864, using the full tray",
            "864，用一滿盤"
          ]
        ],
        [
          "648",
          [
            "648, using both sampled trays",
            "648，用兩盤樣本"
          ]
        ]
      ]
    },
    {
      "id": "b1",
      "session": "ribbon",
      "prompt": [
        "Compare lengths from equal metre strips: 5/8 m ___ 7/12 m. Explain with equal parts.",
        "比較等大的米長紙條：5/8米 ___ 7/12米。用相同等份解釋。"
      ],
      "answer": "greater",
      "feedback": [
        "5/8 = 15/24 and 7/12 = 14/24. Using 30/48 and 28/48 also works; the denominator need not be the least.",
        "5/8 = 15/24，7/12 = 14/24。用30/48及28/48亦可，分母不必是最小公倍數。"
      ],
      "path": "unlike",
      "lesson": "p5-unlikecompare",
      "objectives": [
        "5N2.1"
      ],
      "kind": "choice",
      "requiredReason": true,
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
      "id": "b2",
      "session": "ribbon",
      "prompt": [
        "A ribbon is 2 1/6 m long. Remove 3/4 m, then join on 5/8 m. Find the new length in lowest terms.",
        "絲帶長2 1/6米，剪去3/4米，再接上5/8米。求新長度，用最簡分數。"
      ],
      "answer": "2 1/24",
      "feedback": [
        "52/24 − 18/24 + 15/24 = 49/24 = 2 1/24 m.",
        "52/24 − 18/24 + 15/24 = 49/24 = 2 1/24米。"
      ],
      "path": "unlike",
      "lesson": "p5-fractionstories",
      "objectives": [
        "5N2.2",
        "5N2.3",
        "5N2.4"
      ],
      "kind": "fraction",
      "label": [
        "Length (m)",
        "長度（米）"
      ]
    },
    {
      "id": "c1",
      "session": "designs",
      "prompt": [
        "The whole rectangle is 1. Blue covers 4/7 of it. Dots cover 5/6 of the blue part. What fraction of the WHOLE has dots? Use lowest terms.",
        "整個長方形是1。藍色佔4/7，其中5/6加上圓點。圓點佔整個長方形幾分之幾？用最簡分數。"
      ],
      "answer": "10/21",
      "feedback": [
        "There are 42 equal cells in the whole; 20 are dotted. 20/42 = 10/21.",
        "整體有42等格，20格有圓點。20/42 = 10/21。"
      ],
      "path": "product",
      "lesson": "p5-fractionof",
      "objectives": [
        "5N3.1"
      ],
      "kind": "fraction",
      "diagram": "overlap",
      "requiredReason": true
    },
    {
      "id": "c2",
      "session": "designs",
      "prompt": [
        "Work out 1 3/5 × 3/4 × 5/6. Explain why the result is smaller than 1 3/5.",
        "計算1 3/5 × 3/4 × 5/6，解釋為何結果小於1 3/5。"
      ],
      "answer": "1",
      "feedback": [
        "8/5 × 3/4 × 5/6 = 1. Both 3/4 and 5/6 take only part of a positive amount.",
        "8/5 × 3/4 × 5/6 = 1。3/4及5/6都只取正數量的一部分。"
      ],
      "path": "product",
      "lesson": "p5-threeproducts",
      "objectives": [
        "5N3.1",
        "5N3.2"
      ],
      "kind": "fraction",
      "requiredReason": true,
      "estimate": true
    },
    {
      "id": "d1",
      "session": "costs",
      "prompt": [
        "A label says 6.37 × 100 = 0.0637. Write the correct result. Explain the place-value error.",
        "標籤寫6.37 × 100 = 0.0637。寫出正確結果，解釋數位錯誤。"
      ],
      "answer": "637",
      "feedback": [
        "Multiplying by 100 makes each digit worth 100 times as much: 637. The label divided by 100 instead.",
        "乘100後每個數字的值變成原來100倍，得637。標籤錯做除100。"
      ],
      "path": "decimalproduct",
      "lesson": "p5-decscaleup",
      "objectives": [
        "5N4.1"
      ],
      "kind": "decimal",
      "requiredReason": true
    },
    {
      "id": "d2",
      "session": "costs",
      "prompt": [
        "Cord costs $3.27 per metre. Buy 1.6 m. Find the exact cost, then round it to two decimal places.",
        "繩每米3.27元，買1.6米。求準確價錢，再四捨五入至兩位小數。"
      ],
      "answer": "5.232|5.23",
      "feedback": [
        "3.27 × 1.6 = 5.232; to two decimal places, 5.232 ≈ 5.23. Keep the exact result and original estimate.",
        "3.27 × 1.6 = 5.232；至兩位小數，5.232 ≈ 5.23。保留準確值及原估算。"
      ],
      "path": "decimalproduct",
      "lesson": "p5-decround",
      "objectives": [
        "5N4.2",
        "5N4.3",
        "5N4.4"
      ],
      "kind": "pair",
      "estimate": true,
      "parts": [
        {
          "kind": "decimal"
        },
        {
          "kind": "decimal",
          "precision": 2
        }
      ],
      "labels": [
        [
          "Exact cost ($)",
          "準確價錢（元）"
        ],
        [
          "Rounded cost ($), two decimal places",
          "近似價錢（元），兩位小數"
        ]
      ]
    },
    {
      "id": "e1",
      "session": "packs",
      "prompt": [
        "A 3 3/4 m cord is cut into 2/7 m pieces. How many complete pieces? How much cord is left?",
        "把3 3/4米繩剪成每段2/7米。可剪多少完整段？餘下多少米？"
      ],
      "answer": "13|1/28",
      "feedback": [
        "15/4 ÷ 2/7 = 105/8 = 13 1/8. Make 13 pieces, using 26/7 m. Leftover: 15/4 − 26/7 = 1/28 m.",
        "15/4 ÷ 2/7 = 105/8 = 13 1/8。剪13段，用26/7米，餘下15/4 − 26/7 = 1/28米。"
      ],
      "path": "quotient",
      "lesson": "p5-quotientstories",
      "objectives": [
        "5N5.1",
        "5N5.3"
      ],
      "kind": "pair",
      "parts": [
        {
          "kind": "number"
        },
        {
          "kind": "fraction"
        }
      ],
      "labels": [
        [
          "Complete pieces",
          "完整段數"
        ],
        [
          "Leftover (m), lowest terms",
          "剩餘（米），最簡分數"
        ]
      ],
      "requiredReason": true
    },
    {
      "id": "e2",
      "session": "packs",
      "prompt": [
        "3/4 kg of tea costs $21. At the same price per kilogram, what does 5/6 kg cost? Give an exact fraction or mixed number.",
        "3/4公斤茶葉售21元。每公斤價錢相同，5/6公斤售多少元？用準確分數或帶分數。"
      ],
      "answer": "23 1/3",
      "feedback": [
        "21 ÷ 3/4 × 5/6 = 28 × 5/6 = 70/3 dollars.",
        "21 ÷ 3/4 × 5/6 = 28 × 5/6 = 70/3元。"
      ],
      "path": "quotient",
      "lesson": "p5-quotientstories",
      "objectives": [
        "5N5.2",
        "5N5.4"
      ],
      "kind": "fraction"
    },
    {
      "id": "f1",
      "session": "hidden",
      "prompt": [
        "Each packet has x beads. There are 6 packets and 11 loose beads. Write the total as an expression. Then find it when x = 4.",
        "每包有x粒珠，有6包及11粒散珠。用代數式表示總數，再求x = 4時的總數。"
      ],
      "answer": "6x+11|35",
      "feedback": [
        "The total is 6x + 11. At x = 4: 6 × 4 + 11 = 35. x means the number in one packet.",
        "總數是6x + 11。x = 4時，6 × 4 + 11 = 35。x表示每包珠數。"
      ],
      "path": "letters",
      "lesson": "p5-describerelation",
      "objectives": [
        "5A1.1",
        "5A1.2"
      ],
      "kind": "pair",
      "parts": [
        {
          "kind": "expression"
        },
        {
          "kind": "number"
        }
      ],
      "labels": [
        [
          "Expression in x",
          "含x的代數式"
        ],
        [
          "Total when x = 4",
          "x = 4時的總數"
        ]
      ]
    },
    {
      "id": "f2",
      "session": "hidden",
      "prompt": [
        "Five bundles have x cards each. With 9 loose cards there are 44 cards. Write the story equation and find x. Show a substitution check.",
        "5束卡每束x張，另有9張散卡，共44張。列故事方程並求x，以代入核對。"
      ],
      "answer": "5x+9=44|7",
      "feedback": [
        "5x + 9 = 44; x = 7. Check: 5 × 7 + 9 = 44. x = 7 alone is a solution, not the story equation.",
        "5x + 9 = 44；x = 7。核對：5 × 7 + 9 = 44。只寫x = 7是解，並非故事方程。"
      ],
      "path": "equations",
      "lesson": "p5-equationstories",
      "objectives": [
        "5A2.1",
        "5A2.2",
        "5A2.3"
      ],
      "kind": "pair",
      "parts": [
        {
          "kind": "equation"
        },
        {
          "kind": "number"
        }
      ],
      "labels": [
        [
          "Equation for the stated story",
          "表示故事關係的方程"
        ],
        [
          "x (cards per bundle)",
          "x（每束張數）"
        ]
      ],
      "requiredReason": true
    },
    {
      "id": "g1",
      "session": "displays",
      "prompt": [
        "Use AB as the base. Name the height and find the area. A pupil adds DA to the base length. Explain their mistake.",
        "以AB為底，寫出高的線段名稱並求面積。有學生把DA加進底長，解釋錯在哪裏。"
      ],
      "answer": "CD|45.5",
      "feedback": [
        "CD is perpendicular to AB extended. Area = 13 × 7 ÷ 2 = 45.5 cm². DA only helps locate the height; it is not part of the chosen base AB.",
        "CD垂直於AB延長線。面積=13 × 7 ÷ 2 = 45.5平方厘米。DA只協助定位高，不是所選底AB的一部分。"
      ],
      "path": "area",
      "lesson": "p5-baseheight",
      "objectives": [
        "5M1.1"
      ],
      "kind": "pair",
      "diagram": "height",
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
          "Height segment (two letters)",
          "高的線段（兩個字母）"
        ],
        [
          "Triangle area (cm²)",
          "三角形面積（平方厘米）"
        ]
      ]
    },
    {
      "id": "g2",
      "session": "displays",
      "prompt": [
        "Find the trapezium’s area. Explain two methods using the marked rectangle and triangle.",
        "求梯形面積，用圖中長方形及三角形解釋兩種方法。"
      ],
      "answer": "153",
      "feedback": [
        "Rectangle plus triangle: 13 × 9 + 8 × 9 ÷ 2 = 153 cm². Trapezium rule: (13 + 21) × 9 ÷ 2 = 153 cm².",
        "長方形加三角形：13 × 9 + 8 × 9 ÷ 2 = 153平方厘米。梯形公式：(13 + 21) × 9 ÷ 2 = 153平方厘米。"
      ],
      "path": "area",
      "lesson": "p5-areamethods",
      "objectives": [
        "5M1.2",
        "5M1.3"
      ],
      "kind": "number",
      "diagram": "trapezium",
      "label": [
        "Area (cm²)",
        "面積（平方厘米）"
      ],
      "requiredReason": true
    },
    {
      "id": "h1",
      "session": "blocks",
      "prompt": [
        "A filled block has 7 by 4 unit cubes in each layer and 5 layers. Each cube is 1 cm³. Find its volume and explain how hidden cubes are counted.",
        "實心積木每層有7行乘4列單位正方體，共5層，每個1立方厘米。求體積，解釋如何計隱藏方塊。"
      ],
      "answer": "140",
      "feedback": [
        "Each layer has 28 cubes, including hidden ones. Five filled layers occupy 28 × 5 = 140 cm³.",
        "每層有28個，包括隱藏方塊。五個填滿的層佔28 × 5 = 140立方厘米。"
      ],
      "path": "volume",
      "lesson": "p5-hiddenlayers",
      "objectives": [
        "5M2.1",
        "5M2.2",
        "5M2.5"
      ],
      "kind": "number",
      "diagram": "layers",
      "label": [
        "Volume (cm³)",
        "體積（立方厘米）"
      ],
      "requiredReason": true
    },
    {
      "id": "h2",
      "session": "blocks",
      "prompt": [
        "A solid 8 × 5 × 3 cm block has a solid 3 × 2 × 4 cm tower on top. They touch but do not overlap. Find the total volume.",
        "8 × 5 × 3厘米實心底座上放3 × 2 × 4厘米實心小塔。兩者接觸但不重疊。求總體積。"
      ],
      "answer": "144",
      "feedback": [
        "Base: 8 × 5 × 3 = 120 cm³. Tower: 3 × 2 × 4 = 24 cm³. Total: 144 cm³. The touching face adds no volume.",
        "底座120立方厘米，小塔24立方厘米，合共144立方厘米。接觸面沒有額外體積。"
      ],
      "path": "volume",
      "lesson": "p5-compositevolume",
      "objectives": [
        "5M2.5",
        "5M2.6"
      ],
      "kind": "number",
      "diagram": "composite",
      "label": [
        "Volume (cm³)",
        "體積（立方厘米）"
      ]
    },
    {
      "id": "i1",
      "session": "round",
      "prompt": [
        "Draw a circle of diameter 17 cm. What compass opening is needed? Explain how you would check three points on the circle.",
        "畫直徑17厘米的圓，圓規應張開多少厘米？說明如何核對圓上三點。"
      ],
      "answer": "8.5",
      "feedback": [
        "Use radius 17 ÷ 2 = 8.5 cm. Measure from the fixed centre to each chosen point: all should be 8.5 cm. A screen answer does not show compass skill.",
        "半徑17 ÷ 2 = 8.5厘米。從固定圓心量至各點，應均為8.5厘米。螢幕答案不代表會用圓規。"
      ],
      "path": "circles",
      "lesson": "p5-drawcircles",
      "objectives": [
        "5S1.1",
        "5S1.2"
      ],
      "kind": "decimal",
      "label": [
        "Compass opening (cm)",
        "圓規張開距離（厘米）"
      ],
      "requiredReason": true
    },
    {
      "id": "i2",
      "session": "round",
      "prompt": [
        "A cuboid is 15 cm long, 8 cm wide and 6 cm high. Cut it parallel to its 15 × 8 cm base. Which face does the cut make? Explain.",
        "長方體長15厘米、闊8厘米、高6厘米，平行15 × 8厘米底面切開。切面是哪個圖形？請解釋。"
      ],
      "answer": "base",
      "feedback": [
        "A base-parallel cut has the same 15 × 8 cm rectangular cross-section. The 6 cm height is not a side of this cut.",
        "平行底面切，切面是同樣15 × 8厘米的長方形；6厘米高不是此切面的邊。"
      ],
      "path": "solids",
      "lesson": "p5-prismcuts",
      "objectives": [
        "5S2.1"
      ],
      "kind": "choice",
      "diagram": "section",
      "requiredReason": true,
      "options": [
        [
          "base",
          [
            "15 × 8 cm rectangle",
            "15 × 8厘米長方形"
          ]
        ],
        [
          "side",
          [
            "15 × 6 cm rectangle",
            "15 × 6厘米長方形"
          ]
        ],
        [
          "end",
          [
            "8 × 6 cm rectangle",
            "8 × 6厘米長方形"
          ]
        ],
        [
          "circle",
          [
            "Circle",
            "圓形"
          ]
        ]
      ]
    },
    {
      "id": "j1",
      "session": "records",
      "prompt": [
        "Across all three centres, how many more loans were made in Year B than Year A?",
        "三間中心合計，B年比A年多借出多少件？"
      ],
      "answer": "60000",
      "feedback": [
        "Year A: 120,000 + 80,000 + 160,000 = 360,000. Year B: 180,000 + 140,000 + 100,000 = 420,000. Difference: 60,000 loans.",
        "A年合共360 000件，B年合共420 000件，相差60 000件。"
      ],
      "path": "bars",
      "lesson": "p5-comparepaired",
      "objectives": [
        "5D1.1",
        "5D1.2"
      ],
      "kind": "number",
      "diagram": "paired",
      "label": [
        "More loans (no commas)",
        "多借件數（不用逗號）"
      ]
    },
    {
      "id": "j2",
      "session": "records",
      "prompt": [
        "Exact visits: Year A 24,400; Year B 24,600. Both bars round to ten thousands. Do equal bars prove equal visits? Explain what a 1,000 scale could show and what still needs the raw counts.",
        "實際到訪：A年24 400次，B年24 600次。兩棒約至萬位。等長棒能證明次數相同嗎？說明1000刻度可顯示甚麼，哪些仍須查原數據。"
      ],
      "answer": "no",
      "feedback": [
        "Both round to 20,000, hiding 200 visits. Rounded to thousands they become 24,000 and 25,000: a visible difference, but not the exact difference of 200. Keep the raw counts.",
        "兩者約至萬位均為20 000，隱藏200次差異。約至千位為24 000及25 000，可見差異，但不是準確的200次差異，必須保留原數據。"
      ],
      "path": "bars",
      "lesson": "p5-chartscale",
      "objectives": [
        "5D1.2",
        "5D1.3"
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
      "numbers",
      "P1 · Numbers and sampling",
      "P1 · 大數與抽樣",
      "Use new place cards: exchange, read/write, count across boundaries and round around halfway in six places. Choose two samples of a real collection; keep original estimates, sample choices and a feasible later count. Record each objective separately.",
      "用新數位卡換算、讀寫、跨位數數及在六個數位的中點附近取近似值。為真實物件選兩種抽樣，先留估計及抽樣方法，再作可行核對。各目標分別記錄。",
      "numbers",
      [
        "5N1.1",
        "5N1.2",
        "5N1.3",
        "5N1.4"
      ]
    ],
    [
      "fractions",
      "P2 · Fractions in action",
      "P2 · 分數實作",
      "Split into short visits. Partition equal wholes, compare and regroup; show two common denominators. Fold an overlap product. Demonstrate sharing and grouping, reciprocal scaling, complete pieces and leftover. Explain a new unheaded mixed/unitary story. Keep first models and changes.",
      "分短次進行：分割等大整體、比較及重組，展示兩個公分母；摺疊表示乘積。展示均分、分組、倒數縮放、完整段及剩餘，解釋新混合或歸一故事。保留原模型及修改。",
      "quotient",
      [
        "5N2.1",
        "5N2.2",
        "5N2.3",
        "5N2.4",
        "5N3.1",
        "5N3.2",
        "5N5.1",
        "5N5.2",
        "5N5.3",
        "5N5.4"
      ]
    ],
    [
      "decimals",
      "P3 · Decimal values",
      "P3 · 小數值",
      "Move digits on a place chart and explain zero placeholders. Model and write columns for a new product. Estimate before calculation; retain exact, tenths and hundredths results with = or ≈. Observe reasoning and written precision separately.",
      "在數位表移數字，解釋佔位0；用模型及直式算新乘積。先估後算，保留準確值、十分位及百分位近似值，用=或≈，分別觀察推理及書寫精確度。",
      "decimalproduct",
      [
        "5N4.1",
        "5N4.2",
        "5N4.3",
        "5N4.4"
      ]
    ],
    [
      "algebra",
      "P4 · Expressions and balance",
      "P4 · 代數式與平衡",
      "Define one unknown; build and test expressions. Model equal sides. Across visits solve x+b=c, x−b=c, ax=b, x/a=b, ax±b=c and x/a±b=c (whole constants, a≠0). Form a direct story equation; substitute correct and incorrect candidates. Keep first steps.",
      "定義一個未知數，建立及測試代數式，模型展示兩邊相等。分次解x+b=c、x−b=c、ax=b、x/a=b、ax±b=c及x/a±b=c（常數為整數，a≠0）。列直接故事方程，代入正確及錯誤候選值，保留首步。",
      "equations",
      [
        "5A1.1",
        "5A1.2",
        "5A2.1",
        "5A2.2",
        "5A2.3"
      ]
    ],
    [
      "area",
      "P5 · Heights and area",
      "P5 · 高與面積",
      "Choose varied bases and mark perpendicular heights, including external ones. Cut and rearrange actual paper to derive parallelogram, triangle and trapezium rules without gaps/overlap. Find a new polygon’s area using two decompositions; keep original traces.",
      "選不同底並畫垂直高，包括圖外的高。剪拼實際紙形，無隙無重疊地推導平行四邊形、三角形及梯形公式。用兩種分割求新多邊形面積，保留原描圖。",
      "area",
      [
        "5M1.1",
        "5M1.2",
        "5M1.3"
      ]
    ],
    [
      "volume",
      "P6 · Occupied space",
      "P6 · 所佔空間",
      "Compare obvious solids, measure real unit cubes and pack/count hidden layers. Make a safe cubic-metre reference. Identify cube and non-cube cuboid before deriving volume rules; combine simple solids without double counting. No cubic-unit conversion or displacement is required.",
      "比較明顯不同的立體，量真單位方塊並填放及計隱藏層。安全地製1立方米參考，先辨正方體及非正方體長方體再推導體積公式，拼簡單立體不重複計。不要求立方單位換算或排水法。",
      "volume",
      [
        "5M2.1",
        "5M2.2",
        "5M2.3",
        "5M2.4",
        "5M2.5",
        "5M2.6"
      ]
    ],
    [
      "circles",
      "P7 · Circle drawing",
      "P7 · 畫圓",
      "Find a centre; compare centre distances and joining segments. Use a ruler and real compasses for a new stated radius and diameter. Keep the first drawing, actual measurements and corrections. Screen decisions and physical drawing are different evidence.",
      "找圓心，比較圓心距離及連線。用尺及真圓規按新的指定半徑及直徑畫圓，保留原圖、實際量度及修改。螢幕判斷與實際畫圓是不同證據。",
      "circles",
      [
        "5S1.1",
        "5S1.2"
      ]
    ],
    [
      "solids",
      "P8 · Solid construction",
      "P8 · 立體製作",
      "Use safe prepared base-parallel cuts; count hidden vertices and edges. Make cube and non-cube cuboid frameworks AND paper nets. Measure a cylinder wrap. Compare sphere centre distances and sections. Keep failed nets and revisions; distinguish software from physical construction.",
      "用安全預製平行底面切片，計隱藏頂點及稜。製正方體及非正方體長方體框架和紙展開圖，量圓柱包裹，比較球心距離及切面。保留失敗展開圖及修訂，分清軟件及實物製作。",
      "solids",
      [
        "5S2.1",
        "5S2.2",
        "5S2.3",
        "5S2.4",
        "5S2.5",
        "5S2.6"
      ]
    ],
    [
      "charts",
      "P9 · Two-series charts",
      "P9 · 兩組數據圖表",
      "Choose comparable anonymous data; record source/date/units and retain exact counts. Round separately. Use scales 1,000, 10,000 and 100,000 across examples; construct horizontal and vertical paired charts with keys and shared zero. Keep originals, revisions and an actual reader response or none; explain lost detail.",
      "選可比較不記名數據，記來源、日期、單位及原數。另列近似值，在不同例用1000、10000及100000刻度，製橫、直複合棒形圖，有圖例及共同零點。保留原圖、修訂、真實讀者回應或無回應，解釋失去的細節。",
      "bars",
      [
        "5D1.1",
        "5D1.2",
        "5D1.3"
      ]
    ]
  ]
};r.MathQuizP5ReviewData=d;if(typeof module!=="undefined")module.exports=d;})(typeof window!=="undefined"?window:globalThis);
