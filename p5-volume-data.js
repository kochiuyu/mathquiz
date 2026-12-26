(()=>{const d={
  "path": "volume",
  "title": [
    "Build and measure volume",
    "砌出和量度體積"
  ],
  "lessons": [
    {
      "id": "p5-occupied",
      "title": [
        "Space occupied",
        "佔據的空間"
      ],
      "teach": [
        [
          "Volume is the space a solid occupies.",
          "體積是立體佔據的空間。"
        ]
      ],
      "practical": [
        "Hold a solid block and trace one face. Explain the difference between its occupied space and the flat face. Reshape clay without adding or losing any.",
        "拿起實心方塊，描畫一個面，分辨所佔空間和平面。把泥膠改形，不增加或減少材料。"
      ],
      "model": 0,
      "together": [
        {
          "type": "choice",
          "prompt": [
            "What does a solid’s volume describe?",
            "立體的體積表示甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "The space it occupies",
                "它佔據的空間"
              ]
            ],
            [
              "1",
              [
                "Its weight",
                "它的重量"
              ]
            ],
            [
              "2",
              [
                "The area of its outside",
                "它外面的面積"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "Each cube fills a small part of the block. Together they measure all the space the block occupies, including its interior.",
            "每個小正方體佔去一小部分空間，合起來就量出整個木塊所佔的空間，包括內部。"
          ],
          "hint": [
            "Imagine filling the block with tiny cubes. What would counting them tell you?",
            "想像把小正方體填滿整個木塊。數出它們的數量可以知道甚麼？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              2,
              2,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "meaning",
          "id": "p5-occupied-together-1",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        },
        {
          "type": "choice",
          "prompt": [
            "The same clay is reshaped. None is added or lost. What happens to its volume?",
            "同一塊泥膠改變形狀，沒有增加或減少，體積怎樣？"
          ],
          "options": [
            [
              "0",
              [
                "Always increases",
                "一定增加"
              ]
            ],
            [
              "1",
              [
                "Stays the same",
                "保持不變"
              ]
            ],
            [
              "2",
              [
                "Becomes zero",
                "變成零"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "Flattening makes the clay thinner but spreads it wider. With no clay added or lost and no air pockets, its volume stays the same.",
            "壓扁後泥膠變薄，但攤得更開。泥膠沒有增減，也沒有空隙，體積不變。"
          ],
          "hint": [
            "Picture rolling the clay back into its original shape. Would you need extra clay?",
            "想像把泥膠搓回原狀，需要多加泥膠嗎？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                4,
                1,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                2,
                2,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "conserve",
          "id": "p5-occupied-together-2",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        }
      ],
      "easy": [
        {
          "type": "choice",
          "prompt": [
            "Which is a volume measurement?",
            "哪項是量度體積？"
          ],
          "options": [
            [
              "0",
              [
                "How heavy a block is",
                "方塊有多重"
              ]
            ],
            [
              "1",
              [
                "How much space a block occupies",
                "方塊佔據多少空間"
              ]
            ],
            [
              "2",
              [
                "How long one edge is",
                "一條棱有多長"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "A ruler along one edge gives length. A balance compares mass. Counting equal cubes measures the space occupied, which is volume.",
            "用尺量一條棱得出長度，天平可比較質量。數出填滿木塊的單位正方體，量得所佔的空間，就是體積。"
          ],
          "hint": [
            "Would you use a balance, a ruler along one edge, or cubes to fill the block?",
            "想想應該用天平、用尺量一條棱，還是用小正方體填滿木塊？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              3,
              2,
              1
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "meaning",
          "id": "p5-occupied-easy-1",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Which object occupies three-dimensional space?",
            "哪個物件佔據立體空間？"
          ],
          "options": [
            [
              "0",
              [
                "A solid wooden block",
                "實心木塊"
              ]
            ],
            [
              "1",
              [
                "Only its outline in a drawing",
                "只是在圖上的輪廓"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "The block extends backwards as well as across and up. A drawn outline marks a flat boundary and has no depth of its own.",
            "木塊除了有長和高，還向後伸展。圖上的輪廓只標出平面邊界，本身沒有厚度。"
          ],
          "hint": [
            "Imagine picking up the block and turning it. What would you see behind its front face?",
            "想像拿起木塊轉一轉。正面後方還有甚麼？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              2,
              1,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "meaning",
          "id": "p5-occupied-easy-2",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Two equal solid blocks use the same material. One is turned. Compare their volumes.",
            "兩個相同實心方塊，其中一個轉了方向，比較體積。"
          ],
          "options": [
            [
              "0",
              [
                "The turned block is larger",
                "轉向後較大"
              ]
            ],
            [
              "1",
              [
                "They are equal",
                "體積相同"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "Turning swaps which dimension looks vertical. The same cubes still fill the block, so both volumes are equal.",
            "轉動後，朝上的方向改變了。填滿木塊所需的單位正方體數目不變，所以體積相等。"
          ],
          "hint": [
            "Turn a book onto its side. What happens to the material inside it?",
            "把書側放，書裏面的材料有甚麼改變？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                3,
                1,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                2,
                1,
                3
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "conserve",
          "id": "p5-occupied-easy-3",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        }
      ],
      "normal": [
        {
          "type": "choice",
          "prompt": [
            "A block’s top is painted. Which measurement describes only that flat top?",
            "在方塊頂面塗色，只量度這平面要用甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "Area",
                "面積"
              ]
            ],
            [
              "1",
              [
                "Volume",
                "體積"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "The paint covers one flat face. Count unit squares on that face to find its area. Cubes would measure the whole block.",
            "只在一個平面上塗色。用單位正方形鋪滿這個面就可量出面積。量整個木塊的體積才用正方體。"
          ],
          "hint": [
            "Would a single layer of square stickers cover the painted part?",
            "用一層正方形貼紙能蓋滿塗色部分嗎？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              3,
              2,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "areaVolume",
          "id": "p5-occupied-normal-1",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        },
        {
          "type": "choice",
          "prompt": [
            "A filled block is made from small cubes. Which cubes contribute to its volume?",
            "實心立體由小方塊砌成，哪些方塊佔有體積？"
          ],
          "options": [
            [
              "0",
              [
                "Only the cubes we can see",
                "只有看得見的方塊"
              ]
            ],
            [
              "1",
              [
                "All cubes, including hidden ones",
                "所有方塊，包括看不見的"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "A 3 × 3 × 3 block has 3 layers of 9 cubes. The centre cube takes up space too, so all 27 cubes count.",
            "3 × 3 × 3的方塊有3層，每層9個。正中央的一個也佔空間，所以27個都要計算。"
          ],
          "hint": [
            "Imagine lifting off the top layer. What becomes visible?",
            "想像揭開最上層，會看見甚麼？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              3,
              3,
              3
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "hidden",
          "id": "p5-occupied-normal-2",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Eight equal cubes are rearranged without gaps or overlap. Compare the total volume.",
            "八個相同小方塊重新拼砌，沒有空隙或重疊，比較總體積。"
          ],
          "options": [
            [
              "0",
              [
                "Unchanged",
                "不變"
              ]
            ],
            [
              "1",
              [
                "Depends only on the height",
                "只由高度決定"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "Each arrangement uses 8 equal cubes. Their positions change, but their combined volume is still 8 cube units.",
            "兩種排法都用8個相同的方塊。位置改變了，總體積仍是8個方塊的體積。"
          ],
          "hint": [
            "Compare one layer of eight cubes with two layers of four.",
            "比較排成一層的8個方塊和排成兩層、每層4個的方塊。"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                4,
                2,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                2,
                2,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "conserve",
          "id": "p5-occupied-normal-3",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        }
      ],
      "difficult": [
        {
          "type": "choice",
          "prompt": [
            "Does a taller solid always have greater volume?",
            "較高的立體，體積一定較大嗎？"
          ],
          "options": [
            [
              "0",
              [
                "Yes",
                "是"
              ]
            ],
            [
              "1",
              [
                "No; width and depth also matter",
                "不是，也要看闊度和深度"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "A tower of 4 single cubes is taller than a single 3 × 3 layer. Yet 4 is less than 9, so height alone cannot decide volume.",
            "把4個方塊直疊，比只有一層的3 × 3平台高。但4小於9，可見單看高度不能判斷體積。"
          ],
          "hint": [
            "Compare a tall thin tower with a low wide platform. Count each layer.",
            "比較幼高的塔和矮闊的平台。試數一數每層的方塊。"
          ],
          "requiredReason": true,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                1,
                1,
                4
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                3,
                3,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "notHeight",
          "id": "p5-occupied-difficult-1",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        },
        {
          "type": "choice",
          "prompt": [
            "A solid cube is cut into pieces and all pieces are kept. What stays unchanged?",
            "實心正方體被切開，所有部分都保留，甚麼保持不變？"
          ],
          "options": [
            [
              "0",
              [
                "Total volume of the pieces",
                "各部分的總體積"
              ]
            ],
            [
              "1",
              [
                "Number of pieces",
                "部分的數量"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "Every piece fills its original place. The number of pieces changes, but their volumes add up to the original volume.",
            "每件都能填回原位。件數改變了，但各件的體積之和仍等於原來的體積。"
          ],
          "hint": [
            "Fit the pieces back together. What would fill the original cube?",
            "把各件拼回去，甚麼可以剛好填滿原來的正方體？"
          ],
          "requiredReason": true,
          "figure": {
            "kind": "block",
            "size": [
              3,
              3,
              3
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "conserve",
          "id": "p5-occupied-difficult-2",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        },
        {
          "type": "choice",
          "prompt": [
            "Which statement separates volume from capacity?",
            "哪句正確分辨體積和容量？"
          ],
          "options": [
            [
              "0",
              [
                "Volume is occupied space; capacity is what a container can hold",
                "體積是佔據的空間，容量是容器可盛載的量"
              ]
            ],
            [
              "1",
              [
                "They always mean the same thing",
                "兩者一定相同"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "The glass itself occupies space and has volume. The amount the jar can hold depends on the space inside its walls. That is its capacity.",
            "玻璃本身佔有空間，有體積。瓶能盛多少水，取決於瓶內的空間，這就是它的容量。"
          ],
          "hint": [
            "Picture a thick glass jar. Which space can you fill with water?",
            "想像一個厚玻璃瓶。哪部分可以注滿水？"
          ],
          "requiredReason": true,
          "rule": "capacity",
          "id": "p5-occupied-difficult-3",
          "lesson": "p5-occupied",
          "objective": "5M2.1"
        }
      ]
    },
    {
      "id": "p5-comparevolume",
      "title": [
        "Compare volumes",
        "比較體積"
      ],
      "teach": [
        [
          "Use the same unit and scale. Height alone is not enough.",
          "用相同單位及比例，只看高度並不足夠。"
        ]
      ],
      "practical": [
        "Compare two very different solids first. Then build a tall thin solid and a low wide one from equal cubes; check your first judgement.",
        "先比較體積明顯不同的立體，再用相同小方塊砌高而窄、低而闊的立體，檢查最初判斷。"
      ],
      "model": 1,
      "together": [
        {
          "type": "choice",
          "prompt": [
            "Which filled solid has the greater volume?",
            "哪個實心立體的體積較大？"
          ],
          "options": [
            [
              "0",
              [
                "A",
                "A"
              ]
            ],
            [
              "1",
              [
                "B",
                "B"
              ]
            ],
            [
              "2",
              [
                "Same volume",
                "體積相同"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "A = 2 × 2 × 2 = 8 cm³, B = 3 × 3 × 3 = 27 cm³. B occupies more space.",
            "A = 2 × 2 × 2 = 8 cm³, B = 3 × 3 × 3 = 27 cm³.B體積較大。"
          ],
          "hint": [
            "Compare a layer of 2 × 2 in A with 3 × 3 in B. How many layers does each have?",
            "A每層有2 × 2個，B每層有3 × 3個。各有多少層？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                2,
                2,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                3,
                3,
                3
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "compare",
          "id": "p5-comparevolume-together-1",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2"
        },
        {
          "type": "choice",
          "prompt": [
            "Which filled solid has the greater volume?",
            "哪個實心立體的體積較大？"
          ],
          "options": [
            [
              "0",
              [
                "A",
                "A"
              ]
            ],
            [
              "1",
              [
                "B",
                "B"
              ]
            ],
            [
              "2",
              [
                "Same volume",
                "體積相同"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "A = 4 × 2 × 1 = 8 cm³, B = 2 × 2 × 2 = 8 cm³. The volumes are equal.",
            "A = 4 × 2 × 1 = 8 cm³, B = 2 × 2 × 2 = 8 cm³.兩者體積相等。"
          ],
          "hint": [
            "Compare a layer of 4 × 2 in A with 2 × 2 in B. How many layers does each have?",
            "A每層有4 × 2個，B每層有2 × 2個。各有多少層？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                4,
                2,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                2,
                2,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "compare",
          "id": "p5-comparevolume-together-2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2"
        }
      ],
      "easy": [
        {
          "type": "choice",
          "prompt": [
            "Which filled solid has the greater volume?",
            "哪個實心立體的體積較大？"
          ],
          "options": [
            [
              "0",
              [
                "A",
                "A"
              ]
            ],
            [
              "1",
              [
                "B",
                "B"
              ]
            ],
            [
              "2",
              [
                "Same volume",
                "體積相同"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "A = 3 × 2 × 2 = 12 cm³, B = 1 × 1 × 1 = 1 cm³. A occupies more space.",
            "A = 3 × 2 × 2 = 12 cm³, B = 1 × 1 × 1 = 1 cm³.A體積較大。"
          ],
          "hint": [
            "Compare a layer of 3 × 2 in A with 1 × 1 in B. How many layers does each have?",
            "A每層有3 × 2個，B每層有1 × 1個。各有多少層？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                3,
                2,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                1,
                1,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "compare",
          "id": "p5-comparevolume-easy-1",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2"
        },
        {
          "type": "choice",
          "prompt": [
            "Which filled solid has the greater volume?",
            "哪個實心立體的體積較大？"
          ],
          "options": [
            [
              "0",
              [
                "A",
                "A"
              ]
            ],
            [
              "1",
              [
                "B",
                "B"
              ]
            ],
            [
              "2",
              [
                "Same volume",
                "體積相同"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "A = 1 × 2 × 2 = 4 cm³, B = 2 × 2 × 3 = 12 cm³. B occupies more space.",
            "A = 1 × 2 × 2 = 4 cm³, B = 2 × 2 × 3 = 12 cm³.B體積較大。"
          ],
          "hint": [
            "Compare a layer of 1 × 2 in A with 2 × 2 in B. How many layers does each have?",
            "A每層有1 × 2個，B每層有2 × 2個。各有多少層？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                1,
                2,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                2,
                2,
                3
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "compare",
          "id": "p5-comparevolume-easy-2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2"
        },
        {
          "type": "choice",
          "prompt": [
            "Which filled solid has the greater volume?",
            "哪個實心立體的體積較大？"
          ],
          "options": [
            [
              "0",
              [
                "A",
                "A"
              ]
            ],
            [
              "1",
              [
                "B",
                "B"
              ]
            ],
            [
              "2",
              [
                "Same volume",
                "體積相同"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "A = 4 × 1 × 1 = 4 cm³, B = 2 × 2 × 1 = 4 cm³. The volumes are equal.",
            "A = 4 × 1 × 1 = 4 cm³, B = 2 × 2 × 1 = 4 cm³.兩者體積相等。"
          ],
          "hint": [
            "Compare a layer of 4 × 1 in A with 2 × 2 in B. How many layers does each have?",
            "A每層有4 × 1個，B每層有2 × 2個。各有多少層？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                4,
                1,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                2,
                2,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "rule": "compare",
          "id": "p5-comparevolume-easy-3",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "How many more unit cubes does B contain than A?",
            "B比A多多少個單位方塊？"
          ],
          "answer": "1",
          "feedback": [
            "A: 1 × 1 × 5 = 5. B: 3 × 2 × 1 = 6. 6 − 5 = 1. The taller solid has fewer cubes.",
            "A: 1 × 1 × 5 = 5. B: 3 × 2 × 1 = 6. 6 − 5 = 1。較高的立體反而有較少方塊。"
          ],
          "hint": [
            "Count B in rows and A in layers. Which total do you subtract?",
            "按行數B，按層數A。要減去哪一個總數？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                1,
                1,
                5
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                3,
                2,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "id": "p5-comparevolume-normal-1-v2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2",
          "estimate": false
        },
        {
          "type": "number",
          "prompt": [
            "How many cubes must you add to B to match A in volume?",
            "B要加多少個單位方塊，體積才和A相同？"
          ],
          "answer": "4",
          "feedback": [
            "A: 4 × 2 × 2 = 16. B: 2 × 3 × 2 = 12. A has 16 cubes and B has 12. The gap is 4.",
            "A: 4 × 2 × 2 = 16. B: 2 × 3 × 2 = 12. A有16個，B有12個，相差4個。"
          ],
          "hint": [
            "Imagine filling the gap between the two totals with spare cubes.",
            "想像用備用方塊補足兩個總數的差距。"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                4,
                2,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                2,
                3,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "id": "p5-comparevolume-normal-2-v2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2",
          "estimate": false
        },
        {
          "type": "number",
          "prompt": [
            "Build both solids at once. How many cubes do you need in all?",
            "同時砌出兩個立體，共需要多少個單位方塊？"
          ],
          "answer": "18",
          "feedback": [
            "A: 3 × 3 × 1 = 9. B: 3 × 1 × 3 = 9. A has 9 cubes in one layer. B has 3 layers of 3. Together they need 18.",
            "A: 3 × 3 × 1 = 9. B: 3 × 1 × 3 = 9. A有一層9個，B有3層，每層3個，共需18個。"
          ],
          "hint": [
            "Can a cube in A also be used in B at the same time?",
            "同一個方塊能同時放在A和B嗎？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                3,
                3,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                3,
                1,
                3
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "id": "p5-comparevolume-normal-3-v2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2",
          "estimate": false
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "A is taller. Move cubes from B to A until their volumes match. How many cubes must move?",
            "A較高。從B移多少個單位方塊到A，兩者體積才相等？"
          ],
          "answer": "2",
          "feedback": [
            "A: 1 × 2 × 4 = 8. B: 4 × 3 × 1 = 12. A has 8 and B has 12. Moving 2 gives 10 each. Each move closes the gap by 2.",
            "A: 1 × 2 × 4 = 8. B: 4 × 3 × 1 = 12. A有8個，B有12個。每移1個，相差便少2個。移2個後各有10個。"
          ],
          "hint": [
            "Move just one cube. What happens to each total and to the gap?",
            "先移一個方塊，兩邊的數量和相差的數目各有甚麼變化？"
          ],
          "requiredReason": true,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                1,
                2,
                4
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                4,
                3,
                1
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "id": "p5-comparevolume-difficult-1-v2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2",
          "estimate": false,
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        },
        {
          "type": "number",
          "prompt": [
            "Add a full layer to B on its 4 × 2 base. By how many cubes will B then exceed A?",
            "在B的4 × 2底面上方加滿一層。這時B比A多多少個單位方塊？"
          ],
          "answer": "6",
          "feedback": [
            "A: 3 × 2 × 3 = 18. B: 4 × 2 × 2 = 16. B grows from 16 to 24. A has 18, so the difference is 6.",
            "A: 3 × 2 × 3 = 18. B: 4 × 2 × 2 = 16. B由16個增至24個。A有18個，相差6個。"
          ],
          "hint": [
            "How many cubes cover the 4 × 2 base once? Update B before comparing.",
            "鋪滿4 × 2的底面一層要多少個？先更新B的數量再比較。"
          ],
          "requiredReason": true,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                3,
                2,
                3
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                4,
                2,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "id": "p5-comparevolume-difficult-2-v2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2",
          "estimate": false,
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        },
        {
          "type": "number",
          "prompt": [
            "Kai thinks building B needs extra cubes because its base is larger. Rebuild A as B. How many extra cubes are needed?",
            "小啟說B的底面較大，要多用方塊。把A改砌成B，要額外加多少個單位方塊？"
          ],
          "answer": "0",
          "feedback": [
            "A: 2 × 3 × 4 = 24. B: 4 × 3 × 2 = 24. A has 4 layers of 6. B has 2 layers of 12. Both use 24 cubes.",
            "A: 2 × 3 × 4 = 24. B: 4 × 3 × 2 = 24. A有4層，每層6個。B有2層，每層12個。兩者各用24個。"
          ],
          "hint": [
            "Compare both the number per layer and the number of layers.",
            "每層的數量和層數都要比較。"
          ],
          "requiredReason": true,
          "figure": {
            "kind": "pair",
            "a": {
              "kind": "block",
              "size": [
                2,
                3,
                4
              ],
              "unit": "cm",
              "grid": true
            },
            "b": {
              "kind": "block",
              "size": [
                4,
                3,
                2
              ],
              "unit": "cm",
              "grid": true
            },
            "unit": "cm"
          },
          "id": "p5-comparevolume-difficult-3-v2",
          "lesson": "p5-comparevolume",
          "objective": "5M2.2",
          "estimate": false,
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        }
      ]
    },
    {
      "id": "p5-unitcube",
      "title": [
        "Build cubic centimetres",
        "砌出立方厘米"
      ],
      "teach": [
        [
          "A cube with every edge 1 cm occupies 1 cm³.",
          "每條棱長1厘米的正方體，體積是1 cm³。"
        ]
      ],
      "practical": [
        "Measure the edges of a real 1 cm cube. Pack two small solids with these cubes, without gaps, and record both measured volumes.",
        "量度真正1厘米小方塊的棱。用它們無空隙地砌兩個小立體，記錄兩個量度結果。"
      ],
      "model": 2,
      "together": [
        {
          "type": "choice",
          "prompt": [
            "A cube has every edge 1 cm. What is its volume unit?",
            "正方體每條棱長1厘米，它的體積單位是甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "cm",
                "cm"
              ]
            ],
            [
              "1",
              [
                "cm²",
                "cm²"
              ]
            ],
            [
              "2",
              [
                "cm³",
                "cm³"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "The base covers 1 cm². Extend it upwards by 1 cm to mark 1 cm × 1 cm × 1 cm = 1 cm³.",
            "底面面積是1 cm²。向上伸展1 cm，圍出的空間是1 cm × 1 cm × 1 cm = 1 cm³。"
          ],
          "hint": [
            "Picture one edge of length 1 cm. Trace the other two directions from the same corner. How many lengths are multiplied?",
            "從同一頂點沿三個方向摸一摸，每條棱長1 cm。要把多少個長度相乘？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "cubicUnit",
          "id": "p5-unitcube-together-1",
          "lesson": "p5-unitcube",
          "objective": "5M2.3"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "4",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              2,
              2,
              1
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 2 cubes, including any hidden ones. That gives 2 × 2 = 4 cubes per layer. The volume is 4 × 1 = 4 cm³.",
            "每層有2行，每行2個，看不見的也要數。每層有2 × 2 = 4個，體積是4 × 1 = 4 cm³。"
          ],
          "hint": [
            "Trace a row of 2 cubes. How many rows cover the base? Check whether another layer sits above it.",
            "沿一行數出2個方塊。底面共有多少行？上面還有另一層嗎？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-unitcube-together-2",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        }
      ],
      "easy": [
        {
          "type": "choice",
          "prompt": [
            "Which unit measures the volume of a cube with edges of 1 cm?",
            "邊長1厘米的正方體內的空間，用哪個單位表示？"
          ],
          "options": [
            [
              "0",
              [
                "cm",
                "cm"
              ]
            ],
            [
              "1",
              [
                "cm²",
                "cm²"
              ]
            ],
            [
              "2",
              [
                "cm³",
                "cm³"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "The base covers 1 cm². Extend it upwards by 1 cm to mark 1 cm × 1 cm × 1 cm = 1 cm³.",
            "底面面積是1 cm²。向上伸展1 cm，圍出的空間是1 cm × 1 cm × 1 cm = 1 cm³。"
          ],
          "hint": [
            "Picture one edge of length 1 cm. Trace the other two directions from the same corner. How many lengths are multiplied?",
            "從同一頂點沿三個方向摸一摸，每條棱長1 cm。要把多少個長度相乘？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "cubicUnit",
          "id": "p5-unitcube-easy-1",
          "lesson": "p5-unitcube",
          "objective": "5M2.3"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "3",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              1,
              1
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has one row of 3 cubes, including any hidden ones. That gives 3 × 1 = 3 cubes per layer. The volume is 3 × 1 = 3 cm³.",
            "每層有1行，每行3個，看不見的也要數。每層有3 × 1 = 3個，體積是3 × 1 = 3 cm³。"
          ],
          "hint": [
            "Trace a row of 3 cubes. How many rows cover the base? Check whether another layer sits above it.",
            "沿一行數出3個方塊。底面共有多少行？上面還有另一層嗎？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-unitcube-easy-2",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "6",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              2,
              3,
              1
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 3 rows of 2 cubes, including any hidden ones. That gives 2 × 3 = 6 cubes per layer. The volume is 6 × 1 = 6 cm³.",
            "每層有3行，每行2個，看不見的也要數。每層有2 × 3 = 6個，體積是6 × 1 = 6 cm³。"
          ],
          "hint": [
            "Trace a row of 2 cubes. How many rows cover the base? Check whether another layer sits above it.",
            "沿一行數出2個方塊。底面共有多少行？上面還有另一層嗎？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-unitcube-easy-3",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "8",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              2,
              2,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 2 cubes, including any hidden ones. That gives 2 × 2 = 4 cubes per layer. The volume is 4 × 2 = 8 cm³.",
            "每層有2行，每行2個，看不見的也要數。每層有2 × 2 = 4個，體積是4 × 2 = 8 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 2 × 2 base. How many such layers fill the block?",
            "在2 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-unitcube-normal-1",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "12",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              2,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 3 cubes, including any hidden ones. That gives 3 × 2 = 6 cubes per layer. The volume is 6 × 2 = 12 cm³.",
            "每層有2行，每行3個，看不見的也要數。每層有3 × 2 = 6個，體積是6 × 2 = 12 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 3 × 2 base. How many such layers fill the block?",
            "在3 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-unitcube-normal-2",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        },
        {
          "type": "choice",
          "prompt": [
            "Choose the volume unit for this cube with 1 cm edges.",
            "選出這個每條棱長1厘米的正方體的體積單位。"
          ],
          "options": [
            [
              "0",
              [
                "cm",
                "cm"
              ]
            ],
            [
              "1",
              [
                "cm²",
                "cm²"
              ]
            ],
            [
              "2",
              [
                "cm³",
                "cm³"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "The base covers 1 cm². Extend it upwards by 1 cm to mark 1 cm × 1 cm × 1 cm = 1 cm³.",
            "底面面積是1 cm²。向上伸展1 cm，圍出的空間是1 cm × 1 cm × 1 cm = 1 cm³。"
          ],
          "hint": [
            "Picture one edge of length 1 cm. Trace the other two directions from the same corner. How many lengths are multiplied?",
            "從同一頂點沿三個方向摸一摸，每條棱長1 cm。要把多少個長度相乘？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "cm",
            "grid": true
          },
          "rule": "cubicUnit",
          "id": "p5-unitcube-normal-3",
          "lesson": "p5-unitcube",
          "objective": "5M2.3"
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "16",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              4,
              2,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 4 cubes, including any hidden ones. That gives 4 × 2 = 8 cubes per layer. The volume is 8 × 2 = 16 cm³.",
            "每層有2行，每行4個，看不見的也要數。每層有4 × 2 = 8個，體積是8 × 2 = 16 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 4 × 2 base. How many such layers fill the block?",
            "在4 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-unitcube-difficult-1",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "8",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  3,
                  2,
                  1
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  1,
                  2,
                  1
                ],
                "at": [
                  0,
                  0,
                  1
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "3 × 2 × 1 = 6 cm³. 1 × 2 × 1 = 2 cm³. Add the separate parts: 6 + 2 = 8 cm³. Check from the bottom up: 6 + 2 = 8 unit cubes.",
            "3 × 2 × 1 = 6 cm³。 1 × 2 × 1 = 2 cm³。把兩部分相加：6 + 2 = 8 cm³。從下而上逐層驗算：6 + 2 = 8個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 3 × 2 × 1 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數3 × 2 × 1的部分，還有哪些方塊未數？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-unitcube-difficult-2",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "18",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              3,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 3 rows of 3 cubes, including any hidden ones. That gives 3 × 3 = 9 cubes per layer. The volume is 9 × 2 = 18 cm³.",
            "每層有3行，每行3個，看不見的也要數。每層有3 × 3 = 9個，體積是9 × 2 = 18 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 3 × 3 base. How many such layers fill the block?",
            "在3 × 3的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-unitcube-difficult-3",
          "lesson": "p5-unitcube",
          "objective": "5M2.4"
        }
      ]
    },
    {
      "id": "p5-hiddenlayers",
      "title": [
        "Count hidden cubes and layers",
        "數隱藏方塊及分層"
      ],
      "teach": [
        [
          "Count every layer, including cubes you cannot see.",
          "每一層都要數，包括看不見的方塊。"
        ]
      ],
      "practical": [
        "After measuring examples, estimate a new solid. Keep the estimate first, then dismantle its layers and count every cube. Record hidden cubes and any help.",
        "量度過例子後，先估算另一立體並記錄，再逐層拆開數齊方塊，記錄隱藏方塊及協助。"
      ],
      "model": 3,
      "together": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "12",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              2,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 3 cubes, including any hidden ones. That gives 3 × 2 = 6 cubes per layer. The volume is 6 × 2 = 12 cm³.",
            "每層有2行，每行3個，看不見的也要數。每層有3 × 2 = 6個，體積是6 × 2 = 12 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 3 × 2 base. How many such layers fill the block?",
            "在3 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-together-1",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "10",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  3,
                  2,
                  1
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  2,
                  2,
                  1
                ],
                "at": [
                  0,
                  0,
                  1
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "3 × 2 × 1 = 6 cm³. 2 × 2 × 1 = 4 cm³. Add the separate parts: 6 + 4 = 10 cm³. Check from the bottom up: 6 + 4 = 10 unit cubes.",
            "3 × 2 × 1 = 6 cm³。 2 × 2 × 1 = 4 cm³。把兩部分相加：6 + 4 = 10 cm³。從下而上逐層驗算：6 + 4 = 10個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 3 × 2 × 1 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數3 × 2 × 1的部分，還有哪些方塊未數？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-together-2",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        }
      ],
      "easy": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "16",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              4,
              2,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 4 cubes, including any hidden ones. That gives 4 × 2 = 8 cubes per layer. The volume is 8 × 2 = 16 cm³.",
            "每層有2行，每行4個，看不見的也要數。每層有4 × 2 = 8個，體積是8 × 2 = 16 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 4 × 2 base. How many such layers fill the block?",
            "在4 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-easy-1",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "18",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              2,
              3,
              3
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 3 rows of 2 cubes, including any hidden ones. That gives 2 × 3 = 6 cubes per layer. The volume is 6 × 3 = 18 cm³.",
            "每層有3行，每行2個，看不見的也要數。每層有2 × 3 = 6個，體積是6 × 3 = 18 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 2 × 3 base. How many such layers fill the block?",
            "在2 × 3的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-easy-2",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "18",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              3,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 3 rows of 3 cubes, including any hidden ones. That gives 3 × 3 = 9 cubes per layer. The volume is 9 × 2 = 18 cm³.",
            "每層有3行，每行3個，看不見的也要數。每層有3 × 3 = 9個，體積是9 × 2 = 18 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 3 × 3 base. How many such layers fill the block?",
            "在3 × 3的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-easy-3",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "36",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              4,
              3,
              3
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 3 rows of 4 cubes, including any hidden ones. That gives 4 × 3 = 12 cubes per layer. The volume is 12 × 3 = 36 cm³.",
            "每層有3行，每行4個，看不見的也要數。每層有4 × 3 = 12個，體積是12 × 3 = 36 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 4 × 3 base. How many such layers fill the block?",
            "在4 × 3的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-normal-1",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "16",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  4,
                  2,
                  1
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  2,
                  2,
                  2
                ],
                "at": [
                  0,
                  0,
                  1
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "4 × 2 × 1 = 8 cm³. 2 × 2 × 2 = 8 cm³. Add the separate parts: 8 + 8 = 16 cm³. Check from the bottom up: 8 + 4 + 4 = 16 unit cubes.",
            "4 × 2 × 1 = 8 cm³。 2 × 2 × 2 = 8 cm³。把兩部分相加：8 + 8 = 16 cm³。從下而上逐層驗算：8 + 4 + 4 = 16個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 4 × 2 × 1 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數4 × 2 × 1的部分，還有哪些方塊未數？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-normal-2",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "24",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              2,
              4
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 3 cubes, including any hidden ones. That gives 3 × 2 = 6 cubes per layer. The volume is 6 × 4 = 24 cm³.",
            "每層有2行，每行3個，看不見的也要數。每層有3 × 2 = 6個，體積是6 × 4 = 24 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 3 × 2 base. How many such layers fill the block?",
            "在3 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-hiddenlayers-normal-3",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "30",
          "unit": "cm³",
          "figure": {
            "kind": "remove",
            "size": [
              4,
              3,
              3
            ],
            "cut": [
              2,
              3,
              1
            ],
            "cutAt": [
              2,
              0,
              2
            ],
            "unit": "cm"
          },
          "feedback": [
            "4 × 3 × 3 = 36 cm³. 2 × 3 × 1 = 6 cm³. Subtract the missing part: 36 − 6 = 30 cm³. Check from the bottom up: 12 + 12 + 6 = 30 unit cubes.",
            "4 × 3 × 3 = 36 cm³。 2 × 3 × 1 = 6 cm³。減去缺角：36 − 6 = 30 cm³。從下而上逐層驗算：12 + 12 + 6 = 30個單位正方體。"
          ],
          "hint": [
            "Imagine replacing the missing 2 × 3 × 1 corner. Which dimensions belong to the complete cuboid?",
            "想像補回2 × 3 × 1的缺角。完整長方體的長、闊、高各是多少？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-hiddenlayers-difficult-1",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
            "每個小方塊是1cm³，求整個立體的體積（cm³）。"
          ],
          "answer": "17",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  3,
                  3,
                  1
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  2,
                  2,
                  2
                ],
                "at": [
                  0,
                  0,
                  1
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "3 × 3 × 1 = 9 cm³. 2 × 2 × 2 = 8 cm³. Add the separate parts: 9 + 8 = 17 cm³. Check from the bottom up: 9 + 4 + 4 = 17 unit cubes.",
            "3 × 3 × 1 = 9 cm³。 2 × 2 × 2 = 8 cm³。把兩部分相加：9 + 8 = 17 cm³。從下而上逐層驗算：9 + 4 + 4 = 17個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 3 × 3 × 1 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數3 × 3 × 1的部分，還有哪些方塊未數？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-hiddenlayers-difficult-2",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        },
        {
          "type": "number",
          "prompt": [
            "After measuring 8 cm³ and 12 cm³ examples, estimate this solid first. Then count (cm³).",
            "量度過8 cm³和12 cm³的例子後，先估算此立體，再數方塊（cm³）。"
          ],
          "answer": "18",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              3,
              2
            ],
            "unit": "cm",
            "grid": true
          },
          "feedback": [
            "Each layer has 3 rows of 3 cubes, including any hidden ones. That gives 3 × 3 = 9 cubes per layer. The volume is 9 × 2 = 18 cm³.",
            "每層有3行，每行3個，看不見的也要數。每層有3 × 3 = 9個，體積是9 × 2 = 18 cm³。"
          ],
          "hint": [
            "Before counting, compare one layer with the 12 cm³ example. Record an estimate for the whole stack.",
            "數之前，先把一層與12 cm³的例子比較，記下整疊的估計體積。"
          ],
          "requiredReason": true,
          "estimate": true,
          "id": "p5-hiddenlayers-difficult-3",
          "lesson": "p5-hiddenlayers",
          "objective": "5M2.4"
        }
      ]
    },
    {
      "id": "p5-cubicmetre",
      "title": [
        "Picture a cubic metre",
        "認識一立方米"
      ],
      "teach": [
        [
          "A cube with every edge 1 m marks 1 m³ of space.",
          "每條棱長1米的正方體，標示1 m³的空間。"
        ]
      ],
      "practical": [
        "With adult help, mark a 1 m square on the floor and a height of 1 m. Imagine the cube. Use safe supports; do not climb. The frame marks space, not the volume of its rods.",
        "在成人協助下，地上標出邊長1米的正方形及1米高度，想像正方體。支架須穩固，不要攀爬。框架標示空間，不是幼杆的體積。"
      ],
      "model": 4,
      "together": [
        {
          "type": "choice",
          "prompt": [
            "A cube has every edge 1 m. What is its volume unit?",
            "正方體每條棱長1米，它的體積單位是甚麼？"
          ],
          "options": [
            [
              "0",
              [
                "m",
                "m"
              ]
            ],
            [
              "1",
              [
                "m²",
                "m²"
              ]
            ],
            [
              "2",
              [
                "m³",
                "m³"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "The base covers 1 m². Extend it upwards by 1 m to mark 1 m × 1 m × 1 m = 1 m³.",
            "底面面積是1 m²。向上伸展1 m，圍出的空間是1 m × 1 m × 1 m = 1 m³。"
          ],
          "hint": [
            "Picture one edge of length 1 m. Trace the other two directions from the same corner. How many lengths are multiplied?",
            "從同一頂點沿三個方向摸一摸，每條棱長1 m。要把多少個長度相乘？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "m",
            "grid": true
          },
          "rule": "cubicUnit",
          "id": "p5-cubicmetre-together-1",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        },
        {
          "type": "choice",
          "prompt": [
            "A 1 m by 1 m by 1 m frame marks how much space?",
            "1米 × 1米 × 1米的框架標出多少空間？"
          ],
          "options": [
            [
              "0",
              [
                "1 m",
                "1 m"
              ]
            ],
            [
              "1",
              [
                "1 m²",
                "1 m²"
              ]
            ],
            [
              "2",
              [
                "1 m³",
                "1 m³"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "The base covers 1 m². Extend it upwards by 1 m to mark 1 m × 1 m × 1 m = 1 m³.",
            "底面面積是1 m²。向上伸展1 m，圍出的空間是1 m × 1 m × 1 m = 1 m³。"
          ],
          "hint": [
            "Picture one edge of length 1 m. Trace the other two directions from the same corner. How many lengths are multiplied?",
            "從同一頂點沿三個方向摸一摸，每條棱長1 m。要把多少個長度相乘？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "m",
            "grid": true,
            "frame": true
          },
          "rule": "frame",
          "id": "p5-cubicmetre-together-2",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        }
      ],
      "easy": [
        {
          "type": "choice",
          "prompt": [
            "Which unit measures the volume of a cube with edges of 1 m?",
            "邊長1米的正方體內的空間，用哪個單位表示？"
          ],
          "options": [
            [
              "0",
              [
                "m",
                "m"
              ]
            ],
            [
              "1",
              [
                "m²",
                "m²"
              ]
            ],
            [
              "2",
              [
                "m³",
                "m³"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "The base covers 1 m². Extend it upwards by 1 m to mark 1 m × 1 m × 1 m = 1 m³.",
            "底面面積是1 m²。向上伸展1 m，圍出的空間是1 m × 1 m × 1 m = 1 m³。"
          ],
          "hint": [
            "Picture one edge of length 1 m. Trace the other two directions from the same corner. How many lengths are multiplied?",
            "從同一頂點沿三個方向摸一摸，每條棱長1 m。要把多少個長度相乘？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "m",
            "grid": true
          },
          "rule": "cubicUnit",
          "id": "p5-cubicmetre-easy-1",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 m³. Find the whole solid’s volume (m³).",
            "每個小方塊是1m³，求整個立體的體積（m³）。"
          ],
          "answer": "2",
          "unit": "m³",
          "figure": {
            "kind": "block",
            "size": [
              2,
              1,
              1
            ],
            "unit": "m",
            "grid": true
          },
          "feedback": [
            "Each layer has one row of 2 cubes, including any hidden ones. That gives 2 × 1 = 2 cubes per layer. The volume is 2 × 1 = 2 m³.",
            "每層有1行，每行2個，看不見的也要數。每層有2 × 1 = 2個，體積是2 × 1 = 2 m³。"
          ],
          "hint": [
            "Trace a row of 2 cubes. How many rows cover the base? Check whether another layer sits above it.",
            "沿一行數出2個方塊。底面共有多少行？上面還有另一層嗎？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-cubicmetre-easy-2",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        },
        {
          "type": "choice",
          "prompt": [
            "Choose a useful unit for the volume of a large solid stage block.",
            "大型實心舞台方塊的體積，選哪個單位較合適？"
          ],
          "options": [
            [
              "0",
              [
                "m³",
                "m³"
              ]
            ],
            [
              "1",
              [
                "cm",
                "cm"
              ]
            ]
          ],
          "answer": "0",
          "feedback": [
            "A centimetre measures length. For a large solid, count the space in cubes with 1 m edges. Each represents 1 m³.",
            "厘米量度長度。量大型立體的體積可用棱長1米的正方體，每個代表1 m³。"
          ],
          "hint": [
            "Would you measure the entire stage block with a line or by packing it with equal cubes?",
            "量整個舞台方塊時，應量一條線，還是用相同的正方體填滿它？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              3,
              2,
              1
            ],
            "unit": "m",
            "grid": true
          },
          "rule": "largeUnit",
          "id": "p5-cubicmetre-easy-3",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 m³. Find the whole solid’s volume (m³).",
            "每個小方塊是1m³，求整個立體的體積（m³）。"
          ],
          "answer": "4",
          "unit": "m³",
          "figure": {
            "kind": "block",
            "size": [
              2,
              2,
              1
            ],
            "unit": "m",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 2 cubes, including any hidden ones. That gives 2 × 2 = 4 cubes per layer. The volume is 4 × 1 = 4 m³.",
            "每層有2行，每行2個，看不見的也要數。每層有2 × 2 = 4個，體積是4 × 1 = 4 m³。"
          ],
          "hint": [
            "Trace a row of 2 cubes. How many rows cover the base? Check whether another layer sits above it.",
            "沿一行數出2個方塊。底面共有多少行？上面還有另一層嗎？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-cubicmetre-normal-1",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 m³. Find the whole solid’s volume (m³).",
            "每個小方塊是1m³，求整個立體的體積（m³）。"
          ],
          "answer": "6",
          "unit": "m³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              1,
              2
            ],
            "unit": "m",
            "grid": true
          },
          "feedback": [
            "Each layer has one row of 3 cubes, including any hidden ones. That gives 3 × 1 = 3 cubes per layer. The volume is 3 × 2 = 6 m³.",
            "每層有1行，每行3個，看不見的也要數。每層有3 × 1 = 3個，體積是3 × 2 = 6 m³。"
          ],
          "hint": [
            "Picture a layer 1 m thick on the 3 × 1 base. How many such layers fill the block?",
            "在3 × 1的底面上想像一層厚1 m的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-cubicmetre-normal-2",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        },
        {
          "type": "choice",
          "prompt": [
            "Choose the volume unit for this cube with 1 m edges.",
            "選出這個每條棱長1米的正方體的體積單位。"
          ],
          "options": [
            [
              "0",
              [
                "m",
                "m"
              ]
            ],
            [
              "1",
              [
                "m²",
                "m²"
              ]
            ],
            [
              "2",
              [
                "m³",
                "m³"
              ]
            ]
          ],
          "answer": "2",
          "feedback": [
            "The base covers 1 m². Extend it upwards by 1 m to mark 1 m × 1 m × 1 m = 1 m³.",
            "底面面積是1 m²。向上伸展1 m，圍出的空間是1 m × 1 m × 1 m = 1 m³。"
          ],
          "hint": [
            "Picture one edge of length 1 m. Trace the other two directions from the same corner. How many lengths are multiplied?",
            "從同一頂點沿三個方向摸一摸，每條棱長1 m。要把多少個長度相乘？"
          ],
          "requiredReason": false,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "m",
            "grid": true
          },
          "rule": "cubicUnit",
          "id": "p5-cubicmetre-normal-3",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 m³. Find the whole solid’s volume (m³).",
            "每個小方塊是1m³，求整個立體的體積（m³）。"
          ],
          "answer": "12",
          "unit": "m³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              2,
              2
            ],
            "unit": "m",
            "grid": true
          },
          "feedback": [
            "Each layer has 2 rows of 3 cubes, including any hidden ones. That gives 3 × 2 = 6 cubes per layer. The volume is 6 × 2 = 12 m³.",
            "每層有2行，每行3個，看不見的也要數。每層有3 × 2 = 6個，體積是6 × 2 = 12 m³。"
          ],
          "hint": [
            "Picture a layer 1 m thick on the 3 × 2 base. How many such layers fill the block?",
            "在3 × 2的底面上想像一層厚1 m的方塊。要多少層才填滿？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-cubicmetre-difficult-1",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        },
        {
          "type": "choice",
          "prompt": [
            "Do the thin rods of a 1 m cube frame themselves occupy 1 m³?",
            "邊長1米的正方體框架，幼杆本身佔有1 m³嗎？"
          ],
          "options": [
            [
              "0",
              [
                "Yes; every frame is solid",
                "是，框架都是實心的"
              ]
            ],
            [
              "1",
              [
                "No; the frame marks that space",
                "不是，框架只是標示該空間"
              ]
            ]
          ],
          "answer": "1",
          "feedback": [
            "The rods mark the edges of a 1 m³ region. Air fills most of it, so the rods themselves occupy less than 1 m³.",
            "幼杆圍出1 m³的空間。大部分是空氣，所以幼杆本身所佔的體積小於1 m³。"
          ],
          "hint": [
            "Could you put a ball between the rods? What occupies that part now?",
            "杆與杆之間能放進一個球嗎？現在那部分是甚麼？"
          ],
          "requiredReason": true,
          "figure": {
            "kind": "block",
            "size": [
              1,
              1,
              1
            ],
            "unit": "m",
            "grid": true,
            "frame": true
          },
          "rule": "frameRods",
          "id": "p5-cubicmetre-difficult-2",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        },
        {
          "type": "number",
          "prompt": [
            "Each small cube is 1 m³. Find the whole solid’s volume (m³).",
            "每個小方塊是1m³，求整個立體的體積（m³）。"
          ],
          "answer": "24",
          "unit": "m³",
          "figure": {
            "kind": "block",
            "size": [
              4,
              3,
              2
            ],
            "unit": "m",
            "grid": true
          },
          "feedback": [
            "Each layer has 3 rows of 4 cubes, including any hidden ones. That gives 4 × 3 = 12 cubes per layer. The volume is 12 × 2 = 24 m³.",
            "每層有3行，每行4個，看不見的也要數。每層有4 × 3 = 12個，體積是12 × 2 = 24 m³。"
          ],
          "hint": [
            "Picture a layer 1 m thick on the 4 × 3 base. How many such layers fill the block?",
            "在4 × 3的底面上想像一層厚1 m的方塊。要多少層才填滿？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-cubicmetre-difficult-3",
          "lesson": "p5-cubicmetre",
          "objective": "5M2.5"
        }
      ]
    },
    {
      "id": "p5-volumerule",
      "title": [
        "Cube and cuboid volume",
        "正方體及長方體體積"
      ],
      "teach": [
        [
          "Cube: six equal square faces. Cuboid: rectangular faces.",
          "正方體有六個相同正方形面，長方體各面是長方形。"
        ],
        [
          "Count one layer, then multiply by the number of layers.",
          "先數一層，再乘層數。"
        ]
      ],
      "practical": [
        "Identify a cube and a non-cube cuboid. Measure three perpendicular edges. Build their layers with equal cubes and explain length × width × height.",
        "辨認正方體及不是正方體的長方體，量三條互相垂直的棱，用相同小方塊砌分層，解釋長 × 闊 × 高。"
      ],
      "model": 5,
      "together": [
        {
          "type": "number",
          "prompt": [
            "A filled solid is 3 × 3 × 3 cm. Find its volume (cm³).",
            "實心立體長、闊、高是3、3、3厘米，求體積（cm³）。"
          ],
          "answer": "27",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              3,
              3,
              3
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Each layer has 3 rows of 3 cubes, including any hidden ones. That gives 3 × 3 = 9 cubes per layer. The volume is 9 × 3 = 27 cm³.",
            "每層有3行，每行3個，看不見的也要數。每層有3 × 3 = 9個，體積是9 × 3 = 27 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 3 × 3 base. How many such layers fill the block?",
            "在3 × 3的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-together-1",
          "lesson": "p5-volumerule",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "A filled solid is 4 × 3 × 2 cm. Find its volume (cm³).",
            "實心立體長、闊、高是4、3、2厘米，求體積（cm³）。"
          ],
          "answer": "24",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              4,
              3,
              2
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Each layer has 3 rows of 4 cubes, including any hidden ones. That gives 4 × 3 = 12 cubes per layer. The volume is 12 × 2 = 24 cm³.",
            "每層有3行，每行4個，看不見的也要數。每層有4 × 3 = 12個，體積是12 × 2 = 24 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 4 × 3 base. How many such layers fill the block?",
            "在4 × 3的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-together-2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6"
        }
      ],
      "easy": [
        {
          "type": "number",
          "prompt": [
            "A filled solid is 2 × 2 × 2 cm. Find its volume (cm³).",
            "實心立體長、闊、高是2、2、2厘米，求體積（cm³）。"
          ],
          "answer": "8",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              2,
              2,
              2
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Each layer has 2 rows of 2 cubes, including any hidden ones. That gives 2 × 2 = 4 cubes per layer. The volume is 4 × 2 = 8 cm³.",
            "每層有2行，每行2個，看不見的也要數。每層有2 × 2 = 4個，體積是4 × 2 = 8 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 2 × 2 base. How many such layers fill the block?",
            "在2 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-easy-1",
          "lesson": "p5-volumerule",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "A filled solid is 5 × 2 × 3 cm. Find its volume (cm³).",
            "實心立體長、闊、高是5、2、3厘米，求體積（cm³）。"
          ],
          "answer": "30",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              5,
              2,
              3
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Each layer has 2 rows of 5 cubes, including any hidden ones. That gives 5 × 2 = 10 cubes per layer. The volume is 10 × 3 = 30 cm³.",
            "每層有2行，每行5個，看不見的也要數。每層有5 × 2 = 10個，體積是10 × 3 = 30 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 5 × 2 base. How many such layers fill the block?",
            "在5 × 2的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-easy-2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "A filled solid is 4 × 4 × 4 cm. Find its volume (cm³).",
            "實心立體長、闊、高是4、4、4厘米，求體積（cm³）。"
          ],
          "answer": "64",
          "unit": "cm³",
          "figure": {
            "kind": "block",
            "size": [
              4,
              4,
              4
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Each layer has 4 rows of 4 cubes, including any hidden ones. That gives 4 × 4 = 16 cubes per layer. The volume is 16 × 4 = 64 cm³.",
            "每層有4行，每行4個，看不見的也要數。每層有4 × 4 = 16個，體積是16 × 4 = 64 cm³。"
          ],
          "hint": [
            "Picture a layer 1 cm thick on the 4 × 4 base. How many such layers fill the block?",
            "在4 × 4的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-easy-3",
          "lesson": "p5-volumerule",
          "objective": "5M2.6"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "How many 1 cm³ cubes fill one layer on the 6 cm by 3 cm base?",
            "長6厘米、闊3厘米的底面上鋪滿一層，要多少個1立方厘米的方塊？"
          ],
          "answer": "18",
          "figure": {
            "kind": "block",
            "size": [
              6,
              3,
              4
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "One row holds 6 cubes. Three rows fill one layer, so 6 × 3 = 18 cubes. Multiplying by 4 would count the entire block.",
            "一行有6個，3行鋪滿一層，共6 × 3 = 18個。再乘4便會算出整個長方體的數量。"
          ],
          "hint": [
            "Look down at the base. Does the height of the whole block matter for one layer?",
            "從上面看底面。只數一層時，整個方塊的高度有用嗎？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-normal-1-v2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "Two identical blocks are joined face to face. What is their total volume in cm³?",
            "兩個相同的長方體以一個面貼合，總體積是多少立方厘米？"
          ],
          "answer": "140",
          "figure": {
            "kind": "block",
            "size": [
              7,
              5,
              2
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Each block occupies 7 × 5 × 2 = 70 cm³. The faces touch without overlap, so 70 + 70 = 140 cm³.",
            "每個方塊的體積是7 × 5 × 2 = 70 cm³。兩個面緊貼，方塊沒有重疊，所以共70 + 70 = 140 cm³。"
          ],
          "hint": [
            "The drawing shows one block. Sketch its twin. Do the blocks share any cubes?",
            "圖中只有一個方塊。畫出另一個相同的方塊，它們有沒有共用任何小正方體？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-normal-2-v2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6",
          "unit": "cm³"
        },
        {
          "type": "number",
          "prompt": [
            "Remove one whole layer 1 cm thick from the top. How many cm³ remain?",
            "從頂部取走厚1厘米的一整層。餘下多少立方厘米？"
          ],
          "answer": "100",
          "figure": {
            "kind": "block",
            "size": [
              5,
              5,
              5
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Four layers of 25 cm³ remain. 5 × 5 × 4 = 100.",
            "餘下4層，每層25立方厘米。5 × 5 × 4 = 100。"
          ],
          "hint": [
            "Which dimension changes when the top layer comes off?",
            "拿走最上層，長、闊、高中哪一項會改變？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-volumerule-normal-3-v2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6",
          "unit": "cm³"
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "Rebuild the block with an 8 cm by 4 cm base and the same volume. What height in cm is needed?",
            "把長方體改砌成底面長8厘米、闊4厘米的長方體，體積不變。高多少厘米？"
          ],
          "answer": "6",
          "figure": {
            "kind": "block",
            "size": [
              8,
              6,
              4
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "The volume is 8 × 6 × 4 = 192 cm³. Each new layer holds 32 cubes, so 192 ÷ 32 = 6 layers.",
            "體積是8 × 6 × 4 = 192立方厘米。每層有32個方塊，192 ÷ 32 = 6層，所以高6厘米。"
          ],
          "hint": [
            "Keep the total cube count. How many cubes fit in each new 8 by 4 layer?",
            "保持方塊總數不變。新的一層排成8行，每行4個，可放多少個？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-volumerule-difficult-1-v2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6",
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ],
          "unit": "cm"
        },
        {
          "type": "number",
          "prompt": [
            "Double the 9 cm length and halve the 4 cm width. Keep the height. What is the new volume in cm³?",
            "把9厘米的長加倍，4厘米的闊減半，高不變。新體積是多少立方厘米？"
          ],
          "answer": "108",
          "figure": {
            "kind": "block",
            "size": [
              9,
              4,
              3
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "18 × 2 × 3 = 108. The base area stays the same because the two changes cancel.",
            "18 × 2 × 3 = 108。長加倍而闊減半，底面面積不變。"
          ],
          "hint": [
            "Compare the old and new base areas before using the height.",
            "先比較改動前後的底面面積，再考慮高度。"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-volumerule-difficult-2-v2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6",
          "unit": "cm³",
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        },
        {
          "type": "number",
          "prompt": [
            "A pupil says doubling every edge doubles the volume. How many times the original volume will the new cube have?",
            "有人說正方體每條棱的長度加倍，體積也加倍。新體積是原來的多少倍？"
          ],
          "answer": "8",
          "figure": {
            "kind": "block",
            "size": [
              6,
              6,
              6
            ],
            "unit": "cm",
            "grid": false
          },
          "feedback": [
            "Double the length to fit two original cubes in a row. Double the width to make two rows, then double the height to make two layers. That gives 2 × 2 × 2 = 8 times the original volume.",
            "長加倍，一行可放2個原來的正方體。闊加倍，可放2行。高再加倍，可放2層。因此新體積是原來的2 × 2 × 2 = 8倍。"
          ],
          "hint": [
            "Imagine doubling one edge at a time. How many directions change?",
            "想像逐一把長、闊、高加倍。共有多少個方向改變？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-volumerule-difficult-3-v2",
          "lesson": "p5-volumerule",
          "objective": "5M2.6",
          "reasonLabel": [
            "Explain how you know",
            "解釋你怎樣得出答案"
          ]
        }
      ]
    },
    {
      "id": "p5-compositevolume",
      "title": [
        "Combine simple solids",
        "拼合簡單立體"
      ],
      "teach": [
        [
          "Add parts without overlap, or subtract a missing part.",
          "把不重疊部分相加，或減去缺少部分。"
        ]
      ],
      "practical": [
        "Join two filled cuboids along a face. Sketch dimensions, split it in two ways and check the total. Keep original work before a revision.",
        "把兩個實心長方體沿一個面拼合，畫草圖及標長度，用兩種分法檢查總體積，修訂前保留原作。"
      ],
      "model": 6,
      "together": [
        {
          "type": "number",
          "prompt": [
            "Two filled blocks join without overlap. Find the total volume (cm³).",
            "兩個實心方塊拼合，沒有重疊，求總體積（cm³）。"
          ],
          "answer": "24",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  4,
                  3,
                  1
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  2,
                  3,
                  2
                ],
                "at": [
                  0,
                  0,
                  1
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "4 × 3 × 1 = 12 cm³. 2 × 3 × 2 = 12 cm³. Add the separate parts: 12 + 12 = 24 cm³. Check from the bottom up: 12 + 6 + 6 = 24 unit cubes.",
            "4 × 3 × 1 = 12 cm³。 2 × 3 × 2 = 12 cm³。把兩部分相加：12 + 12 = 24 cm³。從下而上逐層驗算：12 + 6 + 6 = 24個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 4 × 3 × 1 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數4 × 3 × 1的部分，還有哪些方塊未數？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-compositevolume-together-1",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "A corner is removed from a filled cuboid. Find the remaining volume (cm³).",
            "從實心長方體移走一角，求餘下體積（cm³）。"
          ],
          "answer": "33",
          "unit": "cm³",
          "figure": {
            "kind": "remove",
            "size": [
              5,
              3,
              3
            ],
            "cut": [
              2,
              3,
              2
            ],
            "cutAt": [
              3,
              0,
              1
            ],
            "unit": "cm"
          },
          "feedback": [
            "5 × 3 × 3 = 45 cm³. 2 × 3 × 2 = 12 cm³. Subtract the missing part: 45 − 12 = 33 cm³. Check from the bottom up: 15 + 9 + 9 = 33 unit cubes.",
            "5 × 3 × 3 = 45 cm³。 2 × 3 × 2 = 12 cm³。減去缺角：45 − 12 = 33 cm³。從下而上逐層驗算：15 + 9 + 9 = 33個單位正方體。"
          ],
          "hint": [
            "Imagine replacing the missing 2 × 3 × 2 corner. Which dimensions belong to the complete cuboid?",
            "想像補回2 × 3 × 2的缺角。完整長方體的長、闊、高各是多少？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-compositevolume-together-2",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        }
      ],
      "easy": [
        {
          "type": "number",
          "prompt": [
            "Two filled blocks join without overlap. Find the total volume (cm³).",
            "兩個實心方塊拼合，沒有重疊，求總體積（cm³）。"
          ],
          "answer": "10",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  3,
                  2,
                  1
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  1,
                  2,
                  2
                ],
                "at": [
                  0,
                  0,
                  1
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "3 × 2 × 1 = 6 cm³. 1 × 2 × 2 = 4 cm³. Add the separate parts: 6 + 4 = 10 cm³. Check from the bottom up: 6 + 2 + 2 = 10 unit cubes.",
            "3 × 2 × 1 = 6 cm³。 1 × 2 × 2 = 4 cm³。把兩部分相加：6 + 4 = 10 cm³。從下而上逐層驗算：6 + 2 + 2 = 10個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 3 × 2 × 1 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數3 × 2 × 1的部分，還有哪些方塊未數？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-compositevolume-easy-1",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "Two filled blocks join without overlap. Find the total volume (cm³).",
            "兩個實心方塊拼合，沒有重疊，求總體積（cm³）。"
          ],
          "answer": "20",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  4,
                  2,
                  2
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  2,
                  2,
                  1
                ],
                "at": [
                  4,
                  0,
                  0
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "4 × 2 × 2 = 16 cm³. 2 × 2 × 1 = 4 cm³. Add the separate parts: 16 + 4 = 20 cm³. Check from the bottom up: 12 + 8 = 20 unit cubes.",
            "4 × 2 × 2 = 16 cm³。 2 × 2 × 1 = 4 cm³。把兩部分相加：16 + 4 = 20 cm³。從下而上逐層驗算：12 + 8 = 20個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 4 × 2 × 2 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數4 × 2 × 2的部分，還有哪些方塊未數？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-compositevolume-easy-2",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "A corner is removed from a filled cuboid. Find the remaining volume (cm³).",
            "從實心長方體移走一角，求餘下體積（cm³）。"
          ],
          "answer": "20",
          "unit": "cm³",
          "figure": {
            "kind": "remove",
            "size": [
              4,
              2,
              3
            ],
            "cut": [
              1,
              2,
              2
            ],
            "cutAt": [
              3,
              0,
              1
            ],
            "unit": "cm"
          },
          "feedback": [
            "4 × 2 × 3 = 24 cm³. 1 × 2 × 2 = 4 cm³. Subtract the missing part: 24 − 4 = 20 cm³. Check from the bottom up: 8 + 6 + 6 = 20 unit cubes.",
            "4 × 2 × 3 = 24 cm³。 1 × 2 × 2 = 4 cm³。減去缺角：24 − 4 = 20 cm³。從下而上逐層驗算：8 + 6 + 6 = 20個單位正方體。"
          ],
          "hint": [
            "Imagine replacing the missing 1 × 2 × 2 corner. Which dimensions belong to the complete cuboid?",
            "想像補回1 × 2 × 2的缺角。完整長方體的長、闊、高各是多少？"
          ],
          "requiredReason": false,
          "estimate": false,
          "id": "p5-compositevolume-easy-3",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        }
      ],
      "normal": [
        {
          "type": "number",
          "prompt": [
            "Two filled blocks join without overlap. Find the total volume (cm³).",
            "兩個實心方塊拼合，沒有重疊，求總體積（cm³）。"
          ],
          "answer": "54",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  6,
                  3,
                  2
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  2,
                  3,
                  3
                ],
                "at": [
                  0,
                  0,
                  2
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "6 × 3 × 2 = 36 cm³. 2 × 3 × 3 = 18 cm³. Add the separate parts: 36 + 18 = 54 cm³. Check from the bottom up: 18 + 18 + 6 + 6 + 6 = 54 unit cubes.",
            "6 × 3 × 2 = 36 cm³。 2 × 3 × 3 = 18 cm³。把兩部分相加：36 + 18 = 54 cm³。從下而上逐層驗算：18 + 18 + 6 + 6 + 6 = 54個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 6 × 3 × 2 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數6 × 3 × 2的部分，還有哪些方塊未數？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-compositevolume-normal-1",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "A corner is removed from a filled cuboid. Find the remaining volume (cm³).",
            "從實心長方體移走一角，求餘下體積（cm³）。"
          ],
          "answer": "80",
          "unit": "cm³",
          "figure": {
            "kind": "remove",
            "size": [
              6,
              4,
              4
            ],
            "cut": [
              2,
              4,
              2
            ],
            "cutAt": [
              4,
              0,
              2
            ],
            "unit": "cm"
          },
          "feedback": [
            "6 × 4 × 4 = 96 cm³. 2 × 4 × 2 = 16 cm³. Subtract the missing part: 96 − 16 = 80 cm³. Check from the bottom up: 24 + 24 + 16 + 16 = 80 unit cubes.",
            "6 × 4 × 4 = 96 cm³。 2 × 4 × 2 = 16 cm³。減去缺角：96 − 16 = 80 cm³。從下而上逐層驗算：24 + 24 + 16 + 16 = 80個單位正方體。"
          ],
          "hint": [
            "Imagine replacing the missing 2 × 4 × 2 corner. Which dimensions belong to the complete cuboid?",
            "想像補回2 × 4 × 2的缺角。完整長方體的長、闊、高各是多少？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-compositevolume-normal-2",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "Two filled blocks join without overlap. Find the total volume (cm³).",
            "兩個實心方塊拼合，沒有重疊，求總體積（cm³）。"
          ],
          "answer": "48",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  5,
                  3,
                  2
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  3,
                  2,
                  3
                ],
                "at": [
                  0,
                  0,
                  2
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "5 × 3 × 2 = 30 cm³. 3 × 2 × 3 = 18 cm³. Add the separate parts: 30 + 18 = 48 cm³. Check from the bottom up: 15 + 15 + 6 + 6 + 6 = 48 unit cubes.",
            "5 × 3 × 2 = 30 cm³。 3 × 2 × 3 = 18 cm³。把兩部分相加：30 + 18 = 48 cm³。從下而上逐層驗算：15 + 15 + 6 + 6 + 6 = 48個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 5 × 3 × 2 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數5 × 3 × 2的部分，還有哪些方塊未數？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-compositevolume-normal-3",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        }
      ],
      "difficult": [
        {
          "type": "number",
          "prompt": [
            "A corner is removed from a filled cuboid. Find the remaining volume (cm³).",
            "從實心長方體移走一角，求餘下體積（cm³）。"
          ],
          "answer": "72",
          "unit": "cm³",
          "figure": {
            "kind": "remove",
            "size": [
              7,
              4,
              3
            ],
            "cut": [
              3,
              2,
              2
            ],
            "cutAt": [
              4,
              2,
              1
            ],
            "unit": "cm"
          },
          "feedback": [
            "7 × 4 × 3 = 84 cm³. 3 × 2 × 2 = 12 cm³. Subtract the missing part: 84 − 12 = 72 cm³. Check from the bottom up: 28 + 22 + 22 = 72 unit cubes.",
            "7 × 4 × 3 = 84 cm³。 3 × 2 × 2 = 12 cm³。減去缺角：84 − 12 = 72 cm³。從下而上逐層驗算：28 + 22 + 22 = 72個單位正方體。"
          ],
          "hint": [
            "Imagine replacing the missing 3 × 2 × 2 corner. Which dimensions belong to the complete cuboid?",
            "想像補回3 × 2 × 2的缺角。完整長方體的長、闊、高各是多少？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-compositevolume-difficult-1",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "Two filled blocks join without overlap. Find the total volume (cm³).",
            "兩個實心方塊拼合，沒有重疊，求總體積（cm³）。"
          ],
          "answer": "72",
          "unit": "cm³",
          "figure": {
            "kind": "composite",
            "parts": [
              {
                "size": [
                  6,
                  4,
                  2
                ],
                "at": [
                  0,
                  0,
                  0
                ]
              },
              {
                "size": [
                  2,
                  3,
                  4
                ],
                "at": [
                  0,
                  0,
                  2
                ]
              }
            ],
            "unit": "cm"
          },
          "feedback": [
            "6 × 4 × 2 = 48 cm³. 2 × 3 × 4 = 24 cm³. Add the separate parts: 48 + 24 = 72 cm³. Check from the bottom up: 24 + 24 + 6 + 6 + 6 + 6 = 72 unit cubes.",
            "6 × 4 × 2 = 48 cm³。 2 × 3 × 4 = 24 cm³。把兩部分相加：48 + 24 = 72 cm³。從下而上逐層驗算：24 + 24 + 6 + 6 + 6 + 6 = 72個單位正方體。"
          ],
          "hint": [
            "Find the join between the two blocks. Count the 6 × 4 × 2 block first. Which cubes have you still to count?",
            "找出兩個方塊的接合處。先數6 × 4 × 2的部分，還有哪些方塊未數？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-compositevolume-difficult-2",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        },
        {
          "type": "number",
          "prompt": [
            "A corner is removed from a filled cuboid. Find the remaining volume (cm³).",
            "從實心長方體移走一角，求餘下體積（cm³）。"
          ],
          "answer": "148",
          "unit": "cm³",
          "figure": {
            "kind": "remove",
            "size": [
              8,
              5,
              4
            ],
            "cut": [
              3,
              2,
              2
            ],
            "cutAt": [
              5,
              3,
              2
            ],
            "unit": "cm"
          },
          "feedback": [
            "8 × 5 × 4 = 160 cm³. 3 × 2 × 2 = 12 cm³. Subtract the missing part: 160 − 12 = 148 cm³. Check from the bottom up: 40 + 40 + 34 + 34 = 148 unit cubes.",
            "8 × 5 × 4 = 160 cm³。 3 × 2 × 2 = 12 cm³。減去缺角：160 − 12 = 148 cm³。從下而上逐層驗算：40 + 40 + 34 + 34 = 148個單位正方體。"
          ],
          "hint": [
            "Imagine replacing the missing 3 × 2 × 2 corner. Which dimensions belong to the complete cuboid?",
            "想像補回3 × 2 × 2的缺角。完整長方體的長、闊、高各是多少？"
          ],
          "requiredReason": true,
          "estimate": false,
          "id": "p5-compositevolume-difficult-3",
          "lesson": "p5-compositevolume",
          "objective": "5M2.6"
        }
      ]
    }
  ],
  "checks": [
    {
      "type": "choice",
      "prompt": [
        "A clay model is flattened with no clay lost. Does its total volume change?",
        "泥膠模型壓扁而沒有損失材料，總體積改變嗎？"
      ],
      "options": [
        [
          "0",
          [
            "No",
            "不變"
          ]
        ],
        [
          "1",
          [
            "Yes, because it is lower",
            "改變，因為變矮了"
          ]
        ]
      ],
      "answer": "0",
      "feedback": [
        "Flattening makes the clay thinner but spreads it wider. With no clay added or lost and no air pockets, its volume stays the same.",
        "壓扁後泥膠變薄，但攤得更開。泥膠沒有增減，也沒有空隙，體積不變。"
      ],
      "hint": [
        "Picture rolling the clay back into its original shape. Would you need extra clay?",
        "想像把泥膠搓回原狀，需要多加泥膠嗎？"
      ],
      "requiredReason": true,
      "rule": "conserve",
      "id": "p5-vcheck-1",
      "lesson": "p5-occupied",
      "objective": "5M2.1"
    },
    {
      "type": "choice",
      "prompt": [
        "Which measurement includes the hidden interior of a filled block?",
        "哪項量度包括實心方塊隱藏的內部？"
      ],
      "options": [
        [
          "0",
          [
            "Its volume",
            "它的體積"
          ]
        ],
        [
          "1",
          [
            "Only its top area",
            "只有頂面的面積"
          ]
        ]
      ],
      "answer": "0",
      "feedback": [
        "Each cube fills a small part of the block. Together they measure all the space the block occupies, including its interior.",
        "每個小正方體佔去一小部分空間，合起來就量出整個木塊所佔的空間，包括內部。"
      ],
      "hint": [
        "Imagine filling the block with tiny cubes. What would counting them tell you?",
        "想像把小正方體填滿整個木塊。數出它們的數量可以知道甚麼？"
      ],
      "requiredReason": false,
      "figure": {
        "kind": "block",
        "size": [
          4,
          3,
          2
        ],
        "unit": "cm",
        "grid": true
      },
      "rule": "hidden",
      "id": "p5-vcheck-2",
      "lesson": "p5-occupied",
      "objective": "5M2.1"
    },
    {
      "type": "choice",
      "prompt": [
        "Which filled solid has the greater volume?",
        "哪個實心立體的體積較大？"
      ],
      "options": [
        [
          "0",
          [
            "A",
            "A"
          ]
        ],
        [
          "1",
          [
            "B",
            "B"
          ]
        ],
        [
          "2",
          [
            "Same volume",
            "體積相同"
          ]
        ]
      ],
      "answer": "1",
      "feedback": [
        "A = 2 × 2 × 5 = 20 cm³, B = 4 × 3 × 2 = 24 cm³. B occupies more space.",
        "A = 2 × 2 × 5 = 20 cm³, B = 4 × 3 × 2 = 24 cm³.B體積較大。"
      ],
      "hint": [
        "Compare a layer of 2 × 2 in A with 4 × 3 in B. How many layers does each have?",
        "A每層有2 × 2個，B每層有4 × 3個。各有多少層？"
      ],
      "requiredReason": false,
      "figure": {
        "kind": "pair",
        "a": {
          "kind": "block",
          "size": [
            2,
            2,
            5
          ],
          "unit": "cm",
          "grid": true
        },
        "b": {
          "kind": "block",
          "size": [
            4,
            3,
            2
          ],
          "unit": "cm",
          "grid": true
        },
        "unit": "cm"
      },
      "rule": "compare",
      "id": "p5-vcheck-3",
      "lesson": "p5-comparevolume",
      "objective": "5M2.2"
    },
    {
      "type": "choice",
      "prompt": [
        "Which filled solid has the greater volume?",
        "哪個實心立體的體積較大？"
      ],
      "options": [
        [
          "0",
          [
            "A",
            "A"
          ]
        ],
        [
          "1",
          [
            "B",
            "B"
          ]
        ],
        [
          "2",
          [
            "Same volume",
            "體積相同"
          ]
        ]
      ],
      "answer": "2",
      "feedback": [
        "A = 5 × 2 × 2 = 20 cm³, B = 2 × 2 × 5 = 20 cm³. The volumes are equal.",
        "A = 5 × 2 × 2 = 20 cm³, B = 2 × 2 × 5 = 20 cm³.兩者體積相等。"
      ],
      "hint": [
        "Compare a layer of 5 × 2 in A with 2 × 2 in B. How many layers does each have?",
        "A每層有5 × 2個，B每層有2 × 2個。各有多少層？"
      ],
      "requiredReason": true,
      "figure": {
        "kind": "pair",
        "a": {
          "kind": "block",
          "size": [
            5,
            2,
            2
          ],
          "unit": "cm",
          "grid": true
        },
        "b": {
          "kind": "block",
          "size": [
            2,
            2,
            5
          ],
          "unit": "cm",
          "grid": true
        },
        "unit": "cm"
      },
      "rule": "compare",
      "id": "p5-vcheck-4",
      "lesson": "p5-comparevolume",
      "objective": "5M2.2"
    },
    {
      "type": "choice",
      "prompt": [
        "A unit cube measures 1 cm along each of three perpendicular edges. Choose its volume.",
        "單位正方體三條互相垂直的棱都長1厘米，選出它的體積。"
      ],
      "options": [
        [
          "0",
          [
            "1 cm²",
            "1 cm²"
          ]
        ],
        [
          "1",
          [
            "1 cm³",
            "1 cm³"
          ]
        ]
      ],
      "answer": "1",
      "feedback": [
        "The base covers 1 cm². Extend it upwards by 1 cm to mark 1 cm × 1 cm × 1 cm = 1 cm³.",
        "底面面積是1 cm²。向上伸展1 cm，圍出的空間是1 cm × 1 cm × 1 cm = 1 cm³。"
      ],
      "hint": [
        "Picture one edge of length 1 cm. Trace the other two directions from the same corner. How many lengths are multiplied?",
        "從同一頂點沿三個方向摸一摸，每條棱長1 cm。要把多少個長度相乘？"
      ],
      "requiredReason": false,
      "figure": {
        "kind": "block",
        "size": [
          1,
          1,
          1
        ],
        "unit": "cm",
        "grid": true
      },
      "rule": "cubicUnit",
      "id": "p5-vcheck-5",
      "lesson": "p5-unitcube",
      "objective": "5M2.3"
    },
    {
      "type": "number",
      "prompt": [
        "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
        "每個小方塊是1cm³，求整個立體的體積（cm³）。"
      ],
      "answer": "12",
      "unit": "cm³",
      "figure": {
        "kind": "block",
        "size": [
          4,
          3,
          1
        ],
        "unit": "cm",
        "grid": true
      },
      "feedback": [
        "Each layer has 3 rows of 4 cubes, including any hidden ones. That gives 4 × 3 = 12 cubes per layer. The volume is 12 × 1 = 12 cm³.",
        "每層有3行，每行4個，看不見的也要數。每層有4 × 3 = 12個，體積是12 × 1 = 12 cm³。"
      ],
      "hint": [
        "Trace a row of 4 cubes. How many rows cover the base? Check whether another layer sits above it.",
        "沿一行數出4個方塊。底面共有多少行？上面還有另一層嗎？"
      ],
      "requiredReason": false,
      "estimate": false,
      "id": "p5-vcheck-6",
      "lesson": "p5-unitcube",
      "objective": "5M2.4"
    },
    {
      "type": "number",
      "prompt": [
        "Each small cube is 1 cm³. Find the whole solid’s volume (cm³).",
        "每個小方塊是1cm³，求整個立體的體積（cm³）。"
      ],
      "answer": "22",
      "unit": "cm³",
      "figure": {
        "kind": "composite",
        "parts": [
          {
            "size": [
              5,
              2,
              1
            ],
            "at": [
              0,
              0,
              0
            ]
          },
          {
            "size": [
              3,
              2,
              2
            ],
            "at": [
              0,
              0,
              1
            ]
          }
        ],
        "unit": "cm"
      },
      "feedback": [
        "5 × 2 × 1 = 10 cm³. 3 × 2 × 2 = 12 cm³. Add the separate parts: 10 + 12 = 22 cm³. Check from the bottom up: 10 + 6 + 6 = 22 unit cubes.",
        "5 × 2 × 1 = 10 cm³。 3 × 2 × 2 = 12 cm³。把兩部分相加：10 + 12 = 22 cm³。從下而上逐層驗算：10 + 6 + 6 = 22個單位正方體。"
      ],
      "hint": [
        "Find the join between the two blocks. Count the 5 × 2 × 1 block first. Which cubes have you still to count?",
        "找出兩個方塊的接合處。先數5 × 2 × 1的部分，還有哪些方塊未數？"
      ],
      "requiredReason": false,
      "estimate": false,
      "id": "p5-vcheck-7",
      "lesson": "p5-hiddenlayers",
      "objective": "5M2.4"
    },
    {
      "type": "number",
      "prompt": [
        "After measuring 8 cm³ and 12 cm³ examples, estimate this solid first. Then count (cm³).",
        "量度過8 cm³和12 cm³的例子後，先估算此立體，再數方塊（cm³）。"
      ],
      "answer": "24",
      "unit": "cm³",
      "figure": {
        "kind": "block",
        "size": [
          4,
          3,
          2
        ],
        "unit": "cm",
        "grid": true
      },
      "feedback": [
        "Each layer has 3 rows of 4 cubes, including any hidden ones. That gives 4 × 3 = 12 cubes per layer. The volume is 12 × 2 = 24 cm³.",
        "每層有3行，每行4個，看不見的也要數。每層有4 × 3 = 12個，體積是12 × 2 = 24 cm³。"
      ],
      "hint": [
        "Before counting, compare one layer with the 12 cm³ example. Record an estimate for the whole stack.",
        "數之前，先把一層與12 cm³的例子比較，記下整疊的估計體積。"
      ],
      "requiredReason": true,
      "estimate": true,
      "id": "p5-vcheck-8",
      "lesson": "p5-hiddenlayers",
      "objective": "5M2.4"
    },
    {
      "type": "choice",
      "prompt": [
        "A floor square is 1 m by 1 m. Mark 1 m above it. What space does this cube mark?",
        "地上正方形是1米 × 1米，向上標1米，這正方體標示多少空間？"
      ],
      "options": [
        [
          "0",
          [
            "1 m³",
            "1 m³"
          ]
        ],
        [
          "1",
          [
            "1 m²",
            "1 m²"
          ]
        ]
      ],
      "answer": "0",
      "feedback": [
        "The base covers 1 m². Extend it upwards by 1 m to mark 1 m × 1 m × 1 m = 1 m³.",
        "底面面積是1 m²。向上伸展1 m，圍出的空間是1 m × 1 m × 1 m = 1 m³。"
      ],
      "hint": [
        "Picture one edge of length 1 m. Trace the other two directions from the same corner. How many lengths are multiplied?",
        "從同一頂點沿三個方向摸一摸，每條棱長1 m。要把多少個長度相乘？"
      ],
      "requiredReason": false,
      "figure": {
        "kind": "block",
        "size": [
          1,
          1,
          1
        ],
        "unit": "m",
        "grid": true,
        "frame": true
      },
      "rule": "frame",
      "id": "p5-vcheck-9",
      "lesson": "p5-cubicmetre",
      "objective": "5M2.5"
    },
    {
      "type": "number",
      "prompt": [
        "Each small cube is 1 m³. Find the whole solid’s volume (m³).",
        "每個小方塊是1m³，求整個立體的體積（m³）。"
      ],
      "answer": "20",
      "unit": "m³",
      "figure": {
        "kind": "block",
        "size": [
          5,
          2,
          2
        ],
        "unit": "m",
        "grid": true
      },
      "feedback": [
        "Each layer has 2 rows of 5 cubes, including any hidden ones. That gives 5 × 2 = 10 cubes per layer. The volume is 10 × 2 = 20 m³.",
        "每層有2行，每行5個，看不見的也要數。每層有5 × 2 = 10個，體積是10 × 2 = 20 m³。"
      ],
      "hint": [
        "Picture a layer 1 m thick on the 5 × 2 base. How many such layers fill the block?",
        "在5 × 2的底面上想像一層厚1 m的方塊。要多少層才填滿？"
      ],
      "requiredReason": false,
      "estimate": false,
      "id": "p5-vcheck-10",
      "lesson": "p5-cubicmetre",
      "objective": "5M2.5"
    },
    {
      "type": "number",
      "prompt": [
        "A filled solid is 7 × 7 × 7 cm. Find its volume (cm³).",
        "實心立體長、闊、高是7、7、7厘米，求體積（cm³）。"
      ],
      "answer": "343",
      "unit": "cm³",
      "figure": {
        "kind": "block",
        "size": [
          7,
          7,
          7
        ],
        "unit": "cm",
        "grid": false
      },
      "feedback": [
        "Each layer has 7 rows of 7 cubes, including any hidden ones. That gives 7 × 7 = 49 cubes per layer. The volume is 49 × 7 = 343 cm³.",
        "每層有7行，每行7個，看不見的也要數。每層有7 × 7 = 49個，體積是49 × 7 = 343 cm³。"
      ],
      "hint": [
        "Picture a layer 1 cm thick on the 7 × 7 base. How many such layers fill the block?",
        "在7 × 7的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
      ],
      "requiredReason": false,
      "estimate": false,
      "id": "p5-vcheck-11",
      "lesson": "p5-volumerule",
      "objective": "5M2.6"
    },
    {
      "type": "number",
      "prompt": [
        "A filled solid is 9 × 5 × 4 cm. Find its volume (cm³).",
        "實心立體長、闊、高是9、5、4厘米，求體積（cm³）。"
      ],
      "answer": "180",
      "unit": "cm³",
      "figure": {
        "kind": "block",
        "size": [
          9,
          5,
          4
        ],
        "unit": "cm",
        "grid": false
      },
      "feedback": [
        "Each layer has 5 rows of 9 cubes, including any hidden ones. That gives 9 × 5 = 45 cubes per layer. The volume is 45 × 4 = 180 cm³.",
        "每層有5行，每行9個，看不見的也要數。每層有9 × 5 = 45個，體積是45 × 4 = 180 cm³。"
      ],
      "hint": [
        "Picture a layer 1 cm thick on the 9 × 5 base. How many such layers fill the block?",
        "在9 × 5的底面上想像一層厚1 cm的方塊。要多少層才填滿？"
      ],
      "requiredReason": false,
      "estimate": false,
      "id": "p5-vcheck-12",
      "lesson": "p5-volumerule",
      "objective": "5M2.6"
    },
    {
      "type": "number",
      "prompt": [
        "Two filled blocks join without overlap. Find the total volume (cm³).",
        "兩個實心方塊拼合，沒有重疊，求總體積（cm³）。"
      ],
      "answer": "66",
      "unit": "cm³",
      "figure": {
        "kind": "composite",
        "parts": [
          {
            "size": [
              7,
              3,
              2
            ],
            "at": [
              0,
              0,
              0
            ]
          },
          {
            "size": [
              2,
              3,
              4
            ],
            "at": [
              0,
              0,
              2
            ]
          }
        ],
        "unit": "cm"
      },
      "feedback": [
        "7 × 3 × 2 = 42 cm³. 2 × 3 × 4 = 24 cm³. Add the separate parts: 42 + 24 = 66 cm³. Check from the bottom up: 21 + 21 + 6 + 6 + 6 + 6 = 66 unit cubes.",
        "7 × 3 × 2 = 42 cm³。 2 × 3 × 4 = 24 cm³。把兩部分相加：42 + 24 = 66 cm³。從下而上逐層驗算：21 + 21 + 6 + 6 + 6 + 6 = 66個單位正方體。"
      ],
      "hint": [
        "Find the join between the two blocks. Count the 7 × 3 × 2 block first. Which cubes have you still to count?",
        "找出兩個方塊的接合處。先數7 × 3 × 2的部分，還有哪些方塊未數？"
      ],
      "requiredReason": true,
      "estimate": false,
      "id": "p5-vcheck-13",
      "lesson": "p5-compositevolume",
      "objective": "5M2.6"
    },
    {
      "type": "number",
      "prompt": [
        "A corner is removed from a filled cuboid. Find the remaining volume (cm³).",
        "從實心長方體移走一角，求餘下體積（cm³）。"
      ],
      "answer": "156",
      "unit": "cm³",
      "figure": {
        "kind": "remove",
        "size": [
          9,
          5,
          4
        ],
        "cut": [
          4,
          2,
          3
        ],
        "cutAt": [
          5,
          3,
          1
        ],
        "unit": "cm"
      },
      "feedback": [
        "9 × 5 × 4 = 180 cm³. 4 × 2 × 3 = 24 cm³. Subtract the missing part: 180 − 24 = 156 cm³. Check from the bottom up: 45 + 37 + 37 + 37 = 156 unit cubes.",
        "9 × 5 × 4 = 180 cm³。 4 × 2 × 3 = 24 cm³。減去缺角：180 − 24 = 156 cm³。從下而上逐層驗算：45 + 37 + 37 + 37 = 156個單位正方體。"
      ],
      "hint": [
        "Imagine replacing the missing 4 × 2 × 3 corner. Which dimensions belong to the complete cuboid?",
        "想像補回4 × 2 × 3的缺角。完整長方體的長、闊、高各是多少？"
      ],
      "requiredReason": true,
      "estimate": false,
      "id": "p5-vcheck-14",
      "lesson": "p5-compositevolume",
      "objective": "5M2.6"
    }
  ],
  "activity": "activities/p5-volume-i.html",
  "inquiryTitle": [
    "Investigate: rebuild with 24 cubes",
    "探究：用24個方塊重砌"
  ],
  "inquiryIntro": [
    "Predict what stays the same when 24 equal cubes make different filled cuboids. Build three examples; keep all cubes, including hidden ones. Compare their heights and base areas. Then change one condition.",
    "預測用24個相同方塊砌不同實心長方體時，甚麼保持不變。砌三個例子，保留全部方塊，包括隱藏的。比較高度及底面積，再改變一項條件。"
  ]
};window.MathQuizP5VolumeData=d;if(new URLSearchParams(location.search).get('path')==='volume')window.MathQuizP5Data=d;})();
