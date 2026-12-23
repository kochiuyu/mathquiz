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
D.all=[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check];root.MathQuizP2Change=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
