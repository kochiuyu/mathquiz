/* Original P1 1N1/1N2/1N3 lessons: position, pairing and comparison differences. */
((root)=>{
'use strict';const pair=(a,b)=>[a,b],row=(n,star)=>({kind:'ordinal',n,star}),parity=(...values)=>({kind:'parity',values}),rows=(a,b)=>({kind:'difference',a,b});
const item=(id,lesson,prompt,answer,why,visual)=>({id,lesson,prompt,answer,why,visual});
const lessons=[
 {id:'position',title:pair('Which position?','排在第幾？'),goal:pair('Distinguish how many from which position, up to twenty.','分清總數和次序，學習二十以內的位置。'),steps:[
  {title:pair('How many, or which one?','有多少個，還是第幾個？'),text:pair('Count six tokens. From the left, the star is third: first, second, third. Six is the total; third is its position.','共有六個圖案。由左數：第一、第二、第三，星星排第三。六是總數，第三是位置。'),visual:row(6,3)},
  {title:pair('Choose the starting end','先確定從哪邊數'),text:pair('In the same row, count from the right: first, second, third, fourth. The star is fourth from the right. Always check which end the question names.','同一行改由右邊數：第一、第二、第三、第四。星星是右起第四個。先看清題目指定哪一邊。'),visual:row(6,3)},
  {title:pair('Position is not the total','位置不是總數'),text:pair('There are eight tokens. The star is second from the left, but eight tokens are still in the row. Point to each token once when checking its position.','共有八個圖案。星星是左起第二個，但整行仍有八個。核對位置時，每個圖案只指一次。'),visual:row(8,2)}
 ]},
 {id:'parity',title:pair('Odd or even?','單數還是雙數？'),goal:pair('Make pairs, then use the ones digit for larger numbers.','兩個配成一對，再看個位判斷較大的數。'),steps:[
  {title:pair('Make pairs','兩個配成一對'),text:pair('Pair real counters. Eight makes complete pairs: even. Nine leaves one alone: odd.','用實物兩兩配對。八個剛好配完，是雙數；九個剩一個，是單數。'),visual:parity(8,9)},
  {title:pair('Zero is even','零也是雙數'),text:pair('Zero has no counters left alone, so zero is even. Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.','零沒有單獨留下的圓片，所以零也是雙數。雙數的個位是0、2、4、6或8；單數的個位是1、3、5、7或9。'),visual:parity(0,1)},
  {title:pair('Look at the ones','看個位'),text:pair('Each full ten can be paired with none left alone. For 23, the three ones leave one alone, so 23 is odd. For 32, the two ones pair up, so 32 is even. Look at the ones digit, not the tens digit.','每個完整的十都能配對，沒有單獨留下的。23的三個一會剩一個，所以23是單數。32的兩個一能配對，所以32是雙數。要看個位，不是十位。'),visual:parity(23,32)}
 ]},
 {id:'difference',title:pair('How many more or fewer?','多多少？少多少？'),goal:pair('Match two rows to find the difference.','把兩行一一對應，找出相差多少。'),steps:[
  {title:pair('Match one to one','一一配對'),text:pair('Match five counters in row A (eight) with row B (five). Three in A have no partner: A has three more. 8 − 5 = 3.','A行八個，B行五個。先配對五個，A行剩三個沒有配對，所以A比B多三個：8 − 5 = 3。'),visual:rows(8,5)},
  {title:pair('Fewer describes the same gap','少多少也是同一差距'),text:pair('Row B has three fewer than row A. The difference is still three. Do not count the matched counters again; count the ones without partners.','B行比A行少三個，相差仍是三個。不要把已配對的再數一次，要數沒有對應的。'),visual:rows(8,5)},
  {title:pair('Equal groups have no gap','一樣多就沒有差距'),text:pair('Both rows have six. Every counter has a partner, so the difference is zero. Comparing does not mean taking the objects away.','兩行都是六個，每個都有對應的，所以相差零。比較數量不代表真的把物件拿走。'),visual:rows(6,6)}
 ]}
];
const positions=[[6,3],[7,2],[8,4],[5,1],[10,10],[9,6],[12,5],[14,10],[16,8],[18,17],[20,1],[20,20]];
const numbers=[[4,5],[7,8],[10,11],[13,14],[16,17],[19,20],[6,9],[12,15],[2,3],[18,7],[0,1],[8,5]];
const comparisons=[[8,5],[9,4],[7,3],[6,6],[10,4],[12,5],[14,8],[16,7],[18,9],[11,2],[9,0],[13,6]];
function ordinal(id,n,star,from='left',prompt){const answer=from==='left'?star:n-star+1;return item(id,'position',prompt||pair(`Count from the ${from.toUpperCase()}. What is the star’s position? Enter the position number.`,`由${from==='left'?'左':'右'}邊數，星星排第幾？輸入次序的數字。`),answer,pair(`Start at the ${from} and count each token once. The star is at position ${answer}; the row has ${n} tokens altogether.`,`由${from==='left'?'左':'右'}邊開始，每個只數一次。星星排第${answer}，整行共有${n}個圖案。`),row(n,star));}
function oddEven(id,a,b,want='even',prompt){const values=[a,b],answer=values.find(n=>n%2===(want==='odd'?1:0));return item(id,'parity',prompt||pair(`Which number is ${want.toUpperCase()}: ${a} or ${b}? Enter that number.`,`${a}或${b}，哪個是${want==='odd'?'單':'雙'}數？輸入那個數。`),answer,pair(`${answer} is ${want}. Its ones digit is ${answer%10}. ${want==='even'?'Pairing leaves none alone.':'Pairing leaves one alone.'}`,`${answer}是${want==='odd'?'單':'雙'}數，個位是${answer%10}。${want==='even'?'配對後沒有單獨留下的。':'配對後剩一個單獨的。'}`),parity(a,b));}
function compare(id,a,b,mode='more',prompt){const bigger=Math.max(a,b),smaller=Math.min(a,b),large=a>=b?'A':'B',small=a>=b?'B':'A',answer=bigger-smaller;return item(id,'difference',prompt||pair(mode==='more'?`How many MORE counters does row ${large} have than row ${small}?`:`How many FEWER counters does row ${small} have than row ${large}?`,mode==='more'?`${large}行比${small}行多多少個圓片？`:`${small}行比${large}行少多少個圓片？`),answer,pair(`Match ${smaller} in each row. ${answer} have no partner: ${bigger} − ${smaller} = ${answer}.`,`兩行各配對${smaller}個，剩${answer}個沒有對應：${bigger} − ${smaller} = ${answer}。`),rows(a,b));}
function question(lesson,index,seed=0){const k=(index+seed)%12;if(lesson==='position')return ordinal('position-'+k+'-'+index%2,...positions[k],index%2?'right':'left');if(lesson==='parity')return oddEven('parity-'+k+'-'+index%2,...numbers[k],index%2?'odd':'even');const [a,b]=comparisons[k];return index%2?compare('difference-'+k+'-fewer',b,a,'fewer'):compare('difference-'+k+'-more',a,b);}
const tasks={
 position:{normal:()=>[
  ordinal('position-n0',8,3,'right'),
  item('position-n1','position',pair('The star is second from the left. How many tokens are in the WHOLE row?','星星是左起第二個。整行共有多少個圖案？'),8,pair('Count all eight tokens. Second names one position, not the total.','全部數一次，共八個。第二表示位置，不是總數。'),row(8,2)),
  ordinal('position-n2',20,19,'left')
 ],difficult:()=>[
  ordinal('position-d0',8,3,'right',pair('Kai says the star is third from either end. Count from the RIGHT. What is its position?','小佳說星星從兩邊數都是第三。由右邊數，星星排第幾？')),
  ordinal('position-d1',9,4,'left',pair('The star was third from the left. One token joined at the left end. This is the new row. What position is the star now?','星星原是左起第三個。左端加了一個圖案，圖中是新的一行。現在星星排第幾？')),
  ordinal('position-d2',20,20,'right',pair('There are twenty tokens. The star is last from the left. What is its position from the RIGHT?','共有二十個圖案，星星由左邊數排最後。由右邊數排第幾？'))
 ]},
 parity:{normal:()=>[
  {"id": "parity-n0-r2", "lesson": "parity", "prompt": ["Two classes have 24 and 27 pupils. Which class can form pairs with nobody left over? Write its size.", "兩班分別有24人和27人。哪一班剛好可以兩人一組？寫出那班的人數。"], "answer": 24, "why": ["Two tens form pairs. The 4 ones make two more pairs. With 27, one pupil is left.", "兩個十都能配對，4個一再配成兩對。27人則會剩下一人。"], "hint": ["Try pairing the ones in each class.", "試把每班人數的個位數配對。"],visual:parity(24,27)},
  {"id": "parity-n1-r2", "lesson": "parity", "prompt": ["There are 13 gloves. How many complete pairs can you make?", "有13隻手套，每兩隻一對。最多可以配成多少對？"], "answer": 6, "why": ["12 gloves make 6 pairs. The last glove needs a partner.", "12隻配成6對，餘下的一隻還欠一隻才成對。"], "hint": ["Count pairs, not single gloves.", "只數配成的對數。"],visual:parity(13)},
  {"id": "parity-n2-r2", "lesson": "parity", "prompt": ["Which box has an odd number of buttons, 40 or 39?", "兩盒鈕扣分別有40粒和39粒。哪盒的數量是單數？寫出粒數。"], "answer": 39, "why": ["The 9 ones in 39 make four pairs with one left. All 40 can be paired.", "39的9個一配成四對，剩一個。40則剛好配完。"], "hint": ["A full ten makes complete pairs. Look at what is left.", "一個十剛好可以配對。看看餘下的。"],visual:parity(40,39)}
 ],
 difficult:()=>[
  {"id": "parity-d0-r2", "lesson": "parity", "prompt": ["The jars have 16 and 17 beads. Add one bead to each jar. Which jar will then have an even number? Write its new total.", "兩瓶分別有16粒和17粒珠子。每瓶加一粒。哪瓶會有雙數粒珠子？寫出加後的粒數。"], "answer": 18, "why": ["16 becomes 17, leaving one alone. The spare bead in 17 gains a partner, making 18.", "16變成17，剩一粒。17原本單獨的一粒有了伴，變成18。"], "hint": ["Think about what one extra bead does to a pair.", "想一想，多一粒會怎樣改變配對？"],visual:parity(16,17)},
  {"id": "parity-d1-r2", "lesson": "parity", "prompt": ["Yan says 32 is odd because 3 is odd. Remove one pair. How many counters are left in complete pairs?", "小欣說32的3是單數，所以32是單數。取走一對後，還有多少個圓片可以配對？"], "answer": 30, "why": ["32 has three tens and a pair. Take the pair away. All 30 counters still have partners.", "32有三個十和一對。取走這一對，餘下的30個仍可全部配對。"], "hint": ["Can you pair up a full ten? Try taking away two counters.", "一個十能剛好配對嗎？試取走兩個圓片。"],visual:parity(32)},
  {"id": "parity-d2-r2", "lesson": "parity", "prompt": ["Two trays have 7 and 9 buttons. Pair them all together. How many buttons have no partner?", "兩盤分別有7粒和9粒鈕扣。合起來再配對，最後有多少粒沒有伴？"], "answer": 0, "why": ["Each tray leaves one. Those two form a pair, so 0 are left.", "每盤各剩一粒。這兩粒剛好配成一對，所以剩下0粒。"], "hint": ["Can the spare buttons from different trays meet?", "兩盤剩下的鈕扣能互相配對嗎？"],visual:parity(7,9)}
 ]},
 difference:{normal:()=>[
  {"id": "difference-n0-r2", "lesson": "difference", "prompt": ["Row A shows cups. Row B shows lids. Give each cup one lid. How many lids are left?", "A行代表杯子，B行代表杯蓋。每個杯配一個蓋，還剩多少個蓋？"], "answer": 4, "why": ["The 5 cups use 5 lids. From 9 lids, 4 are left.", "5個杯用去5個蓋，9個蓋剩下4個。"], "hint": ["Match a lid to each cup.", "每個杯配上一個蓋。"],visual:rows(5,9)},
  {"id": "difference-n1-r2", "lesson": "difference", "prompt": ["Each child in A needs a chair from B. How many more chairs are needed?", "A行每個小朋友需要B行一張椅子。還欠多少張椅子？"], "answer": 3, "why": ["7 chairs seat 7 of the 10 children. Another 3 need chairs.", "7張椅子可坐7人。10人中還有3人要椅子。"], "hint": ["Look for children without chairs.", "找找哪些小朋友沒有椅子。"],visual:rows(10,7)},
  {"id": "difference-n2-r2", "lesson": "difference", "prompt": ["Both teams get one more point. How many more points does A have than B now?", "兩隊各多得1分。現在A隊比B隊多多少分？"], "answer": 0, "why": ["Both start at 6 and reach 7 together. The difference is 0.", "兩隊原本各有6分，一起加到7分，相差0分。"], "hint": ["Draw one new dot at the end of each row.", "在兩行末端各畫一點。"],visual:rows(6,6)}
 ],
 difficult:()=>[
  {"id": "difference-d0-r2", "lesson": "difference", "prompt": ["Move one counter from A to B. How many more does A have now?", "從A行移一個圓片到B行。現在A行比B行多多少個？"], "answer": 2, "why": ["A drops from 9 to 8. B rises from 5 to 6. The new gap is 8 − 6 = 2.", "A行由9減至8，B行由5增至6。現在相差8減6，得2。"], "hint": ["A move changes both rows.", "移動一個圓片，兩行都會改變。"],visual:rows(9,5)},
  {"id": "difference-d1-r2", "lesson": "difference", "prompt": ["Bo wants equal rows. He adds 4 counters to each row. How many more does B still have?", "小寶想兩行一樣多，便在每行各加4個圓片。B行仍比A行多多少個？"], "answer": 4, "why": ["A becomes 7 and B becomes 11. The 4 new pairs leave the old gap of 4.", "A行變成7個，B行變成11個。多了4對，仍相差4個。"], "hint": ["Match the new counters with each other.", "把新加的圓片互相配對。"],visual:rows(3,7)},
  {"id": "difference-d2-r2", "lesson": "difference", "prompt": ["Move counters from B to A until the rows are equal. How many counters must move?", "從B行移一些圓片到A行，使兩行一樣多。要移多少個？"], "answer": 3, "why": ["Start at 4 and 10. After each move the rows have 5 and 9, then 6 and 8, then 7 and 7. That takes 3 moves.", "從4和10開始，每次移一個，變成5和9、6和8、7和7。共移了3個。"], "hint": ["Try moving just one. Check both rows again.", "先移一個，再看看兩行各有多少個。"],visual:rows(4,10)}
 ]}
};
function practice(lesson,level){return level==='easy'?[2,3,4].map(i=>question(lesson,i)):tasks[lesson][level]();}
root.MathQuizLearnRelations={lessons,question,practice};if(typeof module!=='undefined')module.exports=root.MathQuizLearnRelations;
})(typeof window!=='undefined'?window:globalThis);
