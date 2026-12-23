((root)=>{'use strict';
const P=(en,zh)=>[en,zh],V=(a,b)=>({kind:'multarray',rows:a,cols:b});
const fact=(id,a,b)=>({id,type:'number',a,b,answer:String(a*b),prompt:P(`Find ${a} × ${b}. Choose a method that helps you.`,`求${a} × ${b}，選擇適合自己的方法。`),hint:P(a===0||b===0?'No objects altogether gives a product of zero.':a===1||b===1?'One group keeps its number of objects; one object in each group also counts the groups.':`Build ${a} equal groups of ${b}, or use a nearby fact and explain the change.`,a===0||b===0?'全部沒有物件，積就是零。':a===1||b===1?'一組的物件數不變；每組一個物件，總數也等於組數。':`擺${a}組，每組${b}個，或用鄰近算式推算，解釋改變。`)});
const split=(id,a,b,k,op='+')=>({id,type:'parts',a,b,k,op,answer:[(op==='+'?k:10)*b,(op==='+'?a-k:10-a)*b,a*b].join(','),labels:[P('First part total','第一部分總數'),P(op==='+'?'Part to add':'Part to remove',op==='+'?'要加的部分':'要拿走的部分'),P('Product','積')],prompt:P(op==='+'?`Build ${a} groups of ${b} as ${k} groups and ${a-k} groups. Find both parts, then the total.`:`Start with 10 groups of ${b}. Remove ${10-a} group(s) to leave ${a} groups. Find the starting total, removed total and product.`,op==='+'?`把${a}組每組${b}個分成${k}組和${a-k}組，求兩部分及總數。`:`先擺10組，每組${b}個，拿走${10-a}組，剩${a}組。求原來總數、拿走的數量和積。`),hint:P('Count each part. Add the two parts, or subtract the removed part, without changing the number in each group.','點算各部分，合併兩部分或減去拿走的部分，每組數量不變。'),visual:{kind:'factsplit',a,b,k,op}});
const sentence=(id,a,b,en,zh)=>({...fact(id,a,b),type:'parts',labels:[P('First number','第一個數'),P('Second number','第二個數'),P('Total objects','物件總數')],answer:`${a},${b},${a*b}`,accept:[`${a},${b},${a*b}`,`${b},${a},${a*b}`],prompt:P(en,zh),hint:P('Use the two numbers from the situation and their product. Either factor order is valid. Explain what each number counts and give a unit.','用情境中的兩個數和它們的積，兩個因數次序都可。解釋各數代表甚麼，並說出單位。'),explain:true,story:true});
const choice=(id,en,zh,answer,options,hintEn,hintZh)=>({id,type:'choice',prompt:P(en,zh),answer,options:options.map(([v,e,z])=>[v,P(e,z)]),hint:P(hintEn,hintZh),explain:true});
const zeroModel=(a,b)=>({kind:'factzero',a,b});
const explained=q=>({...q,explain:true});
const lesson=(id,title,teach,practical,together,easy,normal,difficult,workshop)=>({id,title,objective:[2,3,4,5],teach,practical,together,practice:{easy,normal,difficult},...(workshop?{workshop}:{})});
const lessons=[
lesson('p2-facts34',P('Build the 3 and 4 facts','建立3和4的算式'),[
 {text:P('Work on one family at a time. For three groups, use two groups and one more: 3 × 6 = 12 + 6 = 18. Build the two parts with counters.','每次研究一組算式。三組可用兩組加一組：3 × 6＝12＋6＝18。用圓片擺出兩部分。'),visual:{kind:'factsplit',a:3,b:6,k:2,op:'+'}},
 {text:P('In another short session, double two groups to make four: 4 × 6 = 12 + 12 = 24. Each part has two rows of six.','另一次短課節，把兩組加倍成四組：4 × 6＝12＋12＝24，每部分有兩行，每行六個。'),visual:{kind:'factsplit',a:4,b:6,k:2,op:'+'}},
 {text:P('Try 3 × 7 and 4 × 7 with objects. Turn each array to connect 7 × 3 and 7 × 4. Explain the parts before covering them and finding the product again.','用實物試3 × 7和4 × 7，轉動排列，連繫7 × 3及7 × 4。先解釋各部分，再遮起來重新求積。'),visual:V(4,7)}],
 P('Use two colours or separate trays to show 2 groups plus 1, then 2 groups plus 2. Choose a new group size and explain. Record counted, derived, recalled or looked up; a correct answer does not identify the method.','用兩種顏色或不同盤表示兩組加一組，再擺兩組加兩組。自選每組數量並解釋，記錄點算、推算、記得或查表；答對不代表用了哪種方法。'),
 [split('f34-g1',3,4,2),split('f34-g2',4,5,2)],
 [split('f34-e1',3,2,2),fact('f34-e2',3,5),split('f34-e3',4,3,2)],
 [fact('f34-n1',3,8),fact('f34-n2',4,7),fact('f34-n3',9,3)],
 [explained(fact('f34-d1',4,9)),explained(fact('f34-d2',3,7)),sentence('f34-d3',4,8,'Four trays each hold 8 buns. Write a multiplication statement and explain the total buns.','四盤每盤8個包，寫乘法算式並解釋包的總數。')]),
lesson('p2-facts68',P('Double to build 6 and 8 facts','用加倍建立6和8的算式'),[
 {text:P('Six groups can be made from three groups and another three. If 3 × 7 = 21, then 6 × 7 = 21 + 21 = 42. Keep seven objects in each group.','六組可由三組加三組組成。3 × 7＝21，所以6 × 7＝21＋21＝42，每組仍有七個。'),visual:{kind:'factsplit',a:6,b:7,k:3,op:'+'}},
 {text:P('Later, build eight groups from four and four. If 4 × 6 = 24, then 8 × 6 = 24 + 24 = 48. The number of groups doubles; the group size stays six.','之後用四組加四組建立八組。4 × 6＝24，所以8 × 6＝24＋24＝48。組數加倍，每組仍是六個。'),visual:{kind:'factsplit',a:8,b:6,k:4,op:'+'}},
 {text:P('You can instead add one group to a known neighbour. To move from 6 × 4 to 7 × 4, add four, not one. Explain why with an extra tray.','也可在已知鄰近算式加一組。從6 × 4到7 × 4，應加四，不是加一；用多一個盤解釋。'),visual:{kind:'track',values:['6 × 4 = 24','24 + 4 = 28','7 × 4 = 28']}}],
 P('Make a 3-row array and copy it to form 6 rows. On another day copy 4 rows to form 8. Predict the product before counting. Explain what doubled and what stayed the same.','擺三行，再擺相同三行成六行。另一天把四行加倍成八行，先預測積再點算，解釋甚麼加倍、甚麼不變。'),
 [split('f68-g1',6,4,3),split('f68-g2',8,3,4)],
 [fact('f68-e1',6,2),split('f68-e2',6,5,3),split('f68-e3',8,2,4)],
 [fact('f68-n1',6,7),fact('f68-n2',8,4),fact('f68-n3',8,5)],
 [explained(fact('f68-d1',8,8)),explained(fact('f68-d2',6,9)),sentence('f68-d3',8,7,'Eight boxes each have 7 pencils. Write the multiplication and explain the total pencils.','八盒每盒7枝鉛筆，寫乘法算式並解釋鉛筆總數。')]),
lesson('p2-facts79',P('Use nearby facts for 7 and 9','用鄰近算式建立7和9'),[
 {text:P('Seven groups can be split into five and two. For 7 × 6, use 5 × 6 = 30 and 2 × 6 = 12. Altogether there are 42 counters.','七組可分成五組和兩組。7 × 6可用5 × 6＝30和2 × 6＝12，共42個圓片。'),visual:{kind:'factsplit',a:7,b:6,k:5,op:'+'}},
 {text:P('In another session, make ten groups and remove one to get nine. 9 × 7 = 70 − 7 = 63. Remove a whole group of seven, not just one counter.','另一次課節先擺十組，再拿走一組得九組。9 × 7＝70－7＝63。要拿走整組七個，不是只拿走一個圓片。'),visual:{kind:'factsplit',a:9,b:7,k:10,op:'-'}},
 {text:P('Choose a method you can explain. For 7 × 8, five groups and two groups give 40 + 16 = 56. Turning the array also gives 8 × 7 = 56.','選擇自己能解釋的方法。7 × 8可分成五組和兩組：40＋16＝56。轉動排列也得8 × 7＝56。'),visual:V(7,8)}],
 P('Build 7 groups as 5 and 2. Later build 10 groups, remove one and explain the 9 fact. Choose an unfamiliar fact; say which known fact helped. Keep oral evidence separate.','把七組分成五組和兩組；之後擺十組，拿走一組並解釋9的算式。選一條不熟悉的算式，說出用哪條已知算式幫助，口述證據另記。'),
 [split('f79-g1',7,4,5),split('f79-g2',9,6,10,'-')],
 [split('f79-e1',7,2,5),fact('f79-e2',7,5),split('f79-e3',9,3,10,'-')],
 [fact('f79-n1',7,7),fact('f79-n2',9,8),fact('f79-n3',7,9)],
 [explained(fact('f79-d1',9,9)),choice('f79-d2','To find 9 × 8 from 10 × 8 = 80, what should you remove?','用10 × 8＝80求9 × 8，應拿走多少？','8',[['8','One whole group of 8','整組8個'],['1','One counter','1個圓片'],['9','Nine counters','9個圓片']],'There is one fewer group, and each group has eight.','少一組，每組有八個。'),sentence('f79-d3',7,6,'Seven packets each have 6 cards. Write the multiplication and total cards.','七包每包6張卡，寫乘法算式及卡的總數。')]),
lesson('p2-facttable',P('Build the 2–10 table in sessions','分節建立2至10乘法表'),[
 {text:P('Choose one row in the workshop below. Begin with 2, 5 and 10, then try 3, 4, 6, 8, 7 and 9 over several sessions. Each box asks for a product; answers begin blank.','在下面工作坊選一行，先2、5、10，再分節試3、4、6、8、7、9。每格填積，答案開始時留空。'),visual:V(3,5)},
 {text:P('Use objects or a fact you already know. Record whether you counted, derived, recalled or looked up the answer. Changing a method does not change your marks.','用實物或已知算式幫助，記錄是點算、推算、記得或查表。改變方法記錄不會改變分數。'),visual:{kind:'track',values:['6 × 7 = 42','7 × 6 = 42','7 × 7 = 42 + 7']}},
 {text:P('Start with one row, such as the 2 times table. Then try another row. Look for pairs like 2 × 3 and 3 × 2. Do they give the same answer?','先做一行，例如 2 的乘數表。再試另一行。找找像 2 × 3 和 3 × 2 這樣的一對，它們的答案一樣嗎？')}],
 P('Construct the 2–10 table across several days. Ask the learner to explain selected cells and correct errors with objects. Cover selected cells later and record the method actually used; a filled table is not proof of recall.','分幾天建立2至10乘法表，請學習者解釋部分格子並用實物改正。之後遮住部分格子，記錄實際方法；填完整表不等於能默記。'),
 [fact('ftb-g1',2,9),fact('ftb-g2',5,8)],
 [fact('ftb-e1',10,7),fact('ftb-e2',5,9),fact('ftb-e3',2,8)],
 [fact('ftb-n1',4,8),fact('ftb-n2',6,6),fact('ftb-n3',8,9)],
 [explained(fact('ftb-d1',10,10)),explained(fact('ftb-d2',7,8)),explained(fact('ftb-d3',9,6))],'core'),
lesson('p2-timesone',P('One group and one in each','一組與每組一個'),[
 {text:P('After constructing the 2–10 table, investigate one. One tray holds seven counters: 1 × 7 = 7. There is only one group to count.','建立2至10乘法表後，研究一。只有一盤，內有七個圓片：1 × 7＝7，只需數一組。'),visual:V(1,7)},
 {text:P('Seven trays each hold one counter: 7 × 1 = 7. These are different arrangements with the same total. Turning a one-row array connects both facts.','七盤每盤一個圓片：7 × 1＝7。兩種擺法不同，總數相同，轉動一行的排列可連繫兩條算式。'),visual:V(7,1)},
 {text:P('Multiplying by one keeps the number. It does not mean adding one: 6 × 1 = 6, while 6 + 1 = 7. Build the one row and one column in the workshop; zero will come next.','乘一後數不變，並非加一：6 × 1＝6，而6＋1＝7。在工作坊建立有1的行和列，零留待下一課。'),visual:{kind:'track',values:['1 × 6 = 6','6 × 1 = 6','6 + 1 = 7']}}],
 P('Compare one tray of objects with several trays holding one each. Choose numbers from 1 to 10. Say what each number means and why the total is unchanged.','比較一盤多個物件與多盤每盤一個，自選1至10的數，解釋每個數的意思及為何總數不變。'),
 [fact('one-g1',1,7),fact('one-g2',7,1)],
 [fact('one-e1',1,3),fact('one-e2',5,1),fact('one-e3',1,1)],
 [fact('one-n1',10,1),fact('one-n2',1,9),sentence('one-n3',8,1,'Eight children each have one badge. Write the multiplication and total badges.','八位小朋友每人一個襟章，寫乘法算式及襟章總數。')],
 [choice('one-d1','Which describes 6 × 1?','哪項描述6 × 1？','six',[['six','Six groups with one in each: 6','六組每組一個：6'],['seven','Six plus one: 7','六加一：7'],['one','Always one','一定是1']],'Count the objects in all six groups.','數六組的所有物件。'),explained(fact('one-d2',1,8)),sentence('one-d3',1,10,'One box holds 10 crayons. Write the multiplication and total crayons.','一盒有10枝蠟筆，寫乘法算式及蠟筆總數。')],'one'),
lesson('p2-timeszero',P('Empty groups and no groups','空組與沒有組'),[
 {text:P('Four trays are empty. Each has zero counters: 4 × 0 = 0. The trays are there, but there are no counters altogether.','四盤都是空的，每盤零個圓片：4 × 0＝0。盤存在，但全部沒有圓片。'),visual:zeroModel(4,0)},
 {text:P('If we take no trays of four counters, there are also no counters: 0 × 4 = 0. Zero groups differs from four empty groups, although both products are zero.','如果一盤也不取，每盤原定四個圓片，總共也沒有圓片：0 × 4＝0。零組與四個空組不同，但積都是零。'),visual:zeroModel(0,4)},
 {text:P('Any number multiplied by zero gives zero, including 0 × 0. Adding zero is different: 6 + 0 = 6, but 6 × 0 = 0. Complete the zero row and column below.','任何數乘零都是零，包括0 × 0。加零則不同：6＋0＝6，但6 × 0＝0。在下面完成有零的行與列。'),visual:{kind:'track',values:['6 × 0 = 0','0 × 6 = 0','0 × 0 = 0','6 + 0 = 6']}}],
 P('Show several empty trays, then no trays. Explain the group count and number in each in both situations. Compare multiplying by zero with adding zero using real objects.','展示幾個空盤，再展示沒有盤，解釋兩種情況的組數與每組數量，用實物比較乘零與加零。'),
 [fact('zero-g1',4,0),fact('zero-g2',0,4)],
 [fact('zero-e1',3,0),fact('zero-e2',0,6),fact('zero-e3',0,0)],
 [fact('zero-n1',10,0),fact('zero-n2',0,1),sentence('zero-n3',5,0,'Five empty bags each contain zero marbles. Write the multiplication and total marbles.','五個空袋每袋零粒波子，寫乘法算式及波子總數。')],
 [choice('zero-d1','Which gives the number of counters in eight empty trays?','八個空盤共有多少個圓片？','zero',[['zero','8 × 0 = 0','8 × 0＝0'],['eight','8 × 0 = 8','8 × 0＝8'],['one','8 × 0 = 1','8 × 0＝1']],'The tray count is eight; the counter count is zero.','盤數是八，圓片數是零。'),explained(fact('zero-d2',1,0)),sentence('zero-d3',0,9,'No packets are taken. Each packet would hold 9 stickers. Write the multiplication and total stickers taken.','一包也沒取，每包原定9張貼紙。寫乘法算式及取走的貼紙總數。')],'zero'),
lesson('p2-factuse',P('Choose, explain and revisit facts','選方法、解釋及重溫'),[
 {text:P('Choose one row in the times table. Try a few questions from that row. You can come back to it another day.','先在乘數表選一行，試做幾題。下次可以再回來重溫這一行。'),visual:{kind:'track',values:['0 × 10','1 × 10','9 × 7','10 × 10']}},
 {text:P('Try a few answers without looking. If you get stuck, count the groups, then check the table.','先試做幾題。忘記答案時，可以數一數，再看乘數表。'),visual:V(6,8)},
 {text:P('For a story, identify equal groups, write the two factors and product, then give the unit and explanation. Seven boxes of eight pencils give 56 pencils. A correct total alone does not explain the model.','解情境題時，找出等量各組，寫兩個因數與積，再說單位和解釋。七盒每盒八枝鉛筆，共56枝；只答對總數未能解釋模型。'),visual:V(7,8)}],
 P('Invent a story for a chosen fact, including a one or zero case. A partner builds it and explains both factors. Later sample different facts with the table covered, recording each response and method separately from story explanations.','自選算式創作情境，包括一或零的例子，伙伴擺出並解釋兩個因數。之後遮表抽查不同算式，每條答案和方法另記，與情境解釋分開。'),
 [sentence('use-g1',6,8,'Six shelves each hold 8 books. Write the multiplication and total books.','六層架每層8本書，寫乘法算式及書的總數。'),sentence('use-g2',1,9,'One packet holds 9 cards. Write the multiplication and total cards.','一包有9張卡，寫乘法算式及卡的總數。')],
 [fact('use-e1',2,10),fact('use-e2',1,6),fact('use-e3',0,8)],
 [fact('use-n1',8,7),sentence('use-n2',9,4,'Nine tables each have 4 cups. Write the multiplication and total cups.','九桌每桌4隻杯，寫乘法算式及杯的總數。'),sentence('use-n3',7,0,'Seven boxes are empty. Write the multiplication and total toys inside.','七盒都是空的，寫乘法算式及盒內玩具總數。')],
 [explained(fact('use-d1',9,9)),sentence('use-d2',8,9,'Eight sheets each show 9 stamps. Write the multiplication and total stamps.','八張紙每張9枚郵票，寫乘法算式及郵票總數。'),choice('use-d3','A pupil filled the table while looking at an answer sheet. What does this show?','學生看答案紙填完乘法表，這能說明甚麼？','work',[['work','The table was filled with support; recall needs another observation','在協助下填完；記憶情況要另行觀察'],['recall','Every fact was recalled without help','全部算式都能獨立記起']],'Record the actual method and support.','記錄實際方法和協助。')],'all')
];
const check=[fact('fc-1',3,8),split('fc-2',4,7,2),fact('fc-3',6,9),fact('fc-4',8,8),split('fc-5',7,6,5),split('fc-6',9,8,10,'-'),fact('fc-7',10,10),fact('fc-8',1,9),fact('fc-9',0,10),fact('fc-10',0,0),sentence('fc-11',7,8,'Seven trays each hold 8 buns. Write the multiplication and total buns.','七盤每盤8個包，寫乘法算式及包的總數。'),choice('fc-12','Is 8 × 0 the same as 8 + 0?','8 × 0與8＋0相同嗎？','no',[['no','No: the results are 0 and 8','不同，結果是0和8'],['yes','Yes: both are 8','相同，都是8']],'Compare eight empty groups with eight objects and no more added.','比較八個空組與八個物件沒有增加。')];
const tableFacts=Array.from({length:11},(_,a)=>Array.from({length:11},(_,b)=>({...fact(`table-${a}-${b}`,a,b),table:true}))).flat();
const applications={
"f34-n1":["24","Three teams each need 8 bibs. How many bibs in all?","3隊各需要8件背心，共需要多少件？","Add one more eight to two eights.","先算兩個8，再加一個8。","8 + 8 = 16 and 16 + 8 = 24 bibs.","8 + 8 = 16，16 + 8 = 24件。"],
"f34-n2":["28","Seven tables each have 4 legs. How many legs altogether?","7張桌子各有4條腿，共有多少條桌腿？","Find the legs on five tables and then two more.","先算5張桌子，再算另外2張。","5 × 4 = 20 and 2 × 4 = 8. That makes 28 legs.","5 × 4 = 20，2 × 4 = 8，共28條。"],
"f34-n3":["30","Nine bags hold 3 oranges each. There are 3 loose oranges too. How many oranges in all?","9袋橙，每袋3個，另有3個散裝橙。合共有多少個橙？","Can the loose oranges form another full bag?","散裝橙能否再裝滿一袋？","Nine threes and one more three make 10 × 3 = 30 oranges.","9個3再加1個3，就是10 × 3 = 30個橙。"],
"f34-d1":["9","Yan counts only 3 rows of 9 seats in a hall with 4 full rows of 9. How many seats does she miss?","禮堂有4行座位，每行9個。小欣只數了3行，漏算多少個座位？","Compare the number of full rows.","比較相差多少整行。","4 × 9 = 36 and 3 × 9 = 27. The missing row has 9 seats.","4 × 9 = 36，3 × 9 = 27，漏算一行9個。"],
"f34-d2":["18","To find 3 × 6, Tin starts with 3 × 7 = 21 and subtracts 1. What should the product be?","小天用3 × 7 = 21減1來求3 × 6。正確的積是多少？","How many groups lose one each?","有多少組各少了1個？","Each of 3 groups loses 1. Subtract 3 from 21 to get 18.","3組各少1個，共少3個，21 − 3 = 18。"],
"f34-d3":["8","Four trays hold the same number of buns. Two trays together hold 16. How many buns are in one tray?","4盤麵包，每盤一樣多。兩盤共有16個，每盤有多少個？","Find two equal numbers that make 16.","找出哪兩個相同的數合共是16。","8 + 8 = 16, so one tray holds 8 buns. Check with 2 × 8 = 16.","8 + 8 = 16，每盤8個。驗算：2 × 8 = 16。"],
"f68-n1":["42","Three packs hold 21 cards altogether. All packs are alike. How many cards do six packs hold?","3包卡共有21張，每包一樣多。6包共有多少張？","Make two sets of three packs.","把6包分成兩批，每批3包。","Twice as many packs give 21 + 21 = 42 cards.","包數加倍，卡的數量也加倍，21 + 21 = 42張。"],
"f68-n2":["32","Four boxes hold 16 pens altogether. How many pens are in 8 boxes with the same number in each?","4盒筆共16枝，每盒一樣多。這樣的8盒筆共有多少枝？","How many sets of four boxes are there?","8盒可分成多少組4盒？","8 boxes are two sets of 4. 16 + 16 = 32 pens.","8盒是兩組4盒，16 + 16 = 32枝。"],
"f68-n3":["40","A class fills 8 jars with 5 shells each. How many shells are used?","全班把貝殼放進8個瓶，每瓶5個。共用了多少個貝殼？","Find the total in four jars first.","先算4瓶的數量。","4 × 5 = 20. Double 20 to get 40 shells.","4 × 5 = 20，20加倍是40個。"],
"f68-d1":["64","To double 4 × 8 = 32, Pak doubles both numbers and writes 8 × 16. What is twice 32?","小柏想把4 × 8 = 32加倍，卻把兩個數都加倍，寫成8 × 16。32的兩倍是多少？","Keep the number in each group unchanged.","每組的數量保持不變。","Double just the groups. 8 × 8 = 32 + 32 = 64. Doubling both doubles the total twice.","只把組數加倍。8 × 8 = 32 + 32 = 64。兩個數都加倍便把總數加倍了兩次。"],
"f68-d2":["27","Six identical packs hold 54 beads. Three packs are used. How many beads remain?","6包珠共有54粒，每包一樣多。用去3整包，餘下多少粒？","Compare the number of packs used with the number left.","比較用去和餘下的包數。","Three packs remain. Both halves are equal and 27 + 27 = 54, so 27 beads remain.","餘下3包，和用去的一樣多。27 + 27 = 54，所以餘下27粒。"],
"f68-d3":["14","Class A has 8 boxes of 7 pencils. Class B has 6 boxes of 7. How many more pencils does A have?","甲班有8盒鉛筆，乙班有6盒，每盒7枝。甲班多多少枝？","Pair up boxes from the two classes.","把兩班的鉛筆盒逐一配對。","A has 8 − 6 = 2 extra boxes. 2 × 7 = 14 pencils.","甲班多8 − 6 = 2盒，共多2 × 7 = 14枝。"],
"f79-n1":["49","Seven children each read 7 pages. How many pages do they read in all?","7人各讀7頁，合共讀了多少頁？","Combine five groups and two groups.","把5組和2組合起來。","5 × 7 = 35 and 2 × 7 = 14. Together they read 49 pages.","5 × 7 = 35，2 × 7 = 14，共讀49頁。"],
"f79-n2":["72","Ten rows have 8 seats each. One whole row is closed. How many seats can be used?","10行座位，每行8個，封閉了其中一整行。還有多少個座位可用？","Remove a row from the full total.","從總數扣去一整行。","10 × 8 = 80. Remove 8 to leave 72 seats.","10 × 8 = 80，扣去8個，餘下72個座位。"],
"f79-n3":["63","Seven shirts each need 9 buttons. How many buttons are needed?","7件恤衫每件要9粒鈕扣，共要多少粒？","Imagine 10 buttons on each shirt, then adjust.","先假設每件有10粒，再調整。","7 × 10 = 70. Remove 1 per shirt to get 70 − 7 = 63 buttons.","7 × 10 = 70，每件減1粒，70 − 7 = 63粒。"],
"f79-d1":["9","Ming uses 9 × 10 for 9 × 9. By how much is his answer too large?","小明把9 × 9算成9 × 10。答案大了多少？","Compare one group, then all nine.","先比較一組，再比較9組。","Each group has 1 extra. Nine groups have 9 extra.","每組多1個，9組共多9個。"],
"f79-d2":["7","A pupil finds 9 × 8 by taking 1 from 80. How much too large is the result?","同學用80減1來求9 × 8。結果大了多少？","Compare removing one item and removing one group.","比較拿走1個和拿走1組的差別。","80 − 1 = 79, but 80 − 8 = 72. The difference is 7.","80 − 1 = 79，正確是80 − 8 = 72，相差7。"],
"f79-d3":["3","Seven packs of 6 cards are compared with five packs of 9. How many more cards are in the larger collection?","7包每包6張卡，另有5包每包9張卡。兩批卡的總數相差多少張？","Compare cards, not pack counts.","先算每批有多少張卡。","7 × 6 = 42 and 5 × 9 = 45. The second collection has 3 more.","7 × 6 = 42，5 × 9 = 45，第二批多3張。"],
"ftb-n1":["8","In the 4 row, the product is 32. What is the column number?","乘法表中，4這一行有一格的積是32。這格的列首數字是甚麼？","Count in fours to 32.","每次加4，數到32。","Eight fours make 32. The column is 8.","8個4是32，所以列首是8。"],
"ftb-n2":["42","In the 6 row, the entry for 6 × 6 is 36. What is the next entry for 6 × 7?","乘法表中6 × 6是36，下一格6 × 7是多少？","Find the size of one step in this row.","看看這一行每次增加多少。","One more six gives 36 + 6 = 42.","再多一個6，36 + 6 = 42。"],
"ftb-n3":["72","An ink mark covers 8 × 9. The table shows 9 × 8 = 72. What number is covered?","墨水遮住了8 × 9的積。表中9 × 8 = 72。遮住的是甚麼數？","Imagine turning the array.","試想把排列轉動。","The same 72 dots form 8 rows of 9 or 9 rows of 8.","同樣72點，可排成8行每行9點，也可排成9行每行8點。"],
"ftb-d1":["19","A 10 by 10 square of dots becomes a 9 by 9 square when one row and one column are erased. How many dots were erased?","10行每行10點的正方形，擦去一行和一列後變成9行每行9點。擦去了多少點？","Compare the two squares. The corner belongs to both lines.","比較兩個正方形，留意角上的點屬於兩邊。","100 − 81 = 19. The corner dot is erased only once.","100 − 81 = 19，角上的點只擦去一次。"],
"ftb-d2":["56","The 7 row reads 42, 49, 55, 63. What should replace 55?","乘法表中7這一行有42、49、55、63。應把55改為甚麼？","Check the step before and after the error.","檢查錯處前後相差多少。","49 + 7 = 56 and 56 + 7 = 63. The missing entry is 56.","49 + 7 = 56，56 + 7 = 63，所以應填56。"],
"ftb-d3":["3","In the 6 row, how many steps forward take you from 36 to 54?","乘法表中6這一行，由36向後逐格加6，到54要走多少步？","Count jumps, leaving out the starting cell.","數跳了多少次，起點不算一步。","36 to 42 to 48 to 54 takes 3 steps.","36跳到42，再到48，最後到54，共3步。"]
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(old=>{
  if(!applications[old.id])return old;
  const [answer,en,zh,h,z,f,g]=applications[old.id],reason=stage==='difficult';
  return {id:old.id+'-r2',type:'number',answer,explain:true,prompt:P(en+(reason?' Explain your thinking.':''),zh+(reason?'說明理由。':'')),hint:P(h,z),solution:P(f,g)};
 });
}
const reasoningTasks={
  "one-n1": {
    "id": "one-n1-r2",
    "type": "number",
    "prompt": [
      "Eight runners each wear one badge. How many badges do they wear altogether?",
      "8名跑手每人佩戴1個襟章，共戴了多少個襟章？"
    ],
    "answer": "8",
    "hint": [
      "Count one badge per runner.",
      "每名跑手算一個襟章。"
    ],
    "solution": [
      "8 × 1 = 8 badges. Each runner adds one badge.",
      "8 × 1＝8，每多一名跑手就多一個襟章，共8個。"
    ],
    "explain": true
  },
  "one-n2": {
    "id": "one-n2-r2",
    "type": "number",
    "prompt": [
      "A pack holds 9 cards. You buy just one pack. How many cards do you buy?",
      "每包有9張卡，你只買1包。共買了多少張卡？"
    ],
    "answer": "9",
    "hint": [
      "How many groups of 9 do you have?",
      "有多少組9？"
    ],
    "solution": [
      "1 × 9 = 9 cards. One pack gives one group of 9.",
      "1 × 9＝9，一包就是一組9張。"
    ],
    "explain": true
  },
  "one-n3": {
    "id": "one-n3-r2",
    "type": "number",
    "prompt": [
      "Each hook holds one hat. All the hooks are in use and there are 6 hats on them. How many hooks are there?",
      "每個掛鈎掛1頂帽，所有掛鈎都用上了，共掛了6頂帽。有多少個掛鈎？"
    ],
    "answer": "6",
    "hint": [
      "Match each hat with a hook.",
      "把每頂帽配上一個掛鈎。"
    ],
    "solution": [
      "6 × 1 = 6 hats, so there are 6 hooks.",
      "6 × 1＝6，每個掛鈎掛1頂帽，便需要6個掛鈎。"
    ],
    "explain": true
  },
  "one-d1": {
    "id": "one-d1-r2",
    "type": "number",
    "prompt": [
      "Yan says 7 × 1 is 8 because she added 1. What is the correct product? Explain how you know.",
      "欣欣說7 × 1得8，因為她加了1。正確的積是多少？ 說明理由。"
    ],
    "answer": "7",
    "hint": [
      "Draw seven boxes with one dot each.",
      "畫七個方格，每格一點。"
    ],
    "solution": [
      "Seven single dots make 7. Adding 1 to 7 would make a new eighth dot.",
      "七格各一點，共7點。7加1才會多出第八點。"
    ],
    "explain": true
  },
  "one-d2": {
    "id": "one-d2-r2",
    "type": "number",
    "prompt": [
      "Six trays hold one bun each. Put all the buns on the first tray. How many trays are now empty? Explain how you know.",
      "6個盤子各放1個麵包。把麵包全部放到第一個盤子上。現在有多少個空盤？ 說明理由。"
    ],
    "answer": "5",
    "hint": [
      "What changed, the number of buns or the number of trays in use?",
      "改變的是麵包數量，還是用來放麵包的盤數？"
    ],
    "solution": [
      "6 × 1 and 1 × 6 both give 6 buns. Only one tray is in use, so 6 − 1 = 5 are empty.",
      "6 × 1和1 × 6都是6個麵包。現在只用1個盤，空盤有6－1＝5個。"
    ],
    "explain": true
  },
  "one-d3": {
    "id": "one-d3-r2",
    "type": "number",
    "prompt": [
      "The same digit fits both boxes. 9 × □ = 9 and □ × 4 = 4. What is it? Explain how you know.",
      "兩格填同一個數字。9 × □＝9，□ × 4＝4。應填甚麼？ 說明理由。"
    ],
    "answer": "1",
    "hint": [
      "Look for a factor that keeps both totals unchanged.",
      "找一個令兩個數相乘後各自不變的因數。"
    ],
    "solution": [
      "9 groups of 1 give 9. One group of 4 gives 4. Both boxes need 1.",
      "9組各1個得9個，1組4個得4個。兩格都填1。"
    ],
    "explain": true
  },
  "zero-n1": {
    "id": "zero-n1-r2",
    "type": "number",
    "prompt": [
      "Six empty trays sit on a shelf. How many cakes are on the trays?",
      "架上有6個空盤。盤上共有多少件蛋糕？"
    ],
    "answer": "0",
    "hint": [
      "Count cakes, not trays.",
      "要數的是蛋糕。"
    ],
    "solution": [
      "6 × 0 = 0 cakes. Every tray is empty.",
      "6 × 0＝0，每盤都是空的，共有0件蛋糕。"
    ],
    "explain": true
  },
  "zero-n2": {
    "id": "zero-n2-r2",
    "type": "number",
    "prompt": [
      "A box holds 8 crayons. No boxes are delivered today. How many crayons arrive in boxes today?",
      "每盒8枝蠟筆，今天沒有送來任何盒裝蠟筆。今天送來多少枝盒裝蠟筆？"
    ],
    "answer": "0",
    "hint": [
      "How many groups of 8 arrived?",
      "送來了多少組8？"
    ],
    "solution": [
      "0 × 8 = 0 crayons because no boxes arrived.",
      "0 × 8＝0，沒有送來盒子，所以有0枝。"
    ],
    "explain": true
  },
  "zero-n3": {
    "id": "zero-n3-r2",
    "type": "number",
    "prompt": [
      "Three bags are empty. Four marbles lie beside them. How many marbles are there in all?",
      "3個袋都是空的，旁邊有4粒彈珠。共有多少粒彈珠？"
    ],
    "answer": "4",
    "hint": [
      "Count inside and outside separately.",
      "分開數袋內和袋外的彈珠。"
    ],
    "solution": [
      "3 × 0 = 0 inside. Add the 4 outside to get 4 marbles.",
      "袋內有3 × 0＝0粒，加上袋外4粒，共4粒。"
    ],
    "explain": true
  },
  "zero-d1": {
    "id": "zero-d1-r2",
    "type": "number",
    "prompt": [
      "Kit writes 6 × 0 = 6 + 0. By how much is the larger answer greater? Explain how you know.",
      "阿傑寫6 × 0＝6＋0。兩個算式的答案相差多少？ 說明理由。"
    ],
    "answer": "6",
    "hint": [
      "Compare six empty groups with six objects left alone.",
      "比較六個空組和六件沒有增加的物件。"
    ],
    "solution": [
      "6 × 0 = 0 but 6 + 0 = 6. The difference is 6.",
      "6 × 0＝0，6＋0＝6，相差6。"
    ],
    "explain": true
  },
  "zero-d2": {
    "id": "zero-d2-r2",
    "type": "number",
    "prompt": [
      "Three identical bags contain no beads at all. Put one bead into each bag. How many more beads are there now than before? Explain how you know.",
      "3個袋原本都沒有珠子。現在每袋放入1粒。珠子比原來多了多少粒？ 說明理由。"
    ],
    "answer": "3",
    "hint": [
      "Compare three groups of zero with three groups of one.",
      "比較3組0和3組1。"
    ],
    "solution": [
      "3 × 0 = 0 and 3 × 1 = 3. The increase is 3 beads.",
      "3 × 0＝0，3 × 1＝3，所以多了3粒。"
    ],
    "explain": true
  },
  "zero-d3": {
    "id": "zero-d3-r2",
    "type": "number",
    "prompt": [
      "In □ × 0 = 0, how many different digits from 0 to 9 can go in the box? Explain how you know.",
      "在□ × 0＝0中，0至9共有多少個不同的數字可以填入方格？ 說明理由。"
    ],
    "answer": "10",
    "hint": [
      "Remember to test 0 itself.",
      "別忘了試填0。"
    ],
    "solution": [
      "Every digit works because any number of empty groups gives 0. Including 0, there are 10 digits.",
      "多少個空組都合共得0，連0也可以填，所以共有10個數字。"
    ],
    "explain": true
  },
  "use-n1": {
    "id": "use-n1-r2",
    "type": "number",
    "prompt": [
      "There are 8 rows of 7 chairs. How many chairs are there? Write the multiplication in your notes.",
      "有8排椅子，每排7張，共多少張？在解釋欄寫出乘法算式。"
    ],
    "answer": "56",
    "hint": [
      "Try doubling the total for four rows.",
      "試把4排的椅子數量加倍。"
    ],
    "solution": [
      "4 × 7 = 28, so 8 × 7 = 28 + 28 = 56 chairs.",
      "4 × 7＝28，所以8 × 7＝28＋28＝56張。"
    ],
    "explain": true
  },
  "use-n2": {
    "id": "use-n2-r2",
    "type": "number",
    "prompt": [
      "Each of 9 tables needs 4 cups. How many cups are needed? Write the multiplication in your notes.",
      "9張桌子每張要4隻杯，共需多少隻？在解釋欄寫出乘法算式。"
    ],
    "answer": "36",
    "hint": [
      "Think about ten tables first.",
      "先想想10張桌子要多少隻杯。"
    ],
    "solution": [
      "9 × 4 = 40 − 4 = 36 cups. Remove one table of 4 from ten tables.",
      "9 × 4＝40－4＝36隻。從10桌的杯數減去1桌的4隻。"
    ],
    "explain": true
  },
  "use-n3": {
    "id": "use-n3-r2",
    "type": "number",
    "prompt": [
      "Packets each hold 6 seeds. How many full packets hold exactly 42 seeds? Write the multiplication in your notes.",
      "每包有6粒種子。剛好42粒種子可裝滿多少包？在解釋欄寫出乘法算式。"
    ],
    "answer": "7",
    "hint": [
      "Count in sixes until you reach 42.",
      "每次加6，直至42。"
    ],
    "solution": [
      "6 × 6 = 36. One more group gives 7 × 6 = 42, so 7 packets.",
      "6 × 6＝36，再多一組便是7 × 6＝42，所以有7包。"
    ],
    "explain": true
  },
  "use-d1": {
    "id": "use-d1-r2",
    "type": "number",
    "prompt": [
      "Mei says 8 × 9 is one less than 9 × 9. What is 8 × 9? Explain what she should subtract.",
      "美美說8 × 9比9 × 9少1。8 × 9是多少？解釋她應減去多少。"
    ],
    "answer": "72",
    "hint": [
      "Remove a whole row.",
      "移走整整一排。"
    ],
    "solution": [
      "One fewer group means 9 fewer objects. 81 − 9 = 72.",
      "少一組就少9個，81－9＝72。"
    ],
    "explain": true
  },
  "use-d2": {
    "id": "use-d2-r2",
    "type": "number",
    "prompt": [
      "Six boxes of 7 pencils or five boxes of 8 pencils. How many more pencils does the larger collection have? Explain how you know.",
      "甲有6盒鉛筆，每盒7枝。乙有5盒，每盒8枝。較多的一方多多少枝？ 說明理由。"
    ],
    "answer": "2",
    "hint": [
      "Compare the two products.",
      "比較兩個積。"
    ],
    "solution": [
      "6 × 7 = 42 and 5 × 8 = 40. The first collection has 2 more pencils.",
      "6 × 7＝42，5 × 8＝40，甲多42－40＝2枝。"
    ],
    "explain": true
  },
  "use-d3": {
    "id": "use-d3-r2",
    "type": "number",
    "prompt": [
      "A hall has 4 rows of 9 seats. The same seats are rearranged in rows of 6. How many extra rows are there now? Explain how you know.",
      "禮堂有4排座位，每排9個。把這些座位改排成每排6個。現在多了多少排？ 說明理由。"
    ],
    "answer": "2",
    "hint": [
      "The total number of seats stays the same.",
      "座位總數不變。"
    ],
    "solution": [
      "4 × 9 = 36 and 6 × 6 = 36. There are 6 − 4 = 2 extra rows.",
      "4 × 9＝36，6 × 6＝36，多了6－4＝2排。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(q=>reasoningTasks[q.id]||q);
}
const D={path:'facts',storageKey:'mathquiz-p2-facts-v1',code:'2N3',title:P('Build and use multiplication facts','建立及運用乘法算式'),checkTitle:P('Multiplication facts sample check','乘法算式抽樣小測'),intro:P('Continue after equal groups and arrays. Build the remaining facts across short sessions, construct the 2–10 table, then investigate ×1 and ×0. The full workshop has 121 ordered facts; a completed table and this small check do not certify unaided recall.','在等量分組與排列之後，分短課節建立其餘算式及2至10乘法表，再研究乘1與乘0。完整工作坊有121條有次序算式；填完整表與這份抽樣小測都不證明能獨立默記。'),activity:'activities/p2-basic-multiplication.html',levels:['easy','normal','difficult'],lessons,check,tableFacts,checkRevisits:[0,0,1,1,2,2,3,4,5,5,6,5],all:[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check,...tableFacts]};
root.MathQuizP2Facts=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
