window.MathQuizP6StatisticsData={
  "path": "statistics",
  "title": [
    "Choose and question charts",
    "選擇與判讀統計圖"
  ],
  "activity": "activities/p6-statistics.html",
  "usefulFirst": [
    {
      "page": "p6-learn.html",
      "path": "linegraphs",
      "label": [
        "Line graphs",
        "折線圖"
      ]
    },
    {
      "page": "p6-learn.html",
      "path": "piecharts",
      "label": [
        "Pie charts",
        "圓形圖"
      ]
    }
  ],
  "inquiryTitle": [
    "Investigate: can a scale change the story?",
    "探究：刻度會改變觀感嗎？"
  ],
  "inquiryIntro": [
    "Predict. Keep the data fixed and change the scale. Record the effect and check a new example.",
    "先預測，保持數據不變，改變刻度，記錄效果，再核對新例子。"
  ],
  "inquiryLesson": "p6-chartscales",
  "lessons": [
    {
      "id": "p6-chartpurpose",
      "title": [
        "Choose for a purpose",
        "按目的選圖"
      ],
      "teach": [
        [
          "Start with the question and the data. More than one chart may work.",
          "先看問題和數據，有時不只一種圖適合。"
        ]
      ],
      "practical": [
        "Use the table and a question to make a chart. Explain your choice.",
        "按表格及問題製圖，解釋選擇。"
      ],
      "model": 0,
      "together": [
        {
          "id": "p6-chartpurpose-together-1",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 4, 6, 10. Does the display keep every count and its unit?",
            "把標籤與人數4、6、10逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 1 · one choice each",
                  "學生組別例子1・每人選一項"
                ],
                "labels": [
                  [
                    "Reading",
                    "閱讀"
                  ],
                  [
                    "Drawing",
                    "繪畫"
                  ],
                  [
                    "Games",
                    "遊戲"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  4,
                  6,
                  10
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 10,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "purpose-category",
          "prompt": [
            "Show how many pupils chose each option. Which plan is suitable?",
            "要顯示各選項的人數，哪個方案合適？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Bars with a pupil-number axis",
                "有標示人數軸的棒形圖"
              ]
            ],
            [
              "x",
              [
                "A chart without labels",
                "沒有標籤的圖"
              ]
            ],
            [
              "y",
              [
                "Change the values to make a nicer shape",
                "改變數值，讓形狀更好看"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "4 + 6 + 10 = 20 pupils. Bars with a pupil-number axis",
            "4 + 6 + 10 = 20人。有標示人數軸的棒形圖"
          ]
        },
        {
          "id": "p6-chartpurpose-together-2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 2",
                  "水樣本例子2"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  11,
                  13,
                  12,
                  15
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "purpose-time",
          "prompt": [
            "Show how temperature changes over time. Which plan is suitable?",
            "要顯示溫度隨時間的變化，哪個方案合適？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "A chart without labels",
                "沒有標籤的圖"
              ]
            ],
            [
              "y",
              [
                "Change the values to make a nicer shape",
                "改變數值，讓形狀更好看"
              ]
            ],
            [
              "yes",
              [
                "A line graph with correctly spaced times",
                "時間間距正確的折線圖"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "15 − 11 = 4°C. A line graph with correctly spaced times",
            "15 − 11 = 4°C。時間間距正確的折線圖"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-chartpurpose-easy-1",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 8, 10, 14. Does the display keep every count and its unit?",
            "把標籤與人數8、10、14逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 3 · one choice each",
                  "學生組別例子3・每人選一項"
                ],
                "labels": [
                  [
                    "Apples",
                    "蘋果"
                  ],
                  [
                    "Pears",
                    "梨"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  8,
                  10,
                  14
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "purpose-whole",
          "prompt": [
            "Show each choice as a share of this group. Which plan is suitable?",
            "要顯示各選項佔這組的比例，哪個方案合適？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "y",
              [
                "Change the values to make a nicer shape",
                "改變數值，讓形狀更好看"
              ]
            ],
            [
              "yes",
              [
                "A pie labelled with the whole and shares",
                "標明整體及比例的圓形圖"
              ]
            ],
            [
              "x",
              [
                "A chart without labels",
                "沒有標籤的圖"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "8 + 10 + 14 = 32 pupils. A pie labelled with the whole and shares",
            "8 + 10 + 14 = 32人。標明整體及比例的圓形圖"
          ]
        },
        {
          "id": "p6-chartpurpose-easy-2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 10, 12, 16. Does the display keep every count and its unit?",
            "把標籤與人數10、12、16逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 4 · one choice each",
                  "學生組別例子4・每人選一項"
                ],
                "labels": [
                  [
                    "Chess",
                    "棋類"
                  ],
                  [
                    "Puzzles",
                    "砌圖"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  10,
                  12,
                  16
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "purpose-category",
          "prompt": [
            "Show how many pupils chose each option. Which plan is suitable?",
            "要顯示各選項的人數，哪個方案合適？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Bars with a pupil-number axis",
                "有標示人數軸的棒形圖"
              ]
            ],
            [
              "x",
              [
                "A chart without labels",
                "沒有標籤的圖"
              ]
            ],
            [
              "y",
              [
                "Change the values to make a nicer shape",
                "改變數值，讓形狀更好看"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "10 + 12 + 16 = 38 pupils. Bars with a pupil-number axis",
            "10 + 12 + 16 = 38人。有標示人數軸的棒形圖"
          ]
        },
        {
          "id": "p6-chartpurpose-easy-3",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 5",
                  "水樣本例子5"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  14,
                  16,
                  15,
                  18
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "purpose-time",
          "prompt": [
            "Show how temperature changes over time. Which plan is suitable?",
            "要顯示溫度隨時間的變化，哪個方案合適？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "A chart without labels",
                "沒有標籤的圖"
              ]
            ],
            [
              "y",
              [
                "Change the values to make a nicer shape",
                "改變數值，讓形狀更好看"
              ]
            ],
            [
              "yes",
              [
                "A line graph with correctly spaced times",
                "時間間距正確的折線圖"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "18 − 14 = 4°C. A line graph with correctly spaced times",
            "18 − 14 = 4°C。時間間距正確的折線圖"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-chartpurpose-normal-1-s2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 14, 16, 20. Does the display keep every count and its unit?",
            "把標籤與人數14、16、20逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 6 · one choice each",
                  "學生組別例子6・每人選一項"
                ],
                "labels": [
                  [
                    "Music",
                    "音樂"
                  ],
                  [
                    "Art",
                    "美術"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  14,
                  16,
                  20
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Which label belongs on the Music sector of a pie chart?",
            "圓形圖的音樂部分應標示甚麼？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "14%",
                "14%"
              ]
            ],
            [
              "b",
              [
                "28%",
                "28%"
              ]
            ],
            [
              "c",
              [
                "40%",
                "40%"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "There are 50 pupils. Music takes 14 out of 50, or 28%.",
            "共有 50 人，音樂佔 50 人中的 14 人，即 28%。"
          ]
        },
        {
          "id": "p6-chartpurpose-normal-2-s2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 16, 18, 22. Does the display keep every count and its unit?",
            "把標籤與人數16、18、22逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 7 · one choice each",
                  "學生組別例子7・每人選一項"
                ],
                "labels": [
                  [
                    "Red",
                    "紅色"
                  ],
                  [
                    "Blue",
                    "藍色"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  16,
                  18,
                  22
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Which bar scale shows every count exactly on a tick and includes zero?",
            "哪個棒形圖刻度從零開始，並讓每個人數都落在刻度上？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "0–24, step 2",
                "0 至 24，每格 2"
              ]
            ],
            [
              "b",
              [
                "0–20, step 2",
                "0 至 20，每格 2"
              ]
            ],
            [
              "c",
              [
                "0–25, step 5",
                "0 至 25，每格 5"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "16, 18 and 22 are even. The scale must reach 22.",
            "16、18 和 22 都是雙數，刻度須達到 22。"
          ]
        },
        {
          "id": "p6-chartpurpose-normal-3-s2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 8",
                  "水樣本例子8"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  17,
                  19,
                  18,
                  21
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "On a time axis, 1 cm means 1 minute. How far apart should the last two points be horizontally?",
            "橫軸每厘米代表 1 分鐘。最後兩點的水平距離應是多少？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "2 cm",
                "2 厘米"
              ]
            ],
            [
              "b",
              [
                "5 cm",
                "5 厘米"
              ]
            ],
            [
              "c",
              [
                "3 cm",
                "3 厘米"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "The last readings are at 5 and 8 minutes. Their gap is 3 minutes.",
            "最後兩次在第 5 和第 8 分鐘，相隔 3 分鐘。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-chartpurpose-difficult-1-s2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 20, 22, 26. Does the display keep every count and its unit?",
            "把標籤與人數20、22、26逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 9 · one choice each",
                  "學生組別例子9・每人選一項"
                ],
                "labels": [
                  [
                    "Park",
                    "公園"
                  ],
                  [
                    "Museum",
                    "博物館"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  20,
                  22,
                  26
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "A pie chart leaves out Other. What must change if it is to show the whole group?",
            "圓形圖漏了「其他」。要表示全組，應怎樣修正？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "Use 42 as the whole",
                "以 42 人為整體"
              ]
            ],
            [
              "b",
              [
                "Include all 68 pupils",
                "包括全部 68 人"
              ]
            ],
            [
              "c",
              [
                "Split Other equally",
                "平分「其他」"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "20 + 22 counts just two choices. The other 26 pupils belong in the whole too.",
            "20 加 22 只計兩項，還要包括選「其他」的 26 人。"
          ]
        },
        {
          "id": "p6-chartpurpose-difficult-2-s2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 22, 24, 28. Does the display keep every count and its unit?",
            "把標籤與人數22、24、28逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 10 · one choice each",
                  "學生組別例子10・每人選一項"
                ],
                "labels": [
                  [
                    "Cats",
                    "貓"
                  ],
                  [
                    "Dogs",
                    "狗"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  22,
                  24,
                  28
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "We want to compare Cats with Dogs. Why prefer bars to joining the three counts with a line?",
            "要比較貓和狗的人數，為甚麼用棒形圖比把三個人數連線更合適？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "The choices are separate groups",
                "各選項是獨立類別"
              ]
            ],
            [
              "b",
              [
                "The counts are even",
                "人數都是雙數"
              ]
            ],
            [
              "c",
              [
                "The total is above 50",
                "總數超過 50"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "Bar heights compare 22 and 24 directly. The choices are not successive times.",
            "棒高可直接比較 22 和 24。各選項並非先後的時間。"
          ]
        },
        {
          "id": "p6-chartpurpose-difficult-3-s2",
          "lesson": "p6-chartpurpose",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 11",
                  "水樣本例子11"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  20,
                  22,
                  21,
                  24
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "The four readings are drawn at equal horizontal gaps. Which part of the time axis needs fixing?",
            "四次讀數在橫軸上等距排列。時間軸應怎樣修正？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "Make the last gap shortest",
                "最後一段最短"
              ]
            ],
            [
              "b",
              [
                "Keep all gaps equal",
                "全部保持等距"
              ]
            ],
            [
              "c",
              [
                "Make the first gap shortest",
                "第一段最短"
              ]
            ]
          ],
          "sourceOnly": true,
          "feedback": [
            "The gaps are 2, 3 and 3 minutes. Equal spacing misrepresents elapsed time.",
            "間距為 2、3、3 分鐘。等距會歪曲所經時間。"
          ]
        }
      ]
    },
    {
      "id": "p6-chartalternatives",
      "title": [
        "Explain another choice",
        "解釋另一選擇"
      ],
      "teach": [
        [
          "Explain what your chart makes easy to compare.",
          "說明你的圖方便比較甚麼。"
        ]
      ],
      "practical": [
        "Present the same data in another suitable way. Compare what is clearer.",
        "用另一合適方法呈現相同數據，比較哪方面較清楚。"
      ],
      "model": 1,
      "together": [
        {
          "id": "p6-chartalternatives-together-1",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 4, 6, 10. Does the display keep every count and its unit?",
            "把標籤與人數4、6、10逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 1 · one choice each",
                  "學生組別例子1・每人選一項"
                ],
                "labels": [
                  [
                    "Reading",
                    "閱讀"
                  ],
                  [
                    "Drawing",
                    "繪畫"
                  ],
                  [
                    "Games",
                    "遊戲"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  4,
                  6,
                  10
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 10,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "alternative",
          "prompt": [
            "Which explanation supports another valid display?",
            "哪個解釋支持另一個合適的呈現方法？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "A pictogram can compare these counts if its key is clear.",
                "圖例清楚的象形圖也可以比較這些數量。"
              ]
            ],
            [
              "x",
              [
                "Only one chart type is ever correct.",
                "任何情況都只有一種圖正確。"
              ]
            ],
            [
              "y",
              [
                "A different chart must use different data.",
                "換圖就必須換數據。"
              ]
            ]
          ],
          "feedback": [
            "4 + 6 + 10 = 20 pupils. A pictogram can compare these counts if its key is clear.",
            "4 + 6 + 10 = 20人。圖例清楚的象形圖也可以比較這些數量。"
          ]
        },
        {
          "id": "p6-chartalternatives-together-2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 2",
                  "水樣本例子2"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  11,
                  13,
                  12,
                  15
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "alternative",
          "prompt": [
            "Which explanation supports another valid display?",
            "哪個解釋支持另一個合適的呈現方法？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "Only one chart type is ever correct.",
                "任何情況都只有一種圖正確。"
              ]
            ],
            [
              "y",
              [
                "A different chart must use different data.",
                "換圖就必須換數據。"
              ]
            ],
            [
              "yes",
              [
                "Bars can compare the observed temperatures; a line makes the time pattern easier to follow.",
                "棒形圖可比較觀測到的溫度，折線圖則較易看出時間變化。"
              ]
            ]
          ],
          "feedback": [
            "15 − 11 = 4°C. Bars can compare the observed temperatures; a line makes the time pattern easier to follow.",
            "15 − 11 = 4°C。棒形圖可比較觀測到的溫度，折線圖則較易看出時間變化。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-chartalternatives-easy-1",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 8, 10, 14. Does the display keep every count and its unit?",
            "把標籤與人數8、10、14逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 3 · one choice each",
                  "學生組別例子3・每人選一項"
                ],
                "labels": [
                  [
                    "Apples",
                    "蘋果"
                  ],
                  [
                    "Pears",
                    "梨"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  8,
                  10,
                  14
                ],
                "whole": true
              },
              "type": "pie",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "alternative",
          "prompt": [
            "Which explanation supports another valid display?",
            "哪個解釋支持另一個合適的呈現方法？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "y",
              [
                "A different chart must use different data.",
                "換圖就必須換數據。"
              ]
            ],
            [
              "yes",
              [
                "Bars can also compare the counts behind these shares.",
                "棒形圖也可比較這些比例所代表的人數。"
              ]
            ],
            [
              "x",
              [
                "Only one chart type is ever correct.",
                "任何情況都只有一種圖正確。"
              ]
            ]
          ],
          "feedback": [
            "8 + 10 + 14 = 32 pupils. Bars can also compare the counts behind these shares.",
            "8 + 10 + 14 = 32人。棒形圖也可比較這些比例所代表的人數。"
          ]
        },
        {
          "id": "p6-chartalternatives-easy-2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 10, 12, 16. Does the display keep every count and its unit?",
            "把標籤與人數10、12、16逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 4 · one choice each",
                  "學生組別例子4・每人選一項"
                ],
                "labels": [
                  [
                    "Chess",
                    "棋類"
                  ],
                  [
                    "Puzzles",
                    "砌圖"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  10,
                  12,
                  16
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "alternative",
          "prompt": [
            "Which explanation supports another valid display?",
            "哪個解釋支持另一個合適的呈現方法？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "A pictogram can compare these counts if its key is clear.",
                "圖例清楚的象形圖也可以比較這些數量。"
              ]
            ],
            [
              "x",
              [
                "Only one chart type is ever correct.",
                "任何情況都只有一種圖正確。"
              ]
            ],
            [
              "y",
              [
                "A different chart must use different data.",
                "換圖就必須換數據。"
              ]
            ]
          ],
          "feedback": [
            "10 + 12 + 16 = 38 pupils. A pictogram can compare these counts if its key is clear.",
            "10 + 12 + 16 = 38人。圖例清楚的象形圖也可以比較這些數量。"
          ]
        },
        {
          "id": "p6-chartalternatives-easy-3",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 5",
                  "水樣本例子5"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  14,
                  16,
                  15,
                  18
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "alternative",
          "prompt": [
            "Which explanation supports another valid display?",
            "哪個解釋支持另一個合適的呈現方法？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "Only one chart type is ever correct.",
                "任何情況都只有一種圖正確。"
              ]
            ],
            [
              "y",
              [
                "A different chart must use different data.",
                "換圖就必須換數據。"
              ]
            ],
            [
              "yes",
              [
                "Bars can compare the observed temperatures; a line makes the time pattern easier to follow.",
                "棒形圖可比較觀測到的溫度，折線圖則較易看出時間變化。"
              ]
            ]
          ],
          "feedback": [
            "18 − 14 = 4°C. Bars can compare the observed temperatures; a line makes the time pattern easier to follow.",
            "18 − 14 = 4°C。棒形圖可比較觀測到的溫度，折線圖則較易看出時間變化。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-chartalternatives-normal-1-s2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 14, 16, 20. Does the display keep every count and its unit?",
            "把標籤與人數14、16、20逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 6 · one choice each",
                  "學生組別例子6・每人選一項"
                ],
                "labels": [
                  [
                    "Music",
                    "音樂"
                  ],
                  [
                    "Art",
                    "美術"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  14,
                  16,
                  20
                ],
                "whole": true
              },
              "type": "pie",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Redraw the pie as a pictogram. Each symbol means two pupils. How many symbols show Art?",
            "把圓形圖改畫成象形圖，每個符號代表兩人。美術要畫多少個符號？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "8",
                "8"
              ]
            ],
            [
              "b",
              [
                "16",
                "16"
              ]
            ],
            [
              "c",
              [
                "10",
                "10"
              ]
            ]
          ],
          "feedback": [
            "Art has 16 pupils. Each pair needs one symbol.",
            "美術有 16 人，每兩人用一個符號。"
          ]
        },
        {
          "id": "p6-chartalternatives-normal-2-s2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 16, 18, 22. Does the display keep every count and its unit?",
            "把標籤與人數16、18、22逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 7 · one choice each",
                  "學生組別例子7・每人選一項"
                ],
                "labels": [
                  [
                    "Red",
                    "紅色"
                  ],
                  [
                    "Blue",
                    "藍色"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  16,
                  18,
                  22
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Redraw these bars as a pie. Which fraction is Blue?",
            "把棒形圖改為圓形圖。藍色佔整體幾分之幾？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "18/100",
                "18/100"
              ]
            ],
            [
              "b",
              [
                "18/38",
                "18/38"
              ]
            ],
            [
              "c",
              [
                "18/56",
                "18/56"
              ]
            ]
          ],
          "feedback": [
            "The whole is 16 + 18 + 22 = 56. Blue accounts for 18.",
            "整體為 16 + 18 + 22 = 56 人，其中 18 人選藍色。"
          ]
        },
        {
          "id": "p6-chartalternatives-normal-3-s2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 8",
                  "水樣本例子8"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  17,
                  19,
                  18,
                  21
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Copy the line graph into a table. Which entry belongs at 5 minutes?",
            "把折線圖抄成表格。第 5 分鐘應填甚麼？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "19°C",
                "19°C"
              ]
            ],
            [
              "b",
              [
                "18°C",
                "18°C"
              ]
            ],
            [
              "c",
              [
                "21°C",
                "21°C"
              ]
            ]
          ],
          "feedback": [
            "The third reading is 18°C. The third time is 5 minutes.",
            "第三次讀數是 18°C，時間為第 5 分鐘。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-chartalternatives-difficult-1-s2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 20, 22, 26. Does the display keep every count and its unit?",
            "把標籤與人數20、22、26逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 9 · one choice each",
                  "學生組別例子9・每人選一項"
                ],
                "labels": [
                  [
                    "Park",
                    "公園"
                  ],
                  [
                    "Museum",
                    "博物館"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  20,
                  22,
                  26
                ],
                "whole": true
              },
              "type": "pie",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "A poster replaces the pie with 10 Park symbols, 11 Museum symbols and 13 Other symbols. Which key preserves the data?",
            "海報改用 10 個公園符號、11 個博物館符號和 13 個其他符號。哪個圖例能保留原數據？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "1 pupil",
                "1 人"
              ]
            ],
            [
              "b",
              [
                "2 pupils",
                "2 人"
              ]
            ],
            [
              "c",
              [
                "4 pupils",
                "4 人"
              ]
            ]
          ],
          "feedback": [
            "20 divided by 10 gives 2. The same key also gives 22 and 26.",
            "20 除以 10 得 2，同一圖例也得出 22 和 26。"
          ]
        },
        {
          "id": "p6-chartalternatives-difficult-2-s2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Match the labels to the counts 22, 24, 28. Does the display keep every count and its unit?",
            "把標籤與人數22、24、28逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 10 · one choice each",
                  "學生組別例子10・每人選一項"
                ],
                "labels": [
                  [
                    "Cats",
                    "貓"
                  ],
                  [
                    "Dogs",
                    "狗"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  22,
                  24,
                  28
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Can a pictogram use one symbol per four pupils with whole symbols only?",
            "每個符號代表 4 人，只用完整符號能準確畫圖嗎？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "Yes, all counts are even",
                "能，人數都是雙數"
              ]
            ],
            [
              "b",
              [
                "Yes, round Cats to 24",
                "能，把貓改為 24 人"
              ]
            ],
            [
              "c",
              [
                "No, Cats needs half a symbol too",
                "不能，貓還需要半個符號"
              ]
            ]
          ],
          "feedback": [
            "22 pupils need five and a half symbols. Rounding would change the data.",
            "22 人要用五個半符號，湊整會改變數據。"
          ]
        },
        {
          "id": "p6-chartalternatives-difficult-3-s2",
          "lesson": "p6-chartalternatives",
          "objective": "6D4.1",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 11",
                  "水樣本例子11"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  20,
                  22,
                  21,
                  24
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "A table keeps only the first and last readings. What can the full graph show that this table cannot?",
            "表格只保留首次和最後讀數。完整折線圖還能顯示甚麼？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "A dip between readings",
                "中途曾有讀數下降"
              ]
            ],
            [
              "b",
              [
                "The final temperature",
                "最後溫度"
              ]
            ],
            [
              "c",
              [
                "The total time",
                "總時間"
              ]
            ]
          ],
          "feedback": [
            "The reading drops from 22°C to 21°C before rising to 24°C. The endpoints hide this.",
            "讀數由 22°C 降至 21°C，再升至 24°C。只看首尾會漏掉這一點。"
          ]
        }
      ]
    },
    {
      "id": "p6-chartscales",
      "title": [
        "Compare chart scales",
        "比較圖表刻度"
      ],
      "teach": [
        [
          "Read the scale. A steeper-looking line can show the same change.",
          "讀清刻度，看來較陡的線可以表示相同變化。"
        ]
      ],
      "practical": [
        "Draw the same observations with two labelled ranges. Explain the effect.",
        "用兩個有標示的範圍繪出相同觀測，解釋觀感的變化。"
      ],
      "model": 2,
      "together": [
        {
          "id": "p6-chartscales-together-1",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 1",
                  "水樣本例子1"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  10,
                  12,
                  11,
                  14
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 1",
                  "水樣本例子1"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  10,
                  12,
                  11,
                  14
                ],
                "whole": false
              },
              "type": "line",
              "min": 10,
              "max": 15,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "change",
          "type": "value",
          "answer": "4",
          "unitLabel": [
            "°C",
            "°C"
          ],
          "prompt": [
            "What is the temperature rise from the first to last observation?",
            "由首次至最後一次觀測，溫度上升多少？"
          ],
          "feedback": [
            "14 − 10 = 4°C. Both scales give this same rise.",
            "14 − 10 = 4°C。兩種刻度得出的升幅相同。"
          ]
        },
        {
          "id": "p6-chartscales-together-2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 2",
                  "水樣本例子2"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  11,
                  13,
                  12,
                  15
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 2",
                  "水樣本例子2"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  11,
                  13,
                  12,
                  15
                ],
                "whole": false
              },
              "type": "line",
              "min": 11,
              "max": 16,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "same-data",
          "prompt": [
            "Does the second scale change the recorded values?",
            "第二個刻度會改變記錄的數值嗎？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "Yes. The temperature really rose faster.",
                "會，溫度真的上升得較快。"
              ]
            ],
            [
              "y",
              [
                "Yes. There are more observations now.",
                "會，現在觀測次數較多。"
              ]
            ],
            [
              "yes",
              [
                "No. Read the labels: the observations are unchanged.",
                "不會。讀清標籤，觀測數值不變。"
              ]
            ]
          ],
          "feedback": [
            "15 − 11 = 4°C. Both scales give this same rise.",
            "15 − 11 = 4°C。兩種刻度得出的升幅相同。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-chartscales-easy-1",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 3",
                  "水樣本例子3"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  12,
                  14,
                  13,
                  16
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 3",
                  "水樣本例子3"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  12,
                  14,
                  13,
                  16
                ],
                "whole": false
              },
              "type": "line",
              "min": 12,
              "max": 17,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "change",
          "type": "value",
          "answer": "4",
          "unitLabel": [
            "°C",
            "°C"
          ],
          "prompt": [
            "What is the temperature rise from the first to last observation?",
            "由首次至最後一次觀測，溫度上升多少？"
          ],
          "feedback": [
            "16 − 12 = 4°C. Both scales give this same rise.",
            "16 − 12 = 4°C。兩種刻度得出的升幅相同。"
          ]
        },
        {
          "id": "p6-chartscales-easy-2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 4",
                  "水樣本例子4"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  13,
                  15,
                  14,
                  17
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 4",
                  "水樣本例子4"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  13,
                  15,
                  14,
                  17
                ],
                "whole": false
              },
              "type": "line",
              "min": 13,
              "max": 18,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "same-data",
          "prompt": [
            "Does the second scale change the recorded values?",
            "第二個刻度會改變記錄的數值嗎？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "No. Read the labels: the observations are unchanged.",
                "不會。讀清標籤，觀測數值不變。"
              ]
            ],
            [
              "x",
              [
                "Yes. The temperature really rose faster.",
                "會，溫度真的上升得較快。"
              ]
            ],
            [
              "y",
              [
                "Yes. There are more observations now.",
                "會，現在觀測次數較多。"
              ]
            ]
          ],
          "feedback": [
            "17 − 13 = 4°C. Both scales give this same rise.",
            "17 − 13 = 4°C。兩種刻度得出的升幅相同。"
          ]
        },
        {
          "id": "p6-chartscales-easy-3",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 5",
                  "水樣本例子5"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  14,
                  16,
                  15,
                  18
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 5",
                  "水樣本例子5"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  14,
                  16,
                  15,
                  18
                ],
                "whole": false
              },
              "type": "line",
              "min": 14,
              "max": 19,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "change",
          "type": "value",
          "answer": "4",
          "unitLabel": [
            "°C",
            "°C"
          ],
          "prompt": [
            "What is the temperature rise from the first to last observation?",
            "由首次至最後一次觀測，溫度上升多少？"
          ],
          "feedback": [
            "18 − 14 = 4°C. Both scales give this same rise.",
            "18 − 14 = 4°C。兩種刻度得出的升幅相同。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-chartscales-normal-1-s2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 6",
                  "水樣本例子6"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  15,
                  17,
                  16,
                  19
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 6",
                  "水樣本例子6"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  15,
                  17,
                  16,
                  19
                ],
                "whole": false
              },
              "type": "line",
              "min": 15,
              "max": 20,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Which graph lets you count a 1°C drop as one vertical grid interval?",
            "哪幅圖上，下降 1°C 剛好是縱軸一格？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "First",
                "第一幅"
              ]
            ],
            [
              "b",
              [
                "Second",
                "第二幅"
              ]
            ],
            [
              "c",
              [
                "Both",
                "兩幅都是"
              ]
            ]
          ],
          "feedback": [
            "The first grid uses 10°C intervals. The second uses 1°C intervals.",
            "第一幅每格 10°C，第二幅每格 1°C。"
          ]
        },
        {
          "id": "p6-chartscales-normal-2-s2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 7",
                  "水樣本例子7"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  16,
                  18,
                  17,
                  20
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 7",
                  "水樣本例子7"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  16,
                  18,
                  17,
                  20
                ],
                "whole": false
              },
              "type": "line",
              "min": 16,
              "max": 21,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "interpret",
          "type": "choice",
          "answer": "a",
          "prompt": [
            "From minute 2 to minute 5, how far does the temperature fall?",
            "由第 2 至第 5 分鐘，溫度下降多少？"
          ],
          "feedback": [
            "The readings are 18°C and 17°C. The time gap is 3 minutes, not the temperature drop.",
            "讀數為 18°C 和 17°C。3 分鐘是時間差。"
          ],
          "options": [
            [
              "a",
              [
                "1°C",
                "1°C"
              ]
            ],
            [
              "b",
              [
                "3°C",
                "3°C"
              ]
            ],
            [
              "c",
              [
                "4°C",
                "4°C"
              ]
            ]
          ]
        },
        {
          "id": "p6-chartscales-normal-3-s2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 8",
                  "水樣本例子8"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  17,
                  19,
                  18,
                  21
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 8",
                  "水樣本例子8"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  17,
                  19,
                  18,
                  21
                ],
                "whole": false
              },
              "type": "line",
              "min": 17,
              "max": 22,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "How many vertical grid intervals separate the first and last readings on the second graph?",
            "第二幅圖的首次和最後讀數在縱軸相差多少格？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "2",
                "2"
              ]
            ],
            [
              "b",
              [
                "8",
                "8"
              ]
            ],
            [
              "c",
              [
                "4",
                "4"
              ]
            ]
          ],
          "feedback": [
            "21 minus 17 gives 4°C. Each interval represents 1°C.",
            "21 減 17 得 4°C，每格代表 1°C。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-chartscales-difficult-1-s2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 9",
                  "水樣本例子9"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  18,
                  20,
                  19,
                  22
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 9",
                  "水樣本例子9"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  18,
                  20,
                  19,
                  22
                ],
                "whole": false
              },
              "type": "line",
              "min": 18,
              "max": 23,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "interpret",
          "type": "choice",
          "answer": "c",
          "prompt": [
            "The second graph looks steeper. Which comparison tests whether the water warmed more overall?",
            "第二幅圖看來更陡。怎樣比較兩圖的整體升溫幅度？"
          ],
          "feedback": [
            "Both rise from 18°C to 22°C. Changing the axis changes the appearance only.",
            "兩圖都由 18°C 升至 22°C。改變刻度只改變外觀。"
          ],
          "options": [
            [
              "a",
              [
                "Compare line lengths",
                "比較線段長度"
              ]
            ],
            [
              "b",
              [
                "Compare the number of grid lines",
                "比較格線數目"
              ]
            ],
            [
              "c",
              [
                "Subtract start from end in °C",
                "用末溫減初溫"
              ]
            ]
          ]
        },
        {
          "id": "p6-chartscales-difficult-2-s2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 10",
                  "水樣本例子10"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  19,
                  21,
                  20,
                  23
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 10",
                  "水樣本例子10"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  19,
                  21,
                  20,
                  23
                ],
                "whole": false
              },
              "type": "line",
              "min": 19,
              "max": 24,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Someone calls the first reading zero because it sits on the bottom of the second plot. What does that edge mean?",
            "有人說第二幅圖首點在底部，所以初溫為零。底線其實代表甚麼？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "19°C, the axis minimum",
                "19°C，縱軸起點"
              ]
            ],
            [
              "b",
              [
                "0°C, as on every graph",
                "每幅圖都是 0°C"
              ]
            ],
            [
              "c",
              [
                "24°C, the axis maximum",
                "24°C，縱軸上限"
              ]
            ]
          ],
          "feedback": [
            "The lower label is 19°C. The first graph confirms the same reading.",
            "底線標示 19°C，第一幅圖也顯示相同讀數。"
          ]
        },
        {
          "id": "p6-chartscales-difficult-3-s2",
          "lesson": "p6-chartscales",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 11",
                  "水樣本例子11"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  20,
                  22,
                  21,
                  24
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 40,
              "tick": 10,
              "key": 2
            },
            {
              "data": {
                "title": [
                  "Example water sample 11",
                  "水樣本例子11"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  20,
                  22,
                  21,
                  24
                ],
                "whole": false
              },
              "type": "line",
              "min": 20,
              "max": 25,
              "tick": 1,
              "key": 2
            }
          ],
          "operation": "interpret",
          "type": "choice",
          "answer": "b",
          "prompt": [
            "Which two intervals have the same average rise per minute despite different total rises?",
            "哪兩段時間的總升幅不同，但每分鐘平均升幅相同？"
          ],
          "feedback": [
            "The first rise is 2°C in 2 minutes. The last is 3°C in 3 minutes. Both average 1°C per minute.",
            "首段 2 分鐘升 2°C，末段 3 分鐘升 3°C，平均每分鐘都升 1°C。"
          ],
          "options": [
            [
              "a",
              [
                "0–2 and 2–5",
                "0 至 2 和 2 至 5"
              ]
            ],
            [
              "b",
              [
                "0–2 and 5–8",
                "0 至 2 和 5 至 8"
              ]
            ],
            [
              "c",
              [
                "2–5 and 5–8",
                "2 至 5 和 5 至 8"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "p6-chartrepair",
      "title": [
        "Repair a misleading chart",
        "修正誤導的圖表"
      ],
      "teach": [
        [
          "Keep the raw values. Repair the labels, key or scale.",
          "保留原始數值，修正標籤、圖例或刻度。"
        ]
      ],
      "practical": [
        "Repair a supplied chart without changing its data. Keep both versions.",
        "修正所給圖表，數據不變，保留兩個版本。"
      ],
      "model": 3,
      "together": [
        {
          "id": "p6-chartrepair-together-1",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 4, 6, 10. Does the display keep every count and its unit?",
            "把標籤與人數4、6、10逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 1 · one choice each",
                  "學生組別例子1・每人選一項"
                ],
                "labels": [
                  [
                    "Reading",
                    "閱讀"
                  ],
                  [
                    "Drawing",
                    "繪畫"
                  ],
                  [
                    "Games",
                    "遊戲"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  4,
                  6,
                  10
                ],
                "whole": true
              },
              "type": "bar",
              "min": 2,
              "max": 14,
              "tick": 2,
              "key": 2
            }
          ],
          "operation": "repair-baseline",
          "prompt": [
            "Which repair keeps the data and makes the display clearer?",
            "哪項修正能保留數據，並令圖表較清楚？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Start the bar-length axis at zero; keep the values.",
                "棒長軸由零開始，數值不變。"
              ]
            ],
            [
              "x",
              [
                "Change the smaller value to zero.",
                "把較小數值改為零。"
              ]
            ],
            [
              "y",
              [
                "Hide the source table.",
                "隱藏原始表格。"
              ]
            ]
          ],
          "feedback": [
            "A cut-off bar axis exaggerates the relative lengths. Restore zero without changing the values.",
            "棒軸截短會誇大棒長比例，恢復零起點，數值不變。"
          ]
        },
        {
          "id": "p6-chartrepair-together-2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 6, 8, 12. Does the display keep every count and its unit?",
            "把標籤與人數6、8、12逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 2 · one choice each",
                  "學生組別例子2・每人選一項"
                ],
                "labels": [
                  [
                    "Walking",
                    "步行"
                  ],
                  [
                    "Bus",
                    "巴士"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  6,
                  8,
                  12
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2,
              "missing": "unit"
            }
          ],
          "operation": "repair-unit",
          "prompt": [
            "Which repair keeps the data and makes the display clearer?",
            "哪項修正能保留數據，並令圖表較清楚？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "Change the smaller value to zero.",
                "把較小數值改為零。"
              ]
            ],
            [
              "y",
              [
                "Hide the source table.",
                "隱藏原始表格。"
              ]
            ],
            [
              "yes",
              [
                "Add the number-of-pupils label.",
                "加上人數標籤。"
              ]
            ]
          ],
          "feedback": [
            "Readers need the measured quantity and unit. The source says pupils.",
            "讀者要知道數量及單位，原始資料是人數。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-chartrepair-easy-1",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 8, 10, 14. Does the display keep every count and its unit?",
            "把標籤與人數8、10、14逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 3 · one choice each",
                  "學生組別例子3・每人選一項"
                ],
                "labels": [
                  [
                    "Apples",
                    "蘋果"
                  ],
                  [
                    "Pears",
                    "梨"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  8,
                  10,
                  14
                ],
                "whole": true
              },
              "type": "picto",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2,
              "missing": "key"
            }
          ],
          "operation": "repair-key",
          "prompt": [
            "Which repair keeps the data and makes the display clearer?",
            "哪項修正能保留數據，並令圖表較清楚？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "y",
              [
                "Hide the source table.",
                "隱藏原始表格。"
              ]
            ],
            [
              "yes",
              [
                "Add the key: each symbol means 2 pupils.",
                "加上圖例：每個符號代表2人。"
              ]
            ],
            [
              "x",
              [
                "Change the smaller value to zero.",
                "把較小數值改為零。"
              ]
            ]
          ],
          "feedback": [
            "The same-size symbol needs one clear value. The source and display use 2 pupils per symbol.",
            "相同大小的符號須有清楚數值，原表和此圖每符號代表2人。"
          ]
        },
        {
          "id": "p6-chartrepair-easy-2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 10, 12, 16. Does the display keep every count and its unit?",
            "把標籤與人數10、12、16逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 4 · one choice each",
                  "學生組別例子4・每人選一項"
                ],
                "labels": [
                  [
                    "Chess",
                    "棋類"
                  ],
                  [
                    "Puzzles",
                    "砌圖"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  10,
                  12,
                  16
                ],
                "whole": true
              },
              "type": "bar",
              "min": 8,
              "max": 20,
              "tick": 2,
              "key": 2
            }
          ],
          "operation": "repair-baseline",
          "prompt": [
            "Which repair keeps the data and makes the display clearer?",
            "哪項修正能保留數據，並令圖表較清楚？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Start the bar-length axis at zero; keep the values.",
                "棒長軸由零開始，數值不變。"
              ]
            ],
            [
              "x",
              [
                "Change the smaller value to zero.",
                "把較小數值改為零。"
              ]
            ],
            [
              "y",
              [
                "Hide the source table.",
                "隱藏原始表格。"
              ]
            ]
          ],
          "feedback": [
            "A cut-off bar axis exaggerates the relative lengths. Restore zero without changing the values.",
            "棒軸截短會誇大棒長比例，恢復零起點，數值不變。"
          ]
        },
        {
          "id": "p6-chartrepair-easy-3",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 12, 14, 18. Does the display keep every count and its unit?",
            "把標籤與人數12、14、18逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 5 · one choice each",
                  "學生組別例子5・每人選一項"
                ],
                "labels": [
                  [
                    "Stories",
                    "故事"
                  ],
                  [
                    "Comics",
                    "漫畫"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  12,
                  14,
                  18
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2,
              "missing": "unit"
            }
          ],
          "operation": "repair-unit",
          "prompt": [
            "Which repair keeps the data and makes the display clearer?",
            "哪項修正能保留數據，並令圖表較清楚？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "Change the smaller value to zero.",
                "把較小數值改為零。"
              ]
            ],
            [
              "y",
              [
                "Hide the source table.",
                "隱藏原始表格。"
              ]
            ],
            [
              "yes",
              [
                "Add the number-of-pupils label.",
                "加上人數標籤。"
              ]
            ]
          ],
          "feedback": [
            "Readers need the measured quantity and unit. The source says pupils.",
            "讀者要知道數量及單位，原始資料是人數。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-chartrepair-normal-1-s2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 14, 16, 20. Does the display keep every count and its unit?",
            "把標籤與人數14、16、20逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 6 · one choice each",
                  "學生組別例子6・每人選一項"
                ],
                "labels": [
                  [
                    "Music",
                    "音樂"
                  ],
                  [
                    "Art",
                    "美術"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  14,
                  16,
                  20
                ],
                "whole": true
              },
              "type": "picto",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2,
              "missing": "key"
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Use the Music row to restore the missing key. How many pupils does one symbol represent?",
            "用音樂一行補回圖例。每個符號代表多少人？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "1",
                "1"
              ]
            ],
            [
              "b",
              [
                "2",
                "2"
              ]
            ],
            [
              "c",
              [
                "7",
                "7"
              ]
            ]
          ],
          "feedback": [
            "Seven symbols represent 14 pupils. Divide 14 by 7.",
            "7 個符號代表 14 人，計算 14 除以 7。"
          ]
        },
        {
          "id": "p6-chartrepair-normal-2-s2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 16, 18, 22. Does the display keep every count and its unit?",
            "把標籤與人數16、18、22逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 7 · one choice each",
                  "學生組別例子7・每人選一項"
                ],
                "labels": [
                  [
                    "Red",
                    "紅色"
                  ],
                  [
                    "Blue",
                    "藍色"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  16,
                  18,
                  22
                ],
                "whole": true
              },
              "type": "bar",
              "min": 14,
              "max": 26,
              "tick": 2,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Redraw the bars from zero. How much taller should Blue be than Red in pupils?",
            "棒形圖改由零開始。藍色比紅色多多少人？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "2",
                "2"
              ]
            ],
            [
              "b",
              [
                "4",
                "4"
              ]
            ],
            [
              "c",
              [
                "18",
                "18"
              ]
            ]
          ],
          "feedback": [
            "The counts stay 18 and 16. Subtract them.",
            "人數仍為 18 和 16，兩者相減。"
          ]
        },
        {
          "id": "p6-chartrepair-normal-3-s2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 18, 20, 24. Does the display keep every count and its unit?",
            "把標籤與人數18、20、24逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 8 · one choice each",
                  "學生組別例子8・每人選一項"
                ],
                "labels": [
                  [
                    "Rice",
                    "飯"
                  ],
                  [
                    "Noodles",
                    "麵"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  18,
                  20,
                  24
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2,
              "missing": "unit"
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Which label replaces the question mark on the vertical axis?",
            "縱軸的問號應換成哪個標籤？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "Food choices",
                "食物選項"
              ]
            ],
            [
              "b",
              [
                "Percent",
                "百分比"
              ]
            ],
            [
              "c",
              [
                "Number of pupils",
                "人數"
              ]
            ]
          ],
          "feedback": [
            "The table counts pupils choosing each food. The categories belong on the horizontal axis.",
            "表格記錄各食物的選擇人數。類別在橫軸。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-chartrepair-difficult-1-s2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 20, 22, 26. Does the display keep every count and its unit?",
            "把標籤與人數20、22、26逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 9 · one choice each",
                  "學生組別例子9・每人選一項"
                ],
                "labels": [
                  [
                    "Park",
                    "公園"
                  ],
                  [
                    "Museum",
                    "博物館"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  20,
                  22,
                  26
                ],
                "whole": true
              },
              "type": "picto",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2,
              "missing": "key"
            }
          ],
          "operation": "interpret",
          "prompt": [
            "A new key says one symbol means four pupils. What happens to the Park count if the symbols stay as drawn?",
            "新圖例說每個符號代表 4 人。若符號不變，公園的人數會怎樣？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "It stays at 20",
                "仍是 20 人"
              ]
            ],
            [
              "b",
              [
                "It falls to 10",
                "變成 10 人"
              ]
            ],
            [
              "c",
              [
                "It doubles to 40",
                "倍增至 40 人"
              ]
            ]
          ],
          "feedback": [
            "Ten symbols times four give 40, but the source says 20. Keep two pupils per symbol.",
            "10 個符號乘 4 得 40，原表只有 20 人。每個符號應代表兩人。"
          ]
        },
        {
          "id": "p6-chartrepair-difficult-2-s2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 22, 24, 28. Does the display keep every count and its unit?",
            "把標籤與人數22、24、28逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 10 · one choice each",
                  "學生組別例子10・每人選一項"
                ],
                "labels": [
                  [
                    "Cats",
                    "貓"
                  ],
                  [
                    "Dogs",
                    "狗"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  22,
                  24,
                  28
                ],
                "whole": true
              },
              "type": "bar",
              "min": 20,
              "max": 32,
              "tick": 2,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "The Dogs bar looks twice as tall as Cats. What makes that misleading?",
            "狗的棒看來是貓的兩倍高。為甚麼會誤導？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "The axis starts at 20",
                "縱軸由 20 開始"
              ]
            ],
            [
              "b",
              [
                "The two counts are equal",
                "兩項人數相同"
              ]
            ],
            [
              "c",
              [
                "The labels are reversed",
                "標籤對調了"
              ]
            ]
          ],
          "feedback": [
            "The visible heights are 4 and 2 above 20. The actual counts are 24 and 22.",
            "由 20 起計，棒高為 4 和 2，實際人數是 24 和 22。"
          ]
        },
        {
          "id": "p6-chartrepair-difficult-3-s2",
          "lesson": "p6-chartrepair",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 24, 26, 30. Does the display keep every count and its unit?",
            "把標籤與人數24、26、30逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 11 · one choice each",
                  "學生組別例子11・每人選一項"
                ],
                "labels": [
                  [
                    "Science",
                    "科學"
                  ],
                  [
                    "History",
                    "歷史"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  24,
                  26,
                  30
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2,
              "missing": "unit"
            }
          ],
          "operation": "interpret",
          "prompt": [
            "A pupil adds a percent sign to every count. What should a percentage chart show for Science?",
            "同學在每個人數後加上百分號。百分比圖的科學一項應是多少？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "24%",
                "24%"
              ]
            ],
            [
              "b",
              [
                "30%",
                "30%"
              ]
            ],
            [
              "c",
              [
                "80%",
                "80%"
              ]
            ]
          ],
          "feedback": [
            "The total is 80. Science has 24 out of 80, which is 30%.",
            "總數為 80，科學佔 80 人中的 24 人，即 30%。"
          ]
        }
      ]
    },
    {
      "id": "p6-chartclaims",
      "title": [
        "Make a supported conclusion",
        "作有根據的結論"
      ],
      "teach": [
        [
          "Say what these data show. Do not invent causes or missing information.",
          "說明這些數據顯示甚麼，不要猜測原因或欠缺的資料。"
        ]
      ],
      "practical": [
        "Keep a source, chart and supported conclusion. State one limit.",
        "保留來源、圖表及有根據的結論，說出一項限制。"
      ],
      "model": 4,
      "together": [
        {
          "id": "p6-chartclaims-together-1",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 4, 6, 10. Does the display keep every count and its unit?",
            "把標籤與人數4、6、10逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 1 · one choice each",
                  "學生組別例子1・每人選一項"
                ],
                "labels": [
                  [
                    "Reading",
                    "閱讀"
                  ],
                  [
                    "Drawing",
                    "繪畫"
                  ],
                  [
                    "Games",
                    "遊戲"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  4,
                  6,
                  10
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 10,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "claim",
          "prompt": [
            "Which conclusion is supported by these data?",
            "這些數據支持哪個結論？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "In this group, Games has the most choices.",
                "在這組中，遊戲獲選人數最多。"
              ]
            ],
            [
              "x",
              [
                "Every pupil in Hong Kong prefers this option.",
                "全港每名學生都較喜歡這項。"
              ]
            ],
            [
              "y",
              [
                "The source and method never matter.",
                "來源和方法永遠不重要。"
              ]
            ]
          ],
          "feedback": [
            "4 + 6 + 10 = 20 pupils. In this group, Games has the most choices.",
            "4 + 6 + 10 = 20人。在這組中，遊戲獲選人數最多。"
          ]
        },
        {
          "id": "p6-chartclaims-together-2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 2",
                  "水樣本例子2"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  11,
                  13,
                  12,
                  15
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "claim",
          "prompt": [
            "Which conclusion is supported by these data?",
            "這些數據支持哪個結論？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "The chart proves what caused the temperature change.",
                "此圖證明了溫度改變的原因。"
              ]
            ],
            [
              "y",
              [
                "The source and method never matter.",
                "來源和方法永遠不重要。"
              ]
            ],
            [
              "yes",
              [
                "The last recorded temperature is 15°C.",
                "最後記錄的溫度是15°C。"
              ]
            ]
          ],
          "feedback": [
            "15 − 11 = 4°C. The last recorded temperature is 15°C.",
            "15 − 11 = 4°C。最後記錄的溫度是15°C。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-chartclaims-easy-1",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 8, 10, 14. Does the display keep every count and its unit?",
            "把標籤與人數8、10、14逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 3 · one choice each",
                  "學生組別例子3・每人選一項"
                ],
                "labels": [
                  [
                    "Apples",
                    "蘋果"
                  ],
                  [
                    "Pears",
                    "梨"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  8,
                  10,
                  14
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "claim",
          "prompt": [
            "Which conclusion is supported by these data?",
            "這些數據支持哪個結論？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "y",
              [
                "The source and method never matter.",
                "來源和方法永遠不重要。"
              ]
            ],
            [
              "yes",
              [
                "In this group, Other has the most choices.",
                "在這組中，其他獲選人數最多。"
              ]
            ],
            [
              "x",
              [
                "Every pupil in Hong Kong prefers this option.",
                "全港每名學生都較喜歡這項。"
              ]
            ]
          ],
          "feedback": [
            "8 + 10 + 14 = 32 pupils. In this group, Other has the most choices.",
            "8 + 10 + 14 = 32人。在這組中，其他獲選人數最多。"
          ]
        },
        {
          "id": "p6-chartclaims-easy-2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 10, 12, 16. Does the display keep every count and its unit?",
            "把標籤與人數10、12、16逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 4 · one choice each",
                  "學生組別例子4・每人選一項"
                ],
                "labels": [
                  [
                    "Chess",
                    "棋類"
                  ],
                  [
                    "Puzzles",
                    "砌圖"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  10,
                  12,
                  16
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "claim",
          "prompt": [
            "Which conclusion is supported by these data?",
            "這些數據支持哪個結論？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "In this group, Other has the most choices.",
                "在這組中，其他獲選人數最多。"
              ]
            ],
            [
              "x",
              [
                "Every pupil in Hong Kong prefers this option.",
                "全港每名學生都較喜歡這項。"
              ]
            ],
            [
              "y",
              [
                "The source and method never matter.",
                "來源和方法永遠不重要。"
              ]
            ]
          ],
          "feedback": [
            "10 + 12 + 16 = 38 pupils. In this group, Other has the most choices.",
            "10 + 12 + 16 = 38人。在這組中，其他獲選人數最多。"
          ]
        },
        {
          "id": "p6-chartclaims-easy-3",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 5",
                  "水樣本例子5"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  14,
                  16,
                  15,
                  18
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "claim",
          "prompt": [
            "Which conclusion is supported by these data?",
            "這些數據支持哪個結論？"
          ],
          "type": "choice",
          "answer": "yes",
          "options": [
            [
              "x",
              [
                "The chart proves what caused the temperature change.",
                "此圖證明了溫度改變的原因。"
              ]
            ],
            [
              "y",
              [
                "The source and method never matter.",
                "來源和方法永遠不重要。"
              ]
            ],
            [
              "yes",
              [
                "The last recorded temperature is 18°C.",
                "最後記錄的溫度是18°C。"
              ]
            ]
          ],
          "feedback": [
            "18 − 14 = 4°C. The last recorded temperature is 18°C.",
            "18 − 14 = 4°C。最後記錄的溫度是18°C。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-chartclaims-normal-1-s2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 14, 16, 20. Does the display keep every count and its unit?",
            "把標籤與人數14、16、20逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 6 · one choice each",
                  "學生組別例子6・每人選一項"
                ],
                "labels": [
                  [
                    "Music",
                    "音樂"
                  ],
                  [
                    "Art",
                    "美術"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  14,
                  16,
                  20
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 20,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Which statement matches this group?",
            "哪句符合這組數據？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "Art has two more than Music",
                "美術比音樂多兩人"
              ]
            ],
            [
              "b",
              [
                "Music leads by two",
                "音樂多兩人"
              ]
            ],
            [
              "c",
              [
                "Half chose Other",
                "一半選了其他"
              ]
            ]
          ],
          "feedback": [
            "Art has 16 and Music has 14. Half of 50 would be 25.",
            "美術有 16 人，音樂有 14 人。50 的一半是 25。"
          ]
        },
        {
          "id": "p6-chartclaims-normal-2-s2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 16, 18, 22. Does the display keep every count and its unit?",
            "把標籤與人數16、18、22逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 7 · one choice each",
                  "學生組別例子7・每人選一項"
                ],
                "labels": [
                  [
                    "Red",
                    "紅色"
                  ],
                  [
                    "Blue",
                    "藍色"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  16,
                  18,
                  22
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "How many pupils in this group did not choose Blue?",
            "這組有多少人沒有選藍色？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "22",
                "22"
              ]
            ],
            [
              "b",
              [
                "18",
                "18"
              ]
            ],
            [
              "c",
              [
                "38",
                "38"
              ]
            ]
          ],
          "feedback": [
            "Add Red and Other. Each pupil chose once.",
            "把紅色和其他相加，每人只選一項。"
          ]
        },
        {
          "id": "p6-chartclaims-normal-3-s2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 8",
                  "水樣本例子8"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  17,
                  19,
                  18,
                  21
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "When did consecutive readings go down?",
            "哪兩次相鄰讀數顯示溫度下降？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "0–2 min",
                "第 0 至 2 分鐘"
              ]
            ],
            [
              "b",
              [
                "2–5 min",
                "第 2 至 5 分鐘"
              ]
            ],
            [
              "c",
              [
                "5–8 min",
                "第 5 至 8 分鐘"
              ]
            ]
          ],
          "feedback": [
            "The reading falls from 19°C to 18°C between minutes 2 and 5.",
            "第 2 至第 5 分鐘由 19°C 降至 18°C。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-chartclaims-difficult-1-s2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 20, 22, 26. Does the display keep every count and its unit?",
            "把標籤與人數20、22、26逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 9 · one choice each",
                  "學生組別例子9・每人選一項"
                ],
                "labels": [
                  [
                    "Park",
                    "公園"
                  ],
                  [
                    "Museum",
                    "博物館"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  20,
                  22,
                  26
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Other is the largest category. Did more than half the group choose it?",
            "其他的人數最多。選它的人是否超過全組一半？"
          ],
          "type": "choice",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "Yes, it ranks first",
                "是，因為排第一"
              ]
            ],
            [
              "b",
              [
                "No, 26 is below 34",
                "否，26 少於 34"
              ]
            ],
            [
              "c",
              [
                "Exactly half",
                "剛好一半"
              ]
            ]
          ],
          "feedback": [
            "There are 68 pupils. A majority needs more than 34. Being largest is not enough.",
            "全組有 68 人，過半數須多於 34 人。人數最多也未必過半。"
          ]
        },
        {
          "id": "p6-chartclaims-difficult-2-s2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Match the labels to the counts 22, 24, 28. Does the display keep every count and its unit?",
            "把標籤與人數22、24、28逐一配對。圖中有沒有保留各項人數和單位？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example pupil group 10 · one choice each",
                  "學生組別例子10・每人選一項"
                ],
                "labels": [
                  [
                    "Cats",
                    "貓"
                  ],
                  [
                    "Dogs",
                    "狗"
                  ],
                  [
                    "Other",
                    "其他"
                  ]
                ],
                "xLabel": [
                  "Choice",
                  "選項"
                ],
                "unit": [
                  "Pupils",
                  "人數"
                ],
                "values": [
                  22,
                  24,
                  28
                ],
                "whole": true
              },
              "type": "bar",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "Dogs beat Cats by two. Which conclusion can you defend?",
            "狗比貓多兩票。哪個結論有數據支持？"
          ],
          "type": "choice",
          "answer": "c",
          "options": [
            [
              "a",
              [
                "Every class prefers dogs",
                "每班都較喜歡狗"
              ]
            ],
            [
              "b",
              [
                "Dogs will win next year",
                "明年狗會勝出"
              ]
            ],
            [
              "c",
              [
                "This group gave Dogs two more votes",
                "這組選狗的多兩人"
              ]
            ]
          ],
          "feedback": [
            "24 minus 22 describes this group. There are no results for other classes or next year.",
            "24 減 22 只說明這組的情況，沒有其他班或明年的資料。"
          ]
        },
        {
          "id": "p6-chartclaims-difficult-3-s2",
          "lesson": "p6-chartclaims",
          "objective": "6D4.2",
          "hint": [
            "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
            "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "statsFigure": [
            {
              "data": {
                "title": [
                  "Example water sample 11",
                  "水樣本例子11"
                ],
                "labels": [
                  [
                    "0",
                    "0"
                  ],
                  [
                    "2",
                    "2"
                  ],
                  [
                    "5",
                    "5"
                  ],
                  [
                    "8",
                    "8"
                  ]
                ],
                "times": [
                  0,
                  2,
                  5,
                  8
                ],
                "xLabel": [
                  "Time (min)",
                  "時間（分鐘）"
                ],
                "unit": [
                  "Temperature (°C)",
                  "溫度（°C）"
                ],
                "values": [
                  20,
                  22,
                  21,
                  24
                ],
                "whole": false
              },
              "type": "line",
              "min": 0,
              "max": 30,
              "tick": 5,
              "key": 2
            }
          ],
          "operation": "interpret",
          "prompt": [
            "A lamp was switched on at minute 5. What can the graph alone show?",
            "第 5 分鐘開了燈。單憑圖表能知道甚麼？"
          ],
          "type": "choice",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "The next reading rose by 3°C",
                "下次讀數升了 3°C"
              ]
            ],
            [
              "b",
              [
                "The lamp caused all the rise",
                "升溫全由燈造成"
              ]
            ],
            [
              "c",
              [
                "Every later minute was warmer",
                "之後每分鐘都更熱"
              ]
            ]
          ],
          "feedback": [
            "The readings are 21°C and 24°C. There are no readings in between or a comparison without the lamp.",
            "讀數是 21°C 和 24°C。中間沒有讀數，也沒有不開燈的對照。"
          ]
        }
      ]
    }
  ],
  "checks": [
    {
      "id": "p6-stcheck-1",
      "lesson": "p6-chartpurpose",
      "objective": "6D4.1",
      "hint": [
        "Match the labels to the counts 26, 28, 32. Does the display keep every count and its unit?",
        "把標籤與人數26、28、32逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 12 · one choice each",
              "學生組別例子12・每人選一項"
            ],
            "labels": [
              [
                "Dance",
                "舞蹈"
              ],
              [
                "Drama",
                "戲劇"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              26,
              28,
              32
            ],
            "whole": true
          },
          "type": "bar",
          "min": 0,
          "max": 40,
          "tick": 5,
          "key": 2
        }
      ],
      "operation": "purpose-whole",
      "prompt": [
        "Show each choice as a share of this group. Which plan is suitable?",
        "要顯示各選項佔這組的比例，哪個方案合適？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "y",
          [
            "Change the values to make a nicer shape",
            "改變數值，讓形狀更好看"
          ]
        ],
        [
          "yes",
          [
            "A pie labelled with the whole and shares",
            "標明整體及比例的圓形圖"
          ]
        ],
        [
          "x",
          [
            "A chart without labels",
            "沒有標籤的圖"
          ]
        ]
      ],
      "sourceOnly": true,
      "feedback": [
        "26 + 28 + 32 = 86 pupils. A pie labelled with the whole and shares",
        "26 + 28 + 32 = 86人。標明整體及比例的圓形圖"
      ]
    },
    {
      "id": "p6-stcheck-2",
      "lesson": "p6-chartpurpose",
      "objective": "6D4.1",
      "hint": [
        "Match the labels to the counts 28, 30, 34. Does the display keep every count and its unit?",
        "把標籤與人數28、30、34逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 13 · one choice each",
              "學生組別例子13・每人選一項"
            ],
            "labels": [
              [
                "Football",
                "足球"
              ],
              [
                "Swimming",
                "游泳"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              28,
              30,
              34
            ],
            "whole": true
          },
          "type": "bar",
          "min": 0,
          "max": 40,
          "tick": 5,
          "key": 2
        }
      ],
      "operation": "purpose-category",
      "prompt": [
        "Show how many pupils chose each option. Which plan is suitable?",
        "要顯示各選項的人數，哪個方案合適？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "yes",
          [
            "Bars with a pupil-number axis",
            "有標示人數軸的棒形圖"
          ]
        ],
        [
          "x",
          [
            "A chart without labels",
            "沒有標籤的圖"
          ]
        ],
        [
          "y",
          [
            "Change the values to make a nicer shape",
            "改變數值，讓形狀更好看"
          ]
        ]
      ],
      "sourceOnly": true,
      "feedback": [
        "28 + 30 + 34 = 92 pupils. Bars with a pupil-number axis",
        "28 + 30 + 34 = 92人。有標示人數軸的棒形圖"
      ]
    },
    {
      "id": "p6-stcheck-3",
      "lesson": "p6-chartalternatives",
      "objective": "6D4.1",
      "hint": [
        "Match the labels to the counts 26, 28, 32. Does the display keep every count and its unit?",
        "把標籤與人數26、28、32逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 12 · one choice each",
              "學生組別例子12・每人選一項"
            ],
            "labels": [
              [
                "Dance",
                "舞蹈"
              ],
              [
                "Drama",
                "戲劇"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              26,
              28,
              32
            ],
            "whole": true
          },
          "type": "pie",
          "min": 0,
          "max": 40,
          "tick": 5,
          "key": 2
        }
      ],
      "operation": "alternative",
      "prompt": [
        "Which explanation supports another valid display?",
        "哪個解釋支持另一個合適的呈現方法？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "y",
          [
            "A different chart must use different data.",
            "換圖就必須換數據。"
          ]
        ],
        [
          "yes",
          [
            "Bars can also compare the counts behind these shares.",
            "棒形圖也可比較這些比例所代表的人數。"
          ]
        ],
        [
          "x",
          [
            "Only one chart type is ever correct.",
            "任何情況都只有一種圖正確。"
          ]
        ]
      ],
      "feedback": [
        "26 + 28 + 32 = 86 pupils. Bars can also compare the counts behind these shares.",
        "26 + 28 + 32 = 86人。棒形圖也可比較這些比例所代表的人數。"
      ]
    },
    {
      "id": "p6-stcheck-4",
      "lesson": "p6-chartalternatives",
      "objective": "6D4.1",
      "hint": [
        "Match the labels to the counts 28, 30, 34. Does the display keep every count and its unit?",
        "把標籤與人數28、30、34逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 13 · one choice each",
              "學生組別例子13・每人選一項"
            ],
            "labels": [
              [
                "Football",
                "足球"
              ],
              [
                "Swimming",
                "游泳"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              28,
              30,
              34
            ],
            "whole": true
          },
          "type": "bar",
          "min": 0,
          "max": 40,
          "tick": 5,
          "key": 2
        }
      ],
      "operation": "alternative",
      "prompt": [
        "Which explanation supports another valid display?",
        "哪個解釋支持另一個合適的呈現方法？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "yes",
          [
            "A pictogram can compare these counts if its key is clear.",
            "圖例清楚的象形圖也可以比較這些數量。"
          ]
        ],
        [
          "x",
          [
            "Only one chart type is ever correct.",
            "任何情況都只有一種圖正確。"
          ]
        ],
        [
          "y",
          [
            "A different chart must use different data.",
            "換圖就必須換數據。"
          ]
        ]
      ],
      "feedback": [
        "28 + 30 + 34 = 92 pupils. A pictogram can compare these counts if its key is clear.",
        "28 + 30 + 34 = 92人。圖例清楚的象形圖也可以比較這些數量。"
      ]
    },
    {
      "id": "p6-stcheck-5",
      "lesson": "p6-chartscales",
      "objective": "6D4.2",
      "hint": [
        "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
        "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example water sample 12",
              "水樣本例子12"
            ],
            "labels": [
              [
                "0",
                "0"
              ],
              [
                "2",
                "2"
              ],
              [
                "5",
                "5"
              ],
              [
                "8",
                "8"
              ]
            ],
            "times": [
              0,
              2,
              5,
              8
            ],
            "xLabel": [
              "Time (min)",
              "時間（分鐘）"
            ],
            "unit": [
              "Temperature (°C)",
              "溫度（°C）"
            ],
            "values": [
              21,
              23,
              22,
              25
            ],
            "whole": false
          },
          "type": "line",
          "min": 0,
          "max": 40,
          "tick": 10,
          "key": 2
        },
        {
          "data": {
            "title": [
              "Example water sample 12",
              "水樣本例子12"
            ],
            "labels": [
              [
                "0",
                "0"
              ],
              [
                "2",
                "2"
              ],
              [
                "5",
                "5"
              ],
              [
                "8",
                "8"
              ]
            ],
            "times": [
              0,
              2,
              5,
              8
            ],
            "xLabel": [
              "Time (min)",
              "時間（分鐘）"
            ],
            "unit": [
              "Temperature (°C)",
              "溫度（°C）"
            ],
            "values": [
              21,
              23,
              22,
              25
            ],
            "whole": false
          },
          "type": "line",
          "min": 21,
          "max": 26,
          "tick": 1,
          "key": 2
        }
      ],
      "operation": "same-data",
      "prompt": [
        "Does the second scale change the recorded values?",
        "第二個刻度會改變記錄的數值嗎？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "y",
          [
            "Yes. There are more observations now.",
            "會，現在觀測次數較多。"
          ]
        ],
        [
          "yes",
          [
            "No. Read the labels: the observations are unchanged.",
            "不會。讀清標籤，觀測數值不變。"
          ]
        ],
        [
          "x",
          [
            "Yes. The temperature really rose faster.",
            "會，溫度真的上升得較快。"
          ]
        ]
      ],
      "feedback": [
        "25 − 21 = 4°C. Both scales give this same rise.",
        "25 − 21 = 4°C。兩種刻度得出的升幅相同。"
      ]
    },
    {
      "id": "p6-stcheck-6",
      "lesson": "p6-chartscales",
      "objective": "6D4.2",
      "hint": [
        "Follow the minutes from 0 to 8. Read the °C labels at both ends before comparing heights.",
        "由第0分鐘看到第8分鐘。先讀首尾的°C數值，再比較高度。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example water sample 13",
              "水樣本例子13"
            ],
            "labels": [
              [
                "0",
                "0"
              ],
              [
                "2",
                "2"
              ],
              [
                "5",
                "5"
              ],
              [
                "8",
                "8"
              ]
            ],
            "times": [
              0,
              2,
              5,
              8
            ],
            "xLabel": [
              "Time (min)",
              "時間（分鐘）"
            ],
            "unit": [
              "Temperature (°C)",
              "溫度（°C）"
            ],
            "values": [
              22,
              24,
              23,
              26
            ],
            "whole": false
          },
          "type": "line",
          "min": 0,
          "max": 40,
          "tick": 10,
          "key": 2
        },
        {
          "data": {
            "title": [
              "Example water sample 13",
              "水樣本例子13"
            ],
            "labels": [
              [
                "0",
                "0"
              ],
              [
                "2",
                "2"
              ],
              [
                "5",
                "5"
              ],
              [
                "8",
                "8"
              ]
            ],
            "times": [
              0,
              2,
              5,
              8
            ],
            "xLabel": [
              "Time (min)",
              "時間（分鐘）"
            ],
            "unit": [
              "Temperature (°C)",
              "溫度（°C）"
            ],
            "values": [
              22,
              24,
              23,
              26
            ],
            "whole": false
          },
          "type": "line",
          "min": 22,
          "max": 27,
          "tick": 1,
          "key": 2
        }
      ],
      "operation": "change",
      "type": "value",
      "answer": "4",
      "unitLabel": [
        "°C",
        "°C"
      ],
      "prompt": [
        "What is the temperature rise from the first to last observation?",
        "由首次至最後一次觀測，溫度上升多少？"
      ],
      "feedback": [
        "26 − 22 = 4°C. Both scales give this same rise.",
        "26 − 22 = 4°C。兩種刻度得出的升幅相同。"
      ]
    },
    {
      "id": "p6-stcheck-7",
      "lesson": "p6-chartrepair",
      "objective": "6D4.2",
      "hint": [
        "Match the labels to the counts 26, 28, 32. Does the display keep every count and its unit?",
        "把標籤與人數26、28、32逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 12 · one choice each",
              "學生組別例子12・每人選一項"
            ],
            "labels": [
              [
                "Dance",
                "舞蹈"
              ],
              [
                "Drama",
                "戲劇"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              26,
              28,
              32
            ],
            "whole": true
          },
          "type": "picto",
          "min": 0,
          "max": 40,
          "tick": 5,
          "key": 2,
          "missing": "key"
        }
      ],
      "operation": "repair-key",
      "prompt": [
        "Which repair keeps the data and makes the display clearer?",
        "哪項修正能保留數據，並令圖表較清楚？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "y",
          [
            "Hide the source table.",
            "隱藏原始表格。"
          ]
        ],
        [
          "yes",
          [
            "Add the key: each symbol means 2 pupils.",
            "加上圖例：每個符號代表2人。"
          ]
        ],
        [
          "x",
          [
            "Change the smaller value to zero.",
            "把較小數值改為零。"
          ]
        ]
      ],
      "feedback": [
        "The same-size symbol needs one clear value. The source and display use 2 pupils per symbol.",
        "相同大小的符號須有清楚數值，原表和此圖每符號代表2人。"
      ]
    },
    {
      "id": "p6-stcheck-8",
      "lesson": "p6-chartrepair",
      "objective": "6D4.2",
      "hint": [
        "Match the labels to the counts 28, 30, 34. Does the display keep every count and its unit?",
        "把標籤與人數28、30、34逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 13 · one choice each",
              "學生組別例子13・每人選一項"
            ],
            "labels": [
              [
                "Football",
                "足球"
              ],
              [
                "Swimming",
                "游泳"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              28,
              30,
              34
            ],
            "whole": true
          },
          "type": "bar",
          "min": 26,
          "max": 38,
          "tick": 2,
          "key": 2
        }
      ],
      "operation": "repair-baseline",
      "prompt": [
        "Which repair keeps the data and makes the display clearer?",
        "哪項修正能保留數據，並令圖表較清楚？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "yes",
          [
            "Start the bar-length axis at zero; keep the values.",
            "棒長軸由零開始，數值不變。"
          ]
        ],
        [
          "x",
          [
            "Change the smaller value to zero.",
            "把較小數值改為零。"
          ]
        ],
        [
          "y",
          [
            "Hide the source table.",
            "隱藏原始表格。"
          ]
        ]
      ],
      "feedback": [
        "A cut-off bar axis exaggerates the relative lengths. Restore zero without changing the values.",
        "棒軸截短會誇大棒長比例，恢復零起點，數值不變。"
      ]
    },
    {
      "id": "p6-stcheck-9",
      "lesson": "p6-chartclaims",
      "objective": "6D4.2",
      "hint": [
        "Match the labels to the counts 26, 28, 32. Does the display keep every count and its unit?",
        "把標籤與人數26、28、32逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 12 · one choice each",
              "學生組別例子12・每人選一項"
            ],
            "labels": [
              [
                "Dance",
                "舞蹈"
              ],
              [
                "Drama",
                "戲劇"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              26,
              28,
              32
            ],
            "whole": true
          },
          "type": "bar",
          "min": 0,
          "max": 40,
          "tick": 5,
          "key": 2
        }
      ],
      "operation": "claim",
      "prompt": [
        "Which conclusion is supported by these data?",
        "這些數據支持哪個結論？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "y",
          [
            "The source and method never matter.",
            "來源和方法永遠不重要。"
          ]
        ],
        [
          "yes",
          [
            "In this group, Other has the most choices.",
            "在這組中，其他獲選人數最多。"
          ]
        ],
        [
          "x",
          [
            "Every pupil in Hong Kong prefers this option.",
            "全港每名學生都較喜歡這項。"
          ]
        ]
      ],
      "feedback": [
        "26 + 28 + 32 = 86 pupils. In this group, Other has the most choices.",
        "26 + 28 + 32 = 86人。在這組中，其他獲選人數最多。"
      ]
    },
    {
      "id": "p6-stcheck-10",
      "lesson": "p6-chartclaims",
      "objective": "6D4.2",
      "hint": [
        "Match the labels to the counts 28, 30, 34. Does the display keep every count and its unit?",
        "把標籤與人數28、30、34逐一配對。圖中有沒有保留各項人數和單位？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "statsFigure": [
        {
          "data": {
            "title": [
              "Example pupil group 13 · one choice each",
              "學生組別例子13・每人選一項"
            ],
            "labels": [
              [
                "Football",
                "足球"
              ],
              [
                "Swimming",
                "游泳"
              ],
              [
                "Other",
                "其他"
              ]
            ],
            "xLabel": [
              "Choice",
              "選項"
            ],
            "unit": [
              "Pupils",
              "人數"
            ],
            "values": [
              28,
              30,
              34
            ],
            "whole": true
          },
          "type": "bar",
          "min": 0,
          "max": 40,
          "tick": 5,
          "key": 2
        }
      ],
      "operation": "claim",
      "prompt": [
        "Which conclusion is supported by these data?",
        "這些數據支持哪個結論？"
      ],
      "type": "choice",
      "answer": "yes",
      "options": [
        [
          "yes",
          [
            "In this group, Other has the most choices.",
            "在這組中，其他獲選人數最多。"
          ]
        ],
        [
          "x",
          [
            "Every pupil in Hong Kong prefers this option.",
            "全港每名學生都較喜歡這項。"
          ]
        ],
        [
          "y",
          [
            "The source and method never matter.",
            "來源和方法永遠不重要。"
          ]
        ]
      ],
      "feedback": [
        "28 + 30 + 34 = 92 pupils. In this group, Other has the most choices.",
        "28 + 30 + 34 = 92人。在這組中，其他獲選人數最多。"
      ]
    }
  ],
  "datasets": [
    {
      "title": [
        "Example pupil group 3 · one choice each",
        "學生組別例子3・每人選一項"
      ],
      "labels": [
        [
          "Apples",
          "蘋果"
        ],
        [
          "Pears",
          "梨"
        ],
        [
          "Other",
          "其他"
        ]
      ],
      "xLabel": [
        "Choice",
        "選項"
      ],
      "unit": [
        "Pupils",
        "人數"
      ],
      "values": [
        8,
        10,
        14
      ],
      "whole": true
    },
    {
      "title": [
        "Example water sample 4",
        "水樣本例子4"
      ],
      "labels": [
        [
          "0",
          "0"
        ],
        [
          "2",
          "2"
        ],
        [
          "5",
          "5"
        ],
        [
          "8",
          "8"
        ]
      ],
      "times": [
        0,
        2,
        5,
        8
      ],
      "xLabel": [
        "Time (min)",
        "時間（分鐘）"
      ],
      "unit": [
        "Temperature (°C)",
        "溫度（°C）"
      ],
      "values": [
        13,
        15,
        14,
        17
      ],
      "whole": false
    },
    {
      "title": [
        "Example pupil group 9 · one choice each",
        "學生組別例子9・每人選一項"
      ],
      "labels": [
        [
          "Park",
          "公園"
        ],
        [
          "Museum",
          "博物館"
        ],
        [
          "Other",
          "其他"
        ]
      ],
      "xLabel": [
        "Choice",
        "選項"
      ],
      "unit": [
        "Pupils",
        "人數"
      ],
      "values": [
        20,
        22,
        26
      ],
      "whole": true
    }
  ]
};
