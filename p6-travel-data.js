window.MathQuizP6TravelData={
  "path": "travel",
  "title": [
    "Travel graphs and speed problems",
    "行程圖與速率應用"
  ],
  "activity": "activities/p6-speed.html",
  "usefulFirst": [
    {
      "page": "p6-learn.html",
      "path": "speed",
      "label": [
        "Compare speeds and units",
        "比較速率與單位"
      ]
    },
    {
      "page": "p6-learn.html",
      "path": "time",
      "label": [
        "Time conversions",
        "時間換算"
      ]
    },
    {
      "page": "p6-learn.html",
      "path": "linegraphs",
      "label": [
        "Read line graphs",
        "讀折線圖"
      ]
    }
  ],
  "inquiryTitle": [
    "Investigate: what does a stop change?",
    "探究：停留改變甚麼？"
  ],
  "inquiryIntro": [
    "Predict the effect of a stop. Repeat one toy route with and without a stop. Compare total distance and total time.",
    "預測停留的影響，讓玩具重做同一路線，一次停留，一次不停，比較總距離及總時間。"
  ],
  "inquiryLesson": "p6-journeyproblems",
  "lessons": [
    {
      "id": "p6-travelread",
      "title": [
        "Read a travel story",
        "讀行程故事"
      ],
      "teach": [
        [
          "Read the time, then the labelled distance.",
          "先讀時間，再讀標示的距離。"
        ]
      ],
      "practical": [
        "Tell a partner the story of a supplied travel graph. Name both axes.",
        "向同伴講述所給行程圖的故事，說出兩軸的意思。"
      ],
      "model": 0,
      "together": [
        {
          "id": "p6-travelread-together-1",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Read the time, then the labelled distance.",
            "先讀時間，再讀標示的距離。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  6,
                  6,
                  15
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 15,
            "tick": 5,
            "kind": "total"
          },
          "operation": "read",
          "index": 3,
          "answer": "15",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "At 7 s, what is the total distance travelled?",
            "在7秒時，總共走了多少米？"
          ],
          "feedback": [
            "The point at 7 s is 15 m.",
            "7秒的點表示15米。"
          ]
        },
        {
          "id": "p6-travelread-together-2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Read the time, then the labelled distance.",
            "先讀時間，再讀標示的距離。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  8,
                  8,
                  20
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 20,
            "tick": 5,
            "kind": "total"
          },
          "operation": "rest",
          "first": 1,
          "last": 2,
          "answer": "3",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "The distance stays at 8 m. How long is the stop?",
            "路程維持8米，停留了多少秒？"
          ],
          "feedback": [
            "5 − 2 = 3 s.",
            "5−2＝3秒。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-travelread-easy-1",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Read the time, then the labelled distance.",
            "先讀時間，再讀標示的距離。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  10,
                  10,
                  25
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 25,
            "tick": 5,
            "kind": "total"
          },
          "operation": "segmentdistance",
          "first": 2,
          "last": 3,
          "answer": "15",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "How far is travelled from 5 s to 7 s?",
            "從5秒至7秒走了多少米？"
          ],
          "feedback": [
            "25 − 10 = 15 m.",
            "25−10＝15米。"
          ]
        },
        {
          "id": "p6-travelread-easy-2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Read the time, then the labelled distance.",
            "先讀時間，再讀標示的距離。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  12,
                  12,
                  30
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 30,
            "tick": 5,
            "kind": "total"
          },
          "operation": "read",
          "index": 3,
          "answer": "30",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "At 7 s, what is the total distance travelled?",
            "在7秒時，總共走了多少米？"
          ],
          "feedback": [
            "The point at 7 s is 30 m.",
            "7秒的點表示30米。"
          ]
        },
        {
          "id": "p6-travelread-easy-3",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Read the time, then the labelled distance.",
            "先讀時間，再讀標示的距離。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  14,
                  14,
                  35
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 35,
            "tick": 5,
            "kind": "total"
          },
          "operation": "rest",
          "first": 1,
          "last": 2,
          "answer": "3",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "The distance stays at 14 m. How long is the stop?",
            "路程維持14米，停留了多少秒？"
          ],
          "feedback": [
            "5 − 2 = 3 s.",
            "5−2＝3秒。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-travelread-normal-1-r2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Which part of the journey will the counter ignore?",
            "路程計不會計入哪一段路程？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  16,
                  16,
                  40
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 40,
            "tick": 5,
            "kind": "total"
          },
          "operation": "segmentdistance",
          "answer": "24",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "The counter is reset to zero at 5 s. How many metres will it show at 7 s?",
            "在第5秒時把路程計重設為零。到第7秒時會顯示多少米？"
          ],
          "feedback": [
            "The graph includes 16 m before the reset. The new reading is 40 − 16 = 24 m.",
            "重設前已走了16米，重設後的讀數是40 − 16 = 24米。"
          ],
          "first": 2,
          "last": 3
        },
        {
          "id": "p6-travelread-normal-2-r2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Use the total distance at the end of the graph.",
            "找出圖中最後一點的總路程。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  18,
                  18,
                  45
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 45,
            "tick": 5,
            "kind": "total"
          },
          "operation": "shortfall",
          "answer": "5",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "The target is 50 m. How many more metres are needed at 7 s?",
            "目標是走50米。到第7秒時還差多少米？"
          ],
          "feedback": [
            "The last point shows 45 m. The shortfall is 50 − 45 = 5 m.",
            "最後一點顯示已走45米，距離目標還差50 − 45 = 5米。"
          ],
          "target": 50
        },
        {
          "id": "p6-travelread-normal-3-r2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Look for intervals when total distance increases.",
            "找出總路程正在增加的時段。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  20,
                  20,
                  50
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 50,
            "tick": 5,
            "kind": "total"
          },
          "operation": "movingTime",
          "answer": "4",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "During the 7 s shown, how many seconds were spent moving?",
            "圖中7秒內，實際移動了多少秒？"
          ],
          "feedback": [
            "The graph rises from 0 to 2 s and from 5 to 7 s. Moving time is 2 + 2 = 4 s.",
            "圖線在0至2秒和5至7秒上升，移動時間是2 + 2 = 4秒。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-travelread-difficult-1-r2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Compare the rises, not just the widths.",
            "除了比較橫向的長度，還要比較上升的幅度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  22,
                  22,
                  55
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 60,
            "tick": 10,
            "kind": "total"
          },
          "operation": "extraDistance",
          "answer": "11",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "Yan says the two moving parts cover equal distances because they take equally long. How many more metres are covered in the second part? Explain.",
            "小欣說兩段移動所用的時間相同，所以路程相同。第二段比第一段多走多少米？解釋原因。"
          ],
          "feedback": [
            "The first rise is 22 m. The second is 55 − 22 = 33 m. Both take 2 s but the second covers 33 − 22 = 11 m more.",
            "第一段走22米，第二段走55 − 22 = 33米。兩段各用2秒，但第二段多走33 − 22 = 11米。"
          ]
        },
        {
          "id": "p6-travelread-difficult-2-r2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Which part of the time axis represents a stop?",
            "時間軸上哪一段表示停留？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  24,
                  24,
                  60
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 60,
            "tick": 10,
            "kind": "total"
          },
          "operation": "movingAverage",
          "answer": "15",
          "unitLabel": [
            "m/s",
            "米／秒"
          ],
          "prompt": [
            "A coach wants the average speed while moving, excluding the stop. What is it in m/s? Explain which seconds count.",
            "教練只想知道移動期間的平均速率，不計停留時間。每秒平均走多少米？解釋要計算哪些時段。"
          ],
          "feedback": [
            "From 2 to 5 s the distance stays at 24 m. Moving time is 7 − 3 = 4 s. The average while moving is 60 ÷ 4 = 15 m/s.",
            "由第2秒至第5秒，總路程維持在24米。移動時間是7 − 3 = 4秒。移動期間的平均速率是60 ÷ 4 = 15米／秒。"
          ]
        },
        {
          "id": "p6-travelread-difficult-3-r2",
          "lesson": "p6-travelread",
          "objective": "6M4.8",
          "hint": [
            "Which interval changes and which two keep their lengths?",
            "哪一段時間改變了？哪兩段時間不變？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              5,
              7
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  26,
                  26,
                  65
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 70,
            "tick": 10,
            "kind": "total"
          },
          "operation": "newStop",
          "answer": "5",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "Suppose the stop lasts only 1 s. Both moving parts stay the same. How many seconds will the whole trip take? Explain.",
            "假設只停留1秒，兩段移動的路程和速率不變。全程需時多少秒？解釋原因。"
          ],
          "feedback": [
            "The original stop lasted 5 − 2 = 3 s. A 1 s stop saves 2 s, so the trip now takes 7 − 2 = 5 s.",
            "原本停了5 − 2 = 3秒。改為停1秒，節省了2秒，全程需時7 − 2 = 5秒。"
          ],
          "stopSeconds": 1
        }
      ]
    },
    {
      "id": "p6-travelreturn",
      "title": [
        "Stops and return journeys",
        "停留與回程"
      ],
      "teach": [
        [
          "Read the vertical label. A flat part means no movement in this model.",
          "先讀縱軸標籤，本模型的水平部分表示停下。"
        ]
      ],
      "practical": [
        "Move a toy along a straight track, stop, then return. Draw distance from the start.",
        "讓玩具沿直線走、停下、回程，畫出離起點距離圖。"
      ],
      "model": 1,
      "together": [
        {
          "id": "p6-travelreturn-together-1",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "choice",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  9,
                  9,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 10,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "direction",
          "first": 2,
          "last": 3,
          "options": [
            [
              "away",
              [
                "Travels away from the start",
                "遠離起點"
              ]
            ],
            [
              "back",
              [
                "Returns towards the start",
                "返回起點"
              ]
            ],
            [
              "stop",
              [
                "Stays still",
                "停下不動"
              ]
            ]
          ],
          "answer": "back",
          "prompt": [
            "What happens from 5 s to 9 s?",
            "從5秒至9秒發生甚麼事？"
          ],
          "feedback": [
            "Distance from the start decreases as the toy returns.",
            "玩具回程時，離起點距離減少。"
          ]
        },
        {
          "id": "p6-travelreturn-together-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  12,
                  12,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 15,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "total",
          "answer": "24",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "How far does the toy travel altogether?",
            "玩具總共走了多少米？"
          ],
          "feedback": [
            "Out 12 m and back 12 m: 24 m.",
            "去程12米，回程12米，共24米。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-travelreturn-easy-1",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  15,
                  15,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 15,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "read",
          "index": 3,
          "answer": "0",
          "unitLabel": [
            "m from the start",
            "米（離起點）"
          ],
          "prompt": [
            "At 9 s, how far is the toy from the start?",
            "在9秒時，玩具離起點多少米？"
          ],
          "feedback": [
            "It is back at the start: 0 m away. Its total journey is not zero.",
            "已回到起點，相距0米，但總路程並非零。"
          ]
        },
        {
          "id": "p6-travelreturn-easy-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  18,
                  18,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 20,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "rest",
          "first": 1,
          "last": 2,
          "answer": "2",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "How long does the toy stay 18 m from the start?",
            "玩具在離起點18米處停留了多少秒？"
          ],
          "feedback": [
            "5 − 3 = 2 s.",
            "5−3＝2秒。"
          ]
        },
        {
          "id": "p6-travelreturn-easy-3",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "choice",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  21,
                  21,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 25,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "direction",
          "first": 2,
          "last": 3,
          "options": [
            [
              "back",
              [
                "Returns towards the start",
                "返回起點"
              ]
            ],
            [
              "stop",
              [
                "Stays still",
                "停下不動"
              ]
            ],
            [
              "away",
              [
                "Travels away from the start",
                "遠離起點"
              ]
            ]
          ],
          "answer": "back",
          "prompt": [
            "What happens from 5 s to 9 s?",
            "從5秒至9秒發生甚麼事？"
          ],
          "feedback": [
            "Distance from the start decreases as the toy returns.",
            "玩具回程時，離起點距離減少。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-travelreturn-normal-1",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  24,
                  24,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 25,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "total",
          "answer": "48",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "How far does the toy travel altogether?",
            "玩具總共走了多少米？"
          ],
          "feedback": [
            "Out 24 m and back 24 m: 48 m.",
            "去程24米，回程24米，共48米。"
          ]
        },
        {
          "id": "p6-travelreturn-normal-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  27,
                  27,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 30,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "read",
          "index": 3,
          "answer": "0",
          "unitLabel": [
            "m from the start",
            "米（離起點）"
          ],
          "prompt": [
            "At 9 s, how far is the toy from the start?",
            "在9秒時，玩具離起點多少米？"
          ],
          "feedback": [
            "It is back at the start: 0 m away. Its total journey is not zero.",
            "已回到起點，相距0米，但總路程並非零。"
          ]
        },
        {
          "id": "p6-travelreturn-normal-3",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  30,
                  30,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 30,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "rest",
          "first": 1,
          "last": 2,
          "answer": "2",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "How long does the toy stay 30 m from the start?",
            "玩具在離起點30米處停留了多少秒？"
          ],
          "feedback": [
            "5 − 3 = 2 s.",
            "5−3＝2秒。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-travelreturn-difficult-1",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "choice",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  33,
                  33,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 35,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "direction",
          "first": 2,
          "last": 3,
          "options": [
            [
              "stop",
              [
                "Stays still",
                "停下不動"
              ]
            ],
            [
              "away",
              [
                "Travels away from the start",
                "遠離起點"
              ]
            ],
            [
              "back",
              [
                "Returns towards the start",
                "返回起點"
              ]
            ]
          ],
          "answer": "back",
          "prompt": [
            "What happens from 5 s to 9 s?",
            "從5秒至9秒發生甚麼事？"
          ],
          "feedback": [
            "Distance from the start decreases as the toy returns.",
            "玩具回程時，離起點距離減少。"
          ]
        },
        {
          "id": "p6-travelreturn-difficult-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  36,
                  36,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 40,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "total",
          "answer": "72",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "How far does the toy travel altogether?",
            "玩具總共走了多少米？"
          ],
          "feedback": [
            "Out 36 m and back 36 m: 72 m.",
            "去程36米，回程36米，共72米。"
          ]
        },
        {
          "id": "p6-travelreturn-difficult-3",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Read the vertical label. A flat part means no movement in this model.",
            "先讀縱軸標籤，本模型的水平部分表示停下。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              3,
              5,
              9
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  39,
                  39,
                  0
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Distance from start (m)",
              "離起點距離（米）"
            ],
            "min": 0,
            "max": 40,
            "tick": 5,
            "kind": "fromstart"
          },
          "operation": "read",
          "index": 3,
          "answer": "0",
          "unitLabel": [
            "m from the start",
            "米（離起點）"
          ],
          "prompt": [
            "At 9 s, how far is the toy from the start?",
            "在9秒時，玩具離起點多少米？"
          ],
          "feedback": [
            "It is back at the start: 0 m away. Its total journey is not zero.",
            "已回到起點，相距0米，但總路程並非零。"
          ]
        }
      ]
    },
    {
      "id": "p6-findspeed",
      "title": [
        "Find speed",
        "求速率"
      ],
      "teach": [
        [
          "Speed = distance ÷ time. Match the time unit first.",
          "速率＝距離÷時間，先統一時間單位。"
        ]
      ],
      "practical": [
        "Measure a safe toy journey twice. Record distance, time and calculated speed.",
        "安全量度玩具行程兩次，記錄距離、時間及算出的速率。"
      ],
      "model": 2,
      "together": [
        {
          "id": "p6-findspeed-together-1",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "5",
          "time": "2",
          "distance": "10",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "5",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "A vehicle travels steadily for 2 s, covering 10 m. Find its speed in m/s.",
            "車輛穩定地走了2秒，共10米，速率是多少m/s？"
          ],
          "feedback": [
            "10 ÷ 2 = 5 m/s.",
            "10÷2＝5 m/s。"
          ]
        },
        {
          "id": "p6-findspeed-together-2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "6",
          "time": "3",
          "distance": "18",
          "unit": "km/h",
          "givenTime": "3",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "6",
          "unitLabel": [
            "km/h",
            "km/h"
          ],
          "prompt": [
            "A vehicle travels steadily for 3 h, covering 18 km. Find its speed in km/h.",
            "車輛穩定地走了3小時，共18公里，速率是多少km/h？"
          ],
          "feedback": [
            "18 ÷ 3 = 6 km/h.",
            "18÷3＝6 km/h。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-findspeed-easy-1",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "7",
          "time": "4",
          "distance": "28",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "7",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "A vehicle travels steadily for 4 s, covering 28 m. Find its speed in m/s.",
            "車輛穩定地走了4秒，共28米，速率是多少m/s？"
          ],
          "feedback": [
            "28 ÷ 4 = 7 m/s.",
            "28÷4＝7 m/s。"
          ]
        },
        {
          "id": "p6-findspeed-easy-2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "8",
          "time": "5",
          "distance": "40",
          "unit": "km/h",
          "givenTime": "5",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "8",
          "unitLabel": [
            "km/h",
            "km/h"
          ],
          "prompt": [
            "A vehicle travels steadily for 5 h, covering 40 km. Find its speed in km/h.",
            "車輛穩定地走了5小時，共40公里，速率是多少km/h？"
          ],
          "feedback": [
            "40 ÷ 5 = 8 km/h.",
            "40÷5＝8 km/h。"
          ]
        },
        {
          "id": "p6-findspeed-easy-3",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "9",
          "time": "2",
          "distance": "18",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "9",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "A vehicle travels steadily for 2 s, covering 18 m. Find its speed in m/s.",
            "車輛穩定地走了2秒，共18米，速率是多少m/s？"
          ],
          "feedback": [
            "18 ÷ 2 = 9 m/s.",
            "18÷2＝9 m/s。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-findspeed-normal-1",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "10",
          "time": "3/2",
          "distance": "15",
          "unit": "km/h",
          "givenTime": "90",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "10",
          "unitLabel": [
            "km/h",
            "km/h"
          ],
          "prompt": [
            "A vehicle travels steadily for 90 min, covering 15 km. Find its speed in km/h.",
            "車輛穩定地走了90分鐘，共15公里，速率是多少km/h？"
          ],
          "feedback": [
            "90 min = 3/2 h. 15 ÷ 3/2 = 10 km/h.",
            "90分鐘＝3/2小時。15÷3/2＝10 km/h。"
          ]
        },
        {
          "id": "p6-findspeed-normal-2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "9/2",
          "time": "4",
          "distance": "18",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "9/2",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "A vehicle travels steadily for 4 s, covering 18 m. Find its speed in m/s.",
            "車輛穩定地走了4秒，共18米，速率是多少m/s？"
          ],
          "feedback": [
            "18 ÷ 4 = 9/2 m/s.",
            "18÷4＝9/2 m/s。"
          ]
        },
        {
          "id": "p6-findspeed-normal-3",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "12",
          "time": "5",
          "distance": "60",
          "unit": "km/h",
          "givenTime": "5",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "12",
          "unitLabel": [
            "km/h",
            "km/h"
          ],
          "prompt": [
            "A vehicle travels steadily for 5 h, covering 60 km. Find its speed in km/h.",
            "車輛穩定地走了5小時，共60公里，速率是多少km/h？"
          ],
          "feedback": [
            "60 ÷ 5 = 12 km/h.",
            "60÷5＝12 km/h。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-findspeed-difficult-1",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "11/2",
          "time": "2",
          "distance": "11",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "11/2",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "A vehicle travels steadily for 2 s, covering 11 m. Find its speed in m/s.",
            "車輛穩定地走了2秒，共11米，速率是多少m/s？"
          ],
          "feedback": [
            "11 ÷ 2 = 11/2 m/s.",
            "11÷2＝11/2 m/s。"
          ],
          "estimate": true
        },
        {
          "id": "p6-findspeed-difficult-2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "14",
          "time": "3/2",
          "distance": "21",
          "unit": "km/h",
          "givenTime": "90",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "14",
          "unitLabel": [
            "km/h",
            "km/h"
          ],
          "prompt": [
            "A vehicle travels steadily for 90 min, covering 21 km. Find its speed in km/h.",
            "車輛穩定地走了90分鐘，共21公里，速率是多少km/h？"
          ],
          "feedback": [
            "90 min = 3/2 h. 21 ÷ 3/2 = 14 km/h.",
            "90分鐘＝3/2小時。21÷3/2＝14 km/h。"
          ]
        },
        {
          "id": "p6-findspeed-difficult-3",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Speed = distance ÷ time. Match the time unit first.",
            "速率＝距離÷時間，先統一時間單位。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "speed",
          "speed": "15",
          "time": "4",
          "distance": "60",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "15",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "A vehicle travels steadily for 4 s, covering 60 m. Find its speed in m/s.",
            "車輛穩定地走了4秒，共60米，速率是多少m/s？"
          ],
          "feedback": [
            "60 ÷ 4 = 15 m/s.",
            "60÷4＝15 m/s。"
          ]
        }
      ]
    },
    {
      "id": "p6-finddistance",
      "title": [
        "Find distance",
        "求距離"
      ],
      "teach": [
        [
          "At a steady speed, distance = speed × time.",
          "速率穩定時，距離＝速率×時間。"
        ]
      ],
      "practical": [
        "Predict a toy’s distance from a measured steady speed. Test and compare.",
        "用量得的穩定速率預測玩具走的距離，試驗並比較。"
      ],
      "model": 3,
      "together": [
        {
          "id": "p6-finddistance-together-1",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "5",
          "time": "2",
          "distance": "10",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "10",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A vehicle travels steadily at 5 m/s for 2 s. How far does it travel?",
            "車輛以穩定速率5 m/s走了2秒，走了多少米？"
          ],
          "feedback": [
            "5 × 2 = 10 m.",
            "5×2＝10米。"
          ]
        },
        {
          "id": "p6-finddistance-together-2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "6",
          "time": "3",
          "distance": "18",
          "unit": "km/h",
          "givenTime": "3",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "18",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A vehicle travels steadily at 6 km/h for 3 h. How far does it travel?",
            "車輛以穩定速率6 km/h走了3小時，走了多少公里？"
          ],
          "feedback": [
            "6 × 3 = 18 km.",
            "6×3＝18公里。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-finddistance-easy-1",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "7",
          "time": "4",
          "distance": "28",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "28",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A vehicle travels steadily at 7 m/s for 4 s. How far does it travel?",
            "車輛以穩定速率7 m/s走了4秒，走了多少米？"
          ],
          "feedback": [
            "7 × 4 = 28 m.",
            "7×4＝28米。"
          ]
        },
        {
          "id": "p6-finddistance-easy-2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "8",
          "time": "5",
          "distance": "40",
          "unit": "km/h",
          "givenTime": "5",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "40",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A vehicle travels steadily at 8 km/h for 5 h. How far does it travel?",
            "車輛以穩定速率8 km/h走了5小時，走了多少公里？"
          ],
          "feedback": [
            "8 × 5 = 40 km.",
            "8×5＝40公里。"
          ]
        },
        {
          "id": "p6-finddistance-easy-3",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "9",
          "time": "2",
          "distance": "18",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "18",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A vehicle travels steadily at 9 m/s for 2 s. How far does it travel?",
            "車輛以穩定速率9 m/s走了2秒，走了多少米？"
          ],
          "feedback": [
            "9 × 2 = 18 m.",
            "9×2＝18米。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-finddistance-normal-1",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "10",
          "time": "3/2",
          "distance": "15",
          "unit": "km/h",
          "givenTime": "90",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "15",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A vehicle travels steadily at 10 km/h for 90 min. How far does it travel?",
            "車輛以穩定速率10 km/h走了90分鐘，走了多少公里？"
          ],
          "feedback": [
            "90 min = 3/2 h. 10 × 3/2 = 15 km.",
            "90分鐘＝3/2小時。10×3/2＝15公里。"
          ]
        },
        {
          "id": "p6-finddistance-normal-2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "9/2",
          "time": "4",
          "distance": "18",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "18",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A vehicle travels steadily at 9/2 m/s for 4 s. How far does it travel?",
            "車輛以穩定速率9/2 m/s走了4秒，走了多少米？"
          ],
          "feedback": [
            "9/2 × 4 = 18 m.",
            "9/2×4＝18米。"
          ]
        },
        {
          "id": "p6-finddistance-normal-3",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "12",
          "time": "5",
          "distance": "60",
          "unit": "km/h",
          "givenTime": "5",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "60",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A vehicle travels steadily at 12 km/h for 5 h. How far does it travel?",
            "車輛以穩定速率12 km/h走了5小時，走了多少公里？"
          ],
          "feedback": [
            "12 × 5 = 60 km.",
            "12×5＝60公里。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-finddistance-difficult-1",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "11/2",
          "time": "2",
          "distance": "11",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "11",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A vehicle travels steadily at 11/2 m/s for 2 s. How far does it travel?",
            "車輛以穩定速率11/2 m/s走了2秒，走了多少米？"
          ],
          "feedback": [
            "11/2 × 2 = 11 m.",
            "11/2×2＝11米。"
          ],
          "estimate": true
        },
        {
          "id": "p6-finddistance-difficult-2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "14",
          "time": "3/2",
          "distance": "21",
          "unit": "km/h",
          "givenTime": "90",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "21",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A vehicle travels steadily at 14 km/h for 90 min. How far does it travel?",
            "車輛以穩定速率14 km/h走了90分鐘，走了多少公里？"
          ],
          "feedback": [
            "90 min = 3/2 h. 14 × 3/2 = 21 km.",
            "90分鐘＝3/2小時。14×3/2＝21公里。"
          ]
        },
        {
          "id": "p6-finddistance-difficult-3",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At a steady speed, distance = speed × time.",
            "速率穩定時，距離＝速率×時間。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "15",
          "time": "4",
          "distance": "60",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "60",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A vehicle travels steadily at 15 m/s for 4 s. How far does it travel?",
            "車輛以穩定速率15 m/s走了4秒，走了多少米？"
          ],
          "feedback": [
            "15 × 4 = 60 m.",
            "15×4＝60米。"
          ]
        }
      ]
    },
    {
      "id": "p6-findtime",
      "title": [
        "Find time",
        "求時間"
      ],
      "teach": [
        [
          "Time = distance ÷ speed. State the time unit.",
          "時間＝距離÷速率，寫清時間單位。"
        ]
      ],
      "practical": [
        "Predict a travel time. Measure it and explain any difference.",
        "預測行程時間，實際量度並解釋差異。"
      ],
      "model": 4,
      "together": [
        {
          "id": "p6-findtime-together-1",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "5",
          "time": "2",
          "distance": "10",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "2",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A vehicle travels 10 m at a steady 5 m/s. How many seconds does it take?",
            "車輛以穩定速率5 m/s走10米，需多少秒？"
          ],
          "feedback": [
            "10 ÷ 5 = 2 s.",
            "10÷5＝2秒。"
          ]
        },
        {
          "id": "p6-findtime-together-2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "6",
          "time": "3",
          "distance": "18",
          "unit": "km/h",
          "givenTime": "3",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "3",
          "answerTimeUnit": "h",
          "unitLabel": [
            "h",
            "小時"
          ],
          "prompt": [
            "A vehicle travels 18 km at a steady 6 km/h. How many hours does it take?",
            "車輛以穩定速率6 km/h走18公里，需多少小時？"
          ],
          "feedback": [
            "18 ÷ 6 = 3 h.",
            "18÷6＝3小時。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-findtime-easy-1",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "7",
          "time": "4",
          "distance": "28",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "4",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A vehicle travels 28 m at a steady 7 m/s. How many seconds does it take?",
            "車輛以穩定速率7 m/s走28米，需多少秒？"
          ],
          "feedback": [
            "28 ÷ 7 = 4 s.",
            "28÷7＝4秒。"
          ]
        },
        {
          "id": "p6-findtime-easy-2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "8",
          "time": "5",
          "distance": "40",
          "unit": "km/h",
          "givenTime": "5",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "5",
          "answerTimeUnit": "h",
          "unitLabel": [
            "h",
            "小時"
          ],
          "prompt": [
            "A vehicle travels 40 km at a steady 8 km/h. How many hours does it take?",
            "車輛以穩定速率8 km/h走40公里，需多少小時？"
          ],
          "feedback": [
            "40 ÷ 8 = 5 h.",
            "40÷8＝5小時。"
          ]
        },
        {
          "id": "p6-findtime-easy-3",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "9",
          "time": "2",
          "distance": "18",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "2",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A vehicle travels 18 m at a steady 9 m/s. How many seconds does it take?",
            "車輛以穩定速率9 m/s走18米，需多少秒？"
          ],
          "feedback": [
            "18 ÷ 9 = 2 s.",
            "18÷9＝2秒。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-findtime-normal-1",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "10",
          "time": "3/2",
          "distance": "15",
          "unit": "km/h",
          "givenTime": "90",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "90",
          "answerTimeUnit": "min",
          "unitLabel": [
            "min",
            "分鐘"
          ],
          "prompt": [
            "A vehicle travels 15 km at a steady 10 km/h. How many minutes does it take?",
            "車輛以穩定速率10 km/h走15公里，需多少分鐘？"
          ],
          "feedback": [
            "15 ÷ 10 = 3/2 h = 90 min.",
            "15÷10＝3/2小時＝90分鐘。"
          ]
        },
        {
          "id": "p6-findtime-normal-2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "9/2",
          "time": "4",
          "distance": "18",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "4",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A vehicle travels 18 m at a steady 9/2 m/s. How many seconds does it take?",
            "車輛以穩定速率9/2 m/s走18米，需多少秒？"
          ],
          "feedback": [
            "18 ÷ 9/2 = 4 s.",
            "18÷9/2＝4秒。"
          ]
        },
        {
          "id": "p6-findtime-normal-3",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "12",
          "time": "5",
          "distance": "60",
          "unit": "km/h",
          "givenTime": "5",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "5",
          "answerTimeUnit": "h",
          "unitLabel": [
            "h",
            "小時"
          ],
          "prompt": [
            "A vehicle travels 60 km at a steady 12 km/h. How many hours does it take?",
            "車輛以穩定速率12 km/h走60公里，需多少小時？"
          ],
          "feedback": [
            "60 ÷ 12 = 5 h.",
            "60÷12＝5小時。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-findtime-difficult-1",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "11/2",
          "time": "2",
          "distance": "11",
          "unit": "m/s",
          "givenTime": "2",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "2",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A vehicle travels 11 m at a steady 11/2 m/s. How many seconds does it take?",
            "車輛以穩定速率11/2 m/s走11米，需多少秒？"
          ],
          "feedback": [
            "11 ÷ 11/2 = 2 s.",
            "11÷11/2＝2秒。"
          ],
          "estimate": true
        },
        {
          "id": "p6-findtime-difficult-2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "14",
          "time": "3/2",
          "distance": "21",
          "unit": "km/h",
          "givenTime": "90",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "90",
          "answerTimeUnit": "min",
          "unitLabel": [
            "min",
            "分鐘"
          ],
          "prompt": [
            "A vehicle travels 21 km at a steady 14 km/h. How many minutes does it take?",
            "車輛以穩定速率14 km/h走21公里，需多少分鐘？"
          ],
          "feedback": [
            "21 ÷ 14 = 3/2 h = 90 min.",
            "21÷14＝3/2小時＝90分鐘。"
          ]
        },
        {
          "id": "p6-findtime-difficult-3",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Time = distance ÷ speed. State the time unit.",
            "時間＝距離÷速率，寫清時間單位。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "15",
          "time": "4",
          "distance": "60",
          "unit": "m/s",
          "givenTime": "4",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "4",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A vehicle travels 60 m at a steady 15 m/s. How many seconds does it take?",
            "車輛以穩定速率15 m/s走60米，需多少秒？"
          ],
          "feedback": [
            "60 ÷ 15 = 4 s.",
            "60÷15＝4秒。"
          ]
        }
      ]
    },
    {
      "id": "p6-journeyproblems",
      "title": [
        "Connect the journey",
        "連起整段行程"
      ],
      "teach": [
        [
          "Add the distances and times. Include any stop in the whole journey.",
          "把各段距離和時間相加，整段時間包括停留。"
        ]
      ],
      "practical": [
        "Record two moving stages and a stop. Keep total distance and total time.",
        "記錄兩段移動及一次停留，保留總距離和總時間。"
      ],
      "model": 5,
      "together": [
        {
          "id": "p6-journeyproblems-together-1",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  6,
                  6,
                  15
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 15,
            "tick": 5,
            "kind": "total"
          },
          "operation": "segmentspeed",
          "first": 2,
          "last": 3,
          "answer": "9/4",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "Find the steady speed from 4 s to 8 s.",
            "求從4秒至8秒的穩定速率。"
          ],
          "feedback": [
            "(15 − 6) ÷ (8 − 4) = 9/4 m/s.",
            "(15−6)÷(8−4)＝9/4 m/s。"
          ]
        },
        {
          "id": "p6-journeyproblems-together-2",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  8,
                  8,
                  24
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 25,
            "tick": 5,
            "kind": "total"
          },
          "operation": "average",
          "answer": "3",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "What is the average speed for all 8 s, including the stop?",
            "包括停留在內，整段8秒的平均速率是多少？"
          ],
          "feedback": [
            "Total distance ÷ total time = 24 ÷ 8 = 3 m/s.",
            "總路程÷總時間＝24÷8＝3 m/s。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-journeyproblems-easy-1",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "choice",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  10,
                  10,
                  35
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 35,
            "tick": 5,
            "kind": "total"
          },
          "operation": "comparesegments",
          "a": [
            0,
            1
          ],
          "b": [
            2,
            3
          ],
          "options": [
            [
              "same",
              [
                "Same speed",
                "速率相同"
              ]
            ],
            [
              "first",
              [
                "First moving part",
                "第一段移動"
              ]
            ],
            [
              "last",
              [
                "Last moving part",
                "最後一段移動"
              ]
            ]
          ],
          "answer": "last",
          "prompt": [
            "Compare the two moving parts. Which is faster?",
            "比較兩段移動，哪段較快？"
          ],
          "feedback": [
            "First: 5 m/s. Last: 25/4 m/s. Compare distance per time, not height.",
            "第一段：5 m/s；最後一段：25/4 m/s。比較每單位時間的距離，並非點的高度。"
          ]
        },
        {
          "id": "p6-journeyproblems-easy-2",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  12,
                  12,
                  30
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 30,
            "tick": 5,
            "kind": "total"
          },
          "operation": "elapsed",
          "first": 0,
          "last": 3,
          "answer": "8",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "How long is the whole journey, including the stop?",
            "包括停留在內，整段行程用了多少秒？"
          ],
          "feedback": [
            "The journey lasts 8 − 0 = 8 s, including 2 s at rest.",
            "全程8−0＝8秒，包括停留2秒。"
          ]
        },
        {
          "id": "p6-journeyproblems-easy-3",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  14,
                  14,
                  42
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 45,
            "tick": 5,
            "kind": "total"
          },
          "operation": "segmentspeed",
          "first": 2,
          "last": 3,
          "answer": "7",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "Find the steady speed from 4 s to 8 s.",
            "求從4秒至8秒的穩定速率。"
          ],
          "feedback": [
            "(42 − 14) ÷ (8 − 4) = 7 m/s.",
            "(42−14)÷(8−4)＝7 m/s。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-journeyproblems-normal-1",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  16,
                  16,
                  56
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 60,
            "tick": 5,
            "kind": "total"
          },
          "operation": "average",
          "answer": "7",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "What is the average speed for all 8 s, including the stop?",
            "包括停留在內，整段8秒的平均速率是多少？"
          ],
          "feedback": [
            "Total distance ÷ total time = 56 ÷ 8 = 7 m/s.",
            "總路程÷總時間＝56÷8＝7 m/s。"
          ]
        },
        {
          "id": "p6-journeyproblems-normal-2",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "choice",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  18,
                  18,
                  45
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 50,
            "tick": 10,
            "kind": "total"
          },
          "operation": "comparesegments",
          "a": [
            0,
            1
          ],
          "b": [
            2,
            3
          ],
          "options": [
            [
              "first",
              [
                "First moving part",
                "第一段移動"
              ]
            ],
            [
              "last",
              [
                "Last moving part",
                "最後一段移動"
              ]
            ],
            [
              "same",
              [
                "Same speed",
                "速率相同"
              ]
            ]
          ],
          "answer": "first",
          "prompt": [
            "Compare the two moving parts. Which is faster?",
            "比較兩段移動，哪段較快？"
          ],
          "feedback": [
            "First: 9 m/s. Last: 27/4 m/s. Compare distance per time, not height.",
            "第一段：9 m/s；最後一段：27/4 m/s。比較每單位時間的距離，並非點的高度。"
          ]
        },
        {
          "id": "p6-journeyproblems-normal-3",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  20,
                  20,
                  60
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 60,
            "tick": 10,
            "kind": "total"
          },
          "operation": "elapsed",
          "first": 0,
          "last": 3,
          "answer": "8",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "How long is the whole journey, including the stop?",
            "包括停留在內，整段行程用了多少秒？"
          ],
          "feedback": [
            "The journey lasts 8 − 0 = 8 s, including 2 s at rest.",
            "全程8−0＝8秒，包括停留2秒。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-journeyproblems-difficult-1",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  22,
                  22,
                  77
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 80,
            "tick": 10,
            "kind": "total"
          },
          "operation": "segmentspeed",
          "first": 2,
          "last": 3,
          "answer": "55/4",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "Find the steady speed from 4 s to 8 s.",
            "求從4秒至8秒的穩定速率。"
          ],
          "feedback": [
            "(77 − 22) ÷ (8 − 4) = 55/4 m/s.",
            "(77−22)÷(8−4)＝55/4 m/s。"
          ]
        },
        {
          "id": "p6-journeyproblems-difficult-2",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  24,
                  24,
                  60
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 60,
            "tick": 10,
            "kind": "total"
          },
          "operation": "average",
          "answer": "15/2",
          "unitLabel": [
            "m/s",
            "m/s"
          ],
          "prompt": [
            "What is the average speed for all 8 s, including the stop?",
            "包括停留在內，整段8秒的平均速率是多少？"
          ],
          "feedback": [
            "Total distance ÷ total time = 60 ÷ 8 = 15/2 m/s.",
            "總路程÷總時間＝60÷8＝15/2 m/s。"
          ]
        },
        {
          "id": "p6-journeyproblems-difficult-3",
          "lesson": "p6-journeyproblems",
          "objective": "6M4.9",
          "hint": [
            "Add the distances and times. Include any stop in the whole journey.",
            "把各段距離和時間相加，整段時間包括停留。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "choice",
          "travelFigure": {
            "times": [
              0,
              2,
              4,
              8
            ],
            "series": [
              {
                "name": [
                  "Journey",
                  "行程"
                ],
                "values": [
                  0,
                  26,
                  26,
                  78
                ]
              }
            ],
            "title": [
              "A model journey",
              "模型行程"
            ],
            "xLabel": [
              "Time (s)",
              "時間（秒）"
            ],
            "yLabel": [
              "Total distance (m)",
              "總路程（米）"
            ],
            "min": 0,
            "max": 80,
            "tick": 10,
            "kind": "total"
          },
          "operation": "comparesegments",
          "a": [
            0,
            1
          ],
          "b": [
            2,
            3
          ],
          "options": [
            [
              "last",
              [
                "Last moving part",
                "最後一段移動"
              ]
            ],
            [
              "same",
              [
                "Same speed",
                "速率相同"
              ]
            ],
            [
              "first",
              [
                "First moving part",
                "第一段移動"
              ]
            ]
          ],
          "answer": "same",
          "prompt": [
            "Compare the two moving parts. Which is faster?",
            "比較兩段移動，哪段較快？"
          ],
          "feedback": [
            "First: 13 m/s. Last: 13 m/s. Compare distance per time, not height.",
            "第一段：13 m/s；最後一段：13 m/s。比較每單位時間的距離，並非點的高度。"
          ]
        }
      ]
    }
  ],
  "checks": [
    {
      "id": "p6-trcheck-1",
      "lesson": "p6-travelread",
      "objective": "6M4.8",
      "hint": [
        "Read the time, then the labelled distance.",
        "先讀時間，再讀標示的距離。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "travelFigure": {
        "times": [
          0,
          2,
          5,
          7
        ],
        "series": [
          {
            "name": [
              "Journey",
              "行程"
            ],
            "values": [
              0,
              28,
              28,
              70
            ]
          }
        ],
        "title": [
          "A model journey",
          "模型行程"
        ],
        "xLabel": [
          "Time (s)",
          "時間（秒）"
        ],
        "yLabel": [
          "Total distance (m)",
          "總路程（米）"
        ],
        "min": 0,
        "max": 70,
        "tick": 10,
        "kind": "total"
      },
      "operation": "segmentdistance",
      "first": 2,
      "last": 3,
      "answer": "42",
      "unitLabel": [
        "m",
        "米"
      ],
      "prompt": [
        "How far is travelled from 5 s to 7 s?",
        "從5秒至7秒走了多少米？"
      ],
      "feedback": [
        "70 − 28 = 42 m.",
        "70−28＝42米。"
      ]
    },
    {
      "id": "p6-trcheck-2",
      "lesson": "p6-travelread",
      "objective": "6M4.8",
      "hint": [
        "Read the time, then the labelled distance.",
        "先讀時間，再讀標示的距離。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "travelFigure": {
        "times": [
          0,
          2,
          5,
          7
        ],
        "series": [
          {
            "name": [
              "Journey",
              "行程"
            ],
            "values": [
              0,
              30,
              30,
              75
            ]
          }
        ],
        "title": [
          "A model journey",
          "模型行程"
        ],
        "xLabel": [
          "Time (s)",
          "時間（秒）"
        ],
        "yLabel": [
          "Total distance (m)",
          "總路程（米）"
        ],
        "min": 0,
        "max": 80,
        "tick": 10,
        "kind": "total"
      },
      "operation": "read",
      "index": 3,
      "answer": "75",
      "unitLabel": [
        "m",
        "米"
      ],
      "prompt": [
        "At 7 s, what is the total distance travelled?",
        "在7秒時，總共走了多少米？"
      ],
      "feedback": [
        "The point at 7 s is 75 m.",
        "7秒的點表示75米。"
      ]
    },
    {
      "id": "p6-trcheck-3",
      "lesson": "p6-travelreturn",
      "objective": "6M4.8",
      "hint": [
        "Read the vertical label. A flat part means no movement in this model.",
        "先讀縱軸標籤，本模型的水平部分表示停下。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "travelFigure": {
        "times": [
          0,
          3,
          5,
          9
        ],
        "series": [
          {
            "name": [
              "Journey",
              "行程"
            ],
            "values": [
              0,
              42,
              42,
              0
            ]
          }
        ],
        "title": [
          "A model journey",
          "模型行程"
        ],
        "xLabel": [
          "Time (s)",
          "時間（秒）"
        ],
        "yLabel": [
          "Distance from start (m)",
          "離起點距離（米）"
        ],
        "min": 0,
        "max": 45,
        "tick": 5,
        "kind": "fromstart"
      },
      "operation": "rest",
      "first": 1,
      "last": 2,
      "answer": "2",
      "unitLabel": [
        "s",
        "秒"
      ],
      "prompt": [
        "How long does the toy stay 42 m from the start?",
        "玩具在離起點42米處停留了多少秒？"
      ],
      "feedback": [
        "5 − 3 = 2 s.",
        "5−3＝2秒。"
      ]
    },
    {
      "id": "p6-trcheck-4",
      "lesson": "p6-travelreturn",
      "objective": "6M4.8",
      "hint": [
        "Read the vertical label. A flat part means no movement in this model.",
        "先讀縱軸標籤，本模型的水平部分表示停下。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "choice",
      "travelFigure": {
        "times": [
          0,
          3,
          5,
          9
        ],
        "series": [
          {
            "name": [
              "Journey",
              "行程"
            ],
            "values": [
              0,
              45,
              45,
              0
            ]
          }
        ],
        "title": [
          "A model journey",
          "模型行程"
        ],
        "xLabel": [
          "Time (s)",
          "時間（秒）"
        ],
        "yLabel": [
          "Distance from start (m)",
          "離起點距離（米）"
        ],
        "min": 0,
        "max": 45,
        "tick": 5,
        "kind": "fromstart"
      },
      "operation": "direction",
      "first": 2,
      "last": 3,
      "options": [
        [
          "away",
          [
            "Travels away from the start",
            "遠離起點"
          ]
        ],
        [
          "back",
          [
            "Returns towards the start",
            "返回起點"
          ]
        ],
        [
          "stop",
          [
            "Stays still",
            "停下不動"
          ]
        ]
      ],
      "answer": "back",
      "prompt": [
        "What happens from 5 s to 9 s?",
        "從5秒至9秒發生甚麼事？"
      ],
      "feedback": [
        "Distance from the start decreases as the toy returns.",
        "玩具回程時，離起點距離減少。"
      ]
    },
    {
      "id": "p6-trcheck-5",
      "lesson": "p6-findspeed",
      "objective": "6M4.9",
      "hint": [
        "Speed = distance ÷ time. Match the time unit first.",
        "速率＝距離÷時間，先統一時間單位。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "operation": "speed",
      "speed": "7",
      "time": "5",
      "distance": "35",
      "unit": "km/h",
      "givenTime": "5",
      "givenTimeUnit": "h",
      "convertTime": false,
      "answer": "7",
      "unitLabel": [
        "km/h",
        "km/h"
      ],
      "prompt": [
        "A vehicle travels steadily for 5 h, covering 35 km. Find its speed in km/h.",
        "車輛穩定地走了5小時，共35公里，速率是多少km/h？"
      ],
      "feedback": [
        "35 ÷ 5 = 7 km/h.",
        "35÷5＝7 km/h。"
      ]
    },
    {
      "id": "p6-trcheck-6",
      "lesson": "p6-findspeed",
      "objective": "6M4.9",
      "hint": [
        "Speed = distance ÷ time. Match the time unit first.",
        "速率＝距離÷時間，先統一時間單位。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "operation": "speed",
      "speed": "17",
      "time": "60",
      "distance": "1020",
      "unit": "m/s",
      "givenTime": "1",
      "givenTimeUnit": "min",
      "convertTime": true,
      "answer": "17",
      "unitLabel": [
        "m/s",
        "m/s"
      ],
      "prompt": [
        "A vehicle travels steadily for 1 min, covering 1020 m. Find its speed in m/s.",
        "車輛穩定地走了1分鐘，共1020米，速率是多少m/s？"
      ],
      "feedback": [
        "1 min = 60 s. 1020 ÷ 60 = 17 m/s.",
        "1分鐘＝60秒。1020÷60＝17 m/s。"
      ]
    },
    {
      "id": "p6-trcheck-7",
      "lesson": "p6-finddistance",
      "objective": "6M4.9",
      "hint": [
        "At a steady speed, distance = speed × time.",
        "速率穩定時，距離＝速率×時間。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "operation": "distance",
      "speed": "7",
      "time": "5",
      "distance": "35",
      "unit": "km/h",
      "givenTime": "5",
      "givenTimeUnit": "h",
      "convertTime": false,
      "answer": "35",
      "unitLabel": [
        "km",
        "公里"
      ],
      "prompt": [
        "A vehicle travels steadily at 7 km/h for 5 h. How far does it travel?",
        "車輛以穩定速率7 km/h走了5小時，走了多少公里？"
      ],
      "feedback": [
        "7 × 5 = 35 km.",
        "7×5＝35公里。"
      ]
    },
    {
      "id": "p6-trcheck-8",
      "lesson": "p6-finddistance",
      "objective": "6M4.9",
      "hint": [
        "At a steady speed, distance = speed × time.",
        "速率穩定時，距離＝速率×時間。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "operation": "distance",
      "speed": "17",
      "time": "60",
      "distance": "1020",
      "unit": "m/s",
      "givenTime": "1",
      "givenTimeUnit": "min",
      "convertTime": true,
      "answer": "1020",
      "unitLabel": [
        "m",
        "米"
      ],
      "prompt": [
        "A vehicle travels steadily at 17 m/s for 1 min. How far does it travel?",
        "車輛以穩定速率17 m/s走了1分鐘，走了多少米？"
      ],
      "feedback": [
        "1 min = 60 s. 17 × 60 = 1020 m.",
        "1分鐘＝60秒。17×60＝1020米。"
      ]
    },
    {
      "id": "p6-trcheck-9",
      "lesson": "p6-findtime",
      "objective": "6M4.9",
      "hint": [
        "Time = distance ÷ speed. State the time unit.",
        "時間＝距離÷速率，寫清時間單位。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "operation": "time",
      "speed": "7",
      "time": "5",
      "distance": "35",
      "unit": "km/h",
      "givenTime": "5",
      "givenTimeUnit": "h",
      "convertTime": false,
      "answer": "5",
      "answerTimeUnit": "h",
      "unitLabel": [
        "h",
        "小時"
      ],
      "prompt": [
        "A vehicle travels 35 km at a steady 7 km/h. How many hours does it take?",
        "車輛以穩定速率7 km/h走35公里，需多少小時？"
      ],
      "feedback": [
        "35 ÷ 7 = 5 h.",
        "35÷7＝5小時。"
      ]
    },
    {
      "id": "p6-trcheck-10",
      "lesson": "p6-findtime",
      "objective": "6M4.9",
      "hint": [
        "Time = distance ÷ speed. State the time unit.",
        "時間＝距離÷速率，寫清時間單位。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "operation": "time",
      "speed": "17",
      "time": "60",
      "distance": "1020",
      "unit": "m/s",
      "givenTime": "1",
      "givenTimeUnit": "min",
      "convertTime": true,
      "answer": "1",
      "answerTimeUnit": "min",
      "unitLabel": [
        "min",
        "分鐘"
      ],
      "prompt": [
        "A vehicle travels 1020 m at a steady 17 m/s. How many minutes does it take?",
        "車輛以穩定速率17 m/s走1020米，需多少分鐘？"
      ],
      "feedback": [
        "1020 ÷ 17 = 60 s = 1 min.",
        "1020÷17＝60秒＝1分鐘。"
      ]
    },
    {
      "id": "p6-trcheck-11",
      "lesson": "p6-journeyproblems",
      "objective": "6M4.9",
      "hint": [
        "Add the distances and times. Include any stop in the whole journey.",
        "把各段距離和時間相加，整段時間包括停留。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "travelFigure": {
        "times": [
          0,
          2,
          4,
          8
        ],
        "series": [
          {
            "name": [
              "Journey",
              "行程"
            ],
            "values": [
              0,
              28,
              28,
              98
            ]
          }
        ],
        "title": [
          "A model journey",
          "模型行程"
        ],
        "xLabel": [
          "Time (s)",
          "時間（秒）"
        ],
        "yLabel": [
          "Total distance (m)",
          "總路程（米）"
        ],
        "min": 0,
        "max": 100,
        "tick": 10,
        "kind": "total"
      },
      "operation": "elapsed",
      "first": 0,
      "last": 3,
      "answer": "8",
      "unitLabel": [
        "s",
        "秒"
      ],
      "prompt": [
        "How long is the whole journey, including the stop?",
        "包括停留在內，整段行程用了多少秒？"
      ],
      "feedback": [
        "The journey lasts 8 − 0 = 8 s, including 2 s at rest.",
        "全程8−0＝8秒，包括停留2秒。"
      ]
    },
    {
      "id": "p6-trcheck-12",
      "lesson": "p6-journeyproblems",
      "objective": "6M4.9",
      "hint": [
        "Add the distances and times. Include any stop in the whole journey.",
        "把各段距離和時間相加，整段時間包括停留。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "value",
      "travelFigure": {
        "times": [
          0,
          2,
          4,
          8
        ],
        "series": [
          {
            "name": [
              "Journey",
              "行程"
            ],
            "values": [
              0,
              30,
              30,
              75
            ]
          }
        ],
        "title": [
          "A model journey",
          "模型行程"
        ],
        "xLabel": [
          "Time (s)",
          "時間（秒）"
        ],
        "yLabel": [
          "Total distance (m)",
          "總路程（米）"
        ],
        "min": 0,
        "max": 80,
        "tick": 10,
        "kind": "total"
      },
      "operation": "segmentspeed",
      "first": 2,
      "last": 3,
      "answer": "45/4",
      "unitLabel": [
        "m/s",
        "m/s"
      ],
      "prompt": [
        "Find the steady speed from 4 s to 8 s.",
        "求從4秒至8秒的穩定速率。"
      ],
      "feedback": [
        "(75 − 30) ÷ (8 − 4) = 45/4 m/s.",
        "(75−30)÷(8−4)＝45/4 m/s。"
      ]
    }
  ]
};
