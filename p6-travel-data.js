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
            "Find 7 s below the graph. Trace up to the line and across to the vertical scale.",
            "找出橫軸的 7 秒，向上找到折線，再向左讀數。"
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
            "Find the flat section at 8 m. Read the time at each end and subtract.",
            "找出 8 米處的水平線段，讀出兩端的時刻再相減。"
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
            "Read both distances at 5 s and 7 s. Find how much the reading changed.",
            "讀出第 5 秒和第 7 秒的距離，求兩個讀數的差。"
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
            "Find 7 s below the graph. Trace up to the line and across to the vertical scale.",
            "找出橫軸的 7 秒，向上找到折線，再向左讀數。"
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
            "Find the flat section at 14 m. Read the time at each end and subtract.",
            "找出 14 米處的水平線段，讀出兩端的時刻再相減。"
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
            "From 5 s to 9 s, compare each end’s distance from the start. What would a smaller reading mean?",
            "比較第 5 秒和第 9 秒離起點的距離。讀數變小表示甚麼？"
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
            "Distance from the start decreases as the toy returns. The toy goes 9 m out and 9 m back. The final height is zero because it is home again.",
            "玩具回程時，離起點距離減少。 玩具去程走 9 米，回程也走 9 米。最後高度是零，因為已回到起點。"
          ]
        },
        {
          "id": "p6-travelreturn-together-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Trace the path out to 12 m and back. Count both legs even if the last reading is zero.",
            "沿線追蹤走到 12 米再折返的過程。即使最後讀數為零，也要計算來回兩段。"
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
            "Out 12 m and back 12 m: 24 m. The toy goes 12 m out and 12 m back. The final height is zero because it is home again.",
            "去程12米，回程12米，共24米。 玩具去程走 12 米，回程也走 12 米。最後高度是零，因為已回到起點。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-travelreturn-easy-1",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Trace the return from the 15 m mark. Read the final height, which measures distance from the start.",
            "從 15 米處沿折線看回程。最後的高度表示離起點多遠。"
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
            "It is back at the start: 0 m away. Its total journey is not zero. The toy goes 15 m out and 15 m back. The final height is zero because it is home again.",
            "已回到起點，相距0米，但總路程並非零。 玩具去程走 15 米，回程也走 15 米。最後高度是零，因為已回到起點。"
          ]
        },
        {
          "id": "p6-travelreturn-easy-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Find the flat section at 18 m. Read the time at each end and subtract.",
            "找出 18 米處的水平線段，讀出兩端的時刻再相減。"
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
            "From 5 s to 9 s, compare each end’s distance from the start. What would a smaller reading mean?",
            "比較第 5 秒和第 9 秒離起點的距離。讀數變小表示甚麼？"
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
            "Distance from the start decreases as the toy returns. The toy goes 21 m out and 21 m back. The final height is zero because it is home again.",
            "玩具回程時，離起點距離減少。 玩具去程走 21 米，回程也走 21 米。最後高度是零，因為已回到起點。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-travelreturn-normal-1",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Trace the path out to 24 m and back. Count both legs even if the last reading is zero.",
            "沿線追蹤走到 24 米再折返的過程。即使最後讀數為零，也要計算來回兩段。"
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
            "Out 24 m and back 24 m: 48 m. The toy goes 24 m out and 24 m back. The final height is zero because it is home again.",
            "去程24米，回程24米，共48米。 玩具去程走 24 米，回程也走 24 米。最後高度是零，因為已回到起點。"
          ]
        },
        {
          "id": "p6-travelreturn-normal-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Trace the return from the 27 m mark. Read the final height, which measures distance from the start.",
            "從 27 米處沿折線看回程。最後的高度表示離起點多遠。"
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
            "It is back at the start: 0 m away. Its total journey is not zero. The toy goes 27 m out and 27 m back. The final height is zero because it is home again.",
            "已回到起點，相距0米，但總路程並非零。 玩具去程走 27 米，回程也走 27 米。最後高度是零，因為已回到起點。"
          ]
        },
        {
          "id": "p6-travelreturn-normal-3",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Find the flat section at 30 m. Read the time at each end and subtract.",
            "找出 30 米處的水平線段，讀出兩端的時刻再相減。"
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
            "From 5 s to 9 s, compare each end’s distance from the start. What would a smaller reading mean?",
            "比較第 5 秒和第 9 秒離起點的距離。讀數變小表示甚麼？"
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
            "Distance from the start decreases as the toy returns. The toy goes 33 m out and 33 m back. The final height is zero because it is home again.",
            "玩具回程時，離起點距離減少。 玩具去程走 33 米，回程也走 33 米。最後高度是零，因為已回到起點。"
          ]
        },
        {
          "id": "p6-travelreturn-difficult-2",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Trace the path out to 36 m and back. Count both legs even if the last reading is zero.",
            "沿線追蹤走到 36 米再折返的過程。即使最後讀數為零，也要計算來回兩段。"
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
            "Out 36 m and back 36 m: 72 m. The toy goes 36 m out and 36 m back. The final height is zero because it is home again.",
            "去程36米，回程36米，共72米。 玩具去程走 36 米，回程也走 36 米。最後高度是零，因為已回到起點。"
          ]
        },
        {
          "id": "p6-travelreturn-difficult-3",
          "lesson": "p6-travelreturn",
          "objective": "6M4.8",
          "hint": [
            "Trace the return from the 39 m mark. Read the final height, which measures distance from the start.",
            "從 39 米處沿折線看回程。最後的高度表示離起點多遠。"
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
            "It is back at the start: 0 m away. Its total journey is not zero. The toy goes 39 m out and 39 m back. The final height is zero because it is home again.",
            "已回到起點，相距0米，但總路程並非零。 玩具去程走 39 米，回程也走 39 米。最後高度是零，因為已回到起點。"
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
            "Share 10 m across 2 s. First express the time in s.",
            "把 10 m 平均分配到 2 s。先把時間用 s 表示。"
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
            "10 ÷ 2 = 5 m/s. Check that speed multiplied by time gives the original distance.",
            "10÷2＝5 m/s。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-findspeed-together-2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Share 18 km across 3 h. First express the time in h.",
            "把 18 km 平均分配到 3 h。先把時間用 h 表示。"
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
            "18 ÷ 3 = 6 km/h. Check that speed multiplied by time gives the original distance.",
            "18÷3＝6 km/h。 把速率乘以時間，核對所得的距離。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-findspeed-easy-1",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Share 28 m across 4 s. First express the time in s.",
            "把 28 m 平均分配到 4 s。先把時間用 s 表示。"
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
            "28 ÷ 4 = 7 m/s. Check that speed multiplied by time gives the original distance.",
            "28÷4＝7 m/s。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-findspeed-easy-2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Share 40 km across 5 h. First express the time in h.",
            "把 40 km 平均分配到 5 h。先把時間用 h 表示。"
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
            "40 ÷ 5 = 8 km/h. Check that speed multiplied by time gives the original distance.",
            "40÷5＝8 km/h。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-findspeed-easy-3",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Share 18 m across 2 s. First express the time in s.",
            "把 18 m 平均分配到 2 s。先把時間用 s 表示。"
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
            "18 ÷ 2 = 9 m/s. Check that speed multiplied by time gives the original distance.",
            "18÷2＝9 m/s。 把速率乘以時間，核對所得的距離。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-findspeed-normal-1-r2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Express the riding time in hours.",
            "先把騎車時間換算成小時。"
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
            "A cyclist rides 15 km from 09:20 to 10:50 without stopping. Find the average speed in km/h.",
            "單車手從09:20騎至10:50，途中沒有停留，共騎了15公里。求平均速率（公里／小時）。"
          ],
          "feedback": [
            "09:20 to 10:50 is 90 min, or 1.5 h. The average speed is 15 ÷ 1.5 = 10 km/h.",
            "09:20至10:50共90分鐘，即1.5小時。平均速率是15 ÷ 1.5 = 10公里／小時。"
          ]
        },
        {
          "id": "p6-findspeed-normal-2-r2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Where was the toy when timing began?",
            "開始計時時，玩具車在哪裏？"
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
            "A toy passes the 7 m mark and reaches the 25 m mark 4 s later. Find its average speed in m/s along this straight path without turning back.",
            "玩具車沿直路前進，經過7米標記後，4秒後到達25米標記。求這段路的平均速率（米／秒）。"
          ],
          "feedback": [
            "It travels 25 − 7 = 18 m. In 4 s this gives 18 ÷ 4 = 4.5 m/s.",
            "玩具車走了25 − 7 = 18米。平均速率是18 ÷ 4 = 4.5米／秒。"
          ]
        },
        {
          "id": "p6-findspeed-normal-3-r2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Which distances belong to the 5 hours?",
            "這5小時包括哪兩段路程？"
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
            "A boat sails 24 km before lunch and 36 km afterwards. It spends 5 h sailing. What is its average speed in km/h while sailing?",
            "小船午飯前航行24公里，午飯後航行36公里，航行時間共5小時。求航行期間的平均速率（公里／小時）。"
          ],
          "feedback": [
            "The boat sails 24 + 36 = 60 km. Its average speed is 60 ÷ 5 = 12 km/h.",
            "總路程是24 + 36 = 60公里，平均速率是60 ÷ 5 = 12公里／小時。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-findspeed-difficult-1-r2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Check where and when this interval begins.",
            "留意這一段的起點和開始時刻。"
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
            "A sensor shows a runner at 3 m when the timer reads 1 s and at 14 m when it reads 3 s. The runner goes straight ahead. Kit divides 14 by 3. Find the average speed between the readings in m/s and explain the mistake.",
            "計時器顯示1秒時，跑手在3米處，到3秒時已直跑至14米處。小傑用14除以3。求兩次讀數之間的平均速率（米／秒），並解釋錯處。"
          ],
          "feedback": [
            "Kit used the final readings alone. The runner covers 14 − 3 = 11 m in 3 − 1 = 2 s. The average speed is 11 ÷ 2 = 5.5 m/s.",
            "小傑只用了最後的讀數。跑手在3 − 1 = 2秒內跑了14 − 3 = 11米，平均速率是11 ÷ 2 = 5.5米／秒。"
          ],
          "estimate": true
        },
        {
          "id": "p6-findspeed-difficult-2-r2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Does the full time on the clock count as cycling time?",
            "整段時間都在騎車嗎？"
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
            "A cyclist covers 21 km between 08:40 and 10:25, including a 15 min rest. Find the average speed while cycling in km/h. Explain which time to use.",
            "單車手由08:40至10:25共騎了21公里，期間休息了15分鐘。求騎車期間的平均速率（公里／小時），並解釋應用哪段時間。"
          ],
          "feedback": [
            "The trip takes 105 min. Cycling takes 105 − 15 = 90 min = 1.5 h. Excluding the rest gives 21 ÷ 1.5 = 14 km/h.",
            "全程105分鐘，扣除休息時間，騎車用了105 − 15 = 90分鐘，即1.5小時。平均速率是21 ÷ 1.5 = 14公里／小時。"
          ]
        },
        {
          "id": "p6-findspeed-difficult-3-r2",
          "lesson": "p6-findspeed",
          "objective": "6M4.9",
          "hint": [
            "Did the car spend equal times at the two speeds?",
            "賽車以兩種速率行駛的時間相同嗎？"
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
            "A racing car covers 30 m in 1 s and the next 30 m in 3 s. Ming averages the two speeds and gets 20 m/s. Find the average speed for the whole trip in m/s. Why is Ming wrong?",
            "賽車用1秒走了30米，再用3秒走了30米。小明把兩段的速率相加再除以2，得到每秒20米。求全程的平均速率（米／秒），並解釋小明為何算錯。"
          ],
          "feedback": [
            "The car spends longer at the lower speed, so giving both speeds equal weight is wrong. It covers 60 m in 4 s, giving 60 ÷ 4 = 15 m/s.",
            "賽車以較低速率行駛的時間較長，不能把兩段速率相加再除以2。全程60米，共用4秒，平均速率是60 ÷ 4 = 15米／秒。"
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
            "At 5 m/s, how far in one s? Express 2 s in s before scaling up or down.",
            "速率是 5 m/s，每 1 s 走多遠？先用 s 表示 2 s 再計算。"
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
            "5 × 2 = 10 m. Check that speed multiplied by time gives the original distance.",
            "5×2＝10米。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-finddistance-together-2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At 6 km/h, how far in one h? Express 3 h in h before scaling up or down.",
            "速率是 6 km/h，每 1 h 走多遠？先用 h 表示 3 h 再計算。"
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
            "6 × 3 = 18 km. Check that speed multiplied by time gives the original distance.",
            "6×3＝18公里。 把速率乘以時間，核對所得的距離。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-finddistance-easy-1",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At 7 m/s, how far in one s? Express 4 s in s before scaling up or down.",
            "速率是 7 m/s，每 1 s 走多遠？先用 s 表示 4 s 再計算。"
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
            "7 × 4 = 28 m. Check that speed multiplied by time gives the original distance.",
            "7×4＝28米。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-finddistance-easy-2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At 8 km/h, how far in one h? Express 5 h in h before scaling up or down.",
            "速率是 8 km/h，每 1 h 走多遠？先用 h 表示 5 h 再計算。"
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
            "8 × 5 = 40 km. Check that speed multiplied by time gives the original distance.",
            "8×5＝40公里。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-finddistance-easy-3",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "At 9 m/s, how far in one s? Express 2 s in s before scaling up or down.",
            "速率是 9 m/s，每 1 s 走多遠？先用 s 表示 2 s 再計算。"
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
            "9 × 2 = 18 m. Check that speed multiplied by time gives the original distance.",
            "9×2＝18米。 把速率乘以時間，核對所得的距離。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-finddistance-normal-1-r2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "What fraction of an hour passes?",
            "這段時間佔一小時的幾分之幾？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "16",
          "time": "3/4",
          "distance": "12",
          "unit": "km/h",
          "givenTime": "45",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "12",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A boat travels at 16 km/h from 10:20 to 11:05. How far does it go in km?",
            "小船從10:20至11:05以每小時16公里的速率航行。共航行了多少公里？"
          ],
          "feedback": [
            "45 min is 3/4 h. The boat travels 16 × 3/4 = 12 km.",
            "45分鐘是3/4小時。小船航行了16 × 3/4 = 12公里。"
          ]
        },
        {
          "id": "p6-finddistance-normal-2-r2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "When does the measured interval begin?",
            "這段時間從第幾秒開始？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "7/2",
          "time": "6",
          "distance": "21",
          "unit": "m/s",
          "givenTime": "6",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "21",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A toy car travels at 3.5 m/s. How far does it go between the 2 s and 8 s readings, in metres?",
            "玩具車以每秒3.5米的速率行駛。從計時器顯示2秒至8秒，走了多少米？"
          ],
          "feedback": [
            "The car travels for 8 − 2 = 6 s in this interval. It covers 3.5 × 6 = 21 m.",
            "這段時間長8 − 2 = 6秒，路程是3.5 × 6 = 21米。"
          ]
        },
        {
          "id": "p6-finddistance-normal-3-r2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "Which times are spent riding?",
            "哪些時段在騎車？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "12",
          "time": "3",
          "distance": "36",
          "unit": "km/h",
          "givenTime": "3",
          "givenTimeUnit": "h",
          "convertTime": false,
          "answer": "36",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A cyclist rides for 2 h before lunch and 1 h afterwards, always at 12 km/h. Find the total distance in km.",
            "單車手午飯前騎了2小時，午飯後再騎1小時，速率一直是每小時12公里。共騎了多少公里？"
          ],
          "feedback": [
            "The cyclist rides for 2 + 1 = 3 h and covers 12 × 3 = 36 km.",
            "騎車時間共2 + 1 = 3小時，路程是12 × 3 = 36公里。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-finddistance-difficult-1-r2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "Does moving backwards erase the path already travelled?",
            "向後走會抵銷已走的路程嗎？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "4",
          "time": "7",
          "distance": "28",
          "unit": "m/s",
          "givenTime": "7",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "28",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "A robot moves at 4 m/s for 5 s, then reverses at the same speed for 2 s. Jo says it travelled 12 m. Find the total distance and explain what 12 m represents.",
            "機械人以每秒4米的速率前進5秒，再以相同速率後退2秒。小祖說機械人共走了12米。求總路程，並解釋12米代表甚麼。"
          ],
          "feedback": [
            "It goes 20 m forwards and 8 m back. It ends 20 − 8 = 12 m from the start, but travels 20 + 8 = 28 m in total.",
            "前進20米，後退8米，終點距起點20 − 8 = 12米，總路程卻是20 + 8 = 28米。"
          ],
          "estimate": true
        },
        {
          "id": "p6-finddistance-difficult-2-r2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "Does the given speed include stops?",
            "題中的平均速率有沒有計及停留時間？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "36",
          "time": "5/6",
          "distance": "30",
          "unit": "km/h",
          "givenTime": "50",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "30",
          "unitLabel": [
            "km",
            "公里"
          ],
          "prompt": [
            "A bus leaves at 08:35 and arrives at 09:40. It stops for 15 min in total. Its average speed while moving is 36 km/h. Find the distance in km and explain which time to use.",
            "巴士08:35開出，09:40到達，途中共停留15分鐘。行駛期間的平均速率是每小時36公里。求路程（公里），並解釋應用哪段時間。"
          ],
          "feedback": [
            "The trip lasts 65 min. The bus moves for 65 − 15 = 50 min, or 5/6 h. It covers 36 × 5/6 = 30 km.",
            "全程65分鐘，行駛時間是65 − 15 = 50分鐘，即5/6小時。路程是36 × 5/6 = 30公里。"
          ]
        },
        {
          "id": "p6-finddistance-difficult-3-r2",
          "lesson": "p6-finddistance",
          "objective": "6M4.9",
          "hint": [
            "Where is the starting point in relation to the runners?",
            "起點在兩人之間，還是在兩人的同一邊？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "distance",
          "speed": "7",
          "time": "6",
          "distance": "42",
          "unit": "m/s",
          "givenTime": "6",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "42",
          "unitLabel": [
            "m",
            "米"
          ],
          "prompt": [
            "Two runners start together from the same point in opposite directions along a straight path at 4 m/s and 3 m/s. How far apart are they after 6 s? Explain.",
            "兩名跑手同時從同一地點沿直路向相反方向跑，速率分別是每秒4米和每秒3米。6秒後兩人相距多少米？解釋原因。"
          ],
          "feedback": [
            "The start lies between them. One covers 4 × 6 = 24 m and the other 3 × 6 = 18 m. The gap is 24 + 18 = 42 m.",
            "起點在兩人之間。兩人分別跑了4 × 6 = 24米和3 × 6 = 18米，相距24 + 18 = 42米。"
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
            "How many groups of 5 m fit in 10 m? Each group takes 1 s. Check the requested unit.",
            "10 m 中有多少組 5 m？每組需時 1 s。留意答案的時間單位。"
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
            "10 ÷ 5 = 2 s. Check that speed multiplied by time gives the original distance.",
            "10÷5＝2秒。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-findtime-together-2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "How many groups of 6 km fit in 18 km? Each group takes 1 h. Check the requested unit.",
            "18 km 中有多少組 6 km？每組需時 1 h。留意答案的時間單位。"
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
            "18 ÷ 6 = 3 h. Check that speed multiplied by time gives the original distance.",
            "18÷6＝3小時。 把速率乘以時間，核對所得的距離。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-findtime-easy-1",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "How many groups of 7 m fit in 28 m? Each group takes 1 s. Check the requested unit.",
            "28 m 中有多少組 7 m？每組需時 1 s。留意答案的時間單位。"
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
            "28 ÷ 7 = 4 s. Check that speed multiplied by time gives the original distance.",
            "28÷7＝4秒。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-findtime-easy-2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "How many groups of 8 km fit in 40 km? Each group takes 1 h. Check the requested unit.",
            "40 km 中有多少組 8 km？每組需時 1 h。留意答案的時間單位。"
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
            "40 ÷ 8 = 5 h. Check that speed multiplied by time gives the original distance.",
            "40÷8＝5小時。 把速率乘以時間，核對所得的距離。"
          ]
        },
        {
          "id": "p6-findtime-easy-3",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "How many groups of 9 m fit in 18 m? Each group takes 1 s. Check the requested unit.",
            "18 m 中有多少組 9 m？每組需時 1 s。留意答案的時間單位。"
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
            "18 ÷ 9 = 2 s. Check that speed multiplied by time gives the original distance.",
            "18÷9＝2秒。 把速率乘以時間，核對所得的距離。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-findtime-normal-1-r2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Which unit of time goes with km/h?",
            "每小時公里數採用甚麼時間單位？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "24",
          "time": "3/4",
          "distance": "18",
          "unit": "km/h",
          "givenTime": "45",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "45",
          "answerTimeUnit": "min",
          "unitLabel": [
            "min",
            "分鐘"
          ],
          "prompt": [
            "A ferry sails 18 km at 24 km/h. How many minutes does the crossing take?",
            "渡輪以每小時24公里的速率航行18公里，需時多少分鐘？"
          ],
          "feedback": [
            "18 ÷ 24 = 3/4 h. Convert to minutes by multiplying by 60 to get 45 min.",
            "18 ÷ 24 = 3/4小時，換算成分鐘是3/4 × 60 = 45分鐘。"
          ]
        },
        {
          "id": "p6-findtime-normal-2-r2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "How far apart are the two marks?",
            "兩個標記相距多少米？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "5",
          "time": "8",
          "distance": "40",
          "unit": "m/s",
          "givenTime": "8",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "8",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A runner passes the 15 m mark and runs straight to the 55 m mark at 5 m/s. How many seconds pass between the marks?",
            "跑手以每秒5米的速率由15米標記直跑至55米標記。需時多少秒？"
          ],
          "feedback": [
            "The gap is 55 − 15 = 40 m. At 5 m/s the runner takes 40 ÷ 5 = 8 s.",
            "兩個標記相距55 − 15 = 40米，所需時間是40 ÷ 5 = 8秒。"
          ]
        },
        {
          "id": "p6-findtime-normal-3-r2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Which parts of the route count?",
            "要計算哪幾段航程？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "12",
          "time": "3",
          "distance": "36",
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
            "A boat travels 20 km to an island and 16 km on to a pier. It sails at 12 km/h throughout. How many hours does it spend sailing?",
            "小船先航行20公里到小島，再航行16公里到碼頭，全程速率為每小時12公里。共航行了多少小時？"
          ],
          "feedback": [
            "The whole route is 20 + 16 = 36 km. Sailing time is 36 ÷ 12 = 3 h.",
            "全程20 + 16 = 36公里，航行時間是36 ÷ 12 = 3小時。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-findtime-difficult-1-r2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "Where is the front when the back reaches the far end?",
            "車尾到達橋的另一端時，車頭在哪裏？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "10",
          "time": "6",
          "distance": "60",
          "unit": "m/s",
          "givenTime": "6",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "6",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A 12 m long train crosses a 48 m bridge at 10 m/s. From the moment its front reaches the bridge, how many seconds until its back clears the bridge? Explain.",
            "一列長12米的火車以每秒10米的速率駛過長48米的橋。由車頭剛到橋頭至車尾完全離開橋，需時多少秒？解釋原因。"
          ],
          "feedback": [
            "The front must go one train length beyond the bridge. It travels 48 + 12 = 60 m, taking 60 ÷ 10 = 6 s.",
            "車頭要駛過橋後再前進一個車身的長度，共走48 + 12 = 60米，需時60 ÷ 10 = 6秒。"
          ],
          "estimate": true
        },
        {
          "id": "p6-findtime-difficult-2-r2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "What fraction of an hour is 0.25 h?",
            "0.25小時佔一小時的幾分之幾？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "20",
          "time": "5/4",
          "distance": "25",
          "unit": "km/h",
          "givenTime": "75",
          "givenTimeUnit": "min",
          "convertTime": true,
          "answer": "75",
          "answerTimeUnit": "min",
          "unitLabel": [
            "min",
            "分鐘"
          ],
          "prompt": [
            "A cyclist has 25 km left and rides at 20 km/h. Lee says 1.25 h means 1 h 25 min. Find the time in minutes and explain the error.",
            "單車手還有25公里要走，速率是每小時20公里。小莉說1.25小時就是1小時25分鐘。求所需分鐘數，並解釋錯處。"
          ],
          "feedback": [
            "25 ÷ 20 = 1.25 h. A quarter of 60 min is 15 min, so the time is 60 + 15 = 75 min.",
            "25 ÷ 20 = 1.25小時。0.25小時是60分鐘的四分之一，即15分鐘，合共60 + 15 = 75分鐘。"
          ]
        },
        {
          "id": "p6-findtime-difficult-3-r2",
          "lesson": "p6-findtime",
          "objective": "6M4.9",
          "hint": [
            "How much smaller is the gap after one second?",
            "每過一秒，兩車的距離縮短多少米？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "value",
          "operation": "time",
          "speed": "3",
          "time": "9",
          "distance": "27",
          "unit": "m/s",
          "givenTime": "9",
          "givenTimeUnit": "s",
          "convertTime": false,
          "answer": "9",
          "answerTimeUnit": "s",
          "unitLabel": [
            "s",
            "秒"
          ],
          "prompt": [
            "A toy car is 27 m behind a slower car. Both move in the same direction at 7 m/s and 4 m/s respectively. How many seconds until the faster car catches up? Explain.",
            "一輛快玩具車落後慢車27米，兩車同向行駛，快車每秒走7米，慢車每秒走4米。多少秒後快車追上慢車？解釋原因。"
          ],
          "feedback": [
            "The slower car keeps moving. The gap closes by 7 − 4 = 3 m each second, so it takes 27 ÷ 3 = 9 s.",
            "慢車也在前進，兩車的距離每秒縮短7 − 4 = 3米，所以需時27 ÷ 3 = 9秒。"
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
            "Between 4 s and 8 s, find the rise in metres and the time it takes. Divide the rise by the time.",
            "由第 4 秒至第 8 秒，求增加的米數和所用時間，再把米數除以時間。"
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
            "Use the full 8 seconds. Does a pause stop the clock?",
            "考慮整段 8 秒。停下來時，計時器會停嗎？"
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
            "The first section lasts 2 s. Compare each section’s distance per second, since their durations differ.",
            "第一段用了 2 秒。兩段用的時間不同，試比較每秒走的距離。"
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
            "Follow the time axis from 0 s to 8 s. Include the horizontal part.",
            "沿時間軸由第 0 秒看到第 8 秒，包括水平的一段。"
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
            "Between 4 s and 8 s, find the rise in metres and the time it takes. Divide the rise by the time.",
            "由第 4 秒至第 8 秒，求增加的米數和所用時間，再把米數除以時間。"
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
            "Use the full 8 seconds. Does a pause stop the clock?",
            "考慮整段 8 秒。停下來時，計時器會停嗎？"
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
            "The first section lasts 2 s. Compare each section’s distance per second, since their durations differ.",
            "第一段用了 2 秒。兩段用的時間不同，試比較每秒走的距離。"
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
            "Follow the time axis from 0 s to 8 s. Include the horizontal part.",
            "沿時間軸由第 0 秒看到第 8 秒，包括水平的一段。"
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
            "Between 4 s and 8 s, find the rise in metres and the time it takes. Divide the rise by the time.",
            "由第 4 秒至第 8 秒，求增加的米數和所用時間，再把米數除以時間。"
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
            "Use the full 8 seconds. Does a pause stop the clock?",
            "考慮整段 8 秒。停下來時，計時器會停嗎？"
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
            "The first section lasts 2 s. Compare each section’s distance per second, since their durations differ.",
            "第一段用了 2 秒。兩段用的時間不同，試比較每秒走的距離。"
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
        "Read both distances at 5 s and 7 s. Find how much the reading changed.",
        "讀出第 5 秒和第 7 秒的距離，求兩個讀數的差。"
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
        "Find 7 s below the graph. Trace up to the line and across to the vertical scale.",
        "找出橫軸的 7 秒，向上找到折線，再向左讀數。"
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
        "Find the flat section at 42 m. Read the time at each end and subtract.",
        "找出 42 米處的水平線段，讀出兩端的時刻再相減。"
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
        "From 5 s to 9 s, compare each end’s distance from the start. What would a smaller reading mean?",
        "比較第 5 秒和第 9 秒離起點的距離。讀數變小表示甚麼？"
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
        "Distance from the start decreases as the toy returns. The toy goes 45 m out and 45 m back. The final height is zero because it is home again.",
        "玩具回程時，離起點距離減少。 玩具去程走 45 米，回程也走 45 米。最後高度是零，因為已回到起點。"
      ]
    },
    {
      "id": "p6-trcheck-5",
      "lesson": "p6-findspeed",
      "objective": "6M4.9",
      "hint": [
        "Share 35 km across 5 h. First express the time in h.",
        "把 35 km 平均分配到 5 h。先把時間用 h 表示。"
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
        "35 ÷ 5 = 7 km/h. Check that speed multiplied by time gives the original distance.",
        "35÷5＝7 km/h。 把速率乘以時間，核對所得的距離。"
      ]
    },
    {
      "id": "p6-trcheck-6",
      "lesson": "p6-findspeed",
      "objective": "6M4.9",
      "hint": [
        "Share 1020 m across 1 min. First express the time in s.",
        "把 1020 m 平均分配到 1 min。先把時間用 s 表示。"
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
        "1 min = 60 s. 1020 ÷ 60 = 17 m/s. Check that speed multiplied by time gives the original distance.",
        "1分鐘＝60秒。1020÷60＝17 m/s。 把速率乘以時間，核對所得的距離。"
      ]
    },
    {
      "id": "p6-trcheck-7",
      "lesson": "p6-finddistance",
      "objective": "6M4.9",
      "hint": [
        "At 7 km/h, how far in one h? Express 5 h in h before scaling up or down.",
        "速率是 7 km/h，每 1 h 走多遠？先用 h 表示 5 h 再計算。"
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
        "7 × 5 = 35 km. Check that speed multiplied by time gives the original distance.",
        "7×5＝35公里。 把速率乘以時間，核對所得的距離。"
      ]
    },
    {
      "id": "p6-trcheck-8",
      "lesson": "p6-finddistance",
      "objective": "6M4.9",
      "hint": [
        "At 17 m/s, how far in one s? Express 1 min in s before scaling up or down.",
        "速率是 17 m/s，每 1 s 走多遠？先用 s 表示 1 min 再計算。"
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
        "1 min = 60 s. 17 × 60 = 1020 m. Check that speed multiplied by time gives the original distance.",
        "1分鐘＝60秒。17×60＝1020米。 把速率乘以時間，核對所得的距離。"
      ]
    },
    {
      "id": "p6-trcheck-9",
      "lesson": "p6-findtime",
      "objective": "6M4.9",
      "hint": [
        "How many groups of 7 km fit in 35 km? Each group takes 1 h. Check the requested unit.",
        "35 km 中有多少組 7 km？每組需時 1 h。留意答案的時間單位。"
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
        "35 ÷ 7 = 5 h. Check that speed multiplied by time gives the original distance.",
        "35÷7＝5小時。 把速率乘以時間，核對所得的距離。"
      ]
    },
    {
      "id": "p6-trcheck-10",
      "lesson": "p6-findtime",
      "objective": "6M4.9",
      "hint": [
        "How many groups of 17 m fit in 1020 m? Each group takes 1 s. Check the requested unit.",
        "1020 m 中有多少組 17 m？每組需時 1 s。留意答案的時間單位。"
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
        "1020 ÷ 17 = 60 s = 1 min. Check that speed multiplied by time gives the original distance.",
        "1020÷17＝60秒＝1分鐘。 把速率乘以時間，核對所得的距離。"
      ]
    },
    {
      "id": "p6-trcheck-11",
      "lesson": "p6-journeyproblems",
      "objective": "6M4.9",
      "hint": [
        "Follow the time axis from 0 s to 8 s. Include the horizontal part.",
        "沿時間軸由第 0 秒看到第 8 秒，包括水平的一段。"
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
        "Between 4 s and 8 s, find the rise in metres and the time it takes. Divide the rise by the time.",
        "由第 4 秒至第 8 秒，求增加的米數和所用時間，再把米數除以時間。"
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
