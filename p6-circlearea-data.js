window.MathQuizP6CircleAreaData={
  "path": "circlearea",
  "title": [
    "Circle area",
    "圓面積"
  ],
  "activity": "activities/p6-area-iii.html",
  "usefulFirst": [
    {
      "page": "p5-learn.html",
      "path": "area",
      "label": [
        "Area by rearranging",
        "重排圖形求面積"
      ]
    },
    {
      "page": "p6-learn.html",
      "path": "circumference",
      "label": [
        "Pi and circumference",
        "圓周率與圓周"
      ]
    }
  ],
  "inquiryTitle": [
    "Investigate: more pieces, same area?",
    "探究：份數更多，面積相同？"
  ],
  "inquiryIntro": [
    "Predict what changes when equal circles have 8, 16 or 32 pieces. Rearrange all pieces. Keep your paper trials and explain.",
    "預測把同樣大的圓分成8、16或32份有甚麼改變，重排所有小塊，保留紙上試驗並解釋。"
  ],
  "inquiryLesson": "p6-rearrangecircle",
  "lessons": [
    {
      "id": "p6-rearrangecircle",
      "title": [
        "Rearrange circle pieces",
        "重排圓形小塊"
      ],
      "teach": [
        [
          "Keep every piece. Narrower pieces make the curved edges look straighter.",
          "保留每一塊，分得越細，曲邊看來越接近直線。"
        ]
      ],
      "practical": [
        "Fold equal paper circles into 8 and 16 pieces. Rearrange all pieces. Describe what changed.",
        "把同樣大的紙圓分成8和16等份，重排所有小塊，說說甚麼改變了。"
      ],
      "model": 0,
      "together": [
        {
          "id": "p6-rearrangecircle-together-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Imagine moving one paper piece at a time. What could make paper disappear?",
            "想像每次移動一塊紙。甚麼情況才會令紙的面積減少？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "All pieces move, with no gaps or overlap. Does the area change?",
            "移動所有小塊，沒有空隙或重疊，面積有改變嗎？"
          ],
          "answer": "same",
          "options": [
            [
              "same",
              [
                "It stays the same",
                "面積不變"
              ]
            ],
            [
              "other",
              [
                "It doubles",
                "面積加倍"
              ]
            ]
          ],
          "feedback": [
            "Moving the pieces changes their positions only. Every piece is still counted once, so the total area stays the same.",
            "移動只改變位置。每塊仍只計算一次，所以總面積不變。"
          ],
          "lesson": "p6-rearrangecircle"
        },
        {
          "id": "p6-rearrangecircle-together-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Trace the long edge of the eight pieces. Does a ruler touch every point?",
            "沿八塊紙拼成的長邊走一遍，直尺能否貼着每一點？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "8 curved pieces look like a rectangle. Is it an exact rectangle?",
            "8塊曲邊小塊排成像長方形，是精確的長方形嗎？"
          ],
          "answer": "no",
          "options": [
            [
              "other",
              [
                "Yes, all edges are straight",
                "是，所有邊都是直的"
              ]
            ],
            [
              "no",
              [
                "No, the edges still curve",
                "不是，邊仍是彎的"
              ]
            ]
          ],
          "feedback": [
            "Each outer edge is still an arc. The arrangement resembles a rectangle but its long edges are wavy.",
            "每塊的外邊仍是弧線。排列後像長方形，但兩條長邊仍然起伏。"
          ],
          "lesson": "p6-rearrangecircle"
        }
      ],
      "easy": [
        {
          "id": "p6-rearrangecircle-easy-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Count the pieces before and after. Which part of the circle has no partner?",
            "比較拼合前後的塊數，圓的哪一部分沒有對應的紙塊？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "One piece is left out. Is the original area preserved?",
            "少放一塊，仍保留原來面積嗎？"
          ],
          "answer": "no",
          "options": [
            [
              "no",
              [
                "No",
                "不是"
              ]
            ],
            [
              "other",
              [
                "Yes",
                "是"
              ]
            ]
          ],
          "feedback": [
            "The missing piece has area. The remaining pieces cover less than the full circle.",
            "取走的紙塊有面積，餘下紙塊的總面積小於整個圓。"
          ],
          "lesson": "p6-rearrangecircle"
        },
        {
          "id": "p6-rearrangecircle-easy-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Where two pieces lie on top of each other, how many layers can you see from above?",
            "兩塊紙疊在一起時，從上面可看見多少層？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Parts overlap. Does the visible outline show the whole original area?",
            "小塊重疊，外形內的面積等於原面積嗎？"
          ],
          "answer": "no",
          "options": [
            [
              "other",
              [
                "Yes",
                "是"
              ]
            ],
            [
              "no",
              [
                "No",
                "不是"
              ]
            ]
          ],
          "feedback": [
            "The covered part is hidden under another piece. The visible region counts that part once, while the paper has two layers there.",
            "重疊處有兩層紙，從上方只看見一層，所以看見的面積比紙塊的總面積小。"
          ],
          "lesson": "p6-rearrangecircle"
        },
        {
          "id": "p6-rearrangecircle-easy-3",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Compare one slice from each circle. The circles started the same size.",
            "兩個圓原來一樣大，各取一塊來比較。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Use 16 pieces instead of 8. What becomes smaller?",
            "用16份代替8份，甚麼變小了？"
          ],
          "answer": "piece",
          "options": [
            [
              "piece",
              [
                "Each piece",
                "每一小塊"
              ]
            ],
            [
              "other",
              [
                "The original circle",
                "原來的圓"
              ]
            ]
          ],
          "feedback": [
            "One of 16 equal slices is half the size of one of 8 equal slices. The whole disc keeps its area.",
            "十六等份中的一份只有八等份中一份的一半大，整個圓的面積不變。"
          ],
          "lesson": "p6-rearrangecircle"
        }
      ],
      "normal": [
        {
          "id": "p6-rearrangecircle-normal-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Put the 32 pieces back together in your mind. Which circle do they make?",
            "想像把 32 塊紙拼回去，會拼成哪個圓？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Cut the same circle into 32 equal pieces. What stays the same?",
            "把同一圓分成32等份，甚麼不變？"
          ],
          "answer": "area",
          "options": [
            [
              "other",
              [
                "Area of one piece",
                "一小塊的面積"
              ]
            ],
            [
              "area",
              [
                "Total area of all pieces",
                "所有小塊的總面積"
              ]
            ]
          ],
          "feedback": [
            "The 32 sectors still fill the original circle. Each sector is smaller, but the total area is unchanged.",
            "32 塊扇形仍能拼回原來的圓。每塊較小，總面積不變。"
          ],
          "lesson": "p6-rearrangecircle"
        },
        {
          "id": "p6-rearrangecircle-normal-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Try removing just one slice. Could the remainder cover the original circle?",
            "想像少了一塊，餘下的紙還能鋪滿原來的圓嗎？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Why do we keep every cut piece?",
            "為何保留每一小塊？"
          ],
          "answer": "keep",
          "options": [
            [
              "keep",
              [
                "To preserve the whole area",
                "保留整個面積"
              ]
            ],
            [
              "other",
              [
                "To make the area larger",
                "使面積變大"
              ]
            ]
          ],
          "feedback": [
            "Each sector contributes some area. To measure the full disc, use every piece once without overlap.",
            "每塊扇形都有面積。要量整個圓的面積，每塊都要用一次，不能重疊。"
          ],
          "lesson": "p6-rearrangecircle"
        },
        {
          "id": "p6-rearrangecircle-normal-3",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Point to the empty space. Did it come from the paper circle?",
            "指着空隙想一想，它來自原來的圓紙嗎？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "A gap remains between pieces. Can the gap count as circle area?",
            "小塊之間有空隙，空隙算圓面積嗎？"
          ],
          "answer": "no",
          "options": [
            [
              "other",
              [
                "Yes",
                "算"
              ]
            ],
            [
              "no",
              [
                "No",
                "不算"
              ]
            ]
          ],
          "feedback": [
            "The gap is empty space. Counting it would give an area larger than the paper itself.",
            "空隙沒有紙。把空隙也計入，所得面積會比紙塊的總面積大。"
          ],
          "lesson": "p6-rearrangecircle"
        }
      ],
      "difficult": [
        {
          "id": "p6-rearrangecircle-difficult-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Compare the bulge of a wide arc with that of a narrow arc.",
            "比較較闊和較窄的弧線隆起的程度。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Use equal pieces that are narrower. What happens to the wavy edges?",
            "用更窄的等份小塊，波浪邊怎樣改變？"
          ],
          "answer": "closer",
          "options": [
            [
              "closer",
              [
                "They become closer to straight",
                "更接近直線"
              ]
            ],
            [
              "other",
              [
                "They become exactly straight at 16 pieces",
                "16份時完全變直"
              ]
            ]
          ],
          "feedback": [
            "Shorter arcs bulge less above their chords. The long edges look straighter as the sectors get narrower.",
            "弧越短，弧與連接兩端的直線相距越小。扇形越窄，長邊看來越接近直線。"
          ],
          "lesson": "p6-rearrangecircle"
        },
        {
          "id": "p6-rearrangecircle-difficult-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Compare the original circles before counting how many cuts each has.",
            "先比較兩個圓原來的大小，再看各自分成多少份。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Two equal circles have 8 and 32 pieces. Compare total areas.",
            "兩個同樣大的圓分成8和32份，比較總面積。"
          ],
          "answer": "equal",
          "options": [
            [
              "other",
              [
                "32 pieces have four times the area",
                "32份的面積是4倍"
              ]
            ],
            [
              "equal",
              [
                "Equal",
                "相等"
              ]
            ]
          ],
          "feedback": [
            "Both started with the same area. Cutting one into more pieces changes the size of each piece, not their total.",
            "兩個圓原來面積相等。分成更多份只令每塊變小，總面積仍相等。"
          ],
          "lesson": "p6-rearrangecircle"
        },
        {
          "id": "p6-rearrangecircle-difficult-3",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Look closely at one paper edge. Can a finite number of cuts remove its curve?",
            "仔細看紙塊的外邊。只切有限次，弧線會完全變直嗎？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Which claim fits a finite paper rearrangement?",
            "哪句符合有限小塊的紙上重排？"
          ],
          "answer": "approx",
          "options": [
            [
              "approx",
              [
                "It approximates a rectangle-like shape",
                "它近似長方形"
              ]
            ],
            [
              "other",
              [
                "It proves every small curved piece is a triangle",
                "它證明每塊曲邊小塊都是三角形"
              ]
            ]
          ],
          "feedback": [
            "Even very narrow sectors have curved outer edges. The paper shape is an approximation to a rectangle.",
            "即使扇形很窄，外邊仍然彎曲。紙塊拼成的圖形只近似長方形。"
          ],
          "lesson": "p6-rearrangecircle"
        }
      ]
    },
    {
      "id": "p6-arearule",
      "title": [
        "Explain the area rule",
        "解釋面積公式"
      ],
      "teach": [
        [
          "Area = π × radius × radius. Use square units.",
          "面積 = π × 半徑 × 半徑，用平方單位。"
        ]
      ],
      "practical": [
        "Show which parts become about πr long and r high. Explain why the unit is squared.",
        "指出哪部分長約πr、高約r，解釋為何用平方單位。"
      ],
      "model": 1,
      "together": [
        {
          "id": "p6-arearule-together-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Trace a straight side of a sector from its tip to the curved edge.",
            "從扇形的尖端沿直邊走到弧線，這段是圓的哪一部分？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "In the rearranged shape, which length approaches the height?",
            "重排後的圖形，高接近哪個長度？"
          ],
          "answer": "r",
          "options": [
            [
              "r",
              [
                "Radius r",
                "半徑r"
              ]
            ],
            [
              "other",
              [
                "Diameter 2r",
                "直徑2r"
              ]
            ]
          ],
          "feedback": [
            "Each straight side goes from the centre to the rim. As the sectors narrow, the height approaches one radius.",
            "扇形直邊由圓心伸至圓周。扇形越窄，拼成的圖形的高越接近一條半徑。"
          ],
          "lesson": "p6-arearule"
        },
        {
          "id": "p6-arearule-together-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Follow the arcs along one long side. Where did the other half of the rim go?",
            "沿其中一條長邊的弧線走，餘下一半圓周在哪裏？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Half the circumference is πr. Which length does this explain?",
            "半個圓周是πr，它解釋哪個長度？"
          ],
          "answer": "base",
          "options": [
            [
              "other",
              [
                "The radius",
                "半徑"
              ]
            ],
            [
              "base",
              [
                "The long base",
                "長底邊"
              ]
            ]
          ],
          "feedback": [
            "Half of the rim runs along the bottom. Its length is 2πr ÷ 2 = πr, which explains the base.",
            "圓周的一半排在下方，長度為 2πr ÷ 2 ＝ πr，所以底接近 πr。"
          ],
          "lesson": "p6-arearule"
        }
      ],
      "easy": [
        {
          "id": "p6-arearule-easy-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Which two lengths would you multiply for the rearranged shape?",
            "重排後的圖形要把哪兩個長度相乘？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Which rule gives circle area?",
            "哪個公式求圓面積？"
          ],
          "answer": "square",
          "options": [
            [
              "square",
              [
                "π × r × r",
                "π × r × r"
              ]
            ],
            [
              "other",
              [
                "2 × π × r",
                "2 × π × r"
              ]
            ]
          ],
          "feedback": [
            "The base approaches πr and the height approaches r. Their product gives the circle area π × r × r.",
            "底接近 πr，高接近 r。兩者相乘，得到圓面積公式 π × r × r。"
          ],
          "lesson": "p6-arearule"
        },
        {
          "id": "p6-arearule-easy-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Imagine a square with side r. How do you find its area?",
            "想像邊長為 r 的正方形，怎樣求它的面積？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "What does r² mean?",
            "r²表示甚麼？"
          ],
          "answer": "times",
          "options": [
            [
              "other",
              [
                "r + r",
                "r + r"
              ]
            ],
            [
              "times",
              [
                "r × r",
                "r × r"
              ]
            ]
          ],
          "feedback": [
            "The two sides each measure r. Their product is r × r = r². Doubling r would give a length.",
            "長和闊都是 r，所以面積是 r × r ＝ r²。把 r 加倍只得到長度。"
          ],
          "lesson": "p6-arearule"
        },
        {
          "id": "p6-arearule-easy-3",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Picture a tile one centimetre wide and one centimetre long.",
            "想像一塊長和闊都是 1 厘米的方磚。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Radius is measured in cm. What is the area unit?",
            "半徑用厘米，面積用甚麼單位？"
          ],
          "answer": "square",
          "options": [
            [
              "square",
              [
                "cm²",
                "平方厘米"
              ]
            ],
            [
              "other",
              [
                "cm",
                "厘米"
              ]
            ]
          ],
          "feedback": [
            "A 1 cm by 1 cm square covers 1 cm². Count area in square centimetres.",
            "長和闊都是 1 厘米的正方形佔 1 平方厘米，所以面積用平方厘米表示。"
          ],
          "lesson": "p6-arearule"
        }
      ],
      "normal": [
        {
          "id": "p6-arearule-normal-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Compare the digits of π with the number used in the multiplication.",
            "比較 π 的數字與乘式中所用的數值。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Use π ≈ 3.14. Is the computed area an exact value using true π?",
            "用π ≈ 3.14，算出的面積是用真正π的精確值嗎？"
          ],
          "answer": "no",
          "options": [
            [
              "other",
              [
                "Yes",
                "是"
              ]
            ],
            [
              "no",
              [
                "No, it is an approximation",
                "不是，是近似值"
              ]
            ]
          ],
          "feedback": [
            "π continues after 3.14. Using 3.14 gives an approximate area even when the multiplication is correct.",
            "π 在 3.14 之後還有小數位。即使乘法正確，使用 3.14 求得的面積仍是近似值。"
          ],
          "lesson": "p6-arearule"
        },
        {
          "id": "p6-arearule-normal-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Write the two given lengths in the places for base and height.",
            "把題目的兩個長度分別填入底和高的位置。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "Which product follows from base about πr and height about r?",
            "底約πr、高約r，得出哪個乘積？"
          ],
          "answer": "area",
          "options": [
            [
              "area",
              [
                "πr × r",
                "πr × r"
              ]
            ],
            [
              "other",
              [
                "πr + r",
                "πr + r"
              ]
            ]
          ],
          "feedback": [
            "Multiply the base by the height. πr × r = πr². Both lengths contribute a factor of r.",
            "底乘高是 πr × r ＝ πr²。兩個長度各有一個因數 r。"
          ],
          "lesson": "p6-arearule"
        },
        {
          "id": "p6-arearule-normal-3",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Is the 5 cm length a radius or a diameter? How many times does r appear in the area rule?",
            "5 厘米是半徑還是直徑？面積公式中 r 出現多少次？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "A circle has radius 5 cm. Which expression finds its area?",
            "圓半徑5厘米，哪個式子求面積？"
          ],
          "answer": "correct",
          "options": [
            [
              "other",
              [
                "π × 10 × 10",
                "π × 10 × 10"
              ]
            ],
            [
              "correct",
              [
                "π × 5 × 5",
                "π × 5 × 5"
              ]
            ]
          ],
          "feedback": [
            "The radius is 5 cm. Replace both factors of r with 5 to get π × 5 × 5 = 25π cm².",
            "半徑是 5 厘米。把兩個 r 都換成 5，得到 π × 5 × 5 ＝ 25π 平方厘米。"
          ],
          "lesson": "p6-arearule"
        }
      ],
      "difficult": [
        {
          "id": "p6-arearule-difficult-1",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Think of covering a surface with tiles or filling a box with cubes. Which task is this?",
            "想想這題是用方磚鋪滿表面，還是用方塊填滿盒子。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "An answer uses cm³. What must be corrected?",
            "答案用了立方厘米，須改正甚麼？"
          ],
          "answer": "unit",
          "options": [
            [
              "unit",
              [
                "Use square centimetres",
                "用平方厘米"
              ]
            ],
            [
              "other",
              [
                "Use centimetres",
                "用厘米"
              ]
            ]
          ],
          "feedback": [
            "Area covers a surface, so use cm². Cubic centimetres measure volume.",
            "面積表示表面的大小，應用平方厘米。立方厘米量度的是體積。"
          ],
          "lesson": "p6-arearule"
        },
        {
          "id": "p6-arearule-difficult-2",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Trace the arcs in the top row and then the bottom row. Which original arcs remain unused?",
            "沿上排再沿下排的弧線走一遍，還有哪段原來的弧沒有用上？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "The long edges use half the circular edge each. Together, what do they represent?",
            "兩條長邊各用半個圓周，合起來表示甚麼？"
          ],
          "answer": "whole",
          "options": [
            [
              "other",
              [
                "Two circumferences",
                "兩個圓周"
              ]
            ],
            [
              "whole",
              [
                "One circumference",
                "一個圓周"
              ]
            ]
          ],
          "feedback": [
            "Each row uses half the rim. Together they give πr + πr = 2πr, one circumference.",
            "每排各佔一半圓周。兩排合起來是 πr ＋ πr ＝ 2πr，即一個圓周。"
          ],
          "lesson": "p6-arearule"
        },
        {
          "id": "p6-arearule-difficult-3",
          "objective": "6M5.1",
          "type": "choice",
          "hint": [
            "Check whether the paper edges are truly straight or just look straight.",
            "看看紙塊的邊是真的直線，還是只看來接近直線。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "reasoning",
          "prompt": [
            "A finite rearrangement has curved edges. Which conclusion is careful?",
            "有限小塊重排後仍有曲邊，哪個結論恰當？"
          ],
          "answer": "approach",
          "options": [
            [
              "approach",
              [
                "The shape gets closer to the area model as pieces narrow",
                "小塊越窄，越接近面積模型"
              ]
            ],
            [
              "other",
              [
                "The drawn edges are exactly straight",
                "畫出的邊完全是直的"
              ]
            ]
          ],
          "feedback": [
            "Finer cuts make the rectangle model more convincing. A finite set of sectors still has arcs along the edges.",
            "分得越細，圖形越接近長方形。有限塊扇形的外邊仍有弧線。"
          ],
          "lesson": "p6-arearule"
        }
      ]
    },
    {
      "id": "p6-radiusarea",
      "title": [
        "Use radius to find area",
        "用半徑求面積"
      ],
      "teach": [
        [
          "Halve the diameter first. Then use π × radius × radius.",
          "先把直徑減半，再用π × 半徑 × 半徑。"
        ]
      ],
      "practical": [
        "Measure a paper circle’s diameter. Find its area and label the square units.",
        "量紙圓直徑，求面積並寫上平方單位。"
      ],
      "model": 2,
      "together": [
        {
          "id": "p6-radiusarea-together-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 3 cm length starts at the centre. Use it as both sides of the radius square.",
            "3 厘米是由圓心量起的長度。想想以這個長度為邊長的正方形。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "3.14",
          "radius": "3",
          "fraction": "1",
          "shape": "circle",
          "straight": "4",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "3",
            "straight": "4",
            "dimension": "radius"
          },
          "answer": "28.26",
          "prompt": [
            "Radius 3 cm. Use π ≈ 3.14. Find the area.",
            "半徑3厘米。用π ≈ 3.14，求面積。"
          ],
          "feedback": [
            "The given 3 cm is already the radius. Area ≈ 3.14 × 3 × 3 = 28.26 cm².",
            "已知的 3 厘米就是半徑。面積 ≈ 3.14 × 3 × 3 ＝ 28.26 平方厘米。"
          ],
          "lesson": "p6-radiusarea"
        },
        {
          "id": "p6-radiusarea-together-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 14 cm line goes all the way across. Which length runs from the centre to the rim?",
            "14 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "22/7",
          "radius": "7",
          "fraction": "1",
          "shape": "circle",
          "straight": "5",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "7",
            "straight": "5",
            "dimension": "diameter"
          },
          "answer": "154",
          "prompt": [
            "Diameter 14 cm. Use π ≈ 22/7. Find the area.",
            "直徑14厘米。用π ≈ 22/7，求面積。"
          ],
          "feedback": [
            "Radius = 14 ÷ 2 = 7 cm. Area ≈ 22/7 × 7 × 7 = 154 cm².",
            "半徑 ＝ 14 ÷ 2 ＝ 7 厘米。面積 ≈ 22/7 × 7 × 7 ＝ 154 平方厘米。"
          ],
          "lesson": "p6-radiusarea"
        }
      ],
      "easy": [
        {
          "id": "p6-radiusarea-easy-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 8 cm line goes all the way across. Which length runs from the centre to the rim?",
            "8 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "3.14",
          "radius": "4",
          "fraction": "1",
          "shape": "circle",
          "straight": "6",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "4",
            "straight": "6",
            "dimension": "diameter"
          },
          "answer": "50.24",
          "prompt": [
            "Diameter 8 cm. Use π ≈ 3.14. Find the area.",
            "直徑8厘米。用π ≈ 3.14，求面積。"
          ],
          "feedback": [
            "Radius = 8 ÷ 2 = 4 cm. Area ≈ 3.14 × 4 × 4 = 50.24 cm².",
            "半徑 ＝ 8 ÷ 2 ＝ 4 厘米。面積 ≈ 3.14 × 4 × 4 ＝ 50.24 平方厘米。"
          ],
          "lesson": "p6-radiusarea"
        },
        {
          "id": "p6-radiusarea-easy-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 14 cm length starts at the centre. Use it as both sides of the radius square.",
            "14 厘米是由圓心量起的長度。想想以這個長度為邊長的正方形。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "22/7",
          "radius": "14",
          "fraction": "1",
          "shape": "circle",
          "straight": "7",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "14",
            "straight": "7",
            "dimension": "radius"
          },
          "answer": "616",
          "prompt": [
            "Radius 14 cm. Use π ≈ 22/7. Find the area.",
            "半徑14厘米。用π ≈ 22/7，求面積。"
          ],
          "feedback": [
            "The given 14 cm is already the radius. Area ≈ 22/7 × 14 × 14 = 616 cm².",
            "已知的 14 厘米就是半徑。面積 ≈ 22/7 × 14 × 14 ＝ 616 平方厘米。"
          ],
          "lesson": "p6-radiusarea"
        },
        {
          "id": "p6-radiusarea-easy-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 10 cm line goes all the way across. Which length runs from the centre to the rim?",
            "10 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "3.14",
          "radius": "5",
          "fraction": "1",
          "shape": "circle",
          "straight": "8",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "5",
            "straight": "8",
            "dimension": "diameter"
          },
          "answer": "78.5",
          "prompt": [
            "Diameter 10 cm. Use π ≈ 3.14. Find the area.",
            "直徑10厘米。用π ≈ 3.14，求面積。"
          ],
          "feedback": [
            "Radius = 10 ÷ 2 = 5 cm. Area ≈ 3.14 × 5 × 5 = 78.5 cm².",
            "半徑 ＝ 10 ÷ 2 ＝ 5 厘米。面積 ≈ 3.14 × 5 × 5 ＝ 78.5 平方厘米。"
          ],
          "lesson": "p6-radiusarea"
        }
      ],
      "normal": [
        {
          "id": "p6-radiusarea-normal-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 42 cm line goes all the way across. Which length runs from the centre to the rim?",
            "42 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "22/7",
          "radius": "21",
          "fraction": "1",
          "shape": "circle",
          "straight": "9",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "21",
            "straight": "9",
            "dimension": "diameter"
          },
          "answer": "1386",
          "prompt": [
            "Diameter 42 cm. Use π ≈ 22/7. Find the area.",
            "直徑42厘米。用π ≈ 22/7，求面積。"
          ],
          "feedback": [
            "Radius = 42 ÷ 2 = 21 cm. Area ≈ 22/7 × 21 × 21 = 1386 cm².",
            "半徑 ＝ 42 ÷ 2 ＝ 21 厘米。面積 ≈ 22/7 × 21 × 21 ＝ 1386 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-radiusarea"
        },
        {
          "id": "p6-radiusarea-normal-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 6 cm length starts at the centre. Use it as both sides of the radius square.",
            "6 厘米是由圓心量起的長度。想想以這個長度為邊長的正方形。"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "3.14",
          "radius": "6",
          "fraction": "1",
          "shape": "circle",
          "straight": "10",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "6",
            "straight": "10",
            "dimension": "radius"
          },
          "answer": "113.04",
          "prompt": [
            "Radius 6 cm. Use π ≈ 3.14. Find the area.",
            "半徑6厘米。用π ≈ 3.14，求面積。"
          ],
          "feedback": [
            "The given 6 cm is already the radius. Area ≈ 3.14 × 6 × 6 = 113.04 cm².",
            "已知的 6 厘米就是半徑。面積 ≈ 3.14 × 6 × 6 ＝ 113.04 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-radiusarea"
        },
        {
          "id": "p6-radiusarea-normal-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 56 cm line goes all the way across. Which length runs from the centre to the rim?",
            "56 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "22/7",
          "radius": "28",
          "fraction": "1",
          "shape": "circle",
          "straight": "11",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "28",
            "straight": "11",
            "dimension": "diameter"
          },
          "answer": "2464",
          "prompt": [
            "Diameter 56 cm. Use π ≈ 22/7. Find the area.",
            "直徑56厘米。用π ≈ 22/7，求面積。"
          ],
          "feedback": [
            "Radius = 56 ÷ 2 = 28 cm. Area ≈ 22/7 × 28 × 28 = 2464 cm².",
            "半徑 ＝ 56 ÷ 2 ＝ 28 厘米。面積 ≈ 22/7 × 28 × 28 ＝ 2464 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-radiusarea"
        }
      ],
      "difficult": [
        {
          "id": "p6-radiusarea-difficult-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 16 cm line goes all the way across. Which length runs from the centre to the rim?",
            "16 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "3.14",
          "radius": "8",
          "fraction": "1",
          "shape": "circle",
          "straight": "12",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "8",
            "straight": "12",
            "dimension": "diameter"
          },
          "answer": "200.96",
          "prompt": [
            "Diameter 16 cm. Use π ≈ 3.14. Find the area.",
            "直徑16厘米。用π ≈ 3.14，求面積。"
          ],
          "feedback": [
            "Radius = 16 ÷ 2 = 8 cm. Area ≈ 3.14 × 8 × 8 = 200.96 cm².",
            "半徑 ＝ 16 ÷ 2 ＝ 8 厘米。面積 ≈ 3.14 × 8 × 8 ＝ 200.96 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-radiusarea"
        },
        {
          "id": "p6-radiusarea-difficult-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 35 cm length starts at the centre. Use it as both sides of the radius square.",
            "35 厘米是由圓心量起的長度。想想以這個長度為邊長的正方形。"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "22/7",
          "radius": "35",
          "fraction": "1",
          "shape": "circle",
          "straight": "13",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "35",
            "straight": "13",
            "dimension": "radius"
          },
          "answer": "3850",
          "prompt": [
            "Radius 35 cm. Use π ≈ 22/7. Find the area.",
            "半徑35厘米。用π ≈ 22/7，求面積。"
          ],
          "feedback": [
            "The given 35 cm is already the radius. Area ≈ 22/7 × 35 × 35 = 3850 cm².",
            "已知的 35 厘米就是半徑。面積 ≈ 22/7 × 35 × 35 ＝ 3850 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-radiusarea"
        },
        {
          "id": "p6-radiusarea-difficult-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 18 cm line goes all the way across. Which length runs from the centre to the rim?",
            "18 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "circle",
          "pi": "3.14",
          "radius": "9",
          "fraction": "1",
          "shape": "circle",
          "straight": "14",
          "unit": "cm²",
          "areaFigure": {
            "type": "circle",
            "radius": "9",
            "straight": "14",
            "dimension": "diameter"
          },
          "answer": "254.34",
          "prompt": [
            "Diameter 18 cm. Use π ≈ 3.14. Find the area.",
            "直徑18厘米。用π ≈ 3.14，求面積。"
          ],
          "feedback": [
            "Radius = 18 ÷ 2 = 9 cm. Area ≈ 3.14 × 9 × 9 = 254.34 cm².",
            "半徑 ＝ 18 ÷ 2 ＝ 9 厘米。面積 ≈ 3.14 × 9 × 9 ＝ 254.34 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-radiusarea"
        }
      ]
    },
    {
      "id": "p6-fractionarea",
      "title": [
        "Find part-circle areas",
        "求部分圓的面積"
      ],
      "teach": [
        [
          "Find the whole circle area, then take the required fraction.",
          "先求整個圓的面積，再取所需分數。"
        ]
      ],
      "practical": [
        "Fold a paper circle into quarters. Compare one, two and three quarters.",
        "把紙圓分成四等份，比較四分之一、二分之一及四分之三。"
      ],
      "model": 3,
      "together": [
        {
          "id": "p6-fractionarea-together-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 3 cm. Count how many of its four equal quarters you need.",
            "想像半徑 3 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "3.14",
          "radius": "3",
          "fraction": "1/2",
          "shape": "half",
          "straight": "4",
          "unit": "cm²",
          "areaFigure": {
            "type": "half",
            "radius": "3",
            "straight": "4",
            "dimension": "radius"
          },
          "answer": "14.13",
          "prompt": [
            "Find the semicircle area. Use π ≈ 3.14.",
            "求半圓的面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Full area ≈ 3.14 × 3 × 3 = 28.26 cm². Take 2 of 4 equal parts. 28.26 ÷ 4 × 2 = 14.13 cm².",
            "整個圓的面積 ≈ 3.14 × 3 × 3 ＝ 28.26 平方厘米。四等份中取 2 份，28.26 ÷ 4 × 2 ＝ 14.13 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        },
        {
          "id": "p6-fractionarea-together-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 7 cm. Count how many of its four equal quarters you need.",
            "想像半徑 7 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "22/7",
          "radius": "7",
          "fraction": "1/4",
          "shape": "quarter",
          "straight": "5",
          "unit": "cm²",
          "areaFigure": {
            "type": "quarter",
            "radius": "7",
            "straight": "5",
            "dimension": "radius"
          },
          "answer": "38.5",
          "prompt": [
            "Find the quarter-circle area. Use π ≈ 22/7.",
            "求四分之一圓的面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Full area ≈ 22/7 × 7 × 7 = 154 cm². Take 1 of 4 equal parts. 154 ÷ 4 × 1 = 38.5 cm².",
            "整個圓的面積 ≈ 22/7 × 7 × 7 ＝ 154 平方厘米。四等份中取 1 份，154 ÷ 4 × 1 ＝ 38.5 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        }
      ],
      "easy": [
        {
          "id": "p6-fractionarea-easy-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 4 cm. Count how many of its four equal quarters you need.",
            "想像半徑 4 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "3.14",
          "radius": "4",
          "fraction": "3/4",
          "shape": "threequarter",
          "straight": "6",
          "unit": "cm²",
          "areaFigure": {
            "type": "threequarter",
            "radius": "4",
            "straight": "6",
            "dimension": "radius"
          },
          "answer": "37.68",
          "prompt": [
            "Find the three-quarter-circle area. Use π ≈ 3.14.",
            "求四分之三圓的面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Full area ≈ 3.14 × 4 × 4 = 50.24 cm². Take 3 of 4 equal parts. 50.24 ÷ 4 × 3 = 37.68 cm².",
            "整個圓的面積 ≈ 3.14 × 4 × 4 ＝ 50.24 平方厘米。四等份中取 3 份，50.24 ÷ 4 × 3 ＝ 37.68 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        },
        {
          "id": "p6-fractionarea-easy-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 14 cm. Count how many of its four equal quarters you need.",
            "想像半徑 14 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "22/7",
          "radius": "14",
          "fraction": "1/2",
          "shape": "half",
          "straight": "7",
          "unit": "cm²",
          "areaFigure": {
            "type": "half",
            "radius": "14",
            "straight": "7",
            "dimension": "radius"
          },
          "answer": "308",
          "prompt": [
            "Find the semicircle area. Use π ≈ 22/7.",
            "求半圓的面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Full area ≈ 22/7 × 14 × 14 = 616 cm². Take 2 of 4 equal parts. 616 ÷ 4 × 2 = 308 cm².",
            "整個圓的面積 ≈ 22/7 × 14 × 14 ＝ 616 平方厘米。四等份中取 2 份，616 ÷ 4 × 2 ＝ 308 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        },
        {
          "id": "p6-fractionarea-easy-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 5 cm. Count how many of its four equal quarters you need.",
            "想像半徑 5 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "3.14",
          "radius": "5",
          "fraction": "1/4",
          "shape": "quarter",
          "straight": "8",
          "unit": "cm²",
          "areaFigure": {
            "type": "quarter",
            "radius": "5",
            "straight": "8",
            "dimension": "radius"
          },
          "answer": "19.625",
          "prompt": [
            "Find the quarter-circle area. Use π ≈ 3.14.",
            "求四分之一圓的面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Full area ≈ 3.14 × 5 × 5 = 78.5 cm². Take 1 of 4 equal parts. 78.5 ÷ 4 × 1 = 19.625 cm².",
            "整個圓的面積 ≈ 3.14 × 5 × 5 ＝ 78.5 平方厘米。四等份中取 1 份，78.5 ÷ 4 × 1 ＝ 19.625 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        }
      ],
      "normal": [
        {
          "id": "p6-fractionarea-normal-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 21 cm. Count how many of its four equal quarters you need.",
            "想像半徑 21 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "22/7",
          "radius": "21",
          "fraction": "3/4",
          "shape": "threequarter",
          "straight": "9",
          "unit": "cm²",
          "areaFigure": {
            "type": "threequarter",
            "radius": "21",
            "straight": "9",
            "dimension": "radius"
          },
          "answer": "1039.5",
          "prompt": [
            "Find the three-quarter-circle area. Use π ≈ 22/7.",
            "求四分之三圓的面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Full area ≈ 22/7 × 21 × 21 = 1386 cm². Take 3 of 4 equal parts. 1386 ÷ 4 × 3 = 1039.5 cm².",
            "整個圓的面積 ≈ 22/7 × 21 × 21 ＝ 1386 平方厘米。四等份中取 3 份，1386 ÷ 4 × 3 ＝ 1039.5 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        },
        {
          "id": "p6-fractionarea-normal-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 6 cm. Count how many of its four equal quarters you need.",
            "想像半徑 6 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "3.14",
          "radius": "6",
          "fraction": "1/2",
          "shape": "half",
          "straight": "10",
          "unit": "cm²",
          "areaFigure": {
            "type": "half",
            "radius": "6",
            "straight": "10",
            "dimension": "radius"
          },
          "answer": "56.52",
          "prompt": [
            "Find the semicircle area. Use π ≈ 3.14.",
            "求半圓的面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Full area ≈ 3.14 × 6 × 6 = 113.04 cm². Take 2 of 4 equal parts. 113.04 ÷ 4 × 2 = 56.52 cm².",
            "整個圓的面積 ≈ 3.14 × 6 × 6 ＝ 113.04 平方厘米。四等份中取 2 份，113.04 ÷ 4 × 2 ＝ 56.52 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        },
        {
          "id": "p6-fractionarea-normal-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 28 cm. Count how many of its four equal quarters you need.",
            "想像半徑 28 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "22/7",
          "radius": "28",
          "fraction": "1/4",
          "shape": "quarter",
          "straight": "11",
          "unit": "cm²",
          "areaFigure": {
            "type": "quarter",
            "radius": "28",
            "straight": "11",
            "dimension": "radius"
          },
          "answer": "616",
          "prompt": [
            "Find the quarter-circle area. Use π ≈ 22/7.",
            "求四分之一圓的面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Full area ≈ 22/7 × 28 × 28 = 2464 cm². Take 1 of 4 equal parts. 2464 ÷ 4 × 1 = 616 cm².",
            "整個圓的面積 ≈ 22/7 × 28 × 28 ＝ 2464 平方厘米。四等份中取 1 份，2464 ÷ 4 × 1 ＝ 616 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        }
      ],
      "difficult": [
        {
          "id": "p6-fractionarea-difficult-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 8 cm. Count how many of its four equal quarters you need.",
            "想像半徑 8 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "3.14",
          "radius": "8",
          "fraction": "3/4",
          "shape": "threequarter",
          "straight": "12",
          "unit": "cm²",
          "areaFigure": {
            "type": "threequarter",
            "radius": "8",
            "straight": "12",
            "dimension": "radius"
          },
          "answer": "150.72",
          "prompt": [
            "Find the three-quarter-circle area. Use π ≈ 3.14.",
            "求四分之三圓的面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Full area ≈ 3.14 × 8 × 8 = 200.96 cm². Take 3 of 4 equal parts. 200.96 ÷ 4 × 3 = 150.72 cm².",
            "整個圓的面積 ≈ 3.14 × 8 × 8 ＝ 200.96 平方厘米。四等份中取 3 份，200.96 ÷ 4 × 3 ＝ 150.72 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        },
        {
          "id": "p6-fractionarea-difficult-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 35 cm. Count how many of its four equal quarters you need.",
            "想像半徑 35 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "22/7",
          "radius": "35",
          "fraction": "1/2",
          "shape": "half",
          "straight": "13",
          "unit": "cm²",
          "areaFigure": {
            "type": "half",
            "radius": "35",
            "straight": "13",
            "dimension": "radius"
          },
          "answer": "1925",
          "prompt": [
            "Find the semicircle area. Use π ≈ 22/7.",
            "求半圓的面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Full area ≈ 22/7 × 35 × 35 = 3850 cm². Take 2 of 4 equal parts. 3850 ÷ 4 × 2 = 1925 cm².",
            "整個圓的面積 ≈ 22/7 × 35 × 35 ＝ 3850 平方厘米。四等份中取 2 份，3850 ÷ 4 × 2 ＝ 1925 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        },
        {
          "id": "p6-fractionarea-difficult-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Imagine the full disc of radius 9 cm. Count how many of its four equal quarters you need.",
            "想像半徑 9 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "part",
          "pi": "3.14",
          "radius": "9",
          "fraction": "1/4",
          "shape": "quarter",
          "straight": "14",
          "unit": "cm²",
          "areaFigure": {
            "type": "quarter",
            "radius": "9",
            "straight": "14",
            "dimension": "radius"
          },
          "answer": "63.585",
          "prompt": [
            "Find the quarter-circle area. Use π ≈ 3.14.",
            "求四分之一圓的面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Full area ≈ 3.14 × 9 × 9 = 254.34 cm². Take 1 of 4 equal parts. 254.34 ÷ 4 × 1 = 63.585 cm².",
            "整個圓的面積 ≈ 3.14 × 9 × 9 ＝ 254.34 平方厘米。四等份中取 1 份，254.34 ÷ 4 × 1 ＝ 63.585 平方厘米。"
          ],
          "lesson": "p6-fractionarea"
        }
      ]
    },
    {
      "id": "p6-compositearea",
      "title": [
        "Combine shaded areas",
        "合併陰影面積"
      ],
      "teach": [
        [
          "Add adjoining parts, or subtract the unshaded part.",
          "相鄰部分相加，或減去沒有陰影的部分。"
        ]
      ],
      "practical": [
        "Join a paper rectangle and semicircle without overlap. Explain how to find the total area.",
        "把紙長方形和半圓拼合，不要重疊，解釋怎樣求總面積。"
      ],
      "model": 4,
      "together": [
        {
          "id": "p6-compositearea-together-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 6 cm by 4 cm rectangle. Which part of a circle sits above it?",
            "找出長闊為 6 厘米和 4 厘米的長方形。上面是哪一部分的圓？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "3.14",
          "radius": "3",
          "fraction": "1/2",
          "shape": "cap",
          "straight": "4",
          "unit": "cm²",
          "areaFigure": {
            "type": "cap",
            "radius": "3",
            "straight": "4",
            "dimension": "radius"
          },
          "answer": "38.13",
          "prompt": [
            "Find the shaded area. Use π ≈ 3.14.",
            "求陰影面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Rectangle = 6 × 4 = 24 cm². Semicircle ≈ 3.14 × 3 × 3 ÷ 2 = 14.13 cm². Total ≈ 24 + 14.13 = 38.13 cm².",
            "長方形面積 ＝ 6 × 4 ＝ 24 平方厘米。半圓面積 ≈ 3.14 × 3 × 3 ÷ 2 ＝ 14.13 平方厘米。總面積 ≈ 24 ＋ 14.13 ＝ 38.13 平方厘米。"
          ],
          "lesson": "p6-compositearea"
        },
        {
          "id": "p6-compositearea-together-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 14 cm by 5 cm rectangle. Can you put the two ends together?",
            "找出長闊為 14 厘米和 5 厘米的長方形。兩端拼起來是甚麼圖形？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "22/7",
          "radius": "7",
          "fraction": "1",
          "shape": "stadium",
          "straight": "5",
          "unit": "cm²",
          "areaFigure": {
            "type": "stadium",
            "radius": "7",
            "straight": "5",
            "dimension": "radius"
          },
          "answer": "224",
          "prompt": [
            "Find the shaded area. Use π ≈ 22/7.",
            "求陰影面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Rectangle = 14 × 5 = 70 cm². Both ends ≈ 22/7 × 7 × 7 = 154 cm². Total ≈ 70 + 154 = 224 cm².",
            "長方形面積 ＝ 14 × 5 ＝ 70 平方厘米。兩端合共面積 ≈ 22/7 × 7 × 7 ＝ 154 平方厘米。總面積 ≈ 70 ＋ 154 ＝ 224 平方厘米。"
          ],
          "lesson": "p6-compositearea"
        }
      ],
      "easy": [
        {
          "id": "p6-compositearea-easy-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 8 cm diameter is also one side of the square. Which region is left white?",
            "8 厘米的直徑也是正方形的邊長。哪一部分沒有陰影？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "3.14",
          "radius": "4",
          "fraction": "1",
          "shape": "cutout",
          "straight": "6",
          "unit": "cm²",
          "areaFigure": {
            "type": "cutout",
            "radius": "4",
            "straight": "6",
            "dimension": "radius"
          },
          "answer": "13.76",
          "prompt": [
            "Find the shaded area. Use π ≈ 3.14.",
            "求陰影面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Square = 8 × 8 = 64 cm². Disc ≈ 3.14 × 4 × 4 = 50.24 cm². Corners ≈ 64 − 50.24 = 13.76 cm².",
            "正方形面積 ＝ 8 × 8 ＝ 64 平方厘米。圓面積 ≈ 3.14 × 4 × 4 ＝ 50.24 平方厘米。四角合共 ≈ 64 − 50.24 ＝ 13.76 平方厘米。"
          ],
          "lesson": "p6-compositearea"
        },
        {
          "id": "p6-compositearea-easy-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 28 cm by 7 cm rectangle. Which part of a circle sits above it?",
            "找出長闊為 28 厘米和 7 厘米的長方形。上面是哪一部分的圓？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "22/7",
          "radius": "14",
          "fraction": "1/2",
          "shape": "cap",
          "straight": "7",
          "unit": "cm²",
          "areaFigure": {
            "type": "cap",
            "radius": "14",
            "straight": "7",
            "dimension": "radius"
          },
          "answer": "504",
          "prompt": [
            "Find the shaded area. Use π ≈ 22/7.",
            "求陰影面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Rectangle = 28 × 7 = 196 cm². Semicircle ≈ 22/7 × 14 × 14 ÷ 2 = 308 cm². Total ≈ 196 + 308 = 504 cm².",
            "長方形面積 ＝ 28 × 7 ＝ 196 平方厘米。半圓面積 ≈ 22/7 × 14 × 14 ÷ 2 ＝ 308 平方厘米。總面積 ≈ 196 ＋ 308 ＝ 504 平方厘米。"
          ],
          "lesson": "p6-compositearea"
        },
        {
          "id": "p6-compositearea-easy-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 10 cm by 8 cm rectangle. Can you put the two ends together?",
            "找出長闊為 10 厘米和 8 厘米的長方形。兩端拼起來是甚麼圖形？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "3.14",
          "radius": "5",
          "fraction": "1",
          "shape": "stadium",
          "straight": "8",
          "unit": "cm²",
          "areaFigure": {
            "type": "stadium",
            "radius": "5",
            "straight": "8",
            "dimension": "radius"
          },
          "answer": "158.5",
          "prompt": [
            "Find the shaded area. Use π ≈ 3.14.",
            "求陰影面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Rectangle = 10 × 8 = 80 cm². Both ends ≈ 3.14 × 5 × 5 = 78.5 cm². Total ≈ 80 + 78.5 = 158.5 cm².",
            "長方形面積 ＝ 10 × 8 ＝ 80 平方厘米。兩端合共面積 ≈ 3.14 × 5 × 5 ＝ 78.5 平方厘米。總面積 ≈ 80 ＋ 78.5 ＝ 158.5 平方厘米。"
          ],
          "lesson": "p6-compositearea"
        }
      ],
      "normal": [
        {
          "id": "p6-compositearea-normal-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 42 cm diameter is also one side of the square. Which region is left white?",
            "42 厘米的直徑也是正方形的邊長。哪一部分沒有陰影？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "22/7",
          "radius": "21",
          "fraction": "1",
          "shape": "cutout",
          "straight": "9",
          "unit": "cm²",
          "areaFigure": {
            "type": "cutout",
            "radius": "21",
            "straight": "9",
            "dimension": "radius"
          },
          "answer": "378",
          "prompt": [
            "Find the shaded area. Use π ≈ 22/7.",
            "求陰影面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Square = 42 × 42 = 1764 cm². Disc ≈ 22/7 × 21 × 21 = 1386 cm². Corners ≈ 1764 − 1386 = 378 cm².",
            "正方形面積 ＝ 42 × 42 ＝ 1764 平方厘米。圓面積 ≈ 22/7 × 21 × 21 ＝ 1386 平方厘米。四角合共 ≈ 1764 − 1386 ＝ 378 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-compositearea"
        },
        {
          "id": "p6-compositearea-normal-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 12 cm by 10 cm rectangle. Which part of a circle sits above it?",
            "找出長闊為 12 厘米和 10 厘米的長方形。上面是哪一部分的圓？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "3.14",
          "radius": "6",
          "fraction": "1/2",
          "shape": "cap",
          "straight": "10",
          "unit": "cm²",
          "areaFigure": {
            "type": "cap",
            "radius": "6",
            "straight": "10",
            "dimension": "radius"
          },
          "answer": "176.52",
          "prompt": [
            "Find the shaded area. Use π ≈ 3.14.",
            "求陰影面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Rectangle = 12 × 10 = 120 cm². Semicircle ≈ 3.14 × 6 × 6 ÷ 2 = 56.52 cm². Total ≈ 120 + 56.52 = 176.52 cm².",
            "長方形面積 ＝ 12 × 10 ＝ 120 平方厘米。半圓面積 ≈ 3.14 × 6 × 6 ÷ 2 ＝ 56.52 平方厘米。總面積 ≈ 120 ＋ 56.52 ＝ 176.52 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-compositearea"
        },
        {
          "id": "p6-compositearea-normal-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 56 cm by 11 cm rectangle. Can you put the two ends together?",
            "找出長闊為 56 厘米和 11 厘米的長方形。兩端拼起來是甚麼圖形？"
          ],
          "requiredReason": false,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "22/7",
          "radius": "28",
          "fraction": "1",
          "shape": "stadium",
          "straight": "11",
          "unit": "cm²",
          "areaFigure": {
            "type": "stadium",
            "radius": "28",
            "straight": "11",
            "dimension": "radius"
          },
          "answer": "3080",
          "prompt": [
            "Find the shaded area. Use π ≈ 22/7.",
            "求陰影面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Rectangle = 56 × 11 = 616 cm². Both ends ≈ 22/7 × 28 × 28 = 2464 cm². Total ≈ 616 + 2464 = 3080 cm².",
            "長方形面積 ＝ 56 × 11 ＝ 616 平方厘米。兩端合共面積 ≈ 22/7 × 28 × 28 ＝ 2464 平方厘米。總面積 ≈ 616 ＋ 2464 ＝ 3080 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-compositearea"
        }
      ],
      "difficult": [
        {
          "id": "p6-compositearea-difficult-1",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "The 16 cm diameter is also one side of the square. Which region is left white?",
            "16 厘米的直徑也是正方形的邊長。哪一部分沒有陰影？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "3.14",
          "radius": "8",
          "fraction": "1",
          "shape": "cutout",
          "straight": "12",
          "unit": "cm²",
          "areaFigure": {
            "type": "cutout",
            "radius": "8",
            "straight": "12",
            "dimension": "radius"
          },
          "answer": "55.04",
          "prompt": [
            "Find the shaded area. Use π ≈ 3.14.",
            "求陰影面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Square = 16 × 16 = 256 cm². Disc ≈ 3.14 × 8 × 8 = 200.96 cm². Corners ≈ 256 − 200.96 = 55.04 cm².",
            "正方形面積 ＝ 16 × 16 ＝ 256 平方厘米。圓面積 ≈ 3.14 × 8 × 8 ＝ 200.96 平方厘米。四角合共 ≈ 256 − 200.96 ＝ 55.04 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-compositearea"
        },
        {
          "id": "p6-compositearea-difficult-2",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 70 cm by 13 cm rectangle. Which part of a circle sits above it?",
            "找出長闊為 70 厘米和 13 厘米的長方形。上面是哪一部分的圓？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "22/7",
          "radius": "35",
          "fraction": "1/2",
          "shape": "cap",
          "straight": "13",
          "unit": "cm²",
          "areaFigure": {
            "type": "cap",
            "radius": "35",
            "straight": "13",
            "dimension": "radius"
          },
          "answer": "2835",
          "prompt": [
            "Find the shaded area. Use π ≈ 22/7.",
            "求陰影面積。用π ≈ 22/7。"
          ],
          "feedback": [
            "Rectangle = 70 × 13 = 910 cm². Semicircle ≈ 22/7 × 35 × 35 ÷ 2 = 1925 cm². Total ≈ 910 + 1925 = 2835 cm².",
            "長方形面積 ＝ 70 × 13 ＝ 910 平方厘米。半圓面積 ≈ 22/7 × 35 × 35 ÷ 2 ＝ 1925 平方厘米。總面積 ≈ 910 ＋ 1925 ＝ 2835 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-compositearea"
        },
        {
          "id": "p6-compositearea-difficult-3",
          "objective": "6M5.2",
          "type": "decimal",
          "hint": [
            "Mark the 18 cm by 14 cm rectangle. Can you put the two ends together?",
            "找出長闊為 18 厘米和 14 厘米的長方形。兩端拼起來是甚麼圖形？"
          ],
          "requiredReason": true,
          "reasonLabel": [
            "How did you check?",
            "你怎樣檢查？"
          ],
          "operation": "composite",
          "pi": "3.14",
          "radius": "9",
          "fraction": "1",
          "shape": "stadium",
          "straight": "14",
          "unit": "cm²",
          "areaFigure": {
            "type": "stadium",
            "radius": "9",
            "straight": "14",
            "dimension": "radius"
          },
          "answer": "506.34",
          "prompt": [
            "Find the shaded area. Use π ≈ 3.14.",
            "求陰影面積。用π ≈ 3.14。"
          ],
          "feedback": [
            "Rectangle = 18 × 14 = 252 cm². Both ends ≈ 3.14 × 9 × 9 = 254.34 cm². Total ≈ 252 + 254.34 = 506.34 cm².",
            "長方形面積 ＝ 18 × 14 ＝ 252 平方厘米。兩端合共面積 ≈ 3.14 × 9 × 9 ＝ 254.34 平方厘米。總面積 ≈ 252 ＋ 254.34 ＝ 506.34 平方厘米。"
          ],
          "estimate": true,
          "lesson": "p6-compositearea"
        }
      ]
    }
  ],
  "checks": [
    {
      "id": "p6-cacheck-1",
      "objective": "6M5.1",
      "type": "choice",
      "hint": [
        "Compare the numbers 23 and 24. Where is the area of the last piece?",
        "比較 23 和 24，最後一塊的面積在哪裏？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "reasoning",
      "prompt": [
        "A pupil cuts one circle into 24 parts and keeps only 23. Can the new outline justify the full-circle rule?",
        "把一圓分成24份，只用23份，新外形可解釋整圓公式嗎？"
      ],
      "answer": "no",
      "options": [
        [
          "other",
          [
            "Yes: there are many pieces",
            "可以，份數很多"
          ]
        ],
        [
          "no",
          [
            "No: one part is missing",
            "不能，缺了一份"
          ]
        ]
      ],
      "feedback": [
        "Only 23 of 24 parts remain. The missing part must be put back to represent the full circle.",
        "24 塊只剩 23 塊。必須補回欠缺的一塊才能代表整個圓。"
      ],
      "lesson": "p6-rearrangecircle"
    },
    {
      "id": "p6-cacheck-2",
      "objective": "6M5.1",
      "type": "choice",
      "hint": [
        "Check what happens to a single piece when you turn it without cutting it.",
        "只把一塊紙轉動，不再剪開，它的大小有甚麼改變？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "reasoning",
      "prompt": [
        "The same pieces are rotated before joining. No overlap or loss. Compare their total area with before.",
        "把同一組小塊旋轉後拼合，無重疊或遺失，比較前後總面積。"
      ],
      "answer": "equal",
      "options": [
        [
          "equal",
          [
            "Equal",
            "相等"
          ]
        ],
        [
          "other",
          [
            "Larger after rotation",
            "旋轉後較大"
          ]
        ]
      ],
      "feedback": [
        "A turn changes the direction of each piece. Nothing is lost or covered, so the areas before and after are equal.",
        "轉動只改變方向。沒有遺失或重疊，前後的總面積相等。"
      ],
      "lesson": "p6-rearrangecircle"
    },
    {
      "id": "p6-cacheck-3",
      "objective": "6M5.1",
      "type": "choice",
      "hint": [
        "Check whether the proposed expression has one length factor or two.",
        "檢查建議的乘式中，有一個還是兩個長度因數。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "reasoning",
      "prompt": [
        "A pupil uses π × r × 2 to cover a circular mat. What is missing?",
        "學生用π × r × 2求圓墊面積，哪裏有問題？"
      ],
      "answer": "radius",
      "options": [
        [
          "other",
          [
            "Nothing: 2 always means squared",
            "沒問題，2總是表示平方"
          ]
        ],
        [
          "radius",
          [
            "Area needs r × r",
            "面積需要r × r"
          ]
        ]
      ],
      "feedback": [
        "2πr measures the rim. For the mat, multiply πr by another radius to get πr².",
        "2πr 量度圓周。要算圓墊面積，應把 πr 再乘半徑，得到 πr²。"
      ],
      "lesson": "p6-arearule"
    },
    {
      "id": "p6-cacheck-4",
      "objective": "6M5.1",
      "type": "choice",
      "hint": [
        "Write a unit beside each of the two lengths before multiplying.",
        "相乘前，先在兩個長度旁各寫上單位。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "reasoning",
      "prompt": [
        "A rearrangement has base near half the rim and height near one radius. Which unit fits their product if lengths are in metres?",
        "重排後底約半個圓周，高約半徑，長度用米，兩者相乘用甚麼單位？"
      ],
      "answer": "m2",
      "options": [
        [
          "m2",
          [
            "m²",
            "平方米"
          ]
        ],
        [
          "other",
          [
            "m",
            "米"
          ]
        ]
      ],
      "feedback": [
        "Metres multiplied by metres give square metres. Use m² for the area.",
        "米乘米得到平方米，所以面積的單位是 m²。"
      ],
      "lesson": "p6-arearule"
    },
    {
      "id": "p6-cacheck-5",
      "objective": "6M5.2",
      "type": "decimal",
      "hint": [
        "The 84 cm line goes all the way across. Which length runs from the centre to the rim?",
        "84 厘米的線段橫跨整個圓。從圓心到圓周的一段有多長？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "circle",
      "pi": "22/7",
      "radius": "42",
      "fraction": "1",
      "shape": "circle",
      "straight": "15",
      "unit": "cm²",
      "areaFigure": {
        "type": "circle",
        "radius": "42",
        "straight": "15",
        "dimension": "diameter"
      },
      "answer": "5544",
      "prompt": [
        "Diameter 84 cm. Use π ≈ 22/7. Find the area.",
        "直徑84厘米。用π ≈ 22/7，求面積。"
      ],
      "feedback": [
        "Radius = 84 ÷ 2 = 42 cm. Area ≈ 22/7 × 42 × 42 = 5544 cm².",
        "半徑 ＝ 84 ÷ 2 ＝ 42 厘米。面積 ≈ 22/7 × 42 × 42 ＝ 5544 平方厘米。"
      ],
      "estimate": true,
      "lesson": "p6-radiusarea"
    },
    {
      "id": "p6-cacheck-6",
      "objective": "6M5.2",
      "type": "decimal",
      "hint": [
        "The 11 cm length starts at the centre. Use it as both sides of the radius square.",
        "11 厘米是由圓心量起的長度。想想以這個長度為邊長的正方形。"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "circle",
      "pi": "3.14",
      "radius": "11",
      "fraction": "1",
      "shape": "circle",
      "straight": "16",
      "unit": "cm²",
      "areaFigure": {
        "type": "circle",
        "radius": "11",
        "straight": "16",
        "dimension": "radius"
      },
      "answer": "379.94",
      "prompt": [
        "Radius 11 cm. Use π ≈ 3.14. Find the area.",
        "半徑11厘米。用π ≈ 3.14，求面積。"
      ],
      "feedback": [
        "The given 11 cm is already the radius. Area ≈ 3.14 × 11 × 11 = 379.94 cm².",
        "已知的 11 厘米就是半徑。面積 ≈ 3.14 × 11 × 11 ＝ 379.94 平方厘米。"
      ],
      "estimate": true,
      "lesson": "p6-radiusarea"
    },
    {
      "id": "p6-cacheck-7",
      "objective": "6M5.2",
      "type": "decimal",
      "hint": [
        "Imagine the full disc of radius 42 cm. Count how many of its four equal quarters you need.",
        "想像半徑 42 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "part",
      "pi": "22/7",
      "radius": "42",
      "fraction": "3/4",
      "shape": "threequarter",
      "straight": "15",
      "unit": "cm²",
      "areaFigure": {
        "type": "threequarter",
        "radius": "42",
        "straight": "15",
        "dimension": "radius"
      },
      "answer": "4158",
      "prompt": [
        "Find the three-quarter-circle area. Use π ≈ 22/7.",
        "求四分之三圓的面積。用π ≈ 22/7。"
      ],
      "feedback": [
        "Full area ≈ 22/7 × 42 × 42 = 5544 cm². Take 3 of 4 equal parts. 5544 ÷ 4 × 3 = 4158 cm².",
        "整個圓的面積 ≈ 22/7 × 42 × 42 ＝ 5544 平方厘米。四等份中取 3 份，5544 ÷ 4 × 3 ＝ 4158 平方厘米。"
      ],
      "lesson": "p6-fractionarea"
    },
    {
      "id": "p6-cacheck-8",
      "objective": "6M5.2",
      "type": "decimal",
      "hint": [
        "Imagine the full disc of radius 11 cm. Count how many of its four equal quarters you need.",
        "想像半徑 11 厘米的整個圓。把圓平分成四份後，需要其中多少份？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "part",
      "pi": "3.14",
      "radius": "11",
      "fraction": "1/2",
      "shape": "half",
      "straight": "16",
      "unit": "cm²",
      "areaFigure": {
        "type": "half",
        "radius": "11",
        "straight": "16",
        "dimension": "radius"
      },
      "answer": "189.97",
      "prompt": [
        "Find the semicircle area. Use π ≈ 3.14.",
        "求半圓的面積。用π ≈ 3.14。"
      ],
      "feedback": [
        "Full area ≈ 3.14 × 11 × 11 = 379.94 cm². Take 2 of 4 equal parts. 379.94 ÷ 4 × 2 = 189.97 cm².",
        "整個圓的面積 ≈ 3.14 × 11 × 11 ＝ 379.94 平方厘米。四等份中取 2 份，379.94 ÷ 4 × 2 ＝ 189.97 平方厘米。"
      ],
      "lesson": "p6-fractionarea"
    },
    {
      "id": "p6-cacheck-9",
      "objective": "6M5.2",
      "type": "decimal",
      "hint": [
        "The 84 cm diameter is also one side of the square. Which region is left white?",
        "84 厘米的直徑也是正方形的邊長。哪一部分沒有陰影？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "composite",
      "pi": "22/7",
      "radius": "42",
      "fraction": "1",
      "shape": "cutout",
      "straight": "15",
      "unit": "cm²",
      "areaFigure": {
        "type": "cutout",
        "radius": "42",
        "straight": "15",
        "dimension": "radius"
      },
      "answer": "1512",
      "prompt": [
        "Find the shaded area. Use π ≈ 22/7.",
        "求陰影面積。用π ≈ 22/7。"
      ],
      "feedback": [
        "Square = 84 × 84 = 7056 cm². Disc ≈ 22/7 × 42 × 42 = 5544 cm². Corners ≈ 7056 − 5544 = 1512 cm².",
        "正方形面積 ＝ 84 × 84 ＝ 7056 平方厘米。圓面積 ≈ 22/7 × 42 × 42 ＝ 5544 平方厘米。四角合共 ≈ 7056 − 5544 ＝ 1512 平方厘米。"
      ],
      "estimate": true,
      "lesson": "p6-compositearea"
    },
    {
      "id": "p6-cacheck-10",
      "objective": "6M5.2",
      "type": "decimal",
      "hint": [
        "Mark the 22 cm by 16 cm rectangle. Which part of a circle sits above it?",
        "找出長闊為 22 厘米和 16 厘米的長方形。上面是哪一部分的圓？"
      ],
      "requiredReason": true,
      "reasonLabel": [
        "How did you check?",
        "你怎樣檢查？"
      ],
      "operation": "composite",
      "pi": "3.14",
      "radius": "11",
      "fraction": "1/2",
      "shape": "cap",
      "straight": "16",
      "unit": "cm²",
      "areaFigure": {
        "type": "cap",
        "radius": "11",
        "straight": "16",
        "dimension": "radius"
      },
      "answer": "541.97",
      "prompt": [
        "Find the shaded area. Use π ≈ 3.14.",
        "求陰影面積。用π ≈ 3.14。"
      ],
      "feedback": [
        "Rectangle = 22 × 16 = 352 cm². Semicircle ≈ 3.14 × 11 × 11 ÷ 2 = 189.97 cm². Total ≈ 352 + 189.97 = 541.97 cm².",
        "長方形面積 ＝ 22 × 16 ＝ 352 平方厘米。半圓面積 ≈ 3.14 × 11 × 11 ÷ 2 ＝ 189.97 平方厘米。總面積 ≈ 352 ＋ 189.97 ＝ 541.97 平方厘米。"
      ],
      "estimate": true,
      "lesson": "p6-compositearea"
    }
  ]
};
