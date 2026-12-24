/* 2N2: addition below 1000; subtraction of at most three two-digit operands. */
((root)=>{
'use strict';const P=(a,b)=>[a,b],total=(a,op)=>op==='+'?a.reduce((x,y)=>x+y):a.reduce((x,y)=>x-y),expr=(a,op)=>a.join(' '+op+' ');
const calc=(id,a,op='+')=>({id,type:'number',operands:a,op,prompt:P('Calculate '+expr(a,op)+'. Write your own columns on paper.', '計算'+expr(a,op)+'，在紙上自行列直式。'),answer:String(total(a,op)),hint:op==='+'?P('Align each place. Exchange ten ones for a ten, and ten tens for a hundred. Include each carried amount.','相同數位對齊。十個一換成十，十個十換成百，別漏掉進位。'):P('Start with the ones. If there are too few, exchange one ten for ten ones. Then subtract the tens that remain.','從個位開始；不足時，把一個十換成十個一，再減餘下的十。'),visual:{kind:'column',a,op}});
const parts=(id,prompt,a,labels,hint,meta={})=>({id,type:'parts',prompt,answer:a.join(','),labels,hint,...meta});
const smart=(id,a,i,j)=>{const pair=a[i]+a[j];return parts(id,P(`For ${expr(a,'+')}, first join ${a[i]} and ${a[j]}. Give that subtotal, then the whole total.`,`計算${expr(a,'+')}，先合併${a[i]}和${a[j]}。寫出小計，再寫總和。`),[pair,total(a,'+')],[P('Helpful pair subtotal','方便計算的一對之和'),P('Whole total','總和')],P('Choose a pair that makes a whole ten or hundred. All addends are still included once.','先湊成整十或整百，每個加數仍只用一次。'),{operands:a,op:'+',pair:[i,j]});};
const chain=(id,a)=>parts(id,P(`Calculate from left to right: ${expr(a,'−')}. Write the amount after the first removal, then after the second.`,`從左至右計算${expr(a,'−')}。寫出第一次減去後的數，再寫第二次減去後的數。`),[a[0]-a[1],total(a,'-')],[P('After the first removal','第一次減去後'),P('After both removals','兩次減去後')],P('Remove the second number first, then remove the third number from what remains.','先減去第二個數，再從餘數減去第三個數。'),{operands:a,op:'-'});
const choice=(id,prompt,answer,options,hint)=>({id,type:'choice',prompt,answer,options,hint});
const story=(id,a,op,context)=>({...calc(id,a,op),prompt:context,visual:null,explain:true,hint:P('Say what each number counts. Choose joining, taking away or comparing; include the unit in your explanation.','說出各數表示甚麼。選擇合併、減去或比較，解釋時寫明單位。')});
const estimate=(id,a,op)=>({id,type:'estimate',mode:'calculation',operands:a,op,total:total(a,op),prompt:P('Estimate '+expr(a,op)+' before calculating exactly.','先估計'+expr(a,op)+'的結果，再準確計算。'),hint:P('Use nearby easy amounts or a sensible upper/lower bound. Explain your estimate; no fixed accuracy score.','可用附近容易計算的數，或合理的上限、下限。解釋你的估計，不設固定準確度分數。')});
const column=(a,op,result,carry)=>({kind:'column',a,op,result,carry});
const lessons=[
{id:'p2-carry',title:P('Add with exchanges','進位加法'),objective:[1],teach:[
 {text:P('For 248 + 176, align hundreds, tens and ones. Eight ones and six ones make 14 ones. Keep 4 ones and exchange 10 ones for 1 ten.','計算248＋176，百、十、個位對齊。8個一加6個一是14個一，留下4個一，把10個一換成1個十。'),visual:column([248,176],'+',undefined,[0,1,0])},
 {text:P('The tens now contain 4 + 7 + 1 = 12 tens. Keep 2 tens and exchange 10 tens for 1 hundred. Hundreds: 2 + 1 + 1 = 4. The sum is 424.','十位現在有4＋7＋1＝12個十，留下2個十，把10個十換成1個百。百位：2＋1＋1＝4，所以總和是424。'),visual:column([248,176],'+',424,[1,1,0])},
 {text:P('With three addends, a carry can be 2. For 126 + 237 + 148, the ones give 6 + 7 + 8 = 21: write 1 and carry 2 tens. Tens: 2 + 3 + 4 + 2 = 11. Hundreds: 1 + 2 + 1 + 1 = 5. Result: 511.','三個加數時，可能進2。126＋237＋148的個位：6＋7＋8＝21，寫1，向十位進2。十位：2＋3＋4＋2＝11；百位：1＋2＋1＋1＝5。答案是511。'),visual:column([126,237,148],'+',511,[1,2,0])}],
 practical:P('Build 248 and 176 with hundreds, tens and ones. Exchange the loose units and explain each carry. Then set out 126 + 237 + 148 on paper without a supplied grid.','用百、十、個積木砌出248和176，交換並解釋每次進位。再不依靠預設方格，在紙上列出126＋237＋148。'),
 together:[calc('a-g1',[125,148]),calc('a-g2',[216,137,128])],practice:{easy:[calc('a-e1',[124,138]),calc('a-e2',[205,127]),calc('a-e3',[350,170])],normal:[calc('a-n1',[278,145]),calc('a-n2',[146,237,128]),calc('a-n3',[398,247])],difficult:[calc('a-d1',[267,358,149]),calc('a-d2',[486,257]),calc('a-d3',[499,499])]}},
{id:'p2-smartadd',title:P('Choose helpful addition pairs','選擇方便計算的加數'),objective:[2],teach:[
 {text:P('For 198 + 37 + 2, join 198 and 2 first: 200. Then add 37 to get 237. Moving the counters changes the grouping, not the total.','198＋37＋2可先把198和2合成200，再加37得237。移動圓片只改變分組，不改變總數。'),visual:{kind:'track',values:['198 + 2 = 200','200 + 37 = 237']}},
 {text:P('For 49 + 126 + 51, 49 and 51 make 100. Add 126 to get 226. You may use another correct method; explain why yours helps.','49＋126＋51可先把49和51湊成100，再加126得226。其他正確方法也可以，說說你的方法有甚麼好處。'),visual:{kind:'track',values:['49 + 51 = 100','100 + 126 = 226']}},
 {text:P('Keep every addend exactly once. Check 198 + 37 + 2 in the original order: 198 + 37 = 235, then 235 + 2 = 237. Both ways agree. This freedom applies to addition; do not assume it works for subtraction.','每個加數只用一次。按原來次序檢查：198＋37＝235，再加2得237，兩種方法相同。這適用於加法，不要假設減法也一樣。')}],
 practical:P('Make cards 199, 46 and 1. Choose your own first pair, calculate both ways and explain the benefit. Try 48, 152 and 25 next. Record the pupil’s own choice rather than only following a supplied pair.','製作199、46和1數字卡，自選先加哪一對，用兩種方法計算並解釋好處，再試48、152和25。記錄學生自行選擇的方法，而不只跟從指定的一對。'),
 together:[smart('j-g1',[99,28,1],0,2),smart('j-g2',[48,125,52],0,2)],practice:{easy:[smart('j-e1',[39,24,1],0,2),smart('j-e2',[75,16,25],0,2),smart('j-e3',[198,11,2],0,2)],normal:[smart('j-n1',[49,126,51],0,2),smart('j-n2',[199,46,1],0,2),smart('j-n3',[125,48,75],0,2)],difficult:[smart('j-d1',[298,137,2],0,2),smart('j-d2',[47,253,128],0,1),smart('j-d3',[399,256,1],0,2)]}},
{id:'p2-borrow',title:P('Exchange a ten to subtract','退位減法'),objective:[3],teach:[
 {text:P('For 52 − 27, two ones are not enough to remove seven. Exchange one of the five tens for ten ones. The same 52 is now 4 tens and 12 ones. No extra amount was added.','52－27的2個一不夠減7個一，把5個十中的1個十換成10個一。同一個52現在是4個十和12個一，數量沒有增加。'),visual:{kind:'borrow',n:52}},
 {text:P('Remove 7 ones from 12 ones: 5 ones remain. Remove 2 tens from the remaining 4 tens: 2 tens remain. So 52 − 27 = 25. Do not keep all 5 tens after exchanging one.','12個一減7個一剩5個一，餘下的4個十減2個十剩2個十，所以52－27＝25。換走一個十後，不能仍保留5個十。'),visual:column([52,27],'−',25,[4,12])},
 {text:P('For 80 − 46, exchange one ten: 7 tens and 10 ones. Subtract to get 34. Check by joining the removed and remaining amounts: 46 + 34 = 80.','80－46先換走一個十，成為7個十和10個一，減後得34。把減去的數和餘數相加驗算：46＋34＝80。'),visual:{kind:'borrow',n:80}}],
 practical:P('Use tens bundles and single counters for 61 − 28. Show the exchange before removing any counters. Write your own column calculation and use addition to check it.','用十捆和單個圓片表示61－28，先展示交換，再拿走圓片。自行列直式，並用加法驗算。'),
 together:[calc('b-g1',[43,18],'-'),calc('b-g2',[70,26],'-')],practice:{easy:[calc('b-e1',[32,17],'-'),calc('b-e2',[54,28],'-'),calc('b-e3',[60,24],'-')],normal:[calc('b-n1',[71,36],'-'),calc('b-n2',[83,47],'-'),calc('b-n3',[90,58],'-')],difficult:[calc('b-d1',[92,67],'-'),calc('b-d2',[81,59],'-'),calc('b-d3',[40,39],'-')]}},
{id:'p2-substeps',title:P('Subtract in the stated order','按次序減去'),objective:[3],teach:[
 {text:P('82 − 37 − 18 means start with 82, remove 37, then remove 18. First 82 − 37 = 45; then 45 − 18 = 27. Work from left to right.','82－37－18表示從82開始，先減37，再減18。先算82－37＝45，再算45－18＝27，由左至右計算。'),visual:{kind:'track',values:['82 → 45 → 27']}},
 {text:P('With 12 counters, remove 5 and then 3: 4 remain. If you first find 5 − 3 = 2 and remove only 2 from 12, 10 remain. These are different actions, so the answers differ.','12個圓片先拿走5個，再拿走3個，剩4個。若先算5－3＝2，再從12拿走2個，則剩10個。動作不同，答案也不同。'),visual:{kind:'remove',n:12,a:5,b:3}},
 {text:P('Write the intermediate amount as well as the final amount. After each removal, ask “How many remain now?” Do not swap the numbers as you can in addition.','寫出中間的餘數和最後的餘數。每減一次，問「現在剩多少？」不要像加法那樣交換數的次序。')}],
 practical:P('Act out both counter stories with 12 counters. Explain why removing 5 and then 3 differs from removing only the difference between 5 and 3. Then model 72 − 28 − 19 and record each remainder.','用12個圓片演示兩種做法，解釋先拿走5個再拿走3個，為何不同於只拿走5和3之差。再演示72－28－19，記錄每次餘數。'),
 together:[chain('s2-g1',[62,27,18]),chain('s2-g2',[50,16,14])],practice:{easy:[chain('s2-e1',[40,12,8]),chain('s2-e2',[53,18,5]),chain('s2-e3',[61,24,7])],normal:[chain('s2-n1',[72,28,19]),chain('s2-n2',[80,36,17]),chain('s2-n3',[93,47,28])],difficult:[chain('s2-d1',[90,46,38]),chain('s2-d2',[81,35,29]),chain('s2-d3',[60,27,33])]}},
{id:'p2-stories',title:P('Choose a calculation and explain','選擇算式並解釋'),objective:[4],teach:[
 {text:P('A library receives 125, 236 and 147 books in three deliveries. These are joining amounts: 125 + 236 + 147 = 508. Say “The library receives 508 books altogether.”','圖書館三次收到125、236和147本書，要合併數量：125＋236＋147＝508。說「圖書館共收到508本書」。'),visual:column([125,236,147],'+',508)},
 {text:P('There are 72 tickets. First 28 are used, then 19. This is taking away twice: 72 − 28 = 44, then 44 − 19 = 25. Say “25 tickets remain.”','原有72張票，先用了28張，再用了19張，需減去兩次：72－28＝44，再算44－19＝25。說「還有25張票」。')},
 {text:P('One box has 63 pencils and another has 38. To find how many more, compare: 63 − 38 = 25. Say “The first box has 25 more pencils.” A bare number does not explain the question.','一盒有63枝鉛筆，另一盒有38枝。問多多少，是比較：63－38＝25。說「第一盒多25枝鉛筆」。只寫一個數未能解釋題意。')}],
 practical:P('Invent a joining or taking-away story. Say what each number means, write an expression and a full answer with a unit. An adult may transcribe your explanation and note the help given.','自編合併或減去的故事，說出每個數的意思，寫算式和有單位的完整答句。成人可代記解釋，並註明提供的協助。'),
 together:[story('w-g1',[146,128],'+',P('A club collects 146 cans on Monday and 128 on Tuesday. How many altogether?','小組星期一收集146個罐，星期二收集128個，一共多少個？')),story('w-g2',[64,29],'-',P('There are 64 cups; 29 are used. How many remain?','有64個杯，用了29個，還有多少個？'))],
 practice:{easy:[story('w-e1',[125,138],'+',P('Two classes collect 125 and 138 stamps. How many altogether?','兩班分別收集125和138枚郵票，共多少枚？')),story('w-e2',[52,26],'-',P('A tray holds 52 cakes; 26 are sold. How many remain?','盤上有52件蛋糕，賣出26件，剩多少件？')),story('w-e3',[61,37],'-',P('One team has 61 points and another 37. How many more points does the first team have?','一隊有61分，另一隊37分，第一隊多多少分？'))],normal:[story('w-n1',[118,237,145],'+',P('Three deliveries contain 118, 237 and 145 books. How many books altogether?','三次送來118、237和145本書，共多少本？')),story('w-n2',[82,27,18],'-',P('There are 82 stickers. Give away 27, then 18. How many remain?','有82張貼紙，先送出27張，再送出18張，剩多少張？')),story('w-n3',[73,48],'-',P('One shelf has 73 books and another 48. How many fewer books are on the second shelf?','第一架有73本書，第二架48本，第二架少多少本？'))],difficult:[story('w-d1',[267,148,236],'+',P('Three groups plant 267, 148 and 236 seeds. How many seeds altogether?','三組分別種267、148和236粒種子，共多少粒？')),story('w-d2',[90,37,28],'-',P('There are 90 beads. Use 37 for one model, then 28 for another. How many remain?','有90粒珠，第一個模型用37粒，第二個用28粒，剩多少粒？')),story('w-d3',[80,56],'-',P('A box has 80 red counters and 56 blue counters. How many more red counters?','盒內有80個紅圓片和56個藍圓片，紅圓片多多少個？'))]}},
{id:'p2-roughcheck',title:P('Estimate and check results','估算與驗算'),objective:[1,3,4],teach:[
 {text:P('After exact calculation practice, estimate 287 + 196 using 300 + 200 = 500. Both addends were increased, so the exact sum is below 500. It cannot be 883.','先學準確計算，再用300＋200＝500估287＋196。兩個加數都調大了，準確和必小於500，不會是883。')},
 {text:P('For 81 − 39, think about 80 − 40 = 40. Record “about 40” and your reason first. Then calculate exactly: 42. The estimate helps you check the size, not replace the exact answer.','81－39可想作約80－40＝40。先記錄「約40」和理由，再準確算得42。估計幫助檢查大小，不代替準確答案。')},
 {text:P('There can be several sensible estimates. Explain which nearby amounts or bounds you used. Keep the first estimate, check the exact result, then discuss how your method helped. No formal rounding rule or fixed tolerance is required.','合理估計可以有多個。解釋使用哪些附近的數或範圍。保留首次估計，驗證準確答案，再討論方法是否有幫助。不要求固定四捨五入規則或誤差範圍。')}],
 practical:P('Ask an adult for a fresh addition or two-digit subtraction problem. Estimate aloud before writing exact columns. Predict, calculate, compare and explain. Have the adult record whether the prediction truly came first.','請成人提供一道新的加法或兩位數減法題。先口述估計，再列直式準確計算。預測、計算、比較、解釋，請成人記錄是否真的先作預測。'),
 together:[estimate('r-g1',[287,196],'+'),estimate('r-g2',[81,39],'-')],practice:{easy:[estimate('r-e1',[198,104],'+'),estimate('r-e2',[62,29],'-'),estimate('r-e3',[305,192],'+')],normal:[estimate('r-n1',[248,176],'+'),estimate('r-n2',[83,47],'-'),estimate('r-n3',[126,237,148],'+')],difficult:[estimate('r-d1',[399,256,1],'+'),estimate('r-d2',[82,37,18],'-'),estimate('r-d3',[71,28],'-')]}}
];
// Retain old question IDs for saved work, outside the active lessons.
const priorPractice=[];
const tasks=[
  [
    "Three boxes hold 49, 126 and 51 beads. How many beads are there altogether?",
    "三盒分別有49、126和51顆珠子。共有多少顆？",
    "226",
    "Which two boxes make exactly 100?",
    "哪兩盒合共有100顆？",
    "Pair 49 with 51 to make 100. Add 126 to get 226 beads.",
    "49和51湊成100，再加126，共226顆。"
  ],
  [
    "May collected 46 stamps on Monday, 99 on Tuesday and 1 on Wednesday. How many stamps did she collect in all?",
    "小美星期一收集46枚郵票，星期二99枚，星期三1枚。三天共收集多少枚郵票？",
    "146",
    "Look for two days that make a full hundred.",
    "找出合計剛好100枚郵票的兩天。",
    "99 + 1 = 100. Add Monday’s 46 to get 146 stamps.",
    "99 + 1 = 100，再加星期一的46枚，共146枚郵票。"
  ],
  [
    "A school collects 125 cans, then 75 more, then 48 more. How many cans did it collect?",
    "學校先收集125個罐，再收集75個，最後收集48個。共收集多少個？",
    "248",
    "How many hundreds are there after the first two collections?",
    "首兩次合共有幾個百？",
    "125 + 75 = 200. The last 48 bring the total to 248 cans.",
    "125 + 75 = 200，再加最後的48個，共248個罐。"
  ],
  [
    "Three teams scored 98, 65 and 37 points. Bo changed 98 to 100 and 37 to 35. What is the total score of the three teams?",
    "三隊分別得98、65和37分。小寶把98改成100，37改成35。三隊原來的總分是多少？",
    "200",
    "One team gains 2 and another loses 2. What happens to the total?",
    "一隊加2分，另一隊減2分，總分有甚麼變化？",
    "Moving 2 points from 37 to 98 keeps the total. Now 100 + 65 + 35 = 200.",
    "從37分移2分給98分，總分不變。100 + 65 + 35 = 200分。"
  ],
  [
    "48 + □ + 52 = 173. Which number is hidden?",
    "48 + □ + 52 = 173。方格內是甚麼數？",
    "73",
    "Add the two visible numbers. What is still missing from 173?",
    "先把兩個看得見的數相加。還差多少才到173？",
    "48 + 52 = 100. The missing number is 173 − 100 = 73.",
    "48 + 52 = 100，所以方格內是173 − 100 = 73。"
  ],
  [
    "Jo adds 199 + 31 + 1. She writes 200 + 32. By how much is her answer too large?",
    "小欣計算199 + 31 + 1，寫成200 + 32。她的答案比正確答案多多少？",
    "1",
    "If the 1 joins 199, can it join 31 too?",
    "把1加到199後，還可以把同一個1加到31嗎？",
    "199 + 1 = 200, leaving 31. Jo counted the 1 twice, so 232 is 1 more than 231.",
    "199 + 1 = 200，餘下31。小欣把1加了兩次，232比231多1。"
  ],
  [
    "There are 71 stickers. May gives away 36. How many are left?",
    "小美有71張貼紙，送出36張，還有多少張？",
    "35",
    "Exchange one ten. How many ones do you have now?",
    "把1個十換成10個一。現在有多少個一？",
    "Write 71 as 6 tens and 11 ones. 11 − 6 = 5 ones and 6 − 3 = 3 tens. That leaves 35 stickers.",
    "71是6個十和11個一。個位11 − 6 = 5，十位6 − 3 = 3，剩35張貼紙。"
  ],
  [
    "One shelf holds 83 books and another holds 47. How many more books are on the first shelf?",
    "第一層有83本書，第二層有47本。第一層比第二層多多少本？",
    "36",
    "Match one book from each shelf at a time. Which shelf has books left?",
    "把兩層的書一一配對。哪一層有書剩下？",
    "83 is 7 tens and 13 ones. Take away 4 tens and 7 ones. The extra 3 tens and 6 ones make 36 books.",
    "83是7個十和13個一。減去4個十和7個一，餘下3個十和6個一，即多36本。"
  ],
  [
    "A puzzle has 90 pieces. Kai has put in 58. How many more does he need?",
    "拼圖共有90塊。小啟已拼好58塊，還欠多少塊？",
    "32",
    "Write 90 as 8 tens and 10 ones.",
    "把90寫成8個十和10個一。",
    "90 is 8 tens and 10 ones. Subtract 5 tens and 8 ones. That leaves 3 tens and 2 ones, or 32 pieces.",
    "90是8個十和10個一。減去5個十和8個一，剩3個十和2個一，即32塊。"
  ],
  [
    "For 92 − 67, Bo gets 35. He used 12 ones but kept 9 tens. What is the correct difference?",
    "小寶計算92 − 67得35。他用了12個一，卻仍保留9個十。正確的差是多少？",
    "25",
    "Where did the extra ten ones come from?",
    "多出的10個一是從哪裏來的？",
    "Exchanging one ten leaves 8 tens, so 92 is 8 tens and 12 ones. 12 − 7 = 5 and 8 − 6 = 2. The difference is 25.",
    "退位後只剩8個十。92是8個十和12個一。個位12 − 7 = 5，十位8 − 6 = 2，差是25。"
  ],
  [
    "A box had 80 pencils. After some were taken out, 46 remained. How many were taken out?",
    "盒內原有80枝鉛筆，取走一些後還有46枝。取走了多少枝？",
    "34",
    "The missing pencils and the 46 left make 80.",
    "取走的和剩下的46枝合共是80枝。",
    "80 − 46 = 34 pencils taken out. Check by putting them back. 46 + 34 = 80.",
    "取走了80 − 46 = 34枝鉛筆。把它們放回去驗算，46 + 34 = 80。"
  ],
  [
    "I change 63 − 28 to 63 − 30. How much do I add back to get the original answer?",
    "我把63 − 28改成63 − 30。要加回多少才得到原來的答案？",
    "2",
    "Compare the amount removed with the amount you meant to remove.",
    "比較實際減去的數和原來要減去的數。",
    "30 − 28 = 2, so you took away 2 too many. Add 2 back to 33 to get 35.",
    "30 − 28 = 2，即多減了2。把2加回去，33 + 2 = 35。"
  ],
  [
    "There were 72 oranges. A shop sold 28 in the morning and 19 in the afternoon. How many were left?",
    "店裏有72個橙，上午賣出28個，下午賣出19個，還有多少個？",
    "25",
    "How many were left at noon? Start the afternoon with that many.",
    "中午剩下多少個？下午從這個數開始。",
    "At noon 72 − 28 = 44 oranges remained. After the afternoon sale, 44 − 19 = 25 remained.",
    "中午剩72 − 28 = 44個橙。下午賣出19個後，剩44 − 19 = 25個。"
  ],
  [
    "A jar holds 80 beads. Take 36 for a necklace and 17 for a bracelet. How many remain in the jar?",
    "瓶裏有80顆珠子。做頸鏈用去36顆，做手鏈用去17顆。瓶裏還有多少顆？",
    "27",
    "Both groups leave the jar. Count each group once.",
    "兩組珠子都從瓶裏取走，每組只計一次。",
    "After the necklace, 80 − 36 = 44 beads remain. The bracelet leaves 44 − 17 = 27.",
    "做完頸鏈剩80 − 36 = 44顆珠子。做完手鏈剩44 − 17 = 27顆。"
  ],
  [
    "A bus has 93 seats. 47 children and 28 adults sit down. How many seats are empty?",
    "巴士有93個座位。47名小朋友和28名成人各坐一個座位。還有多少個空位？",
    "18",
    "First find the empty seats after the children sit down.",
    "先找出小朋友坐下後還有多少個空位。",
    "After the children sit down, 93 − 47 = 46 seats are empty. Then 46 − 28 = 18 seats stay empty.",
    "小朋友坐下後有93 − 47 = 46個空位。成人坐下後還有46 − 28 = 18個空位。"
  ],
  [
    "Of 90 tickets, 46 sold in the morning. After the afternoon sale, 6 were left. How many sold in the afternoon?",
    "原有90張票，上午售出46張，下午售票後還剩6張。下午售出多少張？",
    "38",
    "Find the tickets left at noon. The last 6 were never sold.",
    "先求中午剩下的票數。最後6張沒有售出。",
    "At noon 90 − 46 = 44 tickets remained. Six were left unsold, so 44 − 6 = 38 sold in the afternoon.",
    "中午剩90 − 46 = 44張票。最後有6張沒賣出，所以下午售出44 − 6 = 38張。"
  ],
  [
    "There are 64 cards. Jo gives 18 to Lee and 12 to Sam. Bo says 58 cards remain because 18 − 12 = 6. How many really remain?",
    "小欣有64張卡，送給小李18張和小明12張。小寶說18 − 12 = 6，所以剩58張。實際剩多少張？",
    "34",
    "Did the 12 cards leave Jo or come back to her?",
    "那12張卡是送出的，還是收回的？",
    "Both groups left Jo. She gave away 18 + 12 = 30 cards, leaving 64 − 30 = 34.",
    "兩次都是送出卡片，共送出18 + 12 = 30張，剩64 − 30 = 34張。"
  ],
  [
    "There were 75 balloons. Some burst before lunch and 16 burst after lunch. Then 32 remained. How many burst before lunch?",
    "原有75個氣球。午飯前有一些爆破，午飯後再有16個爆破，最後剩32個。午飯前有多少個爆破？",
    "27",
    "Put back the 16 in your mind. How many were there at lunchtime?",
    "想像把16個放回去。午飯時有多少個氣球？",
    "At lunch there were 32 + 16 = 48 balloons. Before lunch 75 − 48 = 27 had burst.",
    "午飯時有32 + 16 = 48個氣球，所以午飯前有75 − 48 = 27個氣球爆破。"
  ]
];
['p2-smartadd','p2-borrow','p2-substeps'].forEach((id,k)=>{
 const p=lessons.find(l=>l.id===id).practice;
 ['normal','difficult'].forEach((level,j)=>{
  priorPractice.push(...p[level]);
  p[level]=p[level].map((old,i)=>{
   const [en,zh,answer,h,c,why,whyZh]=tasks[6*k+3*j+i];
   return {id:old.id+'-r2',type:'number',prompt:P(en,zh),answer,hint:P(h,c),solution:P(why,whyZh),explain:j===1};
  });
 });
});
const check=[calc('ac-1',[357,268]),calc('ac-2',[158,267,196]),smart('ac-3',[299,148,1],0,2),smart('ac-4',[64,136,87],0,1),calc('ac-5',[73,46],'-'),calc('ac-6',[90,67],'-'),chain('ac-7',[84,36,29]),choice('ac-8',P('Start with 15 counters. Remove 6, then 4. Which action matches?','從15個圓片開始，先拿走6個，再拿走4個。哪個動作相符？'),'twice',[['twice',P('Remove 6, then remove another 4','先拿走6個，再拿走4個')],['difference',P('Find 6 − 4 and remove only 2','先算6－4，只拿走2個')]],P('Two removals must both happen.','兩次減去都要進行。')),story('ac-9',[168,237,129],'+',P('Three classes collect 168, 237 and 129 bottles. How many bottles altogether?','三班分別收集168、237和129個瓶，共多少個？')),story('ac-10',[86,39],'-',P('One team has 86 points, another 39. How many more points does the first team have?','一隊有86分，另一隊39分，第一隊多多少分？')),choice('ac-11',P('Why cannot 883 be the result of 289 + 197?','為何289＋197的答案不可能是883？'),'bound',[['bound',P('Both amounts are below 300 and 200, so the sum is below 500','兩數分別小於300和200，總和必小於500')],['last',P('The last digit alone proves it','只看最後一位就能證明')]],P('Use a size bound before recalculating.','先用大小範圍判斷，再重算。')),choice('ac-12',P('What should you record before revealing an exact result?','揭示準確答案前，應先記錄甚麼？'),'reason',[['reason',P('An estimate and why it is sensible','估計及合理的理由')],['copy',P('Copy the exact answer as an estimate','把準確答案抄成估計')]],P('Keep the prediction separate from the check.','把預測與驗證分開。'))];
const reasoningTasks={
  "a-n1": {
    "id": "a-n1-r2",
    "type": "number",
    "prompt": [
      "A library has 278 books and gets 145 more. How many books now?",
      "圖書館原有278本書，再添145本。現在有多少本書？"
    ],
    "answer": "423",
    "hint": [
      "Check both columns for exchanges.",
      "檢查個位和十位是否都要進位。"
    ],
    "solution": [
      "8 + 5 gives 13 ones. Then 7 + 4 + 1 gives 12 tens. The total is 423 books.",
      "8加5得13個一，十位7加4再加進位的1，得12個十。共有423本書。"
    ],
    "explain": true
  },
  "a-n2": {
    "id": "a-n2-r2",
    "type": "number",
    "prompt": [
      "Three teams score 146, 237 and 128 points. What is their total score?",
      "三隊分別得146、237和128分。三隊合共得多少分？"
    ],
    "answer": "511",
    "hint": [
      "Can the ones make more than one ten?",
      "個位相加可換成多於一個十嗎？"
    ],
    "solution": [
      "6 + 7 + 8 = 21. Carry 2 tens. The tens give 4 + 3 + 2 + 2 = 11. The total is 511 points.",
      "個位6＋7＋8＝21，進2個十。十位4＋3＋2＋2＝11，再進1個百，共511分。"
    ],
    "explain": true
  },
  "a-n3": {
    "id": "a-n3-r2",
    "type": "number",
    "prompt": [
      "398 children and 247 adults enter a park. How many people enter?",
      "398名兒童和247名成人進入公園。共有多少人入園？"
    ],
    "answer": "645",
    "hint": [
      "Try making 398 into a round hundred.",
      "試把398湊成整百。"
    ],
    "solution": [
      "Move 2 from 247 to 398. Now 400 + 245 = 645 people.",
      "從247取出2加到398，得400＋245＝645，共645人。"
    ],
    "explain": true
  },
  "a-d1": {
    "id": "a-d1-r2",
    "type": "number",
    "prompt": [
      "Kit says 486 + 257 = 733. What is the correct sum? Explain the missing exchange.",
      "阿傑說486＋257＝733。正確的和是多少？解釋他漏了哪次進位。"
    ],
    "answer": "743",
    "hint": [
      "What happens to the ten made by the ones?",
      "個位湊成的十去了哪裏？"
    ],
    "solution": [
      "6 + 7 = 13. Kit missed the extra ten. 8 + 5 + 1 = 14 tens, so the sum is 743.",
      "6＋7＝13，漏了進位的1個十。十位8＋5＋1＝14，所以和是743。"
    ],
    "explain": true
  },
  "a-d2": {
    "id": "a-d2-r2",
    "type": "number",
    "prompt": [
      "In 2□7 + 156 = 443, what digit is hidden? Explain how you know.",
      "2□7＋156＝443，方格內是哪個數字？ 說明理由。"
    ],
    "answer": "8",
    "hint": [
      "Include the carry from 7 + 6.",
      "記得計入7加6的進位。"
    ],
    "solution": [
      "Carry 1 ten. We need 14 tens, so the missing digit is 14 − 5 − 1 = 8. Check 287 + 156 = 443.",
      "個位進1個十。十位共需14個十，所以填14－5－1＝8。驗算：287＋156＝443。"
    ],
    "explain": true
  },
  "a-d3": {
    "id": "a-d3-r2",
    "type": "number",
    "prompt": [
      "Add 267, 358 and 149. How many tens must you carry from the ones column? Explain how you know.",
      "把267、358和149相加。由個位要進多少個十？ 說明理由。"
    ],
    "answer": "2",
    "hint": [
      "Group all the ones into tens and spare ones.",
      "把所有一分成整十和餘下的個位。"
    ],
    "solution": [
      "7 + 8 + 9 = 24. Write 4 ones and carry 2 tens.",
      "7＋8＋9＝24，寫下4，進2個十。"
    ],
    "explain": true
  },
  "w-n1": {
    "id": "w-n1-r2",
    "type": "number",
    "prompt": [
      "A school receives 118 books on Monday, 237 on Tuesday and 145 on Friday. How many books arrive in all?",
      "學校星期一收到118本書，星期二收到237本，星期五收到145本。共收到多少本書？"
    ],
    "answer": "500",
    "hint": [
      "What does each delivery do to the total?",
      "每次收書後，總數怎樣改變？"
    ],
    "solution": [
      "118 + 237 = 355 books. Add the last delivery to get 355 + 145 = 500 books.",
      "首兩次共118＋237＝355本，再加最後一次，355＋145＝500本。"
    ],
    "explain": true
  },
  "w-n2": {
    "id": "w-n2-r2",
    "type": "number",
    "prompt": [
      "Of 82 stickers, 27 go to one class and 18 to another. How many are left?",
      "有82張貼紙，分給一班27張，另一班18張。還剩多少張？"
    ],
    "answer": "37",
    "hint": [
      "Find how many left the pile altogether.",
      "先想想共分出了多少張。"
    ],
    "solution": [
      "27 + 18 = 45 stickers given out. 82 − 45 = 37 left.",
      "共分出27＋18＝45張，剩下82－45＝37張。"
    ],
    "explain": true
  },
  "w-n3": {
    "id": "w-n3-r2",
    "type": "number",
    "prompt": [
      "One shelf holds 73 books and another holds 48. How many books must be added to the second shelf to match the first?",
      "第一層有73本書，第二層有48本。第二層要加多少本才和第一層一樣多？"
    ],
    "answer": "25",
    "hint": [
      "Find the gap between the two counts.",
      "找出兩層書本數量的差。"
    ],
    "solution": [
      "73 − 48 = 25 books. Check 48 + 25 = 73.",
      "73－48＝25本。驗算：48＋25＝73。"
    ],
    "explain": true
  },
  "w-d1": {
    "id": "w-d1-r2",
    "type": "number",
    "prompt": [
      "After giving away 28 cards and then getting 17 cards, I have 52. How many did I start with? Explain how you know.",
      "我送出28張卡，再收到17張，現在有52張。原有多少張？ 說明理由。"
    ],
    "answer": "63",
    "hint": [
      "Undo the last event first.",
      "先倒推最後發生的事。"
    ],
    "solution": [
      "Before getting 17, I had 52 − 17 = 35. Before giving cards away, I had 35 + 28 = 63.",
      "收到17張前有52－17＝35張。送出前有35＋28＝63張。"
    ],
    "explain": true
  },
  "w-d2": {
    "id": "w-d2-r2",
    "type": "number",
    "prompt": [
      "A box has 80 red and 56 blue counters. How many red counters must I swap for the same number of blue ones to make the counts equal? Explain how you know.",
      "盒內有80個紅色和56個藍色圓片。要用多少個紅色圓片換取同樣數量的藍色圓片，兩色才一樣多？ 說明理由。"
    ],
    "answer": "12",
    "hint": [
      "How does one swap change the gap?",
      "每換一個，兩色相差的數量怎樣改變？"
    ],
    "solution": [
      "The gap is 24. Each swap closes it by 2. With 12 swaps, 80 − 12 and 56 + 12 both give 68.",
      "原本相差24個，每換一個，差距縮小2個。換12個後，80－12和56＋12都等於68。"
    ],
    "explain": true
  },
  "w-d3": {
    "id": "w-d3-r2",
    "type": "number",
    "prompt": [
      "There are 90 beads. Two models use 37 and 28 beads. We need 44 beads for a third. How many more beads must we get? Explain how you know.",
      "有90粒珠子，兩個模型分別用了37粒和28粒。第三個模型要44粒。還欠多少粒？ 說明理由。"
    ],
    "answer": "19",
    "hint": [
      "Is the number left the same as the number needed from elsewhere?",
      "餘下的數量就是還欠的數量嗎？"
    ],
    "solution": [
      "90 − 37 − 28 = 25 beads left. The shortfall is 44 − 25 = 19 beads.",
      "剩下90－37－28＝25粒，所以還欠44－25＝19粒。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(q=>reasoningTasks[q.id]||q);
}
const estimateTasks={
  "r-n1": {
    "id": "r-n1-r2",
    "prompt": [
      "A library has 248 storybooks and 176 comics. About how many books altogether?",
      "圖書館有248本故事書和176本漫畫書。合共約有多少本書？"
    ],
    "hint": [
      "Choose nearby numbers that are easy to add.",
      "選兩個接近原數又容易相加的數。"
    ],
    "solution": [
      "250 + 180 = 430. Both numbers went up, by 2 and 4. Take off 6 to get 424.",
      "250 + 180 = 430。兩數分別多了2和4，減去6得424。"
    ]
  },
  "r-n2": {
    "id": "r-n2-r2",
    "prompt": [
      "A bus has 83 seats. There are 47 seated passengers. About how many seats are empty?",
      "巴士有83個座位，47人已坐下。約有多少個空位？"
    ],
    "hint": [
      "Think about the gap between two nearby tens.",
      "想想兩個相近的整十數相差多少。"
    ],
    "solution": [
      "80 − 50 = 30. There are 3 more seats and 3 fewer passengers, so 30 + 6 = 36.",
      "80 − 50 = 30。座位多3個，乘客少3人，所以空位有30 + 6 = 36個。"
    ]
  },
  "r-n3": {
    "id": "r-n3-r2",
    "prompt": [
      "Three teams collect 126, 237 and 148 cans. Estimate the total number of cans.",
      "三隊分別收集126、237和148個罐。估計合共收集多少個罐。"
    ],
    "hint": [
      "Look for two easy amounts to combine first.",
      "找兩個容易先合併的數。"
    ],
    "solution": [
      "130 + 150 + 240 = 520. The increases are 4, 2 and 3. Subtract 9 to get 511.",
      "130 + 150 + 240 = 520。分別多算4、2和3，減去9得511。"
    ]
  },
  "r-d1": {
    "id": "r-d1-r2",
    "prompt": [
      "Estimate 399 + 256 + 1. May replaces 399 with 400 and still adds 1. How does that affect the total? Explain.",
      "估計399 + 256 + 1。小美把399改為400，仍加上1。總和會有甚麼變化？解釋原因。"
    ],
    "hint": [
      "Where could the extra 1 come from?",
      "多出來的1可以從哪裏取得？"
    ],
    "solution": [
      "400 + 260 gives about 660. Pairing 399 with 1 gives exactly 400. Adding 1 again gives 657 instead of 656.",
      "400 + 260約為660。399和1合成400，正確總和是656。再加1便得657，多算了1。"
    ]
  },
  "r-d2": {
    "id": "r-d2-r2",
    "prompt": [
      "Estimate how many of 82 tickets remain after selling 37 and then 18. Bo gets 63 using 82 − 37 + 18. Explain his mistake.",
      "82張票先賣出37張，再賣出18張。估計餘下多少張。小寶用82 − 37 + 18得63。解釋錯處。"
    ],
    "hint": [
      "Should the second sale increase the number left?",
      "第二次賣票後，餘票會增多嗎？"
    ],
    "solution": [
      "80 − 40 − 20 gives about 20. Both sales reduce the stock. 82 − 37 = 45 and 45 − 18 = 27.",
      "80 − 40 − 20約為20。兩次賣票都令餘票減少。82 − 37 = 45，45 − 18 = 27。"
    ]
  },
  "r-d3": {
    "id": "r-d3-r2",
    "prompt": [
      "Estimate 71 − 28. Lin says 70 − 30 must be too high because 30 is bigger than 28. Is that right? Explain.",
      "估計71 − 28。小蓮說30比28大，所以70 − 30的估計一定偏高。對嗎？解釋原因。"
    ],
    "hint": [
      "What happens when you take away more?",
      "減去的數大了，差會怎樣變？"
    ],
    "solution": [
      "70 − 30 = 40. Starting with 1 less and taking away 2 more makes this 3 too low. The difference is 43.",
      "70 − 30 = 40。開始時少了1，又多減2，結果少了3。正確的差是43。"
    ]
  }
};
for(const level of ['normal','difficult']){
 const practice=lessons.find(l=>l.id==='p2-roughcheck').practice;
 practice[level]=practice[level].map(q=>estimateTasks[q.id]?{...q,...estimateTasks[q.id]}:q);
}
const data={version:1,path:'arithmetic',storageKey:'mathquiz-p2-arithmetic-v1',code:'2N2',title:P('Add, subtract and explain','加、減與解釋'),checkTitle:P('Addition and subtraction check','加減法小測'),intro:P('Build on hundreds. Practise exchanges, choose useful methods and explain your calculations. Every lesson is open.','承接百位概念，練習交換、選擇合適方法並解釋計算。各課節均可自由選擇。'),activity:'activities/p2-addition-subtraction-ii.html',checkRevisits:[0,0,1,1,2,2,3,3,4,4,5,5],lessons,check,levels:['easy','normal','difficult'],all:[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check,...priorPractice]};
root.MathQuizP2Arithmetic=data;if(typeof module!=='undefined')module.exports=data;
})(typeof window!=='undefined'?window:globalThis);
