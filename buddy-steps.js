(()=>{
'use strict';
const p1Paths={count:'first',add:'first',bonds:'subtract',takeaway:'subtract',columnadd:'calculate',addthree:'calculate',columnsubtract:'calculate'};
function setup(){
 const params=new URLSearchParams(location.search);
 const fallback=location.pathname.endsWith('/learn.html') && params.get('stage')==='learn' &&
   Object.hasOwn(p1Paths,params.get('lesson')) && p1Paths[params.get('lesson')]===params.get('path');
 const example=document.querySelector('.mq-worked-example') || (fallback && document.querySelector('#learn-app > h1'));
 if(!example||document.getElementById('bridge-step'))return;
 const id=example.dataset.workedExample || params.get('lesson') || '', count=id==='count';
 const zh=new URLSearchParams(location.search).get('lang')==='zh',t=(a,b)=>zh?b:a;
 const primaryOne=!/^p[2-6]-/.test(id);
 // Each row contains a model, a supported calculation and a new problem.
 const lessons={
"p5-fractionof":["1/2 × 3/5 = 3/10","(1 × 3) / (2 × 5)","Multiply the numerators and the denominators separately.","分子乘分子，分母乘分母。","2/3 × 3/7 = ?/21","2 × 3 = ?,   3 × 7 = 21",6,"Fill in the numerator before simplifying.","先填上未約分的分子。","3/4 × 2/5 = ?/10",3,"Simplify the product to tenths.","把乘積約成分母是 10 的分數。","6/20 = 3/10"],
"p5-decwhole":["1.4 × 3 = 4.2","14 × 3 = 42","42 tenths make 4.2.","42 個十分之一就是 4.2。","2.3 × 4 = ?","23 × 4 = 92",9.2,"Write 92 tenths as a decimal.","把 92 個十分之一寫成小數。","1.25 × 6 = ?",7.5,"Multiply 125 hundredths by 6.","把 125 個百分之一乘 6。","750 ÷ 100 = 7.5"],
"p5-trianglearea":["△  8 cm × 5 cm ÷ 2 = 20 cm²","8 × 5 = 40","Two identical triangles form a parallelogram. Use perpendicular height.","兩個相同的三角形可拼成平行四邊形，要用垂直高度。",t("Triangle base 12 cm, height 7 cm. Area in cm²?","三角形底 12 厘米，高 7 厘米。面積是多少平方厘米？"),"12 × 7 ÷ 2",42,"Halve the product.","把乘積除以 2。",t("Triangle area 36 cm², base 9 cm. Height in cm?","三角形面積 36 平方厘米，底 9 厘米。高多少厘米？"),8,"Double the area before dividing by the base.","先把面積乘 2，再除以底。","36 × 2 ÷ 9 = 8 cm"],
"p5-volumerule":["4 cm × 3 cm × 2 cm = 24 cm³","4 × 3 = 12","Two layers of 12 unit cubes make 24.","每層 12 個單位立方體，兩層共 24 個。",t("Cuboid 5 × 4 × 3 cm. Volume in cm³?","長方體長、闊、高為 5、4、3 厘米。體積是多少立方厘米？"),"20 × 3",60,"Count 3 layers of 20.","每層 20 個，共 3 層。",t("Cuboid volume 120 cm³, base area 24 cm². Height in cm?","長方體體積 120 立方厘米，底面積 24 平方厘米。高多少厘米？"),5,"Divide the volume by the base area.","把體積除以底面積。","120 ÷ 24 = 5 cm"],
"p5-twostep":["3x + 5 = 26","3x = 21 → x = 7","Undo the addition first, then divide both sides by 3.","兩邊先減去 5，再同除以 3。","4x + 6 = 38,   x = ?","4x = 32",8,"Divide 32 by 4.","把 32 除以 4。",t("Five identical pens and a $3 bag cost $48. Price per pen in dollars?","5 枝同價的筆和一個 3 元的袋共 48 元。每枝筆多少元？"),9,"Subtract the bag price, then share the rest equally.","先減去袋的價錢，再把餘款平分。","(48 − 3) ÷ 5 = 9"],
"p6-fractiondivision":["3/4 ÷ 1/4 = 3","0.75 ÷ 0.25 = 3","Count how many quarters fit in three quarters.","看看四分之三包含多少個四分之一。","5/8 ÷ 1/8 = ?","0.625 ÷ 0.125",5,"Count the eighths.","數數有多少個八分之一。",t("How many 1/4 L cups fill 1½ L?","用容量 1/4 升的杯，要多少杯才有 1½ 升？"),6,"Convert both amounts to decimals.","把兩個容量都化成小數。","1.5 ÷ 0.25 = 6"],
"p6-percentamount":["25% × 80 = 20","25% = 1/4","One quarter of 80 is 20.","80 的四分之一是 20。","15% × 120 = ?","10% → 12,   5% → 6",18,"Add the two parts.","把兩部分相加。",t("A $240 jacket is 15% off. How many dollars do you pay?","外套原價 240 元，減價 15%。要付多少元？"),204,"Subtract the discount from the original price.","從原價減去折扣金額。","240 × 0.15 = 36 → 240 − 36 = 204"],
"p6-fairspeed":["60 m ÷ 12 s = 5 m/s","60 : 12 = 5 : 1","Compare distances in the same amount of time.","比較相同時間內走過的距離。",t("At constant speed, 42 m takes 7 s. How many metres in 1 s?","勻速走 42 米需 7 秒。每秒走多少米？"),"42 : 7 = ? : 1",6,"Divide both quantities by 7.","把兩個數量都除以 7。",t("At constant speed, a car travels 72 m in 6 s. How many metres in 15 s?","汽車勻速行駛，6 秒行 72 米。15 秒行多少米？"),180,"Find the distance in one second first.","先求每秒行多少米。","72 ÷ 6 × 15 = 180 m"],
"p6-brackets":["3(x + 2) = 21","x + 2 = 7 → x = 5","Divide both sides by 3 to isolate the bracket.","兩邊同除以 3，先求括號內的值。","4(x + 3) = 44,   x = ?","x + 3 = 11",8,"Subtract 3 from both sides.","兩邊同減 3。","5(x − 4) = 35,   x = ?",11,"Divide by 5, then undo the subtraction.","先除以 5，再用加法還原。","x − 4 = 7 → x = 11"], 
 'p3-splitproduct':['23 × 3 = 69','20 × 3 = 60 · 3 × 3 = 9','Multiply the tens and ones separately. Then add.','把十位和個位分開乘，再相加。','32 × 4 = ?','30 × 4 = 120 · 2 × 4 = 8',128,'Join 120 and 8.','把 120 和 8 相加。','43 × 3 = ?',129,'Split 43 into 40 and 3. Multiply both by 3.','把 43 分成 40 和 3，各乘 3。'],
 'p3-shareplaces':['84 ÷ 4 = 21','80 ÷ 4 = 20 · 4 ÷ 4 = 1','Share the tens first, then share the ones.','先平分整十的部分，再平分個位。','69 ÷ 3 = ?','60 ÷ 3 = 20 · 9 ÷ 3 = 3',23,'Add the two shares.','把兩部分的商相加。','88 ÷ 2 = ?',44,'Halve 80 and halve 8.','分別找出 80 和 8 的一半。'],
 'p3-mixedpriority':['6 + 3 × 4 = 18','3 × 4 = 12 · 6 + 12 = 18','Multiply before adding.','先乘後加。','9 + 5 × 3 = ?','5 × 3 = 15',24,'Add 9 to the product.','把 9 加到乘積上。','40 − 6 × 4 = ?',16,'Multiply 6 by 4 before subtracting.','先算 6 乘 4，再做減法。'],
 'p3-equalparts':[t('3 of 5 equal parts','5 等份中的 3 份'),'■ ■ ■ □ □   →   3/5','The bottom number counts all equal parts. The top counts the shaded ones.','分母是總份數，分子是塗色的份數。',t('How many equal parts in all?','共有多少等份？'),'■ ■ □ □ □ □',6,'Count both filled and empty squares.','數出所有實心和空心方格。',t('A strip has 8 equal parts. Three are shaded. What is the denominator?','紙條分成 8 等份，其中 3 份塗色。分母是多少？'),8,'Use the total number of equal parts.','要看總共分成多少等份。'],
 'p4-splitproduct':['24 × 13 = 312','24 × 10 = 240 · 24 × 3 = 72','Split 13 into 10 and 3. Add both products.','把 13 分成 10 和 3，再把兩個乘積相加。','32 × 14 = ?','32 × 10 = 320 · 32 × 4 = 128',448,'Add 320 and 128.','把 320 和 128 相加。','26 × 23 = ?',598,'Multiply 26 by 20, then by 3. Add.','分別算 26 乘 20 和 26 乘 3，再相加。'],
 'p4-trialquotient':['156 = 24 × 6 + 12','24 × 6 = 144 · 24 × 7 = 168','Six groups fit. Twelve are left.','可分成 6 組，餘 12。',t('How many full groups of 32 fit in 230?','230 最多可分成多少個完整的 32？'),'32 × 7 = 224 · 32 × 8 = 256',7,'Choose the larger product that does not exceed 230.','找出不超過 230 的最大倍數。',t('How many full groups of 43 fit in 359?','359 最多可分成多少個完整的 43？'),8,'Compare 43 × 8 and 43 × 9 with 359.','把 43 × 8 和 43 × 9 分別與 359 比較。'],
 'p4-addlikeparts':['2/9 + 3/9 = 5/9','2 + 3 = 5','Both parts are ninths. Add the numerators and keep the denominator.','每份都是九分之一。分母不變，只把分子相加。','3/8 + 2/8 = ?/8',t('Enter the missing numerator.','填上分子。'),5,'Add 3 and 2.','把 3 和 2 相加。','4/11 + 5/11 = ?/11',9,'How many elevenths altogether?','共有多少個十一分之一？'],
 'p4-equalpriority':['36 ÷ 6 × 2 = 12','36 ÷ 6 = 6 · 6 × 2 = 12','Multiplication and division have equal priority. Work from left to right.','乘除同級，從左到右計算。','48 ÷ 8 × 5 = ?','48 ÷ 8 = 6',30,'Multiply the quotient by 5.','把商乘 5。','72 ÷ 9 × 7 = ?',56,'Start with 72 divided by 9.','先算 72 除以 9。'],
 add:['3 + 2 = 5','● ● ●  +  ● ●','Join both groups.','把兩組合起來。','4 + 3 = ?','● ● ● ●  +  ● ● ●',7,'Start at 4. Count on three times.','從 4 開始，向上數三次。','6 + 3 = ?',9,'Count on from 6.','從 6 開始向上數。'],
 bonds:['3 + 5 = 8','8 − 3 = 5','Take one part away to find the other.','從總數減去一部分，就找到另一部分。','4 + ? = 9','9 − 4 = ?',5,'Count from 4 up to 9.','從 4 數到 9，數了多少步？','? + 6 = 13',7,'Take 6 away from 13.','從 13 減去 6。'],
 takeaway:['7 − 2 = 5','● ● ● ● ●  × ×','Cross out two. Count what stays.','劃去兩個，數數剩下多少。','9 − 3 = ?','● ● ● ● ● ●  × × ×',6,'Count only the dots.','只數剩下的圓點。','12 − 4 = ?',8,'Take away 2 to reach 10, then take away 2 more.','先減 2 到 10，再減 2。'],
 columnadd:['23 + 14 = 37','20 + 10 = 30 · 3 + 4 = 7','Add ones to ones and tens to tens.','個位加個位，十位加十位。','34 + 25 = ?','30 + 20 = 50 · 4 + 5 = 9',59,'Join 5 tens and 9 ones.','把 5 個十和 9 個一合起來。','46 + 32 = ?',78,'Add 6 and 2, then the tens.','先算 6 加 2，再算十位。'],
 addthree:['6 + 5 + 4 = 15','6 + 4 = 10 · 10 + 5 = 15','Find a pair that makes ten.','找出可以湊成十的兩個數。','7 + 4 + 3 = ?','7 + 3 = 10',14,'Add the 4 to 10.','把 4 加到 10。','8 + 9 + 2 = ?',19,'Pair 8 with 2 first.','先把 8 和 2 相加。'],
 columnsubtract:['56 − 23 = 33','33 + 23 = 56','Check by adding back what you took away.','加回減去的數來驗算。','68 − 24 = ?','60 − 20 = 40 · 8 − 4 = 4',44,'Join the tens and ones.','把十位和個位的結果合起來。','97 − 35 = ?',62,'Your answer plus 35 should equal 97.','答案加 35 應等於 97。'],
 'p2-carry':['148 + 125 = 273','8 + 5 = 13 · 4 + 2 + 1 = 7','Trade 10 ones for 1 ten. Add it in the tens column.','把 10 個一換成 1 個十，記得加在十位。','236 + 147 = ?','6 + 7 = 13',383,'Write 3 ones. Carry 1 ten.','個位寫 3，向十位進 1。','358 + 267 = ?',625,'Check both the ones and the tens for exchanges.','看看個位和十位是否都要進位。'],
 'p2-smartadd':['25 + 16 + 75 = 116','25 + 75 = 100','Pair numbers that make a hundred.','先找出能湊成一百的數。','40 + 27 + 60 = ?','40 + 60 = 100',127,'Which number is left to add?','還剩哪個數未加？','35 + 48 + 65 = ?',148,'Try 35 and 65 together.','先把 35 和 65 相加。'],
 'p2-borrow':['154 − 128 = 26','154 = 100 + 40 + 14','Exchange a ten for ten ones. Now subtract 8 from 14.','把 1 個十換成 10 個一，再從 14 減去 8。','263 − 137 = ?','263 = 200 + 50 + 13',126,'Use 13 ones and 5 tens.','用 13 個一和 5 個十來算。','472 − 246 = ?',226,'Trade one ten. How many tens remain?','換走 1 個十後，還有多少個十？'],
 'p2-repeated':['3 + 3 + 3 = 9','3 × 3 = 9','Each group has three. Count the groups.','每組有三個，數數有多少組。','4 + 4 + 4 = ?','4 × 3 = ?',12,'Add 4 to 8.','把 4 加到 8。','5 × 4 = ?',20,'Add four lots of 5.','把 4 個 5 相加。'],
 'p2-share':[t('12 buns, 3 trays. How many per tray?','12 個包平均放在 3 個盤，每盤多少個？'),'12 ÷ 3 = 4','Give each tray one bun at a time.','每次在每個盤放一個包。',t('15 buns shared equally on 3 trays. How many per tray?','15 個包平均放在 3 個盤，每盤多少個？'),'3 × ? = 15',5,'Count in threes to 15.','每次加 3，數到 15。',t('24 buns shared equally on 4 trays. How many per tray?','24 個包平均放在 4 個盤，每盤多少個？'),6,'Multiply your answer by 4 to check.','把答案乘 4 來驗算。'],
 'p2-group':[t('12 buns, 4 per bag. How many bags?','12 個包，每袋裝 4 個，要多少袋？'),'12 ÷ 4 = 3','Count how many groups of four you can make.','數數可以分成多少組，每組 4 個。',t('20 buns, 5 per bag. How many bags?','20 個包，每袋裝 5 個，要多少袋？'),'5 + 5 + 5 + 5 = 20',4,'Count the fives.','數數有多少個 5。',t('35 buns, 5 per bag. How many bags?','35 個包，每袋裝 5 個，要多少袋？'),7,'How many jumps of 5 reach 35?','每次跳 5，要跳多少次才到 35？']
 };
 const row=Object.hasOwn(lessons,id)?lessons[id]:null;
 if(!count&&id!=='p2-subzeros'&&!row)return;
 const root=document.createElement('div');
 root.id='bridge-step';
 root.innerHTML=`<style>
 #bridge-step{margin:8px 0 12px;font:500 16px/1.45 system-ui;color:#153f39}
 #bridge-step section{padding:12px;background:#eff9f4;border:1px solid #abd8c7;border-radius:18px}
 #bridge-step button,#bridge-step a{box-sizing:border-box;min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:9px 12px;margin:3px 3px 3px 0;border-radius:14px;font:700 16px/1.35 system-ui;background:#106655;color:white;border:0;text-decoration:none}
 #bridge-step .quiet{background:white;color:#185449;border:1px solid #9ec8bd}
 #bridge-step h3{font:750 18px/1.35 system-ui;margin:6px 0;color:#173e37}
 #bridge-step input{box-sizing:border-box;width:94px;min-height:46px;border:2px solid #59877e;color:#143b37;background:white;border-radius:10px;font:700 20px system-ui;text-align:center}
 #bridge-step .dots{display:grid;grid-template-columns:repeat(5,30px);gap:7px;margin:12px auto;width:178px}
 #bridge-step i{display:grid;place-items:center;width:30px;height:30px;background:#147261;border-radius:50%;color:white;font:700 16px system-ui}
 #bridge-step output{display:block;margin:6px 0;font-weight:650;color:#643d10}
 #bridge-step :focus-visible{outline:3px solid #4267be;outline-offset:2px}
 @media print{#bridge-step{display:none}}
 </style><div></div>`;
 if(example.matches('h1'))example.after(root);else example.before(root);
 const box=root.lastElementChild;
 const start=t('Try with your buddy','跟伙伴試一試');
 const tasks=row?[
 [row[0],null,t(row[2],row[3])],
 [row[4],row[6],t(row[7],row[8])],
 [row[9],row[10],t(row[11],row[12])]
 ]:count?[
 [t('Point to each counter once.','每個圓片只指一次。'),3,t('The last number tells us how many.','最後數到的數就是總數。')],
 [t('Count from left to right. How many?','由左至右數，有多少個？'),5,t('Touch one circle for each number you say.','每說一個數，就指一個圓片。')],
 [t('Your turn. How many counters?','自己試，有多少個圓片？'),7,t('Count the top row, then keep counting below.','先數上排，再接着數下排。')]
 ]:[
 [t('500 − 268 · Start with 500','500 − 268 · 先看 500'),0,t('Trade 1 hundred for 10 tens, then 1 ten for 10 ones.','把 1 百換成 10 十，再把 1 十換成 10 個一。')],
 [t('400 − 156 · After both trades, how many tens are left?','400 − 156 · 換了兩次後，十位還有多少個十？'),9,t('You had 10 tens and traded one for 10 ones.','原有 10 個十，拿走 1 個十換成 10 個一。')],
 [t('Now solve 600 − 237.','自己計算 600 − 237。'),363,t('Regroup 600 as 5 hundreds, 9 tens and 10 ones. Start with the ones.','把 600 換成 5 百、9 十和 10 個一。先算個位。')]
 ];
 // Keep each question, answer, hint and optional explanation together.
 const grouping=id==='p6-fractiondivision';
 const variants={
 count:[tasks[2][0],9,t('Count the five on top, then the ones below.','先數上排的五個，再數下排的圓片。')],
 add:['5 + 3 = ?',8,t('Count on three from five.','從 5 開始向上數三次。')],
 bonds:['? + 5 = 14',9,t('Count from 5 up to 14.','從 5 數到 14，數了多少步？')],
 takeaway:['13 − 6 = ?',7,t('Take away 3 to reach 10. How many more must go?','先減 3 到 10，還要減多少？')],
 columnadd:['53 + 26 = ?',79,t('Add the ones, then the tens.','先加個位，再加十位。')],
 addthree:['7 + 6 + 3 = ?',16,t('Make ten with 7 and 3.','先用 7 和 3 湊十。')],
 columnsubtract:['86 − 23 = ?',63,t('Add 23 back to check.','加回 23 驗算。')],
 'p2-carry':['467 + 185 = ?',652,t('Carry from ones and tens.','個位和十位都要進位。')],
 'p2-smartadd':['26 + 37 + 74 = ?',137,t('Pair 26 with 74.','先把 26 和 74 相加。')],
 'p2-borrow':['583 − 257 = ?',326,t('Trade one ten for ten ones.','把一個十換成十個一。')],
 'p2-subzeros':['700 − 348 = ?',352,t('Rename 700 as 6 hundreds, 9 tens and 10 ones.','把 700 換成 6 百、9 十和 10 個一。')],
 'p2-repeated':['6 × 4 = ?',24,t('Add four lots of 6.','把 4 個 6 相加。')],
 'p2-share':[t('28 buns shared equally on 4 trays. How many per tray?','28 個包平均放在 4 個盤，每盤多少個？'),7,t('Multiply by 4 to check.','乘 4 驗算。')],
 'p2-group':[t('30 buns, 5 per bag. How many bags?','30 個包，每袋裝 5 個，要多少袋？'),6,t('Count jumps of 5 up to 30.','每次跳 5，到 30 要跳多少次？')],
 'p3-splitproduct':['32 × 4 = ?',128,t('Multiply 30 and 2 separately.','把 30 和 2 分別乘 4。')],
 'p3-shareplaces':['96 ÷ 3 = ?',32,t('Share 90 and 6 separately.','把 90 和 6 分別除以 3。')],
 'p3-mixedpriority':['50 − 7 × 5 = ?',15,t('Multiply first.','先做乘法。')],
 'p3-equalparts':[t('A strip has 10 equal parts. Four are shaded. What is the denominator?','紙條分成 10 等份，其中 4 份塗色。分母是多少？'),10,t('Count all equal parts.','數出全部等份。')],
 'p4-splitproduct':['24 × 32 = ?',768,t('Split 32 into 30 and 2.','把 32 分成 30 和 2。')],
 'p4-trialquotient':[t('How many full groups of 32 fit in 231?','231 最多可分成多少個完整的 32？'),7,t('Compare multiples of 32 with 231.','把 32 的倍數與 231 比較。')],
 'p4-addlikeparts':['3/13 + 5/13 = ?/13',8,t('Add the numerators.','把分子相加。')],
 'p4-equalpriority':['48 ÷ 6 × 5 = ?',40,t('Work from left to right.','從左至右計算。')],
 'p5-fractionof':['2/3 × 3/5 = ?/5',2,t('Simplify to fifths.','約成分母是 5 的分數。'),'6/15 = 2/5'],
 'p5-decwhole':['1.35 × 4 = ?',5.4,t('Multiply 135 hundredths by 4.','把 135 個百分之一乘 4。'),'540 ÷ 100 = 5.4'],
 'p5-trianglearea':[t('Triangle area 45 cm², base 10 cm. Height in cm?','三角形面積 45 平方厘米，底 10 厘米。高多少厘米？'),9,tasks[2][2],'45 × 2 ÷ 10 = 9 cm'],
 'p5-volumerule':[t('Cuboid volume 108 cm³, base area 18 cm². Height in cm?','長方體體積 108 立方厘米，底面積 18 平方厘米。高多少厘米？'),6,tasks[2][2],'108 ÷ 18 = 6 cm'],
 'p5-twostep':[t('Four identical pens and a $5 bag cost $37. Price per pen in dollars?','4 枝同價的筆和一個 5 元的袋共 37 元。每枝筆多少元？'),8,tasks[2][2],'(37 − 5) ÷ 4 = 8'],
 'p6-fractiondivision':[t('How many 3/8 L bottles can you fill with 1½ L?','把 1½ 升水裝入每瓶容量 3/8 升的瓶子，可裝滿多少瓶？'),4,t('Write 1½ as eighths. Count groups of three eighths.','把 1½ 化成八分之幾，再每三份分一組。'),'12/8 ÷ 3/8 = 12 ÷ 3 = 4'],
 'p6-percentamount':[t('A $300 coat is 15% off. How many dollars do you pay?','外套原價 300 元，減價 15%。要付多少元？'),255,tasks[2][2],'300 − 300 × 0.15 = 255'],
 'p6-fairspeed':[t('At constant speed, a car travels 80 m in 5 s. How many metres in 12 s?','汽車勻速行駛，5 秒行 80 米。12 秒行多少米？'),192,tasks[2][2],'80 ÷ 5 × 12 = 192 m'],
 'p6-brackets':['6(x − 3) = 54, x = ?',12,t('Divide by 6. Then add 3.','先除以 6，再加 3。'),'x − 3 = 9 → x = 12']
 };
 const finals=[[...tasks[2],row?.[13]],variants[id]];
 if(grouping)finals.push([t('How many 1/4 L cups fill 1¾ L?','用容量 1/4 升的杯，要多少杯才有 1¾ 升？'),7,t('Count quarters in one litre, then add three more.','先數一升有多少個四分之一升，再加三個。'),'7/4 ÷ 1/4 = 7']);
 let round=0;
 function reset(){
 box.innerHTML='<button type="button">'+start+' →</button>';
 box.firstChild.onclick=()=>{
 if(!primaryOne&&!/^p[23456]-/.test(id))return show(0);
 const frame=document.createElement('iframe'),back=document.createElement('button');
 frame.title=t('Buddy classroom','伙伴小教室');
 frame.style.cssText='display:block;width:100%;max-width:560px;height:420px;margin:auto;border:0';
 back.type='button';back.className='quiet';back.textContent=t('Back to lesson','返回課堂');
 back.onclick=()=>{reset();box.firstChild.focus()};
 const learner=document.querySelector('#mqui-learner')?.selectedIndex??Number(params.get('learner')||0);
 frame.onload=()=>{
 const doc=frame.contentDocument,main=doc?.querySelector('main');
 if(!main||!doc.querySelector('.go')){show(0);return}
 const resize=()=>frame.style.height=Math.ceil(main.getBoundingClientRect().height)+'px';
 resize();new ResizeObserver(resize).observe(main);
 frame.contentWindow.addEventListener('classroom-practice',()=>{
 if(!primaryOne && params.get('stage')==='easy'){
 const jump=document.querySelector('.mq-try-now');
 if(jump){reset();jump.click();return}
 }
 const practice=document.querySelector(primaryOne?'a.mq-path-phase[href*="stage=practice"]':'a.mq-path-phase[href*="stage=easy"]');
 if(practice)practice.click();else back.click();
 });
 doc.querySelector('.go').focus({preventScroll:true});frame.scrollIntoView({block:'center'});
 };
 frame.src='buddy-classroom.html?v=8&lessonMode=1&lesson='+encodeURIComponent(id)+'&learner='+learner+'&lang='+(zh?'zh':'en');
 box.replaceChildren(frame,back);
 };
 }
 function show(n){
 const [question,answer,clue,method]=n===2?finals[round]:tasks[n];
 const senior=row&&row.length>13;
 const picture=id==='p4-addlikeparts'&&n===2?t('Enter the missing numerator.','填上分子。'):row?(n===2?'':'<b>'+row[n?5:1]+'</b>'):count?'<div class="dots">'+Array.from({length:answer},(_,i)=>'<i aria-label="'+t('counter','圓片')+'" role="img">'+(!n?i+1:'')+'</i>').join('')+'</div>':n===0?'<b>500 = 400 + 100<br> = 400 + 90 + 10<br>500 − 268 = 232</b>':n===1?'400 = 300 + 100<br>100 = ? × 10 + 10 × 1':'';
 box.innerHTML=`<section><b>${n+1} / 3 · ${[t('Watch','看一看'),t('Together','一起試'),t('On your own','自己試')][n]}</b><h3 tabindex="-1" id="bridge-q">${question}</h3>${picture}<output aria-live="polite"></output><div></div><button type="button" class="quiet">${t('Back to lesson','返回課堂')}</button></section>`;
 const panel=box.firstChild,msg=panel.querySelector('output'),actions=msg.nextElementSibling;
 panel.lastElementChild.onclick=()=>{reset();box.firstChild.focus()};
 function next(){
 actions.innerHTML='<button type="button">'+(n===2?t('New question','換一題'):t('Next →','下一步 →'))+'</button>';
 actions.firstChild.onclick=()=>{
   if(n===2)round=(round+1)%finals.length;
   show(n===2?2:n+1);
 };
 if(n===2){
 const repeat=document.createElement('button');
 repeat.type='button';repeat.className='quiet';repeat.textContent=t('Repeat steps','重溫步驟');
 repeat.onclick=()=>show(0);actions.append(repeat);
 const practice=document.querySelector(primaryOne?'a.mq-path-phase[href*="stage=practice"]':'a.mq-path-phase[href*="stage=easy"]');
 if(practice){const link=document.createElement('a');link.href=practice.href;link.textContent=grouping?t('Related: decimals','相關練習：小數'):t('Practise','自己練習');link.className='quiet';if(!primaryOne&&new URLSearchParams(location.search).get('stage')==='easy')link.onclick=e=>{const jump=document.querySelector('.mq-try-now');if(jump){e.preventDefault();reset();jump.click()}};actions.append(link)}
 }
 }
 if(!n){msg.textContent=clue;next()}
 else{
 actions.innerHTML='<input aria-labelledby="bridge-q" inputmode="numeric" autocomplete="off" maxlength="4"> <button type="button">'+t('Check','核對')+'</button>';
 let missed=false;
 const field=actions.firstChild;
 if(id==='p5-decwhole'){field.inputMode='decimal';field.maxLength=8}
 function check(){
 const v=field.value.trim().replace(/[０-９]/g,c=>String(c.charCodeAt(0)-65296));
 if(!(id==='p5-decwhole'?/^(?:\d+|\d*\.\d+)$/:/^\d+$/).test(v)){msg.textContent=t('Enter a number.','請輸入數字。');field.focus();return}
 if(+v!==answer){missed=true;msg.textContent=t('Try again. ','再試試。')+clue;field.focus();field.select();return}
 msg.textContent=(missed?t('You kept trying! ','你堅持再試，成功了！'):t('That’s right! ','答對了！'))+(row?(question.includes('=')&&question.includes('?')?question.replace('?',answer):String(answer)):count?t(answer+' counters.',answer+' 個圓片。'):n===1?'400 = 300 + 90 + 10':answer+' + '+(round?'348 = 700':'237 = 600'));
 if(senior&&n===2){
 const explain=document.createElement('details');
 explain.innerHTML='<summary>'+t('Explain your first step. Then check.','說明第一步，再核對。')+'</summary><b>'+method+'</b>';
 msg.after(explain);
 }
 next();actions.firstChild.focus();
 }
 actions.lastChild.onclick=check;
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();check()}};
 }
 panel.querySelector('h3').focus({preventScroll:true});panel.scrollIntoView({block:'center'});
 }
 reset();
}
function mount(){
 setup();
 const app=document.querySelector('#learn-app');
 if(app && Object.hasOwn(p1Paths,new URLSearchParams(location.search).get('lesson')))
   new MutationObserver(setup).observe(app,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
