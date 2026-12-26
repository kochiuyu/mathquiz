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
            "The group has 40 pupils. Does each pupil appear exactly once?",
            "全組有40人。每人是否只計算一次？"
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
            "50% + 30% + 20% = 100%. All 40 pupils are included. ",
            "50% + 30% + 20% = 100%。合共包括全部40人。"
          ]
        },
        {
          "id": "p6-piewhole-together-2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "The group has 60 pupils. Does each pupil appear exactly once?",
            "全組有60人。每人是否只計算一次？"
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
            "25% + 35% + 40% = 100%. All 60 pupils are included. ",
            "25% + 35% + 40% = 100%。合共包括全部60人。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-piewhole-easy-1",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "The group has 80 pupils. Does each pupil appear exactly once?",
            "全組有80人。每人是否只計算一次？"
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
            "20% + 30% + 50% = 100%. All 80 pupils are included. The largest share is 50% (Other).",
            "20% + 30% + 50% = 100%。合共包括全部80人。最大的一份是其他，佔50%。"
          ]
        },
        {
          "id": "p6-piewhole-easy-2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "The group has 100 pupils. Does each pupil appear exactly once?",
            "全組有100人。每人是否只計算一次？"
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
            "40% + 35% + 25% = 100%. All 100 pupils are included. ",
            "40% + 35% + 25% = 100%。合共包括全部100人。"
          ]
        },
        {
          "id": "p6-piewhole-easy-3",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "hint": [
            "The group has 120 pupils. Does each pupil appear exactly once?",
            "全組有120人。每人是否只計算一次？"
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
            "60% + 25% + 15% = 100%. All 120 pupils are included. ",
            "60% + 25% + 15% = 100%。合共包括全部120人。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-piewhole-normal-1-r2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "type": "value",
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "prompt": [
            "Each pupil chose one activity. How many name badges are needed for everyone who chose Music?",
            "每人選一項活動。為所有選音樂的學生製作名牌，需要多少個？"
          ],
          "hint": [
            "Match the Music sector to its share of all the pupils.",
            "找出音樂部分佔全組人數的百分比。"
          ],
          "feedback": [
            "Music accounts for 35% of 80 pupils. 80 × 35 ÷ 100 = 28 pupils, so 28 badges are needed.",
            "選音樂的佔80人的35%，共有80×35÷100＝28人，所以需要28個名牌。"
          ],
          "answer": "28",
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
                    "Music",
                    "音樂"
                  ],
                  "value": 35
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 40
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
          "operation": "part",
          "focus": 0,
          "unitLabel": [
            "badges",
            "個"
          ]
        },
        {
          "id": "p6-piewhole-normal-2-r2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "type": "value",
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "prompt": [
            "Pupils who chose Music or Art will meet in the hall. How many seats do they need altogether?",
            "選音樂或美術的學生到禮堂集合。他們共需要多少個座位？"
          ],
          "hint": [
            "Which sector can you leave out? Each pupil is counted once.",
            "可以剔除哪一部分？每名學生只計一次。"
          ],
          "feedback": [
            "Music and Art cover 25% + 45% = 70% of the group. 120 × 70 ÷ 100 = 84 seats.",
            "音樂和美術合佔25%＋45%＝70%，需要120×70÷100＝84個座位。"
          ],
          "answer": "84",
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
                    "Music",
                    "音樂"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 30
                }
              ]
            }
          ],
          "operation": "rest",
          "focus": 2,
          "unitLabel": [
            "seats",
            "個"
          ]
        },
        {
          "id": "p6-piewhole-normal-3-r2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "type": "value",
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "prompt": [
            "How many more pupils chose Art than Music?",
            "選美術的比選音樂的多多少人？"
          ],
          "hint": [
            "Both percentages refer to the same group. What share is the gap?",
            "兩個百分比以同一組人為整體，相差的部分佔全組多少？"
          ],
          "feedback": [
            "The gap is 50% − 30% = 20% of the group. That means 60 × 20 ÷ 100 = 12 pupils, not 20 pupils.",
            "相差的部分佔全組50%－30%＝20%，即60×20÷100＝12人。20是百分數的數值，並非相差的人數。"
          ],
          "answer": "12",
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
          "operation": "difference",
          "focus": 0,
          "unitLabel": [
            "pupils",
            "人"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-piewhole-difficult-1-r2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "type": "value",
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "prompt": [
            "The total is missing. There are 24 pupils in Music. How many pupils are in the whole group? Explain how you scaled up.",
            "圖中欠缺總人數。選音樂的有24人，全組有多少人？說明怎樣由部分求整體。"
          ],
          "hint": [
            "Find how many pupils represent 10% before building the whole.",
            "先找出10%代表多少人，再求整體。"
          ],
          "feedback": [
            "30% represents 24 pupils. So 10% represents 24 ÷ 3 = 8 pupils. All ten such parts give 8 × 10 = 80 pupils.",
            "30%代表24人，所以10%代表24÷3＝8人。全組有10個這樣的部分，共8×10＝80人。"
          ],
          "answer": "80",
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
                  "value": 30
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 45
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
          "operation": "recoverTotal",
          "focus": 0,
          "unitLabel": [
            "pupils",
            "人"
          ],
          "knownPart": 24
        },
        {
          "id": "p6-piewhole-difficult-2-r2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "type": "value",
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "prompt": [
            "Some pupils switch from Art to Music. Nobody joins or leaves the group. How many must switch so that Art and Music have equal numbers? Explain why moving the full gap fails.",
            "部分學生由美術改選音樂，全組人數不變。要使兩項人數相同，須有多少人改選？說明為甚麼不能把相差的人數全部調走。"
          ],
          "hint": [
            "Track both groups when one pupil switches.",
            "一人改選時，兩項的人數各有甚麼變化？"
          ],
          "feedback": [
            "Art has 40 pupils and Music has 20. Each switch closes the gap by 2, so 20 ÷ 2 = 10 switch. Both then have 30. Moving 20 would just reverse the counts.",
            "美術有40人，音樂有20人。每人改選令差距縮小2人，所以須有20÷2＝10人改選，兩項各有30人。若調走20人，只會令兩項人數對調。"
          ],
          "answer": "10",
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
                    "Music",
                    "音樂"
                  ],
                  "value": 20
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 40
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
          "operation": "transfer",
          "focus": 0,
          "unitLabel": [
            "pupils",
            "人"
          ]
        },
        {
          "id": "p6-piewhole-difficult-3-r2",
          "lesson": "p6-piewhole",
          "objective": "6D3.1",
          "type": "value",
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "prompt": [
            "Only new pupils join Music. Nobody else changes activity. How many new pupils are needed for Music to make up half of the enlarged group? Explain why the original total cannot be used throughout.",
            "新加入的學生全部選音樂，原有學生的選擇不變。要使音樂人數佔新總人數的一半，須加入多少人？說明為甚麼不能一直用原來的總人數。"
          ],
          "hint": [
            "Which two sets of pupils must be equal when Music is half? Which set stays fixed?",
            "音樂佔一半時，哪兩組人數相等？哪一組的人數不變？"
          ],
          "feedback": [
            "Music has 80 × 25% = 20 pupils. The other 60 stay outside Music. Music must also reach 60, so 60 − 20 = 40 join. The new total is 120 and 60 is half.",
            "音樂有80×25%＝20人，其餘60人的選擇不變。音樂也要有60人，須加入60－20＝40人。新總數是120人，60人剛好佔一半。"
          ],
          "answer": "40",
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
                    "Music",
                    "音樂"
                  ],
                  "value": 25
                },
                {
                  "name": [
                    "Art",
                    "美術"
                  ],
                  "value": 45
                },
                {
                  "name": [
                    "Other",
                    "其他"
                  ],
                  "value": 30
                }
              ]
            }
          ],
          "operation": "joinMusic",
          "focus": 0,
          "unitLabel": [
            "pupils",
            "人"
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
            "What fraction of the full 100% does the named sector cover? Apply it to 40 pupils.",
            "該扇形佔100%的幾分之幾？再乘以40人。"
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
            "40 × 50 ÷ 100 = 20 pupils.",
            "40 × 50 ÷ 100 = 20人。"
          ]
        },
        {
          "id": "p6-piepercent-together-2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "What fraction of the full 100% does the named sector cover? Apply it to 60 pupils.",
            "該扇形佔100%的幾分之幾？再乘以60人。"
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
            "60 × 25 ÷ 100 = 15 pupils.",
            "60 × 25 ÷ 100 = 15人。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-piepercent-easy-1",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "What fraction of the full 100% does the named sector cover? Apply it to 80 pupils.",
            "該扇形佔100%的幾分之幾？再乘以80人。"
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
            "80 × 20 ÷ 100 = 16 pupils.",
            "80 × 20 ÷ 100 = 16人。"
          ]
        },
        {
          "id": "p6-piepercent-easy-2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "What fraction of the full 100% does the named sector cover? Apply it to 100 pupils.",
            "該扇形佔100%的幾分之幾？再乘以100人。"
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
            "100 × 40 ÷ 100 = 40 pupils.",
            "100 × 40 ÷ 100 = 40人。"
          ]
        },
        {
          "id": "p6-piepercent-easy-3",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Both shares use 120 pupils. Find the gap between their percentages first.",
            "兩部分都以120人為整體。先求百分比相差多少。"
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
            "60% − 25% = 35%. 120 × 35 ÷ 100 = 42 pupils.",
            "60% − 25% = 35%. 120 × 35 ÷ 100 = 42人。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-piepercent-normal-1-r2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Find the share left after the two labelled sectors.",
            "先求扣除兩個已標示部分後餘下的百分比。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "42",
          "prompt": [
            "The Music label is missing. How many pupils chose Music?",
            "音樂部分的百分比欠缺了。選音樂的有多少人？"
          ],
          "feedback": [
            "Music takes 100% − 50% − 20% = 30%. Of 140 pupils, 140 × 30% = 42 chose Music.",
            "音樂佔100%－50%－20%＝30%。選音樂的有140×30%＝42人。"
          ]
        },
        {
          "id": "p6-piepercent-normal-2-r2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Both percentages refer to the same group. What share separates them?",
            "兩個百分比都以同一組為整體，兩者相差的部分佔全組多少？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "operation": "difference",
          "answer": "48",
          "prompt": [
            "How many more pupils chose Puzzles than Chess?",
            "選砌圖的比選棋類的多多少人？"
          ],
          "feedback": [
            "The difference represents 45% − 15% = 30% of the group. That is 160 × 30% = 48 pupils.",
            "相差的部分佔全組45%－15%＝30%，即160×30%＝48人。"
          ]
        },
        {
          "id": "p6-piepercent-normal-3-r2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Which sector is left out of the dining room count?",
            "哪一部分不用計入大飯堂的人數？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "focus": 2,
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
          "operation": "rest",
          "answer": "117",
          "prompt": [
            "Only pupils choosing Rice or Noodles use the main dining room. How many pupils use it?",
            "只有選飯或麵的學生在大飯堂用膳。共有多少人在大飯堂用膳？"
          ],
          "feedback": [
            "Rice and Noodles together make 45% + 20% = 65%. There are 180 × 65% = 117 pupils in the main room.",
            "飯和麵合佔45%＋20%＝65%，在大飯堂用膳的有180×65%＝117人。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-piepercent-difficult-1-r2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Track what happens to both counts after one switch.",
            "想想每有一人改選，兩項的人數各有甚麼變化。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "operation": "balanceAB",
          "answer": "10",
          "prompt": [
            "Some pupils switch from Park to Museum until the two counts match. How many switch? Explain why moving the full difference would fail.",
            "部分學生由公園改選博物館，直至兩項人數相等。多少人改選？為甚麼不能把相差的人數全部調走？"
          ],
          "feedback": [
            "Park has 200 × 35% = 70 pupils and Museum has 50. Each switch closes the gap by 2. Moving 20 ÷ 2 = 10 gives 60 each. Moving 20 would swap the counts.",
            "公園有200×35%＝70人，博物館有50人。每人改選使差距縮小2人。改選的有20÷2＝10人，兩項各有60人。若調走20人，兩項人數只會對調。"
          ]
        },
        {
          "id": "p6-piepercent-difficult-2-r2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Which total would make one pupil equal to 1%?",
            "總人數是多少時，每人剛好佔1%？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "operation": "fixCount",
          "answer": "12",
          "misread": 10,
          "prompt": [
            "Yan reads the Cats label as a count of 10 pupils. By how many pupils is this too low? Explain when the label 10% would mean 10 pupils.",
            "欣欣把貓的標示看成10人。她少算了多少人？說明在甚麼情況下10%才代表10人。"
          ],
          "feedback": [
            "Cats accounts for 220 × 10% = 22 pupils, so the error is 22 − 10 = 12 pupils. For 10% to be 10 pupils, the whole must be 100 pupils.",
            "選貓的有220×10%＝22人，少算了22－10＝12人。全組有100人時，10%才是10人。"
          ]
        },
        {
          "id": "p6-piepercent-difficult-3-r2",
          "lesson": "p6-piepercent",
          "objective": "6D3.2",
          "hint": [
            "Which two choices remain? Did the original percentages use the smaller group?",
            "剩下哪兩項？圖中的百分比是按人數減少後計算的嗎？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "operation": "excludeC",
          "answer": "84",
          "prompt": [
            "The pupils in Other leave. By how many pupils does Science now exceed all the remaining non-Science pupils? Explain which total you used with the chart percentages.",
            "選其他的學生離開後，選科學的比餘下沒有選科學的多多少人？說明用圖中百分比計算時應採用哪個總人數。"
          ],
          "feedback": [
            "Only Science and History remain. Their shares refer to the original 240 pupils. The difference is 240 × (55% − 20%) = 84 pupils. Using the smaller total would shrink both counts incorrectly.",
            "只剩科學和歷史。圖中百分比以原來的240人為整體，相差240×（55%－20%）＝84人。若用離開後的總人數，兩項的人數都會算少了。"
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
            "What fraction of the full 360° does the named sector cover? Apply it to 48 pupils.",
            "該扇形佔360°的幾分之幾？再乘以48人。"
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
            "48 × 180 ÷ 360 = 24 pupils.",
            "48 × 180 ÷ 360 = 24人。"
          ]
        },
        {
          "id": "p6-pieangle-together-2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Write 90° over the full angle. Which common factor can you cancel?",
            "把90°寫成整周角的幾分之幾，再約簡。"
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
            "90° ÷ 360° = 1/4.",
            "90° ÷ 360° = 1/4。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-pieangle-easy-1",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "What fraction of the full 360° does the named sector cover? Apply it to 96 pupils.",
            "該扇形佔360°的幾分之幾？再乘以96人。"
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
            "96 × 120 ÷ 360 = 32 pupils.",
            "96 × 120 ÷ 360 = 32人。"
          ]
        },
        {
          "id": "p6-pieangle-easy-2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "What fraction of the full 360° does the named sector cover? Apply it to 120 pupils.",
            "該扇形佔360°的幾分之幾？再乘以120人。"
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
            "120 × 60 ÷ 360 = 20 pupils.",
            "120 × 60 ÷ 360 = 20人。"
          ]
        },
        {
          "id": "p6-pieangle-easy-3",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Write 45° over the full angle. Which common factor can you cancel?",
            "把45°寫成整周角的幾分之幾，再約簡。"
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
            "45° ÷ 360° = 1/8.",
            "45° ÷ 360° = 1/8。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-pieangle-normal-1-r2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "How many degrees remain after Art and Other?",
            "扣除美術和其他後，還餘下多少度？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
            "pupils",
            "人"
          ],
          "operation": "part",
          "answer": "70",
          "prompt": [
            "The Music angle is missing. How many pupils chose Music? Use the labels without measuring.",
            "音樂部分的角度欠缺了。不用量角，求選音樂的人數。"
          ],
          "feedback": [
            "The missing angle is 360° − 120° − 90° = 150°. Music has 168 × 150 ÷ 360 = 70 pupils.",
            "欠缺的角是360°－120°－90°＝150°。選音樂的有168×150÷360＝70人。"
          ]
        },
        {
          "id": "p6-pieangle-normal-2-r2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Find the angle for everyone outside Puzzles.",
            "求出砌圖以外各部分的角度總和。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "focus": 1,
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
          "operation": "rest",
          "answer": "144",
          "prompt": [
            "Chess and Other share a venue. How many pupils will use it?",
            "選棋類和其他的學生共用一個場地。共有多少人使用這場地？"
          ],
          "feedback": [
            "The two sectors span 135° + 135° = 270°, three quarters of the circle. That gives 192 × 3 ÷ 4 = 144 pupils.",
            "兩部分共135°＋135°＝270°，佔全圓的四分之三，共有192×3÷4＝144人。"
          ]
        },
        {
          "id": "p6-pieangle-normal-3-r2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Convert the difference in angles into a fraction of a turn.",
            "把角度的差化為全圓的幾分之幾。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "operation": "difference",
          "answer": "72",
          "prompt": [
            "How many more pupils chose Noodles than Rice?",
            "選麵的比選飯的多多少人？"
          ],
          "feedback": [
            "The gap is 150° − 30° = 120°, one third of 360°. The difference is 216 ÷ 3 = 72 pupils.",
            "相差150°－30°＝120°，是360°的三分之一。人數相差216÷3＝72人。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-pieangle-difficult-1-r2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "What part of the old circle becomes the whole new circle?",
            "舊圖的哪一部分變成新圖的整個圓？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
            "°",
            "°"
          ],
          "operation": "redraw",
          "answer": "120",
          "prompt": [
            "Only Park and Other are shown in a new pie chart. Museum is excluded. What is the new Park angle in degrees? Explain why the angle changes.",
            "新圓形圖只包括公園和其他，不包括博物館。公園在新圖中佔多少度？解釋角度改變的原因。"
          ],
          "feedback": [
            "The remaining sectors total 90° + 180° = 270°. Park takes 90 ÷ 270 = 1/3 of that group. Its new angle is 360° ÷ 3 = 120°. The same pupils now form a larger share.",
            "餘下兩部分共90°＋180°＝270°。公園佔餘下人數的90÷270＝三分之一，新角度是360°÷3＝120°。人數不變，但所佔比例變大了。"
          ]
        },
        {
          "id": "p6-pieangle-difficult-2-r2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "What fraction of the whole group switched?",
            "改選的人佔全組的幾分之幾？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
            "°",
            "°"
          ],
          "operation": "shiftAngle",
          "answer": "30",
          "moved": 22,
          "prompt": [
            "22 pupils switch from Cats to Dogs. Nobody leaves. By how many degrees does the Dogs sector increase? Explain why the increase is not 22°.",
            "22人由貓改選狗，沒有人離開。狗的部分增加了多少度？解釋為甚麼並非增加22°。"
          ],
          "feedback": [
            "22 out of 264 is 1/12 of the group. The increase is 360° ÷ 12 = 30°, taking Dogs from 120° to 150°. The whole circle represents 264 people, not 360 people.",
            "22人佔264人的十二分之一，增加360°÷12＝30°，由120°變成150°。整個圓代表264人，並非360人。"
          ]
        },
        {
          "id": "p6-pieangle-difficult-3-r2",
          "lesson": "p6-pieangle",
          "objective": "6D3.2",
          "hint": [
            "Update both the Science count and the whole group before converting to degrees.",
            "先更新科學人數和全組人數，再換算角度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
            "°",
            "°"
          ],
          "operation": "newAngle",
          "answer": "144",
          "joined": 32,
          "prompt": [
            "32 new pupils all choose Science. Nobody else changes choice. Find the new Science angle in degrees. Explain why adding 32° to the old angle is incorrect.",
            "新增32人全選科學，原有學生的選擇不變。求科學的新角度，並說明為甚麼不能把原來的角度加32°。"
          ],
          "feedback": [
            "Science had 288 ÷ 3 = 96 pupils. Now 128 of 320 pupils choose Science. That gives 360° × 128 ÷ 320 = 144°. The 32 counts pupils, and the whole has changed too.",
            "原有288÷3＝96人選科學，現在320人中有128人選科學。新角度是360°×128÷320＝144°。32是人數，整體也改變了。"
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
            "You see 40% and 60%. Are you comparing shares or actual numbers of pupils?",
            "圖中有40%和60%。要比較比例，還是實際人數？"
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
            "You see 25% and 50%. Are you comparing shares or actual numbers of pupils?",
            "圖中有25%和50%。要比較比例，還是實際人數？"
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
            "You see 20% and 40%. Are you comparing shares or actual numbers of pupils?",
            "圖中有20%和40%。要比較比例，還是實際人數？"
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
            "You see 60% and 30%. Are you comparing shares or actual numbers of pupils?",
            "圖中有60%和30%。要比較比例，還是實際人數？"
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
            "You see 50% and 25%. Are you comparing shares or actual numbers of pupils?",
            "圖中有50%和25%。要比較比例，還是實際人數？"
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
          "id": "p6-piecompare-normal-1-r2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Read each percentage with its own group size.",
            "把各組的百分比配對該組的總人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "combined",
          "answer": "80",
          "prompt": [
            "The two groups attend the same Music workshop. How many pupils chose Music altogether?",
            "兩組選音樂的學生一起參加工作坊。合共有多少人選音樂？"
          ],
          "feedback": [
            "Group A sends 200 × 30% = 60 pupils. Group B sends 100 × 20% = 20. Together they send 80 pupils.",
            "A組有200×30%＝60人，B組有100×20%＝20人，合共80人。"
          ]
        },
        {
          "id": "p6-piecompare-normal-2-r2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Find two counts before taking a difference.",
            "先求兩組各有多少人選棋類，再求差。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "gap",
          "answer": "10",
          "prompt": [
            "How many more pupils chose Chess in group B than in group A?",
            "B組選棋類的比A組多多少人？"
          ],
          "feedback": [
            "Group B has 100 × 40% = 40 players and group A has 300 × 10% = 30. The difference is 10 pupils.",
            "B組有100×40%＝40人，A組有300×10%＝30人，相差10人。"
          ]
        },
        {
          "id": "p6-piecompare-normal-3-r2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Use the other sector in each chart.",
            "找出兩圖中另一選項的部分。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "meals",
            "份"
          ],
          "operation": "otherCombined",
          "answer": "110",
          "prompt": [
            "One meal is ordered for each pupil. Across both groups, how many meals are needed for pupils who did not choose Rice?",
            "每名學生訂一份餐。兩組沒有選飯的學生合共需要多少份餐？"
          ],
          "feedback": [
            "Group A needs 80 × 25% = 20 such meals. Group B needs 120 × 75% = 90. Together they need 110 meals.",
            "A組需要80×25%＝20份，B組需要120×75%＝90份，共需110份。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-piecompare-difficult-1-r2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Find the target number of pupils first. Which share of B must equal that number?",
            "先求目標人數。B組的哪個百分比要代表這人數？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "match",
          "answer": "100",
          "prompt": [
            "Group B keeps the same percentage choosing Park. How many pupils in total would B need to match the number choosing Park in group A? Explain why B can be smaller.",
            "B組選公園的百分比不變。若要兩組選公園的人數相同，B組共須有多少人？說明為甚麼B組可以較小。"
          ],
          "feedback": [
            "Group A has 200 × 35% = 70 choosing Park. For B, 70% of 100 is 70. B needs only half as many pupils because its share is twice as large.",
            "A組有200×35%＝70人選公園。B組要有70÷70%＝100人。B組所佔百分比是A組的兩倍，所以只需一半總人數。"
          ]
        },
        {
          "id": "p6-piecompare-difficult-2-r2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Would both groups have equal influence if one has more pupils?",
            "兩組的人數不同，對結果的影響相同嗎？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "%",
            "%"
          ],
          "operation": "pooled",
          "answer": "36",
          "prompt": [
            "Kit averages the two Cats percentages and gets 37.5%. What percentage of all the pupils chose Cats? Explain the error.",
            "阿傑把兩組選貓的百分比取平均，得37.5%。兩組合計，選貓的佔總人數百分之幾？說明錯處。"
          ],
          "feedback": [
            "A has 200 × 45% = 90 and B has 300 × 30% = 90. Together 180 out of 500 chose Cats, or 36%. Averaging the percentages gives the smaller group too much weight.",
            "A組有200×45%＝90人，B組有300×30%＝90人。合共500人中有180人選貓，佔36%。直接把百分比平均會高估較小組別的影響。"
          ]
        },
        {
          "id": "p6-piecompare-difficult-3-r2",
          "lesson": "p6-piecompare",
          "objective": "6D3.2",
          "hint": [
            "Compare the group sizes as well as the shares.",
            "除了比例，也要比較兩組的總人數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "catchUp",
          "answer": "20",
          "prompt": [
            "Group A has the larger Science percentage. How many new Science pupils must join A to match B’s current Science count? Explain why A is behind.",
            "A組選科學的百分比較大。要追上B組現時選科學的人數，A組須增加多少名選科學的學生？說明為甚麼A組原本較少人選科學。"
          ],
          "feedback": [
            "A has 50 × 80% = 40 pupils. B has 300 × 20% = 60 because its group is six times as large. A needs 60 − 40 = 20 more pupils.",
            "A組有50×80%＝40人。B組的總人數是A組的6倍，所以有300×20%＝60人選科學。A組須增加60－40＝20人。"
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
            "You see 50% and 25%. Are you comparing shares or actual numbers of pupils?",
            "圖中有50%和25%。要比較比例，還是實際人數？"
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
            "A 50%, B 25%. Compare percentages directly. To get counts, multiply each share by its own group size.",
            "甲組50%，乙組25%。百分比可直接比較。要算人數，須分別乘以各組總人數。"
          ]
        },
        {
          "id": "p6-pielimits-together-2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "You see 30% and 20%. Are you comparing shares or actual numbers of pupils?",
            "圖中有30%和20%。要比較比例，還是實際人數？"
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
            "A 30%, B 20%. Compare percentages directly. To get counts, multiply each share by its own group size.",
            "甲組30%，乙組20%。百分比可直接比較。要算人數，須分別乘以各組總人數。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-pielimits-easy-1",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "You see 10% and 40%. Are you comparing shares or actual numbers of pupils?",
            "圖中有10%和40%。要比較比例，還是實際人數？"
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
            "A 10%, B 40%. Compare percentages directly. To get counts, multiply each share by its own group size.",
            "甲組10%，乙組40%。百分比可直接比較。要算人數，須分別乘以各組總人數。"
          ]
        },
        {
          "id": "p6-pielimits-easy-2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "You see 75% and 25%. Are you comparing shares or actual numbers of pupils?",
            "圖中有75%和25%。要比較比例，還是實際人數？"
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
            "A 75%, B 25%. Compare percentages directly. To get counts, multiply each share by its own group size.",
            "甲組75%，乙組25%。百分比可直接比較。要算人數，須分別乘以各組總人數。"
          ]
        },
        {
          "id": "p6-pielimits-easy-3",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "You see 35% and 70%. Are you comparing shares or actual numbers of pupils?",
            "圖中有35%和70%。要比較比例，還是實際人數？"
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
            "A 35%, B 70%. Compare percentages directly. To get counts, multiply each share by its own group size.",
            "甲組35%，乙組70%。百分比可直接比較。要算人數，須分別乘以各組總人數。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-pielimits-normal-1-r2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "Decide whether this question asks about a share or a number of pupils.",
            "想想題目要比較的是比例還是人數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
                "Equal shares",
                "比例相同"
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
              "unknown",
              [
                "Cannot tell",
                "不能判斷"
              ]
            ]
          ],
          "prompt": [
            "The group sizes are missing. Which group has a higher proportion choosing Music?",
            "圖中沒有列出各組的總人數。哪一組選音樂的比例較高？"
          ],
          "feedback": [
            "A has 45% and B has 30%. A has the larger share. Without totals we cannot tell which has more Music pupils.",
            "A組佔45%，B組佔30%，所以A組的比例較高。欠缺總人數，仍不能判斷哪一組選音樂的人數較多。"
          ]
        },
        {
          "id": "p6-pielimits-normal-2-r2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "Could the group with the smaller share have many more pupils overall?",
            "比例較小的一組，總人數會否多得多？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
            "A coach has one Chess kit per player. Which group needs more kits, based only on the charts?",
            "教練為每名選棋類的學生預備一套棋具。單憑圖表，哪組需要較多棋具？"
          ],
          "feedback": [
            "With 100 in each group, A needs 80 kits and B needs 20. With 100 in A and 500 in B, B needs 100 kits and A still needs 80. Either group could need more.",
            "若各有100人，A組需80套，B組需20套。若A組有100人而B組有500人，B組需100套，A組仍需80套。兩組都有可能需要較多棋具。"
          ]
        },
        {
          "id": "p6-pielimits-normal-3-r2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "Does the extra information make the two wholes equal?",
            "補充資料能否確定兩組的總人數相同？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "givenGap",
          "answer": "15",
          "sizes": [
            60,
            60
          ],
          "prompt": [
            "Suppose each group has 60 pupils. How many more pupils chose Rice in A than in B?",
            "假設每組各有60人。A組選飯的比B組多多少人？"
          ],
          "feedback": [
            "A has 60 × 65% = 39 pupils choosing Rice. B has 60 × 40% = 24. A has 39 − 24 = 15 more.",
            "A組有60×65%＝39人選飯，B組有60×40%＝24人，相差39－24＝15人。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-pielimits-difficult-1-r2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "Find how many chose Park in B. What percentage of A does this represent?",
            "先求B組選公園的人數。這人數佔A組的百分之幾？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "equalCount",
          "answer": "200",
          "sizeB": 50,
          "prompt": [
            "Group B has 50 pupils. Both groups send the same number to the Park. How many pupils are in A? Explain how the smaller sector can represent the same count.",
            "B組有50人，兩組選公園的人數相同。A組共有多少人？解釋較小的扇形為何能代表相同人數。"
          ],
          "feedback": [
            "B sends 50 × 60% = 30 pupils. Those 30 are 15% of A, so A has 30 ÷ 15% = 200 pupils. A is four times as large, so a quarter of the percentage is enough.",
            "B組有50×60%＝30人選公園。這30人佔A組的15%，所以A組有30÷15%＝200人。A組總人數是B組的4倍，所需百分比只是B組的四分之一。"
          ]
        },
        {
          "id": "p6-pielimits-difficult-2-r2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "Express both counts as shares of B’s total.",
            "試把兩組選貓的人數都表示為B組總人數的百分比。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "operation": "doubleGroup",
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
            "Group A has twice as many pupils as B. Which group has more pupils choosing Cats? Justify your answer without assuming equal group sizes.",
            "A組總人數是B組的兩倍。哪組選貓的人數較多？利用兩組的人數關係解釋。"
          ],
          "feedback": [
            "A’s 40% of twice B’s size equals 80% of B’s total. B’s own Cats count is 60% of that total. So A has more, whatever the actual totals.",
            "A組選貓的人數是B組總人數的2×40%＝80%，B組選貓的人數是B組總人數的60%。因此即使不知道實際總人數，也知道A組較多。"
          ]
        },
        {
          "id": "p6-pielimits-difficult-3-r2",
          "lesson": "p6-pielimits",
          "objective": "6D3.2",
          "hint": [
            "Apply each share to its own total, then compare the order of the counts with the order of the percentages.",
            "按各組總人數計算，再比較人數和百分比的大小次序。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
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
          "type": "value",
          "unitLabel": [
            "pupils",
            "人"
          ],
          "operation": "givenGap",
          "answer": "10",
          "sizes": [
            120,
            40
          ],
          "prompt": [
            "Ming says the larger Science percentage always means more Science pupils. Suppose A has 120 pupils and B has 40. How many more chose Science in A than in B? Explain what this proves.",
            "小明說選科學的百分比較大，人數就一定較多。假設A組有120人，B組有40人。A組選科學的比B組多多少人？這例子證明了甚麼？"
          ],
          "feedback": [
            "A has 120 × 25% = 30 and B has 40 × 50% = 20. A has 10 more despite the smaller percentage. This one example disproves Ming’s claim.",
            "A組有120×25%＝30人，B組有40×50%＝20人。A組百分比較小，卻多10人選科學。這個反例足以推翻小明的說法。"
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
        "The group has 260 pupils. Does each pupil appear exactly once?",
        "全組有260人。每人是否只計算一次？"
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
        "65% + 15% + 20% = 100%. All 260 pupils are included. The largest share is 65% (Dance).",
        "65% + 15% + 20% = 100%。合共包括全部260人。最大的一份是舞蹈，佔65%。"
      ]
    },
    {
      "id": "p6-picheck-2",
      "lesson": "p6-piewhole",
      "objective": "6D3.1",
      "hint": [
        "The group has 280 pupils. Does each pupil appear exactly once?",
        "全組有280人。每人是否只計算一次？"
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
        "75% + 10% + 15% = 100%. All 280 pupils are included. ",
        "75% + 10% + 15% = 100%。合共包括全部280人。"
      ]
    },
    {
      "id": "p6-picheck-3",
      "lesson": "p6-piepercent",
      "objective": "6D3.2",
      "hint": [
        "Add the two known percentages first. What remains of the whole?",
        "把兩個已知百分比相加，還欠整體的多少？"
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
        "100% − 15% − 20% = 65%.",
        "100% − 15% − 20% = 65%。"
      ]
    },
    {
      "id": "p6-picheck-4",
      "lesson": "p6-piepercent",
      "objective": "6D3.2",
      "hint": [
        "Both shares use 280 pupils. Find the gap between their percentages first.",
        "兩部分都以280人為整體。先求百分比相差多少。"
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
        "75% − 10% = 65%. 280 × 65 ÷ 100 = 182 pupils.",
        "75% − 10% = 65%. 280 × 65 ÷ 100 = 182人。"
      ]
    },
    {
      "id": "p6-picheck-5",
      "lesson": "p6-pieangle",
      "objective": "6D3.2",
      "hint": [
        "Cover the unknown sector. Subtract the two visible labels from one full turn.",
        "把整周角減去兩個已知角度。"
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
        "360° − 45° − 45° = 270°.",
        "360° − 45° − 45° = 270°。"
      ]
    },
    {
      "id": "p6-picheck-6",
      "lesson": "p6-pieangle",
      "objective": "6D3.2",
      "hint": [
        "Write 225° over the full angle. Which common factor can you cancel?",
        "把225°寫成整周角的幾分之幾，再約簡。"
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
        "225° ÷ 360° = 5/8.",
        "225° ÷ 360° = 5/8。"
      ]
    },
    {
      "id": "p6-picheck-7",
      "lesson": "p6-piecompare",
      "objective": "6D3.2",
      "hint": [
        "You see 65% and 40%. Are you comparing shares or actual numbers of pupils?",
        "圖中有65%和40%。要比較比例，還是實際人數？"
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
        "You see 15% and 60%. Are you comparing shares or actual numbers of pupils?",
        "圖中有15%和60%。要比較比例，還是實際人數？"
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
        "You see 20% and 40%. Are you comparing shares or actual numbers of pupils?",
        "圖中有20%和40%。要比較比例，還是實際人數？"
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
        "A 20%, B 40%. Compare percentages directly. To get counts, multiply each share by its own group size.",
        "甲組20%，乙組40%。百分比可直接比較。要算人數，須分別乘以各組總人數。"
      ]
    },
    {
      "id": "p6-picheck-10",
      "lesson": "p6-pielimits",
      "objective": "6D3.2",
      "hint": [
        "You see 60% and 30%. Are you comparing shares or actual numbers of pupils?",
        "圖中有60%和30%。要比較比例，還是實際人數？"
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
        "A 60%, B 30%. Compare percentages directly. To get counts, multiply each share by its own group size.",
        "甲組60%，乙組30%。百分比可直接比較。要算人數，須分別乘以各組總人數。"
      ]
    }
  ]
};
