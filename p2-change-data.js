/* 2N5: whole-number work stays within three digits; money uses named units. */
((root)=>{'use strict';
const P=(en,zh)=>[en,zh],levels=['easy','normal','difficult'];
const calc=(a,ops)=>a.slice(1).reduce((x,n,i)=>ops[i]==='+'?x+n:x-n,a[0]);
const expression=(a,ops)=>a.map((n,i)=>(i?' '+(ops[i-1]==='-'?'−':'+')+' ':'')+n).join('');
const sub=(id,a,b)=>({id,type:'number',a:[a,b],ops:'-',answer:String(a-b),prompt:P('Calculate '+a+' − '+b+'. Write your own columns and check by addition.', '計算'+a+'－'+b+'。自己列直式，再用加法驗算。'),hint:P('Align hundreds, tens and ones. Exchange only when needed; the starting value stays the same. Add the difference to the amount removed.', '百、十、個對齊，需要時才交換，起始總值不變。把差加上減去的數。'),visual:{kind:'column',a:[a,b],op:'-'},explain:true});
const mixed=(id,a,ops,prompt)=>({id,type:'parts',a,ops,answer:calc(a.slice(0,2),ops)+','+calc(a,ops),labels:[P('First result','第一次結果'),P('Final result','最後結果')],prompt:prompt||P('Work from left to right: '+expression(a,ops)+'. Record both results.', '由左至右計算：'+expression(a,ops)+'，記錄兩次結果。'),hint:P('Use the first two numbers and the first sign. Then use that result with the last number and sign.', '先用首兩個數及第一個運算符號，再把所得結果按最後符號與第三個數計算。'),visual:{kind:'mixedpath',a,ops},explain:true});
const story=(id,a,ops)=>{const verb=ops.split('').map(s=>s==='+'?P('receives','收到'):P('uses','用了'));return mixed(id,a,ops,P(`A club starts with ${a[0]} sheets. It ${verb[0][0]} ${a[1]} sheets, then ${verb[1][0]} ${a[2]} sheets. How many sheets after each event? Explain your operations.`,`小組起初有${a[0]}張紙，先${verb[0][1]}${a[1]}張，再${verb[1][1]}${a[2]}張。每次事件後有多少張？解釋所用運算。`));};
const amount=(n,zh=false)=>zh?Math.floor(n/100)+'元'+n%100+'分':Math.floor(n/100)+' dollars '+n%100+' cents';
const change=(id,paid,cost,second)=>{const values=[paid-cost,...(second===undefined?[]:[paid-cost-second])];return {id,type:'parts',moneyAmount:true,paid,cost,...(second===undefined?{}:{second}),answer:values.flatMap(n=>[Math.floor(n/100),n%100]).join(','),limits:values.flatMap(()=>[999,99]),labels:values.flatMap((_,i)=>[P((values.length>1?(i?'Final ':'After first purchase: '):'Change: ')+'dollars',values.length>1?(i?'最後餘款：元':'首次購物後：元'):'找贖：元'),P((values.length>1?(i?'Final ':'After first purchase: '):'Change: ')+'cents (0–99)',values.length>1?(i?'最後餘款：分（0–99）':'首次購物後：分（0–99）'):'找贖：分（0–99）')]),prompt:second===undefined?P(`Pay ${amount(paid)} for an item costing ${amount(cost)}. How much change?`,`付${amount(paid,true)}，貨品售${amount(cost,true)}，找回多少？`):P(`Start with ${amount(paid)}. Spend ${amount(cost)}, then ${amount(second)}. Record the money left after each purchase.`,`原有${amount(paid,true)}，先花${amount(cost,true)}，再花${amount(second,true)}，記錄每次購物後餘款。`),hint:P('Keep dollars with dollars and cents with cents. One dollar can become 100 cents. Or count up from the cost to the payment; explain your steps.', '元與元、分與分分開記錄。一元可換作一百分；也可由價錢數上去至付款金額，解釋步驟。'),visual:{kind:'changetray',paid,cost,...(second===undefined?{}:{second})},explain:true};};
const estimate=(id,a,ops)=>({id,type:'estimate',mode:'calculation',a,ops,total:calc(a,ops),prompt:P('Estimate first: '+expression(a,ops)+'.','先估算：'+expression(a,ops)+'。'),hint:P('Choose nearby easy numbers and explain your choice. Then calculate exactly on paper and compare. Different sensible estimates are welcome.', '選附近容易計算的數並解釋，然後在紙上準確計算及比較。可有不同的合理估計。')});
const choice=(id,prompt,answer,options,hint)=>({id,type:'choice',prompt,answer,options,hint});
const sets=(fn,rows,prefix)=>({together:rows.slice(0,2).map((r,i)=>fn(prefix+'-g'+(i+1),...r)),practice:Object.fromEntries(levels.map((s,k)=>[s,rows.slice(2+k*3,5+k*3).map((r,i)=>fn(prefix+'-'+s[0]+(i+1),...r))]))});
const lessons=[
{id:'p2-subhundreds',title:P('Exchange hundreds, tens and ones','百、十、個的交換'),objective:[1],teach:[
{text:P('For 432 − 187, align equal places. We cannot remove 7 ones from 2 ones. Exchange one ten: 4 hundreds, 2 tens and 12 ones still make 432.', '計算432－187時對齊數位，2個一不足以拿走7個一。把1個十換作10個一，4個百、2個十、12個一仍是432。'),visual:{kind:'regroup3',rows:[[4,3,2],[4,2,12]]}},
{text:P('Now 2 tens are not enough for 8 tens. Exchange one hundred for 10 tens. Use 3 hundreds, 12 tens and 12 ones. Subtract by place to get 245.', '2個十不足以拿走8個十，再把1個百換作10個十，得到3個百、12個十、12個一。各位相減，得245。'),visual:{kind:'column',a:[432,187],op:'-',carry:[3,12,12],result:245}},
{text:P('Check: 245 + 187 = 432. The difference and the amount removed rebuild the start. You may use a different correct method; explain why it works.', '驗算：245＋187＝432。差加上減去的數，回到起始數量。也可用其他正確方法，說明理由。'),visual:{kind:'column',a:[245,187],op:'+',result:432}}],practical:P('Build 432 with place-value pieces or drawings. Exchange and remove 187. Write your own subtraction columns; explain each exchange and check by addition. An adult records any help.', '用數位積木或圖畫表示432，交換後拿走187。自己列減法直式，逐次解釋交換並用加法驗算，請成人記錄協助。'),...sets(sub,[[352,127],[463,238],[243,121],[364,142],[456,123],[432,187],[654,278],[721,356],[831,467],[962,578],[543,286]],'sh')},
{id:'p2-subzeros',title:P('Exchange across a zero','跨過零來交換'),objective:[1],teach:[
{text:P('For 500 − 268, there are no tens to exchange yet. First exchange one hundred: 5 hundreds become 4 hundreds and 10 tens.', '500－268沒有十可直接交換，先把1個百換作10個十，5個百變成4個百及10個十。'),visual:{kind:'regroup3',rows:[[5,0,0],[4,10,0]]}},
{text:P('Then exchange one of those tens. 4 hundreds, 9 tens and 10 ones still make 500. Remove 2 hundreds, 6 tens and 8 ones: 232 remain.', '再把其中1個十換作10個一。4個百、9個十、10個一仍是500。拿走2個百、6個十、8個一，剩232。'),visual:{kind:'regroup3',rows:[[4,10,0],[4,9,10]]}},
{text:P('For 602 − 178, use 5 hundreds, 9 tens and 12 ones. The exchanged ones include the original 2. The result is 424; 424 + 178 = 602.', '602－178可用5個百、9個十、12個一。個位包括原有的2個一，答案是424；424＋178＝602。'),visual:{kind:'column',a:[602,178],op:'-',carry:[5,9,12],result:424}}],practical:P('Model 500 − 268 and 602 − 178. Point out where each ten and one came from. Compare the starting value before and after exchanging. Write and explain your own columns.', '演示500－268及602－178，指出每個十和一從哪裏來，比較交換前後總值，自己列直式並解釋。'),...sets(sub,[[500,268],[602,178],[300,126],[401,125],[500,240],[700,356],[604,278],[800,467],[900,899],[600,600],[901,456]],'sz')},
{id:'p2-mixedsteps',title:P('Work from left to right','由左至右運算'),objective:[2],teach:[
{text:P('In 256 + 167 − 196, first calculate 256 + 167 = 423. Then 423 − 196 = 227. The first result becomes the starting number for the next step.', '256＋167－196先算256＋167＝423，再算423－196＝227。首次結果成為下一步的起始數。'),visual:{kind:'mixedpath',a:[256,167,196],ops:'+-',results:[423,227]}},
{text:P('In 600 − 265 + 147, subtraction comes first because it is on the left: 335, then 482. Do not add 265 and 147 first.', '600－265＋147先做左邊減法，得到335，再得482。不要先把265及147相加。'),visual:{kind:'mixedpath',a:[600,265,147],ops:'-+',results:[335,482]}},
{text:P('The same left-to-right order works with two plus signs or two minus signs. For 800 − 226 − 185, record 574, then 389. Record the first result as well as the final result.', '兩個加號或兩個減號也由左至右算。800－226－185先得574，再得389。記錄首次及最後結果。'),visual:{kind:'mixedpath',a:[800,226,185],ops:'--',results:[574,389]}}],practical:P('Write each step on a separate line for one +−, one −+, one ++ and one −− problem. Explain which operation comes first and why. Use numbers and intermediate results no larger than 999.', '各寫一道＋－、－＋、＋＋及－－題，每一步另起一行，解釋先做哪個運算及理由，所有數及中途結果不超過999。'),...sets(mixed,[[[256,167,196],'+-'],[[600,265,147],'-+'],[[120,130,110],'++'],[[450,120,110],'--'],[[240,130,160],'+-'],[[600,265,147],'-+'],[[148,215,315],'++'],[[800,226,185],'--'],[[678,219,432],'+-'],[[902,478,315],'-+'],[[999,487,512],'--']],'mx')},
{id:'p2-eventstories',title:P('Explain two changes','解釋兩次變化'),objective:[3],teach:[
{text:P('A library has 625 books. Borrow 178: 447 remain. Return 96: now 543. Subtract books leaving; add books returning.', '圖書館有625本書，借走178本剩447本，歸還96本後有543本。借走用減，歸還用加。'),visual:{kind:'mixedpath',a:[625,178,96],ops:'-+',results:[447,543]}},
{text:P('A club has 246 stickers, receives 185 and uses 267. First there are 431 stickers; finally 164 remain. The first total has a meaning, not just a place in a calculation.', '小組有246張貼紙，收到185張，再用了267張。首先有431張，最後剩164張。中途數量有實際意思，不只是計算步驟。'),visual:{kind:'mixedpath',a:[246,185,267],ops:'+-',results:[431,164]}},
{text:P('Tell what each number and sign means. Finish with a sentence and unit. Check that using objects makes the amount smaller and receiving objects makes it larger.', '說明每個數及符號的意思，用完整答句和單位作結。檢查用了物品後數量減少，收到物品後數量增加。')}],practical:P('Invent a two-event story with objects received and used. Ask a partner to act it out. Write the operations, both results and their meanings. Record oral or drawn explanations separately from marked totals.', '自編先後收到、使用物品的兩次事件故事，請伙伴演示，寫運算、兩次結果及其意思。口述或圖畫解釋與計分數量分開記錄。'),...sets(story,[[[625,178,96],'-+'],[[246,185,267],'+-'],[[320,120,150],'-+'],[[215,130,125],'+-'],[[120,140,160],'++'],[[720,268,157],'--'],[[604,278,169],'-+'],[[348,256,179],'+-'],[[900,465,278],'-+'],[[456,278,389],'+-'],[[805,378,427],'--']],'ev')},
{id:'p2-moneychange',title:P('Give change in dollars and cents','用元和分找贖'),objective:[3],teach:[
{text:P('Pay 10 dollars for a ruler costing 3 dollars 80 cents. Rename 10 dollars 0 cents as 9 dollars 100 cents. Take away 3 dollars 80 cents: the change is 6 dollars 20 cents.', '付10元買3元80分的尺。10元0分可改寫成9元100分，減去3元80分，找回6元20分。'),visual:{kind:'changeunits',rows:[[10,0],[9,100],[6,20]],labels:[P('Paid','付款'),P('Same value regrouped','交換後同值'),P('Change after removing 3 dollars 80 cents','減去3元80分後找贖')]}},
{text:P('Or count on from 3 dollars 80 cents: add 20 cents to reach 4 dollars, then 6 dollars to reach 10 dollars. That is the same 6 dollars 20 cents change. Price plus change equals payment.', '也可由3元80分數上去，加20分到4元，再加6元到10元，找贖同樣是6元20分。價錢加找贖等於付款。')},
{text:P('Start with 20 dollars. Spend 6 dollars 70 cents, leaving 13 dollars 30 cents. Then spend 4 dollars 50 cents: regroup as 12 dollars 130 cents; 8 dollars 80 cents remain. Keep the money units in every step.', '原有20元，先花6元70分，剩13元30分。再花4元50分，把餘款改作12元130分，最後剩8元80分。每步都寫清元和分。'),visual:{kind:'changeunits',rows:[[13,30],[12,130],[8,80]],labels:[P('After first purchase','首次購物後'),P('Same value regrouped','交換後同值'),P('Final money left','最後餘款')]}}],practical:P('Play a pretend shop using labelled dollar/cent cards. Pay, give change, and check by counting on or adding back. Then buy two items in order. Explain each exchange and record help; this is not a real purchase.', '用註明元、分的卡玩模擬商店，付款、找贖，再用順數或加回驗算。之後依次買兩件貨品，解釋交換及記錄協助，這不是真實購物。'),...sets(change,[[1000,380],[2000,670,450],[1000,600],[2000,1250],[5000,2340],[10000,6870],[5000,1990],[20000,12560],[2000,670,450],[10000,2860,3740],[50000,27890]],'ch')},
{id:'p2-estimatechanges',title:P('Estimate, calculate and compare','估算、計算及比較'),objective:[1,2,3],teach:[
{text:P('After exact practice, estimate 798 − 296 with 800 − 300 = 500. Then calculate: 502. Use the estimate to check its size.', '先練準確計算，再用800－300＝500估798－296，然後精算得502。用估算檢查大小。')},
{text:P('For 602 − 198 + 97, think 600 − 200 + 100, about 500. The exact steps give 404, then 501. Keep the same order in your estimate.', '602－198＋97可想作600－200＋100，約500。準確計算先得404，再得501。估算仍保持原有運算次序。')},
{text:P('Write an estimate and your reason before revealing the exact result. A sensible estimate need not be exact or use a fixed rounding rule. Compare afterward and explain any large mismatch.', '揭示準確結果前，先寫估計及理由。合理估計不必完全準確，也不用固定取整規則。之後比較，若差距很大便解釋及檢查。')}],practical:P('Ask an adult for a fresh three-digit or mixed calculation. Predict with nearby numbers, calculate on paper, then compare. Ask the adult to note whether the prediction truly came first. Estimates are not automatically graded.', '請成人提供新的三位數或混合運算，先用附近數預測，再在紙上計算及比較，請成人記錄是否真的先作預測。估計不自動評分。'),...sets(estimate,[[[798,296],'-'],[[602,198,97],'-+'],[[398,201],'-'],[[501,198],'-'],[[198,203,102],'+-'],[[702,398],'-'],[[602,198,97],'-+'],[[197,204,98],'++'],[[899,298,201],'--'],[[498,203,297],'+-'],[[901,497,198],'-+']],'es')}
];
const check=[sub('cq-1',764,289),sub('cq-2',532,176),sub('cq-3',700,468),sub('cq-4',801,397),mixed('cq-5',[342,258,176],'+-'),mixed('cq-6',[800,367,149],'-+'),story('cq-7',[468,257,186],'+-'),story('cq-8',[735,268,146],'-+'),change('cq-9',1000,380),change('cq-10',2000,670,450),choice('cq-11',P('Which is a useful estimate for 698 − 302?','哪個適合估算698－302？'),'near',[['near',P('700 − 300, about 400','700－300，約400')],['add',P('700 + 300, about 1000','700＋300，約1000')]],P('Keep the subtraction while choosing nearby numbers.','選附近數，同時保留減法。')),choice('cq-12',P('Your estimate and exact result differ greatly. What helps?','估計與準確結果差距很大，怎樣做有幫助？'),'check',[['check',P('Check the chosen nearby numbers, signs and each calculation step','檢查所選附近數、運算符號及每步計算')],['copy',P('Replace the first estimate with the exact answer','把首次估計改成準確答案')]],P('Keep the first prediction so you can learn from the comparison.','保留首次預測，從比較中學習。'))];
const D={version:1,path:'change',code:'2N5',storageKey:'mathquiz-p2-change-v1',maxAnswer:999,title:P('Three-digit subtraction and change','三位數減法與找贖'),checkTitle:P('Subtraction and change sample check','減法與找贖抽樣小測'),intro:P('Build on addition/subtraction and Money II. Exchange across zeros, follow two changes, give money change and estimate. Every lesson is open.','承接加減法及金錢（二），學習跨零交換、兩次變化、找贖及估算。所有課節自由開放。'),activity:'activities/p2-addition-subtraction-iii.html',levels,lessons,check,checkRevisits:[0,0,1,1,2,2,3,3,4,4,5,5]};const applications={
 "ch-n1": {
  "id": "ch-n1-r2",
  "type": "parts",
  "answer": "31,30",
  "prompt": [
   "You pay $100 for a $68.70 game. How much change should you get?",
   "你付100元購買68元70分的遊戲，應找回多少？"
  ],
  "hint": [
   "Count up to the next dollar, then to $100.",
   "先數到下一個整元，再數到100元。"
  ],
  "solution": [
   "30 cents takes $68.70 to $69. Another $31 makes $100. Change is $31.30.",
   "68元70分加30分是69元，再加31元便是100元。找回31元30分。"
  ],
  "explain": true,
  "moneyAmount": true,
  "limits": [
   999,
   99
  ],
  "labels": [
   [
    "Dollars",
    "元"
   ],
   [
    "Cents",
    "分"
   ]
  ]
 },
 "ch-n2": {
  "id": "ch-n2-r2",
  "type": "parts",
  "answer": "20,10",
  "prompt": [
   "You pay $50 for a $19.90 book. You put $10 of the change in a money box. How much change is still in your hand?",
   "付50元買19元90分的書，從找贖中取10元放進錢箱。手上還有多少找贖？"
  ],
  "hint": [
   "Find the change before putting money away.",
   "先算放錢進錢箱前找回多少。"
  ],
  "solution": [
   "$50 − $19.90 = $30.10. After saving $10 you hold $20.10.",
   "50元減19元90分得30元10分，再存起10元，手上有20元10分。"
  ],
  "explain": true,
  "moneyAmount": true,
  "limits": [
   999,
   99
  ],
  "labels": [
   [
    "Dollars",
    "元"
   ],
   [
    "Cents",
    "分"
   ]
  ]
 },
 "ch-n3": {
  "id": "ch-n3-r2",
  "type": "parts",
  "answer": "4,40",
  "prompt": [
   "You pay $200 for shoes costing $125.60. How much more than $70 is the change?",
   "付200元買125元60分的鞋。找贖比70元多多少？"
  ],
  "hint": [
   "Compare the actual change with $70.",
   "先找出實際找贖，再與70元比較。"
  ],
  "solution": [
   "$200 − $125.60 = $74.40. That is $4.40 more than $70.",
   "200元減125元60分得74元40分，比70元多4元40分。"
  ],
  "explain": true,
  "moneyAmount": true,
  "limits": [
   999,
   99
  ],
  "labels": [
   [
    "Dollars",
    "元"
   ],
   [
    "Cents",
    "分"
   ]
  ]
 },
 "ch-d1": {
  "id": "ch-d1-r2",
  "type": "parts",
  "answer": "1,0",
  "prompt": [
   "You pay $20 for snacks costing $6.70 and $4.50. You get $7.80 back. How much is missing? Explain.",
   "付20元買6元70分和4元50分的兩份小食，只找回7元80分。少找了多少？解釋原因。"
  ],
  "hint": [
   "Check whether the cost and the change add up to the payment.",
   "檢查總價加找贖是否等於付款。"
  ],
  "solution": [
   "The snacks cost $11.20. With $7.80 back that accounts for $19, so $1 is missing.",
   "總價11元20分，加找回的7元80分只有19元，所以少找1元。"
  ],
  "explain": true,
  "moneyAmount": true,
  "limits": [
   999,
   99
  ],
  "labels": [
   [
    "Dollars",
    "元"
   ],
   [
    "Cents",
    "分"
   ]
  ]
 },
 "ch-d2": {
  "id": "ch-d2-r2",
  "type": "parts",
  "answer": "3,0",
  "prompt": [
   "You pay $100 for two gifts costing $28.60 and $37.40. A friend expects $37 change. By how much is that too high? Explain.",
   "付100元買28元60分和37元40分的兩份禮物。朋友估計可找回37元。這比正確找贖多多少？解釋原因。"
  ],
  "hint": [
   "Combine the cents as well as the dollars.",
   "把兩個價錢的元和分分別相加，留意進位。"
  ],
  "solution": [
   "60 cents and 40 cents make $1. The total is $66, so change is $34. The estimate is $37 − $34 = $3 too high.",
   "60分加40分是1元，總價66元，找回34元。37元比34元多3元。"
  ],
  "explain": true,
  "moneyAmount": true,
  "limits": [
   999,
   99
  ],
  "labels": [
   [
    "Dollars",
    "元"
   ],
   [
    "Cents",
    "分"
   ]
  ]
 },
 "ch-d3": {
  "id": "ch-d3-r2",
  "type": "parts",
  "answer": "0,80",
  "prompt": [
   "You pay $500 for a $278.90 bag. The cashier gives you $221.90. How much must you return? Explain.",
   "付500元買278元90分的袋，店員找回221元90分。你應退回多少給店員？解釋原因。"
  ],
  "hint": [
   "Add the price and the money you got back.",
   "把售價和收到的找贖相加。"
  ],
  "solution": [
   "$278.90 + $221.90 = $500.80. That is 80 cents above $500, so return 80 cents.",
   "278元90分加221元90分是500元80分，比付款多80分，應退回80分。"
  ],
  "explain": true,
  "moneyAmount": true,
  "limits": [
   999,
   99
  ],
  "labels": [
   [
    "Dollars",
    "元"
   ],
   [
    "Cents",
    "分"
   ]
  ]
 }
};
for(const lesson of lessons)for(const level of ['normal','difficult']){
 lesson.practice[level]=lesson.practice[level].map(q=>applications[q.id]?{...applications[q.id],visual:q.visual}:q);
}
const reasoningTasks={
  "mx-n1": {
    "id": "mx-n1-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "335,482",
    "prompt": [
      "Start at 600 on a number line. Jump back 265, then forward 147. Where do you land after each jump?",
      "在數線上由600出發，先向後跳265，再向前跳147。每次跳到哪個數？"
    ],
    "hint": [
      "Back takes you to a smaller number.",
      "向後跳會到達較小的數。"
    ],
    "solution": [
      "600 − 265 = 335. Move right from there, 335 + 147 = 482.",
      "600－265＝335。再由335向右跳，335＋147＝482。"
    ],
    "explain": true
  },
  "mx-n2": {
    "id": "mx-n2-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "363,678",
    "prompt": [
      "The first two entries on a score sheet are 148 and 215. A third entry adds 315 points. Find the running total after the second and third entries.",
      "記分表首兩次得分是148分和215分，第三次再得315分。分別求第二次和第三次得分後的累計分數。"
    ],
    "hint": [
      "Include every earlier score in the running total.",
      "累計分數要包括之前的所有得分。"
    ],
    "solution": [
      "148 + 215 = 363 points. Then 363 + 315 = 678 points.",
      "148＋215＝363分，再算363＋315＝678分。"
    ],
    "explain": true
  },
  "mx-n3": {
    "id": "mx-n3-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "574,389",
    "prompt": [
      "A tank holds 800 litres of water. We use 226 litres, then 185 litres. How many litres remain after each use?",
      "水箱有800升水，先用去226升，再用去185升。每次用水後還剩多少升？"
    ],
    "hint": [
      "Start the second step with what remains.",
      "第二步要由第一次餘下的水量算起。"
    ],
    "solution": [
      "800 − 226 = 574 litres. Then 574 − 185 = 389 litres.",
      "800－226＝574升，再算574－185＝389升。"
    ],
    "explain": true
  },
  "mx-d1": {
    "id": "mx-d1-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "897,465",
    "prompt": [
      "For 678 + 219 − 432, Bo gets 897 then 246. He used 678 again for the subtraction. Give both correct results and explain his mistake.",
      "小寶計算678＋219－432，先得897，再得246。他做減法時又用了678。寫出兩步的正確結果，並解釋錯處。"
    ],
    "hint": [
      "Which number already includes the 219?",
      "哪個數已包括加上的219？"
    ],
    "solution": [
      "678 + 219 = 897. Starting again at 678 loses the increase. Use 897 − 432 = 465.",
      "678＋219＝897。再由678起算便漏了加上的219。應算897－432＝465。"
    ],
    "explain": true
  },
  "mx-d2": {
    "id": "mx-d2-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "424,739",
    "prompt": [
      "902 − 478 + 315. Mei says the result will exceed 902 because the last sign is plus. Give both results and explain whether she is right.",
      "902－478＋315。美美說最後一步是加法，答案便會大於902。寫出兩步的結果並解釋她是否正確。"
    ],
    "hint": [
      "Compare what you take away with what you put back.",
      "比較減去和加回的數。"
    ],
    "solution": [
      "902 − 478 = 424. Then 424 + 315 = 739. Adding back less than 478 leaves less than 902.",
      "902－478＝424，再算424＋315＝739。加回的比減去的少，所以結果小於902。"
    ],
    "explain": true
  },
  "mx-d3": {
    "id": "mx-d3-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "512,0",
    "prompt": [
      "For 999 − 487 − 512, Wai thinks the second subtraction is impossible because 512 is greater than 487. Give both results and explain.",
      "小偉認為999－487－512的第二步不能算，因為512大於487。寫出兩步的結果並說明理由。"
    ],
    "hint": [
      "What should you compare 512 with?",
      "應把512跟哪個數比較？"
    ],
    "solution": [
      "999 − 487 = 512. Compare 512 with the amount left. Exactly enough remains, so 512 − 512 = 0.",
      "999－487＝512。應跟餘下的數比較。剛好夠減，512－512＝0。"
    ],
    "explain": true
  },
  "ev-n1": {
    "id": "ev-n1-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "452,295",
    "prompt": [
      "There are 720 tickets. On Monday 268 are sold and on Tuesday 157 are sold. How many remain at the end of each day?",
      "共有720張門票，星期一售出268張，星期二售出157張。每天結束時各剩多少張？"
    ],
    "hint": [
      "Are the tickets sold on Tuesday still available?",
      "星期二售出的門票還可以出售嗎？"
    ],
    "solution": [
      "Monday leaves 720 − 268 = 452 tickets. Tuesday leaves 452 − 157 = 295 tickets.",
      "星期一餘720－268＝452張，星期二餘452－157＝295張。"
    ],
    "explain": true
  },
  "ev-n2": {
    "id": "ev-n2-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "326,495",
    "prompt": [
      "A library has 604 books on its shelves. Pupils borrow 278 books. Later 169 books are returned. How many are on the shelves after each change?",
      "圖書館架上有604本書。同學借走278本，後來有人歸還169本。每次變動後架上有多少本書？"
    ],
    "hint": [
      "Think about which way the books move.",
      "想想書本是離開還是回到書架。"
    ],
    "solution": [
      "Borrowing leaves 604 − 278 = 326 books. Returns bring the count to 326 + 169 = 495 books.",
      "借走後餘604－278＝326本，歸還後有326＋169＝495本。"
    ],
    "explain": true
  },
  "ev-n3": {
    "id": "ev-n3-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "604,425",
    "prompt": [
      "A shop has 348 buns. A baker delivers 256 more. The shop then sells 179. How many buns are there after delivery and after sales?",
      "店內有348個麵包。師傅送來256個，然後店舖售出179個。收貨後和售出後各有多少個麵包？"
    ],
    "hint": [
      "Which event makes the stock grow?",
      "哪件事令存貨增加？"
    ],
    "solution": [
      "After delivery there are 348 + 256 = 604 buns. After sales there are 604 − 179 = 425 buns.",
      "收貨後有348＋256＝604個，售出後有604－179＝425個。"
    ],
    "explain": true
  },
  "ev-d1": {
    "id": "ev-d1-r2",
    "type": "parts",
    "labels": [
      [
        "Before arrivals",
        "進場前"
      ],
      [
        "At the start",
        "最初"
      ]
    ],
    "answer": "435,900",
    "prompt": [
      "A hall has 713 people at the end. Just before that, 278 came in. Earlier, 465 had left. Find the number before the arrivals, then the number at the start. Explain.",
      "禮堂最後有713人。之前有278人進場，更早有465人離場。先求進場前的人數，再求最初的人數。說明理由。"
    ],
    "hint": [
      "Undo the most recent change first.",
      "由最後一次變動開始倒推。"
    ],
    "solution": [
      "Undo arrivals with 713 − 278 = 435 people. Restore those who left with 435 + 465 = 900 people.",
      "扣除進場的人，713－278＝435人。再加回離場的人，435＋465＝900人。"
    ],
    "explain": true
  },
  "ev-d2": {
    "id": "ev-d2-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "734,345",
    "prompt": [
      "A club had 456 cards. It received 278 and gave away 389. Yan says 67 remain. Give the total after each event and explain what Yan left out.",
      "學會原有456張卡，收到278張，再送出389張。欣欣說剩下67張。寫出每次變動後的數量，解釋她漏算了甚麼。"
    ],
    "hint": [
      "Which two numbers give 67 when subtracted?",
      "哪兩個數相減得67？"
    ],
    "solution": [
      "456 + 278 = 734 cards. Then 734 − 389 = 345 cards. Yan used 456 − 389 and missed the delivery.",
      "456＋278＝734張，再算734－389＝345張。欣欣只算456－389，漏了收到的278張。"
    ],
    "explain": true
  },
  "ev-d3": {
    "id": "ev-d3-r2",
    "type": "parts",
    "labels": [
      [
        "First result",
        "第一次結果"
      ],
      [
        "Final result",
        "最後結果"
      ]
    ],
    "answer": "427,0",
    "prompt": [
      "A shop has 805 masks. It sends out 378. A school orders 427. Is there enough? Give the stock after the first delivery and after filling the order. Explain.",
      "店內有805個口罩，先送出378個。學校再訂427個。夠用嗎？寫出第一次送貨後和完成訂單後的存貨量，並說明理由。"
    ],
    "hint": [
      "Compare the order with the stock after delivery.",
      "把訂購量跟第一次送貨後的存貨量比較。"
    ],
    "solution": [
      "805 − 378 = 427 masks, exactly the order size. 427 − 427 = 0 masks remain. The order can be filled.",
      "805－378＝427個，剛好等於訂購量。427－427＝0個，足夠交貨。"
    ],
    "explain": true
  },
  "sh-n1": {
    "id": "sh-n1-r2",
    "type": "number",
    "prompt": [
      "A shop had 432 pencils and sold 187. How many remain?",
      "店內有432枝鉛筆，售出187枝後還剩多少枝？"
    ],
    "answer": "245",
    "hint": [
      "After exchanging a ten, check how many tens remain.",
      "從十位取走一個十後，再看看十位還有多少。"
    ],
    "solution": [
      "Use 3 hundreds, 12 tens and 12 ones. Subtract 187 to leave 245 pencils.",
      "把432改寫成3個百、12個十和12個一，減去187，餘245枝。"
    ],
    "explain": true
  },
  "sh-n2": {
    "id": "sh-n2-r2",
    "type": "number",
    "prompt": [
      "One team scores 654 points and another scores 278. How far ahead is the first team in points?",
      "甲隊得654分，乙隊得278分。甲隊領先多少分？"
    ],
    "answer": "376",
    "hint": [
      "Find the difference between the scores.",
      "求兩個分數的差。"
    ],
    "solution": [
      "654 − 278 = 376 points. Check 278 + 376 = 654.",
      "654－278＝376，領先376分。驗算：278＋376＝654。"
    ],
    "explain": true
  },
  "sh-n3": {
    "id": "sh-n3-r2",
    "type": "number",
    "prompt": [
      "A hall seats 721 people. There are 356 empty seats. How many people are seated?",
      "禮堂有721個座位，356個空着。已坐了多少人？"
    ],
    "answer": "365",
    "hint": [
      "Empty and occupied seats together make the total.",
      "空位和已坐人的座位合起來就是全部座位。"
    ],
    "solution": [
      "721 − 356 = 365 people. Check 365 + 356 = 721.",
      "721－356＝365，已坐了365人。驗算：365＋356＝721。"
    ],
    "explain": true
  },
  "sh-d1": {
    "id": "sh-d1-r2",
    "type": "number",
    "prompt": [
      "For 831 − 467, Ho gets 374. He wrote 11 ones but kept all 3 tens before exchanging a hundred. What is the correct difference? Explain how you know.",
      "小豪計算831－467得374。他把個位改為11個一，卻在換百之前仍保留3個十。正確的差是多少？ 說明理由。"
    ],
    "answer": "364",
    "hint": [
      "Where did the ten extra ones come from?",
      "多出的10個一從哪裏來？"
    ],
    "solution": [
      "One ten became 10 ones, leaving 2 tens. Exchange a hundred to get 12 tens. 831 − 467 = 364.",
      "用1個十換10個一，餘2個十。再用1個百換10個十，共12個十。831－467＝364。"
    ],
    "explain": true
  },
  "sh-d2": {
    "id": "sh-d2-r2",
    "type": "number",
    "prompt": [
      "In 9□2 − 578 = 384, what digit belongs in the box? Explain how you know.",
      "9□2－578＝384，方格內應填哪個數字？ 說明理由。"
    ],
    "answer": "6",
    "hint": [
      "Use addition to rebuild the starting number.",
      "試用加法求回原數。"
    ],
    "solution": [
      "384 + 578 = 962. The tens digit is 6.",
      "384＋578＝962，十位數字是6。"
    ],
    "explain": true
  },
  "sh-d3": {
    "id": "sh-d3-r2",
    "type": "number",
    "prompt": [
      "You know 543 − 286 = 257. What is 553 − 296 without doing the full subtraction again? Explain how you know.",
      "已知543－286＝257。不重新列直式，求553－296。 說明理由。"
    ],
    "answer": "257",
    "hint": [
      "Compare both new numbers with the old ones.",
      "比較兩個數各自的變化。"
    ],
    "solution": [
      "Both numbers increase by 10, so the gap stays at 257.",
      "兩個數都增加10，差不變，仍是257。"
    ],
    "explain": true
  },
  "sz-n1": {
    "id": "sz-n1-r2",
    "type": "number",
    "prompt": [
      "A roll has 700 cm of ribbon. We cut off 356 cm. How many centimetres remain?",
      "一卷絲帶長700厘米，剪去356厘米，還剩多少厘米？"
    ],
    "answer": "344",
    "hint": [
      "Exchange a hundred before exchanging a ten.",
      "先換1個百，再換1個十。"
    ],
    "solution": [
      "700 becomes 6 hundreds, 9 tens and 10 ones. 700 − 356 = 344 cm.",
      "700可改寫成6個百、9個十和10個一。700－356＝344，餘344厘米。"
    ],
    "explain": true
  },
  "sz-n2": {
    "id": "sz-n2-r2",
    "type": "number",
    "prompt": [
      "A book has 604 pages. I read the first 278. How many pages are unread?",
      "一本書有604頁，已讀了首278頁。還有多少頁未讀？"
    ],
    "answer": "326",
    "hint": [
      "Keep the original 4 ones when you exchange.",
      "換位時別忘了原來的4個一。"
    ],
    "solution": [
      "Use 5 hundreds, 9 tens and 14 ones. 604 − 278 = 326 pages.",
      "把604改寫成5個百、9個十和14個一。604－278＝326，還有326頁。"
    ],
    "explain": true
  },
  "sz-n3": {
    "id": "sz-n3-r2",
    "type": "number",
    "prompt": [
      "A class needs 800 stamps and has 467. How many more are needed?",
      "全班要集齊800枚郵票，已有467枚。還欠多少枚？"
    ],
    "answer": "333",
    "hint": [
      "Think about the gap up to 800.",
      "想想距離800還差多少。"
    ],
    "solution": [
      "800 − 467 = 333 stamps. Check 467 + 333 = 800.",
      "800－467＝333，還欠333枚。驗算：467＋333＝800。"
    ],
    "explain": true
  },
  "sz-d1": {
    "id": "sz-d1-r2",
    "type": "number",
    "prompt": [
      "For 900 − 456, Pat rewrites 900 as 8 hundreds, 10 tens and 10 ones. How many tens should there be if the hundreds and ones are correct? Explain how you know.",
      "小柏算900－456，把900改寫成8個百、10個十和10個一。若百位和個位的數量正確，應有多少個十？ 說明理由。"
    ],
    "answer": "9",
    "hint": [
      "Check the value of the three parts together.",
      "把三部分的數值加起來檢查。"
    ],
    "solution": [
      "800 + 100 + 10 gives 910. Use 9 tens instead, since 800 + 90 + 10 = 900.",
      "800＋100＋10＝910，多了1個十。應有9個十，因為800＋90＋10＝900。"
    ],
    "explain": true
  },
  "sz-d2": {
    "id": "sz-d2-r2",
    "type": "number",
    "prompt": [
      "A pupil says 600 − □ = 1 is impossible because 600 ends in two zeros. What number belongs in the box? Explain how you know.",
      "同學說600的末兩位是0，所以600－□＝1不可能成立。方格內應填甚麼數？ 說明理由。"
    ],
    "answer": "599",
    "hint": [
      "Which number comes just before 600?",
      "600的前一個數是多少？"
    ],
    "solution": [
      "600 is 5 hundreds, 9 tens and 10 ones. Remove 599 and one is left.",
      "600是5個百、9個十和10個一，減去599就剩1。"
    ],
    "explain": true
  },
  "sz-d3": {
    "id": "sz-d3-r2",
    "type": "number",
    "prompt": [
      "Kai uses 900 − 456 = 444 to work out 901 − 456. He thinks the new answer is 443. What should it be? Explain how you know.",
      "小佳用900－456＝444來計算901－456，認為答案是443。正確答案是多少？ 說明理由。"
    ],
    "answer": "445",
    "hint": [
      "Which amount increased, the starting amount or the amount taken away?",
      "增加的是原有數量還是取走的數量？"
    ],
    "solution": [
      "Start with one more and take away the same amount. One more remains, so 444 + 1 = 445.",
      "原來多1，取走的數量不變，便多剩1，所以444＋1＝445。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(q=>reasoningTasks[q.id]||q);
}
const estimateTasks={
  "es-n1": {
    "id": "es-n1-r2",
    "prompt": [
      "A shop has 702 pencils and sells 398. About how many are left?",
      "文具店有702枝鉛筆，售出398枝。約餘多少枝？"
    ],
    "hint": [
      "Use nearby hundreds to find a quick difference.",
      "用接近的整百數估計差。"
    ],
    "solution": [
      "700 − 400 = 300. Start with 2 more and sell 2 fewer to get 304.",
      "700 − 400 = 300。原有的多2枝，售出的少2枝，餘下304枝。"
    ]
  },
  "es-n2": {
    "id": "es-n2-r2",
    "prompt": [
      "A hall has 602 chairs. Workers remove 198 and bring in 97. Estimate the final number.",
      "禮堂有602張椅子。工人搬走198張，再搬入97張。估計最後有多少張。"
    ],
    "hint": [
      "Decide which change reduces the number.",
      "看看哪一次搬動令數量減少。"
    ],
    "solution": [
      "600 − 200 + 100 = 500. Exactly, 602 − 198 = 404 and 404 + 97 = 501.",
      "600 − 200 + 100 = 500。準確計算得602 − 198 = 404，404 + 97 = 501。"
    ]
  },
  "es-n3": {
    "id": "es-n3-r2",
    "prompt": [
      "Three classes collect 197, 204 and 98 stamps. Estimate their total.",
      "三班分別收集197、204和98枚郵票。估計總數。"
    ],
    "hint": [
      "Try a nearby hundred for each class.",
      "把各班數量看作接近的整百數。"
    ],
    "solution": [
      "200 + 200 + 100 = 500. The first two classes have 401. Add 98 to get 499.",
      "200 + 200 + 100 = 500。首兩班共有401枚，加98得499枚。"
    ]
  },
  "es-d1": {
    "id": "es-d1-r2",
    "prompt": [
      "Estimate 899 − 298 − 201. Can an estimate using hundreds be exactly right here? Explain why.",
      "估計899 − 298 − 201。用整百數估算，這次有可能剛好準確嗎？解釋原因。"
    ],
    "hint": [
      "Compare the starting amount and the combined amount taken away.",
      "比較起始數和兩次合共減去的數。"
    ],
    "solution": [
      "900 − 500 = 400. The actual start is 1 less and the amount removed is also 1 less, since 298 + 201 = 499. The difference stays 400.",
      "900 − 500 = 400。原數少1，減去的總數也少1，因為298 + 201 = 499，所以差仍是400。"
    ]
  },
  "es-d2": {
    "id": "es-d2-r2",
    "prompt": [
      "Estimate 498 + 203 − 297. Yan gets 998. Which sign might she have changed? Explain.",
      "估計498 + 203 − 297。欣欣算得998。她可能改了哪個運算符號？解釋原因。"
    ],
    "hint": [
      "Compare the answer with the sum of the first two numbers.",
      "把結果和首兩數的和比較。"
    ],
    "solution": [
      "500 + 200 − 300 = 400. The sum is 701. Adding 297 gives 998, but subtracting it gives 404.",
      "500 + 200 − 300 = 400。首兩數的和是701。加297得998，減297才得404。"
    ]
  },
  "es-d3": {
    "id": "es-d3-r2",
    "prompt": [
      "A shop starts with 901 bags, sells 497 and receives 198. Estimate the number left. Ho says fewer than 300 remain. What might he have done?",
      "商店原有901個袋，售出497個，再收到198個。估計最後有多少個。小豪說餘下不足300個。他可能怎樣算錯？"
    ],
    "hint": [
      "Compare the stock just before and after delivery.",
      "比較收貨前後的存貨量。"
    ],
    "solution": [
      "900 − 500 + 200 = 600. After sales 404 remain. Subtracting 198 gives 206, but delivery adds bags, giving 602.",
      "900 − 500 + 200 = 600。售後餘404個。錯減198得206，收貨應加198，得602。"
    ]
  }
};
for(const level of ['normal','difficult']){
 const practice=lessons.find(l=>l.id==='p2-estimatechanges').practice;
 practice[level]=practice[level].map(q=>estimateTasks[q.id]?{...q,...estimateTasks[q.id]}:q);
}
D.all=[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check];root.MathQuizP2Change=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
