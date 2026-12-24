/* Original P1 1N3 teaching: count grouped objects and estimate quantities below 100. */
((root)=>{
'use strict';const pair=(a,b)=>[a,b],group=(size,count,extra=0)=>({kind:'groups',size,count,extra}),estimate=n=>({kind:'estimate',n,reference:10});
const item=(id,lesson,prompt,answer,why,visual)=>({id,lesson,prompt,answer,why,visual});
const lessons=[
 {id:'twos',title:pair('Count in twos','兩個兩個數'),goal:pair('Touch each pair once and keep track of the total.','每對只數一次，記住累計總數。'),steps:[
  {title:pair('Keep two together','兩個放在一起'),text:pair('Each box holds two counters. Touch one box at a time and say 2, 4, 6, 8. Four boxes hold eight counters.','每框有兩個圓片。每次指一框，說2、4、6、8。四框共有八個圓片。'),visual:group(2,4)},
  {title:pair('Say the running total','說出累計總數'),text:pair('The numbers 2, 4, 6, 8, 10, 12 tell how many counters we have reached, not how many boxes. The last number is the total.','2、4、6、8、10、12表示數到的圓片總數，不是框數。最後的數就是總數。'),visual:group(2,6)},
  {title:pair('Count a single one last','最後數單獨的一個'),text:pair('Count the pairs: 2, 4, 6, 8, 10. One counter is outside the boxes. Count one more: 11. Do not call the single counter another pair.','先數每對：2、4、6、8、10。框外有一個圓片，再數一個是11。單獨的一個不是一對。'),visual:group(2,5,1)}
 ]},
 {id:'fives',title:pair('Count in fives and tens','五個、十個一組數'),goal:pair('Use equal groups and count any loose counters last.','用相同數量的一組來數，最後數散開的圓片。'),steps:[
  {title:pair('Five in each group','每組五個'),text:pair('Touch each box once: 5, 10, 15, 20. Every new box adds five counters to the running count.','每框指一次：5、10、15、20。每數一框，累計數量就多五個。'),visual:group(5,4)},
  {title:pair('Ten in each group','每組十個'),text:pair('Now each box holds ten. Count 10, 20, 30, 40, 50. Check the group size before choosing how to count.','現在每框有十個。數10、20、30、40、50。先看清每組有多少個，再選擇怎樣數。'),visual:group(10,5)},
  {title:pair('Groups first, loose ones last','先數整組，後數散開的'),text:pair('Count the boxes: 10, 20, 30. Then count the loose counters: 31, 32, 33. A partial group is not a full ten.','先數框內：10、20、30。再數散開的：31、32、33。不足十個的一組不能當作十個。'),visual:group(10,3,3)}
 ]},
 {id:'estimate',title:pair('Estimate, then check','先估計，再核對'),goal:pair('Use a known group of ten to choose a reasonable estimate.','以已知的十個作參考，選擇合理的估計。'),steps:[
  {title:pair('Use a known group','用已知數量作參考'),text:pair('The reference group has ten counters. Before counting the other collection, imagine how many groups of ten fit.','參考組有十個圓片。先別數另一堆，想想可分成多少組十個。'),visual:estimate(23)},
  {title:pair('An estimate is about how many','估計是大約多少'),text:pair('This looks a little more than two reference groups. About 20 is more reasonable than about 70. An estimate need not equal the exact count. Different nearby estimates can make sense.','這堆看來比兩個參考組多一點。大約20比大約70合理。估計不必等於確切數量，相近的不同估計也可以合理。'),visual:estimate(23)},
  {title:pair('Check after estimating','估計後再核對'),text:pair('After saying your estimate, count the counters to check: there are 23. Compare that with about 20. Try this with a small collection of real objects too.','先說出估計，再數圓片核對：共有23個。與大約20比較。也可以用一小堆實物試一試。'),visual:estimate(23)}
 ]}
];
const pairs=[3,4,5,6,7,8,9,10,11,12,13,14];
const fives=[[5,3,0],[10,3,0],[5,4,0],[10,4,0],[5,5,0],[10,5,0],[5,6,0],[10,6,0],[5,7,0],[10,7,0],[5,8,0],[10,9,0]];
const estimates=[[18,20,70],[33,10,30],[22,20,80],[47,50,10],[61,20,60],[28,30,80],[42,10,40],[67,70,20],[54,50,10],[36,40,80],[24,20,70],[58,60,20]];
function counting(id,lesson,size,count,extra,prompt){const answer=size*count+extra,seq=Array.from({length:count},(_,i)=>(i+1)*size).join(', ');return item(id,lesson,prompt||pair(`Each box holds ${size}. Count all the counters.`,`每框有${size}個，數數全部圓片。`),answer,pair(`Count the boxes: ${seq}. ${extra?'Then count '+extra+' loose counters. ':''}There are ${answer} counters.`,`先數每框：${seq}。${extra?'再數'+extra+'個散開的圓片。':''}共有${answer}個圓片。`),group(size,count,extra));}
function estimating(id,n,a,b,prompt){const answer=Math.abs(n-a)<Math.abs(n-b)?a:b;return item(id,'estimate',prompt||pair(`Use the reference ten. Which estimate is more reasonable: ${a} or ${b}? Enter that choice.`,`參考十個的一組，${a}或${b}哪個估計較合理？輸入所選的數。`),answer,pair(`Of these two choices, about ${answer} fits better. Counting afterwards gives ${n}. Estimates are approximate; other nearby estimates may also be reasonable.`,`這兩個選擇中，大約${answer}較合理。之後逐個數，共有${n}個。估計是大約數量，其他相近估計也可能合理。`),estimate(n));}
function question(lesson,index,seed=0){const k=(index+seed)%12;if(lesson==='twos')return counting('twos-'+k,lesson,2,pairs[k],0);if(lesson==='fives')return counting('fives-'+k,lesson,...fives[k]);return estimating('estimate-'+k,...estimates[k]);}
const tasks={
 twos:{normal:()=>[
  {"id": "twos-n0-r2", "lesson": "twos", "prompt": ["Each box shows two shoes. Include the single shoe. How many shoes are there?", "每框有兩隻鞋。連單獨的一隻，共有多少隻鞋？"], "answer": 11, "why": ["Count 2, 4, 6, 8, 10. The single shoe makes 11.", "數2、4、6、8、10，再加一隻，共11隻。"], "hint": ["Touch each box once as you count in twos.", "兩個兩個數，每框只指一次。"],visual:group(2,5,1)},
  {"id": "twos-n1-r2", "lesson": "twos", "prompt": ["Two children sit at each table. One table empties. How many children are still sitting?", "每桌坐兩個小朋友。有一桌的小朋友都離座了。還有多少人坐着？"], "answer": 12, "why": ["Seven tables become six occupied tables. Count 2, 4, 6, 8, 10, 12.", "原有7桌，還有6桌坐着人。數2、4、6、8、10、12。"], "hint": ["Cover one box first. Each box stands for one table.", "先遮住一框。每框代表一桌。"],visual:group(2,7)},
  {"id": "twos-n2-r2", "lesson": "twos", "prompt": ["A lift stops every two floors. Which floor is missing?", "升降機每上兩層停一次。欠了哪一層？"], "answer": 21, "why": ["Count on two from 19 to 21, then two more to 23.", "由19向上數兩層到21，再上兩層到23。"], "hint": ["How far is it from the first stop to the second?", "第一站和第二站相差多少層？"],visual:{kind:'track',values:[17,19,'?',23]}}
 ],
 difficult:()=>[
  {"id": "twos-d0-r2", "lesson": "twos", "prompt": ["One more child joins this line of pairs and one single child. How many complete pairs can they make now?", "圖中有幾對小朋友和單獨一人。再來一人，現在最多可組成多少對？"], "answer": 5, "why": ["There are 4 pairs. The two single children make another pair, giving 5 pairs.", "原有4對。單獨的一人和新來的一人再組成一對，共5對。"], "hint": ["Who could stand with the new child?", "誰可以跟新來的小朋友站在一起？"],visual:group(2,4,1)},
  {"id": "twos-d1-r2", "lesson": "twos", "prompt": ["Bo counts these socks in twos. He says 2, 4, 6, 10, 12, 14. Which number did he skip?", "小寶兩隻兩隻地數襪子，數了2、4、6、10、12、14。他跳過了哪個數？"], "answer": 8, "why": ["The fourth pair brings the count from 6 to 8. Six pairs end at 12.", "數到第四對，從6加到8。數完六對應是12。"], "hint": ["Find the jump that is too big.", "找出哪一步跳得太遠。"],visual:group(2,6)},
  {"id": "twos-d2-r2", "lesson": "twos", "prompt": ["I jumped forward three times, two spaces each time. I landed on 16. Where did I start?", "我向前跳了三次，每次跳兩格，最後到16。起點是甚麼數？"], "answer": 10, "why": ["Go back in twos from 16. The three landings are 14, 12 and 10.", "從16兩個兩個倒數，三次分別到14、12、10。"], "hint": ["Try undoing one jump at a time.", "試着逐次往回跳。"],visual:{kind:'track',values:['?','?','?',16]}}
 ]},
 fives:{normal:()=>[
  {"id": "fives-n0-r2", "lesson": "fives", "prompt": ["Each box holds 5 stickers. Include the loose stickers. How many are there?", "每盒有5張貼紙。連散開的貼紙，共有多少張？"], "answer": 28, "why": ["Count 5, 10, 15, 20, 25. Add 3 loose stickers to make 28.", "數5、10、15、20、25，再加散開的3張，共28張。"], "hint": ["Count by fives until the last box.", "先五個五個數完所有盒。"],visual:group(5,5,3)},
  {"id": "fives-n1-r2", "lesson": "fives", "prompt": ["Each box has 10 beads. Put one full box away. How many beads remain here?", "每盒有10粒珠子。拿走一整盒，這裏還有多少粒？"], "answer": 42, "why": ["Five boxes become four. Four tens and 2 loose beads make 42.", "5盒拿走1盒，還有4盒。4個十和散開的2粒合共42粒。"], "hint": ["Cover one box and count what you can see.", "遮住一盒，再數看得見的珠子。"],visual:group(10,5,2)},
  {"id": "fives-n2-r2", "lesson": "fives", "prompt": ["A frog jumps forward 5 each time. Where was it one jump before 35?", "青蛙每次向前跳5格。跳到35前一跳在哪一格？"], "answer": 30, "why": ["Go back five from 35 to 30. Check by jumping from 25 to 30 to 35.", "從35倒數5格到30。由25跳到30，再到35。"], "hint": ["Try jumping backwards from the landing point.", "試從落點往回跳。"],visual:{kind:'track',values:[25,'?',35,40]}}
 ],
 difficult:()=>[
  {"id": "fives-d0-r2", "lesson": "fives", "prompt": ["Bo counted every box twice and got 60. Each box holds 5. How many counters are really here?", "小寶把每框都數了兩次，得到60。每框有5個，實際共有多少個圓片？"], "answer": 30, "why": ["Count each of the six boxes once. 5, 10, 15, 20, 25, 30. A second count would double it.", "六框各數一次，5、10、15、20、25、30。再數一次就多了一倍。"], "hint": ["Touch each box just once as you count.", "邊數邊指，每框只指一次。"],visual:group(5,6)},
  {"id": "fives-d1-r2", "lesson": "fives", "prompt": ["Move the loose counters into a new box. How many more counters would fill it to 10?", "把散開的圓片放進一個新框。還欠多少個才有10個？"], "answer": 4, "why": ["The three full boxes stay full. The new box has 6, so count 7, 8, 9, 10. That takes 4 more.", "原來三框不變。新框有6個，再數7、8、9、10，還欠4個。"], "hint": ["Look only at the loose counters. Count on to ten.", "只看散開的圓片，接着數到十。"],visual:group(10,3,6)},
  {"id": "fives-d2-r2", "lesson": "fives", "prompt": ["Start at 15. Jump by 10 each time. One landing is wrong. What number should replace it?", "由15起，每次跳10格。有一個落點錯了，應改為甚麼數？"], "answer": 35, "why": ["After 25 a jump of ten lands on 35, then 45. The jump to 30 was only five.", "25加10是35，再加10是45。從25到30只跳了5格。"], "hint": ["Check the size of each jump.", "看看每一步跳了多少格。"],visual:{kind:'track',values:[15,25,30,45]}}
 ]},
 estimate:{normal:()=>[
  {"id": "estimate-n0-r2", "lesson": "estimate", "prompt": ["About how many counters are in the large group, 20 or 50?", "大堆圓片約有多少個，20還是50？"], "answer": 20, "why": ["It looks like two groups of ten. There are 22, just 2 more than 20.", "看來約有兩組十個。實際有22個，只比20多2個。"], "hint": ["Imagine moving the reference group across the other dots.", "想像把參考組移到另一堆圓片上比較。"],visual:estimate(22)},
  {"id": "estimate-n1-r2", "lesson": "estimate", "prompt": ["Which is closer to the number of counters, 30 or 60?", "哪個數較接近這堆圓片的數量，30還是60？"], "answer": 60, "why": ["About six groups of ten fit. Counting gives 57, only 3 short of 60.", "約有六組十個。數出57個，只比60少3個。"], "hint": ["Think about how many groups of ten would fit.", "想想可以分成大約多少組十個。"],visual:estimate(57)},
  {"id": "estimate-n2-r2", "lesson": "estimate", "prompt": ["Each bag holds 10 counters. About how many bags would the large group fill, 4 or 8?", "每袋裝10個圓片。大堆圓片大約可裝滿多少袋，4袋還是8袋？"], "answer": 4, "why": ["There are about four tens. The 41 counters fill 4 bags with 1 left.", "約有四個十。41個可裝滿4袋，剩1個。"], "hint": ["You need the number of bags, not the number of counters.", "想想要用多少袋，每袋和參考組一樣多。"],visual:estimate(41)}
 ],
 difficult:()=>[
  {"id": "estimate-d0-r2", "lesson": "estimate", "prompt": ["Bo says the gaps mean there must be 50 counters. Which estimate is closer, 30 or 50?", "小寶見圓片相隔較遠，便說一定有50個。哪個估計較接近，30還是50？"], "answer": 30, "why": ["Gaps are empty. There are about three tens. The 27 counters are only 3 short of 30.", "空位沒有圓片。約有三個十。27只比30少3。"], "hint": ["Imagine pushing the counters closer together.", "想像把圓片推近一點。"],visual:estimate(27)},
  {"id": "estimate-d1-r2", "lesson": "estimate", "prompt": ["Add another group of 10 to the large group. Which estimate fits the new total better, 40 or 60?", "大堆圓片再加10個。新的總數約是40還是60較合理？"], "answer": 60, "why": ["Start with about five tens. Add another ten to get about six tens. In fact 48 + 10 = 58.", "原來約有五個十。再加一個十，約有六個十。實際是48加10，得58。"], "hint": ["Estimate first. Then add one reference group.", "先估計，再加一組參考組的數量。"],visual:estimate(48)},
  {"id": "estimate-d2-r2", "lesson": "estimate", "prompt": ["Take two groups of 10 away from the large group. About how many remain, 30 or 50?", "從大堆圓片取走兩組，每組10個。約剩30個還是50個？"], "answer": 50, "why": ["About seven tens take away two tens leaves five tens. Counting gives 71 − 20 = 51.", "約有七個十，取走兩個十，還有約五個十。實際是71減20，得51。"], "hint": ["Imagine covering two groups like the reference group.", "想像遮去兩組和參考組一樣多的圓片。"],visual:estimate(71)}
 ]}
};
function practice(lesson,level){return level==='easy'?[2,3,4].map(i=>question(lesson,i)):tasks[lesson][level]();}
root.MathQuizLearnGroups={lessons,question,practice};if(typeof module!=='undefined')module.exports=root.MathQuizLearnGroups;
})(typeof window!=='undefined'?window:globalThis);
