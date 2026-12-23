/* Original early P1 lessons. Hands-on prompts are not automatically assessed. */
((root)=>{
'use strict';const P=(a,b)=>[a,b],part=(a,b,hidden=false)=>({kind:'parts',a,b,hidden}),track=values=>({kind:'track',values}),pairs=n=>({kind:'pairsmall',n});
const lessons=[
{id:'countsteps',title:P('Count on and back','順數和倒數'),goal:P('Count by one within 20, from a given number.','由指定的數開始，在20以內逐一順數和倒數。'),steps:[
 {title:P('One at a time','每次一個'),text:P('Touch each counter once: 1, 2, 3, 4, 5, 6, 7. The last number tells how many. Say seven and write 7.','每個圓片只指一次：1、2、3、4、5、6、7。最後的數是總數。說「七」，再寫7。'),visual:{kind:'counters',a:7}},
 {title:P('Start here, count on','由這裏接著數'),text:P('Start at 9. Say 9, 10, 11, 12. Each number is one more. We do not start again at 1.','由9開始：9、10、11、12。每次多一，不用重新由1開始。'),visual:track([9,10,11,12])},
 {title:P('One less each time','每次少一'),text:P('Start at 20. Say 20, 19, 18, 17. Going backwards crosses ten too: 12, 11, 10, 9.','由20倒數：20、19、18、17。跨過十也一樣：12、11、10、9。'),visual:track([20,19,18,17])}],real:P('With an adult, take 13 counters from 20. Count and write how many. Say 7 to 12, then 16 back to 10. Ask them to say three numbers for you to write. They listen and check your actual work.','和成人從20個圓片中取13個，點算並寫數。由7順數至12，再由16倒數至10。請成人讀出三個數讓你寫，並觀察實際表現。')},
{id:'order20',title:P('Which place? How many?','第幾個？多少個？'),goal:P('Distinguish a position from a total, within 20.','在20以內分辨次序與總數。'),steps:[
 {title:P('Count the whole row','數整行'),text:P('There are six tokens altogether. Six answers “how many?”. The star is one of those six tokens.','整行共有六個圖案。「六」回答有多少個，星星也包括在六個之內。'),visual:{kind:'ordinal',n:6,star:3}},
 {title:P('Name a place','說出位置'),text:P('From the left: first, second, third. The star is third. Third names its place; six is still the total.','由左邊起：第一、第二、第三。星星是第三個；「第三」是次序，總數仍是六。'),visual:{kind:'ordinal',n:6,star:3}},
 {title:P('Check the starting end','看清起點'),text:P('From the right, the same star is fourth. No tokens moved or disappeared. Point from the end the question names.','由右邊起，同一星星是第四個。沒有圖案移動或消失，要由題目指定的一端開始。'),visual:{kind:'ordinal',n:6,star:3}}],real:P('Arrange six objects. Ask an adult to name the starting end. Point to the first, third and fifth objects, then say the total. Compare two small trays by matching objects: which has more or fewer?','排好六件物件，請成人指定起點。指出第一、第三和第五件，再說總數。把兩盤少量物件逐一配對，說哪盤較多或較少。')},
{id:'pair20',title:P('Make pairs','兩個配成一對'),goal:P('Recognise odd and even by pairing within 20.','用20以內的物件配對，認識單數和雙數。'),steps:[
 {title:P('Every counter has a partner','每個都有伙伴'),text:P('Eight counters make four pairs. None is left alone, so eight is even.','八個圓片配成四對，沒有單獨留下的，所以八是雙數。'),visual:pairs(8)},
 {title:P('One left alone','剩下一個'),text:P('Nine counters make four pairs and one alone. Nine is odd. Do not put three in one pair.','九個圓片配成四對，單獨剩一個，所以九是單數。一對不能放三個。'),visual:pairs(9)},
 {title:P('Try up to twenty','試到二十'),text:P('Nineteen leaves one alone. Add one counter to give it a partner: twenty leaves none alone. Pairing explains the names.','十九配對後剩一個。加一個作它的伙伴，二十便沒有單獨留下的。用配對解釋單雙數。'),visual:pairs(19)}],real:P('Pair 7, 8, 19 and 20 real counters. Say odd or even and show any counter left alone. An adult checks your pairing and explanation; a typed answer is not that observation.','把7、8、19及20個實物配對，說單數或雙數，指出有沒有單獨剩下的。請成人觀察配對及解釋；輸入答案不能代替觀察。')},
{id:'split18',title:P('Make parts before adding','先分合，再加'),goal:P('Compose and split totals 2–18 using two one-digit parts.','用兩個一位數部分，組合和分拆2至18。'),steps:[
 {title:P('Move, then say','先移動，再說'),text:P('Put three counters on one mat and four on another. Bring the mats together: the whole is seven. Keep both parts visible.','一墊放三個圓片，另一墊放四個。把墊靠近，整體是七。兩部分都要看得見。'),visual:part(3,4)},
 {title:P('Split the same whole','分拆同一整體'),text:P('Seven can be three and four, or five and two. Moving a counter between parts does not change the whole.','七可分成三和四，也可分成五和二。在兩部分之間移動圓片，整體不變。'),visual:part(5,2)},
 {title:P('Say it, then record it','先說，再記錄'),text:P('Four and eight make twelve: 4 + 8 = 12. + is the plus sign; = is the equal sign. Cover eight: 12 − 8 = 4. − is the minus sign.','四和八合成十二：4 + 8 = 12。+叫加號，=叫等號。遮住八個：12 − 8 = 4。−叫減號。'),visual:part(4,8)}],real:P('Use two mats and counters. Build 12 as 4 and 8, hide one part and describe what remains. Try 2 as 1 and 1, and 18 as 9 and 9. Say the parts before writing the record; name +, − and =.','用兩塊墊和圓片，把12分成4和8，遮住一部分並說餘下多少。再試2分成1和1、18分成9和9。先說部分再寫記錄，讀出+、−及=的名稱。')},
{id:'swapjoin',title:P('Swap the parts','交換兩部分'),goal:P('Explain why swapping addends keeps the total.','解釋交換加數為何不改變總數。'),steps:[
 {title:P('Join two groups','合起兩組'),text:P('Start with three counters and add two: 3 + 2 = 5. The answer to an addition is its sum.','三個圓片加兩個：3 + 2 = 5。加法的結果叫「和」。'),visual:part(3,2)},
 {title:P('Swap and check','交換再核對'),text:P('Start with two and add three: 2 + 3 = 5. The same five counters remain. Swapping the two groups did not change the sum.','兩個加三個：2 + 3 = 5。仍是同樣五個圓片，交換兩組沒有改變和。'),visual:part(2,3)},
 {title:P('Taking away is different','拿走就不同'),text:P('Five take away two leaves three. But starting with only two, you cannot take away five counters. Do not swap a subtraction. Its answer is the difference.','五個拿走兩個剩三個。但只有兩個時，不能拿走五個圓片。減法不能這樣交換；減法的結果叫「差」。'),visual:{kind:'remove',a:2,b:3}}],real:P('An adult gives you 3 counters, then 5. Repeat with 5 first, then 3. Explain why both total 8. Now show 5 take away 2; explain why you cannot start with only 2 and remove 5. No negative numbers are needed.','成人先給3個，再給5個圓片；然後改成先給5個再給3個。解釋為何同是8個。展示5拿走2，解釋為何不能只由2個開始拿走5個，毋須負數。')},
{id:'zeromoves',title:P('What does zero change?','零改變了甚麼？'),goal:P('Act out adding zero, starting at zero and taking none or all.','實作加零、從零開始、拿走零個及全部拿走。'),steps:[
 {title:P('Start with none','開始一個也沒有'),text:P('The empty mat has zero counters. Add four: 0 + 4 = 4. Zero tells us nothing was there at the start.','空墊有零個圓片，加四個：0 + 4 = 4。零表示開始時沒有圓片。'),visual:{kind:'counters',a:0,b:4}},
 {title:P('Add none','沒有加任何東西'),text:P('Start with four and add no counters: 4 + 0 = 4. The four stay. Both 0 + 4 and 4 + 0 give four.','開始有四個，沒有再加：4 + 0 = 4。四個仍在。0 + 4和4 + 0同樣是四。'),visual:{kind:'counters',a:4}},
 {title:P('Take none or take all','拿走零個或全部'),text:P('Four take away zero leaves four: 4 − 0 = 4. Take all four away instead: 4 − 4 = 0. The actions are different.','四個拿走零個仍是四：4 − 0 = 4。若四個全拿走：4 − 4 = 0。兩個動作不同。'),visual:{kind:'remove',a:4,b:0}}],real:P('Act out 0 + 6, 6 + 0, 6 − 0 and 6 − 6 with counters. Say what changed before writing each answer. Repeat with 3. Ask an adult to record which actions you explained independently.','用圓片展示0 + 6、6 + 0、6 − 0及6 − 6。先說改變了甚麼，再寫答案。換成3再試。請成人記錄哪些動作能獨立解釋。')}
];
function question(lesson,index,seed=0){const k=(index+seed)%12,mode=index%3;let prompt,answer,why,visual,math;
if(lesson==='countsteps'){const start=[1,7,9,17,20,12,10,4,18,6,15,3][k],dir=start>17||k%2? -1:1;answer=start+dir*2;visual=track([start,start+dir,'?',start+dir*3]);prompt=P('Count by one. Which number fills the gap?','每次數一，空格是甚麼數？');why=P(`Keep the same direction: ${start}, ${start+dir}, ${answer}, ${start+dir*3}.`, `方向不變：${start}、${start+dir}、${answer}、${start+dir*3}。`);math={type:'sequence',start,dir};}
else if(lesson==='order20'){const n=[6,8,10,12,20,7,9,15,18,11,16,19][k],star=1+k%n,side=mode===0?'left':'right';answer=mode===2?n:side==='left'?star:n-star+1;prompt=mode===2?P('How many tokens in the WHOLE row?','整行共有多少個圖案？'):P(`Count from the ${side}. What position is the star? Enter its position number.`,`由${side==='left'?'左':'右'}邊數，星星是第幾個？輸入次序數字。`);why=P(`There are ${n} tokens. From the ${side}, the star is number ${side==='left'?star:n-star+1}. A position is different from the total.`,`共有${n}個圖案。由${side==='left'?'左':'右'}數，星星是第${side==='left'?star:n-star+1}個。次序和總數不同。`);visual={kind:'ordinal',n,star};math={type:'ordinal',n,star,mode};}
else if(lesson==='pair20'){const n=[7,8,19,20,3,4,9,10,13,14,17,18][k];answer=n%2;prompt=P(`${n} counters are paired. How many are left alone: 0 or 1?`,`${n}個圓片配對，單獨剩多少個：0或1？`);why=P(`${n} makes ${Math.floor(n/2)} pairs with ${answer} alone. It is ${answer?'odd':'even'}.`,`${n}配成${Math.floor(n/2)}對，單獨剩${answer}個，是${answer?'單':'雙'}數。`);visual=pairs(n);if(mode===2){answer=n%2?1:2;prompt=P(`${n} counters: odd or even? Enter 1 for odd, 2 for even.`,`${n}個圓片是單數還是雙數？單數輸入1，雙數輸入2。`);}math={type:'pair',n,mode};}
else if(lesson==='split18'){const a=[1,3,4,9,2,5,7,6,8,4,9,3][k],b=[1,4,8,9,6,2,8,3,5,5,1,6][k];answer=mode===0?a+b:b;prompt=mode===0?P('Join the parts. How many in the whole?','把兩部分合起來，整體有多少？'):P(`The whole is ${a+b}. One part has ${a}. How many in the covered part?`,`整體有${a+b}，一部分有${a}。遮住的部分有多少？`);why=P(`${a} and ${b} make ${a+b}. Split or join the same counters to check.`,`${a}和${b}合成${a+b}。分開或合起同一批圓片核對。`);visual=part(a,b,mode!==0);math={type:'parts',a,b,mode};}
else if(lesson==='swapjoin'){const a=[3,5,2,6,4,1,7,2,5,3,4,6][k],b=[2,3,4,2,5,6,1,7,2,5,3,1][k];answer=mode===2?1:a+b;prompt=mode===2?P(`${a} + ${b} and ${b} + ${a}: same total? Enter 1 for yes or 0 for no.`,`${a} + ${b}和${b} + ${a}的總數相同嗎？是輸入1，否輸入0。`):P(`Swap the groups: ${b} + ${a} = ?`,`交換兩組：${b} + ${a} = ？`);why=P(`Both use the same ${a+b} counters: ${a} + ${b} = ${b} + ${a} = ${a+b}.`, `同樣是${a+b}個圓片：${a} + ${b} = ${b} + ${a} = ${a+b}。`);visual=part(b,a);math={type:'swap',a,b,mode};}
else{const n=[4,6,3,7,8,2,5,9,1,6,4,8][k],op=k%4,expression=[`0 + ${n}`,`${n} + 0`,`${n} − 0`,`${n} − ${n}`][op];answer=op===3?0:n;prompt=P(`${expression} = ? Think about the action.`,`${expression} = ？想想實際動作。`);why=P(op===3?`Take all ${n} away: none remain, so zero.`:`There are ${n} afterwards. Adding or taking away nothing does not change a group.`,op===3?`${n}個全拿走，一個也沒有，所以是零。`:`最後有${n}個。加零個或拿走零個，不改變原有數量。`);visual=op>1?{kind:'remove',a:op===3?n:0,b:op===3?0:n}:{kind:'counters',a:op===0?0:n,b:op===0?n:0};math={type:'zero',n,op};}
if((math.type==='parts'&&mode===0)||(math.type==='swap'&&mode!==2))visual.hideWhole=true;
return {id:lesson+'-'+index+'-'+seed,lesson,prompt,answer,why,visual,math};}
const reasoning={
  "countsteps": [
    [
      "Start at 12. Go back 3 steps, then forward 1. Where are you?",
      "由12開始，退3步，再前進1步。停在哪個數？",
      10,
      "Back to 11, 10, 9. One step forward lands on 10.",
      "倒數到11、10、9。再前進一步到10。"
    ],
    [
      "I took 2 steps forward and landed on 15. Where did I start?",
      "我前進2步到15。起點是哪個數？",
      13,
      "Go back two steps from 15, to 14 and then 13.",
      "由15退兩步，先到14，再到13。"
    ],
    [
      "I count back from 18 to 14. How many steps do I take?",
      "由18倒數到14，要退多少步？",
      4,
      "18 is the start. Each landing counts once, at 17, 16, 15 and 14.",
      "18是起點。每退一步數一次，依次到17、16、15、14。"
    ]
  ],
  "order20": [
    [
      "I am 4th in a line. Two children join in front of me. What place am I now?",
      "我排第4，兩人加入排在我前面。我現在排第幾？",
      6,
      "Three were ahead. Now five are ahead, so I am sixth.",
      "原有3人在前面，現在有5人，所以我排第6。"
    ],
    [
      "There are 9 children in a line. May is 3rd from the front. What place is she from the back?",
      "9人排隊。小美從前面數排第3，從後面數排第幾？",
      7,
      "Six are behind May. Count those six and then May.",
      "小美後面有6人。從後面數，再數小美就是第7。"
    ],
    [
      "A red bead is 5th from the left and 4th from the right. How many beads are in the row?",
      "紅珠從左數第5，從右數第4。這行共有多少顆珠？",
      8,
      "Four on the left, the red bead and three on the right make 8.",
      "左邊4顆，紅珠1顆，右邊3顆，共8顆。"
    ]
  ],
  "split18": [
    [
      "Split 14 beads between two cups. Both get the same number. How many in each?",
      "把14顆珠分放在兩隻杯裏，每杯一樣多。每杯有多少顆？",
      7,
      "Give each cup one bead at a time. 7 + 7 = 14.",
      "每次每杯放一顆。7 + 7 = 14。"
    ],
    [
      "There are 16 beads in two cups. One cup has 9. Move 2 from it to the other cup. How many are in the other cup now?",
      "兩杯共有16顆珠。一杯有9顆，從這杯移2顆到另一杯。另一杯現在有多少顆？",
      9,
      "The other cup had 7 because 9 + 7 = 16. Now it has 7 + 2.",
      "9 + 7 = 16，另一杯原有7顆，現在有7 + 2 = 9顆。"
    ],
    [
      "Two bags hold 12 marbles in all. One has 2 more than the other. How many are in the smaller group?",
      "兩袋共有12顆波子。一袋比另一袋多2顆。較少的那袋有多少顆？",
      5,
      "Set the extra two aside. The ten left split into 5 and 5. Check with 5 + 7 = 12.",
      "先放下多出的2顆。餘下10顆分成5顆和5顆。驗算 5 + 7 = 12。"
    ]
  ],
  "zeromoves": [
    [
      "I had 8 shells. After sharing time I still had 8. I got no new shells. How many did I give away?",
      "我有8個貝殼，沒有收到新的貝殼，最後仍有8個。我送出了多少個？",
      0,
      "The number stayed the same. 8 − 0 = 8.",
      "數量沒有改變。8 − 0 = 8。"
    ],
    [
      "I took 6 balls out of a box. Now it is empty. How many balls were in it at first?",
      "我從盒中取出6個球，現在盒子空了。原有多少個球？",
      6,
      "Put the six back. 0 + 6 = 6.",
      "把6個球放回去。0 + 6 = 6。"
    ],
    [
      "Which number makes both sides equal? 9 − 9 = □ + 0",
      "填甚麼數才會相等？9 − 9 = □ + 0",
      0,
      "Taking all nine leaves zero. Only 0 + 0 gives zero here.",
      "全拿走後剩0個。要使兩邊相等，右邊是0 + 0。"
    ]
  ]
};
function practice(lesson,level){
 if(level==='difficult' && reasoning[lesson]){
   return reasoning[lesson].map(([en,zh,answer,whyEn,whyZh],i)=>({
     id:lesson+'-reason-'+i,lesson,prompt:P(en,zh),answer,why:P(whyEn,whyZh),visual:null
   }));
 }
 const start={easy:0,normal:3,difficult:6}[level]??0;return [0,1,2].map(i=>{const q=question(lesson,start+i);if(level==='normal'&&!['countsteps','order20'].includes(lesson))q.visual=null;if(level==='difficult'){
 if(lesson==='pair20'){const n=q.math.n;q.answer=(n+1)%2;q.prompt=P(`Pair ${n} counters, then add one. How many will be alone AFTER pairing again: 0 or 1?`,`把${n}個圓片配對，再加一個。重新配對後單獨剩多少個：0或1？`);q.why=P(`${n+1} counters leave ${q.answer} alone. Adding one changes odd to even or even to odd.`,`${n+1}個配對後單獨剩${q.answer}個。加一個使單數變雙數，或雙數變單數。`);q.math={type:'pairchange',n};}
 else if(lesson==='swapjoin'){const a=Math.max(q.math.a,q.math.b),b=Math.min(q.math.a,q.math.b);q.answer=0;q.prompt=P(`Start with ${a}, take ${b} away. Can you swap this to start with only ${b} and take ${a} away? Enter 1 for yes, 0 for no.`,`原有${a}個，拿走${b}個。可否交換成只有${b}個，卻拿走${a}個？可輸入1，不可輸入0。`);q.why=P(`No. Only ${b} counters cannot supply ${a}. Swapping addends works; swapping a taking-away action does not.`,`不可以。只有${b}個，不夠拿走${a}個。加數可交換，拿走的動作不能這樣交換。`);q.visual={kind:'remove',a:b,b:a-b};q.math={type:'swapcontrast',a,b};}

 }return q;});}
const data={lessons,question,practice};root.MathQuizFoundations=data;if(typeof module!=='undefined')module.exports=data;
})(typeof window!=='undefined'?window:globalThis);
