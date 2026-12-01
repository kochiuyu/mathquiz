window.MathQuizP6PieChartsData={
  "path": "piecharts",
  "title": [
    "Pie charts",
    "圓形圖"
  ],
  "activity": "activities/p6-pie-charts.html",
  "usefulFirst": [
    {
      "page": "p6-learn.html",
      "path": "percent",
      "label": [
        "Percentages",
        "百分數"
      ]
    },
    {
      "page": "p6-learn.html",
      "path": "angles",
      "label": [
        "Angle meaning",
        "角度意義"
      ]
    }
  ],
  "inquiryTitle": [
    "Investigate: can a smaller share mean more?",
    "探究：比例較小，人數可以較多嗎？"
  ],
  "inquiryIntro": [
    "Predict. Keep the percentages fixed and try different totals. Record examples and explain what changes.",
    "先預測，保持百分數不變，嘗試不同總數，記錄例子並解釋變化。"
  ],
  "inquiryLesson": "p6-pielimits",
  "lessons": [
    {
      "id": "p6-piewhole",
      "title": [
        "Identify the whole",
        "認清整體"
      ],
      "teach": [
        [
          "A pie shows parts of one whole. All its parts make 100%.",
          "圓形圖顯示同一整體的各部分，合共100%。"
        ]
      ],
      "practical": [
        "Explain a supplied chart: name its whole and each part.",
        "解釋一幅所給圖表，說出整體及各部分。"
      ],
      "model": 0,
      "together": [
        {
          "id": "p6-piewhole-together-1",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 40,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Reading",
                    "閱讀"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Drawing",
                    "繪畫"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Games",
                    "遊戲"
                  ],
                  "value": 20
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "whole",
          "answer": "whole",
          "options": [
            [
              "whole",
              [
                "All pupils in example group A",
                "例子A組全部學生"
              ]
            ],
            [
              "part",
              [
                "Only pupils choosing Reading",
                "只選閱讀的學生"
              ]
            ],
            [
              "all",
              [
                "All pupils in every school",
                "所有學校的全部學生"
              ]
            ]
          ],
          "prompt": [
            "What does the whole circle represent?",
            "整個圓代表甚麼？"
          ],
          "feedback": [
            "The whole is named below the chart title. Each pupil belongs to one part.",
            "圖題下已說明整體，每名學生屬於一個部分。"
          ]
        },
        {
          "id": "p6-piewhole-together-2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 60,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Walking",
                    "步行"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Bus",
                    "巴士"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "%",
            "%"
          ],
          "operation": "wholepercent",
          "answer": "100",
          "prompt": [
            "What percentage do all parts make together?",
            "所有部分合共佔百分之幾？"
          ],
          "feedback": [
            "All parts together make one whole: 100%.",
            "所有部分合成一個整體，即100%。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-piewhole-easy-1",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 80,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Fruit",
                    "水果"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Bread",
                    "麵包"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 50
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "largest",
          "answer": "C",
          "options": [
            [
              "C",
              [
                "Other",
                "其他"
              ]
            ],
            [
              "A",
              [
                "Fruit",
                "水果"
              ]
            ],
            [
              "B",
              [
                "Bread",
                "麵包"
              ]
            ]
          ],
          "prompt": [
            "Which choice has the largest share?",
            "哪一項所佔比例最大？"
          ],
          "feedback": [
            "Compare the labelled percentages of this same whole.",
            "比較同一整體各項標示的百分數。"
          ]
        },
        {
          "id": "p6-piewhole-easy-2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Football",
                    "足球"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Swimming",
                    "游泳"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 25
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "whole",
          "answer": "whole",
          "options": [
            [
              "whole",
              [
                "All pupils in example group A",
                "例子A組全部學生"
              ]
            ],
            [
              "part",
              [
                "Only pupils choosing Football",
                "只選足球的學生"
              ]
            ],
            [
              "all",
              [
                "All pupils in every school",
                "所有學校的全部學生"
              ]
            ]
          ],
          "prompt": [
            "What does the whole circle represent?",
            "整個圓代表甚麼？"
          ],
          "feedback": [
            "The whole is named below the chart title. Each pupil belongs to one part.",
            "圖題下已說明整體，每名學生屬於一個部分。"
          ]
        },
        {
          "id": "p6-piewhole-easy-3",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 120,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Stories",
                    "故事"
                  ],
                  "value": 60
                },
                {
                  "name": [
                    "Comics",
                    "漫畫"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 15
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "%",
            "%"
          ],
          "operation": "wholepercent",
          "answer": "100",
          "prompt": [
            "What percentage do all parts make together?",
            "所有部分合共佔百分之幾？"
          ],
          "feedback": [
            "All parts together make one whole: 100%.",
            "所有部分合成一個整體，即100%。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-piewhole-normal-1",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 140,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Music",
                    "音樂"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 20
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "largest",
          "answer": "B",
          "options": [
            [
              "C",
              [
                "Other",
                "其他"
              ]
            ],
            [
              "A",
              [
                "Music",
                "音樂"
              ]
            ],
            [
              "B",
              [
                "Art",
                "美術"
              ]
            ]
          ],
          "prompt": [
            "Which choice has the largest share?",
            "哪一項所佔比例最大？"
          ],
          "feedback": [
            "Compare the labelled percentages of this same whole.",
            "比較同一整體各項標示的百分數。"
          ]
        },
        {
          "id": "p6-piewhole-normal-2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 160,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Chess",
                    "棋類"
                  ],
                  "value": 15
                },
                {
                  "name": [
                    "Puzzles",
                    "砌圖"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "whole",
          "answer": "whole",
          "options": [
            [
              "whole",
              [
                "All pupils in example group A",
                "例子A組全部學生"
              ]
            ],
            [
              "part",
              [
                "Only pupils choosing Chess",
                "只選棋類的學生"
              ]
            ],
            [
              "all",
              [
                "All pupils in every school",
                "所有學校的全部學生"
              ]
            ]
          ],
          "prompt": [
            "What does the whole circle represent?",
            "整個圓代表甚麼？"
          ],
          "feedback": [
            "The whole is named below the chart title. Each pupil belongs to one part.",
            "圖題下已說明整體，每名學生屬於一個部分。"
          ]
        },
        {
          "id": "p6-piewhole-normal-3",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 180,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Rice",
                    "飯"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Noodles",
                    "麵"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 35
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "%",
            "%"
          ],
          "operation": "wholepercent",
          "answer": "100",
          "prompt": [
            "What percentage do all parts make together?",
            "所有部分合共佔百分之幾？"
          ],
          "feedback": [
            "All parts together make one whole: 100%.",
            "所有部分合成一個整體，即100%。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-piewhole-difficult-1",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Park",
                    "公園"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Museum",
                    "博物館"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "largest",
          "answer": "C",
          "options": [
            [
              "C",
              [
                "Other",
                "其他"
              ]
            ],
            [
              "A",
              [
                "Park",
                "公園"
              ]
            ],
            [
              "B",
              [
                "Museum",
                "博物館"
              ]
            ]
          ],
          "prompt": [
            "Which choice has the largest share?",
            "哪一項所佔比例最大？"
          ],
          "feedback": [
            "Compare the labelled percentages of this same whole.",
            "比較同一整體各項標示的百分數。"
          ]
        },
        {
          "id": "p6-piewhole-difficult-2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 220,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Cats",
                    "貓"
                  ],
                  "value": 10
                },
                {
                  "name": [
                    "Dogs",
                    "狗"
                  ],
                  "value": 55
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 35
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "whole",
          "answer": "whole",
          "options": [
            [
              "whole",
              [
                "All pupils in example group A",
                "例子A組全部學生"
              ]
            ],
            [
              "part",
              [
                "Only pupils choosing Cats",
                "只選貓的學生"
              ]
            ],
            [
              "all",
              [
                "All pupils in every school",
                "所有學校的全部學生"
              ]
            ]
          ],
          "prompt": [
            "What does the whole circle represent?",
            "整個圓代表甚麼？"
          ],
          "feedback": [
            "The whole is named below the chart title. Each pupil belongs to one part.",
            "圖題下已說明整體，每名學生屬於一個部分。"
          ]
        },
        {
          "id": "p6-piewhole-difficult-3",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "A pie shows parts of one whole. All its parts make 100%.",
            "圓形圖顯示同一整體的各部分，合共100%。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 240,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Science",
                    "科學"
                  ],
                  "value": 55
                },
                {
                  "name": [
                    "History",
                    "歷史"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 25
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "%",
            "%"
          ],
          "operation": "wholepercent",
          "answer": "100",
          "prompt": [
            "What percentage do all parts make together?",
            "所有部分合共佔百分之幾？"
          ],
          "feedback": [
            "All parts together make one whole: 100%.",
            "所有部分合成一個整體，即100%。"
          ]
        }
      ]
    },
    {
      "id": "p6-piepercent",
      "title": [
        "Read percentages",
        "讀百分數"
      ],
      "teach": [
        [
          "Find the whole, then calculate the part.",
          "先認清整體，再計算部分。"
        ]
      ],
      "practical": [
        "Read a supplied percentage chart. Record its total and a part calculation.",
        "閱讀所給百分數圖，記錄總數及部分的計算。"
      ],
      "model": 1,
      "together": [
        {
          "id": "p6-piepercent-together-1",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 40,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Reading",
                    "閱讀"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Drawing",
                    "繪畫"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Games",
                    "遊戲"
                  ],
                  "value": 20
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "20",
          "prompt": [
            "How many pupils chose Reading?",
            "多少名學生選閱讀？"
          ],
          "feedback": [
            "Answer: 20. Use the labelled share of 40 pupils, or subtract from 100%.",
            "答案：20。用40人的標示比例計算，或由100%減去已知部分。"
          ]
        },
        {
          "id": "p6-piepercent-together-2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 60,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Walking",
                    "步行"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Bus",
                    "巴士"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "15",
          "prompt": [
            "How many pupils chose Walking?",
            "多少名學生選步行？"
          ],
          "feedback": [
            "Answer: 15. Use the labelled share of 60 pupils, or subtract from 100%.",
            "答案：15。用60人的標示比例計算，或由100%減去已知部分。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-piepercent-easy-1",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 80,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Fruit",
                    "水果"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Bread",
                    "麵包"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 50
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "16",
          "prompt": [
            "How many pupils chose Fruit?",
            "多少名學生選水果？"
          ],
          "feedback": [
            "Answer: 16. Use the labelled share of 80 pupils, or subtract from 100%.",
            "答案：16。用80人的標示比例計算，或由100%減去已知部分。"
          ]
        },
        {
          "id": "p6-piepercent-easy-2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Football",
                    "足球"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Swimming",
                    "游泳"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 25
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "40",
          "prompt": [
            "How many pupils chose Football?",
            "多少名學生選足球？"
          ],
          "feedback": [
            "Answer: 40. Use the labelled share of 100 pupils, or subtract from 100%.",
            "答案：40。用100人的標示比例計算，或由100%減去已知部分。"
          ]
        },
        {
          "id": "p6-piepercent-easy-3",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 120,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Stories",
                    "故事"
                  ],
                  "value": 60
                },
                {
                  "name": [
                    "Comics",
                    "漫畫"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 15
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "difference",
          "answer": "42",
          "prompt": [
            "How many pupils is the difference between Stories and Comics?",
            "故事和漫畫的人數相差多少？"
          ],
          "feedback": [
            "Answer: 42. Use the labelled share of 120 pupils, or subtract from 100%.",
            "答案：42。用120人的標示比例計算，或由100%減去已知部分。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-piepercent-normal-1",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 140,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Music",
                    "音樂"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 20
                }
              ],
              "hidden": [
                0
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "%",
            "%"
          ],
          "operation": "missing",
          "answer": "30",
          "prompt": [
            "Find the missing percentage, marked ?.",
            "求標示「？」的百分數。"
          ],
          "feedback": [
            "Answer: 30. Use the labelled share of 140 pupils, or subtract from 100%.",
            "答案：30。用140人的標示比例計算，或由100%減去已知部分。"
          ]
        },
        {
          "id": "p6-piepercent-normal-2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 160,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Chess",
                    "棋類"
                  ],
                  "value": 15
                },
                {
                  "name": [
                    "Puzzles",
                    "砌圖"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "rest",
          "answer": "136",
          "prompt": [
            "How many pupils did not choose Chess?",
            "多少名學生沒有選棋類？"
          ],
          "feedback": [
            "Answer: 136. Use the labelled share of 160 pupils, or subtract from 100%.",
            "答案：136。用160人的標示比例計算，或由100%減去已知部分。"
          ]
        },
        {
          "id": "p6-piepercent-normal-3",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 180,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Rice",
                    "飯"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Noodles",
                    "麵"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 35
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "81",
          "prompt": [
            "How many pupils chose Rice?",
            "多少名學生選飯？"
          ],
          "feedback": [
            "Answer: 81. Use the labelled share of 180 pupils, or subtract from 100%.",
            "答案：81。用180人的標示比例計算，或由100%減去已知部分。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-piepercent-difficult-1",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Park",
                    "公園"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Museum",
                    "博物館"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "difference",
          "answer": "20",
          "prompt": [
            "How many pupils is the difference between Park and Museum?",
            "公園和博物館的人數相差多少？"
          ],
          "feedback": [
            "Answer: 20. Use the labelled share of 200 pupils, or subtract from 100%.",
            "答案：20。用200人的標示比例計算，或由100%減去已知部分。"
          ]
        },
        {
          "id": "p6-piepercent-difficult-2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 220,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Cats",
                    "貓"
                  ],
                  "value": 10
                },
                {
                  "name": [
                    "Dogs",
                    "狗"
                  ],
                  "value": 55
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 35
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "rest",
          "answer": "198",
          "prompt": [
            "How many pupils did not choose Cats?",
            "多少名學生沒有選貓？"
          ],
          "feedback": [
            "Answer: 198. Use the labelled share of 220 pupils, or subtract from 100%.",
            "答案：198。用220人的標示比例計算，或由100%減去已知部分。"
          ]
        },
        {
          "id": "p6-piepercent-difficult-3",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the whole, then calculate the part.",
            "先認清整體，再計算部分。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 240,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Science",
                    "科學"
                  ],
                  "value": 55
                },
                {
                  "name": [
                    "History",
                    "歷史"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 25
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "132",
          "prompt": [
            "How many pupils chose Science?",
            "多少名學生選科學？"
          ],
          "feedback": [
            "Answer: 132. Use the labelled share of 240 pupils, or subtract from 100%.",
            "答案：132。用240人的標示比例計算，或由100%減去已知部分。"
          ]
        }
      ]
    },
    {
      "id": "p6-pieangle",
      "title": [
        "Read labelled angles",
        "讀標示角度"
      ],
      "teach": [
        [
          "Use the labelled angle out of 360°. Do not measure it.",
          "用標示角度除以360°，不用量角。"
        ]
      ],
      "practical": [
        "Use labelled angles to calculate a part. Keep the chart and your working.",
        "用標示角度計算部分，保留圖表及算式。"
      ],
      "model": 2,
      "together": [
        {
          "id": "p6-pieangle-together-1",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 48,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Reading",
                    "閱讀"
                  ],
                  "value": 180
                },
                {
                  "name": [
                    "Drawing",
                    "繪畫"
                  ],
                  "value": 90
                },
                {
                  "name": [
                    "Games",
                    "遊戲"
                  ],
                  "value": 90
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "24",
          "prompt": [
            "How many pupils chose Reading? Use its labelled angle.",
            "多少名學生選閱讀？用標示角度計算。"
          ],
          "feedback": [
            "Answer: 24. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：24。整個圓為360°，用標示角度計算，不用量角。"
          ]
        },
        {
          "id": "p6-pieangle-together-2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 72,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Walking",
                    "步行"
                  ],
                  "value": 90
                },
                {
                  "name": [
                    "Bus",
                    "巴士"
                  ],
                  "value": 135
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 135
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "of the whole",
            "佔整體"
          ],
          "operation": "fraction",
          "answer": "1/4",
          "prompt": [
            "What fraction chose Walking?",
            "選步行的佔整體幾分之幾？"
          ],
          "feedback": [
            "Answer: 1/4. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：1/4。整個圓為360°，用標示角度計算，不用量角。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-pieangle-easy-1",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 96,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Fruit",
                    "水果"
                  ],
                  "value": 120
                },
                {
                  "name": [
                    "Bread",
                    "麵包"
                  ],
                  "value": 150
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 90
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "32",
          "prompt": [
            "How many pupils chose Fruit? Use its labelled angle.",
            "多少名學生選水果？用標示角度計算。"
          ],
          "feedback": [
            "Answer: 32. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：32。整個圓為360°，用標示角度計算，不用量角。"
          ]
        },
        {
          "id": "p6-pieangle-easy-2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 120,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Football",
                    "足球"
                  ],
                  "value": 60
                },
                {
                  "name": [
                    "Swimming",
                    "游泳"
                  ],
                  "value": 120
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 180
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "20",
          "prompt": [
            "How many pupils chose Football? Use its labelled angle.",
            "多少名學生選足球？用標示角度計算。"
          ],
          "feedback": [
            "Answer: 20. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：20。整個圓為360°，用標示角度計算，不用量角。"
          ]
        },
        {
          "id": "p6-pieangle-easy-3",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 144,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Stories",
                    "故事"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Comics",
                    "漫畫"
                  ],
                  "value": 135
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 180
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "of the whole",
            "佔整體"
          ],
          "operation": "fraction",
          "answer": "1/8",
          "prompt": [
            "What fraction chose Stories?",
            "選故事的佔整體幾分之幾？"
          ],
          "feedback": [
            "Answer: 1/8. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：1/8。整個圓為360°，用標示角度計算，不用量角。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-pieangle-normal-1",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 168,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Music",
                    "音樂"
                  ],
                  "value": 150
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 120
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 90
                }
              ],
              "hidden": [
                0
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "degrees",
            "度"
          ],
          "operation": "angle",
          "answer": "150",
          "prompt": [
            "Find the missing labelled angle, marked ?.",
            "求標示「？」的角度。"
          ],
          "feedback": [
            "Answer: 150. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：150。整個圓為360°，用標示角度計算，不用量角。"
          ]
        },
        {
          "id": "p6-pieangle-normal-2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 192,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Chess",
                    "棋類"
                  ],
                  "value": 135
                },
                {
                  "name": [
                    "Puzzles",
                    "砌圖"
                  ],
                  "value": 90
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 135
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "72",
          "prompt": [
            "How many pupils chose Chess? Use its labelled angle.",
            "多少名學生選棋類？用標示角度計算。"
          ],
          "feedback": [
            "Answer: 72. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：72。整個圓為360°，用標示角度計算，不用量角。"
          ]
        },
        {
          "id": "p6-pieangle-normal-3",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 216,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Rice",
                    "飯"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Noodles",
                    "麵"
                  ],
                  "value": 150
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 180
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "18",
          "prompt": [
            "How many pupils chose Rice? Use its labelled angle.",
            "多少名學生選飯？用標示角度計算。"
          ],
          "feedback": [
            "Answer: 18. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：18。整個圓為360°，用標示角度計算，不用量角。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-pieangle-difficult-1",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 240,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Park",
                    "公園"
                  ],
                  "value": 90
                },
                {
                  "name": [
                    "Museum",
                    "博物館"
                  ],
                  "value": 90
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 180
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "of the whole",
            "佔整體"
          ],
          "operation": "fraction",
          "answer": "1/4",
          "prompt": [
            "What fraction chose Park?",
            "選公園的佔整體幾分之幾？"
          ],
          "feedback": [
            "Answer: 1/4. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：1/4。整個圓為360°，用標示角度計算，不用量角。"
          ]
        },
        {
          "id": "p6-pieangle-difficult-2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 264,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Cats",
                    "貓"
                  ],
                  "value": 180
                },
                {
                  "name": [
                    "Dogs",
                    "狗"
                  ],
                  "value": 120
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 60
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "132",
          "prompt": [
            "How many pupils chose Cats? Use its labelled angle.",
            "多少名學生選貓？用標示角度計算。"
          ],
          "feedback": [
            "Answer: 132. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：132。整個圓為360°，用標示角度計算，不用量角。"
          ]
        },
        {
          "id": "p6-pieangle-difficult-3",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Use the labelled angle out of 360°. Do not measure it.",
            "用標示角度除以360°，不用量角。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 288,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "angle",
              "parts": [
                {
                  "name": [
                    "Science",
                    "科學"
                  ],
                  "value": 120
                },
                {
                  "name": [
                    "History",
                    "歷史"
                  ],
                  "value": 120
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 120
                }
              ]
            }
          ],
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "96",
          "prompt": [
            "How many pupils chose Science? Use its labelled angle.",
            "多少名學生選科學？用標示角度計算。"
          ],
          "feedback": [
            "Answer: 96. The whole circle is 360°; use the labelled angle, not a measurement.",
            "答案：96。整個圓為360°，用標示角度計算，不用量角。"
          ]
        }
      ]
    },
    {
      "id": "p6-piecompare",
      "title": [
        "Compare different totals",
        "比較不同總數"
      ],
      "teach": [
        [
          "Compare the numbers of pupils, using each group’s own total.",
          "用各組自己的總數，計算並比較人數。"
        ]
      ],
      "practical": [
        "Compare two supplied charts with different totals. Explain your calculation.",
        "比較兩幅總數不同的圖，解釋計算方法。"
      ],
      "model": 3,
      "together": [
        {
          "id": "p6-piecompare-together-1",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Reading",
                    "閱讀"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 60
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Reading",
                    "閱讀"
                  ],
                  "value": 60
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "a",
          "options": [
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Reading?",
            "哪組選閱讀的人數較多？"
          ],
          "feedback": [
            "A: 80 pupils. B: 60 pupils. Use each total.",
            "A組：80人；B組：60人。分別用各組總數計算。"
          ]
        },
        {
          "id": "p6-piecompare-together-2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Walking",
                    "步行"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 75
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Walking",
                    "步行"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 50
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "same",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Walking?",
            "哪組選步行的人數較多？"
          ],
          "feedback": [
            "A: 50 pupils. B: 50 pupils. Use each total.",
            "A組：50人；B組：50人。分別用各組總數計算。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-piecompare-easy-1",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Fruit",
                    "水果"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 80
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Fruit",
                    "水果"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 60
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "b",
          "options": [
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Fruit?",
            "哪組選水果的人數較多？"
          ],
          "feedback": [
            "A: 20 pupils. B: 40 pupils. Use each total.",
            "A組：20人；B組：40人。分別用各組總數計算。"
          ]
        },
        {
          "id": "p6-piecompare-easy-2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 50,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Football",
                    "足球"
                  ],
                  "value": 60
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 40
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Football",
                    "足球"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 70
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Football?",
            "哪組選足球的人數較多？"
          ],
          "feedback": [
            "A: 30 pupils. B: 60 pupils. Use each total.",
            "A組：30人；B組：60人。分別用各組總數計算。"
          ]
        },
        {
          "id": "p6-piecompare-easy-3",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 120,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Stories",
                    "故事"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 50
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 240,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Stories",
                    "故事"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 75
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "same",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Stories?",
            "哪組選故事的人數較多？"
          ],
          "feedback": [
            "A: 60 pupils. B: 60 pupils. Use each total.",
            "A組：60人；B組：60人。分別用各組總數計算。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-piecompare-normal-1",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Music",
                    "音樂"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 70
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Music",
                    "音樂"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 80
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "a",
          "options": [
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Music?",
            "哪組選音樂的人數較多？"
          ],
          "feedback": [
            "A: 60 pupils. B: 20 pupils. Use each total.",
            "A組：60人；B組：20人。分別用各組總數計算。"
          ]
        },
        {
          "id": "p6-piecompare-normal-2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 300,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Chess",
                    "棋類"
                  ],
                  "value": 10
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 90
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 100,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Chess",
                    "棋類"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 60
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "b",
          "options": [
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Chess?",
            "哪組選棋類的人數較多？"
          ],
          "feedback": [
            "A: 30 pupils. B: 40 pupils. Use each total.",
            "A組：30人；B組：40人。分別用各組總數計算。"
          ]
        },
        {
          "id": "p6-piecompare-normal-3",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 80,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Rice",
                    "飯"
                  ],
                  "value": 75
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 25
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 120,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Rice",
                    "飯"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 75
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "a",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Rice?",
            "哪組選飯的人數較多？"
          ],
          "feedback": [
            "A: 60 pupils. B: 30 pupils. Use each total.",
            "A組：60人；B組：30人。分別用各組總數計算。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-piecompare-difficult-1",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Park",
                    "公園"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 65
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 50,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Park",
                    "公園"
                  ],
                  "value": 70
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 30
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "a",
          "options": [
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Park?",
            "哪組選公園的人數較多？"
          ],
          "feedback": [
            "A: 70 pupils. B: 35 pupils. Use each total.",
            "A組：70人；B組：35人。分別用各組總數計算。"
          ]
        },
        {
          "id": "p6-piecompare-difficult-2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 200,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Cats",
                    "貓"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 55
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 300,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Cats",
                    "貓"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 70
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "same",
          "options": [
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Cats?",
            "哪組選貓的人數較多？"
          ],
          "feedback": [
            "A: 90 pupils. B: 90 pupils. Use each total.",
            "A組：90人；B組：90人。分別用各組總數計算。"
          ]
        },
        {
          "id": "p6-piecompare-difficult-3",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the numbers of pupils, using each group’s own total.",
            "用各組自己的總數，計算並比較人數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": 50,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Science",
                    "科學"
                  ],
                  "value": 80
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 20
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": 300,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Science",
                    "科學"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 80
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "b",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Science?",
            "哪組選科學的人數較多？"
          ],
          "feedback": [
            "A: 40 pupils. B: 60 pupils. Use each total.",
            "A組：40人；B組：60人。分別用各組總數計算。"
          ]
        }
      ]
    },
    {
      "id": "p6-pielimits",
      "title": [
        "Know what the chart cannot tell",
        "知道圖表不能說明甚麼"
      ],
      "teach": [
        [
          "A larger percentage need not mean more pupils. Check the totals.",
          "百分比較大，不一定人數較多，要看總數。"
        ]
      ],
      "practical": [
        "Find a claim that needs missing totals. Explain what extra information is needed.",
        "找出需要欠缺總數才能判斷的說法，說明所需資料。"
      ],
      "model": 4,
      "together": [
        {
          "id": "p6-pielimits-together-1",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Reading",
                    "閱讀"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 50
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Reading",
                    "閱讀"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 75
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "unknown",
          "options": [
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "unknown",
              [
                "Cannot tell without the totals",
                "沒有總數，不能判斷"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Reading?",
            "哪組選閱讀的人數較多？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        },
        {
          "id": "p6-pielimits-together-2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Walking",
                    "步行"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 70
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Walking",
                    "步行"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 80
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "sharecompare",
          "answer": "a",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same percentage",
                "百分比相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has a greater percentage choosing Walking?",
            "哪組選步行的百分比較大？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-pielimits-easy-1",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Fruit",
                    "水果"
                  ],
                  "value": 10
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 90
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Fruit",
                    "水果"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 60
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "needed",
          "answer": "totals",
          "options": [
            [
              "size",
              [
                "The printed circle sizes",
                "印出的圓的大小"
              ]
            ],
            [
              "totals",
              [
                "The total number of pupils in each group",
                "各組學生總數"
              ]
            ],
            [
              "colour",
              [
                "The sector colours",
                "扇形的顏色"
              ]
            ]
          ],
          "prompt": [
            "What else is needed to find how many pupils chose Fruit in each group?",
            "要計算各組選水果的人數，還需要甚麼資料？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        },
        {
          "id": "p6-pielimits-easy-2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Football",
                    "足球"
                  ],
                  "value": 75
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 25
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Football",
                    "足球"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 75
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "unknown",
          "options": [
            [
              "unknown",
              [
                "Cannot tell without the totals",
                "沒有總數，不能判斷"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Football?",
            "哪組選足球的人數較多？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        },
        {
          "id": "p6-pielimits-easy-3",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Stories",
                    "故事"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 65
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Stories",
                    "故事"
                  ],
                  "value": 70
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 30
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "sharecompare",
          "answer": "b",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same percentage",
                "百分比相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has a greater percentage choosing Stories?",
            "哪組選故事的百分比較大？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-pielimits-normal-1",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Music",
                    "音樂"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 55
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Music",
                    "音樂"
                  ],
                  "value": 30
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 70
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "needed",
          "answer": "totals",
          "options": [
            [
              "size",
              [
                "The printed circle sizes",
                "印出的圓的大小"
              ]
            ],
            [
              "totals",
              [
                "The total number of pupils in each group",
                "各組學生總數"
              ]
            ],
            [
              "colour",
              [
                "The sector colours",
                "扇形的顏色"
              ]
            ]
          ],
          "prompt": [
            "What else is needed to find how many pupils chose Music in each group?",
            "要計算各組選音樂的人數，還需要甚麼資料？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        },
        {
          "id": "p6-pielimits-normal-2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Chess",
                    "棋類"
                  ],
                  "value": 80
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 20
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Chess",
                    "棋類"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 80
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "unknown",
          "options": [
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "unknown",
              [
                "Cannot tell without the totals",
                "沒有總數，不能判斷"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ],
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Chess?",
            "哪組選棋類的人數較多？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        },
        {
          "id": "p6-pielimits-normal-3",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Rice",
                    "飯"
                  ],
                  "value": 65
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 35
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Rice",
                    "飯"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 60
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "sharecompare",
          "answer": "a",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same percentage",
                "百分比相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has a greater percentage choosing Rice?",
            "哪組選飯的百分比較大？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-pielimits-difficult-1",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Park",
                    "公園"
                  ],
                  "value": 15
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 85
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Park",
                    "公園"
                  ],
                  "value": 60
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "needed",
          "answer": "totals",
          "options": [
            [
              "size",
              [
                "The printed circle sizes",
                "印出的圓的大小"
              ]
            ],
            [
              "totals",
              [
                "The total number of pupils in each group",
                "各組學生總數"
              ]
            ],
            [
              "colour",
              [
                "The sector colours",
                "扇形的顏色"
              ]
            ]
          ],
          "prompt": [
            "What else is needed to find how many pupils chose Park in each group?",
            "要計算各組選公園的人數，還需要甚麼資料？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        },
        {
          "id": "p6-pielimits-difficult-2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Cats",
                    "貓"
                  ],
                  "value": 40
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 60
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Cats",
                    "貓"
                  ],
                  "value": 60
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 40
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "compare",
          "answer": "unknown",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same number",
                "人數相同"
              ]
            ],
            [
              "unknown",
              [
                "Cannot tell without the totals",
                "沒有總數，不能判斷"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has more pupils choosing Cats?",
            "哪組選貓的人數較多？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        },
        {
          "id": "p6-pielimits-difficult-3",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "A larger percentage need not mean more pupils. Check the totals.",
            "百分比較大，不一定人數較多，要看總數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "focus": 0,
          "pieFigure": [
            {
              "title": [
                "Example group A: one choice per pupil",
                "例子A組：每人選一項"
              ],
              "whole": [
                "All pupils in example group A",
                "例子A組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Science",
                    "科學"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 75
                }
              ]
            },
            {
              "title": [
                "Example group B: one choice per pupil",
                "例子B組：每人選一項"
              ],
              "whole": [
                "All pupils in example group B",
                "例子B組全部學生"
              ],
              "total": null,
              "unit": [
                "pupils",
                "人"
              ],
              "mode": "percent",
              "parts": [
                {
                  "name": [
                    "Science",
                    "科學"
                  ],
                  "value": 50
                },
                {
                  "name": [
                    "Other choice",
                    "另一選項"
                  ],
                  "value": 50
                }
              ]
            }
          ],
          "type": "choice",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "sharecompare",
          "answer": "b",
          "options": [
            [
              "b",
              [
                "Group B",
                "B組"
              ]
            ],
            [
              "same",
              [
                "Same percentage",
                "百分比相同"
              ]
            ],
            [
              "a",
              [
                "Group A",
                "A組"
              ]
            ]
          ],
          "prompt": [
            "Which group has a greater percentage choosing Science?",
            "哪組選科學的百分比較大？"
          ],
          "feedback": [
            "The percentages describe shares. Counts require each group’s total.",
            "百分數說明比例，要計算人數，需知道各組總數。"
          ]
        }
      ]
    }
  ],
  "checks": [
    {
      "id": "p6-picheck-1",
      "lesson": "p6-piewhole",
      "objective": "6D3.1",
      "hint": [
        "A pie shows parts of one whole. All its parts make 100%.",
        "圓形圖顯示同一整體的各部分，合共100%。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 260,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Dance",
                "舞蹈"
              ],
              "value": 65
            },
            {
              "name": [
                "Drama",
                "戲劇"
              ],
              "value": 15
            },
            {
              "name": [
                "Other",
                "其他"
              ],
              "value": 20
            }
          ]
        }
      ],
      "type": "choice",
      "unitLabel": [
        "pupils",
        "人"
      ],
      "operation": "largest",
      "answer": "A",
      "options": [
        [
          "C",
          [
            "Other",
            "其他"
          ]
        ],
        [
          "A",
          [
            "Dance",
            "舞蹈"
          ]
        ],
        [
          "B",
          [
            "Drama",
            "戲劇"
          ]
        ]
      ],
      "prompt": [
        "Which choice has the largest share?",
        "哪一項所佔比例最大？"
      ],
      "feedback": [
        "Compare the labelled percentages of this same whole.",
        "比較同一整體各項標示的百分數。"
      ]
    },
    {
      "id": "p6-picheck-2",
      "lesson": "p6-piewhole",
      "objective": "6D3.1",
      "hint": [
        "A pie shows parts of one whole. All its parts make 100%.",
        "圓形圖顯示同一整體的各部分，合共100%。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 280,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Badminton",
                "羽毛球"
              ],
              "value": 75
            },
            {
              "name": [
                "Basketball",
                "籃球"
              ],
              "value": 10
            },
            {
              "name": [
                "Other",
                "其他"
              ],
              "value": 15
            }
          ]
        }
      ],
      "type": "choice",
      "unitLabel": [
        "pupils",
        "人"
      ],
      "operation": "whole",
      "answer": "whole",
      "options": [
        [
          "whole",
          [
            "All pupils in example group A",
            "例子A組全部學生"
          ]
        ],
        [
          "part",
          [
            "Only pupils choosing Badminton",
            "只選羽毛球的學生"
          ]
        ],
        [
          "all",
          [
            "All pupils in every school",
            "所有學校的全部學生"
          ]
        ]
      ],
      "prompt": [
        "What does the whole circle represent?",
        "整個圓代表甚麼？"
      ],
      "feedback": [
        "The whole is named below the chart title. Each pupil belongs to one part.",
        "圖題下已說明整體，每名學生屬於一個部分。"
      ]
    },
    {
      "id": "p6-picheck-3",
      "lesson": "p6-piepercent",
      "objective": "6D3.2",
      "hint": [
        "Find the whole, then calculate the part.",
        "先認清整體，再計算部分。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 260,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Dance",
                "舞蹈"
              ],
              "value": 65
            },
            {
              "name": [
                "Drama",
                "戲劇"
              ],
              "value": 15
            },
            {
              "name": [
                "Other",
                "其他"
              ],
              "value": 20
            }
          ],
          "hidden": [
            0
          ]
        }
      ],
      "type": "value",
      "unitLabel": [
        "%",
        "%"
      ],
      "operation": "missing",
      "answer": "65",
      "prompt": [
        "Find the missing percentage, marked ?.",
        "求標示「？」的百分數。"
      ],
      "feedback": [
        "Answer: 65. Use the labelled share of 260 pupils, or subtract from 100%.",
        "答案：65。用260人的標示比例計算，或由100%減去已知部分。"
      ]
    },
    {
      "id": "p6-picheck-4",
      "lesson": "p6-piepercent",
      "objective": "6D3.2",
      "hint": [
        "Find the whole, then calculate the part.",
        "先認清整體，再計算部分。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 280,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Badminton",
                "羽毛球"
              ],
              "value": 75
            },
            {
              "name": [
                "Basketball",
                "籃球"
              ],
              "value": 10
            },
            {
              "name": [
                "Other",
                "其他"
              ],
              "value": 15
            }
          ]
        }
      ],
      "type": "value",
      "unitLabel": [
        "pupils",
        "人"
      ],
      "operation": "difference",
      "answer": "182",
      "prompt": [
        "How many pupils is the difference between Badminton and Basketball?",
        "羽毛球和籃球的人數相差多少？"
      ],
      "feedback": [
        "Answer: 182. Use the labelled share of 280 pupils, or subtract from 100%.",
        "答案：182。用280人的標示比例計算，或由100%減去已知部分。"
      ]
    },
    {
      "id": "p6-picheck-5",
      "lesson": "p6-pieangle",
      "objective": "6D3.2",
      "hint": [
        "Use the labelled angle out of 360°. Do not measure it.",
        "用標示角度除以360°，不用量角。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 312,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "angle",
          "parts": [
            {
              "name": [
                "Dance",
                "舞蹈"
              ],
              "value": 270
            },
            {
              "name": [
                "Drama",
                "戲劇"
              ],
              "value": 45
            },
            {
              "name": [
                "Other",
                "其他"
              ],
              "value": 45
            }
          ],
          "hidden": [
            0
          ]
        }
      ],
      "type": "value",
      "unitLabel": [
        "degrees",
        "度"
      ],
      "operation": "angle",
      "answer": "270",
      "prompt": [
        "Find the missing labelled angle, marked ?.",
        "求標示「？」的角度。"
      ],
      "feedback": [
        "Answer: 270. The whole circle is 360°; use the labelled angle, not a measurement.",
        "答案：270。整個圓為360°，用標示角度計算，不用量角。"
      ]
    },
    {
      "id": "p6-picheck-6",
      "lesson": "p6-pieangle",
      "objective": "6D3.2",
      "hint": [
        "Use the labelled angle out of 360°. Do not measure it.",
        "用標示角度除以360°，不用量角。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 336,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "angle",
          "parts": [
            {
              "name": [
                "Badminton",
                "羽毛球"
              ],
              "value": 225
            },
            {
              "name": [
                "Basketball",
                "籃球"
              ],
              "value": 90
            },
            {
              "name": [
                "Other",
                "其他"
              ],
              "value": 45
            }
          ]
        }
      ],
      "type": "value",
      "unitLabel": [
        "of the whole",
        "佔整體"
      ],
      "operation": "fraction",
      "answer": "5/8",
      "prompt": [
        "What fraction chose Badminton?",
        "選羽毛球的佔整體幾分之幾？"
      ],
      "feedback": [
        "Answer: 5/8. The whole circle is 360°; use the labelled angle, not a measurement.",
        "答案：5/8。整個圓為360°，用標示角度計算，不用量角。"
      ]
    },
    {
      "id": "p6-picheck-7",
      "lesson": "p6-piecompare",
      "objective": "6D3.2",
      "hint": [
        "Compare the numbers of pupils, using each group’s own total.",
        "用各組自己的總數，計算並比較人數。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 200,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Dance",
                "舞蹈"
              ],
              "value": 65
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 35
            }
          ]
        },
        {
          "title": [
            "Example group B: one choice per pupil",
            "例子B組：每人選一項"
          ],
          "whole": [
            "All pupils in example group B",
            "例子B組全部學生"
          ],
          "total": 100,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Dance",
                "舞蹈"
              ],
              "value": 40
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 60
            }
          ]
        }
      ],
      "type": "choice",
      "unitLabel": [
        "pupils",
        "人"
      ],
      "operation": "compare",
      "answer": "a",
      "options": [
        [
          "same",
          [
            "Same number",
            "人數相同"
          ]
        ],
        [
          "a",
          [
            "Group A",
            "A組"
          ]
        ],
        [
          "b",
          [
            "Group B",
            "B組"
          ]
        ]
      ],
      "prompt": [
        "Which group has more pupils choosing Dance?",
        "哪組選舞蹈的人數較多？"
      ],
      "feedback": [
        "A: 130 pupils. B: 40 pupils. Use each total.",
        "A組：130人；B組：40人。分別用各組總數計算。"
      ]
    },
    {
      "id": "p6-picheck-8",
      "lesson": "p6-piecompare",
      "objective": "6D3.2",
      "hint": [
        "Compare the numbers of pupils, using each group’s own total.",
        "用各組自己的總數，計算並比較人數。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": 400,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Badminton",
                "羽毛球"
              ],
              "value": 15
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 85
            }
          ]
        },
        {
          "title": [
            "Example group B: one choice per pupil",
            "例子B組：每人選一項"
          ],
          "whole": [
            "All pupils in example group B",
            "例子B組全部學生"
          ],
          "total": 100,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Badminton",
                "羽毛球"
              ],
              "value": 60
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 40
            }
          ]
        }
      ],
      "type": "choice",
      "unitLabel": [
        "pupils",
        "人"
      ],
      "operation": "compare",
      "answer": "same",
      "options": [
        [
          "a",
          [
            "Group A",
            "A組"
          ]
        ],
        [
          "b",
          [
            "Group B",
            "B組"
          ]
        ],
        [
          "same",
          [
            "Same number",
            "人數相同"
          ]
        ]
      ],
      "prompt": [
        "Which group has more pupils choosing Badminton?",
        "哪組選羽毛球的人數較多？"
      ],
      "feedback": [
        "A: 60 pupils. B: 60 pupils. Use each total.",
        "A組：60人；B組：60人。分別用各組總數計算。"
      ]
    },
    {
      "id": "p6-picheck-9",
      "lesson": "p6-pielimits",
      "objective": "6D3.2",
      "hint": [
        "A larger percentage need not mean more pupils. Check the totals.",
        "百分比較大，不一定人數較多，要看總數。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": null,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Dance",
                "舞蹈"
              ],
              "value": 20
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 80
            }
          ]
        },
        {
          "title": [
            "Example group B: one choice per pupil",
            "例子B組：每人選一項"
          ],
          "whole": [
            "All pupils in example group B",
            "例子B組全部學生"
          ],
          "total": null,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Dance",
                "舞蹈"
              ],
              "value": 40
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 60
            }
          ]
        }
      ],
      "type": "choice",
      "unitLabel": [
        "pupils",
        "人"
      ],
      "operation": "needed",
      "answer": "totals",
      "options": [
        [
          "size",
          [
            "The printed circle sizes",
            "印出的圓的大小"
          ]
        ],
        [
          "totals",
          [
            "The total number of pupils in each group",
            "各組學生總數"
          ]
        ],
        [
          "colour",
          [
            "The sector colours",
            "扇形的顏色"
          ]
        ]
      ],
      "prompt": [
        "What else is needed to find how many pupils chose Dance in each group?",
        "要計算各組選舞蹈的人數，還需要甚麼資料？"
      ],
      "feedback": [
        "The percentages describe shares. Counts require each group’s total.",
        "百分數說明比例，要計算人數，需知道各組總數。"
      ]
    },
    {
      "id": "p6-picheck-10",
      "lesson": "p6-pielimits",
      "objective": "6D3.2",
      "hint": [
        "A larger percentage need not mean more pupils. Check the totals.",
        "百分比較大，不一定人數較多，要看總數。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "focus": 0,
      "pieFigure": [
        {
          "title": [
            "Example group A: one choice per pupil",
            "例子A組：每人選一項"
          ],
          "whole": [
            "All pupils in example group A",
            "例子A組全部學生"
          ],
          "total": null,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Badminton",
                "羽毛球"
              ],
              "value": 60
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 40
            }
          ]
        },
        {
          "title": [
            "Example group B: one choice per pupil",
            "例子B組：每人選一項"
          ],
          "whole": [
            "All pupils in example group B",
            "例子B組全部學生"
          ],
          "total": null,
          "unit": [
            "pupils",
            "人"
          ],
          "mode": "percent",
          "parts": [
            {
              "name": [
                "Badminton",
                "羽毛球"
              ],
              "value": 30
            },
            {
              "name": [
                "Other choice",
                "另一選項"
              ],
              "value": 70
            }
          ]
        }
      ],
      "type": "choice",
      "unitLabel": [
        "pupils",
        "人"
      ],
      "operation": "compare",
      "answer": "unknown",
      "options": [
        [
          "a",
          [
            "Group A",
            "A組"
          ]
        ],
        [
          "b",
          [
            "Group B",
            "B組"
          ]
        ],
        [
          "same",
          [
            "Same number",
            "人數相同"
          ]
        ],
        [
          "unknown",
          [
            "Cannot tell without the totals",
            "沒有總數，不能判斷"
          ]
        ]
      ],
      "prompt": [
        "Which group has more pupils choosing Badminton?",
        "哪組選羽毛球的人數較多？"
      ],
      "feedback": [
        "The percentages describe shares. Counts require each group’s total.",
        "百分數說明比例，要計算人數，需知道各組總數。"
      ]
    }
  ]
};
