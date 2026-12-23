/* Stable 2N1 teaching and response IDs. Arrays are [English, Traditional Chinese]. */
((root)=>{
'use strict';
const pair=(en,zh)=>[en,zh];
const num=(id,prompt,answer,hint,visual)=>({id,prompt,answer:String(answer),hint,visual,type:'number'});
const choice=(id,prompt,answer,options,hint)=>({id,prompt,answer,options,hint,type:'choice'});
const model=(id,n)=>num(id,pair('Write the number shown by the blocks.','寫出積木表示的數。'),n,pair('Count hundreds, then tens, then ones. Keep an empty place with 0.','先數百，再數十，最後數個。空位用0表示。'),{kind:'place',n});
const digit=(id,n,place)=>{const value=Math.floor(n/place)%10*place;return num(id,pair(`In ${n}, what is the value of the digit in the ${place===100?'hundreds':'tens'} place?`,`${n}的${place===100?'百':'十'}位數字表示多少？`),value,pair('A digit’s place tells us its value.','數字的位置告訴我們它的值。'),{kind:'numeral',n});};
const seq=(id,arr,answer)=>num(id,pair('Count by ones. Fill the gap: '+arr.join(', '),'逐一數，填上空格：'+arr.join('、')),answer,pair('Say each number in order. Notice whether the sequence goes up or down.','依次讀數，留意數列是順數還是倒數。'));
const parity=(id,n)=>choice(id,pair(`Is ${n} odd or even? Say why using its ones digit.`,`${n}是單數還是雙數？用個位數字解釋。`),n%2?'odd':'even',[['odd',pair('Odd','單數')],['even',pair('Even','雙數')]],pair('Complete tens pair evenly. Only the ones decide whether one is left over.','完整的十能兩兩配對，個位決定是否剩下一個。'));
const compare=(id,a,b)=>choice(id,pair(`Say the relationship, then choose: ${a} __ ${b}`,`先說出大小關係，再選擇：${a} __ ${b}`),a===b?'=':a>b?'>':'<',[['<',pair('< less than','< 小於')],['=',pair('= equal to','= 等於')],['>',pair('> greater than','> 大於')]],pair('Compare hundreds first, then tens, then ones. The open end faces the greater number.','先比較百位，再比較十位，最後比較個位。開口朝向較大的數。'));
const order=(id,values,descending=false)=>({id,type:'order',prompt:pair('Put these in '+(descending?'greatest-to-smallest':'smallest-to-greatest')+' order: '+values.join(', '),'把以下各數由'+(descending?'大至小':'小至大')+'排列：'+values.join('、')),values,answer:[...values].sort((a,b)=>descending?b-a:a-b).join(','),hint:pair('Compare the first different place. Enter one number in each box.','比較第一個不同的數位，每格填一個數。')});
const groups=(id,size,count)=>num(id,pair(`Point to each group of ${size} and say the running totals. How many altogether?`,`指着每組${size}個，說出累計的數。一共有多少個？`),size*count,pair('Count on one group at a time; you do not need a multiplication sentence.','每次加數一組，不需要乘法算式。'),{kind:'groups',size,count});
const estimate=(id,total,reference)=>({id,type:'estimate',prompt:pair('Use the reference collection. Estimate the other collection before counting.','參考已知數量的一堆，先估計另一堆，再點算。'),total,reference,hint:pair('About how many reference groups would fit? An estimate need not be exact.','大約相當於多少堆參考數量？估計不必完全準確。')});
const lessons=[
 {id:'p2-hundred',title:pair('Build a hundred','建立一百的概念'),objective:[1,2],teach:[
  {text:pair('Ten ones make a ten. Ten tens make one hundred. Each small square below is one. Count the ten rows of ten in a hundred block.','十個一是一個十，十個十是一個百。下面每小格代表一，數一數百塊中的十行，每行十格。'),visual:{kind:'exchange'}},
  {text:pair('243 has 2 hundreds, 4 tens and 3 ones: 200 + 40 + 3. The digit 2 has value 200 because it is in the hundreds place.','243有2個百、4個十和3個一：200＋40＋3。數字2在百位，所以表示200。'),visual:{kind:'place',n:243}},
  {text:pair('304 has 3 hundreds, no tens and 4 ones. Write 0 in the tens place. Without it, 34 would mean a different number.','304有3個百、0個十和4個一。十位要寫0；沒有這個0，34就表示另一個數。'),visual:{kind:'place',n:304}}],
  practical:pair('Build ten bundles of ten with an adult. Exchange them for one hundred. Build 243 and 304; point to each place and read the numbers aloud.','與成人把十個十捆成一百，再砌出243和304，指出每個數位並朗讀。'),
  together:[model('h-g1',230),digit('h-g2',304,100)],
  practice:{easy:[model('h-e1',100),model('h-e2',243),model('h-e3',304)],normal:[model('h-n1',507),digit('h-n2',426,100),digit('h-n3',680,10)],difficult:[model('h-d1',999),digit('h-d2',909,10),model('h-d3',806)]}},
 {id:'p2-sequence',title:pair('Read, count and notice','讀數、數數與觀察'),objective:[1],teach:[
  {text:pair('Read 105 as one hundred and five, and 240 as two hundred and forty. Read each whole number, then write its hundreds, tens and ones digits.','105讀作一百零五，240讀作二百四十。先讀整個數，再寫出百位、十位和個位。'),visual:{kind:'place',n:105}},
  {text:pair('Counting forward: 198, 199, 200, 201. After 199, exchange ten ones for a ten and ten tens for a hundred. Backward: 302, 301, 300, 299.','順數：198、199、200、201。199之後，把十個一換成十，十個十換成百。倒數：302、301、300、299。'),visual:{kind:'track',values:[198,199,200,201]}},
  {text:pair('Hundreds and tens pair evenly. Look at the ones: 0, 2, 4, 6, 8 mean even; 1, 3, 5, 7, 9 mean odd. So 304 is even and 305 is odd.','百和十都能兩兩配對。看個位：0、2、4、6、8是雙數；1、3、5、7、9是單數。所以304是雙數，305是單數。'),visual:{kind:'track',values:[304,305]}}],
  practical:pair('Read 105, 402 and 999 aloud. Ask an adult to dictate 307, 590 and 816; write them on paper. Count backward from 203 to 197.','朗讀105、402和999。請成人讀出307、590和816，把數字寫在紙上。從203倒數至197。'),
  together:[seq('s-g1',[198,199,'?',201],200),parity('s-g2',305)],
  practice:{easy:[seq('s-e1',[108,109,'?',111],110),seq('s-e2',[202,201,'?',199],200),parity('s-e3',240)],normal:[seq('s-n1',[298,299,'?',301],300),seq('s-n2',[401,400,'?',398],399),parity('s-n3',507)],difficult:[seq('s-d1',[997,998,'?'],999),seq('s-d2',[101,100,'?',98],99),parity('s-d3',910)]}},
 {id:'p2-compare',title:pair('Compare and order','比較與排列'),objective:[3],teach:[
  {text:pair('Say “305 is less than 350”. Both have 3 hundreds. Compare tens: no tens is less than 5 tens. Ones cannot outweigh a whole ten.','先說「305小於350」。兩個數都有3個百，再比較十位：0個十少於5個十。個位的數量不會多過一個十。'),visual:{kind:'track',values:[305,350]}},
  {text:pair('Write 305 < 350 or 350 > 305. The open end faces the greater number. Equal amounts use =, so 628 = 628.','寫作305＜350，或350＞305。開口朝向較大的數。相同的數用＝，所以628＝628。'),visual:{kind:'track',values:['305 < 350','628 = 628']}},
  {text:pair('To order 430, 340 and 403 from smallest to greatest, compare hundreds, then tens: 340, 403, 430. Reverse the order for greatest to smallest.','把430、340和403由小至大排列，先比較百位，再比較十位：340、403、430。由大至小排列時，把次序倒轉。'),visual:{kind:'track',values:[340,403,430]}}],
  practical:pair('Make number cards 305, 350, 503 and 530. Say each comparison before writing a symbol. Arrange the cards in both directions and explain the first different place.','製作305、350、503和530數字卡。先說出比較，再寫符號。以兩個方向排列，解釋第一個不同的數位。'),
  together:[compare('c-g1',305,350),order('c-g2',[430,340,403])],
  practice:{easy:[compare('c-e1',200,300),compare('c-e2',628,628),compare('c-e3',700,699)],normal:[compare('c-n1',305,350),order('c-n2',[403,340,430]),order('c-n3',[124,56,223],true)],difficult:[compare('c-d1',909,990),order('c-d2',[909,990,900],true),compare('c-d3',999,999)]}},
 {id:'p2-groups',title:pair('Count bigger groups','以較大的組數數'),objective:[4],teach:[
  {text:pair('Check one group first. Each tray has 20 dots. Point to the trays and count: 20, 40, 60, 80, 100, 120.','先檢查一組，每盤有20點。指着各盤數：20、40、60、80、100、120。'),visual:{kind:'groups',size:20,count:6}},
  {text:pair('For groups of 25, count 25, 50, 75, 100. Four groups reach a hundred. Touch each group only once.','每組25，數25、50、75、100。四組是一百，每組只點數一次。'),visual:{kind:'groups',size:25,count:4}},
  {text:pair('For 50s: 50, 100, 150, 200. For 100s: 100, 200, 300, 400. Say the running totals; no multiplication method is needed.','每組50：50、100、150、200。每組100：100、200、300、400。說出累計數量，不需要乘法。'),visual:{kind:'groups',size:50,count:4}}],
  practical:pair('With an adult, prepare and check real groups of 20, 25, 50 and 100. Point and say the running total for six groups of each size. Ask the adult to note the counting action, not just the final total.','與成人準備及檢查每組20、25、50和100個實物。每種各六組，逐組指着說出累計數量。請成人記錄數數的過程，而不只是總數。'),
  together:[groups('g-g1',25,4),groups('g-g2',100,3)],
  practice:{easy:[groups('g-e1',20,3),groups('g-e2',25,2),groups('g-e3',100,2)],normal:[groups('g-n1',50,5),groups('g-n2',25,6),groups('g-n3',20,6)],difficult:[groups('g-d1',100,9),groups('g-d2',25,7),groups('g-d3',50,7)]}},
 {id:'p2-estimate',title:pair('Estimate then check','先估計，再驗證'),objective:[5],teach:[
  {text:pair('An estimate is a thoughtful approximate count. First count a reference collection of 50. Compare another collection with it before counting every object.','估計是有根據地判斷大約數量。先點算50個作參考，再與另一堆比較，不要立即逐一點算。'),visual:{kind:'groups',size:50,count:1}},
  {text:pair('If a collection looks about three times as many as a reference of 50, about 150 is a reasonable starting estimate. Explain your reference and record the estimate before checking.','如果一堆看來約有參考的50個的三倍，可先估計約150個。解釋怎樣用參考數量，並在驗證前記錄估計。')},
  {text:pair('Then count carefully in groups. Keep your first estimate and explain what you would change next time. Spreading objects out changes their appearance, not their number. There is no accuracy pass mark.','再分組仔細點算。保留最初的估計，說明下次會怎樣改進。把物件攤開會改變外觀，不會改變數量。估計沒有準確度合格線。')}],
  practical:pair('Ask an adult to prepare a hidden-total collection below 1000 and a counted reference. Predict, explain, count, then discuss. Speak or draw if typing is difficult; ask the adult to record your words.','請成人準備少於1000個、未告知總數的物件，以及已點算的參考一堆。先預測和解釋，再點算和討論。可說或畫，請成人代記。'),
  together:[estimate('e-g1',138,50),estimate('e-g2',275,100)],
  practice:{easy:[estimate('e-e1',112,50),estimate('e-e2',156,50),estimate('e-e3',208,100)],normal:[estimate('e-n1',235,100),estimate('e-n2',318,100),estimate('e-n3',182,50)],difficult:[estimate('e-d1',427,100),estimate('e-d2',365,100),estimate('e-d3',548,100)]}}
];
const check=[model('check-1',706),digit('check-2',582,100),seq('check-3',[598,599,'?',601],600),seq('check-4',[701,700,'?',698],699),parity('check-5',803),compare('check-6',450,405),compare('check-7',812,812),order('check-8',[619,691,609]),groups('check-9',25,5),choice('check-10',pair('Which is a useful estimation method?','哪個估計方法較有幫助？'),'reference',[['reference',pair('Compare with a counted reference, record, then check','與已點算的參考比較，記錄後再驗證')],['space',pair('Count only the space the objects cover','只看物件佔的空間')],['copy',pair('See the total first and copy it','先看總數，再抄寫')]],pair('Explain how you used a known amount before revealing the count.','在揭示總數前，解釋如何運用已知數量。'))];
const numberPractice={
  "h-n1": {
    "answer": "517",
    "prompt": [
      "Add one ten to the blocks shown. What number do you have now?",
      "圖中的積木再加一個十，現在表示甚麼數？"
    ],
    "hint": [
      "Which place changes when you add a ten?",
      "加一個十會改變哪個數位？"
    ],
    "solution": [
      "507 has no tens. One ten gives 507 + 10 = 517.",
      "507 的十位是 0，加一個十得 517。"
    ],
    "explain": true
  },
  "h-n2": {
    "answer": "406",
    "prompt": [
      "A box holds 4 hundreds, 2 tens and 6 ones. Take out both tens. What number is left?",
      "盒內有 4 個百、2 個十和 6 個一。取去兩個十，餘下甚麼數？"
    ],
    "hint": [
      "Keep the hundreds and ones in place.",
      "百位和個位不變。"
    ],
    "solution": [
      "426 − 20 = 406. The tens digit is now zero.",
      "426 − 20 = 406，十位變成 0。"
    ],
    "explain": true
  },
  "h-n3": {
    "answer": "608",
    "prompt": [
      "Write the number with 6 hundreds, no tens and 8 ones.",
      "寫出由 6 個百、0 個十和 8 個一組成的數。"
    ],
    "hint": [
      "Which digit holds the empty place?",
      "沒有十，十位要寫甚麼數字？"
    ],
    "solution": [
      "600 + 8 = 608. Zero keeps the 8 in the ones place.",
      "600 + 8 = 608，十位寫 0，8 在個位。"
    ],
    "explain": true
  },
  "h-d1": {
    "answer": "899",
    "prompt": [
      "Remove just one block to make the smallest possible number. What number is left? Explain how you know.",
      "只取走一塊積木，使餘下的數最小。餘下甚麼數？說明理由。"
    ],
    "hint": [
      "Which single block is worth the most?",
      "哪一塊積木代表的數值最大？"
    ],
    "solution": [
      "Remove a hundred. 999 − 100 = 899, less than removing a ten or a one would leave.",
      "取去一個百，999 − 100 = 899，比取去一個十或一個一餘下的數更小。"
    ],
    "explain": true
  },
  "h-d2": {
    "answer": "90",
    "prompt": [
      "Jo says the two 9s in 909 have the same value. How many tens is the left 9 worth? Explain how you know.",
      "小欣說 909 的兩個 9 的數值相同。左邊的 9 相等於多少個十？說明理由。"
    ],
    "hint": [
      "How many tens make one hundred?",
      "一個百等於多少個十？"
    ],
    "solution": [
      "The left 9 is 9 hundreds, or 90 tens. The right 9 is 9 ones.",
      "左邊的 9 是 9 個百，即 90 個十。右邊的 9 是 9 個一。"
    ],
    "explain": true
  },
  "h-d3": {
    "answer": "860",
    "prompt": [
      "Kit puts the six ones in the tens column by mistake. Each now counts as a ten. What number does Kit get? Explain how you know.",
      "小傑誤把圖中的六個一放在十位，每個都當作十。他會得出甚麼數？說明理由。"
    ],
    "hint": [
      "Compare the value of six ones with six tens.",
      "比較 6 個一和 6 個十的數值。"
    ],
    "solution": [
      "The picture shows 806. Replacing 6 ones with 6 tens gives 800 + 60 = 860.",
      "原圖是 806。把 6 個一改成 6 個十，便是 800 + 60 = 860。"
    ],
    "explain": true
  },
  "g-n1": {
    "answer": "200",
    "prompt": [
      "Each tray holds 50 dots. Cover one tray. How many dots can you still see?",
      "每盤有 50 點。遮去一盤，還看見多少點？"
    ],
    "hint": [
      "Count only the uncovered trays.",
      "只數未遮去的盤。"
    ],
    "solution": [
      "Four trays remain. Count 50, 100, 150, 200.",
      "餘下四盤，順數 50、100、150、200。"
    ],
    "explain": true
  },
  "g-n2": {
    "answer": "175",
    "prompt": [
      "There are 25 dots per tray. Add one more full tray. How many dots are there now?",
      "每盤有 25 點。再加一整盤，現有多少點？"
    ],
    "hint": [
      "Count on by 25 once more after the last tray.",
      "數完圖中的盤後，再多數一次 25。"
    ],
    "solution": [
      "Six trays make 150. One more gives 150 + 25 = 175.",
      "六盤有 150 點，再加一盤有 150 + 25 = 175 點。"
    ],
    "explain": true
  },
  "g-n3": {
    "answer": "60",
    "prompt": [
      "Each tray holds 20 dots. Share the trays equally between two children. How many dots does each child get?",
      "每盤有 20 點。把各盤平分給兩個小朋友，每人分得多少點？"
    ],
    "hint": [
      "Share the whole trays first.",
      "先把整盤平分。"
    ],
    "solution": [
      "Each child gets 3 trays. 20 + 20 + 20 = 60.",
      "每人分得三盤，20 + 20 + 20 = 60 點。"
    ],
    "explain": true
  },
  "g-d1": {
    "answer": "100",
    "prompt": [
      "Each tray holds 100 dots. Kit counts 800 dots. By how many dots is the count short? Explain how you know.",
      "每盤有 100 點。小傑數得 800 點，他少數了多少點？說明理由。"
    ],
    "hint": [
      "Match each hundred to a tray.",
      "每數一個百就指着一盤。"
    ],
    "solution": [
      "Nine trays make 900. Kit missed 900 − 800 = 100 dots.",
      "九盤共 900 點，少數了 900 − 800 = 100 點。"
    ],
    "explain": true
  },
  "g-d2": {
    "answer": "1",
    "prompt": [
      "Each tray holds 25 dots. How many more full trays make exactly 200 dots in all? Explain how you know.",
      "每盤有 25 點。再加多少整盤才剛好共有 200 點？說明理由。"
    ],
    "hint": [
      "Group trays to make hundreds.",
      "試把幾盤合成一百點。"
    ],
    "solution": [
      "Four trays make 100, so 8 make 200. There are 7, so add 1.",
      "四盤有 100 點，八盤有 200 點。圖中有七盤，還要一盤。"
    ],
    "explain": true
  },
  "g-d3": {
    "answer": "3",
    "prompt": [
      "Each tray holds 50 dots. Add the fewest full trays so there are more than 450 dots. How many trays must you add? Explain how you know.",
      "每盤有 50 點。最少要再加多少整盤，總點數才超過 450？說明理由。"
    ],
    "hint": [
      "Check whether reaching 450 is enough.",
      "想想剛好 450 點是否足夠。"
    ],
    "solution": [
      "Start at 350. Count 400, 450, 500. Only the third extra tray takes the total past 450.",
      "由 350 起數，400、450、500。加到第三盤才超過 450。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(item=>{
  const task=numberPractice[item.id];
  if(!task)return item;
  const updated={...item,...task,id:item.id+'-r2'};
  if(item.id==='h-n3')delete updated.visual;
  return updated;
 });
}
const reasoningTasks={
  "s-n1": {
    "id": "s-n1-r2",
    "type": "number",
    "prompt": [
      "The first ticket is 299. Tickets are numbered in ones. What is the fourth number?",
      "第一張票的號碼是299，之後每張加1。第四張是幾號？"
    ],
    "answer": "302",
    "hint": [
      "Include the first ticket.",
      "第一張也要計算。"
    ],
    "solution": [
      "299, 300, 301, 302. Four tickets need three jumps.",
      "299、300、301、302。四張票只需跳三次。"
    ],
    "explain": true
  },
  "s-n2": {
    "id": "s-n2-r2",
    "type": "number",
    "prompt": [
      "You stand on 401 and take 3 steps back, one number at a time. Where do you land?",
      "你站在401，每次倒數1，退3步後到哪個數？"
    ],
    "answer": "398",
    "hint": [
      "Count the moves from 401.",
      "由401開始數退了多少步。"
    ],
    "solution": [
      "The steps land on 400, 399 and 398.",
      "三步依次到400、399和398。"
    ],
    "explain": true
  },
  "s-n3": {
    "id": "s-n3-r2",
    "type": "number",
    "prompt": [
      "Even house numbers increase by 2. Which number comes just after 504?",
      "雙數門牌號碼逐次加2。504之後的下一個門牌號碼是甚麼？"
    ],
    "answer": "506",
    "hint": [
      "Skip the odd number.",
      "跳過單數。"
    ],
    "solution": [
      "505 is odd. The next even number is 506.",
      "505是單數，下一個雙數是506。"
    ],
    "explain": true
  },
  "s-d1": {
    "id": "s-d1-r2",
    "type": "number",
    "prompt": [
      "I count up in ones. The fifth number I say is 601. What was the first? Explain how you know.",
      "我逐一順數，第五個數是601。第一個數是甚麼？ 說明理由。"
    ],
    "answer": "597",
    "hint": [
      "How many gaps are there between five numbers?",
      "五個數之間有多少個間隔？"
    ],
    "solution": [
      "Go back four steps from 601 to 597. Check 597, 598, 599, 600, 601.",
      "由601退四步到597。驗算：597、598、599、600、601。"
    ],
    "explain": true
  },
  "s-d2": {
    "id": "s-d2-r2",
    "type": "number",
    "prompt": [
      "Tim counts back in ones and says 702, 701, 699, 698. Which number did he miss? Explain how you know.",
      "小添逐一倒數，讀出702、701、699、698。他漏了哪個數？ 說明理由。"
    ],
    "answer": "700",
    "hint": [
      "Find a jump that is too big.",
      "找出跳得太遠的一步。"
    ],
    "solution": [
      "701 to 699 is two steps. He missed 700.",
      "從701到699退了兩步，中間漏了700。"
    ],
    "explain": true
  },
  "s-d3": {
    "id": "s-d3-r2",
    "type": "number",
    "prompt": [
      "Three consecutive odd numbers have 799 as the smallest. May says the largest is 801. What is the largest? Explain how you know.",
      "三個連續單數中，最小的是799。美美說最大的是801。最大的是多少？ 說明理由。"
    ],
    "answer": "803",
    "hint": [
      "Check the position of 801.",
      "看看801排第幾。"
    ],
    "solution": [
      "799, 801, 803. Each jump is 2, so 801 is only the middle number.",
      "799、801、803。每次加2，所以801只是中間的數。"
    ],
    "explain": true
  },
  "c-n1": {
    "id": "c-n1-r2",
    "type": "number",
    "prompt": [
      "A team scores 503 points and another scores 530. What is the winning score?",
      "一隊得503分，另一隊得530分。勝出的隊伍得多少分？"
    ],
    "answer": "530",
    "hint": [
      "Compare the tens after the hundreds.",
      "比較百位後，再比較十位。"
    ],
    "solution": [
      "Both have 5 hundreds. 3 tens beat 0 tens, so 530 wins.",
      "兩數都有5個百。3個十大於0個十，所以530分勝出。"
    ],
    "explain": true
  },
  "c-n2": {
    "id": "c-n2-r2",
    "type": "number",
    "prompt": [
      "Three buses carry 298, 289 and 302 passengers in a day. How many passengers did the least busy bus carry?",
      "三輛巴士一天分別載客298、289和302人次。最少的是多少人次？"
    ],
    "answer": "289",
    "hint": [
      "Compare the hundreds first.",
      "先比較百位。"
    ],
    "solution": [
      "302 has 3 hundreds. Of the other two, 289 has fewer tens.",
      "302有3個百。其餘兩數中，289的十位數字較小。"
    ],
    "explain": true
  },
  "c-n3": {
    "id": "c-n3-r2",
    "type": "number",
    "prompt": [
      "Sort 460, 399 and 406 from smallest to largest. Which goes in the middle?",
      "把460、399和406由小至大排列。哪個數排在中間？"
    ],
    "answer": "406",
    "hint": [
      "Find the smallest and largest first.",
      "先找出最小和最大的數。"
    ],
    "solution": [
      "399 < 406 < 460. The middle number is 406.",
      "399 < 406 < 460。中間的數是406。"
    ],
    "explain": true
  },
  "c-d1": {
    "id": "c-d1-r2",
    "type": "number",
    "prompt": [
      "The number 4□2 is greater than 462. What is the smallest digit that fits the box? Explain how you know.",
      "4□2大於462。方格內最小可填哪個數字？ 說明理由。"
    ],
    "answer": "7",
    "hint": [
      "Would a 6 give a greater number?",
      "填6會得到較大的數嗎？"
    ],
    "solution": [
      "6 gives equality. 7 gives 472, the first possible number above 462 with this pattern.",
      "填6只會相等。填7得472，是符合條件的最小數。"
    ],
    "explain": true
  },
  "c-d2": {
    "id": "c-d2-r2",
    "type": "number",
    "prompt": [
      "Use 0, 5 and 8 once each to make the smallest three-digit number. What is it? Explain how you know.",
      "把0、5和8各用一次，組成最小的三位數。這個數是多少？ 說明理由。"
    ],
    "answer": "508",
    "hint": [
      "Which digits can go in the hundreds place?",
      "哪些數字可以放在百位？"
    ],
    "solution": [
      "0 cannot come first. Start with 5 and put 0 in the tens place to get 508.",
      "百位不能是0。百位選5，十位選0，得508。"
    ],
    "explain": true
  },
  "c-d3": {
    "id": "c-d3-r2",
    "type": "number",
    "prompt": [
      "Yan says 89□ can be greater than 900. Which digit gives the largest possible value in 89□? Explain whether Yan is right.",
      "欣欣說89□可以大於900。填哪個數字可令89□最大？解釋欣欣說得對不對。"
    ],
    "answer": "9",
    "hint": [
      "Compare the hundreds even after choosing the largest ones digit.",
      "選了最大的個位數字後，再比較百位。"
    ],
    "solution": [
      "9 gives 899. Even this has only 8 hundreds, so Yan is wrong.",
      "填9得899，仍然只有8個百，所以欣欣說錯了。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(q=>reasoningTasks[q.id]||q);
}
const estimateTasks={
  "e-n1": {
    "id": "e-n1-r2",
    "prompt": [
      "About how many dots are on the large card? Use the 100-dot card to explain.",
      "大卡上約有多少點？用100點的小卡解釋。"
    ],
    "hint": [
      "Imagine placing copies of the small card side by side.",
      "想像把幾張小卡並排。"
    ],
    "solution": [
      "Two groups of 100 leave 35 dots. A little over 200 fits.",
      "分成兩組100點後餘下35點，所以比200點多一些。"
    ]
  },
  "e-n2": {
    "id": "e-n2-r2",
    "prompt": [
      "A printer makes dot stickers in sheets of 100. Estimate the number of dots shown. About how many sheets would that fill?",
      "每張貼紙有100個圓點。估計圖中有多少點，約可貼滿多少張？"
    ],
    "hint": [
      "Compare the space covered at the same spacing.",
      "圓點間距相同，試比較所佔的空間。"
    ],
    "solution": [
      "300 dots fill 3 sheets. There are 18 more dots, so about 3 sheets is sensible.",
      "300點貼滿3張，還多18點，估計約3張是合理的。"
    ]
  },
  "e-n3": {
    "id": "e-n3-r2",
    "prompt": [
      "Estimate the dots on the large card. Explain using groups of 50.",
      "估計大卡上的點數。用每組50點來解釋。"
    ],
    "hint": [
      "Try combining two reference groups as a larger guide.",
      "試把兩組參考圓點合起來作比較。"
    ],
    "solution": [
      "Two groups make 100. Four make 200, just 18 more than the card has.",
      "兩組有100點，四組有200點，只比大卡多18點。"
    ]
  },
  "e-d1": {
    "id": "e-d1-r2",
    "prompt": [
      "Estimate the dots. Yan thinks 3 packs of 100 stickers can cover them all, one sticker per dot. Do you agree? Explain.",
      "估計點數。欣欣認為3包貼紙，每包100張，足夠每點貼一張。你同意嗎？解釋原因。"
    ],
    "hint": [
      "Picture the area covered by three reference groups.",
      "想像三組參考圓點佔多少位置。"
    ],
    "solution": [
      "3 packs give 300, short by 127. Even 4 packs leave 27 dots uncovered.",
      "3包有300張，還欠127張。即使用4包，仍有27點未貼。"
    ]
  },
  "e-d2": {
    "id": "e-d2-r2",
    "prompt": [
      "Estimate the dots. Ho says the number is closer to 300 than to 400. How could you check his claim?",
      "估計點數。小豪說點數較接近300而非400。怎樣核對？"
    ],
    "hint": [
      "Imagine half a reference group beyond 300.",
      "想像在300點以外再加半組參考圓點。"
    ],
    "solution": [
      "365 is 65 above 300 and only 35 below 400. It is closer to 400.",
      "365比300多65，比400少35，所以較接近400。"
    ]
  },
  "e-d3": {
    "id": "e-d3-r2",
    "prompt": [
      "Estimate the dots. One pupil sees about 5 groups of 100. Another sees about 6. Which estimate looks closer? Explain how to decide.",
      "估計點數。一人估計約有5組100點，另一人估計約有6組。哪個估計較接近？解釋怎樣判斷。"
    ],
    "hint": [
      "Look at what is left after five groups. Is it more or less than half a group?",
      "看看五組以外的圓點，比半組多還是少？"
    ],
    "solution": [
      "548 is 48 above 500 and 52 below 600. Both are reasonable, but 500 is closer by 4.",
      "548比500多48，比600少52。兩者都合理，但500的誤差少4。"
    ]
  }
};
for(const level of ['normal','difficult']){
 const practice=lessons.find(l=>l.id==='p2-estimate').practice;
 practice[level]=practice[level].map(q=>estimateTasks[q.id]?{...q,...estimateTasks[q.id]}:q);
}
const data={version:1,lessons,check,levels:['easy','normal','difficult'],all:[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check]};
root.MathQuizP2Data=data;if(typeof module!=='undefined')module.exports=data;
})(typeof window!=='undefined'?window:globalThis);
