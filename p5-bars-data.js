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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "The same total can come from different splits. Keep the two years separate.",
            "同一總數可以有不同分法，要分開保留兩年資料。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "The same total can come from different splits. Keep the two years separate.",
            "同一總數可以有不同分法，要分開保留兩年資料。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "The same total can come from different splits. Keep the two years separate.",
            "同一總數可以有不同分法，要分開保留兩年資料。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "The same total can come from different splits. Keep the two years separate.",
            "同一總數可以有不同分法，要分開保留兩年資料。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 4,000. Check which group the question asks for.",
            "答案是4,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 1. Check which group the question asks for.",
            "答案是1，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 800,000. Check which group the question asks for.",
            "答案是800,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 3,000. Check which group the question asks for.",
            "答案是3,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 3. Check which group the question asks for.",
            "答案是3，核對題目問哪一組。"
          ],
          "id": "p5-readpaired-easy-3",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "How many 2024 visits were at East?",
            "東館在2024年有多少入場人次？"
          ],
          "answer": "400000",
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
          "rule": "value",
          "meta": {
            "category": 1,
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 400,000. Check which group the question asks for.",
            "答案是400,000，核對題目問哪一組。"
          ],
          "id": "p5-readpaired-normal-1",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        },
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
          "rule": "value",
          "meta": {
            "category": 2,
            "series": 1
          },
          "requiredReason": false,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 4,000. Check which group the question asks for.",
            "答案是4,000，核對題目問哪一組。"
          ],
          "id": "p5-readpaired-normal-2",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "How many intervals long is the 2024 bar at North?",
            "北館在2024年的棒長是多少格？"
          ],
          "answer": "5",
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
          "rule": "intervals",
          "meta": {
            "category": 0,
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 5. Check which group the question asks for.",
            "答案是5，核對題目問哪一組。"
          ],
          "id": "p5-readpaired-normal-3",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        }
      ],
      "difficult": [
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
          "rule": "value",
          "meta": {
            "category": 1,
            "series": 1
          },
          "requiredReason": true,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 800,000. Check which group the question asks for.",
            "答案是800,000，核對題目問哪一組。"
          ],
          "id": "p5-readpaired-difficult-1",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
        },
        {
          "type": "number",
          "prompt": [
            "How many 2024 visits were at West?",
            "西館在2024年有多少入場人次？"
          ],
          "answer": "7000",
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
          "rule": "value",
          "meta": {
            "category": 2,
            "series": 0
          },
          "requiredReason": true,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 7,000. Check which group the question asks for.",
            "答案是7,000，核對題目問哪一組。"
          ],
          "id": "p5-readpaired-difficult-2",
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
          "rule": "intervals",
          "meta": {
            "category": 0,
            "series": 1
          },
          "requiredReason": true,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 3. Check which group the question asks for.",
            "答案是3，核對題目問哪一組。"
          ],
          "id": "p5-readpaired-difficult-3",
          "lesson": "p5-readpaired",
          "objective": "5D1.2"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 1,000. Check which group the question asks for.",
            "答案是1,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 120,000. Check which group the question asks for.",
            "答案是120,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 700,000. Check which group the question asks for.",
            "答案是700,000，核對題目問哪一組。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 40,000. Check which group the question asks for.",
            "答案是40,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 1,200,000. Check which group the question asks for.",
            "答案是1,200,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 5,000. Check which group the question asks for.",
            "答案是5,000，核對題目問哪一組。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 600,000. Check which group the question asks for.",
            "答案是600,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 12,000. Check which group the question asks for.",
            "答案是12,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 20,000. Check which group the question asks for.",
            "答案是20,000，核對題目問哪一組。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Choose the smallest listed step that fits the greatest count in ten intervals.",
            "選可把最大數量放進十格的最小列出刻度。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "Keep 14,500 as the exact count. Plot about 15,000; halfway rounds up.",
            "保留準確數量14,500，圖上約為15,000；剛好一半時向上取。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Choose the smallest listed step that fits the greatest count in ten intervals.",
            "選可把最大數量放進十格的最小列出刻度。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "Keep 76,500 as the exact count. Plot about 77,000; halfway rounds up.",
            "保留準確數量76,500，圖上約為77,000；剛好一半時向上取。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "Keep 245,000 as the exact count. Plot about 250,000; halfway rounds up.",
            "保留準確數量245,000，圖上約為250,000；剛好一半時向上取。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Choose the smallest listed step that fits the greatest count in ten intervals.",
            "選可把最大數量放進十格的最小列出刻度。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "Keep 650,000 as the exact count. Plot about 700,000; halfway rounds up.",
            "保留準確數量650,000，圖上約為700,000；剛好一半時向上取。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 2,500,000. Check which group the question asks for.",
            "答案是2,500,000，核對題目問哪一組。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "Keep 1,495,000 as the exact count. Plot about 1,495,000; halfway rounds up.",
            "保留準確數量1,495,000，圖上約為1,495,000；剛好一半時向上取。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "Keep 1,250,000 as the exact count. Plot about 1,300,000; halfway rounds up.",
            "保留準確數量1,250,000，圖上約為1,300,000；剛好一半時向上取。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Choose the smallest listed step that fits the greatest count in ten intervals.",
            "選可把最大數量放進十格的最小列出刻度。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 0. Check which group the question asks for.",
            "答案是0，核對題目問哪一組。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Rounded bars are approximate. Keep the exact source data too.",
            "近似值棒形只表示約數，也須保留準確來源資料。"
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
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 8. Check which group the question asks for.",
            "答案是8，核對題目問哪一組。"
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
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
          ],
          "id": "p5-buildpaired-easy-3",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
        }
      ],
      "normal": [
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
          "rule": "record",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Rounded bars are approximate. Keep the exact source data too.",
            "近似值棒形只表示約數，也須保留準確來源資料。"
          ],
          "id": "p5-buildpaired-normal-1",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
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
          "rule": "intervals",
          "meta": {
            "category": 1,
            "series": 0
          },
          "requiredReason": false,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 8. Check which group the question asks for.",
            "答案是8，核對題目問哪一組。"
          ],
          "id": "p5-buildpaired-normal-2",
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
          "rule": "orientation",
          "meta": {},
          "requiredReason": false,
          "hint": [
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
          ],
          "id": "p5-buildpaired-normal-3",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
        }
      ],
      "difficult": [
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
          "rule": "record",
          "meta": {},
          "requiredReason": true,
          "hint": [
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Rounded bars are approximate. Keep the exact source data too.",
            "近似值棒形只表示約數，也須保留準確來源資料。"
          ],
          "id": "p5-buildpaired-difficult-1",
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
          "rule": "intervals",
          "meta": {
            "category": 1,
            "series": 1
          },
          "requiredReason": true,
          "hint": [
            "Read the key. Count intervals from zero.",
            "看圖例，從零起數格。"
          ],
          "feedback": [
            "The result is 8. Check which group the question asks for.",
            "答案是8，核對題目問哪一組。"
          ],
          "id": "p5-buildpaired-difficult-2",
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
          "rule": "orientation",
          "meta": {},
          "requiredReason": true,
          "hint": [
            "Check the key, category and scale.",
            "核對圖例、類別及刻度。"
          ],
          "feedback": [
            "Use the same zero and scale to compare the two series.",
            "兩組資料由同一個零點起，用相同刻度比較。"
          ],
          "id": "p5-buildpaired-difficult-3",
          "lesson": "p5-buildpaired",
          "objective": "5D1.3"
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
        "Check the key, category and scale.",
        "核對圖例、類別及刻度。"
      ],
      "feedback": [
        "The same total can come from different splits. Keep the two years separate.",
        "同一總數可以有不同分法，要分開保留兩年資料。"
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
        "Check the key, category and scale.",
        "核對圖例、類別及刻度。"
      ],
      "feedback": [
        "Use the same zero and scale to compare the two series.",
        "兩組資料由同一個零點起，用相同刻度比較。"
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
        "Read the key. Count intervals from zero.",
        "看圖例，從零起數格。"
      ],
      "feedback": [
        "The result is 200,000. Check the series and scale.",
        "答案是200,000，核對組別及刻度。"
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
        "Read the key. Count intervals from zero.",
        "看圖例，從零起數格。"
      ],
      "feedback": [
        "The result is 8. Check the series and scale.",
        "答案是8，核對組別及刻度。"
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
        "Read the key. Count intervals from zero.",
        "看圖例，從零起數格。"
      ],
      "feedback": [
        "The result is 3,000. Check the series and scale.",
        "答案是3,000，核對組別及刻度。"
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
        "Read the key. Count intervals from zero.",
        "看圖例，從零起數格。"
      ],
      "feedback": [
        "The result is 1,800,000. Check the series and scale.",
        "答案是1,800,000，核對組別及刻度。"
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
        "Read the key. Count intervals from zero.",
        "看圖例，從零起數格。"
      ],
      "feedback": [
        "Keep 1,750,000 as the exact count. Plot about 1,800,000; halfway rounds up.",
        "保留準確數量1,750,000，圖上約為1,800,000；剛好一半時向上取。"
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
        "Check the key, category and scale.",
        "核對圖例、類別及刻度。"
      ],
      "feedback": [
        "Choose the smallest listed step that fits the greatest count in ten intervals.",
        "選可把最大數量放進十格的最小列出刻度。"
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
        "Read the key. Count intervals from zero.",
        "看圖例，從零起數格。"
      ],
      "feedback": [
        "The result is 2. Check the series and scale.",
        "答案是2，核對組別及刻度。"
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
        "Check the key, category and scale.",
        "核對圖例、類別及刻度。"
      ],
      "feedback": [
        "Use the same zero and scale to compare the two series.",
        "兩組資料由同一個零點起，用相同刻度比較。"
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
