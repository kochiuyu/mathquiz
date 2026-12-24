/* Original P1 lessons aligned to EDB 1N3: tens/ones, magnitude and order. */
((root)=>{
'use strict';
const pair=(en,zh)=>[en,zh], item=(id,lesson,prompt,answer,why,visual=null)=>({id,lesson,prompt,answer,why,visual});
const lessons=[
 {id:'bundles',title:pair('Tens, ones and one hundred','十、個與一百'),goal:pair('Read numbers to 100 using tens and ones.','用十和個讀出一百以內的數。'),steps:[
  {title:pair('A bundle stands for ten','一束代表十'),text:pair('Each long bundle contains ten sticks. Two bundles and four single sticks make 24. Count 10, 20, then 21, 22, 23, 24.','每長束有十枝棒。兩束加四枝單棒是24。先數10、20，再數21、22、23、24。'),visual:{kind:'bundles',a:24}},
  {title:pair('A zero keeps the ones place','個位的零不能漏'),text:pair('Four tens and no single ones make 40. The 4 stands for forty; the 0 says there are no extra ones. 40 and 4 are different numbers.','四個十，沒有單個的一，是40。4代表四十，0表示沒有額外的個。40和4是不同的數。'),visual:{kind:'bundles',a:40}},
  {title:pair('Ten tens make one hundred','十個十是一百'),text:pair('Count the bundles: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100. Ten bundles of ten make one hundred. We write 100.','逐束數：10、20、30、40、50、60、70、80、90、100。十束十枝棒是一百，寫作100。'),visual:{kind:'bundles',a:100}}
 ]},
 {id:'compare',title:pair('Which number is larger?','哪個數較大？'),goal:pair('Compare the tens first, then the ones.','先比較十，再比較個。'),steps:[
  {title:pair('Compare the tens first','先比較十位'),text:pair('24 has two tens; 42 has four tens. Four tens is more than two tens, so 42 is larger. Do not choose just by the ones digit.','24有兩個十，42有四個十。四個十比兩個十多，所以42較大。不能只看個位。'),visual:{kind:'comparison',a:24,b:42}},
  {title:pair('Same tens? Compare the ones','十位相同，再比個位'),text:pair('47 and 43 both have four tens. Seven ones is more than three ones, so 47 is larger and 43 is smaller.','47和43都有四個十。七個一比三個一多，所以47較大，43較小。'),visual:{kind:'comparison',a:47,b:43}},
  {title:pair('Think about the whole number','想想整個數'),text:pair('100 is ten tens. 99 is nine tens and nine ones. 100 comes after 99, so 100 is larger even though it ends in zero.','100是十個十，99是九個十和九個一。100在99之後，所以100較大，即使個位是零。'),visual:{kind:'comparison',a:100,b:99}}
 ]},
 {id:'order',title:pair('Order and continue','排列和接著數'),goal:pair('Order numbers and continue across a ten.','排列數字，跨過整十接著數。'),steps:[
  {title:pair('Smallest to largest','由小至大'),text:pair('Order 42, 24 and 40. Compare tens first: 24 is smallest. Then compare ones: 40 before 42. So: 24, 40, 42.','排列42、24、40。先比十位，24最小；再比個位，40在42前。次序：24、40、42。'),visual:{kind:'track',values:[24,40,42]}},
  {title:pair('Largest to smallest','由大至小'),text:pair('For largest to smallest, start with the largest. With 61, 16 and 60, compare the six tens, then the ones: 61, 60, 16.','由大至小時，先放最大的數。比較61、16和60，先看六個十，再看個位：61、60、16。'),visual:{kind:'track',values:[61,60,16]}},
  {title:pair('Cross a ten carefully','小心跨過整十'),text:pair('Count forwards: 38, 39, 40, 41. After nine ones, the next number has a new ten and zero ones. Backwards is 41, 40, 39, 38.','順數：38、39、40、41。個位是九後，下一個數多一個十，個位變成零。倒數是41、40、39、38。'),visual:{kind:'track',values:[38,39,40,41]}}
 ]}
];
function question(lesson,index,seed=0){const k=(index+seed)%12;
 if(lesson==='bundles'){
  const n=[24,30,42,56,70,68,100,91,85,60,29,37][k],t=Math.floor(n/10),o=n%10,ones=index%3===2;
  return item('bundles-'+k+(ones?'-ones':''),lesson,ones?pair(`The number is ${n}. After making all the full bundles of ten, how many single ones remain?`,`這個數是${n}。把能紮成十枝的全紮好後，剩下多少枝單棒？`):pair('Each long bundle holds ten sticks. What number do these sticks make?','每長束有十枝棒，這些棒組成甚麼數？'),ones?o:n,pair(`${t} tens and ${o} ones make ${n}. The single ones are ${o}.`,`${t}個十和${o}個一合成${n}，單個的一有${o}個。`),{kind:'bundles',a:n});
 }
 if(lesson==='compare'){
  const [a,b]=[[24,42],[47,43],[36,63],[58,52],[90,89],[100,99],[61,16],[74,78],[83,38],[95,90],[40,4],[29,30]][k],large=index%2===0,answer=large?Math.max(a,b):Math.min(a,b);
  return item('compare-'+k+'-'+large,lesson,pair(`Which number is ${large?'larger':'smaller'}: ${a} or ${b}? Write that number.`,`${a}和${b}哪個${large?'較大':'較小'}？寫出那個數。`),answer,pair(`Compare full tens first, then ones if the tens match. ${Math.max(a,b)} is larger; ${Math.min(a,b)} is smaller.`,`先比較完整的十，十相同再比個。${Math.max(a,b)}較大，${Math.min(a,b)}較小。`),{kind:'comparison',a,b});
 }
 const triples=[[21,22,23],[38,39,40],[64,46,60],[58,59,60],[98,99,100],[35,53,50],[31,32,33],[78,79,80],[91,19,90],[88,89,90],[11,12,13],[71,17,70]],values=triples[k],sort=index%3===2;
 if(sort){const sorted=[...values].sort((a,b)=>a-b);return item('order-'+k+'-middle',lesson,pair(`Arrange ${values.join(', ')} from smallest to largest. Which number is in the MIDDLE?`,`把${values.join('、')}由小至大排列，哪個數在中間？`),sorted[1],pair(`Compare tens, then ones: ${sorted.join(', ')}. The middle number is ${sorted[1]}.`,`先比十，再比個：${sorted.join('、')}。中間是${sorted[1]}。`));}
 // Sequence indices always use consecutive triples (the sorting slots above are separate).
 const starts=[21,38,46,58,98,68,31,78,41,88,11,91],ascending=[starts[k],starts[k]+1,starts[k]+2],seq=index%2?[...ascending].reverse():ascending;
 return item('order-'+k+'-gap',lesson,pair(`Count ${index%2?'backwards':'forwards'} by one: ${seq[0]}, □, ${seq[2]}. What is missing?`,`每次數一個，${index%2?'倒數':'順數'}：${seq[0]}、□、${seq[2]}。欠缺哪個數？`),seq[1],pair(`The sequence is ${seq.join(', ')}. Cross the ten carefully.`,`次序是${seq.join('、')}，小心跨過整十。`),{kind:'track',values:[seq[0],'□',seq[2]]});
}
const tasks={
  "bundles": {
    "normal": [
      [
        "Each bag holds 10 beads. There are 4 bags and 6 loose beads. How many beads?",
        "每袋有10粒珠子。有4袋和另外6粒，共有多少粒？",
        46,
        "Four bags hold 40. Add 6 to get 46.",
        "4袋有40粒，再加6粒，共46粒。"
      ],
      [
        "Pack 70 pencils in tens. How many full packs?",
        "把70枝鉛筆每10枝包成一包。可包成多少包？",
        7,
        "Count 10, 20, 30, 40, 50, 60, 70. That is 7 packs.",
        "10、20、30、40、50、60、70，共7包。"
      ],
      [
        "There are 38 sticks. Tie as many bundles of 10 as you can. How many sticks stay loose?",
        "把38枝棒每10枝紮成一束。盡量多紮，還剩多少枝散棒？",
        8,
        "Three tens use 30 sticks. The other 8 cannot make a ten.",
        "3束用了30枝，餘下8枝不足一束。"
      ]
    ],
    "difficult": [
      [
        "Ben writes 26 for 6 tens and 2 ones. What should he write?",
        "小斌把6個十和2個一寫成26。應寫甚麼數？",
        62,
        "The 6 goes in the tens place. 60 and 2 make 62.",
        "6要寫在十位。60和2合成62。"
      ],
      [
        "You have 5 tens and 13 ones. Make another ten. How many tens do you have now?",
        "你有5個十和13個一。再湊成一個十，現在有多少個十？",
        6,
        "13 ones make 1 ten and 3 ones. You now have 6 tens and 3 ones.",
        "13個一是1個十和3個一。現在有6個十和3個一。"
      ],
      [
        "You have 8 bundles of 10 sticks and 4 loose sticks. Untie one bundle. How many loose sticks now?",
        "有8束棒，每束10枝，另有4枝散棒。拆開一束後，有多少枝散棒？",
        14,
        "The open bundle adds 10 loose sticks to the 4. There are 14 loose sticks.",
        "拆開一束，多了10枝散棒。加上原來的4枝，共14枝。"
      ]
    ]
  },
  "compare": {
    "normal": [
      [
        "One box has 48 cards. Another has 5 packs of 10 cards. How many are in the fuller box?",
        "一盒有48張卡，另一盒有5包卡，每包10張。較多的一盒有多少張？",
        50,
        "5 tens make 50. That is more than 4 tens and 8 ones.",
        "5個十是50，比4個十和8個一多。"
      ],
      [
        "A shelf fits 65 books. Which set fits, 69 books or 63 books? Write the number of books.",
        "書架最多放65本書。69本和63本，哪一組放得下？寫本數。",
        63,
        "All have 6 tens. 3 ones is less than 5 ones, but 9 ones is more.",
        "都是6個十。3個一比5個一少，9個一卻較多。"
      ],
      [
        "Which is nearer to 100, 96 or 99?",
        "96和99，哪個數較接近100？",
        99,
        "Count up. From 99 it takes one step. From 96 it takes four.",
        "向上數，99只差一步，96差四步。"
      ]
    ],
    "difficult": [
      [
        "Yan says 59 is bigger than 61 because 9 beats 1. Which number is bigger?",
        "小欣說9比1大，所以59比61大。哪個數才較大？",
        61,
        "Compare tens first. 6 tens beat 5 tens even with 9 ones.",
        "先比十位。即使有9個一，5個十和9個一仍比6個十少。"
      ],
      [
        "Use 3 and 7 once each. Make a number smaller than 50. What is it?",
        "用3和7各一次，組成一個小於50的兩位數。是甚麼數？",
        37,
        "73 has 7 tens, too many. Put 3 in the tens place to make 37.",
        "73有7個十，太大了。把3放在十位，便是37。"
      ],
      [
        "My number has 8 tens. It is less than 84. What is the biggest it can be?",
        "我的數有8個十，比84小。最大可以是多少？",
        83,
        "84 is too big. Step back one to 83. It still has 8 tens.",
        "84不合要求。倒數一步是83，仍有8個十。"
      ]
    ]
  },
  "order": {
    "normal": [
      [
        "Pages go up by one. Which page comes just before 80?",
        "頁碼逐一增加。80頁的前一頁是第幾頁？",
        79,
        "Count back one from 80 to 79.",
        "從80倒數一步是79。"
      ],
      [
        "A lift goes down one floor at a time. It starts at 41. Which floor after two steps down?",
        "升降機從41樓開始，每次下降一層。下降兩次後到幾樓？",
        39,
        "The first stop is 40, then 39.",
        "第一次到40樓，第二次到39樓。"
      ],
      [
        "Put 72, 27 and 70 in order from small to large. Which goes in the middle?",
        "把72、27和70由小至大排列。中間是哪個數？",
        70,
        "27 comes first. 70 has fewer ones than 72, so the order is 27, 70, 72.",
        "27最小。70的個位比72小，次序是27、70、72。"
      ]
    ],
    "difficult": [
      [
        "Bo writes 46, 64, 60 from small to large. Fix the order. Which number goes last?",
        "小寶由小至大排成46、64、60。改正後，最後是哪個數？",
        64,
        "60 and 64 have 6 tens. 64 has more ones. Put 46, 60, 64.",
        "60和64都有6個十，64的個位較大。應排成46、60、64。"
      ],
      [
        "I counted back three steps and reached 87. Where did I start?",
        "我倒數三步到87。起點是甚麼數？",
        90,
        "Go the other way from 87. Count 88, 89, 90.",
        "從87反過來順數三步，數到88、89、90。"
      ],
      [
        "Put 35, 53 and 50 in order from large to small. Cover the middle card. Which number is hidden?",
        "把35、53和50由大至小排列，蓋住中間的數卡。蓋住了甚麼數？",
        50,
        "53 comes before 50. Both come before 35. The middle card is 50.",
        "53排在50前面，兩個數都比35大。中間是50。"
      ]
    ]
  }
};
function practice(lesson,level){return level==='easy'?[2,3,4].map(i=>question(lesson,i)):tasks[lesson][level].map((x,i)=>item(lesson+'-'+level+'-'+i+'-r2',lesson,pair(x[0],x[1]),x[2],pair(x[3],x[4])));}
root.MathQuizLearnHundred={lessons,question,practice};if(typeof module!=='undefined')module.exports=root.MathQuizLearnHundred;
})(typeof window!=='undefined'?window:globalThis);
