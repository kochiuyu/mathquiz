/* Division models preserve the meaning of group count and group size. */
((root)=>{'use strict';const P=(en,zh)=>[en,zh],levels=['easy','normal','difficult'];
const qr=(id,n,d,mode='symbols')=>({id,type:'parts',n,d,mode,answer:Math.floor(n/d)+','+n%d,limits:[10,d-1],labels:[mode==='share'?P('Counters in each tray','每盤圓片數'):mode==='group'?P('Full groups','完整組數'):P('Quotient','商'),P('Remainder (loose counters)','餘數（剩下圓片）')],prompt:mode==='share'?P(`Share ${n} whole counters equally among ${d} trays. Give each tray as many as possible. How many in each, and how many remain?`,`把${n}個完整圓片平均分到${d}盤，每盤盡量多。每盤多少個，剩多少個？`):mode==='group'?P(`Make groups of exactly ${d} from ${n} whole counters. How many full groups, and how many loose counters?`,`把${n}個完整圓片按每組${d}個分組。有多少個完整組，剩多少個？`):P(`Find the whole-number quotient and remainder: ${n} ÷ ${d}. Put 0 when none remain.`,`求${n}÷${d}的整數商及餘數，沒有餘數填0。`),hint:P('Use a table fact or counters. Make every possible equal round or full group. The leftover count must be smaller than the divisor.', '用乘法表或圓片，盡量多分相同輪數或組成完整組，餘數必須比除數小。'),...(mode==='symbols'?{}:{visual:{kind:'divcollection',n,d,mode}}),explain:true});
const option=(id,prompt,answer,options,hint,extra={})=>({id,type:'choice',prompt,answer,options,hint,...extra});
const inverse=(id,d,q,which=0)=>({id,type:'number',n:d*q,d,q,divisor:which?d:q,relation:true,answer:String(which?q:d),prompt:P(`${d} groups of ${q} make ${d*q}. Complete ${d*q} ÷ ${which?d:q} = ?`,`${d}組，每組${q}個，共${d*q}個。完成${d*q}÷${which?d:q}＝？`),hint:P('Use the same collection. Dividing by the group size finds the number of groups; dividing by the group count finds each size.', '用同一批物品，除以每組數可得組數，除以組數可得每組數。'),visual:{kind:'divarray',groups:d,size:q},explain:true});
const check=(id,n,d,turn=false)=>{const q=Math.floor(n/d),r=n%d,a=turn?q:d,b=turn?d:q;return option(id,P(`Which calculation checks ${n} ÷ ${d} = ${q}, remainder ${r}? It must recover all ${n} counters.`,`哪條算式可驗算${n}÷${d}＝${q}，餘${r}？須合回全部${n}個圓片。`),'check',[['check',P(`${a} × ${b} + ${r} = ${n}`,`${a}×${b}＋${r}＝${n}`)],['omit',P(`${d} × ${q} = ${d*q}`,`${d}×${q}＝${d*q}`)],['swap',P(`${d} × ${q+1} = ${d*(q+1)}`,`${d}×${q+1}＝${d*(q+1)}`)]],P('Multiply divisor and quotient, then add the leftover counters. Also check the remainder is smaller than the divisor.', '除數乘商，再加剩下的圓片，也要檢查餘數比除數小。'),{n,d,checkRelation:true,explain:true});};
const context=(id,n,d,mode)=>{const q=Math.floor(n/d),r=n%d;const text=mode==='share'?P(`Share ${n} stickers equally among ${d} children, keeping stickers whole. A teacher keeps any leftovers. How many stickers per child and how many kept?`,`把${n}張貼紙平均分給${d}名兒童，不剪開，餘下由老師保留。每人多少張，老師保留多少張？`):mode==='pack'?P(`Pack ${n} pencils, exactly ${d} in each full pack. How many full packs and unpacked pencils?`,`有${n}枝鉛筆，每個完整包裝剛好${d}枝。有多少個完整包裝，剩多少枝未包？`):P(`${n} children all need seats. Each table seats at most ${d}. What is the fewest tables needed?`,`全部${n}名兒童都要有座位，每桌最多坐${d}人，最少需要多少桌？`);return mode==='tables'?{id,type:'number',n,d,context:mode,answer:String(q+(r?1:0)),prompt:text,hint:P('Seat as many full tables as possible. If anyone remains, they need another table. Give an answer that seats everyone.', '先盡量坐滿桌，若仍有人剩下，便要多一桌，答案必須讓全部人有座位。'),explain:true}:{...qr(id,n,d),context:mode,prompt:text,labels:mode==='share'?[P('Stickers per child','每人貼紙'),P('Stickers kept','老師保留貼紙')]:[P('Full packs','完整包裝'),P('Unpacked pencils','未包鉛筆')],hint:P('Explain what the quotient and remainder count here. Leftovers do not make another full pack or another equal round.', '解釋這裏商與餘數各數甚麼，餘下不足多組一個完整包裝或平均分多一輪。')};};
const zero=(id,n,d)=>({...qr(id,n,d),visual:{kind:'divcollection',n,d,mode:'share'},prompt:P(`Keep counters whole: ${n} ÷ ${d}. Record the quotient and remainder.`, `圓片不分割：${n}÷${d}，記錄商及餘數。`)});
const sets=(fn,rows,prefix)=>({together:rows.slice(0,2).map((r,i)=>fn(prefix+'-g'+(i+1),...r)),practice:Object.fromEntries(levels.map((s,k)=>[s,rows.slice(2+k*3,5+k*3).map((r,i)=>fn(prefix+'-'+s[0]+(i+1),...r))]))});
const lessons=[
{id:'p2-share',title:P('Share equally: how many in each?','平均分配：每份多少？'),objective:[1],teach:[
{text:P('Start with 12 counters and 3 trays. Deal one counter to every tray, one round at a time. Keep the trays equal. Predict before pressing the button.', '有12個圓片和3個盤，每輪每盤分一個，保持各盤相同。按鍵前先預測。'),visual:{kind:'divdeal',n:12,d:3,mode:'share',step:0}},
{text:P('Four equal rounds use all 12 counters. Each tray has 4. Say the result, draw the trays, write a sentence, then write 12 ÷ 3 = 4. Here 3 counts trays and 4 counts counters in each.', '平均分4輪，用盡12個圓片，每盤4個。先說結果，再畫盤、寫句子，最後寫12÷3＝4。這裏3是盤數，4是每盤圓片數。'),visual:{kind:'divdone',n:12,d:3,mode:'share'}},
{text:P('With 14 counters and 3 trays, each still gets 4, with 2 left. Two counters cannot give every tray one more. We keep counters whole and leave them aside.', '14個圓片分到3盤，每盤仍得4個，餘2個。2個不足讓每盤多一個，圓片保持完整，餘下另放。'),visual:{kind:'divdeal',n:14,d:3,mode:'share',step:0}}],practical:P('Use real counters and three trays. Share 12, then 14, in equal rounds. Say, draw, write a sentence and then symbols. Explain what 3 and 4 count. Record any adult help; a screen demonstration does not prove physical sharing.', '用實物圓片及3個盤，先分12個，再分14個，每輪平均。依次口述、畫圖、寫句子及符號，解釋3和4各代表甚麼。記錄成人協助，畫面演示不證明已實際分配。'),...sets((id,n,d)=>qr(id,n,d,'share'),[[12,3],[14,3],[8,2],[9,3],[10,2],[13,4],[17,5],[22,4],[3,5],[29,6],[41,7]],'ds')},
{id:'p2-group',title:P('Make groups: how many groups?','按每組數分組：有多少組？'),objective:[1],teach:[
{text:P('Start with 12 counters. Put exactly 3 in each group. This time the 3 tells us the size of each group, not how many trays to prepare. Predict the number of full groups.', '有12個圓片，每組放3個。這次3表示每組數，不是先準備的盤數。先預測完整組數。'),visual:{kind:'divdeal',n:12,d:3,mode:'group',step:0}},
{text:P('Four groups of 3 use all 12. Write 12 ÷ 3 = 4 again, but now 4 counts full groups. The same division can answer a different question.', '4組、每組3個，剛好用盡12個。同樣寫12÷3＝4，但4現在表示完整組數。同一除法可回答不同問題。'),visual:{kind:'divdone',n:12,d:3,mode:'group'}},
{text:P('From 14 counters we can make 4 full groups of 3, with 2 loose counters. We cannot call the 2 loose counters a full group of 3.', '14個可組成4組、每組3個，餘2個散片。2個散片不能算作一個完整的3個組。'),visual:{kind:'divdeal',n:14,d:3,mode:'group',step:0}}],practical:P('Use the same 12 and 14 counters to make groups of 3. Then compare with sharing among 3 trays. Explain the divisor and quotient meanings in both situations before drawing and writing.', '用同樣的12及14個圓片，每3個組成一組，再與平均分到3盤比較。先解釋兩種情況中除數及商的意思，然後畫圖及書寫。'),...sets((id,n,d)=>qr(id,n,d,'group'),[[12,3],[14,3],[10,2],[15,5],[18,3],[17,5],[23,4],[31,6],[3,5],[47,8],[59,9]],'dg')},
{id:'p2-remainders',title:P('Name the quotient and remainder','認識商與餘數'),objective:[1,2],teach:[
{text:P('14 ÷ 3 = 4 remainder 2: 14 is the dividend (total), ÷ the division sign, 3 the divisor, 4 the quotient, 2 the remainder. Explain each using objects.', '14÷3＝4餘2：14是被除數（總數），÷是除號，3是除數，4是商，2是餘數。用實物解釋。'),visual:{kind:'divstatement',n:14,d:3}},
{text:P('A record of 14 ÷ 3 as 3 remainder 5 is unfinished. Five leftovers can make one more group of 3. The final remainder is 2, smaller than 3.', '把14÷3記作商3餘5，還未分完。5個餘片仍可再組一組3個，最後餘2，比3小。'),visual:{kind:'divdone',n:14,d:3,mode:'group'}},
{text:P('For 3 ÷ 5, no full group of 5 can be made: quotient 0, remainder 3. For 24 ÷ 6, use 6 × 4 = 24: quotient 4, remainder 0. A remainder may be zero, but must be smaller than the divisor.', '3÷5不能組成一個完整的5個組，商0餘3。24÷6可用6×4＝24，商4餘0。餘數可為0，但必須小於除數。'),visual:{kind:'divstatement',n:3,d:5}}],practical:P('Build the unfinished 3 groups plus 5 leftovers for 14 ÷ 3. Improve it with objects and explain why it was unfinished. Label dividend, divisor, quotient and remainder in your own drawing.', '把14÷3擺成3組加5個餘片，用實物改進並解釋為何未完成，在自己的圖中標示被除數、除數、商及餘數。'),...sets(qr,[[14,3],[24,6],[16,4],[35,5],[27,3],[17,5],[29,4],[38,6],[3,5],[63,8],[99,10]],'dr')},
{id:'p2-divcheck',title:P('Use multiplication to check','用乘法驗算'),objective:[2,3],teach:[
{text:P('Three groups of 4 make 12. This gives 12 ÷ 3 = 4 and 12 ÷ 4 = 3. Reuse the same counters to show both meanings, rather than memorising unrelated facts.', '3組、每組4個，共12個，所以12÷3＝4，12÷4＝3。用同一批圓片展示兩種意思，把算式連起來。'),visual:{kind:'divarray',groups:3,size:4}},
{text:P('For 17 ÷ 5, 3 full groups use 5 × 3 = 15 counters. Add the 2 left: 15 + 2 = 17. Either factor order gives the same product, but do not forget the remainder.', '17÷5有3個完整組，用去5×3＝15個，加餘下2個，15＋2＝17。兩個乘數交換仍得同一積，但不能漏掉餘數。'),visual:{kind:'divdone',n:17,d:5,mode:'group'}},
{text:P('Swapping division numbers changes the question: 8 ÷ 2 gives 4 remainder 0; 2 ÷ 8 gives 0 remainder 2. Build both with whole counters. Division does not follow the swap rule of multiplication.', '交換除法的數會改變問題：8÷2得4餘0；2÷8得0餘2。用完整圓片擺出兩種情況，除法不能照乘法那樣交換。'),visual:{kind:'divcontrast',a:[8,2],b:[2,8]}}],practical:P('Build a rectangular array and record its multiplication and two division facts. Check 17 ÷ 5 by rebuilding all 17 counters, including the leftovers. Then demonstrate why 8 ÷ 2 and 2 ÷ 8 differ.', '擺長方排列，記錄乘法及兩條除法算式。驗算17÷5時合回全部17個，包括餘片，再演示8÷2與2÷8為何不同。'),together:[inverse('dc-g1',3,4),check('dc-g2',17,5)],practice:{easy:[inverse('dc-e1',2,5),inverse('dc-e2',3,6,1),inverse('dc-e3',4,5)],normal:[check('dc-n1',23,4),check('dc-n2',38,6,true),check('dc-n3',47,8)],difficult:[check('dc-d1',59,9,true),check('dc-d2',99,10),option('dc-d3',P('Compare 8 ÷ 2 and 2 ÷ 8 with whole counters. Which statement is true?','用完整圓片比較8÷2及2÷8，哪句正確？'),'different',[['different',P('The results differ: 4 remainder 0, and 0 remainder 2','結果不同：4餘0，以及0餘2')],['same',P('Both give 4 because division numbers can swap','都得4，因除法的數可以交換')]],P('Which number is the starting total in each question?','各題哪個數是起始總數？'),{explain:true})]}},
{id:'p2-divzeroone',title:P('Divide with zero and one','除法中的零與一'),objective:[2],teach:[
{text:P('Share 0 counters among 4 trays. Every tray has 0 and none remain: 0 ÷ 4 = 0. This works for every nonzero divisor. We never use zero as the divisor here.', '把0個圓片分到4盤，每盤0個，沒有餘數，所以0÷4＝0。零除以任何非零數都得零，本課不把零用作除數。'),visual:{kind:'divdone',n:0,d:4,mode:'share'}},
{text:P('Put 7 counters into one tray: 7 ÷ 1 = 7. Make groups of one from 7 counters: there are 7 groups. Both use the fact 1 × 7 = 7.', '把7個圓片放進1盤，7÷1＝7；把7個圓片每1個成一組，有7組，兩者都用1×7＝7。'),visual:{kind:'divdone',n:7,d:1,mode:'share'}},
{text:P('Share 7 counters among 7 trays: each gets 1, so 7 ÷ 7 = 1. This is different from 7 ÷ 1. Keep the starting total and divisor in their correct places.', '7個圓片分到7盤，每盤1個，所以7÷7＝1，與7÷1不同。把起始總數及除數放在正確位置。'),visual:{kind:'divdone',n:7,d:7,mode:'share'}}],practical:P('Use empty trays to explain 0 ÷ 4. With seven counters, compare sharing among one tray and seven trays. Say and draw each result, then write symbols. Do not introduce division by zero.', '用空盤解釋0÷4，再用7個圓片比較分到1盤及7盤。每次先說、畫，再寫符號，不引入除以零。'),...sets(zero,[[0,4],[7,1],[0,1],[0,2],[6,1],[0,5],[0,7],[8,8],[0,10],[10,1],[10,10]],'dz')},
{id:'p2-divstories',title:P('What do the leftovers mean?','餘下的怎樣處理？'),objective:[4],teach:[
{text:P('Share 17 stickers among 5 children. Each gets 3 and the teacher keeps 2. The quotient counts stickers per child; the remainder counts retained stickers.', '17張貼紙分給5名兒童，每人3張，老師保留2張。商是每人貼紙數，餘數是保留的貼紙數。'),visual:{kind:'divdone',n:17,d:5,mode:'share'}},
{text:P('Pack 17 pencils, 5 per full pack: 3 full packs and 2 loose pencils. The loose pencils are not a fourth full pack. Keep the word “full” in your answer.', '17枝鉛筆每5枝包成完整一包，可包3包，餘2枝散裝。餘下不是第4個完整包裝，答案要說清「完整」。'),visual:{kind:'divdone',n:17,d:5,mode:'group'}},
{text:P('Seat all 17 children at tables for at most 5 each. Three tables seat only 15; the remaining 2 children need another table. We need 4 tables. The division result is still 3 remainder 2, but the story asks a different quantity.', '17名兒童全部要入座，每桌最多5人。3桌只能坐15人，餘下2人需多一桌，所以要4桌。除法仍得3餘2，但題目問的是另一個數量。'),visual:{kind:'divseats',n:17,d:5}}],practical:P('Act out all three 17 ÷ 5 stories with objects. Say what the quotient and remainder count, then explain why 3 full packs and 4 tables are both appropriate in their own stories. Record operations, units and help separately.', '用實物演出三個17÷5故事，說明商與餘數各代表甚麼，解釋為何3個完整包裝和4桌在各自情境都適合。另記算式、單位及協助。'),...sets(context,[[17,5,'share'],[17,5,'tables'],[12,3,'share'],[20,5,'pack'],[20,5,'tables'],[23,4,'pack'],[23,4,'share'],[23,4,'tables'],[3,5,'pack'],[3,5,'tables'],[46,5,'tables']],'dt')}
];
const sample=[qr('dq-1',14,3,'share'),qr('dq-2',17,5,'share'),qr('dq-3',14,3,'group'),qr('dq-4',23,4,'group'),qr('dq-5',3,5),option('dq-6',P('Why is 14 ÷ 3 = 3 remainder 5 unfinished?','為何14÷3＝3餘5未完成？'),'another',[['another',P('The 5 leftovers can make another full group of 3','餘下5個仍能多組一個3個組')],['larger',P('A remainder must be larger than the divisor','餘數必須比除數大')]],P('Try building another full group.','試再組一個完整組。')),inverse('dq-7',6,7,1),check('dq-8',29,4,true),zero('dq-9',0,9),zero('dq-10',9,1),context('dq-11',17,5,'pack'),context('dq-12',17,5,'tables')];
const D={version:1,path:'division',code:'2N6',storageKey:'mathquiz-p2-division-v1',title:P('Share, group and divide','平均分配、分組與除法'),checkTitle:P('Division sample check','除法抽樣小測'),intro:P('Start with sharing and grouping, then use multiplication facts to divide and check. Explain what leftovers mean. Every lesson is open.','先平均分配及分組，再用乘法算式計算及驗算除法，解釋餘數意思。所有課節自由開放。'),activity:'activities/p2-basic-division.html',levels,lessons,check:sample,checkRevisits:[0,0,1,1,2,2,3,3,4,4,5,5]};const applications={
 "ds-n1": {
  "id": "ds-n1-r2",
  "type": "number",
  "answer": "3",
  "prompt": [
   "Share the 13 counters fairly among 4 trays. Give out as many as possible. How many counters go in each tray?",
   "13個圓片平分到4個盤，每盤盡量多放相同數量。每盤有多少個？"
  ],
  "hint": [
   "Give each tray one counter in each round.",
   "每一輪每盤放1個。"
  ],
  "solution": [
   "4 × 3 = 12. Each tray gets 3. The last counter cannot start a full round.",
   "4 × 3 = 12，每盤3個。餘下1個不夠再分一輪。"
  ],
  "explain": true
 },
 "ds-n2": {
  "id": "ds-n2-r2",
  "type": "number",
  "answer": "2",
  "prompt": [
   "Share 17 counters equally among 5 trays. How many stay outside after all possible rounds?",
   "把17個圓片平均分到5盤。分完所有完整輪次後，盤外剩多少個？"
  ],
  "hint": [
   "Count those that cannot go into another full round.",
   "數一數不夠再分一輪的圓片。"
  ],
  "solution": [
   "5 × 3 = 15. The 5 trays use 15 counters, leaving 17 − 15 = 2.",
   "5 × 3 = 15，5盤共用了15個，餘下17 − 15 = 2個。"
  ],
  "explain": true
 },
 "ds-n3": {
  "id": "ds-n3-r2",
  "type": "number",
  "answer": "20",
  "prompt": [
   "Share 22 counters equally among 4 trays. Use as many as possible. How many counters are on the trays altogether?",
   "22個圓片平分到4盤，每盤盡量多放相同數量。盤內合共有多少個圓片？"
  ],
  "hint": [
   "Do not include loose counters.",
   "不計盤外剩下的圓片。"
  ],
  "solution": [
   "Each tray gets 5. There are 4 × 5 = 20 counters on the trays and 2 outside.",
   "每盤5個，盤內共有4 × 5 = 20個，盤外剩2個。"
  ],
  "explain": true
 },
 "ds-d1": {
  "id": "ds-d1-r2",
  "type": "number",
  "answer": "2",
  "prompt": [
   "Three counters cannot give each of 5 trays one. How many more are needed for the first full round? Explain.",
   "3個圓片不夠每盤放1個，共有5盤。還要多少個才夠分第一輪？解釋原因。"
  ],
  "hint": [
   "How many trays need a counter?",
   "多少個盤各需要1個？"
  ],
  "solution": [
   "A round needs 5 counters. You already have 3, so add 5 − 3 = 2.",
   "一輪要5個，已有3個，還欠5 − 3 = 2個。"
  ],
  "explain": true
 },
 "ds-d2": {
  "id": "ds-d2-r2",
  "type": "number",
  "answer": "1",
  "prompt": [
   "Yan says 29 counters can give 5 to each of 6 trays. How many counters is she short? Explain.",
   "欣說29個圓片可讓6盤各得5個。她還欠多少個？解釋原因。"
  ],
  "hint": [
   "Rebuild the total she needs.",
   "求出她需要的總數。"
  ],
  "solution": [
   "6 × 5 = 30, one more than 29. She is short by 1 counter.",
   "6 × 5 = 30，比29多1。她還欠1個。"
  ],
  "explain": true
 },
 "ds-d3": {
  "id": "ds-d3-r2",
  "type": "number",
  "answer": "5",
  "prompt": [
   "Lok gives 4 counters to each of 7 trays and stops with 13 left. What is the most each can get equally? Explain why he stopped too soon.",
   "樂把41個圓片分到7盤，每盤4個，餘13個便停下。每盤最多可平分得多少個？解釋為何他停得太早。"
  ],
  "hint": [
   "Can the leftovers fill another round?",
   "餘下的圓片夠再分一輪嗎？"
  ],
  "solution": [
   "13 can give one more to each tray, leaving 6. Each gets 5 because 7 × 5 + 6 = 41.",
   "13個夠每盤再加1個，餘6個。每盤有5個，7 × 5 + 6 = 41。"
  ],
  "explain": true
 },
 "dg-n1": {
  "id": "dg-n1-r2",
  "type": "number",
  "answer": "3",
  "prompt": [
   "Pack 17 counters into bags of 5. How many full bags can you make?",
   "17個圓片每5個裝一袋。最多可裝滿多少袋？"
  ],
  "hint": [
   "Count only complete groups of five.",
   "只數完整的5個一組。"
  ],
  "solution": [
   "5 × 3 = 15. That fills 3 bags with 2 counters left.",
   "5 × 3 = 15，可裝滿3袋，餘2個。"
  ],
  "explain": true
 },
 "dg-n2": {
  "id": "dg-n2-r2",
  "type": "number",
  "answer": "3",
  "prompt": [
   "Make teams of 4 counters from 23. How many counters cannot join a full team?",
   "23個圓片每4個一隊，盡量分隊後剩多少個未能成隊？"
  ],
  "hint": [
   "Find the greatest multiple of 4 below 23.",
   "每次數4個，數到再加4便超過23為止。"
  ],
  "solution": [
   "4 × 5 = 20. After 5 teams, 23 − 20 = 3 counters remain.",
   "4 × 5 = 20，分成5隊後餘下23 − 20 = 3個。"
  ],
  "explain": true
 },
 "dg-n3": {
  "id": "dg-n3-r2",
  "type": "number",
  "answer": "30",
  "prompt": [
   "Group 31 counters in sixes. How many counters are in all the full groups together?",
   "31個圓片每6個一組。所有完整的組別共有多少個圓片？"
  ],
  "hint": [
   "Count by sixes without going past 31.",
   "每次數6個，不超過31。"
  ],
  "solution": [
   "6 × 5 = 30. Five groups use 30 counters and 1 is left.",
   "6 × 5 = 30，5組共用30個，餘1個。"
  ],
  "explain": true
 },
 "dg-d1": {
  "id": "dg-d1-r2",
  "type": "number",
  "answer": "0",
  "prompt": [
   "Three counters go into bags of 5. A pupil counts one partly filled bag as full. How many full bags are there? Explain.",
   "只有3個圓片，每袋要裝5個。有同學把未滿的一袋也算作滿袋。實際裝滿多少袋？解釋原因。"
  ],
  "hint": [
   "Check the number needed for one full bag.",
   "檢查裝滿一袋要多少個。"
  ],
  "solution": [
   "3 is less than 5. There are 0 full bags. All 3 counters remain outside full groups.",
   "3小於5，所以滿袋有0袋，3個圓片都未能成整組。"
  ],
  "explain": true
 },
 "dg-d2": {
  "id": "dg-d2-r2",
  "type": "number",
  "answer": "1",
  "prompt": [
   "There are 47 counters in groups of 8 with some loose. How many more make another complete group? Explain why the loose count is different.",
   "47個圓片每8個一組。還要加多少個才可再成一組？解釋為何答案與餘數不同。"
  ],
  "hint": [
   "Count the loose counters first.",
   "先數未成組的圓片。"
  ],
  "solution": [
   "8 × 5 = 40 leaves 7. Those 7 need just 1 more to make 8.",
   "8 × 5 = 40，餘7個。已有7個，只欠1個便有8個。"
  ],
  "explain": true
 },
 "dg-d3": {
  "id": "dg-d3-r2",
  "type": "number",
  "answer": "4",
  "prompt": [
   "A pupil says 59 counters make 6 groups of 9 with 5 left. How many more are needed for 7 full groups? Explain.",
   "有同學說59個圓片每9個一組，可分6組餘5個。還要加多少個才有7整組？說明原因。"
  ],
  "hint": [
   "Compare 59 with the total for 7 groups.",
   "比較59與7組的總數。"
  ],
  "solution": [
   "9 × 7 = 63. To reach 63 from 59, add 4. The 5 loose counters and 4 more make 9.",
   "9 × 7 = 63。59加4得63。餘下5個再加4個便有9個。"
  ],
  "explain": true
 },
 "dr-n1": {
  "id": "dr-n1-r2",
  "type": "number",
  "answer": "2",
  "prompt": [
   "17 pencils are packed 5 per box. In 17 ÷ 5, how many pencils does the remainder represent?",
   "17枝鉛筆每5枝裝一盒。在17 ÷ 5中，餘數表示多少枝鉛筆？"
  ],
  "hint": [
   "Find how many go into full boxes.",
   "先算整盒共裝了多少枝。"
  ],
  "solution": [
   "5 × 3 = 15, leaving 17 − 15 = 2 pencils.",
   "5 × 3 = 15，餘下17 − 15 = 2枝鉛筆。"
  ],
  "explain": true
 },
 "dr-n2": {
  "id": "dr-n2-r2",
  "type": "number",
  "answer": "7",
  "prompt": [
   "Cut a 29 cm strip into lengths of 4 cm. What is the quotient, the number of complete lengths?",
   "把29厘米長的紙條剪成每段4厘米。商是多少，即可剪出多少完整的段？"
  ],
  "hint": [
   "Count in fours until the next cut would be too long.",
   "每次數4厘米，直到不夠再剪一段。"
  ],
  "solution": [
   "4 × 7 = 28 cm. The quotient is 7 and 1 cm remains.",
   "4 × 7 = 28厘米，商是7，餘下1厘米。"
  ],
  "explain": true
 },
 "dr-n3": {
  "id": "dr-n3-r2",
  "type": "number",
  "answer": "36",
  "prompt": [
   "38 beads are grouped in sixes. How many beads are in the full groups altogether?",
   "38粒珠子每6粒一組。把商乘6，算出完整組內合共有多少粒？"
  ],
  "hint": [
   "Leave out the remainder.",
   "不要計餘數。"
  ],
  "solution": [
   "38 ÷ 6 gives 6 remainder 2. The 6 full groups contain 6 × 6 = 36 beads.",
   "38 ÷ 6得6餘2，6整組共有6 × 6 = 36粒。"
  ],
  "explain": true
 },
 "dr-d1": {
  "id": "dr-d1-r2",
  "type": "number",
  "answer": "3",
  "prompt": [
   "A pupil writes 3 ÷ 5 = 0 with nothing left. What is the correct remainder? Explain.",
   "有同學寫3 ÷ 5得0，沒有餘數。正確餘數是多少？解釋原因。"
  ],
  "hint": [
   "How many objects were used in full groups?",
   "完整的組用了多少個物件？"
  ],
  "solution": [
   "There are no full groups, so all 3 remain. 5 × 0 + 3 = 3.",
   "不能組成完整的一組，所以3個都剩下。5 × 0 + 3 = 3。"
  ],
  "explain": true
 },
 "dr-d2": {
  "id": "dr-d2-r2",
  "type": "number",
  "answer": "7",
  "prompt": [
   "For 63 ÷ 8, Lok gets 6 remainder 15. Find the correct quotient and explain what to do with the 15.",
   "樂計算63 ÷ 8得6餘15。求正確的商，說明怎樣處理餘下的15。"
  ],
  "hint": [
   "Compare 15 with 8.",
   "比較15和8。"
  ],
  "solution": [
   "15 contains another 8 and leaves 7. Increase the quotient from 6 to 7. Check 8 × 7 + 7 = 63.",
   "15還可分出一組8，餘7。商由6變成7。驗算8 × 7 + 7 = 63。"
  ],
  "explain": true
 },
 "dr-d3": {
  "id": "dr-d3-r2",
  "type": "number",
  "answer": "9",
  "prompt": [
   "99 ÷ 10 gives the largest possible remainder when dividing by 10. What is it? Explain why it cannot be larger.",
   "99 ÷ 10的餘數是除以10時最大的餘數。它是多少？解釋為何不能更大。"
  ],
  "hint": [
   "What happens once 10 are left?",
   "若餘下10個，可以怎樣做？"
  ],
  "solution": [
   "10 × 9 = 90 leaves 9. If 10 were left, they would form another group.",
   "10 × 9 = 90，餘9。若餘10，便可再分出一組。"
  ],
  "explain": true
 }
};
for(const lesson of lessons)for(const level of ['normal','difficult']){
 lesson.practice[level]=lesson.practice[level].map(q=>applications[q.id]?{...applications[q.id],visual:q.visual}:q);
}
const reasoningTasks={
  "dc-n1": {
    "id": "dc-n1-r2",
    "type": "number",
    "prompt": [
      "Four bags hold 5 marbles each. Three marbles are loose. What total should a division check give?",
      "4袋各有5粒彈珠，另有3粒散裝彈珠。用乘法驗算除法時，應計得原來有多少粒？"
    ],
    "answer": "23",
    "hint": [
      "Count the loose marbles too.",
      "別漏了散裝的彈珠。"
    ],
    "solution": [
      "4 × 5 + 3 = 23 marbles. The product counts only the bagged ones.",
      "4 × 5＋3＝23粒。乘積只包括袋內的彈珠。"
    ],
    "explain": true
  },
  "dc-n2": {
    "id": "dc-n2-r2",
    "type": "number",
    "prompt": [
      "38 pencils fill 6 boxes of 6 with some left. What must you add to 6 × 6 to check the total?",
      "38枝鉛筆，每盒6枝，裝滿6盒。驗算時，6 × 6還要加多少才等於總數？"
    ],
    "answer": "2",
    "hint": [
      "Compare the boxed pencils with all 38.",
      "比較盒內的枝數和總數38。"
    ],
    "solution": [
      "6 × 6 = 36. The remaining 38 − 36 = 2 pencils complete the check.",
      "6 × 6＝36，還有38－36＝2枝。驗算：36＋2＝38。"
    ],
    "explain": true
  },
  "dc-n3": {
    "id": "dc-n3-r2",
    "type": "number",
    "prompt": [
      "Of 47 stickers, 7 are set aside. The rest fill 5 pages equally. How many stickers are on each full page?",
      "47張貼紙中先留起7張，其餘平均貼滿5頁。每頁貼了多少張？"
    ],
    "answer": "8",
    "hint": [
      "Which stickers are on the pages?",
      "哪些貼紙已貼在頁上？"
    ],
    "solution": [
      "47 − 7 = 40. Each page has 8 stickers. Check 5 × 8 + 7 = 47.",
      "47－7＝40，每頁有8張。驗算：5 × 8＋7＝47。"
    ],
    "explain": true
  },
  "dc-d1": {
    "id": "dc-d1-r2",
    "type": "number",
    "prompt": [
      "Ming writes 59 ÷ 9 = 5 remainder 14. His check gives 59. What is the correct quotient? Explain how you know.",
      "小明寫59 ÷ 9＝5餘14，驗算得到59。正確的商是多少？ 說明理由。"
    ],
    "answer": "6",
    "hint": [
      "Can the remainder still form a full group?",
      "餘數還能組成一整組嗎？"
    ],
    "solution": [
      "14 makes another group of 9 with 5 left. The quotient is 6. Check 9 × 6 + 5 = 59.",
      "14還能分出一組9，餘5。商是6，驗算：9 × 6＋5＝59。"
    ],
    "explain": true
  },
  "dc-d2": {
    "id": "dc-d2-r2",
    "type": "number",
    "prompt": [
      "Dividing by 5 gives a quotient of 7. What is the largest possible starting number? Explain how you know.",
      "一個數除以5，商是7。被除數最大是多少？ 說明理由。"
    ],
    "answer": "39",
    "hint": [
      "When would the quotient become 8?",
      "甚麼時候商會變成8？"
    ],
    "solution": [
      "5 × 7 = 35. At most 4 can remain, so the largest total is 39. At 40 the quotient is 8.",
      "5 × 7＝35，最多餘4，所以最大是39。到40時商已是8。"
    ],
    "explain": true
  },
  "dc-d3": {
    "id": "dc-d3-r2",
    "type": "number",
    "prompt": [
      "Yan checks 26 ÷ □ = 6 remainder 2. What number goes in the box? Explain how you know.",
      "欣欣要驗算26 ÷ □＝6餘2。方格內是哪個數？ 說明理由。"
    ],
    "answer": "4",
    "hint": [
      "Set aside the remainder before using the six times table.",
      "先扣除餘數，再用6的乘法表。"
    ],
    "solution": [
      "26 − 2 = 24. Since 4 × 6 = 24 and 2 is less than 4, the divisor is 4.",
      "26－2＝24。4 × 6＝24，而且餘數2小於4，所以除數是4。"
    ],
    "explain": true
  },
  "dz-n1": {
    "id": "dz-n1-r2",
    "type": "number",
    "prompt": [
      "There are no apples in a basket. Share its contents equally among 5 children. How many apples does each get?",
      "籃內沒有蘋果。把籃內的蘋果平均分給5人，每人分得多少個？"
    ],
    "answer": "0",
    "hint": [
      "How many apples are available to share?",
      "有多少個蘋果可分？"
    ],
    "solution": [
      "0 ÷ 5 = 0. Each child gets 0 apples.",
      "0 ÷ 5＝0，每人分得0個。"
    ],
    "explain": true
  },
  "dz-n2": {
    "id": "dz-n2-r2",
    "type": "number",
    "prompt": [
      "Put 7 badges into packets, one badge per packet. How many packets do you use?",
      "把7個襟章裝袋，每袋1個。共用多少個袋？"
    ],
    "answer": "7",
    "hint": [
      "Match each badge to a packet.",
      "把每個襟章配上一個袋。"
    ],
    "solution": [
      "7 ÷ 1 = 7. Each badge needs its own packet.",
      "7 ÷ 1＝7，每個襟章各用一袋。"
    ],
    "explain": true
  },
  "dz-n3": {
    "id": "dz-n3-r2",
    "type": "number",
    "prompt": [
      "Share 8 crayons equally among 8 children. How many crayons does each get?",
      "把8枝蠟筆平均分給8人，每人分得多少枝？"
    ],
    "answer": "1",
    "hint": [
      "Give out one round of crayons.",
      "試每人先分一枝。"
    ],
    "solution": [
      "8 ÷ 8 = 1. After one round, none remain.",
      "8 ÷ 8＝1，每人分得1枝，剛好分完。"
    ],
    "explain": true
  },
  "dz-d1": {
    "id": "dz-d1-r2",
    "type": "number",
    "prompt": [
      "When 4 children share some whole biscuits equally, each gets 0. What is the largest number of biscuits that could be left? Explain how you know.",
      "4人平均分整塊餅乾，每人分得0塊。最多可能餘下多少塊？ 說明理由。"
    ],
    "answer": "3",
    "hint": [
      "How many biscuits would make a complete round?",
      "要有多少塊才夠每人分一塊？"
    ],
    "solution": [
      "3 biscuits are too few for a round. With 4, each gets 1, so at most 3 remain.",
      "3塊不夠每人一塊。若有4塊，每人就分得1塊，所以最多餘3塊。"
    ],
    "explain": true
  },
  "dz-d2": {
    "id": "dz-d2-r2",
    "type": "number",
    "prompt": [
      "Bo says 9 ÷ 1 and 9 ÷ 9 both give 1. Which divisor gives a quotient of 1? Explain how you know.",
      "阿寶說9 ÷ 1和9 ÷ 9的商都是1。哪個除數才使商是1？ 說明理由。"
    ],
    "answer": "9",
    "hint": [
      "Compare sharing among one child and nine children.",
      "比較分給一人和平均分給九人。"
    ],
    "solution": [
      "One child gets all 9. Nine children each get 1, so the divisor is 9.",
      "分給一人就得到全部9個。平均分給9人，每人才得1個，所以除數是9。"
    ],
    "explain": true
  },
  "dz-d3": {
    "id": "dz-d3-r2",
    "type": "number",
    "prompt": [
      "A pupil writes 8 ÷ 1 = 7 remainder 1. What is the correct remainder? Explain how you know.",
      "同學寫8 ÷ 1＝7餘1。正確的餘數是多少？ 說明理由。"
    ],
    "answer": "0",
    "hint": [
      "Can a spare object make a group of one?",
      "剩下的一件能否自成一組？"
    ],
    "solution": [
      "One more group can be made. 8 ÷ 1 = 8 with 0 left. The remainder must be less than 1.",
      "剩下的1件可再成一組。8 ÷ 1＝8餘0，餘數必須小於1。"
    ],
    "explain": true
  },
  "dt-n1": {
    "id": "dt-n1-r2",
    "type": "number",
    "prompt": [
      "23 buns are packed in bags of 4. Only full bags can be sold. How many bags can be sold?",
      "23個麵包，每袋裝4個，只出售滿袋的麵包。可出售多少袋？"
    ],
    "answer": "5",
    "hint": [
      "Do loose buns count as a full bag?",
      "散裝的麵包能算作一滿袋嗎？"
    ],
    "solution": [
      "23 ÷ 4 = 5 remainder 3. The 3 loose buns cannot fill a bag, so sell 5 bags.",
      "23 ÷ 4＝5餘3。餘下3個不足一袋，可賣5袋。"
    ],
    "explain": true
  },
  "dt-n2": {
    "id": "dt-n2-r2",
    "type": "number",
    "prompt": [
      "Share 23 whole buns equally among 4 children. How many buns remain after everyone gets as many as possible?",
      "把23個麵包平均分給4人，不可切開。每人分得最多後，還餘多少個？"
    ],
    "answer": "3",
    "hint": [
      "How many buns go to the children in total?",
      "4人共分去了多少個？"
    ],
    "solution": [
      "Each gets 5. They take 4 × 5 = 20, leaving 23 − 20 = 3 buns.",
      "每人5個，共分去4 × 5＝20個，餘下23－20＝3個。"
    ],
    "explain": true
  },
  "dt-n3": {
    "id": "dt-n3-r2",
    "type": "number",
    "prompt": [
      "Each table seats 4 children. What is the fewest tables needed for 23 children?",
      "每張桌子可坐4人。23人全部入座，最少要多少張桌子？"
    ],
    "answer": "6",
    "hint": [
      "Everyone needs a seat.",
      "每人都要有座位。"
    ],
    "solution": [
      "5 tables seat 20 children. The other 3 share one more table, making 6 tables.",
      "5張坐20人，餘下3人還要1張，共6張。"
    ],
    "explain": true
  },
  "dt-d1": {
    "id": "dt-d1-r2",
    "type": "number",
    "prompt": [
      "A boat carries 5 pupils per trip. Seven pupils are waiting. One pupil says one trip is enough because 7 ÷ 5 gives 1 remainder 2. How many trips are needed? Explain how you know.",
      "小船每程載5名學生。7名學生等候上船。有同學說7 ÷ 5＝1餘2，所以一程就夠。最少要多少程？ 說明理由。"
    ],
    "answer": "2",
    "hint": [
      "What does the remainder count?",
      "餘數代表甚麼？"
    ],
    "solution": [
      "The 2 pupils left on shore need a second trip. One full trip and one more make 2 trips.",
      "餘下2名學生仍在岸上，要再走一程。共需1＋1＝2程。"
    ],
    "explain": true
  },
  "dt-d2": {
    "id": "dt-d2-r2",
    "type": "number",
    "prompt": [
      "46 pupils sit at tables of 5. They use as few tables as possible. How many seats are empty at those tables? Explain how you know.",
      "46名學生入座，每桌5個座位，所用的桌子最少。這些桌子共有多少個空位？ 說明理由。"
    ],
    "answer": "4",
    "hint": [
      "The remainder counts pupils, not empty seats.",
      "餘數代表學生人數，想想怎樣求空位數目。"
    ],
    "solution": [
      "9 tables seat 45, so 10 are needed. There are 50 − 46 = 4 empty seats.",
      "9桌只坐45人，要用10桌。共有50－46＝4個空位。"
    ],
    "explain": true
  },
  "dt-d3": {
    "id": "dt-d3-r2",
    "type": "number",
    "prompt": [
      "29 oranges fill bags of 6 with some left. Two more oranges arrive. How many more are now needed to fill the last bag? Explain how you know.",
      "29個橙每袋裝6個。再送來2個橙，現在還欠多少個才可裝滿最後一袋？ 說明理由。"
    ],
    "answer": "5",
    "hint": [
      "Check whether the new oranges complete a bag first.",
      "先看看新送來的橙能否湊滿一袋。"
    ],
    "solution": [
      "31 oranges fill 5 bags with 1 left. The last bag needs 6 − 1 = 5 more oranges.",
      "31個橙可裝滿5袋，餘1個。最後一袋還欠6－1＝5個。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(q=>reasoningTasks[q.id]||q);
}
D.all=[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...sample];root.MathQuizP2Division=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
