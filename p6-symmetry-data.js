window.MathQuizP6SymmetryData={
  "path": "symmetry",
  "title": [
    "Axial symmetry",
    "軸對稱"
  ],
  "activity": "activities/p6-symmetry.html",
  "usefulFirst": [
    {
      "page": "p4-learn.html",
      "path": "shapes",
      "label": [
        "Plane-shape properties",
        "平面圖形性質"
      ]
    }
  ],
  "inquiryTitle": [
    "Investigate: does equal area guarantee a match?",
    "探究：面積相等就能重疊嗎？"
  ],
  "inquiryIntro": [
    "Predict. Fold several outlines along lines that split their area equally. Record which edges match.",
    "先預測，沿把面積平分的直線摺幾個圖形，記錄哪些邊緣能重疊。"
  ],
  "inquiryLesson": "p6-testaxis",
  "lessons": [
    {
      "id": "p6-foldmatch",
      "title": [
        "Fold to match",
        "摺合重疊"
      ],
      "teach": [
        [
          "Fold along the line. The two sides must match exactly.",
          "沿線摺合，兩邊必須完全重疊。"
        ]
      ],
      "practical": [
        "Fold paper outlines along a proposed line. Record whether the edges coincide.",
        "沿建議直線摺紙圖形，記錄邊緣能否重疊。"
      ],
      "model": 0,
      "together": [
        {
          "id": "p6-foldmatch-together-1",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Imagine folding one long edge onto the other. Where would its endpoints land?",
            "想像把一條長邊摺向另一條長邊，兩端會落在哪裏？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rectangle",
            "rotation": 0,
            "label": [
              "Non-square rectangle",
              "非正方形的長方形"
            ],
            "axis": {
              "angle": 17,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "no",
          "options": [
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ],
            [
              "no",
              [
                "No",
                "不能"
              ]
            ]
          ],
          "prompt": [
            "Fold on the marked line. Will the outline match exactly?",
            "沿標示直線摺合，輪廓能完全重疊嗎？"
          ],
          "feedback": [
            "The tilted line passes through the centre, but the long edges land at a slant to each other. The corners miss.",
            "斜線雖經過中心，但摺合後兩條長邊互相傾斜，頂點不能重疊。"
          ]
        },
        {
          "id": "p6-foldmatch-together-2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "For a fold through corners, check the two corners away from the line.",
            "沿頂點摺合時，看看不在線上的兩個頂點能否重疊。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "square",
            "rotation": 15,
            "label": [
              "Square",
              "正方形"
            ],
            "axis": {
              "angle": 60,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "yes",
          "options": [
            [
              "no",
              [
                "No",
                "不能"
              ]
            ],
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ]
          ],
          "prompt": [
            "Fold on the marked line. Will the outline match exactly?",
            "沿標示直線摺合，輪廓能完全重疊嗎？"
          ],
          "feedback": [
            "The fold follows a diagonal. Two opposite corners stay on it and the other two land together.",
            "摺線沿着對角線。線上的兩個頂點不動，另外兩個頂點重疊。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-foldmatch-easy-1",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Find the two equal sides. Does the marked line bring them together?",
            "找出兩條等長的邊，標示的直線能否使它們重疊？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "isosceles",
            "rotation": 30,
            "label": [
              "Non-equilateral isosceles triangle",
              "非等邊的等腰三角形"
            ],
            "axis": {
              "angle": 120,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ],
            [
              "no",
              [
                "No",
                "不能"
              ]
            ]
          ],
          "prompt": [
            "Fold on the marked line. Will the outline match exactly?",
            "沿標示直線摺合，輪廓能完全重疊嗎？"
          ],
          "feedback": [
            "The crease goes from the top vertex to the midpoint of the base. It brings the two equal sides together.",
            "摺線由頂角的頂點連到底邊中點，使兩條等長的邊重疊。"
          ]
        },
        {
          "id": "p6-foldmatch-easy-2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Look for a corner on the fold and the midpoint of the opposite side.",
            "看看摺線有沒有經過一個頂點及其對邊的中點。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "equilateral",
            "rotation": 45,
            "label": [
              "Equilateral triangle",
              "等邊三角形"
            ],
            "axis": {
              "angle": 62,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "no",
          "options": [
            [
              "no",
              [
                "No",
                "不能"
              ]
            ],
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ]
          ],
          "prompt": [
            "Fold on the marked line. Will the outline match exactly?",
            "沿標示直線摺合，輪廓能完全重疊嗎？"
          ],
          "feedback": [
            "This line misses all three vertices. A matching fold must keep one vertex fixed and swap the other two.",
            "這條線沒有經過任何頂點。能完全重疊的摺線須固定一個頂點，使另外兩個頂點重疊。"
          ]
        },
        {
          "id": "p6-foldmatch-easy-3",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Choose a corner off the line and predict its landing point on the other side.",
            "選一個不在線上的頂點，估計摺合後它落在另一邊的哪裏。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rhombus",
            "rotation": 60,
            "label": [
              "Non-square rhombus",
              "非正方形的菱形"
            ],
            "axis": {
              "angle": 60,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ],
            [
              "no",
              [
                "No",
                "不能"
              ]
            ]
          ],
          "prompt": [
            "Fold on the marked line. Will the outline match exactly?",
            "沿標示直線摺合，輪廓能完全重疊嗎？"
          ],
          "feedback": [
            "The long diagonal divides the short one into equal halves at right angles. Its two ends fold together.",
            "長對角線垂直平分短對角線，所以短對角線的兩端摺合後重疊。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-foldmatch-normal-1-r2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Check where the crease crosses the circle in relation to its centre.",
            "留意摺線與圓心的相對位置。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "circle",
            "rotation": 75,
            "label": [
              "Circle",
              "圓"
            ],
            "axis": {
              "angle": 97,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "yes",
          "options": [
            [
              "no",
              [
                "No",
                "不能"
              ]
            ],
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ]
          ],
          "prompt": [
            "A circular paper badge is folded along the marked line. Will the two curved edges meet exactly?",
            "把圓形紙章沿標示直線對摺，兩段圓弧會完全重疊嗎？"
          ],
          "feedback": [
            "The crease passes through the centre. It is a diameter, so folding brings one semicircle exactly onto the other.",
            "摺痕通過圓心，是一條直徑。沿它對摺，兩個半圓會完全重疊。"
          ]
        },
        {
          "id": "p6-foldmatch-normal-2-r2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Trace one acute corner across the line. A half turn moves it in a different way.",
            "試把一個銳角沿線摺過去，想想這跟轉半周有何不同。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "parallelogram",
            "rotation": 90,
            "label": [
              "Slanted parallelogram",
              "斜平行四邊形"
            ],
            "axis": {
              "angle": 107,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "no",
          "options": [
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ],
            [
              "no",
              [
                "No",
                "不能"
              ]
            ]
          ],
          "prompt": [
            "This tile fits its own outline after a half turn. Will folding it on the marked line also give an exact match?",
            "這塊磚轉半圈後能與原來的輪廓重疊。沿標示直線對摺也能完全重疊嗎？"
          ],
          "feedback": [
            "A half turn swaps opposite acute corners. Folding on this line sends an acute corner away from its partner. A turn and a fold move the corners differently.",
            "轉半圈時，兩個相對的銳角頂點互換位置。沿這條線對摺，銳角頂點卻不能與另一個銳角頂點重疊。旋轉和對摺的效果不同。"
          ]
        },
        {
          "id": "p6-foldmatch-normal-3-r2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "If a fold swaps two corners of a triangle, which sides would have to be equal?",
            "如果摺合後兩個頂點重疊，三角形的哪兩條邊必須等長？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "scalene",
            "rotation": 105,
            "label": [
              "Scalene triangle",
              "不等邊三角形"
            ],
            "axis": {
              "angle": 122,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "no",
          "options": [
            [
              "no",
              [
                "No",
                "不能"
              ]
            ],
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ]
          ],
          "prompt": [
            "A designer wants two sides of this triangular flag to lie exactly on one another. Could any straight fold do this, even if the marked line is moved?",
            "設計師想把三角旗的兩條邊完全疊在一起。即使移動圖中的線，能否找到這樣的直摺痕？"
          ],
          "feedback": [
            "No two sides of a scalene triangle are equal. Even if two corners meet, unequal sides cannot cover each other exactly.",
            "不等邊三角形的三條邊長各不相同。即使兩個頂點重合，長度不同的兩邊也不會完全重疊。"
          ],
          "anyFold": true
        }
      ],
      "difficult": [
        {
          "id": "p6-foldmatch-difficult-1-r2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Look at both ends of each short edge. Where does the fold cut that edge?",
            "看看每條短邊的兩端，摺線在哪裏把短邊分開？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "rectangle",
            "rotation": 120,
            "label": [
              "Non-square rectangle",
              "非正方形的長方形"
            ],
            "axis": {
              "angle": 120,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ],
            [
              "no",
              [
                "No",
                "不能"
              ]
            ]
          ],
          "prompt": [
            "Bo rejects the marked fold because it misses all four corners. Will it actually work? Explain which points on the sides stay fixed.",
            "阿寶說摺痕沒有通過任何頂點，所以不能對摺重疊。這條摺痕其實可行嗎？說明邊上哪些點保持不動。"
          ],
          "feedback": [
            "The crease joins the midpoints of the short sides. Both midpoints stay fixed and each pair of endpoints swaps places. The long sides match exactly.",
            "摺痕連接兩條短邊的中點。兩個中點不動，每條短邊的兩個端點互換位置，兩條長邊完全重疊。"
          ]
        },
        {
          "id": "p6-foldmatch-difficult-2-r2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Trace both diagonals with your finger. Compare the marked line with them.",
            "用手指沿兩條對角線走一遍，再與標示的直線比較。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "rhombus",
            "rotation": 135,
            "label": [
              "Non-square rhombus",
              "非正方形的菱形"
            ],
            "axis": {
              "angle": 152,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "no",
          "options": [
            [
              "no",
              [
                "No",
                "不能"
              ]
            ],
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ]
          ],
          "prompt": [
            "The marked line cuts this rhombus into equal areas. Is it a valid fold for an exact match? Explain how the diagonals help you decide.",
            "標示直線把菱形分成面積相等的兩部分。沿線對摺能完全重疊嗎？說明怎樣利用對角線判斷。"
          ],
          "feedback": [
            "Each diagonal of this non-square rhombus fixes two corners and swaps the other two. The marked line passes through the centre but follows neither diagonal. The corners do not match.",
            "這個非正方形菱形的每條對角線都固定兩個頂點，並把另外兩個頂點互換。標示直線雖然通過中心，卻不是任何一條對角線，對摺後頂點不會重合。"
          ]
        },
        {
          "id": "p6-foldmatch-difficult-3-r2",
          "lesson": "p6-foldmatch",
          "objective": "6S1.1",
          "hint": [
            "Hold the square still. Sketch the new crease halfway through a quarter turn.",
            "保持正方形不動，把摺線轉四分之一周的一半，畫出新位置。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "square",
            "rotation": 150,
            "label": [
              "Square",
              "正方形"
            ],
            "axis": {
              "angle": 240,
              "offset": 0
            }
          },
          "type": "choice",
          "operation": "axis",
          "answer": "yes",
          "options": [
            [
              "yes",
              [
                "Yes, an exact match",
                "能完全重疊"
              ]
            ],
            [
              "no",
              [
                "No",
                "不能"
              ]
            ]
          ],
          "prompt": [
            "Keep the square still. Turn only the marked line 45° about the centre. Will the new crease still give an exact match? Describe where it passes.",
            "正方形保持不動，只把標示直線繞中心轉45°。沿新摺痕對摺仍能完全重疊嗎？描述新摺痕經過的位置。"
          ],
          "feedback": [
            "The original line joins opposite side midpoints. A 45° turn takes it to a diagonal. The two corners on that diagonal stay fixed and the other two swap, so the halves match.",
            "原線連接一組對邊的中點。轉45°後成為一條對角線。線上的兩個頂點不動，另外兩個互換，所以兩半完全重疊。"
          ],
          "turnLine": 45
        }
      ]
    },
    {
      "id": "p6-countaxes",
      "title": [
        "Find every symmetry axis",
        "找出所有對稱軸"
      ],
      "teach": [
        [
          "Find every line that makes the outline match when folded.",
          "找出每條摺合後使輪廓完全重疊的直線。"
        ]
      ],
      "practical": [
        "Fold a square, rectangle, triangle, rhombus and circle. Find every axis.",
        "摺正方形、長方形、三角形、菱形和圓，找出所有對稱軸。"
      ],
      "model": 1,
      "together": [
        {
          "id": "p6-countaxes-together-1",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Try a fold from each corner to the midpoint across from it.",
            "試從每個頂點連到對邊的中點，再沿線摺合。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "equilateral",
            "rotation": 10,
            "label": [
              "Equilateral triangle",
              "等邊三角形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "3",
          "options": [
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ]
          ],
          "prompt": [
            "How many symmetry axes does this outline have?",
            "這個輪廓有多少條對稱軸？"
          ],
          "feedback": [
            "Join each vertex to the midpoint of its opposite side. The 3 vertices give 3 different axes.",
            "把每個頂點連到對邊中點。三個頂點可畫出三條不同的對稱軸。"
          ]
        },
        {
          "id": "p6-countaxes-together-2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Try both diagonals, then a line between opposite side midpoints. Check every corner.",
            "試兩條對角線，再試對邊中點的連線，逐一核對頂點。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rhombus",
            "rotation": 25,
            "label": [
              "Non-square rhombus",
              "非正方形的菱形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "2",
          "options": [
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ]
          ],
          "prompt": [
            "How many symmetry axes does this outline have?",
            "這個輪廓有多少條對稱軸？"
          ],
          "feedback": [
            "Both diagonals work. A fold through side midpoints would put an acute corner on an obtuse one, so there are only 2 axes.",
            "兩條對角線都可作對稱軸。沿對邊中點連線摺合，銳角和鈍角不能重疊，所以只有兩條。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-countaxes-easy-1",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "After drawing a fold through the centre, turn it slightly. Does it still work?",
            "畫一條通過圓心的摺線，稍微轉動它，還能完全重疊嗎？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "circle",
            "rotation": 40,
            "label": [
              "Circle",
              "圓"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "many",
          "options": [
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ]
          ],
          "prompt": [
            "How many symmetry axes does this outline have?",
            "這個輪廓有多少條對稱軸？"
          ],
          "feedback": [
            "Every line through the centre gives matching semicircles. You can choose infinitely many directions.",
            "每條通過圓心的直線都可把圓分成兩個能重疊的半圓。方向有無限多個，所以對稱軸也有無限多條。"
          ]
        },
        {
          "id": "p6-countaxes-easy-2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Try bringing opposite sides together. Do their endpoints line up?",
            "試把對邊摺在一起，看看兩端能否對齊。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "parallelogram",
            "rotation": 55,
            "label": [
              "Slanted parallelogram",
              "斜平行四邊形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "0",
          "options": [
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ]
          ],
          "prompt": [
            "How many symmetry axes does this outline have?",
            "這個輪廓有多少條對稱軸？"
          ],
          "feedback": [
            "A diagonal pairs unequal sides. A midpoint fold pairs different corners. No line works, so the count is 0.",
            "沿對角線摺合會把不等長的邊配在一起，沿對邊中點連線摺合又令不同大小的角相碰，所以有 0 條。"
          ]
        },
        {
          "id": "p6-countaxes-easy-3",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Can a fold pair two sides of this triangle? Compare their lengths.",
            "摺合能使這三角形的兩條邊重疊嗎？比較邊長。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "scalene",
            "rotation": 70,
            "label": [
              "Scalene triangle",
              "不等邊三角形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "0",
          "options": [
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ]
          ],
          "prompt": [
            "How many symmetry axes does this outline have?",
            "這個輪廓有多少條對稱軸？"
          ],
          "feedback": [
            "A matching fold would pair two sides of equal length. These three lengths are all different, so there are 0 axes.",
            "能重疊的摺法需要兩邊等長，但三邊長度都不同，所以有 0 條對稱軸。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-countaxes-normal-1-r2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "List the possible folds first. Cross out the crease that is already there.",
            "先列出所有可行的摺法，再刪去已有的摺痕。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rectangle",
            "rotation": 85,
            "label": [
              "Non-square rectangle",
              "非正方形的長方形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "1",
          "options": [
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ]
          ],
          "prompt": [
            "A rectangular card already has a crease joining the midpoints of its short sides. How many more different symmetry axes can you crease?",
            "長方形卡紙已有一條連接兩條短邊中點的摺痕。還可以摺出多少條不同的對稱軸？"
          ],
          "feedback": [
            "There are two axes joining opposite side midpoints. A diagonal would pair unequal sides. One axis is already creased, leaving 2 − 1 = 1.",
            "連接兩組對邊中點的直線是兩條對稱軸。沿對角線摺會把長短不同的邊疊在一起。已有一條，還有2－1＝1條。"
          ],
          "creased": 1
        },
        {
          "id": "p6-countaxes-normal-2-r2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Test the long and short diagonals separately. Which corners swap places?",
            "分別試長、短兩條對角線，看看哪些頂點會對調。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rhombus",
            "rotation": 100,
            "label": [
              "Non-square rhombus",
              "非正方形的菱形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "2",
          "options": [
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ]
          ],
          "prompt": [
            "A kite maker wants a crease through two opposite corners of this rhombus. How many different such creases give matching halves?",
            "製作風箏時，要把這個菱形沿兩個相對頂點的連線對摺。多少條不同的摺痕能使兩半完全重疊？"
          ],
          "feedback": [
            "Both the longer and the shorter diagonal work. Each swaps the two corners off the crease. There are 2 suitable folds.",
            "長、短兩條對角線都可以。每條都把摺痕外的兩個頂點互換，共有2條合適的摺痕。"
          ]
        },
        {
          "id": "p6-countaxes-normal-3-r2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Sort the folds into those through corners and those through side midpoints.",
            "把摺線分成通過頂點和通過邊的中點兩類。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "square",
            "rotation": 115,
            "label": [
              "Square",
              "正方形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "2",
          "options": [
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ]
          ],
          "prompt": [
            "Two diagonal creases have been made in a square napkin. How many symmetry axes have not yet been creased?",
            "正方形餐巾已有兩條沿對角線的摺痕。還有多少條對稱軸未摺出來？"
          ],
          "feedback": [
            "The square has 4 axes. The 2 diagonals are used. The 2 lines joining midpoints of opposite sides remain.",
            "正方形有4條對稱軸。已摺出2條對角線，還有2條連接對邊中點的直線。"
          ],
          "creased": 2
        }
      ],
      "difficult": [
        {
          "id": "p6-countaxes-difficult-1-r2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Trace a line forwards and backwards. Does it make a new crease?",
            "沿同一直線來回畫一次，會多出一條摺痕嗎？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "equilateral",
            "rotation": 130,
            "label": [
              "Equilateral triangle",
              "等邊三角形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "3",
          "options": [
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ]
          ],
          "prompt": [
            "Mei counts a line from each vertex to the opposite midpoint, then counts each line backwards. How many distinct axes are there? Explain why her method overcounts.",
            "小美從每個頂點畫直線到對邊中點，再反方向數一次。共有多少條不同的對稱軸？解釋她為何多算了。"
          ],
          "feedback": [
            "Each of the 3 vertices gives one axis to the opposite midpoint. Reversing direction retraces the same line, so 6 traces represent 3 axes.",
            "3個頂點各有一條通往對邊中點的對稱軸。反方向描畫仍是同一直線，所以6次只描出3條對稱軸。"
          ]
        },
        {
          "id": "p6-countaxes-difficult-2-r2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Pick a point between two marked ends on the circle. Draw from it through the centre.",
            "在圓周上兩個已標示的端點之間另選一點，從該點畫直線通過圓心。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "circle",
            "rotation": 145,
            "label": [
              "Circle",
              "圓"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "many",
          "options": [
            [
              "3",
              [
                "3",
                "3"
              ]
            ],
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ]
          ],
          "prompt": [
            "A pupil draws four diameters and says there is no room for another axis. How many axes are still undrawn? Explain how to find another after any finite number of folds.",
            "同學畫了4條直徑，說再沒有位置畫對稱軸。還有多少條對稱軸未畫？說明每次摺出有限條摺痕後，怎樣再找一條。"
          ],
          "feedback": [
            "Draw through the new point and the centre. This gives a new diameter and hence another axis. There are always more points to choose, so infinitely many axes remain.",
            "把新選的點和圓心連成直線，就得到新的直徑，也就是另一條對稱軸。圓周上總有其他點可選，因此還有無限多條。"
          ],
          "creased": 4
        },
        {
          "id": "p6-countaxes-difficult-3-r2",
          "lesson": "p6-countaxes",
          "objective": "6S1.1",
          "hint": [
            "Which corner folds become possible once adjacent sides have equal length?",
            "當相鄰兩邊變成等長，哪些經過頂點的摺法才可行？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "rectangle",
            "rotation": 160,
            "label": [
              "Non-square rectangle",
              "非正方形的長方形"
            ]
          },
          "type": "choice",
          "operation": "count",
          "answer": "2",
          "options": [
            [
              "4",
              [
                "4",
                "4"
              ]
            ],
            [
              "many",
              [
                "Infinitely many",
                "無限多條"
              ]
            ],
            [
              "0",
              [
                "0",
                "0"
              ]
            ],
            [
              "1",
              [
                "1",
                "1"
              ]
            ],
            [
              "2",
              [
                "2",
                "2"
              ]
            ],
            [
              "3",
              [
                "3",
                "3"
              ]
            ]
          ],
          "prompt": [
            "The short sides are lengthened until the rectangle becomes a square. How many extra symmetry axes does it gain? Identify the new folds and explain why they now work.",
            "把長方形的短邊加長，使它變成正方形。增加了多少條對稱軸？指出新增的摺痕，並解釋為甚麼現在可行。"
          ],
          "feedback": [
            "The 2 midpoint lines still work. The sides are now equal, so each diagonal also matches adjacent sides. There are 4 − 2 = 2 extra axes.",
            "原來2條連接對邊中點的直線仍是對稱軸。現在各邊等長，沿每條對角線摺都能使相鄰兩邊重疊。增加了4－2＝2條。"
          ],
          "newShape": "square"
        }
      ]
    },
    {
      "id": "p6-testaxis",
      "title": [
        "Test a proposed axis",
        "驗證對稱軸"
      ],
      "teach": [
        [
          "Equal areas alone are not enough. Check the whole outline.",
          "面積相等並不足夠，要核對整個輪廓。"
        ]
      ],
      "practical": [
        "Test a diagonal of a non-square rectangle. Explain what fails to match.",
        "測試非正方形長方形的對角線，解釋哪處不能重疊。"
      ],
      "model": 2,
      "together": [
        {
          "id": "p6-testaxis-together-1",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Check where a sharp corner lands for each line. Is there a matching corner there?",
            "逐條摺線看看銳角會落在哪裏，該處有相應的頂點嗎？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "parallelogram",
            "rotation": 20,
            "label": [
              "Slanted parallelogram",
              "斜平行四邊形"
            ],
            "candidates": [
              {
                "angle": 37,
                "offset": 0
              },
              {
                "angle": 37,
                "offset": 0.65
              },
              {
                "angle": 37,
                "offset": 0
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "none",
          "options": [
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ]
          ],
          "prompt": [
            "Which marked line is an axis of symmetry?",
            "哪條標示直線是對稱軸？"
          ],
          "feedback": [
            "None works. B misses the centre. The other folds pass through it, but their reflected corners miss the original corners.",
            "三條都不行。B 沒有經過中心，其餘摺線雖經過中心，反映後的頂點卻未能重疊。"
          ]
        },
        {
          "id": "p6-testaxis-together-2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Check whether any proposed fold could pair two equal sides of the triangle.",
            "看看三條摺線中，有沒有一條能令三角形的兩條等長邊重疊。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "scalene",
            "rotation": 35,
            "label": [
              "Scalene triangle",
              "不等邊三角形"
            ],
            "candidates": [
              {
                "angle": 52,
                "offset": 0
              },
              {
                "angle": 52,
                "offset": 0
              },
              {
                "angle": 52,
                "offset": 0.65
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "none",
          "options": [
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ]
          ],
          "prompt": [
            "Which marked line is an axis of symmetry?",
            "哪條標示直線是對稱軸？"
          ],
          "feedback": [
            "None works. A matching fold would bring two sides of this triangle together, but all three lengths differ.",
            "三條都不行。能重疊的摺法要把三角形兩邊疊在一起，但三邊長度各不相同。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-testaxis-easy-1",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Test whether each line cuts a pair of opposite edges at their midpoints.",
            "看看各直線能否通過一組對邊的中點。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rectangle",
            "rotation": 50,
            "label": [
              "Non-square rectangle",
              "非正方形的長方形"
            ],
            "candidates": [
              {
                "angle": 67,
                "offset": 0.65
              },
              {
                "angle": 67,
                "offset": 0
              },
              {
                "angle": 50,
                "offset": 0
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "C",
          "options": [
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ]
          ],
          "prompt": [
            "Which marked line is an axis of symmetry?",
            "哪條標示直線是對稱軸？"
          ],
          "feedback": [
            "C joins the midpoints of the two short sides. Folding there pairs the long edges and all their endpoints.",
            "C 連接兩條短邊的中點。沿 C 摺合，兩條長邊及其端點完全重疊。"
          ]
        },
        {
          "id": "p6-testaxis-easy-2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Compare each proposed crease with a diagonal of the rhombus.",
            "把每條候選摺線與菱形的對角線比較。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rhombus",
            "rotation": 65,
            "label": [
              "Non-square rhombus",
              "非正方形的菱形"
            ],
            "candidates": [
              {
                "angle": 155,
                "offset": 0
              },
              {
                "angle": 82,
                "offset": 0.65
              },
              {
                "angle": 82,
                "offset": 0
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "A",
          "options": [
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ]
          ],
          "prompt": [
            "Which marked line is an axis of symmetry?",
            "哪條標示直線是對稱軸？"
          ],
          "feedback": [
            "A lies along the short diagonal. The two ends of the long diagonal land together. The other lines miss this pairing.",
            "A 沿着短對角線，長對角線兩端摺合後重疊。其餘兩條直線不能使這兩點重疊。"
          ]
        },
        {
          "id": "p6-testaxis-easy-3",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "For a tilted square, look for opposite corners or opposite side midpoints.",
            "正方形即使傾斜，也可找出相對的頂點或對邊中點。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "square",
            "rotation": 80,
            "label": [
              "Square",
              "正方形"
            ],
            "candidates": [
              {
                "angle": 97,
                "offset": 0
              },
              {
                "angle": 125,
                "offset": 0
              },
              {
                "angle": 97,
                "offset": 0.65
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "B",
          "options": [
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ]
          ],
          "prompt": [
            "Which marked line is an axis of symmetry?",
            "哪條標示直線是對稱軸？"
          ],
          "feedback": [
            "B is a diagonal of the square. Its two corners stay fixed and the remaining two corners swap places.",
            "B 是正方形的對角線。線上的兩個頂點不動，另外兩個頂點對調。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-testaxis-normal-1-r2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "For each line, find the vertex it passes through and check the opposite side.",
            "逐條直線檢查它有沒有經過頂點和對邊中點。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "equilateral",
            "rotation": 95,
            "label": [
              "Equilateral triangle",
              "等邊三角形"
            ],
            "candidates": [
              {
                "angle": 112,
                "offset": 0.65
              },
              {
                "angle": 112,
                "offset": 0
              },
              {
                "angle": 185,
                "offset": 0
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "C",
          "options": [
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ]
          ],
          "prompt": [
            "Choose the crease that would fold one side of the triangular sign exactly onto another and match the whole outline.",
            "選出一條摺痕，使三角形標誌的一邊與另一邊重疊，而且整個輪廓吻合。"
          ],
          "feedback": [
            "C joins a vertex to the midpoint opposite it. Folding swaps the other two vertices. A and B miss this alignment.",
            "C連接頂點和對邊中點，對摺後另外兩個頂點互換。A和B都沒有這樣對準。"
          ]
        },
        {
          "id": "p6-testaxis-normal-2-r2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Would the crease divide the longest distance across the sticker into equal halves at right angles?",
            "摺線能否把一條與它垂直的直徑平分？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "circle",
            "rotation": 110,
            "label": [
              "Circle",
              "圓"
            ],
            "candidates": [
              {
                "angle": 132,
                "offset": 0
              },
              {
                "angle": 140,
                "offset": 0.65
              },
              {
                "angle": 55,
                "offset": -1
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "A",
          "options": [
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ]
          ],
          "prompt": [
            "A circular sticker must fold into two identical semicircles. Which marked line could be used as the crease?",
            "圓形貼紙要對摺成兩個重疊的半圓。哪條標示直線可作摺痕？"
          ],
          "feedback": [
            "A passes through the centre and forms a diameter. B and C miss the centre, so one piece would be larger than the other.",
            "A通過圓心，是一條直徑。B和C都不通過圓心，分成的兩部分會一大一小。"
          ]
        },
        {
          "id": "p6-testaxis-normal-3-r2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Look for a line halfway between the long edges and running in their direction.",
            "找出在兩條長邊正中間且與長邊平行的直線。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "symFigure": {
            "shape": "rectangle",
            "rotation": 125,
            "label": [
              "Non-square rectangle",
              "非正方形的長方形"
            ],
            "candidates": [
              {
                "angle": 142,
                "offset": 0
              },
              {
                "angle": 125,
                "offset": 0
              },
              {
                "angle": 142,
                "offset": 0.65
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "B",
          "options": [
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ]
          ],
          "prompt": [
            "Which crease brings the two long edges of the rectangular card exactly together?",
            "沿哪條線摺，能使長方形卡紙的兩條長邊完全重疊？"
          ],
          "feedback": [
            "B is parallel to the long edges and halfway between them. A is tilted relative to them and C is also off centre.",
            "B與兩條長邊平行，且位於兩者正中。A與長邊不平行，C還偏離了中心。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-testaxis-difficult-1-r2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Check the corners as well as the centre. Where would each one land?",
            "除了中心，也要檢查每個頂點摺合後的位置。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "square",
            "rotation": 140,
            "label": [
              "Square",
              "正方形"
            ],
            "candidates": [
              {
                "angle": 157,
                "offset": 0.65
              },
              {
                "angle": 157,
                "offset": 0
              },
              {
                "angle": 230,
                "offset": 0
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "C",
          "options": [
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ]
          ],
          "prompt": [
            "Kai says B and C must both work because each passes through the centre. Which marked line actually works? Explain the flaw in his test.",
            "阿佳說B和C都通過中心，所以兩條都可作對稱軸。哪條標示直線才可行？解釋他的判斷方法有甚麼問題。"
          ],
          "feedback": [
            "C joins opposite side midpoints and pairs all four corners. B passes through the centre but joins neither opposite corners nor opposite midpoints. A misses the centre. Only C works.",
            "C連接對邊中點，四個頂點兩兩重合。B雖通過中心，卻沒有連接相對頂點或對邊中點。A偏離中心。只有C可行。"
          ]
        },
        {
          "id": "p6-testaxis-difficult-2-r2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Find where the two equal sides meet. Which line keeps this point still and halves the base?",
            "找出兩條等邊的交點，哪條直線令它不動又平分底邊？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "isosceles",
            "rotation": 155,
            "label": [
              "Non-equilateral isosceles triangle",
              "非等邊的等腰三角形"
            ],
            "candidates": [
              {
                "angle": 245,
                "offset": 0
              },
              {
                "angle": 172,
                "offset": 0.65
              },
              {
                "angle": 172,
                "offset": 0
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "A",
          "options": [
            [
              "B",
              [
                "B",
                "B"
              ]
            ],
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ]
          ],
          "prompt": [
            "A pupil wants a fold that keeps the vertex between the equal sides fixed and swaps the base endpoints. Which line works? Explain why a second axis would be impossible.",
            "要讓兩腰相交的頂點保持不動，並把底邊兩端互換，應沿哪條線摺？解釋為甚麼不可能有第二條對稱軸。"
          ],
          "feedback": [
            "The base has a unique length, so it must map onto itself. Its endpoints must swap. Only A bisects the base at right angles and passes through the top vertex.",
            "只有底邊的長度與眾不同，所以它必須與自己重合，兩端互換。只有A垂直平分底邊並通過兩腰相交的頂點。"
          ]
        },
        {
          "id": "p6-testaxis-difficult-3-r2",
          "lesson": "p6-testaxis",
          "objective": "6S1.1",
          "hint": [
            "Draw a possible axis yourself. Does any marked line join a vertex to the opposite midpoint?",
            "自己畫一條可能的對稱軸，有哪條標示直線連接頂點與對邊中點？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "symFigure": {
            "shape": "equilateral",
            "rotation": 170,
            "label": [
              "Equilateral triangle",
              "等邊三角形"
            ],
            "candidates": [
              {
                "angle": 187,
                "offset": 0.65
              },
              {
                "angle": 170,
                "offset": 0
              },
              {
                "angle": 245,
                "offset": -0.8
              }
            ]
          },
          "type": "choice",
          "operation": "candidate",
          "answer": "none",
          "options": [
            [
              "C",
              [
                "C",
                "C"
              ]
            ],
            [
              "none",
              [
                "None",
                "沒有"
              ]
            ],
            [
              "A",
              [
                "A",
                "A"
              ]
            ],
            [
              "B",
              [
                "B",
                "B"
              ]
            ]
          ],
          "prompt": [
            "An equilateral triangle has three axes. A pupil concludes that one of the three marked lines must be an axis. Which option is correct? Explain how to repair line B.",
            "等邊三角形有3條對稱軸。同學因此認為圖中3條線必有一條是對稱軸。哪個選項正確？說明如何修正B線。"
          ],
          "feedback": [
            "None works. A and C miss the centre. B passes through the centre but misses every vertex. Turn B about the centre until it passes through a vertex and the opposite midpoint.",
            "三條都不行。A和C偏離中心，B通過中心卻不經任何頂點。把B繞中心轉動，直至通過一個頂點和對邊中點。"
          ]
        }
      ]
    },
    {
      "id": "p6-completehalf",
      "title": [
        "Complete the other half",
        "補畫另一半"
      ],
      "teach": [
        [
          "Count equal squares on opposite sides of the mirror line.",
          "在對稱軸兩邊數相同格數。"
        ]
      ],
      "practical": [
        "Complete a half-outline on paper across vertical, horizontal and sloping axes.",
        "在紙上沿垂直、水平及斜對稱軸補畫半邊輪廓。"
      ],
      "model": 3,
      "together": [
        {
          "id": "p6-completehalf-together-1",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Find the diagonal running from bottom left to top right. Travel towards it at right angles.",
            "找出左下至右上的對角線，沿垂直於它的方向移動。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "a",
            "point": [
              1,
              1
            ]
          },
          "answer": "6,6",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Place the matching point for P. Give its column and row.",
            "把P的對應點放在哪裏？填直行及橫行。"
          ],
          "feedback": [
            "Count from the bottom left. P is 1 right and 5 up. Swap these distances to go 5 right and 1 up to (6, 6).",
            "從左下角起，P 在向右 1 格、向上 5 格的位置。對調兩段距離，向右 5 格、向上 1 格，得到 (6, 6)。"
          ]
        },
        {
          "id": "p6-completehalf-together-2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Count the spaces from P to the vertical line. Stay in the same row.",
            "數出 P 到垂直線有多少格，保持在同一橫行。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "v",
            "point": [
              2,
              1
            ]
          },
          "answer": "5,2",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Place the matching point for P. Give its column and row.",
            "把P的對應點放在哪裏？填直行及橫行。"
          ],
          "feedback": [
            "Stay on row 2. Column 3 is 1 space left of 4. Go 1 space right of 4 to column 5.",
            "保持在第 2 橫行。第 3 直行在第 4 直行左方 1 格，從第 4 直行向右走 1 格，到第 5 直行。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-completehalf-easy-1",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "With a horizontal mirror, which column will contain both points?",
            "對稱軸是水平線時，兩點會在哪一個直行？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "h",
            "point": [
              1,
              2
            ]
          },
          "answer": "2,5",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Place the matching point for P. Give its column and row.",
            "把P的對應點放在哪裏？填直行及橫行。"
          ],
          "feedback": [
            "Stay in column 2. Row 3 is 1 space above 4. Go 1 space below 4 to row 5.",
            "保持在第 2 直行。第 3 橫行在第 4 橫行上方 1 格，從第 4 橫行向下走 1 格，到第 5 橫行。"
          ]
        },
        {
          "id": "p6-completehalf-easy-2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Imagine the left edge folding onto the top edge. Count from their shared corner.",
            "想像把左邊摺到上邊，從兩邊共用的角開始數格。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "d",
            "point": [
              0,
              2
            ]
          },
          "answer": "3,1",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Place the matching point for P. Give its column and row.",
            "把P的對應點放在哪裏？填直行及橫行。"
          ],
          "feedback": [
            "This diagonal exchanges the steps right and down from the top left. Swap the numbers in (1, 3) to get (3, 1).",
            "沿這條對角線摺合，從左上角向右和向下的格數對調。把 (1, 3) 的數字對調，得到 (3, 1)。"
          ]
        },
        {
          "id": "p6-completehalf-easy-3",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Fold the top edge onto the right edge. Measure from the top right corner.",
            "把上邊摺到右邊，從右上角開始數格。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "a",
            "point": [
              2,
              0
            ]
          },
          "answer": "7,5",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Place the matching point for P. Give its column and row.",
            "把P的對應點放在哪裏？填直行及橫行。"
          ],
          "feedback": [
            "Count from the bottom left. P is 2 right and 6 up. Swap these distances to go 6 right and 2 up to (7, 5).",
            "從左下角起，P 在向右 2 格、向上 6 格的位置。對調兩段距離，向右 6 格、向上 2 格，得到 (7, 5)。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-completehalf-normal-1-r2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Keep both eyes level. Count the gap from the first eye to the mirror.",
            "兩眼要一樣高，數出第一隻眼與對稱軸相隔多少格。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "v",
            "point": [
              1,
              3
            ]
          },
          "answer": "6,4",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "The left eye of a mask is at P. Where should the right eye go so the two eyes match across the dashed line? Give column, then row.",
            "面具的左眼在P點。右眼放在哪裏，兩眼才會沿虛線對稱？先填直行，再填橫行。"
          ],
          "feedback": [
            "P is at (2, 4), two spaces left of column 4. Move two spaces right of column 4 on the same row. The right eye goes at (6, 4).",
            "P在（2，4），即第4直行左方兩格。在同一橫行從第4直行向右數兩格，右眼在（6，4）。"
          ]
        },
        {
          "id": "p6-completehalf-normal-2-r2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Mark the new P before folding. Which column does it now occupy?",
            "先標出移動後的 P，它現在在哪個直行？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "h",
            "point": [
              2,
              2
            ]
          },
          "answer": "4,5",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Move P one space to the right. Reflect the moved point across the dashed line. Give its image as column, then row.",
            "把P向右移一格，再沿虛線反射移動後的點。填出對應點的直行和橫行。"
          ],
          "feedback": [
            "P moves from (3, 3) to (4, 3). This is one space above row 4. Its image is one space below, at (4, 5).",
            "P從（3，3）移到（4，3），在第4橫行上方一格。對應點在下方一格，即（4，5）。"
          ],
          "movePoint": [
            1,
            0
          ]
        },
        {
          "id": "p6-completehalf-normal-3-r2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Use the corner shared by the top and left edges as your starting point.",
            "從上邊與左邊相交的角開始數格。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "d",
            "point": [
              0,
              1
            ]
          },
          "answer": "2,1",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "A stamp at P leaves a mark when the grid folds along the diagonal. Give the column and row of the mark on the other side.",
            "在P點蓋印，沿對角線對摺方格。另一邊的印痕在哪一直行和橫行？"
          ],
          "feedback": [
            "P is one step down the left edge from the top left corner. That edge folds onto the top edge, one step to the right. The mark is at (2, 1).",
            "P在左上角沿左邊向下一格。左邊摺到頂邊，印痕在左上角向右一格，即（2，1）。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-completehalf-difficult-1-r2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Check which two edges meet at the top right. Which one takes the place of the other?",
            "看看哪兩條邊在右上角相交，摺合後兩邊怎樣重疊？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "a",
            "point": [
              1,
              0
            ]
          },
          "answer": "7,6",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Yan swaps the column and row of P to get (1, 2). Give the correct image across the marked diagonal. Explain which diagonal Yan used instead.",
            "欣欣把P的直行和橫行對調，得到（1，2）。求沿圖中虛線反射的正確對應點，並指出欣欣用了哪一條對角線。"
          ],
          "feedback": [
            "P is five spaces left of the top right corner. Folding sends it five spaces down the right edge to (7, 6). Swapping the numbers uses the diagonal from top left to bottom right.",
            "P在右上角左方五格，對摺後在右邊向下五格，即（7，6）。直接對調兩數用的是左上至右下的對角線。"
          ]
        },
        {
          "id": "p6-completehalf-difficult-2-r2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Draw the new mirror first. Count from P to that line, then repeat the distance beyond it.",
            "先畫出新的對稱軸，從 P 數到新軸，再往另一邊走相同格數。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "v",
            "point": [
              2,
              3
            ]
          },
          "answer": "7,4",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "P stays still. Slide the vertical mirror one space right. Where is the new image? Explain why it moves farther than the mirror.",
            "P不動，把垂直對稱軸向右移一格。新對應點在哪裏？解釋為何它移動的距離比對稱軸長。"
          ],
          "feedback": [
            "P is at (3, 4). The mirror moves from column 4 to 5. P is now two spaces away, so the image is at (7, 4). It moves from column 5 to 7 because the line moves one space and the gap grows by one.",
            "P在（3，4），對稱軸由第4直行移到第5直行。P與新軸相隔兩格，新對應點在（7，4）。軸移一格，距離又多一格，所以對應點由第5直行移到第7直行。"
          ],
          "moveAxis": 1
        },
        {
          "id": "p6-completehalf-difficult-3-r2",
          "lesson": "p6-completehalf",
          "objective": "6S1.2",
          "hint": [
            "Mark the first image before using the second mirror. Which number stays fixed at each step?",
            "先標出第一個對應點，才用第二條對稱軸。每次哪個數不變？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "h",
            "point": [
              0,
              4
            ]
          },
          "answer": "7,3",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Reflect P in the dashed line. Then reflect that image in the vertical line through column 4. Give the final position and explain which coordinate changes at each step.",
            "先沿虛線反射P，再把所得的點沿第4直行的垂直線反射。求最後位置，並說明每一步哪個位置數字改變。"
          ],
          "feedback": [
            "The horizontal fold changes only the row, from (1, 5) to (1, 3). The vertical fold changes only the column. Three spaces left of column 4 becomes three right, giving (7, 3).",
            "水平對摺只改變橫行，由（1，5）到（1，3）。垂直對摺只改變直行，由第4直行左方三格變成右方三格，得（7，3）。"
          ],
          "secondAxis": "v"
        }
      ]
    },
    {
      "id": "p6-makesymmetric",
      "title": [
        "Draw and make a symmetric shape",
        "畫出及製作對稱圖形"
      ],
      "teach": [
        [
          "Draw the outline, then fold or reflect it to check.",
          "先畫輪廓，再摺合或映照核對。"
        ]
      ],
      "practical": [
        "Design a shape, fold paper, and cut with adult help. Open and check the outline.",
        "設計圖形、摺紙，由成人協助剪裁，打開並核對輪廓。"
      ],
      "model": 4,
      "together": [
        {
          "id": "p6-makesymmetric-together-1",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Keep the ends on the fold fixed. Place the missing corner directly across from P.",
            "摺線上的兩端不動，在 P 正對面找出所欠的頂點。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "v",
            "point": [
              1,
              1
            ],
            "half": [
              [
                3,
                0
              ],
              [
                1,
                1
              ],
              [
                3,
                6
              ]
            ]
          },
          "answer": "6,2",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Complete the half-outline. Where is the matching point for P?",
            "補畫另一半，P的對應點在哪裏？"
          ],
          "feedback": [
            "Stay on row 2. Column 2 is 2 spaces left of 4. Go 2 spaces right of 4 to column 6. Join the new point to both ends of the given outline.",
            "保持在第 2 橫行。第 2 直行在第 4 直行左方 2 格，從第 4 直行向右走 2 格，到第 6 直行。 把新點連到已畫輪廓的兩端。"
          ]
        },
        {
          "id": "p6-makesymmetric-together-2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Count vertically from P to the crease. Join its partner to the two ends on that crease.",
            "從 P 垂直數到摺線，再把對應點連到摺線上的兩端。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "h",
            "point": [
              2,
              1
            ],
            "half": [
              [
                0,
                3
              ],
              [
                2,
                1
              ],
              [
                6,
                3
              ]
            ]
          },
          "answer": "3,6",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Complete the half-outline. Where is the matching point for P?",
            "補畫另一半，P的對應點在哪裏？"
          ],
          "feedback": [
            "Stay in column 3. Row 2 is 2 spaces above 4. Go 2 spaces below 4 to row 6. Join the new point to both ends of the given outline.",
            "保持在第 3 直行。第 2 橫行在第 4 橫行上方 2 格，從第 4 橫行向下走 2 格，到第 6 橫行。 把新點連到已畫輪廓的兩端。"
          ]
        }
      ],
      "easy": [
        {
          "id": "p6-makesymmetric-easy-1",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Count across and down from the top left. Which distances change places across this diagonal?",
            "從左上角向右和向下數格，哪兩段距離在摺合後對調？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "d",
            "point": [
              1,
              2
            ],
            "half": [
              [
                0,
                0
              ],
              [
                1,
                2
              ],
              [
                6,
                6
              ]
            ]
          },
          "answer": "3,2",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Complete the half-outline. Where is the matching point for P?",
            "補畫另一半，P的對應點在哪裏？"
          ],
          "feedback": [
            "This diagonal exchanges the steps right and down from the top left. Swap the numbers in (2, 3) to get (3, 2). Join the new point to both ends of the given outline.",
            "沿這條對角線摺合，從左上角向右和向下的格數對調。把 (2, 3) 的數字對調，得到 (3, 2)。 把新點連到已畫輪廓的兩端。"
          ]
        },
        {
          "id": "p6-makesymmetric-easy-2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Where does the left edge land? Use the corner at the lower end of the diagonal.",
            "左邊會摺到哪裏？從對角線下端的角開始數格。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "a",
            "point": [
              0,
              2
            ],
            "half": [
              [
                0,
                6
              ],
              [
                0,
                2
              ],
              [
                6,
                0
              ]
            ]
          },
          "answer": "5,7",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Complete the half-outline. Where is the matching point for P?",
            "補畫另一半，P的對應點在哪裏？"
          ],
          "feedback": [
            "Count from the bottom left. P is 0 right and 4 up. Swap these distances to go 4 right and 0 up to (5, 7). Join the new point to both ends of the given outline.",
            "從左下角起，P 在向右 0 格、向上 4 格的位置。對調兩段距離，向右 4 格、向上 0 格，得到 (5, 7)。 把新點連到已畫輪廓的兩端。"
          ]
        },
        {
          "id": "p6-makesymmetric-easy-3",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "P is on the top edge. Trace horizontally across the mirror and check the two new edges.",
            "P 在上邊，沿水平方向越過對稱軸，再檢查兩條新邊。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "v",
            "point": [
              2,
              0
            ],
            "half": [
              [
                3,
                0
              ],
              [
                2,
                0
              ],
              [
                3,
                6
              ]
            ]
          },
          "answer": "5,1",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Complete the half-outline. Where is the matching point for P?",
            "補畫另一半，P的對應點在哪裏？"
          ],
          "feedback": [
            "Stay on row 1. Column 3 is 1 space left of 4. Go 1 space right of 4 to column 5. Join the new point to both ends of the given outline.",
            "保持在第 1 橫行。第 3 直行在第 4 直行左方 1 格，從第 4 直行向右走 1 格，到第 5 直行。 把新點連到已畫輪廓的兩端。"
          ]
        }
      ],
      "normal": [
        {
          "id": "p6-makesymmetric-normal-1-r2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "The matching corner must be directly above P. How far is P below the crease?",
            "對應的頂點在 P 正上方，P 在摺線下方多少格？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "h",
            "point": [
              1,
              4
            ],
            "half": [
              [
                0,
                3
              ],
              [
                1,
                4
              ],
              [
                6,
                3
              ]
            ]
          },
          "answer": "2,3",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Complete this badge by adding one corner opposite P. Give its column and row, then sketch the two missing edges.",
            "在P的另一邊加上一個對應頂點，完成徽章。填出直行和橫行，再畫出缺少的兩條邊。"
          ],
          "feedback": [
            "P at (2, 5) is one space below row 4. Its partner is (2, 3). Join it to (1, 4) and (7, 4) to close the outline.",
            "P在（2，5），位於第4橫行下方一格。對應點在（2，3）。把它連到（1，4）和（7，4），便完成輪廓。"
          ]
        },
        {
          "id": "p6-makesymmetric-normal-2-r2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "The ends of the diagonal stay fixed. Compare the column and row of P.",
            "對角線的兩端不動，比較 P 所在的直行和橫行。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "d",
            "point": [
              2,
              3
            ],
            "half": [
              [
                0,
                0
              ],
              [
                2,
                3
              ],
              [
                6,
                6
              ]
            ]
          },
          "answer": "4,3",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Copy the two edges of the pattern onto the other side of the diagonal. At which point should the copied edges meet?",
            "把圖案的兩條邊對稱地畫在對角線另一邊。新畫的兩條邊應在哪一點相交？"
          ],
          "feedback": [
            "Across the top-left to bottom-right diagonal, columns and rows exchange roles. P at (3, 4) maps to (4, 3). Join this point to both ends of the diagonal.",
            "沿左上至右下的對角線反射，直行和橫行對調。P由（3，4）對應到（4，3），把這點連到對角線兩端。"
          ]
        },
        {
          "id": "p6-makesymmetric-normal-3-r2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Start at the bottom left corner. Count up to P and transfer that distance along the bottom.",
            "由左下角向上數至 P，再沿底邊數相同的格數。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "Why?",
            "理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "a",
            "point": [
              0,
              1
            ],
            "half": [
              [
                0,
                6
              ],
              [
                0,
                1
              ],
              [
                6,
                0
              ]
            ]
          },
          "answer": "6,7",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "P lies on the left edge of the grid. Complete the design by finding its partner on the bottom edge. Give column and row.",
            "P在方格左邊。找出底邊上的對應點，完成圖案。填出直行和橫行。"
          ],
          "feedback": [
            "P is five spaces above (1, 7). Its partner is five spaces right of that corner, at (6, 7). Join it to (1, 7) and (7, 1).",
            "P在（1，7）上方五格，對應點在這角右方五格，即（6，7）。把它連到（1，7）和（7，1）。"
          ]
        }
      ],
      "difficult": [
        {
          "id": "p6-makesymmetric-difficult-1-r2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Draw a line from P to the suggested point. Does it cross the mirror at right angles?",
            "把 P 與建議的點連起來，連線是否垂直於對稱軸？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "v",
            "point": [
              1,
              0
            ],
            "half": [
              [
                3,
                0
              ],
              [
                1,
                0
              ],
              [
                3,
                6
              ]
            ]
          },
          "answer": "6,1",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "A pupil completes the outline using (6, 2). Give the correct partner for P. Explain why equal distances from the mirror are not enough.",
            "同學用（6，2）補畫輪廓。求P的正確對應點。解釋為甚麼只看兩點與對稱軸的距離是否相等並不足夠。"
          ],
          "feedback": [
            "P is at (2, 1). Both proposed and correct points are two spaces from column 4, but the joining segment must cross the mirror at right angles. It must stay in row 1, so use (6, 1).",
            "P在（2，1）。建議的點和正確的點都離第4直行兩格，但連接P和對應點的線段必須垂直於對稱軸。因此要留在第1橫行，應用（6，1）。"
          ]
        },
        {
          "id": "p6-makesymmetric-difficult-2-r2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Redraw the edges after moving P. Compare the old and new gaps from the fold.",
            "移動 P 後重畫兩邊，比較移動前後與摺線的距離。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "h",
            "point": [
              2,
              4
            ],
            "half": [
              [
                0,
                3
              ],
              [
                2,
                4
              ],
              [
                6,
                3
              ]
            ]
          },
          "answer": "3,1",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "Keep both ends fixed. Move P two spaces down and redraw the two edges. Where must the opposite corner now be? Explain how the distance between the two corners changes.",
            "固定兩端，把P向下移兩格，再畫出兩條邊。另一邊的對應頂點應移到哪裏？解釋兩個頂點之間的距離怎樣改變。"
          ],
          "feedback": [
            "P moves from (3, 5) to (3, 7), three spaces below row 4. Its partner must be three above at (3, 1). Their distance grows from 2 to 6 spaces because each moves 2 spaces away from the crease.",
            "P由（3，5）移到（3，7），在第4橫行下方三格。對應點在上方三格，即（3，1）。兩點各向外移兩格，相距由兩格增至六格。"
          ],
          "movePoint": [
            0,
            2
          ]
        },
        {
          "id": "p6-makesymmetric-difficult-3-r2",
          "lesson": "p6-makesymmetric",
          "objective": "6S1.2",
          "hint": [
            "Find the partner by folding. Then compare a short edge with the edge that crosses the grid.",
            "摺合找出對應點，再把短邊與橫跨方格的邊比較。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "Explain your reasoning",
            "說明理由"
          ],
          "type": "fields",
          "operation": "reflect",
          "gridSpec": {
            "axis": "d",
            "point": [
              0,
              3
            ],
            "half": [
              [
                0,
                0
              ],
              [
                0,
                3
              ],
              [
                6,
                6
              ]
            ]
          },
          "answer": "4,1",
          "fields": [
            [
              "Column",
              "直行"
            ],
            [
              "Row",
              "橫行"
            ]
          ],
          "prompt": [
            "A designer expects a square because the completed outline has a diagonal mirror line. Find the partner of P. Use two neighbouring sides to decide if the designer is right.",
            "設計師認為補畫後的圖形有一條斜的對稱軸，所以必定是正方形。找出P的對應點，並用兩條相鄰的邊判斷設計師是否正確。"
          ],
          "feedback": [
            "P at (1, 4) maps to (4, 1). The left edge is 3 spaces long. The next edge stretches 6 spaces across as well as 3 down, so it is longer. The sides are unequal and the shape cannot be a square.",
            "P在（1，4），對應點在（4，1）。左邊長3格，下一邊橫跨6格，還向下伸延3格，所以較長。兩邊不等長，圖形不可能是正方形。"
          ]
        }
      ]
    }
  ],
  "checks": [
    {
      "id": "p6-sycheck-1",
      "lesson": "p6-foldmatch",
      "objective": "6S1.1",
      "hint": [
        "Check the distances from the two free corners to the fold.",
        "比較兩個不在摺線上的頂點與摺線的距離。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "symFigure": {
        "shape": "equilateral",
        "rotation": 165,
        "label": [
          "Equilateral triangle",
          "等邊三角形"
        ],
        "axis": {
          "angle": 315,
          "offset": 0
        }
      },
      "type": "choice",
      "operation": "axis",
      "answer": "yes",
      "options": [
        [
          "no",
          [
            "No",
            "不能"
          ]
        ],
        [
          "yes",
          [
            "Yes, an exact match",
            "能完全重疊"
          ]
        ]
      ],
      "prompt": [
        "Fold on the marked line. Will the outline match exactly?",
        "沿標示直線摺合，輪廓能完全重疊嗎？"
      ],
      "feedback": [
        "The line passes through one vertex and the midpoint opposite it. The two free corners meet when folded.",
        "直線經過一個頂點及其對邊中點。摺合後其餘兩個頂點重疊。"
      ]
    },
    {
      "id": "p6-sycheck-2",
      "lesson": "p6-foldmatch",
      "objective": "6S1.1",
      "hint": [
        "Compare the widths of the two pieces through the centre of the circle.",
        "沿通過圓心且垂直於摺線的方向，比較兩部分的寬度。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "symFigure": {
        "shape": "circle",
        "rotation": 0,
        "label": [
          "Circle",
          "圓"
        ],
        "axis": {
          "angle": 30,
          "offset": 0.7
        }
      },
      "type": "choice",
      "operation": "axis",
      "answer": "no",
      "options": [
        [
          "yes",
          [
            "Yes, an exact match",
            "能完全重疊"
          ]
        ],
        [
          "no",
          [
            "No",
            "不能"
          ]
        ]
      ],
      "prompt": [
        "Fold on the marked line. Will the outline match exactly?",
        "沿標示直線摺合，輪廓能完全重疊嗎？"
      ],
      "feedback": [
        "The crease misses the centre. The two pieces have different widths, so the curved edges cannot match.",
        "摺線沒有經過圓心，兩部分寬度不同，弧形邊界不能重疊。"
      ]
    },
    {
      "id": "p6-sycheck-3",
      "lesson": "p6-countaxes",
      "objective": "6S1.1",
      "hint": [
        "Try joining opposite corners and opposite side midpoints. Avoid counting the same line twice.",
        "試連接相對的頂點和對邊中點，別把同一直線重複計算。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "symFigure": {
        "shape": "square",
        "rotation": 175,
        "label": [
          "Square",
          "正方形"
        ]
      },
      "type": "choice",
      "operation": "count",
      "answer": "4",
      "options": [
        [
          "many",
          [
            "Infinitely many",
            "無限多條"
          ]
        ],
        [
          "0",
          [
            "0",
            "0"
          ]
        ],
        [
          "1",
          [
            "1",
            "1"
          ]
        ],
        [
          "2",
          [
            "2",
            "2"
          ]
        ],
        [
          "3",
          [
            "3",
            "3"
          ]
        ],
        [
          "4",
          [
            "4",
            "4"
          ]
        ]
      ],
      "prompt": [
        "How many symmetry axes does this outline have?",
        "這個輪廓有多少條對稱軸？"
      ],
      "feedback": [
        "Count 2 diagonals and 2 lines joining opposite side midpoints. That gives 2 + 2 = 4 axes.",
        "兩條對角線加上兩條對邊中點連線，共有 2 ＋ 2 ＝ 4 條對稱軸。"
      ]
    },
    {
      "id": "p6-sycheck-4",
      "lesson": "p6-countaxes",
      "objective": "6S1.1",
      "hint": [
        "Find the side with a different length. Think where its two endpoints must land.",
        "找出長度不同的邊，想想它的兩端摺合後應落在哪裏。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "symFigure": {
        "shape": "isosceles",
        "rotation": 10,
        "label": [
          "Non-equilateral isosceles triangle",
          "非等邊的等腰三角形"
        ]
      },
      "type": "choice",
      "operation": "count",
      "answer": "1",
      "options": [
        [
          "0",
          [
            "0",
            "0"
          ]
        ],
        [
          "1",
          [
            "1",
            "1"
          ]
        ],
        [
          "2",
          [
            "2",
            "2"
          ]
        ],
        [
          "3",
          [
            "3",
            "3"
          ]
        ],
        [
          "4",
          [
            "4",
            "4"
          ]
        ],
        [
          "many",
          [
            "Infinitely many",
            "無限多條"
          ]
        ]
      ],
      "prompt": [
        "How many symmetry axes does this outline have?",
        "這個輪廓有多少條對稱軸？"
      ],
      "feedback": [
        "Only the line from the top vertex to the midpoint of the base pairs the equal sides. There is 1 axis.",
        "只有從頂角的頂點連到底邊中點的直線能使兩腰重疊，所以只有一條對稱軸。"
      ]
    },
    {
      "id": "p6-sycheck-5",
      "lesson": "p6-testaxis",
      "objective": "6S1.1",
      "hint": [
        "Try folding the rhombus so that two opposite corners meet.",
        "試把菱形摺合，使兩個相對的頂點重疊。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "symFigure": {
        "shape": "rhombus",
        "rotation": 5,
        "label": [
          "Non-square rhombus",
          "非正方形的菱形"
        ],
        "candidates": [
          {
            "angle": 22,
            "offset": 0.65
          },
          {
            "angle": 22,
            "offset": 0
          },
          {
            "angle": 95,
            "offset": 0
          }
        ]
      },
      "type": "choice",
      "operation": "candidate",
      "answer": "C",
      "options": [
        [
          "none",
          [
            "None",
            "沒有"
          ]
        ],
        [
          "A",
          [
            "A",
            "A"
          ]
        ],
        [
          "B",
          [
            "B",
            "B"
          ]
        ],
        [
          "C",
          [
            "C",
            "C"
          ]
        ]
      ],
      "prompt": [
        "Which marked line is an axis of symmetry?",
        "哪條標示直線是對稱軸？"
      ],
      "feedback": [
        "C joins two opposite corners of the rhombus. The fold swaps the other two corners and matches all four sides.",
        "C 連接菱形兩個相對的頂點，摺合後其餘兩個頂點重疊，四邊也兩兩重疊。"
      ]
    },
    {
      "id": "p6-sycheck-6",
      "lesson": "p6-testaxis",
      "objective": "6S1.1",
      "hint": [
        "Look for the centre of the circle. Which lines miss it even slightly?",
        "找出圓心，哪些直線即使只偏離少許，也沒有經過圓心？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "symFigure": {
        "shape": "circle",
        "rotation": 20,
        "label": [
          "Circle",
          "圓"
        ],
        "candidates": [
          {
            "angle": 42,
            "offset": 0
          },
          {
            "angle": 50,
            "offset": 0.65
          },
          {
            "angle": 50,
            "offset": 0.7
          }
        ]
      },
      "type": "choice",
      "operation": "candidate",
      "answer": "A",
      "options": [
        [
          "A",
          [
            "A",
            "A"
          ]
        ],
        [
          "B",
          [
            "B",
            "B"
          ]
        ],
        [
          "C",
          [
            "C",
            "C"
          ]
        ],
        [
          "none",
          [
            "None",
            "沒有"
          ]
        ]
      ],
      "prompt": [
        "Which marked line is an axis of symmetry?",
        "哪條標示直線是對稱軸？"
      ],
      "feedback": [
        "Only A passes through the centre. It gives two semicircles. B and C leave one piece wider than the other.",
        "只有 A 通過圓心，把圓分成兩個半圓。沿 B 或 C 摺合，兩部分寬度不同。"
      ]
    },
    {
      "id": "p6-sycheck-7",
      "lesson": "p6-completehalf",
      "objective": "6S1.2",
      "hint": [
        "Compare the steps right and down from the top left corner. What happens when you fold?",
        "從左上角起，比較向右和向下的格數。摺合後有甚麼改變？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "fields",
      "operation": "reflect",
      "gridSpec": {
        "axis": "d",
        "point": [
          1,
          4
        ]
      },
      "answer": "5,2",
      "fields": [
        [
          "Column",
          "直行"
        ],
        [
          "Row",
          "橫行"
        ]
      ],
      "prompt": [
        "Place the matching point for P. Give its column and row.",
        "把P的對應點放在哪裏？填直行及橫行。"
      ],
      "feedback": [
        "This diagonal exchanges the steps right and down from the top left. Swap the numbers in (2, 5) to get (5, 2).",
        "沿這條對角線摺合，從左上角向右和向下的格數對調。把 (2, 5) 的數字對調，得到 (5, 2)。"
      ]
    },
    {
      "id": "p6-sycheck-8",
      "lesson": "p6-completehalf",
      "objective": "6S1.2",
      "hint": [
        "Use the bottom left corner as a reference. Measure up and across from it.",
        "以左下角為起點，比較向上和向右的格數。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "fields",
      "operation": "reflect",
      "gridSpec": {
        "axis": "a",
        "point": [
          2,
          5
        ]
      },
      "answer": "2,5",
      "fields": [
        [
          "Column",
          "直行"
        ],
        [
          "Row",
          "橫行"
        ]
      ],
      "prompt": [
        "Place the matching point for P. Give its column and row.",
        "把P的對應點放在哪裏？填直行及橫行。"
      ],
      "feedback": [
        "Count from the bottom left. P is 2 right and 1 up. Swap these distances to go 1 right and 2 up to (2, 5).",
        "從左下角起，P 在向右 2 格、向上 1 格的位置。對調兩段距離，向右 1 格、向上 2 格，得到 (2, 5)。"
      ]
    },
    {
      "id": "p6-sycheck-9",
      "lesson": "p6-makesymmetric",
      "objective": "6S1.2",
      "hint": [
        "Use the diagonal from bottom left to top right. Connect the partner to both fixed corners.",
        "沿左下至右上的對角線摺合，把對應點連到兩個固定的角。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "fields",
      "operation": "reflect",
      "gridSpec": {
        "axis": "a",
        "point": [
          1,
          4
        ],
        "half": [
          [
            0,
            6
          ],
          [
            1,
            4
          ],
          [
            6,
            0
          ]
        ]
      },
      "answer": "3,6",
      "fields": [
        [
          "Column",
          "直行"
        ],
        [
          "Row",
          "橫行"
        ]
      ],
      "prompt": [
        "Complete the half-outline. Where is the matching point for P?",
        "補畫另一半，P的對應點在哪裏？"
      ],
      "feedback": [
        "Count from the bottom left. P is 1 right and 2 up. Swap these distances to go 2 right and 1 up to (3, 6). Join the new point to both ends of the given outline.",
        "從左下角起，P 在向右 1 格、向上 2 格的位置。對調兩段距離，向右 2 格、向上 1 格，得到 (3, 6)。 把新點連到已畫輪廓的兩端。"
      ]
    },
    {
      "id": "p6-sycheck-10",
      "lesson": "p6-makesymmetric",
      "objective": "6S1.2",
      "hint": [
        "Trace a perpendicular from P to the vertical line. Continue the same distance before joining the ends.",
        "從 P 向垂直的對稱軸畫垂線，再走相同距離，然後連接兩端。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "Why?",
        "理由"
      ],
      "type": "fields",
      "operation": "reflect",
      "gridSpec": {
        "axis": "v",
        "point": [
          2,
          4
        ],
        "half": [
          [
            3,
            0
          ],
          [
            2,
            4
          ],
          [
            3,
            6
          ]
        ]
      },
      "answer": "5,5",
      "fields": [
        [
          "Column",
          "直行"
        ],
        [
          "Row",
          "橫行"
        ]
      ],
      "prompt": [
        "Complete the half-outline. Where is the matching point for P?",
        "補畫另一半，P的對應點在哪裏？"
      ],
      "feedback": [
        "Stay on row 5. Column 3 is 1 space left of 4. Go 1 space right of 4 to column 5. Join the new point to both ends of the given outline.",
        "保持在第 5 橫行。第 3 直行在第 4 直行左方 1 格，從第 4 直行向右走 1 格，到第 5 直行。 把新點連到已畫輪廓的兩端。"
      ]
    }
  ]
};
