window.MathQuizP4CutbuildData={
  "path": "cutbuild",
  "title": [
    "Cut and build shapes",
    "分割與拼合圖形"
  ],
  "lessons": [
    {
      "id": "p4-tracepolygon",
      "title": [
        "Trace the outside",
        "沿外邊走"
      ],
      "teach": [
        [
          "A polygon is a closed outline of at least three straight sides.",
          "多邊形由至少三條線段首尾相接圍成。"
        ]
      ],
      "practical": [
        "Trace paper polygons, including an indented one. Point out sides and corners.",
        "沿紙多邊形外邊描畫，包括凹入的圖形，指出邊和頂點。"
      ],
      "model": 0,
      "together": [
        {
          "id": "p4-tracepolygon-together-1",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Follow the long straight edge. Does your finger turn where the join meets it?",
            "沿着長直邊走。到了接縫處，手指要轉彎嗎？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              6,
              0
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                6,
                0
              ],
              [
                0,
                4
              ]
            ]
          ],
          "answer": "3",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The two parts along the same straight line make one side. Count that side and the other two to get 3.",
            "同一直線上的兩段合成一條邊，加上另外兩條，共有3條邊。"
          ]
        },
        {
          "id": "p4-tracepolygon-together-2",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Follow the pointed end as well as the flat edges. Leave out the join.",
            "沿外框走，尖角兩旁的邊也要數。不要數接縫。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -6,
              3
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                -4,
                0
              ],
              [
                -4,
                6
              ],
              [
                -6,
                3
              ]
            ]
          ],
          "answer": "5",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The pointed end has 2 sloping sides. Add the other 3 outside sides to get 5.",
            "尖端有2條斜邊，加上其餘3條外邊，共5條。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p4-tracepolygon-easy-1",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Start at a corner. Count a new side only when you turn along the outside.",
            "由一個頂點出發，沿外框走。每次轉彎才開始數新的一條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -8,
              0
            ],
            [
              -8,
              -4
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -4,
                0
              ],
              [
                -4,
                -4
              ],
              [
                0,
                -4
              ]
            ],
            [
              [
                -4,
                0
              ],
              [
                -8,
                0
              ],
              [
                -8,
                -4
              ],
              [
                -4,
                -4
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The top, bottom, left and right edges make 4 sides. The join runs inside the shape.",
            "上、下、左、右各有一條邊，共4條。接縫在圖形裏面，不計算在內。"
          ]
        },
        {
          "id": "p4-tracepolygon-easy-2",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "closed",
          "hint": [
            "Start at one end and trace the lines. Can you get back to the start without retracing a line?",
            "從一端沿線走，不重走同一段線，能回到起點嗎？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -4
            ],
            [
              4,
              -4
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [],
          "answer": "no",
          "prompt": [
            "Is the outline a polygon?",
            "圖中的線條圍成多邊形嗎？"
          ],
          "feedback": [
            "No. The two ends do not meet. Straight sides must form a closed shape to make a polygon.",
            "不是。兩端沒有接起來。多邊形必須由直線段圍成封閉圖形。"
          ],
          "open": true,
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
        },
        {
          "id": "p4-tracepolygon-easy-3",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Trace the bend that goes inwards too. Count the horizontal and vertical sides separately.",
            "凹進去的部分也要沿邊走。分開數橫邊和直邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              6,
              0
            ],
            [
              6,
              2
            ],
            [
              2,
              2
            ],
            [
              2,
              5
            ],
            [
              0,
              5
            ]
          ],
          "pieces": [],
          "answer": "6",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The notch is part of the outside. There are 3 horizontal sides and 3 vertical sides, so 6 in all.",
            "凹進去的邊也是外邊。橫邊有3條，直邊有3條，共6條。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p4-tracepolygon-normal-1",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Follow the pointed end as well as the flat edges. Leave out the join.",
            "沿外框走，尖角兩旁的邊也要數。不要數接縫。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              8
            ],
            [
              -4,
              8
            ],
            [
              -6,
              4
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                8
              ],
              [
                -4,
                8
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                -4,
                0
              ],
              [
                -4,
                8
              ],
              [
                -6,
                4
              ]
            ]
          ],
          "answer": "5",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The pointed end has 2 sloping sides. Add the other 3 outside sides to get 5.",
            "尖端有2條斜邊，加上其餘3條外邊，共5條。"
          ]
        },
        {
          "id": "p4-tracepolygon-normal-2",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Start at a corner. Count a new side only when you turn along the outside.",
            "由一個頂點出發，沿外框走。每次轉彎才開始數新的一條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -4,
              0
            ],
            [
              -4,
              -4
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -2,
                0
              ],
              [
                -2,
                -4
              ],
              [
                0,
                -4
              ]
            ],
            [
              [
                -2,
                0
              ],
              [
                -4,
                0
              ],
              [
                -4,
                -4
              ],
              [
                -2,
                -4
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The top, bottom, left and right edges make 4 sides. The join runs inside the shape.",
            "上、下、左、右各有一條邊，共4條。接縫在圖形裏面，不計算在內。"
          ]
        },
        {
          "id": "p4-tracepolygon-normal-3",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Start at a corner. Count a new side only when you turn along the outside.",
            "由一個頂點出發，沿外框走。每次轉彎才開始數新的一條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -6
            ],
            [
              6,
              -6
            ],
            [
              6,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -6
              ],
              [
                6,
                0
              ]
            ],
            [
              [
                0,
                -6
              ],
              [
                6,
                -6
              ],
              [
                6,
                0
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The top, bottom, left and right edges make 4 sides. The join runs inside the shape.",
            "上、下、左、右各有一條邊，共4條。接縫在圖形裏面，不計算在內。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p4-tracepolygon-difficult-1",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "closed",
          "hint": [
            "Start at one end and trace the lines. Can you get back to the start without retracing a line?",
            "從一端沿線走，不重走同一段線，能回到起點嗎？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              6,
              0
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [],
          "answer": "no",
          "prompt": [
            "Is the outline a polygon?",
            "圖中的線條圍成多邊形嗎？"
          ],
          "feedback": [
            "No. The two ends do not meet. Straight sides must form a closed shape to make a polygon.",
            "不是。兩端沒有接起來。多邊形必須由直線段圍成封閉圖形。"
          ],
          "open": true,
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
        },
        {
          "id": "p4-tracepolygon-difficult-2",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Trace the bend that goes inwards too. Count the horizontal and vertical sides separately.",
            "凹進去的部分也要沿邊走。分開數橫邊和直邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              6,
              0
            ],
            [
              6,
              2
            ],
            [
              2,
              2
            ],
            [
              2,
              5
            ],
            [
              0,
              5
            ]
          ],
          "pieces": [],
          "answer": "6",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The notch is part of the outside. There are 3 horizontal sides and 3 vertical sides, so 6 in all.",
            "凹進去的邊也是外邊。橫邊有3條，直邊有3條，共6條。"
          ]
        },
        {
          "id": "p4-tracepolygon-difficult-3",
          "lesson": "p4-tracepolygon",
          "objective": "4S2.1",
          "type": "number",
          "kind": "outside",
          "hint": [
            "Start at a corner. Count a new side only when you turn along the outside.",
            "由一個頂點出發，沿外框走。每次轉彎才開始數新的一條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -6,
              0
            ],
            [
              -6,
              -4
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -3,
                0
              ],
              [
                -3,
                -4
              ],
              [
                0,
                -4
              ]
            ],
            [
              [
                -3,
                0
              ],
              [
                -6,
                0
              ],
              [
                -6,
                -4
              ],
              [
                -3,
                -4
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many outside sides?",
            "外邊共有多少條邊？"
          ],
          "feedback": [
            "The top, bottom, left and right edges make 4 sides. The join runs inside the shape.",
            "上、下、左、右各有一條邊，共4條。接縫在圖形裏面，不計算在內。"
          ]
        }
      ]
    },
    {
      "id": "p4-cutcorners",
      "title": [
        "Cut corner to corner",
        "由頂點剪到對角頂點"
      ],
      "teach": [
        [
          "A corner-to-corner cut in a rectangle makes two right-angled triangles.",
          "長方形由頂點剪到對角頂點，可得兩個直角三角形。"
        ]
      ],
      "practical": [
        "With adult help, cut a rectangle and a square corner to corner. Keep both pairs; check right angles and equal sides.",
        "在成人協助下，把長方形及正方形由頂點剪到對角頂點。保留兩組小圖形，檢查直角及等長邊。"
      ],
      "model": 1,
      "together": [
        {
          "id": "p4-cutcorners-together-1",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Look at each end of the diagonal. Which original corners stay whole? Read the lengths beside them.",
            "看看對角線的兩端。哪些角保持完整？讀出這些角兩旁的邊長。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ]
          ],
          "answer": "right",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each piece keeps one right angle. Its two shorter sides measure 4 and 6, so they are unequal.",
            "每塊都保留了一個直角。兩條短邊分別長4和6，長度不同。"
          ]
        },
        {
          "id": "p4-cutcorners-together-2",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Find a corner untouched by the cut in each piece. Compare the sides that meet there.",
            "在每塊找出沒有被剪開的角，比較組成這個角的兩條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -6,
              6
            ],
            [
              -6,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -6,
                0
              ]
            ],
            [
              [
                0,
                6
              ],
              [
                -6,
                6
              ],
              [
                -6,
                0
              ]
            ]
          ],
          "answer": "isoright",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each triangle keeps one right angle. The two sides meeting there both measure 6, so both triangles are isosceles and right-angled.",
            "每個三角形都保留了一個直角，組成直角的兩條邊都長6，所以兩個都是等腰直角三角形。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p4-cutcorners-easy-1",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Look at each end of the diagonal. Which original corners stay whole? Read the lengths beside them.",
            "看看對角線的兩端。哪些角保持完整？讀出這些角兩旁的邊長。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -6
            ],
            [
              4,
              -6
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -6
              ],
              [
                4,
                0
              ]
            ],
            [
              [
                0,
                -6
              ],
              [
                4,
                -6
              ],
              [
                4,
                0
              ]
            ]
          ],
          "answer": "right",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each piece keeps one right angle. Its two shorter sides measure 4 and 6, so they are unequal.",
            "每塊都保留了一個直角。兩條短邊分別長4和6，長度不同。"
          ]
        },
        {
          "id": "p4-cutcorners-easy-2",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Find a corner untouched by the cut in each piece. Compare the sides that meet there.",
            "在每塊找出沒有被剪開的角，比較組成這個角的兩條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -4
            ],
            [
              4,
              -4
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -4
              ],
              [
                4,
                0
              ]
            ],
            [
              [
                0,
                -4
              ],
              [
                4,
                -4
              ],
              [
                4,
                0
              ]
            ]
          ],
          "answer": "isoright",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each triangle keeps one right angle. The two sides meeting there both measure 4, so both triangles are isosceles and right-angled.",
            "每個三角形都保留了一個直角，組成直角的兩條邊都長4，所以兩個都是等腰直角三角形。"
          ]
        },
        {
          "id": "p4-cutcorners-easy-3",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Look at each end of the diagonal. Which original corners stay whole? Read the lengths beside them.",
            "看看對角線的兩端。哪些角保持完整？讀出這些角兩旁的邊長。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ]
          ],
          "answer": "right",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each piece keeps one right angle. Its two shorter sides measure 4 and 6, so they are unequal.",
            "每塊都保留了一個直角。兩條短邊分別長4和6，長度不同。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p4-cutcorners-normal-1",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Find a corner untouched by the cut in each piece. Compare the sides that meet there.",
            "在每塊找出沒有被剪開的角，比較組成這個角的兩條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              8
            ],
            [
              -8,
              8
            ],
            [
              -8,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                8
              ],
              [
                -8,
                0
              ]
            ],
            [
              [
                0,
                8
              ],
              [
                -8,
                8
              ],
              [
                -8,
                0
              ]
            ]
          ],
          "answer": "isoright",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each triangle keeps one right angle. The two sides meeting there both measure 8, so both triangles are isosceles and right-angled.",
            "每個三角形都保留了一個直角，組成直角的兩條邊都長8，所以兩個都是等腰直角三角形。"
          ]
        },
        {
          "id": "p4-cutcorners-normal-2",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Look at each end of the diagonal. Which original corners stay whole? Read the lengths beside them.",
            "看看對角線的兩端。哪些角保持完整？讀出這些角兩旁的邊長。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -6
            ],
            [
              4,
              -6
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -6
              ],
              [
                4,
                0
              ]
            ],
            [
              [
                0,
                -6
              ],
              [
                4,
                -6
              ],
              [
                4,
                0
              ]
            ]
          ],
          "answer": "right",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each piece keeps one right angle. Its two shorter sides measure 4 and 6, so they are unequal.",
            "每塊都保留了一個直角。兩條短邊分別長4和6，長度不同。"
          ]
        },
        {
          "id": "p4-cutcorners-normal-3",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Find a corner untouched by the cut in each piece. Compare the sides that meet there.",
            "在每塊找出沒有被剪開的角，比較組成這個角的兩條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -6
            ],
            [
              6,
              -6
            ],
            [
              6,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -6
              ],
              [
                6,
                0
              ]
            ],
            [
              [
                0,
                -6
              ],
              [
                6,
                -6
              ],
              [
                6,
                0
              ]
            ]
          ],
          "answer": "isoright",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each triangle keeps one right angle. The two sides meeting there both measure 6, so both triangles are isosceles and right-angled.",
            "每個三角形都保留了一個直角，組成直角的兩條邊都長6，所以兩個都是等腰直角三角形。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p4-cutcorners-difficult-1",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Look at each end of the diagonal. Which original corners stay whole? Read the lengths beside them.",
            "看看對角線的兩端。哪些角保持完整？讀出這些角兩旁的邊長。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ]
          ],
          "answer": "right",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each piece keeps one right angle. Its two shorter sides measure 4 and 6, so they are unequal.",
            "每塊都保留了一個直角。兩條短邊分別長4和6，長度不同。"
          ]
        },
        {
          "id": "p4-cutcorners-difficult-2",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Find a corner untouched by the cut in each piece. Compare the sides that meet there.",
            "在每塊找出沒有被剪開的角，比較組成這個角的兩條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              4
            ],
            [
              -4,
              4
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                4
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                4
              ],
              [
                -4,
                4
              ],
              [
                -4,
                0
              ]
            ]
          ],
          "answer": "isoright",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each triangle keeps one right angle. The two sides meeting there both measure 4, so both triangles are isosceles and right-angled.",
            "每個三角形都保留了一個直角，組成直角的兩條邊都長4，所以兩個都是等腰直角三角形。"
          ]
        },
        {
          "id": "p4-cutcorners-difficult-3",
          "lesson": "p4-cutcorners",
          "objective": "4S2.1",
          "type": "choice",
          "kind": "triangleproperties",
          "hint": [
            "Look at each end of the diagonal. Which original corners stay whole? Read the lengths beside them.",
            "看看對角線的兩端。哪些角保持完整？讀出這些角兩旁的邊長。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -6
            ],
            [
              4,
              -6
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -6
              ],
              [
                4,
                0
              ]
            ],
            [
              [
                0,
                -6
              ],
              [
                4,
                -6
              ],
              [
                4,
                0
              ]
            ]
          ],
          "answer": "right",
          "options": [
            [
              "right",
              [
                "Right-angled, unequal short sides",
                "直角三角形，兩條短邊不等長"
              ]
            ],
            [
              "isoright",
              [
                "Isosceles and right-angled",
                "等腰直角三角形"
              ]
            ],
            [
              "neither",
              [
                "No right angle",
                "沒有直角"
              ]
            ]
          ],
          "prompt": [
            "What is true of both pieces?",
            "兩塊小圖形都有甚麼特性？"
          ],
          "feedback": [
            "Each piece keeps one right angle. Its two shorter sides measure 4 and 6, so they are unequal.",
            "每塊都保留了一個直角。兩條短邊分別長4和6，長度不同。"
          ]
        }
      ]
    },
    {
      "id": "p4-choosecuts",
      "title": [
        "Plan different cuts",
        "設計不同剪法"
      ],
      "teach": [
        [
          "Predict the pieces. Then cut and check.",
          "先預測會得到甚麼圖形，再剪開檢查。"
        ]
      ],
      "practical": [
        "Predict two different cuts in a paper polygon. Draw each cut, then cut and keep all pieces.",
        "預測紙多邊形的兩種不同剪法，畫出剪線，再剪開並保留全部小圖形。"
      ],
      "model": 2,
      "together": [
        {
          "id": "p4-choosecuts-together-1",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "piececount",
          "hint": [
            "Imagine lifting each coloured part off the page. Count the parts you can pick up.",
            "想像逐塊拿起有顏色的部分。你能拿起多少塊？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                2,
                0
              ],
              [
                2,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                2,
                0
              ],
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                2,
                4
              ]
            ]
          ],
          "answer": "2",
          "prompt": [
            "How many pieces will these cuts make?",
            "沿這些線剪開，會得到多少塊？"
          ],
          "feedback": [
            "One cut runs all the way across. It leaves one piece on each side, so there are 2 pieces.",
            "一刀由一邊剪到另一邊，剪線兩旁各有一塊，共2塊。"
          ]
        },
        {
          "id": "p4-choosecuts-together-2",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "pieceedges",
          "hint": [
            "Imagine taking A out. Follow its own edge, including the cut.",
            "想像把 A 塊拿出來，沿着它的邊走，也要數剪出來的邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -6,
              3
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                -4,
                0
              ],
              [
                -4,
                6
              ],
              [
                -6,
                3
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many sides does piece A have?",
            "A塊有多少條邊？"
          ],
          "feedback": [
            "A keeps 3 sides or parts of sides from the outline. The cut adds one more, giving 4 sides.",
            "A 塊有3條邊來自原來的外框，加上剪出來的一條邊，共4條。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p4-choosecuts-easy-1",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "piececount",
          "hint": [
            "Start where the cuts meet. Sweep your finger across the regions in order.",
            "由剪線相接的頂點開始，依次數出各個區域。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -8,
              0
            ],
            [
              -8,
              -4
            ],
            [
              -4,
              -6
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -8,
                0
              ],
              [
                -8,
                -4
              ]
            ],
            [
              [
                0,
                0
              ],
              [
                -8,
                -4
              ],
              [
                -4,
                -6
              ]
            ],
            [
              [
                0,
                0
              ],
              [
                -4,
                -6
              ],
              [
                0,
                -4
              ]
            ]
          ],
          "answer": "3",
          "prompt": [
            "How many pieces will these cuts make?",
            "沿這些線剪開，會得到多少塊？"
          ],
          "feedback": [
            "The first cut makes two pieces. The next cut splits one of them again. That gives 3 triangles.",
            "第一刀剪成兩塊，第二刀再把其中一塊剪開，結果有3塊三角形。"
          ]
        },
        {
          "id": "p4-choosecuts-easy-2",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "piececount",
          "hint": [
            "Imagine lifting each coloured part off the page. Count the parts you can pick up.",
            "想像逐塊拿起有顏色的部分。你能拿起多少塊？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -6
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -3
              ],
              [
                4,
                0
              ]
            ],
            [
              [
                0,
                -3
              ],
              [
                0,
                -6
              ],
              [
                4,
                0
              ]
            ]
          ],
          "answer": "2",
          "prompt": [
            "How many pieces will these cuts make?",
            "沿這些線剪開，會得到多少塊？"
          ],
          "feedback": [
            "One cut runs all the way across. It leaves one piece on each side, so there are 2 pieces.",
            "一刀由一邊剪到另一邊，剪線兩旁各有一塊，共2塊。"
          ]
        },
        {
          "id": "p4-choosecuts-easy-3",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "pieceedges",
          "hint": [
            "Imagine taking A out. Follow its own edge, including the cut.",
            "想像把 A 塊拿出來，沿着它的邊走，也要數剪出來的邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              10,
              0
            ],
            [
              10,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                7,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                10,
                0
              ],
              [
                10,
                4
              ],
              [
                7,
                4
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many sides does piece A have?",
            "A塊有多少條邊？"
          ],
          "feedback": [
            "A keeps 3 sides or parts of sides from the outline. The cut adds one more, giving 4 sides.",
            "A 塊有3條邊來自原來的外框，加上剪出來的一條邊，共4條。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p4-choosecuts-normal-1",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "piececount",
          "hint": [
            "Imagine lifting each coloured part off the page. Count the parts you can pick up.",
            "想像逐塊拿起有顏色的部分。你能拿起多少塊？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              8
            ],
            [
              -4,
              8
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                4
              ],
              [
                -4,
                4
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                4
              ],
              [
                0,
                8
              ],
              [
                -4,
                8
              ],
              [
                -4,
                4
              ]
            ]
          ],
          "answer": "2",
          "prompt": [
            "How many pieces will these cuts make?",
            "沿這些線剪開，會得到多少塊？"
          ],
          "feedback": [
            "One cut runs all the way across. It leaves one piece on each side, so there are 2 pieces.",
            "一刀由一邊剪到另一邊，剪線兩旁各有一塊，共2塊。"
          ]
        },
        {
          "id": "p4-choosecuts-normal-2",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "piececount",
          "hint": [
            "Imagine lifting each coloured part off the page. Count the parts you can pick up.",
            "想像逐塊拿起有顏色的部分。你能拿起多少塊？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -4,
              0
            ],
            [
              -4,
              -4
            ],
            [
              -2,
              -6
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -4,
                0
              ],
              [
                -4,
                -4
              ],
              [
                0,
                -4
              ]
            ],
            [
              [
                0,
                -4
              ],
              [
                -4,
                -4
              ],
              [
                -2,
                -6
              ]
            ]
          ],
          "answer": "2",
          "prompt": [
            "How many pieces will these cuts make?",
            "沿這些線剪開，會得到多少塊？"
          ],
          "feedback": [
            "One cut runs all the way across. It leaves one piece on each side, so there are 2 pieces.",
            "一刀由一邊剪到另一邊，剪線兩旁各有一塊，共2塊。"
          ]
        },
        {
          "id": "p4-choosecuts-normal-3",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "pieceedges",
          "hint": [
            "Imagine taking A out. Follow its own edge, including the cut.",
            "想像把 A 塊拿出來，沿着它的邊走，也要數剪出來的邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -6
            ],
            [
              4,
              -6
            ],
            [
              6,
              -3
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -6
              ],
              [
                4,
                -6
              ]
            ],
            [
              [
                0,
                0
              ],
              [
                4,
                -6
              ],
              [
                6,
                -3
              ]
            ],
            [
              [
                0,
                0
              ],
              [
                6,
                -3
              ],
              [
                4,
                0
              ]
            ]
          ],
          "answer": "3",
          "prompt": [
            "How many sides does piece A have?",
            "A塊有多少條邊？"
          ],
          "feedback": [
            "A keeps 2 sides or parts of sides from the outline. The cut adds one more, giving 3 sides.",
            "A 塊有2條邊來自原來的外框，加上剪出來的一條邊，共3條。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p4-choosecuts-difficult-1",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "piececount",
          "hint": [
            "Imagine lifting each coloured part off the page. Count the parts you can pick up.",
            "想像逐塊拿起有顏色的部分。你能拿起多少塊？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              6,
              0
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                6,
                0
              ],
              [
                0,
                4
              ]
            ]
          ],
          "answer": "2",
          "prompt": [
            "How many pieces will these cuts make?",
            "沿這些線剪開，會得到多少塊？"
          ],
          "feedback": [
            "One cut runs all the way across. It leaves one piece on each side, so there are 2 pieces.",
            "一刀由一邊剪到另一邊，剪線兩旁各有一塊，共2塊。"
          ]
        },
        {
          "id": "p4-choosecuts-difficult-2",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "piececount",
          "hint": [
            "Imagine lifting each coloured part off the page. Count the parts you can pick up.",
            "想像逐塊拿起有顏色的部分。你能拿起多少塊？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              8
            ],
            [
              -4,
              8
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                -4,
                5
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                3
              ],
              [
                0,
                8
              ],
              [
                -4,
                8
              ],
              [
                -4,
                5
              ]
            ]
          ],
          "answer": "2",
          "prompt": [
            "How many pieces will these cuts make?",
            "沿這些線剪開，會得到多少塊？"
          ],
          "feedback": [
            "One cut runs all the way across. It leaves one piece on each side, so there are 2 pieces.",
            "一刀由一邊剪到另一邊，剪線兩旁各有一塊，共2塊。"
          ]
        },
        {
          "id": "p4-choosecuts-difficult-3",
          "lesson": "p4-choosecuts",
          "objective": "4S2.1",
          "type": "number",
          "kind": "pieceedges",
          "hint": [
            "Imagine taking A out. Follow its own edge, including the cut.",
            "想像把 A 塊拿出來，沿着它的邊走，也要數剪出來的邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -6,
              0
            ],
            [
              -6,
              -4
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -3,
                0
              ],
              [
                -3,
                -4
              ],
              [
                0,
                -4
              ]
            ],
            [
              [
                -3,
                0
              ],
              [
                -6,
                0
              ],
              [
                -6,
                -4
              ],
              [
                -3,
                -4
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many sides does piece A have?",
            "A塊有多少條邊？"
          ],
          "feedback": [
            "A keeps 3 sides or parts of sides from the outline. The cut adds one more, giving 4 sides.",
            "A 塊有3條邊來自原來的外框，加上剪出來的一條邊，共4條。"
          ]
        }
      ]
    },
    {
      "id": "p4-jointriangles",
      "title": [
        "Join triangle pieces",
        "拼合三角形"
      ],
      "teach": [
        [
          "Turn and slide pieces. Trace only the outside.",
          "轉動及平移小圖形，只沿外邊描畫。"
        ]
      ],
      "practical": [
        "Use two matching paper triangles. Make two different polygons; trace each outside edge.",
        "用兩個形狀及大小相同的紙三角形，拼出兩種多邊形，描出各自外邊。"
      ],
      "model": 3,
      "together": [
        {
          "id": "p4-jointriangles-together-1",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Look at the outside corner marks. Compare the lengths along the top and side.",
            "看看外框的角記號，再比較上邊和側邊的長度。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
          "answer": "square",
          "options": [
            [
              "square",
              [
                "Square",
                "正方形"
              ]
            ],
            [
              "rectangle",
              [
                "Rectangle (not a square)",
                "長方形（不是正方形）"
              ]
            ],
            [
              "triangle",
              [
                "Triangle",
                "三角形"
              ]
            ],
            [
              "parallelogram",
              [
                "Parallelogram (not a rectangle)",
                "平行四邊形（不是長方形）"
              ]
            ]
          ],
          "prompt": [
            "Name the whole outside shape.",
            "整個外邊圍成甚麼圖形？"
          ],
          "feedback": [
            "Four equal sides and four right angles make a square. The diagonal is inside.",
            "外框四邊等長，有四個直角，所以是正方形。對角線在圖形裏面。"
          ]
        },
        {
          "id": "p4-jointriangles-together-2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Trace past the join. Compare neighbouring outside lengths and check the corners.",
            "沿外框走過接縫，比較鄰邊的長度，再檢查各個角。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ]
          ],
          "answer": "rectangle",
          "options": [
            [
              "square",
              [
                "Square",
                "正方形"
              ]
            ],
            [
              "rectangle",
              [
                "Rectangle (not a square)",
                "長方形（不是正方形）"
              ]
            ],
            [
              "triangle",
              [
                "Triangle",
                "三角形"
              ]
            ],
            [
              "parallelogram",
              [
                "Parallelogram (not a rectangle)",
                "平行四邊形（不是長方形）"
              ]
            ]
          ],
          "prompt": [
            "Name the whole outside shape.",
            "整個外邊圍成甚麼圖形？"
          ],
          "feedback": [
            "The outside has four right angles. The long and short sides differ, so this is a rectangle but not a square.",
            "外框有四個直角，長邊和短邊不等長，所以是長方形，並非正方形。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p4-jointriangles-easy-1",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Trace the long straight side. Does the join make a turn there?",
            "沿長直邊走，看看接縫處有沒有轉彎。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -8,
              0
            ],
            [
              -4,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -4,
                0
              ],
              [
                -4,
                -4
              ]
            ],
            [
              [
                -4,
                0
              ],
              [
                -8,
                0
              ],
              [
                -4,
                -4
              ]
            ]
          ],
          "answer": "triangle",
          "options": [
            [
              "square",
              [
                "Square",
                "正方形"
              ]
            ],
            [
              "rectangle",
              [
                "Rectangle (not a square)",
                "長方形（不是正方形）"
              ]
            ],
            [
              "triangle",
              [
                "Triangle",
                "三角形"
              ]
            ],
            [
              "parallelogram",
              [
                "Parallelogram (not a rectangle)",
                "平行四邊形（不是長方形）"
              ]
            ]
          ],
          "prompt": [
            "Name the whole outside shape.",
            "整個外邊圍成甚麼圖形？"
          ],
          "feedback": [
            "The two short edges line up to form one long side. With the two sloping sides, that makes a triangle.",
            "兩段短邊連成一條長直邊，跟兩條斜邊圍成三角形。"
          ]
        },
        {
          "id": "p4-jointriangles-easy-2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Compare opposite sides in pairs. Then look for right angles on the outside.",
            "逐對比較對邊，再看看外框有沒有直角。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -4
            ],
            [
              4,
              -8
            ],
            [
              4,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -4
              ],
              [
                4,
                -4
              ]
            ],
            [
              [
                0,
                -4
              ],
              [
                4,
                -8
              ],
              [
                4,
                -4
              ]
            ]
          ],
          "answer": "parallelogram",
          "options": [
            [
              "square",
              [
                "Square",
                "正方形"
              ]
            ],
            [
              "rectangle",
              [
                "Rectangle (not a square)",
                "長方形（不是正方形）"
              ]
            ],
            [
              "triangle",
              [
                "Triangle",
                "三角形"
              ]
            ],
            [
              "parallelogram",
              [
                "Parallelogram (not a rectangle)",
                "平行四邊形（不是長方形）"
              ]
            ]
          ],
          "prompt": [
            "Name the whole outside shape.",
            "整個外邊圍成甚麼圖形？"
          ],
          "feedback": [
            "The two upright sides are parallel. The two sloping sides are parallel too. There are no right angles, so choose parallelogram.",
            "兩條直邊互相平行，兩條斜邊也互相平行。外框沒有直角，所以選平行四邊形。"
          ]
        },
        {
          "id": "p4-jointriangles-easy-3",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Look at the outside corner marks. Compare the lengths along the top and side.",
            "看看外框的角記號，再比較上邊和側邊的長度。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              6,
              0
            ],
            [
              6,
              6
            ],
            [
              0,
              6
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                6,
                0
              ],
              [
                0,
                6
              ]
            ],
            [
              [
                6,
                0
              ],
              [
                6,
                6
              ],
              [
                0,
                6
              ]
            ]
          ],
          "answer": "square",
          "options": [
            [
              "square",
              [
                "Square",
                "正方形"
              ]
            ],
            [
              "rectangle",
              [
                "Rectangle (not a square)",
                "長方形（不是正方形）"
              ]
            ],
            [
              "triangle",
              [
                "Triangle",
                "三角形"
              ]
            ],
            [
              "parallelogram",
              [
                "Parallelogram (not a rectangle)",
                "平行四邊形（不是長方形）"
              ]
            ]
          ],
          "prompt": [
            "Name the whole outside shape.",
            "整個外邊圍成甚麼圖形？"
          ],
          "feedback": [
            "Four equal sides and four right angles make a square. The diagonal is inside.",
            "外框四邊等長，有四個直角，所以是正方形。對角線在圖形裏面。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p4-jointriangles-normal-1-g2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Find the edge of each piece that touches the other piece.",
            "找出每塊拼板與另一塊接觸的邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ]
          ],
          "answer": "a",
          "options": [
            [
              "a",
              [
                "4",
                "4"
              ]
            ],
            [
              "b",
              [
                "5",
                "5"
              ]
            ],
            [
              "c",
              [
                "6",
                "6"
              ]
            ]
          ],
          "prompt": [
            "Each triangle has three edges. How many of the six edges are on the outside after joining?",
            "每個三角形有三條邊。拼合後，六條邊中有多少條在外面？"
          ],
          "feedback": [
            "One edge from each triangle is hidden inside. That leaves 6 − 2 = 4.",
            "每個三角形各有一邊藏在裏面，剩下 6 − 2 = 4 條。"
          ]
        },
        {
          "id": "p4-jointriangles-normal-2-g2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Follow that long side. Do you turn at the join?",
            "沿長邊走，到接縫時要轉彎嗎？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -8,
              0
            ],
            [
              -4,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -4,
                0
              ],
              [
                -4,
                -4
              ]
            ],
            [
              [
                -4,
                0
              ],
              [
                -8,
                0
              ],
              [
                -4,
                -4
              ]
            ]
          ],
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
                "1",
                "1"
              ]
            ],
            [
              "c",
              [
                "0",
                "0"
              ]
            ]
          ],
          "prompt": [
            "At the end of the join on the long straight side, how many new outside corners are made?",
            "接縫碰到長直邊的位置，多了多少個頂點？"
          ],
          "feedback": [
            "The two short edges line up. You walk straight past the join.",
            "兩條短邊連成直線，經過接縫時不用轉彎。"
          ]
        },
        {
          "id": "p4-jointriangles-normal-3-g2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Match the upright sides first, then the sloping sides.",
            "先配對直立的邊，再看斜邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -4
            ],
            [
              4,
              -8
            ],
            [
              4,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -4
              ],
              [
                4,
                -4
              ]
            ],
            [
              [
                0,
                -4
              ],
              [
                4,
                -8
              ],
              [
                4,
                -4
              ]
            ]
          ],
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
                "3",
                "3"
              ]
            ]
          ],
          "prompt": [
            "Trace only the outside of the joined shape. How many pairs of parallel sides are there?",
            "只沿拼成的圖形外圍看，有多少對平行邊？"
          ],
          "feedback": [
            "The two upright sides are parallel. The two sloping sides are also parallel.",
            "兩條直立的邊互相平行，兩條斜邊也互相平行。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p4-jointriangles-difficult-1-g2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Look at the corners split by the diagonal.",
            "看被對角線分開的兩個角。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              8,
              0
            ],
            [
              8,
              8
            ],
            [
              0,
              8
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                8,
                0
              ],
              [
                0,
                8
              ]
            ],
            [
              [
                8,
                0
              ],
              [
                8,
                8
              ],
              [
                0,
                8
              ]
            ]
          ],
          "answer": "b",
          "options": [
            [
              "a",
              [
                "The join has four ends",
                "接縫有四個端點"
              ]
            ],
            [
              "b",
              [
                "Two small angles meet at each end of the join",
                "接縫兩端各有兩個小角拼合"
              ]
            ],
            [
              "c",
              [
                "Each triangle had two right angles",
                "每個三角形原有兩個直角"
              ]
            ]
          ],
          "prompt": [
            "Each triangle has one right angle. Why does the square have four?",
            "每個三角形有一個直角，為甚麼拼成的正方形有四個直角？"
          ],
          "feedback": [
            "Two right angles remain whole. Two smaller angles combine at each end to form the other two right angles.",
            "兩個直角保持完整。接縫兩端各有兩個小角合成一個直角。"
          ]
        },
        {
          "id": "p4-jointriangles-difficult-2-g2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Trace each triangle separately. Which path do you repeat?",
            "分別沿兩個三角形走，哪一段走了兩次？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              6
            ],
            [
              -4,
              6
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                6
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                6
              ],
              [
                -4,
                6
              ],
              [
                -4,
                0
              ]
            ]
          ],
          "answer": "c",
          "options": [
            [
              "a",
              [
                "A corner was skipped",
                "漏了一個角"
              ]
            ],
            [
              "b",
              [
                "One outside side was missed",
                "漏了一條外邊"
              ]
            ],
            [
              "c",
              [
                "The inside join was counted twice",
                "內部接縫計了兩次"
              ]
            ]
          ],
          "prompt": [
            "A pupil adds the two triangle perimeters. Why is the result too long for the outer border?",
            "同學把兩個三角形的周界相加，為甚麼比外圍長？"
          ],
          "feedback": [
            "Each perimeter includes the join once. The outside border uses it zero times.",
            "每個周界都包括一次接縫，外圍則完全不包括接縫。"
          ]
        },
        {
          "id": "p4-jointriangles-difficult-3-g2",
          "lesson": "p4-jointriangles",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Count changes of direction along the outside.",
            "沿外圍數轉向的次數。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -8,
              0
            ],
            [
              -4,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -4,
                0
              ],
              [
                -4,
                -4
              ]
            ],
            [
              [
                -4,
                0
              ],
              [
                -8,
                0
              ],
              [
                -4,
                -4
              ]
            ]
          ],
          "answer": "a",
          "options": [
            [
              "a",
              [
                "Two edges form one straight side",
                "兩段邊連成一條直邊"
              ]
            ],
            [
              "b",
              [
                "The join is another outside side",
                "接縫也是外邊"
              ]
            ],
            [
              "c",
              [
                "Every join makes a corner",
                "每條接縫都會造出角"
              ]
            ]
          ],
          "prompt": [
            "A pupil sees four exposed edges and calls the outline a quadrilateral. What did they miss?",
            "同學看到四段露出的邊，便說外形是四邊形。他忽略了甚麼？"
          ],
          "feedback": [
            "There is no turn where the two short edges meet. The outline has three sides.",
            "兩段短邊相接處沒有轉向，所以外形只有三條邊。"
          ]
        }
      ]
    },
    {
      "id": "p4-jointrapeziums",
      "title": [
        "Join trapezium pieces",
        "拼合梯形"
      ],
      "teach": [
        [
          "Two matching right-angled trapeziums can make a rectangle.",
          "兩個形狀及大小相同的直角梯形可以拼成長方形。"
        ]
      ],
      "practical": [
        "Cut out two matching right-angled trapeziums. Turn one to make a rectangle; explain its right angles.",
        "剪出兩個形狀及大小相同的直角梯形，轉動其中一塊拼成長方形，解釋它的直角。"
      ],
      "model": 4,
      "together": [
        {
          "id": "p4-jointrapeziums-together-1",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "number",
          "kind": "formedcorners",
          "hint": [
            "Follow the outside. At each turn, look for a small square mark.",
            "沿外框走，在每個轉角找小方格記號。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              8,
              0
            ],
            [
              8,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                8,
                0
              ],
              [
                8,
                4
              ],
              [
                5,
                4
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many right angles are on the outside?",
            "外邊共有多少個直角？"
          ],
          "feedback": [
            "Each trapezium contributes 2 outside right angles. Together they give 2 + 2 = 4. The ends of the join are on straight sides.",
            "每個梯形各有2個直角在外框上，共有 2 + 2 = 4 個。接縫的兩端在直邊上。"
          ]
        },
        {
          "id": "p4-jointrapeziums-together-2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Trace past the join. Compare neighbouring outside lengths and check the corners.",
            "沿外框走過接縫，比較鄰邊的長度，再檢查各個角。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              10
            ],
            [
              -4,
              10
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                -4,
                7
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                3
              ],
              [
                0,
                10
              ],
              [
                -4,
                10
              ],
              [
                -4,
                7
              ]
            ]
          ],
          "answer": "rectangle",
          "prompt": [
            "Name the whole outside shape.",
            "整個外邊圍成甚麼圖形？"
          ],
          "feedback": [
            "The outside has four right angles. The long and short sides differ, so this is a rectangle but not a square.",
            "外框有四個直角，長邊和短邊不等長，所以是長方形，並非正方形。"
          ],
          "options": [
            [
              "square",
              [
                "Square",
                "正方形"
              ]
            ],
            [
              "rectangle",
              [
                "Rectangle (not a square)",
                "長方形（不是正方形）"
              ]
            ],
            [
              "triangle",
              [
                "Triangle",
                "三角形"
              ]
            ],
            [
              "parallelogram",
              [
                "Parallelogram (not a rectangle)",
                "平行四邊形（不是長方形）"
              ]
            ]
          ]
        }
      ],
      "easy": [
        {
          "id": "p4-jointrapeziums-easy-1",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "seam",
          "hint": [
            "Imagine wrapping a ribbon around the whole shape. Where would the ribbon go?",
            "想像用絲帶沿整個圖形圍一圈。絲帶會經過哪些邊？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -12,
              0
            ],
            [
              -12,
              -4
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -3,
                0
              ],
              [
                -9,
                -4
              ],
              [
                0,
                -4
              ]
            ],
            [
              [
                -3,
                0
              ],
              [
                -12,
                0
              ],
              [
                -12,
                -4
              ],
              [
                -9,
                -4
              ]
            ]
          ],
          "answer": "no",
          "prompt": [
            "Is the inside join an outside side?",
            "內部接縫是外邊嗎？"
          ],
          "feedback": [
            "No. The two pieces touch along the sloping line. There is a piece on each side of it, so it is inside.",
            "不是。兩塊沿斜線拼合，斜線兩旁都有紙，所以這條接縫在圖形裏面。"
          ],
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
        },
        {
          "id": "p4-jointrapeziums-easy-2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "number",
          "kind": "formedcorners",
          "hint": [
            "Follow the outside. At each turn, look for a small square mark.",
            "沿外框走，在每個轉角找小方格記號。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -8
            ],
            [
              4,
              -8
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -3
              ],
              [
                4,
                -5
              ],
              [
                4,
                0
              ]
            ],
            [
              [
                0,
                -3
              ],
              [
                0,
                -8
              ],
              [
                4,
                -8
              ],
              [
                4,
                -5
              ]
            ]
          ],
          "answer": "4",
          "prompt": [
            "How many right angles are on the outside?",
            "外邊共有多少個直角？"
          ],
          "feedback": [
            "Each trapezium contributes 2 outside right angles. Together they give 2 + 2 = 4. The ends of the join are on straight sides.",
            "每個梯形各有2個直角在外框上，共有 2 + 2 = 4 個。接縫的兩端在直邊上。"
          ]
        },
        {
          "id": "p4-jointrapeziums-easy-3",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Trace past the join. Compare neighbouring outside lengths and check the corners.",
            "沿外框走過接縫，比較鄰邊的長度，再檢查各個角。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              10,
              0
            ],
            [
              10,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                7,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                10,
                0
              ],
              [
                10,
                4
              ],
              [
                7,
                4
              ]
            ]
          ],
          "answer": "rectangle",
          "prompt": [
            "Name the whole outside shape.",
            "整個外邊圍成甚麼圖形？"
          ],
          "feedback": [
            "The outside has four right angles. The long and short sides differ, so this is a rectangle but not a square.",
            "外框有四個直角，長邊和短邊不等長，所以是長方形，並非正方形。"
          ],
          "options": [
            [
              "square",
              [
                "Square",
                "正方形"
              ]
            ],
            [
              "rectangle",
              [
                "Rectangle (not a square)",
                "長方形（不是正方形）"
              ]
            ],
            [
              "triangle",
              [
                "Triangle",
                "三角形"
              ]
            ],
            [
              "parallelogram",
              [
                "Parallelogram (not a rectangle)",
                "平行四邊形（不是長方形）"
              ]
            ]
          ]
        }
      ],
      "normal": [
        {
          "id": "p4-jointrapeziums-normal-1-g2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "seam",
          "hint": [
            "Each piece hides one edge at the join.",
            "每塊拼板在接縫處藏起一條邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              12
            ],
            [
              -4,
              12
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                -4,
                9
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                3
              ],
              [
                0,
                12
              ],
              [
                -4,
                12
              ],
              [
                -4,
                9
              ]
            ]
          ],
          "answer": "c",
          "prompt": [
            "Two trapeziums have eight edges altogether. How many edge segments are exposed after joining, before merging straight segments?",
            "兩個梯形共有八條邊。拼合後，未合併成直線的邊段前，有多少段露在外面？"
          ],
          "feedback": [
            "Each piece exposes three edges. Together that makes six segments.",
            "每塊露出三條邊，共六段。"
          ],
          "options": [
            [
              "a",
              [
                "4",
                "4"
              ]
            ],
            [
              "b",
              [
                "7",
                "7"
              ]
            ],
            [
              "c",
              [
                "6",
                "6"
              ]
            ]
          ]
        },
        {
          "id": "p4-jointrapeziums-normal-2-g2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formedcorners",
          "hint": [
            "Rebuild the long side first. Then compare opposite sides.",
            "先拼回長邊，再比較對邊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -8,
              0
            ],
            [
              -8,
              -4
            ],
            [
              0,
              -4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -3,
                0
              ],
              [
                -5,
                -4
              ],
              [
                0,
                -4
              ]
            ],
            [
              [
                -3,
                0
              ],
              [
                -8,
                0
              ],
              [
                -8,
                -4
              ],
              [
                -5,
                -4
              ]
            ]
          ],
          "answer": "a",
          "prompt": [
            "The join splits one long side into 3 cm and 5 cm. What is the length of the opposite side of this rectangle?",
            "接縫把一條長邊分成 3 厘米和 5 厘米。這個長方形的對邊有多長？"
          ],
          "feedback": [
            "The whole side is 3 + 5 = 8 cm. The opposite side is equally long.",
            "整條邊長 3 + 5 = 8 厘米，對邊也一樣長。"
          ],
          "options": [
            [
              "a",
              [
                "8 cm",
                "8 厘米"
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
                "16 cm",
                "16 厘米"
              ]
            ]
          ]
        },
        {
          "id": "p4-jointrapeziums-normal-3-g2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "Follow the two long and two short sides only.",
            "只沿兩條長邊和兩條短邊走。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              -10
            ],
            [
              4,
              -10
            ],
            [
              4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                -3
              ],
              [
                4,
                -7
              ],
              [
                4,
                0
              ]
            ],
            [
              [
                0,
                -3
              ],
              [
                0,
                -10
              ],
              [
                4,
                -10
              ],
              [
                4,
                -7
              ]
            ]
          ],
          "answer": "b",
          "prompt": [
            "The finished rectangle is 10 cm by 4 cm. How much ribbon goes once around its outside?",
            "拼好的長方形長 10 厘米，闊 4 厘米。圍外邊一周要多長的絲帶？"
          ],
          "feedback": [
            "The ribbon follows 10 + 4 + 10 + 4 = 28 cm. It skips the join.",
            "絲帶長 10 + 4 + 10 + 4 = 28 厘米，不包括接縫。"
          ],
          "options": [
            [
              "a",
              [
                "14 cm",
                "14 厘米"
              ]
            ],
            [
              "b",
              [
                "28 cm",
                "28 厘米"
              ]
            ],
            [
              "c",
              [
                "40 cm",
                "40 厘米"
              ]
            ]
          ]
        }
      ],
      "difficult": [
        {
          "id": "p4-jointrapeziums-difficult-1-g2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "seam",
          "hint": [
            "Look at both ends of the sloping join.",
            "看斜接縫的兩端。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              12,
              0
            ],
            [
              12,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                9,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                12,
                0
              ],
              [
                12,
                4
              ],
              [
                9,
                4
              ]
            ]
          ],
          "answer": "a",
          "prompt": [
            "A pupil counts six outside segments. Why does the outline have only four sides?",
            "同學數到外面有六段邊，為甚麼外形只有四條邊？"
          ],
          "feedback": [
            "At each end two segments make one straight side. Six segments become four sides.",
            "接縫兩端各有兩段連成一條直邊，六段便成為四條邊。"
          ],
          "options": [
            [
              "a",
              [
                "Two pairs line up into straight sides",
                "有兩對邊段各連成一條直邊"
              ]
            ],
            [
              "b",
              [
                "Two corners are hidden",
                "有兩個角被遮住"
              ]
            ],
            [
              "c",
              [
                "All short edges disappear",
                "所有短邊都消失"
              ]
            ]
          ]
        },
        {
          "id": "p4-jointrapeziums-difficult-2-g2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formedcorners",
          "hint": [
            "Imagine cutting the same card in two different ways.",
            "想像用兩種方法剪開同一張卡紙。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              0,
              8
            ],
            [
              -4,
              8
            ],
            [
              -4,
              0
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                -4,
                5
              ],
              [
                -4,
                0
              ]
            ],
            [
              [
                0,
                3
              ],
              [
                0,
                8
              ],
              [
                -4,
                8
              ],
              [
                -4,
                5
              ]
            ]
          ],
          "answer": "c",
          "prompt": [
            "Move the sloping cut so it still joins the same two opposite sides away from the corners. Fit the pieces back exactly. What stays the same?",
            "移動斜切線，仍然連接原來兩條對邊且不經頂點。把兩塊準確拼回，甚麼一定不變？"
          ],
          "feedback": [
            "The cut can change each piece. Putting both back fills the original card exactly.",
            "切法可改變每一塊，拼回後仍剛好填滿原來的卡紙。"
          ],
          "options": [
            [
              "a",
              [
                "The cut length",
                "切線的長度"
              ]
            ],
            [
              "b",
              [
                "Each piece’s area",
                "每塊的面積"
              ]
            ],
            [
              "c",
              [
                "The outside rectangle",
                "外面的長方形"
              ]
            ]
          ]
        },
        {
          "id": "p4-jointrapeziums-difficult-3-g2",
          "lesson": "p4-jointrapeziums",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "formed",
          "hint": [
            "How many pieces include the join in their perimeter?",
            "有多少塊的周界包括接縫？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              -10,
              0
            ],
            [
              -10,
              -8
            ],
            [
              0,
              -8
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                -2,
                0
              ],
              [
                -8,
                -8
              ],
              [
                0,
                -8
              ]
            ],
            [
              [
                -2,
                0
              ],
              [
                -10,
                0
              ],
              [
                -10,
                -8
              ],
              [
                -8,
                -8
              ]
            ]
          ],
          "answer": "b",
          "prompt": [
            "The two perimeters add to 56 cm. The join is 10 cm long. Which calculation gives the outside perimeter?",
            "兩塊梯形的周界合共 56 厘米。接縫長 10 厘米。哪條算式求出外圍的周界？"
          ],
          "feedback": [
            "Both pieces count the join. Remove it twice to get 36 cm.",
            "兩塊都計入接縫，要減去兩次，得 36 厘米。"
          ],
          "options": [
            [
              "a",
              [
                "56 − 10 = 46",
                "56 − 10 = 46"
              ]
            ],
            [
              "b",
              [
                "56 − 10 − 10 = 36",
                "56 − 10 − 10 = 36"
              ]
            ],
            [
              "c",
              [
                "56 + 10 = 66",
                "56 + 10 = 66"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "p4-repairfitting",
      "title": [
        "Check the fit",
        "檢查拼合"
      ],
      "teach": [
        [
          "Use every piece once. Leave no gaps or overlaps.",
          "每塊用一次，不留空隙，也不重疊。"
        ]
      ],
      "practical": [
        "Make a gap and an overlap in an assembly. Repair them without stretching or trimming pieces.",
        "在拼圖中製造空隙和重疊，不拉長或剪去小圖形，把它們修正。"
      ],
      "model": 5,
      "together": [
        {
          "id": "p4-repairfitting-together-1",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Check each corner of the frame. Then look along the shared edge for space or overlap.",
            "逐個檢查外框的角，再沿接縫看看有沒有空隙或重疊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "yes",
          "fault": "fit",
          "feedback": [
            "Yes. The sloping edges meet exactly. The pieces cover the whole frame once and stay inside it.",
            "可以。兩條斜邊剛好拼合，框內每處都只蓋了一層，沒有紙塊伸出框外。"
          ]
        },
        {
          "id": "p4-repairfitting-together-2",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Look between the sloping edges. Then compare the right edge of B with the frame.",
            "看看兩條斜邊之間，再把 B 塊的右邊和外框比較。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              8,
              0
            ],
            [
              8,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                5,
                0
              ],
              [
                10,
                0
              ],
              [
                10,
                4
              ],
              [
                7,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                8,
                0
              ],
              [
                8,
                4
              ],
              [
                5,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "gap",
          "feedback": [
            "No. There is a gap between the sloping edges. Part of B sticks out on the right.",
            "不可以。兩條斜邊之間有空隙，B 塊的一部分伸出了外框右邊。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p4-repairfitting-easy-1",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Check whether any spot is covered twice. Then look for an uncovered part of the frame.",
            "檢查有沒有地方蓋了兩層，再看看框內有沒有空白的部分。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                2,
                0
              ],
              [
                2,
                4
              ],
              [
                -2,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "overlap",
          "feedback": [
            "No. A and B overlap. B sticks out on the left and the top right is empty.",
            "不可以。A 塊和 B 塊有部分重疊。B 塊伸出外框左邊，框內右上方卻空了。"
          ]
        },
        {
          "id": "p4-repairfitting-easy-2",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Follow the sloping edge of A. Look on both sides of that edge inside the frame.",
            "沿 A 塊的斜邊看，檢查框內斜邊兩旁的部分。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              8,
              0
            ],
            [
              8,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                8,
                0
              ],
              [
                8,
                4
              ],
              [
                5,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "missing",
          "feedback": [
            "No. A covers only half the frame. Another trapezium is needed to fill the empty part.",
            "不可以。A 塊只蓋了外框的一半，還要一塊梯形才可填滿餘下的部分。"
          ]
        },
        {
          "id": "p4-repairfitting-easy-3",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Compare the corners of A and B. How much of the frame do they cover together?",
            "比較 A 塊和 B 塊的頂點。兩塊合起來蓋了框內多少地方？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "duplicate",
          "feedback": [
            "No. B sits exactly on top of A. The same part is covered twice and the other half stays empty.",
            "不可以。B 塊完全疊在 A 塊上，同一部分蓋了兩層，另一半仍是空的。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p4-repairfitting-normal-1",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Check each corner of the frame. Then look along the shared edge for space or overlap.",
            "逐個檢查外框的角，再沿接縫看看有沒有空隙或重疊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              8,
              0
            ],
            [
              8,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                8,
                0
              ],
              [
                8,
                4
              ],
              [
                5,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                8,
                0
              ],
              [
                8,
                4
              ],
              [
                5,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "yes",
          "fault": "fit",
          "feedback": [
            "Yes. The sloping edges meet exactly. The pieces cover the whole frame once and stay inside it.",
            "可以。兩條斜邊剛好拼合，框內每處都只蓋了一層，沒有紙塊伸出框外。"
          ]
        },
        {
          "id": "p4-repairfitting-normal-2",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Look between the sloping edges. Then compare the right edge of B with the frame.",
            "看看兩條斜邊之間，再把 B 塊的右邊和外框比較。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                6,
                0
              ],
              [
                6,
                4
              ],
              [
                2,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "gap",
          "feedback": [
            "No. There is a gap between the sloping edges. Part of B sticks out on the right.",
            "不可以。兩條斜邊之間有空隙，B 塊的一部分伸出了外框右邊。"
          ]
        },
        {
          "id": "p4-repairfitting-normal-3",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Check whether any spot is covered twice. Then look for an uncovered part of the frame.",
            "檢查有沒有地方蓋了兩層，再看看框內有沒有空白的部分。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              8,
              0
            ],
            [
              8,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                1,
                0
              ],
              [
                6,
                0
              ],
              [
                6,
                4
              ],
              [
                3,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                8,
                0
              ],
              [
                8,
                4
              ],
              [
                5,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "overlap",
          "feedback": [
            "No. A and B overlap. A strip on the right is still empty.",
            "不可以。A 塊和 B 塊有部分重疊。框內右邊還有一條空隙。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p4-repairfitting-difficult-1",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Follow the sloping edge of A. Look on both sides of that edge inside the frame.",
            "沿 A 塊的斜邊看，檢查框內斜邊兩旁的部分。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "missing",
          "feedback": [
            "No. A covers only half the frame. Another triangle is needed to fill the empty part.",
            "不可以。A 塊只蓋了外框的一半，還要一塊三角形才可填滿餘下的部分。"
          ]
        },
        {
          "id": "p4-repairfitting-difficult-2",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Compare the corners of A and B. How much of the frame do they cover together?",
            "比較 A 塊和 B 塊的頂點。兩塊合起來蓋了框內多少地方？"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              8,
              0
            ],
            [
              8,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                5,
                4
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                3,
                0
              ],
              [
                8,
                0
              ],
              [
                8,
                4
              ],
              [
                5,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "no",
          "fault": "duplicate",
          "feedback": [
            "No. B sits exactly on top of A. The same part is covered twice and the other half stays empty.",
            "不可以。B 塊完全疊在 A 塊上，同一部分蓋了兩層，另一半仍是空的。"
          ]
        },
        {
          "id": "p4-repairfitting-difficult-3",
          "lesson": "p4-repairfitting",
          "objective": "4S2.2",
          "type": "choice",
          "kind": "fits",
          "hint": [
            "Check each corner of the frame. Then look along the shared edge for space or overlap.",
            "逐個檢查外框的角，再沿接縫看看有沒有空隙或重疊。"
          ],
          "source": [
            [
              0,
              0
            ],
            [
              4,
              0
            ],
            [
              4,
              4
            ],
            [
              0,
              4
            ]
          ],
          "pieces": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
          "originals": [
            [
              [
                0,
                0
              ],
              [
                4,
                0
              ],
              [
                0,
                4
              ]
            ],
            [
              [
                4,
                0
              ],
              [
                4,
                4
              ],
              [
                0,
                4
              ]
            ]
          ],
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
          ],
          "prompt": [
            "Do these pieces exactly fill the dashed outline?",
            "這些小圖形剛好填滿虛線外框嗎？"
          ],
          "answer": "yes",
          "fault": "fit",
          "feedback": [
            "Yes. The sloping edges meet exactly. The pieces cover the whole frame once and stay inside it.",
            "可以。兩條斜邊剛好拼合，框內每處都只蓋了一層，沒有紙塊伸出框外。"
          ]
        }
      ]
    }
  ],
  "checks": [
    {
      "id": "p4-cbcheck-1",
      "lesson": "p4-tracepolygon",
      "objective": "4S2.1",
      "type": "number",
      "kind": "outside",
      "hint": [
        "Start at a corner. Count a new side only when you turn along the outside.",
        "由一個頂點出發，沿外框走。每次轉彎才開始數新的一條邊。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          0,
          -8
        ],
        [
          8,
          -8
        ],
        [
          8,
          0
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            0,
            -8
          ],
          [
            8,
            0
          ]
        ],
        [
          [
            0,
            -8
          ],
          [
            8,
            -8
          ],
          [
            8,
            0
          ]
        ]
      ],
      "answer": "4",
      "prompt": [
        "How many outside sides?",
        "外邊共有多少條邊？"
      ],
      "feedback": [
        "The top, bottom, left and right edges make 4 sides. The join runs inside the shape.",
        "上、下、左、右各有一條邊，共4條。接縫在圖形裏面，不計算在內。"
      ]
    },
    {
      "id": "p4-cbcheck-2",
      "lesson": "p4-tracepolygon",
      "objective": "4S2.1",
      "type": "number",
      "kind": "outside",
      "hint": [
        "Follow the long straight edge. Does your finger turn where the join meets it?",
        "沿着長直邊走。到了接縫處，手指要轉彎嗎？"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          6,
          0
        ],
        [
          0,
          4
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            3,
            0
          ],
          [
            0,
            4
          ]
        ],
        [
          [
            3,
            0
          ],
          [
            6,
            0
          ],
          [
            0,
            4
          ]
        ]
      ],
      "answer": "3",
      "prompt": [
        "How many outside sides?",
        "外邊共有多少條邊？"
      ],
      "feedback": [
        "The two parts along the same straight line make one side. Count that side and the other two to get 3.",
        "同一直線上的兩段合成一條邊，加上另外兩條，共有3條邊。"
      ]
    },
    {
      "id": "p4-cbcheck-3",
      "lesson": "p4-cutcorners",
      "objective": "4S2.1",
      "type": "choice",
      "kind": "triangleproperties",
      "hint": [
        "Find a corner untouched by the cut in each piece. Compare the sides that meet there.",
        "在每塊找出沒有被剪開的角，比較組成這個角的兩條邊。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          0,
          -8
        ],
        [
          8,
          -8
        ],
        [
          8,
          0
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            0,
            -8
          ],
          [
            8,
            0
          ]
        ],
        [
          [
            0,
            -8
          ],
          [
            8,
            -8
          ],
          [
            8,
            0
          ]
        ]
      ],
      "answer": "isoright",
      "options": [
        [
          "right",
          [
            "Right-angled, unequal short sides",
            "直角三角形，兩條短邊不等長"
          ]
        ],
        [
          "isoright",
          [
            "Isosceles and right-angled",
            "等腰直角三角形"
          ]
        ],
        [
          "neither",
          [
            "No right angle",
            "沒有直角"
          ]
        ]
      ],
      "prompt": [
        "What is true of both pieces?",
        "兩塊小圖形都有甚麼特性？"
      ],
      "feedback": [
        "Each triangle keeps one right angle. The two sides meeting there both measure 8, so both triangles are isosceles and right-angled.",
        "每個三角形都保留了一個直角，組成直角的兩條邊都長8，所以兩個都是等腰直角三角形。"
      ]
    },
    {
      "id": "p4-cbcheck-4",
      "lesson": "p4-cutcorners",
      "objective": "4S2.1",
      "type": "choice",
      "kind": "triangleproperties",
      "hint": [
        "Look at each end of the diagonal. Which original corners stay whole? Read the lengths beside them.",
        "看看對角線的兩端。哪些角保持完整？讀出這些角兩旁的邊長。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          0,
          6
        ],
        [
          -4,
          6
        ],
        [
          -4,
          0
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            0,
            6
          ],
          [
            -4,
            0
          ]
        ],
        [
          [
            0,
            6
          ],
          [
            -4,
            6
          ],
          [
            -4,
            0
          ]
        ]
      ],
      "answer": "right",
      "options": [
        [
          "right",
          [
            "Right-angled, unequal short sides",
            "直角三角形，兩條短邊不等長"
          ]
        ],
        [
          "isoright",
          [
            "Isosceles and right-angled",
            "等腰直角三角形"
          ]
        ],
        [
          "neither",
          [
            "No right angle",
            "沒有直角"
          ]
        ]
      ],
      "prompt": [
        "What is true of both pieces?",
        "兩塊小圖形都有甚麼特性？"
      ],
      "feedback": [
        "Each piece keeps one right angle. Its two shorter sides measure 4 and 6, so they are unequal.",
        "每塊都保留了一個直角。兩條短邊分別長4和6，長度不同。"
      ]
    },
    {
      "id": "p4-cbcheck-5",
      "lesson": "p4-choosecuts",
      "objective": "4S2.1",
      "type": "number",
      "kind": "piececount",
      "hint": [
        "Imagine lifting each coloured part off the page. Count the parts you can pick up.",
        "想像逐塊拿起有顏色的部分。你能拿起多少塊？"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          0,
          -8
        ],
        [
          4,
          -8
        ],
        [
          6,
          -4
        ],
        [
          4,
          0
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            0,
            -8
          ],
          [
            4,
            -8
          ],
          [
            4,
            0
          ]
        ],
        [
          [
            4,
            0
          ],
          [
            4,
            -8
          ],
          [
            6,
            -4
          ]
        ]
      ],
      "answer": "2",
      "prompt": [
        "How many pieces will these cuts make?",
        "沿這些線剪開，會得到多少塊？"
      ],
      "feedback": [
        "One cut runs all the way across. It leaves one piece on each side, so there are 2 pieces.",
        "一刀由一邊剪到另一邊，剪線兩旁各有一塊，共2塊。"
      ]
    },
    {
      "id": "p4-cbcheck-6",
      "lesson": "p4-choosecuts",
      "objective": "4S2.1",
      "type": "number",
      "kind": "piececount",
      "hint": [
        "Start where the cuts meet. Sweep your finger across the regions in order.",
        "由剪線相接的頂點開始，依次數出各個區域。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          4,
          0
        ],
        [
          4,
          4
        ],
        [
          2,
          6
        ],
        [
          0,
          4
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            4,
            0
          ],
          [
            4,
            4
          ]
        ],
        [
          [
            0,
            0
          ],
          [
            4,
            4
          ],
          [
            2,
            6
          ]
        ],
        [
          [
            0,
            0
          ],
          [
            2,
            6
          ],
          [
            0,
            4
          ]
        ]
      ],
      "answer": "3",
      "prompt": [
        "How many pieces will these cuts make?",
        "沿這些線剪開，會得到多少塊？"
      ],
      "feedback": [
        "The first cut makes two pieces. The next cut splits one of them again. That gives 3 triangles.",
        "第一刀剪成兩塊，第二刀再把其中一塊剪開，結果有3塊三角形。"
      ]
    },
    {
      "id": "p4-cbcheck-7",
      "lesson": "p4-jointriangles",
      "objective": "4S2.2",
      "type": "choice",
      "kind": "formed",
      "hint": [
        "Compare opposite sides in pairs. Then look for right angles on the outside.",
        "逐對比較對邊，再看看外框有沒有直角。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          0,
          -4
        ],
        [
          4,
          -8
        ],
        [
          4,
          -4
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            0,
            -4
          ],
          [
            4,
            -4
          ]
        ],
        [
          [
            0,
            -4
          ],
          [
            4,
            -8
          ],
          [
            4,
            -4
          ]
        ]
      ],
      "answer": "parallelogram",
      "options": [
        [
          "square",
          [
            "Square",
            "正方形"
          ]
        ],
        [
          "rectangle",
          [
            "Rectangle (not a square)",
            "長方形（不是正方形）"
          ]
        ],
        [
          "triangle",
          [
            "Triangle",
            "三角形"
          ]
        ],
        [
          "parallelogram",
          [
            "Parallelogram (not a rectangle)",
            "平行四邊形（不是長方形）"
          ]
        ]
      ],
      "prompt": [
        "Name the whole outside shape.",
        "整個外邊圍成甚麼圖形？"
      ],
      "feedback": [
        "The two upright sides are parallel. The two sloping sides are parallel too. There are no right angles, so choose parallelogram.",
        "兩條直邊互相平行，兩條斜邊也互相平行。外框沒有直角，所以選平行四邊形。"
      ]
    },
    {
      "id": "p4-cbcheck-8",
      "lesson": "p4-jointriangles",
      "objective": "4S2.2",
      "type": "choice",
      "kind": "formed",
      "hint": [
        "Look at the outside corner marks. Compare the lengths along the top and side.",
        "看看外框的角記號，再比較上邊和側邊的長度。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          4,
          0
        ],
        [
          4,
          4
        ],
        [
          0,
          4
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            4,
            0
          ],
          [
            0,
            4
          ]
        ],
        [
          [
            4,
            0
          ],
          [
            4,
            4
          ],
          [
            0,
            4
          ]
        ]
      ],
      "answer": "square",
      "options": [
        [
          "square",
          [
            "Square",
            "正方形"
          ]
        ],
        [
          "rectangle",
          [
            "Rectangle (not a square)",
            "長方形（不是正方形）"
          ]
        ],
        [
          "triangle",
          [
            "Triangle",
            "三角形"
          ]
        ],
        [
          "parallelogram",
          [
            "Parallelogram (not a rectangle)",
            "平行四邊形（不是長方形）"
          ]
        ]
      ],
      "prompt": [
        "Name the whole outside shape.",
        "整個外邊圍成甚麼圖形？"
      ],
      "feedback": [
        "Four equal sides and four right angles make a square. The diagonal is inside.",
        "外框四邊等長，有四個直角，所以是正方形。對角線在圖形裏面。"
      ]
    },
    {
      "id": "p4-cbcheck-9",
      "lesson": "p4-jointrapeziums",
      "objective": "4S2.2",
      "type": "choice",
      "kind": "seam",
      "hint": [
        "Imagine wrapping a ribbon around the whole shape. Where would the ribbon go?",
        "想像用絲帶沿整個圖形圍一圈。絲帶會經過哪些邊？"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          0,
          -12
        ],
        [
          4,
          -12
        ],
        [
          4,
          0
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            0,
            -3
          ],
          [
            4,
            -9
          ],
          [
            4,
            0
          ]
        ],
        [
          [
            0,
            -3
          ],
          [
            0,
            -12
          ],
          [
            4,
            -12
          ],
          [
            4,
            -9
          ]
        ]
      ],
      "answer": "no",
      "prompt": [
        "Is the inside join an outside side?",
        "內部接縫是外邊嗎？"
      ],
      "feedback": [
        "No. The two pieces touch along the sloping line. There is a piece on each side of it, so it is inside.",
        "不是。兩塊沿斜線拼合，斜線兩旁都有紙，所以這條接縫在圖形裏面。"
      ],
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
    },
    {
      "id": "p4-cbcheck-10",
      "lesson": "p4-jointrapeziums",
      "objective": "4S2.2",
      "type": "number",
      "kind": "formedcorners",
      "hint": [
        "Follow the outside. At each turn, look for a small square mark.",
        "沿外框走，在每個轉角找小方格記號。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          8,
          0
        ],
        [
          8,
          4
        ],
        [
          0,
          4
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            3,
            0
          ],
          [
            5,
            4
          ],
          [
            0,
            4
          ]
        ],
        [
          [
            3,
            0
          ],
          [
            8,
            0
          ],
          [
            8,
            4
          ],
          [
            5,
            4
          ]
        ]
      ],
      "answer": "4",
      "prompt": [
        "How many right angles are on the outside?",
        "外邊共有多少個直角？"
      ],
      "feedback": [
        "Each trapezium contributes 2 outside right angles. Together they give 2 + 2 = 4. The ends of the join are on straight sides.",
        "每個梯形各有2個直角在外框上，共有 2 + 2 = 4 個。接縫的兩端在直邊上。"
      ]
    },
    {
      "id": "p4-cbcheck-11",
      "lesson": "p4-repairfitting",
      "objective": "4S2.2",
      "type": "choice",
      "kind": "fits",
      "hint": [
        "Look between the sloping edges. Then compare the right edge of B with the frame.",
        "看看兩條斜邊之間，再把 B 塊的右邊和外框比較。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          8,
          0
        ],
        [
          8,
          4
        ],
        [
          0,
          4
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            3,
            0
          ],
          [
            5,
            4
          ],
          [
            0,
            4
          ]
        ],
        [
          [
            5,
            0
          ],
          [
            10,
            0
          ],
          [
            10,
            4
          ],
          [
            7,
            4
          ]
        ]
      ],
      "originals": [
        [
          [
            0,
            0
          ],
          [
            3,
            0
          ],
          [
            5,
            4
          ],
          [
            0,
            4
          ]
        ],
        [
          [
            3,
            0
          ],
          [
            8,
            0
          ],
          [
            8,
            4
          ],
          [
            5,
            4
          ]
        ]
      ],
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
      ],
      "prompt": [
        "Do these pieces exactly fill the dashed outline?",
        "這些小圖形剛好填滿虛線外框嗎？"
      ],
      "answer": "no",
      "fault": "gap",
      "feedback": [
        "No. There is a gap between the sloping edges. Part of B sticks out on the right.",
        "不可以。兩條斜邊之間有空隙，B 塊的一部分伸出了外框右邊。"
      ]
    },
    {
      "id": "p4-cbcheck-12",
      "lesson": "p4-repairfitting",
      "objective": "4S2.2",
      "type": "choice",
      "kind": "fits",
      "hint": [
        "Check whether any spot is covered twice. Then look for an uncovered part of the frame.",
        "檢查有沒有地方蓋了兩層，再看看框內有沒有空白的部分。"
      ],
      "source": [
        [
          0,
          0
        ],
        [
          4,
          0
        ],
        [
          4,
          4
        ],
        [
          0,
          4
        ]
      ],
      "pieces": [
        [
          [
            0,
            0
          ],
          [
            4,
            0
          ],
          [
            0,
            4
          ]
        ],
        [
          [
            2,
            0
          ],
          [
            2,
            4
          ],
          [
            -2,
            4
          ]
        ]
      ],
      "originals": [
        [
          [
            0,
            0
          ],
          [
            4,
            0
          ],
          [
            0,
            4
          ]
        ],
        [
          [
            4,
            0
          ],
          [
            4,
            4
          ],
          [
            0,
            4
          ]
        ]
      ],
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
      ],
      "prompt": [
        "Do these pieces exactly fill the dashed outline?",
        "這些小圖形剛好填滿虛線外框嗎？"
      ],
      "answer": "no",
      "fault": "overlap",
      "feedback": [
        "No. A and B overlap. B sticks out on the left and the top right is empty.",
        "不可以。A 塊和 B 塊有部分重疊。B 塊伸出外框左邊，框內右上方卻空了。"
      ]
    }
  ],
  "activity": "activities/p4-dissecting-forming.html",
  "inquiryTitle": [
    "Same pieces, different outlines?",
    "相同小圖形，不同外邊？"
  ],
  "inquiryIntro": [
    "Predict two shapes you can make from the same pieces. Cut, turn and fit. Keep both successful and unsuccessful trials.",
    "預測相同小圖形能拼成的兩種圖形，剪開、轉動並拼合，保留成功及不成功的試驗。"
  ]
};
(()=>{const p=new URLSearchParams(location.search);if(p.get('path')==='cutbuild'||(!['multiply','division','factors','common','fractions','fractionops','perimeter','area','shapes','cutbuild'].includes(p.get('path'))&&window.MathQuizP4CutbuildData.lessons.some(l=>l.id===p.get('lesson'))))window.MathQuizP4Data=window.MathQuizP4CutbuildData;})();
