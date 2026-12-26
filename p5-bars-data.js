(()=>{const d={
  "path": "bars",
  "title": [
    "Compare two groups in bar charts",
    "複合棒形圖"
  ],
  "lessons": [
    {
      "id": "p5-twoseries",
      "title": [
        "Why two series?",
        "為何分兩組？"
      ],
      "teach": [
        [
          "Keep two comparable groups separate. Use the key to tell them apart.",
          "分開兩組可比較的資料，用圖例分辨。"
        ]
      ],
      "practical": [
        "Split example totals into two groups in two different ways. Explain what a total-only chart cannot tell you.",
        "把示例總數用兩種方法分成兩組，說明只有總數的圖不能告訴你甚麼。"
      ],
      "model": 0,
      "together": [
        {
          "type": "choice",
          "prompt": [
            "What can paired bars compare directly?",
            "成對棒形可直接比較甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "Two years in each museum",
                "每個館的兩年資料"
              ]
            ],
            [
              "1",
              [
                "Only the combined total",
                "只能比較合計總數"
              ]
            ],
            [
              "2",
              [
                "Every visitor’s name",
                "每位訪客姓名"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                1000,
                3000
              ],
              [
                4000,
                5000
              ],
              [
                7000,
                7000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "purpose",
          "meta": {
            "mode": "paired"
          },
          "requiredReason": false,
          "hint": [
            "Find the pair for North. What changes between A and B? What stays the same?",
            "找出北館的一對棒。A和B代表的資料有甚麼不同？甚麼相同？"
          ],
          "feedback": [
            "At North, A shows 1,000 visits in 2024 and B shows 3,000 in 2025. With a shared scale we can compare the two years at the same museum.",
            "北館的A棒是2024年的1,000人次，B棒是2025年的3,000人次。兩棒共用同一刻度，可直接比較同一館兩年的入場人次。"
          ],
          "id": "p5-twoseries-together-1",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Can this total-only chart tell which museum had most 2024 visits?",
            "只有總數的圖，能否找出2024年入場人次最多的館？"
          ],
          "options": [
            [
              "0",
              [
                "Yes",
                "能"
              ]
            ],
            [
              "1",
              [
                "No; the two years are combined",
                "不能；兩年已合併"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                30000,
                60000
              ],
              [
                60000,
                80000
              ],
              [
                10000,
                10000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10,
            "totalOnly": true
          },
          "rule": "purpose",
          "meta": {
            "mode": "total"
          },
          "requiredReason": false,
          "hint": [
            "Look at East. Is there a separate mark for each year, or a single bar for both?",
            "看看東館。兩年各有一條棒，還是共用一條？"
          ],
          "feedback": [
            "East has 140,000 visits in total. Swapping the two yearly counts would leave the same total. We need the separate 2024 figures to rank the museums.",
            "東館兩年合共140,000人次。即使把兩年的數目對調，總數也不變。要排序，還要知道各館2024年的入場人次。"
          ],
          "id": "p5-twoseries-together-2",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        }
      ],
      "easy": [
        {
          "type": "choice",
          "prompt": [
            "What does bar A represent?",
            "A棒表示甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "2024",
                "2024年"
              ]
            ],
            [
              "1",
              [
                "2025",
                "2025年"
              ]
            ],
            [
              "2",
              [
                "Both years added",
                "兩年相加"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                500000,
                900000
              ],
              [
                800000,
                200000
              ],
              [
                300000,
                400000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "legend",
          "meta": {
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Find A in the key above the chart. Which year is beside it?",
            "在圖上方的圖例找出A，旁邊是哪一年？"
          ],
          "feedback": [
            "The key links A to 2024. At North, for example, A represents 500,000 visits that year. The label keeps its meaning at every museum.",
            "圖例標示A代表2024年。例如北館的A棒代表該年500,000人次。各館的A棒都代表同一年。"
          ],
          "id": "p5-twoseries-easy-1",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        },
        {
          "type": "choice",
          "prompt": [
            "What can paired bars compare directly?",
            "成對棒形可直接比較甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "Two years in each museum",
                "每個館的兩年資料"
              ]
            ],
            [
              "1",
              [
                "Only the combined total",
                "只能比較合計總數"
              ]
            ],
            [
              "2",
              [
                "Every visitor’s name",
                "每位訪客姓名"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                7000,
                3000
              ],
              [
                2000,
                5000
              ],
              [
                5000,
                7000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "purpose",
          "meta": {
            "mode": "paired"
          },
          "requiredReason": false,
          "hint": [
            "Find the pair for North. What changes between A and B? What stays the same?",
            "找出北館的一對棒。A和B代表的資料有甚麼不同？甚麼相同？"
          ],
          "feedback": [
            "At North, A shows 7,000 visits in 2024 and B shows 3,000 in 2025. With a shared scale we can compare the two years at the same museum.",
            "北館的A棒是2024年的7,000人次，B棒是2025年的3,000人次。兩棒共用同一刻度，可直接比較同一館兩年的入場人次。"
          ],
          "id": "p5-twoseries-easy-2",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Can this total-only chart tell which museum had most 2024 visits?",
            "只有總數的圖，能否找出2024年入場人次最多的館？"
          ],
          "options": [
            [
              "0",
              [
                "Yes",
                "能"
              ]
            ],
            [
              "1",
              [
                "No; the two years are combined",
                "不能；兩年已合併"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                10000,
                60000
              ],
              [
                40000,
                80000
              ],
              [
                70000,
                10000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10,
            "totalOnly": true
          },
          "rule": "purpose",
          "meta": {
            "mode": "total"
          },
          "requiredReason": false,
          "hint": [
            "Look at East. Is there a separate mark for each year, or a single bar for both?",
            "看看東館。兩年各有一條棒，還是共用一條？"
          ],
          "feedback": [
            "East has 120,000 visits in total. Swapping the two yearly counts would leave the same total. We need the separate 2024 figures to rank the museums.",
            "東館兩年合共120,000人次。即使把兩年的數目對調，總數也不變。要排序，還要知道各館2024年的入場人次。"
          ],
          "id": "p5-twoseries-easy-3",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        }
      ],
      "normal": [
        {
          "type": "choice",
          "prompt": [
            "What does bar B represent?",
            "B棒表示甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "2024",
                "2024年"
              ]
            ],
            [
              "1",
              [
                "2025",
                "2025年"
              ]
            ],
            [
              "2",
              [
                "Both years added",
                "兩年相加"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                300000,
                900000
              ],
              [
                0,
                200000
              ],
              [
                100000,
                400000
              ]
            ],
            "scale": 100000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "legend",
          "meta": {
            "series": 1
          },
          "requiredReason": false,
          "hint": [
            "Find B in the key above the chart. Which year is beside it?",
            "在圖上方的圖例找出B，旁邊是哪一年？"
          ],
          "feedback": [
            "The key links B to 2025. At North, for example, B represents 900,000 visits that year. The label keeps its meaning at every museum.",
            "圖例標示B代表2025年。例如北館的B棒代表該年900,000人次。各館的B棒都代表同一年。"
          ],
          "id": "p5-twoseries-normal-1",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        },
        {
          "type": "choice",
          "prompt": [
            "What can paired bars compare directly?",
            "成對棒形可直接比較甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "Two years in each museum",
                "每個館的兩年資料"
              ]
            ],
            [
              "1",
              [
                "Only the combined total",
                "只能比較合計總數"
              ]
            ],
            [
              "2",
              [
                "Every visitor’s name",
                "每位訪客姓名"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                5000,
                3000
              ],
              [
                8000,
                5000
              ],
              [
                3000,
                7000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "purpose",
          "meta": {
            "mode": "paired"
          },
          "requiredReason": false,
          "hint": [
            "Find the pair for North. What changes between A and B? What stays the same?",
            "找出北館的一對棒。A和B代表的資料有甚麼不同？甚麼相同？"
          ],
          "feedback": [
            "At North, A shows 5,000 visits in 2024 and B shows 3,000 in 2025. With a shared scale we can compare the two years at the same museum.",
            "北館的A棒是2024年的5,000人次，B棒是2025年的3,000人次。兩棒共用同一刻度，可直接比較同一館兩年的入場人次。"
          ],
          "id": "p5-twoseries-normal-2",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Can this total-only chart tell which museum had most 2024 visits?",
            "只有總數的圖，能否找出2024年入場人次最多的館？"
          ],
          "options": [
            [
              "0",
              [
                "Yes",
                "能"
              ]
            ],
            [
              "1",
              [
                "No; the two years are combined",
                "不能；兩年已合併"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                70000,
                60000
              ],
              [
                20000,
                80000
              ],
              [
                50000,
                10000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10,
            "totalOnly": true
          },
          "rule": "purpose",
          "meta": {
            "mode": "total"
          },
          "requiredReason": false,
          "hint": [
            "Look at East. Is there a separate mark for each year, or a single bar for both?",
            "看看東館。兩年各有一條棒，還是共用一條？"
          ],
          "feedback": [
            "East has 100,000 visits in total. Swapping the two yearly counts would leave the same total. We need the separate 2024 figures to rank the museums.",
            "東館兩年合共100,000人次。即使把兩年的數目對調，總數也不變。要排序，還要知道各館2024年的入場人次。"
          ],
          "id": "p5-twoseries-normal-3",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        }
      ],
      "difficult": [
        {
          "type": "choice",
          "prompt": [
            "What does bar A represent?",
            "A棒表示甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "2024",
                "2024年"
              ]
            ],
            [
              "1",
              [
                "2025",
                "2025年"
              ]
            ],
            [
              "2",
              [
                "Both years added",
                "兩年相加"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                100000,
                900000
              ],
              [
                400000,
                200000
              ],
              [
                700000,
                400000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "legend",
          "meta": {
            "series": 0
          },
          "requiredReason": true,
          "hint": [
            "Find A in the key above the chart. Which year is beside it?",
            "在圖上方的圖例找出A，旁邊是哪一年？"
          ],
          "feedback": [
            "The key links A to 2024. At North, for example, A represents 100,000 visits that year. The label keeps its meaning at every museum.",
            "圖例標示A代表2024年。例如北館的A棒代表該年100,000人次。各館的A棒都代表同一年。"
          ],
          "id": "p5-twoseries-difficult-1",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        },
        {
          "type": "choice",
          "prompt": [
            "What can paired bars compare directly?",
            "成對棒形可直接比較甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "Two years in each museum",
                "每個館的兩年資料"
              ]
            ],
            [
              "1",
              [
                "Only the combined total",
                "只能比較合計總數"
              ]
            ],
            [
              "2",
              [
                "Every visitor’s name",
                "每位訪客姓名"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                3000,
                3000
              ],
              [
                6000,
                5000
              ],
              [
                1000,
                7000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "purpose",
          "meta": {
            "mode": "paired"
          },
          "requiredReason": true,
          "hint": [
            "Find the pair for North. What changes between A and B? What stays the same?",
            "找出北館的一對棒。A和B代表的資料有甚麼不同？甚麼相同？"
          ],
          "feedback": [
            "At North, A shows 3,000 visits in 2024 and B shows 3,000 in 2025. With a shared scale we can compare the two years at the same museum.",
            "北館的A棒是2024年的3,000人次，B棒是2025年的3,000人次。兩棒共用同一刻度，可直接比較同一館兩年的入場人次。"
          ],
          "id": "p5-twoseries-difficult-2",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Can this total-only chart tell which museum had most 2024 visits?",
            "只有總數的圖，能否找出2024年入場人次最多的館？"
          ],
          "options": [
            [
              "0",
              [
                "Yes",
                "能"
              ]
            ],
            [
              "1",
              [
                "No; the two years are combined",
                "不能；兩年已合併"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                50000,
                60000
              ],
              [
                80000,
                80000
              ],
              [
                30000,
                10000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10,
            "totalOnly": true
          },
          "rule": "purpose",
          "meta": {
            "mode": "total"
          },
          "requiredReason": true,
          "hint": [
            "Look at East. Is there a separate mark for each year, or a single bar for both?",
            "看看東館。兩年各有一條棒，還是共用一條？"
          ],
          "feedback": [
            "East has 160,000 visits in total. Swapping the two yearly counts would leave the same total. We need the separate 2024 figures to rank the museums.",
            "東館兩年合共160,000人次。即使把兩年的數目對調，總數也不變。要排序，還要知道各館2024年的入場人次。"
          ],
          "id": "p5-twoseries-difficult-3",
          "lesson": "p5-twoseries",
          "objective": "5D1.1"
        }
      ]
    },
    {
      "id": "p5-readpaired",
      "title": [
        "Read paired bars",
        "讀成對棒形"
      ],
      "teach": [
        [
          "Find the category and group. Count from zero using the scale.",
          "找類別和組別，按刻度由零起讀。"
        ]
      ],
      "practical": [
        "Read a printed compound chart aloud. Point to its key, category, scale and zero. Use patterns or A/B as well as colour.",
        "朗讀印出的複合棒形圖，指出圖例、類別、刻度和零點，除顏色外也用紋理或A/B分辨。"
      ],
      "model": 1,
      "together": [
        {
          "type": "number",
          "prompt": [
            "How many 2025 visits were at West?",
            "西館在2025年有多少入場人次？"
          ],
          "answer": "4000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                7000,
                9000
              ],
              [
                2000,
                2000
              ],
              [
                5000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "value",
          "meta": {
            "category": 2,
            "series": 1
          },
          "requiredReason": false,
          "hint": [
            "Find B at West. Count the spaces from zero to the bar end. What is each space worth?",
            "找出西館的B棒，從零起數到棒的末端。每格代表多少人次？"
          ],
          "feedback": [
            "At West, B stands for 2025. 4 × 1,000 = 4,000 visits.",
            "西館的B棒代表2025年。4 × 1,000 = 4,000人次。"
          ],
          "id": "p5-readpaired-together-1",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "How many intervals long is the 2024 bar at North?",
            "北館在2024年的棒長是多少格？"
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                10000,
                30000
              ],
              [
                0,
                50000
              ],
              [
                70000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "intervals",
          "meta": {
            "category": 0,
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Find A at North. Count the spaces from zero to the bar end. Stop at the number of spaces.",
            "找出北館的A棒，從零起數到棒的末端。只需數格，不用換算成人次。"
          ],
          "feedback": [
            "At North, A stands for 2024. 10,000 visits ÷ 10,000 visits per interval = 1 intervals.",
            "北館的A棒代表2024年。共有10,000人次，每格代表10,000人次，所以有10,000 ÷ 10,000 = 1格。"
          ],
          "id": "p5-readpaired-together-2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        }
      ],
      "easy": [
        {
          "type": "number",
          "prompt": [
            "How many 2025 visits were at East?",
            "東館在2025年有多少入場人次？"
          ],
          "answer": "800000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                300000,
                600000
              ],
              [
                600000,
                800000
              ],
              [
                100000,
                100000
              ]
            ],
            "scale": 100000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "value",
          "meta": {
            "category": 1,
            "series": 1
          },
          "requiredReason": false,
          "hint": [
            "Find B at East. Count the spaces from zero to the bar end. What is each space worth?",
            "找出東館的B棒，從零起數到棒的末端。每格代表多少人次？"
          ],
          "feedback": [
            "At East, B stands for 2025. 8 × 100,000 = 800,000 visits.",
            "東館的B棒代表2025年。8 × 100,000 = 800,000人次。"
          ],
          "id": "p5-readpaired-easy-1",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "How many 2024 visits were at West?",
            "西館在2024年有多少入場人次？"
          ],
          "answer": "3000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                5000,
                9000
              ],
              [
                8000,
                2000
              ],
              [
                3000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "value",
          "meta": {
            "category": 2,
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Find A at West. Count the spaces from zero to the bar end. What is each space worth?",
            "找出西館的A棒，從零起數到棒的末端。每格代表多少人次？"
          ],
          "feedback": [
            "At West, A stands for 2024. 3 × 1,000 = 3,000 visits.",
            "西館的A棒代表2024年。3 × 1,000 = 3,000人次。"
          ],
          "id": "p5-readpaired-easy-2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "How many intervals long is the 2025 bar at North?",
            "北館在2025年的棒長是多少格？"
          ],
          "answer": "3",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                70000,
                30000
              ],
              [
                20000,
                50000
              ],
              [
                50000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "intervals",
          "meta": {
            "category": 0,
            "series": 1
          },
          "requiredReason": false,
          "hint": [
            "Find B at North. Count the spaces from zero to the bar end. Stop at the number of spaces.",
            "找出北館的B棒，從零起數到棒的末端。只需數格，不用換算成人次。"
          ],
          "feedback": [
            "At North, B stands for 2025. 30,000 visits ÷ 10,000 visits per interval = 3 intervals.",
            "北館的B棒代表2025年。共有30,000人次，每格代表10,000人次，所以有30,000 ÷ 10,000 = 3格。"
          ],
          "id": "p5-readpaired-easy-3",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        }
      ],
      "normal": [
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                100000,
                600000
              ],
              [
                400000,
                800000
              ],
              [
                700000,
                100000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10
          },
          "id": "p5-readpaired-normal-1-r2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2",
          "type": "number",
          "prompt": [
            "How many more visits did East receive in 2025 than in 2024?",
            "東館在2025年比2024年多了多少入場人次？"
          ],
          "answer": "400000",
          "hint": [
            "Compare the two East bars. Count only the extra length of B.",
            "比較東館兩棒，只數B棒多出的格數。"
          ],
          "feedback": [
            "East rose from 400,000 to 800,000. The difference is 400,000.",
            "東館由400,000增至800,000，相差400,000人次。"
          ],
          "requiredReason": false
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                3000,
                9000
              ],
              [
                6000,
                2000
              ],
              [
                1000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "id": "p5-readpaired-normal-2-r2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2",
          "type": "number",
          "prompt": [
            "How many visits did North and West receive together in 2025?",
            "2025年北館和西館合共有多少入場人次？"
          ],
          "answer": "13000",
          "hint": [
            "Mark B at North and West. Should East be included?",
            "標出北館和西館的B棒。東館要計算嗎？"
          ],
          "feedback": [
            "Read the two 2025 bars. 9,000 + 4,000 = 13,000.",
            "看兩條代表2025年的棒形。9,000 + 4,000 = 13,000人次。"
          ],
          "requiredReason": false
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                50000,
                30000
              ],
              [
                80000,
                50000
              ],
              [
                30000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10
          },
          "id": "p5-readpaired-normal-3-r2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2",
          "type": "number",
          "prompt": [
            "How many visits did East receive across both years?",
            "東館兩年的入場人次合共是多少？"
          ],
          "answer": "130000",
          "hint": [
            "Stay at East and combine the two interval counts before converting to visits.",
            "只看東館，把兩棒的格數相加後再換算成人次。"
          ],
          "feedback": [
            "Each interval represents 10,000. East has 8 + 5 = 13 intervals in total. 13 × 10,000 = 130,000 visits.",
            "每格代表10,000人次。東館兩年共有8 + 5 = 13格，即130,000人次。13 × 10,000 = 130,000人次。"
          ],
          "requiredReason": false
        }
      ],
      "difficult": [
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                700000,
                600000
              ],
              [
                0,
                800000
              ],
              [
                500000,
                100000
              ]
            ],
            "scale": 100000,
            "orientation": "h",
            "intervals": 10
          },
          "id": "p5-readpaired-difficult-1-r2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2",
          "type": "number",
          "prompt": [
            "North and West both fell. By how many visits did the total across all three museums increase?",
            "北館和西館的入場人次都下跌。三館合計的入場人次增加了多少？"
          ],
          "answer": "300000",
          "hint": [
            "List each museum’s change with a plus or minus sign. Which gain offsets the two falls?",
            "用正負號記下每館的變化。哪個增幅可抵消兩個跌幅？"
          ],
          "feedback": [
            "East gained 800,000. North lost 100,000 and West lost 400,000. The net gain is 300,000.",
            "東館增加800,000，北館減少100,000，西館減少400,000，合共增加300,000人次。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                1000,
                9000
              ],
              [
                4000,
                2000
              ],
              [
                7000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "id": "p5-readpaired-difficult-2-r2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2",
          "type": "number",
          "prompt": [
            "North gained visits. By how many visits did its gain exceed the combined losses at East and West?",
            "北館增加的入場人次比東館和西館合共減少的人次多多少？"
          ],
          "answer": "3000",
          "hint": [
            "Find the two losses separately. Compare their sum with the gain at North.",
            "先分別求出兩館減少的人次，再把總跌幅與北館的增幅比較。"
          ],
          "feedback": [
            "North gained 8,000. The losses were 2,000 and 3,000. Subtract 5,000 from 8,000. 8,000 − (2,000 + 3,000) = 3,000 visits.",
            "北館增加8,000，東館和西館分別減少2,000和3,000。8,000 − 5,000 = 3,000人次。8,000 − (2,000 + 3,000) = 3,000人次。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                30000,
                30000
              ],
              [
                60000,
                50000
              ],
              [
                10000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10
          },
          "id": "p5-readpaired-difficult-3-r2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2",
          "type": "number",
          "prompt": [
            "Suppose West had stayed at its 2024 figure. Keeping the other 2025 bars unchanged, how many fewer visits would the three museums have had in 2025 than in 2024?",
            "假設西館維持2024年的人次，另外兩館的2025年數字不變。三館在2025年會比2024年少多少入場人次？"
          ],
          "answer": "10000",
          "hint": [
            "Cover the 2025 West bar and copy its 2024 value. Which museum still changes?",
            "遮着西館2025年的棒，改用2024年的數值。哪個館仍有變化？"
          ],
          "feedback": [
            "North stayed level. With West unchanged too, only the drop at East from 60,000 to 50,000 counts. 60,000 − 50,000 = 10,000 visits.",
            "北館不變。假如西館也不變，就只計東館由60,000跌至50,000的差額，即10,000人次。60,000 − 50,000 = 10,000人次。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        }
      ]
    },
    {
      "id": "p5-comparepaired",
      "title": [
        "Compare two groups",
        "比較兩組資料"
      ],
      "teach": [
        [
          "Compare matching bars. Say which group and category you mean.",
          "比較相應棒形，說清楚組別和類別。"
        ]
      ],
      "practical": [
        "Ask and answer a comparison within one category and across two categories. Keep the chart and explanation.",
        "提出並回答同一類別和不同類別的比較，保留圖表及解釋。"
      ],
      "model": 2,
      "together": [
        {
          "type": "number",
          "prompt": [
            "What is the difference between the two years at West?",
            "西館兩年入場人次相差多少？"
          ],
          "answer": "1000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                7000,
                9000
              ],
              [
                2000,
                2000
              ],
              [
                5000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "difference",
          "meta": {
            "category": 2
          },
          "requiredReason": false,
          "hint": [
            "Stay at West. Count the gap between the ends of A and B. What does one interval represent?",
            "只看西館，數出A和B棒末端相差的格數。每格代表多少人次？"
          ],
          "feedback": [
            "West: 2024 had 5,000 visits and 2025 had 4,000. The gap is 5,000 − 4,000 = 1,000 visits.",
            "西館在2024年有5,000人次，2025年有4,000人次。相差5,000 − 4,000 = 1,000人次。"
          ],
          "id": "p5-comparepaired-together-1",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "Find the total 2024 visits at all three museums.",
            "求三個館在2024年的總入場人次。"
          ],
          "answer": "120000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                10000,
                30000
              ],
              [
                40000,
                50000
              ],
              [
                70000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "total",
          "meta": {
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Choose one A bar per museum. How can you check you used all three exactly once?",
            "每館只取一條A棒。怎樣確保三館都計了一次？"
          ],
          "feedback": [
            "For 2024, add North, East and West in order: 10,000 + 40,000 + 70,000 = 120,000 visits. Check by counting 12 intervals of 10,000.",
            "按北館、東館、西館的次序相加，2024年共有10,000 + 40,000 + 70,000 = 120,000人次。驗算：共12格，每格10,000人次。"
          ],
          "id": "p5-comparepaired-together-2",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        }
      ],
      "easy": [
        {
          "type": "number",
          "prompt": [
            "In 2025, how many more or fewer visits were at East than West?",
            "2025年，東館與西館相差多少入場人次？"
          ],
          "answer": "700000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                300000,
                600000
              ],
              [
                600000,
                800000
              ],
              [
                100000,
                100000
              ]
            ],
            "scale": 100000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "between",
          "meta": {
            "category": 1,
            "series": 1,
            "other": 2
          },
          "requiredReason": false,
          "hint": [
            "Use only the B bars at East and West. How far apart are their ends on the scale?",
            "只看東館和西館的B棒。兩棒的末端在刻度上相差多少？"
          ],
          "feedback": [
            "2025: East 800,000, West 100,000. The gap is 800,000 − 100,000 = 700,000 visits.",
            "2025年，東館有800,000人次，西館有100,000人次。相差800,000 − 100,000 = 700,000人次。"
          ],
          "id": "p5-comparepaired-easy-1",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        },
        {
          "type": "choice",
          "prompt": [
            "Which museum had the most 2024 visits?",
            "哪個館在2024年入場人次最多？"
          ],
          "options": [
            [
              "0",
              [
                "North",
                "北館"
              ]
            ],
            [
              "1",
              [
                "East",
                "東館"
              ]
            ],
            [
              "2",
              [
                "West",
                "西館"
              ]
            ],
            [
              "3",
              [
                "A tie for most",
                "最多的有相同數量"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                5000,
                9000
              ],
              [
                0,
                2000
              ],
              [
                3000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "largest",
          "meta": {
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Follow only the A bars. Which reaches furthest from zero? Check for a tie.",
            "只看A棒。哪條離零最遠？有沒有並列第一？"
          ],
          "feedback": [
            "North 5,000, East 0, West 3,000. The largest count is 5,000 visits. North ranks first.",
            "北館5,000、東館0、西館3,000人次。最高是5,000人次，北館排第一。"
          ],
          "id": "p5-comparepaired-easy-2",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "What is the difference between the two years at North?",
            "北館兩年入場人次相差多少？"
          ],
          "answer": "40000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                70000,
                30000
              ],
              [
                20000,
                50000
              ],
              [
                50000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "difference",
          "meta": {
            "category": 0
          },
          "requiredReason": false,
          "hint": [
            "Stay at North. Count the gap between the ends of A and B. What does one interval represent?",
            "只看北館，數出A和B棒末端相差的格數。每格代表多少人次？"
          ],
          "feedback": [
            "North: 2024 had 70,000 visits and 2025 had 30,000. The gap is 70,000 − 30,000 = 40,000 visits.",
            "北館在2024年有70,000人次，2025年有30,000人次。相差70,000 − 30,000 = 40,000人次。"
          ],
          "id": "p5-comparepaired-easy-3",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "Find the total 2024 visits at all three museums.",
            "求三個館在2024年的總入場人次。"
          ],
          "answer": "1200000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                100000,
                600000
              ],
              [
                400000,
                800000
              ],
              [
                700000,
                100000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "total",
          "meta": {
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Choose one A bar per museum. How can you check you used all three exactly once?",
            "每館只取一條A棒。怎樣確保三館都計了一次？"
          ],
          "feedback": [
            "For 2024, add North, East and West in order: 100,000 + 400,000 + 700,000 = 1,200,000 visits. Check by counting 12 intervals of 100,000.",
            "按北館、東館、西館的次序相加，2024年共有100,000 + 400,000 + 700,000 = 1,200,000人次。驗算：共12格，每格100,000人次。"
          ],
          "id": "p5-comparepaired-normal-1",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "In 2025, how many more or fewer visits were at West than North?",
            "2025年，西館與北館相差多少入場人次？"
          ],
          "answer": "5000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                3000,
                9000
              ],
              [
                6000,
                2000
              ],
              [
                1000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "between",
          "meta": {
            "category": 2,
            "series": 1,
            "other": 0
          },
          "requiredReason": false,
          "hint": [
            "Use only the B bars at West and North. How far apart are their ends on the scale?",
            "只看西館和北館的B棒。兩棒的末端在刻度上相差多少？"
          ],
          "feedback": [
            "2025: West 4,000, North 9,000. The gap is 9,000 − 4,000 = 5,000 visits.",
            "2025年，西館有4,000人次，北館有9,000人次。相差9,000 − 4,000 = 5,000人次。"
          ],
          "id": "p5-comparepaired-normal-2",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        },
        {
          "type": "choice",
          "prompt": [
            "Which museum had the most 2024 visits?",
            "哪個館在2024年入場人次最多？"
          ],
          "options": [
            [
              "0",
              [
                "North",
                "北館"
              ]
            ],
            [
              "1",
              [
                "East",
                "東館"
              ]
            ],
            [
              "2",
              [
                "West",
                "西館"
              ]
            ],
            [
              "3",
              [
                "A tie for most",
                "最多的有相同數量"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                50000,
                30000
              ],
              [
                80000,
                50000
              ],
              [
                30000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "largest",
          "meta": {
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Follow only the A bars. Which reaches furthest from zero? Check for a tie.",
            "只看A棒。哪條離零最遠？有沒有並列第一？"
          ],
          "feedback": [
            "North 50,000, East 80,000, West 30,000. The largest count is 80,000 visits. East ranks first.",
            "北館50,000、東館80,000、西館30,000人次。最高是80,000人次，東館排第一。"
          ],
          "id": "p5-comparepaired-normal-3",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "What is the difference between the two years at East?",
            "東館兩年入場人次相差多少？"
          ],
          "answer": "600000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                700000,
                600000
              ],
              [
                200000,
                800000
              ],
              [
                500000,
                100000
              ]
            ],
            "scale": 100000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "difference",
          "meta": {
            "category": 1
          },
          "requiredReason": true,
          "hint": [
            "Stay at East. Count the gap between the ends of A and B. What does one interval represent?",
            "只看東館，數出A和B棒末端相差的格數。每格代表多少人次？"
          ],
          "feedback": [
            "East: 2024 had 200,000 visits and 2025 had 800,000. The gap is 800,000 − 200,000 = 600,000 visits.",
            "東館在2024年有200,000人次，2025年有800,000人次。相差800,000 − 200,000 = 600,000人次。"
          ],
          "id": "p5-comparepaired-difficult-1",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "Find the total 2024 visits at all three museums.",
            "求三個館在2024年的總入場人次。"
          ],
          "answer": "12000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                1000,
                9000
              ],
              [
                4000,
                2000
              ],
              [
                7000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "total",
          "meta": {
            "series": 0
          },
          "requiredReason": true,
          "hint": [
            "Choose one A bar per museum. How can you check you used all three exactly once?",
            "每館只取一條A棒。怎樣確保三館都計了一次？"
          ],
          "feedback": [
            "For 2024, add North, East and West in order: 1,000 + 4,000 + 7,000 = 12,000 visits. Check by counting 12 intervals of 1,000.",
            "按北館、東館、西館的次序相加，2024年共有1,000 + 4,000 + 7,000 = 12,000人次。驗算：共12格，每格1,000人次。"
          ],
          "id": "p5-comparepaired-difficult-2",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "In 2025, how many more or fewer visits were at North than East?",
            "2025年，北館與東館相差多少入場人次？"
          ],
          "answer": "20000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                30000,
                30000
              ],
              [
                0,
                50000
              ],
              [
                10000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "between",
          "meta": {
            "category": 0,
            "series": 1,
            "other": 1
          },
          "requiredReason": true,
          "hint": [
            "Use only the B bars at North and East. How far apart are their ends on the scale?",
            "只看北館和東館的B棒。兩棒的末端在刻度上相差多少？"
          ],
          "feedback": [
            "2025: North 30,000, East 50,000. The gap is 50,000 − 30,000 = 20,000 visits.",
            "2025年，北館有30,000人次，東館有50,000人次。相差50,000 − 30,000 = 20,000人次。"
          ],
          "id": "p5-comparepaired-difficult-3",
          "lesson": "p5-comparepaired",
          "objective": "5D1.2"
        }
      ]
    },
    {
      "id": "p5-chartscale",
      "title": [
        "Choose a large scale",
        "選擇大數刻度"
      ],
      "teach": [
        [
          "Choose a scale that fits. Keep exact and rounded counts separately.",
          "選放得下的刻度，分開保留準確數量及近似值。"
        ]
      ],
      "practical": [
        "Choose comparable public data. Record the source and date, keep exact counts and round separately to fit your chosen scale.",
        "選可比較的公開資料，記錄來源及日期，保留準確數量，另取近似值配合刻度。"
      ],
      "model": 3,
      "together": [
        {
          "type": "choice",
          "prompt": [
            "Keep exact counts. Which scale fits 10 intervals and gives the most detail?",
            "保留準確數量，哪個刻度放得進10格，又最細緻？"
          ],
          "options": [
            [
              "0",
              [
                "1 interval = 1,000",
                "每格代表1,000"
              ]
            ],
            [
              "1",
              [
                "1 interval = 10,000",
                "每格代表10,000"
              ]
            ],
            [
              "2",
              [
                "1 interval = 100,000",
                "每格代表100,000"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                7000,
                9000
              ],
              [
                2000,
                2000
              ],
              [
                5000,
                4000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true
          },
          "rule": "scale",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Find the largest entry in the table. Multiply each proposed step by ten. Which grids can hold that entry?",
            "先找表中最大的數。把各選項的每格數值乘10，哪些刻度能容納最大數？"
          ],
          "feedback": [
            "The highest count is 9,000. Each interval must cover at least 9,000 ÷ 10 = 900 visits. The smallest suitable choice is 1,000, using 9 intervals.",
            "最多有9,000人次。每格至少代表9,000 ÷ 10 = 900人次。合適選項中最小的是每格1,000人次，最高的一棒佔9格。"
          ],
          "id": "p5-chartscale-together-1",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        },
        {
          "type": "number",
          "prompt": [
            "Round the North 2024 count 14,500 to the nearest 1,000.",
            "北館2024年的準確數量是14,500，取至最接近的1,000。"
          ],
          "answer": "15000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                14500,
                3000
              ],
              [
                4000,
                5000
              ],
              [
                7000,
                7000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true,
            "raw": true
          },
          "rule": "round",
          "meta": {
            "raw": 14500,
            "step": 1000
          },
          "requiredReason": false,
          "hint": [
            "Mark multiples of 1,000 on a number line. Is 14,500 on a mark, below halfway or at least halfway to the next mark?",
            "在數線上每隔1,000作記號。14,500剛好在記號上，還是在兩個記號的中間或附近？"
          ],
          "feedback": [
            "14,500 is exactly halfway between 14,000 and 15,000. Round halfway up to 15,000 visits.",
            "14,500剛好在14,000和15,000的正中間。按四捨五入法進一，得15,000人次。"
          ],
          "id": "p5-chartscale-together-2",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        }
      ],
      "easy": [
        {
          "type": "choice",
          "prompt": [
            "Keep exact counts. Which scale fits 10 intervals and gives the most detail?",
            "保留準確數量，哪個刻度放得進10格，又最細緻？"
          ],
          "options": [
            [
              "0",
              [
                "1 interval = 1,000",
                "每格代表1,000"
              ]
            ],
            [
              "1",
              [
                "1 interval = 10,000",
                "每格代表10,000"
              ]
            ],
            [
              "2",
              [
                "1 interval = 100,000",
                "每格代表100,000"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                10000,
                30000
              ],
              [
                40000,
                50000
              ],
              [
                70000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true
          },
          "rule": "scale",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Find the largest entry in the table. Multiply each proposed step by ten. Which grids can hold that entry?",
            "先找表中最大的數。把各選項的每格數值乘10，哪些刻度能容納最大數？"
          ],
          "feedback": [
            "The highest count is 70,000. Each interval must cover at least 70,000 ÷ 10 = 7,000 visits. The smallest suitable choice is 10,000, using 7 intervals.",
            "最多有70,000人次。每格至少代表70,000 ÷ 10 = 7,000人次。合適選項中最小的是每格10,000人次，最高的一棒佔7格。"
          ],
          "id": "p5-chartscale-easy-1",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        },
        {
          "type": "number",
          "prompt": [
            "Round the North 2024 count 76,500 to the nearest 1,000.",
            "北館2024年的準確數量是76,500，取至最接近的1,000。"
          ],
          "answer": "77000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                76500,
                3000
              ],
              [
                4000,
                5000
              ],
              [
                7000,
                7000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true,
            "raw": true
          },
          "rule": "round",
          "meta": {
            "raw": 76500,
            "step": 1000
          },
          "requiredReason": false,
          "hint": [
            "Mark multiples of 1,000 on a number line. Is 76,500 on a mark, below halfway or at least halfway to the next mark?",
            "在數線上每隔1,000作記號。76,500剛好在記號上，還是在兩個記號的中間或附近？"
          ],
          "feedback": [
            "76,500 is exactly halfway between 76,000 and 77,000. Round halfway up to 77,000 visits.",
            "76,500剛好在76,000和77,000的正中間。按四捨五入法進一，得77,000人次。"
          ],
          "id": "p5-chartscale-easy-2",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        },
        {
          "type": "number",
          "prompt": [
            "Round the North 2024 count 245,000 to the nearest 10,000.",
            "北館2024年的準確數量是245,000，取至最接近的10,000。"
          ],
          "answer": "250000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                245000,
                30000
              ],
              [
                40000,
                50000
              ],
              [
                70000,
                70000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true,
            "raw": true
          },
          "rule": "round",
          "meta": {
            "raw": 245000,
            "step": 10000
          },
          "requiredReason": false,
          "hint": [
            "Mark multiples of 10,000 on a number line. Is 245,000 on a mark, below halfway or at least halfway to the next mark?",
            "在數線上每隔10,000作記號。245,000剛好在記號上，還是在兩個記號的中間或附近？"
          ],
          "feedback": [
            "245,000 is exactly halfway between 240,000 and 250,000. Round halfway up to 250,000 visits.",
            "245,000剛好在240,000和250,000的正中間。按四捨五入法進一，得250,000人次。"
          ],
          "id": "p5-chartscale-easy-3",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        }
      ],
      "normal": [
        {
          "type": "choice",
          "prompt": [
            "Keep exact counts. Which scale fits 10 intervals and gives the most detail?",
            "保留準確數量，哪個刻度放得進10格，又最細緻？"
          ],
          "options": [
            [
              "0",
              [
                "1 interval = 1,000",
                "每格代表1,000"
              ]
            ],
            [
              "1",
              [
                "1 interval = 10,000",
                "每格代表10,000"
              ]
            ],
            [
              "2",
              [
                "1 interval = 100,000",
                "每格代表100,000"
              ]
            ]
          ],
          "answer": "2",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                300000,
                600000
              ],
              [
                600000,
                800000
              ],
              [
                100000,
                100000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true
          },
          "rule": "scale",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Find the largest entry in the table. Multiply each proposed step by ten. Which grids can hold that entry?",
            "先找表中最大的數。把各選項的每格數值乘10，哪些刻度能容納最大數？"
          ],
          "feedback": [
            "The highest count is 800,000. Each interval must cover at least 800,000 ÷ 10 = 80,000 visits. The smallest suitable choice is 100,000, using 8 intervals.",
            "最多有800,000人次。每格至少代表800,000 ÷ 10 = 80,000人次。合適選項中最小的是每格100,000人次，最高的一棒佔8格。"
          ],
          "id": "p5-chartscale-normal-1",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        },
        {
          "type": "number",
          "prompt": [
            "Round the North 2024 count 650,000 to the nearest 100,000.",
            "北館2024年的準確數量是650,000，取至最接近的100,000。"
          ],
          "answer": "700000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                650000,
                300000
              ],
              [
                400000,
                500000
              ],
              [
                700000,
                700000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true,
            "raw": true
          },
          "rule": "round",
          "meta": {
            "raw": 650000,
            "step": 100000
          },
          "requiredReason": false,
          "hint": [
            "Mark multiples of 100,000 on a number line. Is 650,000 on a mark, below halfway or at least halfway to the next mark?",
            "在數線上每隔100,000作記號。650,000剛好在記號上，還是在兩個記號的中間或附近？"
          ],
          "feedback": [
            "650,000 is exactly halfway between 600,000 and 700,000. Round halfway up to 700,000 visits.",
            "650,000剛好在600,000和700,000的正中間。按四捨五入法進一，得700,000人次。"
          ],
          "id": "p5-chartscale-normal-2",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        },
        {
          "type": "number",
          "prompt": [
            "Write 2.5 million as a whole number.",
            "把250萬寫成整數。"
          ],
          "answer": "2500000",
          "figure": {
            "kind": "notation",
            "text": [
              "2.5 million",
              "250萬"
            ],
            "value": 2500000
          },
          "rule": "notation",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Split 2.5 million into two millions and half a million. How many zeros are in one million?",
            "先想一想一萬有幾個零，再把250萬寫成250個一萬。"
          ],
          "feedback": [
            "One million is 1,000,000. Half is 500,000. Add 2,000,000 + 500,000 = 2,500,000.",
            "一萬是10,000。250萬 = 250 × 10,000 = 2,500,000。"
          ],
          "id": "p5-chartscale-normal-3",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "Round the North 2024 count 1,495,000 to the nearest 1,000.",
            "北館2024年的準確數量是1,495,000，取至最接近的1,000。"
          ],
          "answer": "1495000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                1495000,
                3000
              ],
              [
                4000,
                5000
              ],
              [
                7000,
                7000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true,
            "raw": true
          },
          "rule": "round",
          "meta": {
            "raw": 1495000,
            "step": 1000
          },
          "requiredReason": true,
          "hint": [
            "Mark multiples of 1,000 on a number line. Is 1,495,000 on a mark, below halfway or at least halfway to the next mark?",
            "在數線上每隔1,000作記號。1,495,000剛好在記號上，還是在兩個記號的中間或附近？"
          ],
          "feedback": [
            "1,495,000 is already 1,495 groups of 1,000. Nothing is left over, so it stays 1,495,000 visits.",
            "1,495,000剛好是1,495個1,000，沒有餘數，所以仍是1,495,000人次。"
          ],
          "id": "p5-chartscale-difficult-1",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        },
        {
          "type": "number",
          "prompt": [
            "Round the North 2024 count 1,250,000 to the nearest 100,000.",
            "北館2024年的準確數量是1,250,000，取至最接近的100,000。"
          ],
          "answer": "1300000",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                1250000,
                300000
              ],
              [
                400000,
                500000
              ],
              [
                700000,
                700000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true,
            "raw": true
          },
          "rule": "round",
          "meta": {
            "raw": 1250000,
            "step": 100000
          },
          "requiredReason": true,
          "hint": [
            "Mark multiples of 100,000 on a number line. Is 1,250,000 on a mark, below halfway or at least halfway to the next mark?",
            "在數線上每隔100,000作記號。1,250,000剛好在記號上，還是在兩個記號的中間或附近？"
          ],
          "feedback": [
            "1,250,000 is exactly halfway between 1,200,000 and 1,300,000. Round halfway up to 1,300,000 visits.",
            "1,250,000剛好在1,200,000和1,300,000的正中間。按四捨五入法進一，得1,300,000人次。"
          ],
          "id": "p5-chartscale-difficult-2",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        },
        {
          "type": "choice",
          "prompt": [
            "Keep exact counts. Which scale fits 10 intervals and gives the most detail?",
            "保留準確數量，哪個刻度放得進10格，又最細緻？"
          ],
          "options": [
            [
              "0",
              [
                "1 interval = 1,000",
                "每格代表1,000"
              ]
            ],
            [
              "1",
              [
                "1 interval = 10,000",
                "每格代表10,000"
              ]
            ],
            [
              "2",
              [
                "1 interval = 100,000",
                "每格代表100,000"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                50000,
                90000
              ],
              [
                80000,
                20000
              ],
              [
                30000,
                40000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10,
            "tableOnly": true
          },
          "rule": "scale",
          "meta": {},
          "requiredReason": true,
          "hint": [
            "Find the largest entry in the table. Multiply each proposed step by ten. Which grids can hold that entry?",
            "先找表中最大的數。把各選項的每格數值乘10，哪些刻度能容納最大數？"
          ],
          "feedback": [
            "The highest count is 90,000. Each interval must cover at least 90,000 ÷ 10 = 9,000 visits. The smallest suitable choice is 10,000, using 9 intervals.",
            "最多有90,000人次。每格至少代表90,000 ÷ 10 = 9,000人次。合適選項中最小的是每格10,000人次，最高的一棒佔9格。"
          ],
          "id": "p5-chartscale-difficult-3",
          "lesson": "p5-chartscale",
          "objective": "5D1.3"
        }
      ]
    },
    {
      "id": "p5-buildpaired",
      "title": [
        "Make a compound chart",
        "製作複合棒形圖"
      ],
      "teach": [
        [
          "Label your chart. Choose a scale, then draw both groups from zero.",
          "加上標籤，選刻度，再由零起畫兩組棒形。"
        ]
      ],
      "practical": [
        "Draw both a horizontal and a vertical compound chart from the same table. Keep the table, first charts and corrections.",
        "用同一次數表畫橫向和直向複合棒形圖，保留次數表、原圖及修訂。"
      ],
      "model": 4,
      "together": [
        {
          "type": "number",
          "prompt": [
            "How many intervals long is the 2024 bar at East?",
            "東館在2024年的棒長是多少格？"
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                1000,
                6000
              ],
              [
                0,
                8000
              ],
              [
                7000,
                1000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "intervals",
          "meta": {
            "category": 1,
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Find A at East. Count the spaces from zero to the bar end. Stop at the number of spaces.",
            "找出東館的A棒，從零起數到棒的末端。只需數格，不用換算成人次。"
          ],
          "feedback": [
            "At East, A stands for 2024. 0 visits ÷ 1,000 visits per interval = 0 intervals.",
            "東館的A棒代表2024年。共有0人次，每格代表1,000人次，所以有0 ÷ 1,000 = 0格。"
          ],
          "id": "p5-buildpaired-together-1",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
        },
        {
          "type": "choice",
          "prompt": [
            "You turn this chart sideways. What must stay the same?",
            "把圖改成橫向，甚麼必須保持不變？"
          ],
          "options": [
            [
              "0",
              [
                "Category, series and represented values",
                "類別、組別及所表示的數量"
              ]
            ],
            [
              "1",
              [
                "Swap the two years",
                "交換兩年資料"
              ]
            ],
            [
              "2",
              [
                "Double every value",
                "所有數量加倍"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                30000,
                90000
              ],
              [
                60000,
                20000
              ],
              [
                10000,
                40000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "orientation",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Choose one museum and follow its A bar. What should you still read after rotating the chart?",
            "選一個館，跟着它的A棒看。轉向後應該仍讀到甚麼？"
          ],
          "feedback": [
            "North recorded 30,000 visits in 2024. Its A bar must still show 30,000 visits after turning. Keep each museum, year and value together.",
            "北館2024年有30,000人次。轉向後，北館的A棒仍要表示30,000人次。館名、年份和數值要一一對應。"
          ],
          "id": "p5-buildpaired-together-2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
        }
      ],
      "easy": [
        {
          "type": "choice",
          "prompt": [
            "After rounding for the chart, which counts should you keep?",
            "為圖表取近似值後，應保留哪些數量？"
          ],
          "options": [
            [
              "0",
              [
                "Only rounded counts",
                "只保留近似值"
              ]
            ],
            [
              "1",
              [
                "Exact and plotted counts separately",
                "分開保留準確數量及圖示數量"
              ]
            ]
          ],
          "answer": "1",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                500000,
                300000
              ],
              [
                800000,
                500000
              ],
              [
                300000,
                700000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "record",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Could two different counts round to the same bar length? What would you need for an exact total?",
            "兩個不同數量會否捨入成相同棒長？要算準確總數需要甚麼？"
          ],
          "feedback": [
            "For example, 1,020 and 1,040 both round to 1,000 to the nearest thousand. Keep the original counts for calculations and the rounded counts for drawing.",
            "例如1,020和1,040取近似值至千位都得1,000。原數用來準確計算，近似值用來繪圖，兩者要分開記錄。"
          ],
          "id": "p5-buildpaired-easy-1",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
        },
        {
          "type": "number",
          "prompt": [
            "How many intervals long is the 2025 bar at East?",
            "東館在2025年的棒長是多少格？"
          ],
          "answer": "8",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                7000,
                6000
              ],
              [
                2000,
                8000
              ],
              [
                5000,
                1000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "rule": "intervals",
          "meta": {
            "category": 1,
            "series": 1
          },
          "requiredReason": false,
          "hint": [
            "Find B at East. Count the spaces from zero to the bar end. Stop at the number of spaces.",
            "找出東館的B棒，從零起數到棒的末端。只需數格，不用換算成人次。"
          ],
          "feedback": [
            "At East, B stands for 2025. 8,000 visits ÷ 1,000 visits per interval = 8 intervals.",
            "東館的B棒代表2025年。共有8,000人次，每格代表1,000人次，所以有8,000 ÷ 1,000 = 8格。"
          ],
          "id": "p5-buildpaired-easy-2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
        },
        {
          "type": "choice",
          "prompt": [
            "You turn this chart sideways. What must stay the same?",
            "把圖改成橫向，甚麼必須保持不變？"
          ],
          "options": [
            [
              "0",
              [
                "Category, series and represented values",
                "類別、組別及所表示的數量"
              ]
            ],
            [
              "1",
              [
                "Swap the two years",
                "交換兩年資料"
              ]
            ],
            [
              "2",
              [
                "Double every value",
                "所有數量加倍"
              ]
            ]
          ],
          "answer": "0",
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                10000,
                90000
              ],
              [
                40000,
                20000
              ],
              [
                70000,
                40000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10
          },
          "rule": "orientation",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Choose one museum and follow its A bar. What should you still read after rotating the chart?",
            "選一個館，跟着它的A棒看。轉向後應該仍讀到甚麼？"
          ],
          "feedback": [
            "North recorded 10,000 visits in 2024. Its A bar must still show 10,000 visits after turning. Keep each museum, year and value together.",
            "北館2024年有10,000人次。轉向後，北館的A棒仍要表示10,000人次。館名、年份和數值要一一對應。"
          ],
          "id": "p5-buildpaired-easy-3",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
        }
      ],
      "normal": [
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                300000,
                300000
              ],
              [
                600000,
                500000
              ],
              [
                100000,
                700000
              ]
            ],
            "scale": 100000,
            "orientation": "h",
            "intervals": 10
          },
          "id": "p5-buildpaired-normal-1-r2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3",
          "type": "number",
          "prompt": [
            "Redraw the 2025 West bar using 50,000 visits per interval. How many intervals should it span?",
            "改用每格代表50,000人次重畫西館2025年的棒形。應畫多少格？"
          ],
          "answer": "14",
          "hint": [
            "Read the West B bar using the old scale. How many groups of 50,000 fit in that count?",
            "用原刻度讀出西館B棒的人次，再想想有多少組50,000。"
          ],
          "feedback": [
            "West has 700,000 visits. Divide by the new scale of 50,000 to get 14 intervals.",
            "西館有700,000人次。700,000 ÷ 50,000 = 14格。"
          ],
          "requiredReason": false
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                5000,
                6000
              ],
              [
                8000,
                8000
              ],
              [
                3000,
                1000
              ]
            ],
            "scale": 1000,
            "orientation": "v",
            "intervals": 10
          },
          "id": "p5-buildpaired-normal-2-r2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3",
          "type": "number",
          "prompt": [
            "On a new chart each interval represents 2,000 visits. How many intervals long should each East bar be?",
            "新圖每格代表2,000人次。東館的兩條棒形各應佔多少格？"
          ],
          "answer": "4",
          "hint": [
            "Read each East bar first. How many groups of 2,000 does each represent?",
            "先讀東館兩棒，每棒各有多少組2,000？"
          ],
          "feedback": [
            "Both East bars represent 8,000. Each spans 8,000 ÷ 2,000 = 4 intervals.",
            "東館兩年都是8,000人次。每條佔8,000 ÷ 2,000 = 4格。"
          ],
          "requiredReason": false
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                70000,
                90000
              ],
              [
                0,
                20000
              ],
              [
                50000,
                40000
              ]
            ],
            "scale": 10000,
            "orientation": "h",
            "intervals": 10
          },
          "id": "p5-buildpaired-normal-3-r2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3",
          "type": "choice",
          "prompt": [
            "You redraw this chart sideways. What should appear at East for 2024?",
            "把這幅圖改畫成橫向棒形圖。東館2024年的資料應怎樣表示？"
          ],
          "answer": "1",
          "hint": [
            "How can you distinguish a recorded zero from an omitted museum?",
            "怎樣分辨已記錄的零和漏掉的館？"
          ],
          "feedback": [
            "The value is zero. Keep the year and museum identifiable so zero is distinct from missing data.",
            "數值是零。保留年份和館別的標示，讓人分辨零和缺漏資料。"
          ],
          "requiredReason": false,
          "options": [
            [
              "0",
              [
                "Remove East entirely",
                "刪去整個東館"
              ]
            ],
            [
              "1",
              [
                "Keep its labelled place at zero",
                "保留標示，棒長為零"
              ]
            ],
            [
              "2",
              [
                "Draw one interval",
                "畫一格"
              ]
            ]
          ]
        }
      ],
      "difficult": [
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                100000,
                300000
              ],
              [
                400000,
                500000
              ],
              [
                700000,
                700000
              ]
            ],
            "scale": 100000,
            "orientation": "v",
            "intervals": 10
          },
          "id": "p5-buildpaired-difficult-1-r2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3",
          "type": "choice",
          "prompt": [
            "West has two equal bars. If both figures were rounded to the nearest 100,000, which exact pair could produce them?",
            "西館的兩條棒形一樣長。假如兩個數字都取近似值至十萬位，哪一組原數可能得出這個結果？"
          ],
          "answer": "2",
          "hint": [
            "Find the halfway points on either side of the West value. Test both numbers in each option.",
            "找出西館數值兩旁的中點，再逐一檢查每組的兩個數。"
          ],
          "feedback": [
            "Both 681,000 and 729,000 round to 700,000. Equal rounded bars can hide a difference.",
            "681,000和729,000都約為700,000。取近似值後棒長相同，原數仍可能不同。"
          ],
          "requiredReason": true,
          "options": [
            [
              "0",
              [
                "640,000 and 720,000",
                "640,000和720,000"
              ]
            ],
            [
              "1",
              [
                "690,000 and 760,000",
                "690,000和760,000"
              ]
            ],
            [
              "2",
              [
                "681,000 and 729,000",
                "681,000和729,000"
              ]
            ]
          ],
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                3000,
                6000
              ],
              [
                6000,
                8000
              ],
              [
                1000,
                1000
              ]
            ],
            "scale": 1000,
            "orientation": "h",
            "intervals": 10
          },
          "id": "p5-buildpaired-difficult-2-r2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3",
          "type": "choice",
          "prompt": [
            "A new chart has only five intervals from zero. Which scale fits every bar and uses the most space without going past the end?",
            "新圖從零起只有5格。哪個每格代表的人次能容納所有棒形，並最充分利用空間？"
          ],
          "answer": "0",
          "hint": [
            "Multiply each proposed scale by five. Compare the end marks with the largest count.",
            "各刻度乘5，再把終點數值和最大人次比較。"
          ],
          "feedback": [
            "The largest value is 8,000. At 1,000 it needs eight intervals. At 2,000 it needs four, compared with two at 4,000.",
            "最大值是8,000。每格1,000要8格，放不下。每格2,000用4格，比每格4,000只用2格更充分利用空間。"
          ],
          "requiredReason": true,
          "options": [
            [
              "0",
              [
                "2,000",
                "2,000"
              ]
            ],
            [
              "1",
              [
                "1,000",
                "1,000"
              ]
            ],
            [
              "2",
              [
                "4,000",
                "4,000"
              ]
            ]
          ],
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        },
        {
          "figure": {
            "kind": "chart",
            "title": [
              "Museum visits — example data",
              "博物館入場人次——示例資料"
            ],
            "unit": [
              "visits",
              "人次"
            ],
            "categories": [
              [
                "North",
                "北館"
              ],
              [
                "East",
                "東館"
              ],
              [
                "West",
                "西館"
              ]
            ],
            "series": [
              [
                "2024",
                "2024年"
              ],
              [
                "2025",
                "2025年"
              ]
            ],
            "values": [
              [
                50000,
                90000
              ],
              [
                80000,
                20000
              ],
              [
                30000,
                40000
              ]
            ],
            "scale": 10000,
            "orientation": "v",
            "intervals": 10
          },
          "id": "p5-buildpaired-difficult-3-r2",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3",
          "type": "number",
          "prompt": [
            "On a copy, someone changes only the scale label to 5,000 visits per interval. How many visits would the unchanged North 2025 bar now appear to show?",
            "有人在副本上只把刻度標示改為每格5,000人次。北館2025年的棒長不變，現在看來有多少人次？"
          ],
          "answer": "45000",
          "hint": [
            "Keep the North B bar length fixed. Count its intervals and apply the replacement label.",
            "北館B棒長度不變。數出格數，再用新標籤換算。"
          ],
          "feedback": [
            "The bar spans nine intervals. The wrong label implies 9 × 5,000 = 45,000 instead of 90,000.",
            "棒形佔9格。錯誤標示會使人讀成9 × 5,000 = 45,000人次，原數是90,000。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        }
      ]
    }
  ],
  "checks": [
    {
      "type": "choice",
      "prompt": [
        "Can this total-only chart tell which museum had most 2024 visits?",
        "只有總數的圖，能否找出2024年入場人次最多的館？"
      ],
      "options": [
        [
          "0",
          [
            "Yes",
            "能"
          ]
        ],
        [
          "1",
          [
            "No; the two years are combined",
            "不能；兩年已合併"
          ]
        ]
      ],
      "answer": "1",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            20000
          ],
          [
            80000,
            30000
          ],
          [
            100000,
            50000
          ]
        ],
        "scale": 10000,
        "orientation": "h",
        "intervals": 10,
        "totalOnly": true
      },
      "rule": "purpose",
      "meta": {
        "mode": "total"
      },
      "requiredReason": true,
      "hint": [
        "Look at East. Is there a separate mark for each year, or a single bar for both?",
        "看看東館。兩年各有一條棒，還是共用一條？"
      ],
      "feedback": [
        "East has 110,000 visits in total. Swapping the two yearly counts would leave the same total. We need the separate 2024 figures to rank the museums.",
        "東館兩年合共110,000人次。即使把兩年的數目對調，總數也不變。要排序，還要知道各館2024年的入場人次。"
      ],
      "id": "p5-bcheck-1",
      "lesson": "p5-twoseries",
      "objective": "5D1.1"
    },
    {
      "type": "choice",
      "prompt": [
        "What does bar A represent?",
        "A棒表示甚麼？"
      ],
      "options": [
        [
          "0",
          [
            "2024",
            "2024年"
          ]
        ],
        [
          "1",
          [
            "2025",
            "2025年"
          ]
        ],
        [
          "2",
          [
            "Both years added",
            "兩年相加"
          ]
        ]
      ],
      "answer": "0",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            200000
          ],
          [
            800000,
            300000
          ],
          [
            1000000,
            500000
          ]
        ],
        "scale": 100000,
        "orientation": "v",
        "intervals": 10
      },
      "rule": "legend",
      "meta": {
        "series": 0
      },
      "requiredReason": false,
      "hint": [
        "Find A in the key above the chart. Which year is beside it?",
        "在圖上方的圖例找出A，旁邊是哪一年？"
      ],
      "feedback": [
        "The key links A to 2024. At North, for example, A represents 0 visits that year. The label keeps its meaning at every museum.",
        "圖例標示A代表2024年。例如北館的A棒代表該年0人次。各館的A棒都代表同一年。"
      ],
      "id": "p5-bcheck-2",
      "lesson": "p5-twoseries",
      "objective": "5D1.1"
    },
    {
      "type": "number",
      "prompt": [
        "How many 2025 visits were at North?",
        "北館在2025年有多少入場人次？"
      ],
      "answer": "200000",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            200000
          ],
          [
            800000,
            300000
          ],
          [
            1000000,
            500000
          ]
        ],
        "scale": 100000,
        "orientation": "h",
        "intervals": 10
      },
      "rule": "value",
      "meta": {
        "category": 0,
        "series": 1
      },
      "requiredReason": false,
      "hint": [
        "Find B at North. Count the spaces from zero to the bar end. What is each space worth?",
        "找出北館的B棒，從零起數到棒的末端。每格代表多少人次？"
      ],
      "feedback": [
        "At North, B stands for 2025. 2 × 100,000 = 200,000 visits.",
        "北館的B棒代表2025年。2 × 100,000 = 200,000人次。"
      ],
      "id": "p5-bcheck-3",
      "lesson": "p5-readpaired",
      "objective": "5D1.2"
    },
    {
      "type": "number",
      "prompt": [
        "How many intervals long is the 2024 bar at East?",
        "東館在2024年的棒長是多少格？"
      ],
      "answer": "8",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            20000
          ],
          [
            80000,
            30000
          ],
          [
            100000,
            50000
          ]
        ],
        "scale": 10000,
        "orientation": "v",
        "intervals": 10
      },
      "rule": "intervals",
      "meta": {
        "category": 1,
        "series": 0
      },
      "requiredReason": false,
      "hint": [
        "Find A at East. Count the spaces from zero to the bar end. Stop at the number of spaces.",
        "找出東館的A棒，從零起數到棒的末端。只需數格，不用換算成人次。"
      ],
      "feedback": [
        "At East, A stands for 2024. 80,000 visits ÷ 10,000 visits per interval = 8 intervals.",
        "東館的A棒代表2024年。共有80,000人次，每格代表10,000人次，所以有80,000 ÷ 10,000 = 8格。"
      ],
      "id": "p5-bcheck-4",
      "lesson": "p5-readpaired",
      "objective": "5D1.2"
    },
    {
      "type": "number",
      "prompt": [
        "In 2025, how many more or fewer visits were at West than North?",
        "2025年，西館與北館相差多少入場人次？"
      ],
      "answer": "3000",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            2000
          ],
          [
            8000,
            3000
          ],
          [
            10000,
            5000
          ]
        ],
        "scale": 1000,
        "orientation": "h",
        "intervals": 10
      },
      "rule": "between",
      "meta": {
        "category": 2,
        "series": 1,
        "other": 0
      },
      "requiredReason": true,
      "hint": [
        "Use only the B bars at West and North. How far apart are their ends on the scale?",
        "只看西館和北館的B棒。兩棒的末端在刻度上相差多少？"
      ],
      "feedback": [
        "2025: West 5,000, North 2,000. The gap is 5,000 − 2,000 = 3,000 visits.",
        "2025年，西館有5,000人次，北館有2,000人次。相差5,000 − 2,000 = 3,000人次。"
      ],
      "id": "p5-bcheck-5",
      "lesson": "p5-comparepaired",
      "objective": "5D1.2"
    },
    {
      "type": "number",
      "prompt": [
        "Find the total 2024 visits at all three museums.",
        "求三個館在2024年的總入場人次。"
      ],
      "answer": "1800000",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            200000
          ],
          [
            800000,
            300000
          ],
          [
            1000000,
            500000
          ]
        ],
        "scale": 100000,
        "orientation": "v",
        "intervals": 10
      },
      "rule": "total",
      "meta": {
        "series": 0
      },
      "requiredReason": true,
      "hint": [
        "Choose one A bar per museum. How can you check you used all three exactly once?",
        "每館只取一條A棒。怎樣確保三館都計了一次？"
      ],
      "feedback": [
        "For 2024, add North, East and West in order: 0 + 800,000 + 1,000,000 = 1,800,000 visits. Check by counting 18 intervals of 100,000.",
        "按北館、東館、西館的次序相加，2024年共有0 + 800,000 + 1,000,000 = 1,800,000人次。驗算：共18格，每格100,000人次。"
      ],
      "id": "p5-bcheck-6",
      "lesson": "p5-comparepaired",
      "objective": "5D1.2"
    },
    {
      "type": "number",
      "prompt": [
        "Round the North 2024 count 1,750,000 to the nearest 100,000.",
        "北館2024年的準確數量是1,750,000，取至最接近的100,000。"
      ],
      "answer": "1800000",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            1750000,
            600000
          ],
          [
            200000,
            800000
          ],
          [
            500000,
            100000
          ]
        ],
        "scale": 100000,
        "orientation": "v",
        "intervals": 10,
        "tableOnly": true,
        "raw": true
      },
      "rule": "round",
      "meta": {
        "raw": 1750000,
        "step": 100000
      },
      "requiredReason": true,
      "hint": [
        "Mark multiples of 100,000 on a number line. Is 1,750,000 on a mark, below halfway or at least halfway to the next mark?",
        "在數線上每隔100,000作記號。1,750,000剛好在記號上，還是在兩個記號的中間或附近？"
      ],
      "feedback": [
        "1,750,000 is exactly halfway between 1,700,000 and 1,800,000. Round halfway up to 1,800,000 visits.",
        "1,750,000剛好在1,700,000和1,800,000的正中間。按四捨五入法進一，得1,800,000人次。"
      ],
      "id": "p5-bcheck-7",
      "lesson": "p5-chartscale",
      "objective": "5D1.3"
    },
    {
      "type": "choice",
      "prompt": [
        "Keep exact counts. Which scale fits 10 intervals and gives the most detail?",
        "保留準確數量，哪個刻度放得進10格，又最細緻？"
      ],
      "options": [
        [
          "0",
          [
            "1 interval = 1,000",
            "每格代表1,000"
          ]
        ],
        [
          "1",
          [
            "1 interval = 10,000",
            "每格代表10,000"
          ]
        ],
        [
          "2",
          [
            "1 interval = 100,000",
            "每格代表100,000"
          ]
        ]
      ],
      "answer": "1",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            20000
          ],
          [
            80000,
            30000
          ],
          [
            100000,
            50000
          ]
        ],
        "scale": 10000,
        "orientation": "v",
        "intervals": 10,
        "tableOnly": true
      },
      "rule": "scale",
      "meta": {},
      "requiredReason": true,
      "hint": [
        "Find the largest entry in the table. Multiply each proposed step by ten. Which grids can hold that entry?",
        "先找表中最大的數。把各選項的每格數值乘10，哪些刻度能容納最大數？"
      ],
      "feedback": [
        "The highest count is 100,000. Each interval must cover at least 100,000 ÷ 10 = 10,000 visits. The smallest suitable choice is 10,000, using 10 intervals.",
        "最多有100,000人次。每格至少代表100,000 ÷ 10 = 10,000人次。合適選項中最小的是每格10,000人次，最高的一棒佔10格。"
      ],
      "id": "p5-bcheck-8",
      "lesson": "p5-chartscale",
      "objective": "5D1.3"
    },
    {
      "type": "number",
      "prompt": [
        "How many intervals long is the 2025 bar at North?",
        "北館在2025年的棒長是多少格？"
      ],
      "answer": "2",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            200000
          ],
          [
            800000,
            300000
          ],
          [
            1000000,
            500000
          ]
        ],
        "scale": 100000,
        "orientation": "h",
        "intervals": 10
      },
      "rule": "intervals",
      "meta": {
        "category": 0,
        "series": 1
      },
      "requiredReason": true,
      "hint": [
        "Find B at North. Count the spaces from zero to the bar end. Stop at the number of spaces.",
        "找出北館的B棒，從零起數到棒的末端。只需數格，不用換算成人次。"
      ],
      "feedback": [
        "At North, B stands for 2025. 200,000 visits ÷ 100,000 visits per interval = 2 intervals.",
        "北館的B棒代表2025年。共有200,000人次，每格代表100,000人次，所以有200,000 ÷ 100,000 = 2格。"
      ],
      "id": "p5-bcheck-9",
      "lesson": "p5-buildpaired",
      "objective": "5D1.3"
    },
    {
      "type": "choice",
      "prompt": [
        "You turn this chart sideways. What must stay the same?",
        "把圖改成橫向，甚麼必須保持不變？"
      ],
      "options": [
        [
          "0",
          [
            "Category, series and represented values",
            "類別、組別及所表示的數量"
          ]
        ],
        [
          "1",
          [
            "Swap the two years",
            "交換兩年資料"
          ]
        ],
        [
          "2",
          [
            "Double every value",
            "所有數量加倍"
          ]
        ]
      ],
      "answer": "0",
      "figure": {
        "kind": "chart",
        "title": [
          "Museum visits — example data",
          "博物館入場人次——示例資料"
        ],
        "unit": [
          "visits",
          "人次"
        ],
        "categories": [
          [
            "North",
            "北館"
          ],
          [
            "East",
            "東館"
          ],
          [
            "West",
            "西館"
          ]
        ],
        "series": [
          [
            "2024",
            "2024年"
          ],
          [
            "2025",
            "2025年"
          ]
        ],
        "values": [
          [
            0,
            20000
          ],
          [
            80000,
            30000
          ],
          [
            100000,
            50000
          ]
        ],
        "scale": 10000,
        "orientation": "v",
        "intervals": 10
      },
      "rule": "orientation",
      "meta": {},
      "requiredReason": true,
      "hint": [
        "Choose one museum and follow its A bar. What should you still read after rotating the chart?",
        "選一個館，跟着它的A棒看。轉向後應該仍讀到甚麼？"
      ],
      "feedback": [
        "North recorded 0 visits in 2024. Its A bar must still show 0 visits after turning. Keep each museum, year and value together.",
        "北館2024年有0人次。轉向後，北館的A棒仍要表示0人次。館名、年份和數值要一一對應。"
      ],
      "id": "p5-bcheck-10",
      "lesson": "p5-buildpaired",
      "objective": "5D1.3"
    }
  ],
  "activity": "activities/p5-bar-charts-iii.html",
  "inquiryTitle": [
    "Investigate: which scale keeps the detail?",
    "探究：哪個刻度保留細節？"
  ],
  "inquiryIntro": [
    "Keep one exact table. Predict which scale will show differences clearly. Make two charts, compare rounding and explain what disappears. Keep your first prediction, then try another dataset.",
    "保留同一準確次數表，預測哪個刻度能清楚顯示差別。製作兩幅圖，比較近似值，解釋哪些細節消失。保留首次預測，再試另一組資料。"
  ]
};window.MathQuizP5BarsData=d;if(new URLSearchParams(location.search).get('path')==='bars')window.MathQuizP5Data=d;})();
