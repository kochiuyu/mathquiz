/* Original P1 1M3 examples. Screen scales illustrate readings; they are not physical rulers. */
((root)=>{'use strict';
const pair=(en,zh)=>[en,zh],pic=(values,extra={})=>({kind:'ruler',mode:'scale',values,...extra}),ref=(unit,repeats,extra={})=>({kind:'ruler',mode:'reference',unit,repeats,...extra}),item=(id,lesson,en,zh,answer,whyEn,whyZh,visual)=>({id,lesson,prompt:pair(en,zh),answer,why:pair(whyEn,whyZh),visual});
const lessons=[
 {id:'readcm',title:pair('Read centimetres','讀取厘米'),goal:pair('Start at zero and count centimetre spaces.','由零開始，數厘米的間隔。'),steps:[
  {title:pair('One centimetre','一厘米'),text:pair('On a real ruler, find the space from 0 to 1: one centimetre (1 cm). Equal centimetre spaces let us compare lengths.','用真正的尺找0至1的間隔：一厘米（1 cm）。相同的厘米單位可比較長度。'),visual:pic([1])},
  {title:pair('Use the zero mark','對準零刻度'),text:pair('Place the left end at 0, not at the ruler’s edge. The other end meets 4, so the strip is 4 cm long.','把左端對準0，不是尺的邊緣。另一端對着4，所以紙條長4厘米。'),visual:pic([4])},
  {title:pair('Count the spaces','數間隔'),text:pair('From 0 to 3 there are three spaces, but four marks. Measure spaces, not marks: this strip is 3 cm long.','0至3有三個間隔，卻有四條刻度線。量長度要數間隔，不是數刻度線。紙條長3厘米。'),visual:pic([3])}
 ]},
 {id:'comparecm',title:pair('Compare in centimetres','用厘米比較'),goal:pair('Read the same unit to compare lengths and straight distances.','讀取相同單位，比較長度及直線距離。'),steps:[
  {title:pair('Read both lengths','讀出兩個長度'),text:pair('Strip 1 is 4 cm long. Strip 2 is 7 cm long. Both use centimetres, so strip 2 is longer.','紙條1長4厘米，紙條2長7厘米。兩者都用厘米，所以紙條2較長。'),visual:pic([4,7])},
  {title:pair('Measure straight','量直線距離'),text:pair('Start at S and measure straight to each point. Point 1 is 8 cm away; point 2 is 5 cm away. Point 2 is nearer.','由S起，沿直線量至各點。點1距離8厘米，點2距離5厘米，所以點2較近。'),visual:pic([8,5],{gap:true})},
  {title:pair('Choose a useful tool','選合適的工具'),text:pair('For a 40 cm straight gap, a 60 cm tape can cover it in one placement. A 15 cm ruler would need moving. Keep the tool straight.','量40厘米的直線距離，用60厘米捲尺可一次量到；15厘米直尺需要移動。量度時把工具放直。'),visual:{kind:'ruler',mode:'tools'}}
 ]},
 {id:'estimatecm',title:pair('Estimate, then check','先估計，再核對'),goal:pair('Use a measured reference, estimate first, then measure.','用量過的參考長度，先估計，再量度。'),steps:[
  {title:pair('Know your reference','認識參考長度'),text:pair('Measure your thumb width or hand span first. This pupil’s hand span is about 10 cm; yours may differ.','先量自己的拇指闊度或手掌跨度。這位學生的手掌跨度約10厘米，你的可不同。'),visual:ref(10,1)},
  {title:pair('Estimate first','先作估計'),text:pair('The target looks about three reference lengths long. With a 2 cm reference, think 2 + 2 + 2: about 6 cm. This is an estimate.','目標看來約等於三個參考長度。每個參考長2厘米，想想2 + 2 + 2，估計約6厘米。'),visual:ref(2,3,{offset:.15})},
  {title:pair('Measure to check','用尺核對'),text:pair('Record your estimate before using the ruler. Then measure and compare. Keep your hand position consistent; do not assume another person has the same span.','用尺前先記下估計，再量度比較。手掌姿勢要一致，不要假定別人的跨度和自己相同。'),visual:ref(5,2,{offset:-.15})}
 ]}
];
const lengths=[4,7,1,6,9,10,3,8,5,2,1,6],pairs=[[4,7],[8,5],[6,6],[3,8],[9,4],[5,5],[8,3],[4,9],[7,7],[2,8],[9,3],[5,5]],refs=[2,5,10,1,2,5,10,2,1,5,2,10],repeats=[3,2,3,4,4,3,2,5,6,4,2,4];
function question(lesson,index,seed=0){const k=(index+seed)%12;
 if(lesson==='readcm'){const n=lengths[k];return item('readcm-'+k,lesson,'The strip starts at 0. How long is it in cm?','紙條由0開始，長多少厘米？',n,`There are ${n} centimetre spaces from zero to the endpoint. The length is ${n} cm.`,`由0至終點共有${n}個厘米間隔，長度是${n}厘米。`,pic([n]));}
 if(lesson==='comparecm'){const [a,b]=pairs[k],near=k%2===1,answer=a===b?0:(near?a<b:a>b)?1:2;return item('comparecm-'+k,lesson,`Which ${near?'point is nearer to S':'strip is longer'}? Write 1 or 2; write 0 if equal.`,`哪${near?'一點距離S較近':'條紙條較長'}？寫1或2，相同寫0。`,answer,`Read the centimetre scales: 1 is ${a} cm; 2 is ${b} cm. ${a===b?'They are equal.':`Choose ${answer}.`}`,`讀厘米刻度：1是${a}厘米，2是${b}厘米。${a===b?'兩者相同。':`選${answer}。`}`,pic([a,b],{gap:near}));}
 const u=refs[k],r=repeats[k],a=u*r,other=a*2,opts=k%2?[other,a]:[a,other];return item('estimatecm-'+k,'estimatecm',`The reference was measured as ${u} cm. Choose the better estimate: ${opts[0]} or ${opts[1]} cm.`,`參考長度已量得${u}厘米。哪個估計較合理：${opts[0]}還是${opts[1]}厘米？`,a,`The target looks about ${r} references long. ${Array(r).fill(u).join(' + ')} gives about ${a} cm. Measure afterwards to check.`,`目標看來約等於${r}個參考長度。${Array(r).fill(u).join(' + ')}，估計約${a}厘米，之後再量度核對。`,ref(u,r,{offset:k%2?.15:-.15}));
}
const tasks={
 readcm:{normal:[
  ["A strip must be 10 cm long. How many more cm does this strip need?", "要做一條10厘米長的紙條。圖中的紙條還欠多少厘米？", 3, "The strip reaches 7 cm. Count on from 7 to 10. The 3 empty spaces show that it needs 3 cm more.", "紙條長7厘米。由7數到10，還有3個空的間隔，所以還欠3厘米。",pic([7]),["Look at the part of the ruler beyond the strip.", "看看紙條右端至10之間的刻度。"]],
  ["How far apart are the two ends of the strip in cm?", "紙條兩端相距多少厘米？", 6, "The strip runs from 1 to 7. Count the 6 spaces between them. The length is 6 cm.", "紙條由1到7，中間有6個間隔，長6厘米。",pic([6],{starts:[1]}),["Start counting spaces at the left end of the strip.", "從紙條左端開始數間隔。"]],
  ["A beetle walks straight from S to the other dot. How far does it walk in cm?", "甲蟲由S沿直線走到另一點，走了多少厘米？", 8, "S is at 2 and the other dot is at 10. There are 8 spaces, so the beetle walks 8 cm.", "S在2，另一點在10。中間有8個間隔，所以甲蟲走了8厘米。",pic([8],{gap:true,starts:[2]}),["Count the spaces from S.", "由S開始數間隔。"]]
 ],
 difficult:[
  ["Bo reads the right end and says 9 cm. How long is the strip really, in cm?", "小寶看右端便說長9厘米。紙條實際長多少厘米？", 5, "The first 4 cm are empty. The strip covers only the spaces from 4 to 9. That is 9 − 4 = 5 cm.", "前4厘米沒有紙條。紙條只佔4至9之間的間隔，9減4得5厘米。",pic([5],{starts:[4]}),["Does the strip start at zero?", "紙條是從零開始嗎？"]],
  ["Slide this strip left until it starts at 0. Which mark will its right end reach?", "把紙條向左移至左端對準0。右端會對準哪個刻度？", 7, "Both ends move left by 3 cm. The right end moves from 10 to 7. The strip stays 7 cm long.", "兩端都向左移3厘米。右端由10移到7，紙條仍長7厘米。",pic([7],{starts:[3]}),["Move both ends the same way by the same distance.", "兩端要向同一方向移動相同距離。"]],
  ["The strips end at the same mark. How many cm longer is strip 1 than strip 2?", "兩條紙條的右端對準同一刻度。紙條1比紙條2長多少厘米？", 3, "Strip 1 runs from 2 to 8, so it is 6 cm long. Strip 2 runs from 5 to 8, so it is 3 cm long. The difference is 3 cm.", "紙條1由2至8，長6厘米。紙條2由5至8，長3厘米。兩條相差3厘米。",pic([6,3],{starts:[2,5]}),["Look at the space between the two starting marks.", "看看兩個起點之間相距多少。"]]
 ]},
 comparecm:{normal:[
  ["How many cm must you cut off strip 2 to make it as long as strip 1?", "要從紙條2剪去多少厘米，才會和紙條1一樣長？", 4, "Strip 2 is 9 cm long. Keep 5 cm to match strip 1. Cut off 9 − 5 = 4 cm.", "紙條2長9厘米。留下5厘米便和紙條1一樣長，所以要剪去9減5，即4厘米。",pic([5,9]),["Find the part that sticks out.", "找出多出來的部分。"]],
  ["A toy can move up to 6 cm from S. Which dot can it reach? Write 1 or 2.", "玩具由S起最多可走6厘米。它能到達哪一點？寫1或2。", 1, "Dot 1 is 5 cm away. Dot 2 is 8 cm away. Only dot 1 is within 6 cm.", "點1距離S有5厘米，點2則有8厘米。只有點1在6厘米以內。",pic([5,8],{gap:true}),["Look for the dot at or before the limit.", "看看哪一點沒有超出玩具能走的距離。"]],
  ["Strip 1 grows by 2 cm. How many cm longer is strip 2 now? Write 0 if equal.", "紙條1加長2厘米。現在紙條2比紙條1長多少厘米？一樣長就寫0。", 0, "Strip 1 becomes 4 + 2 = 6 cm long. Strip 2 is also 6 cm long. The difference is 0 cm.", "紙條1變成4加2，即6厘米。紙條2也長6厘米，相差0厘米。",pic([4,6]),["Move the right end of strip 1 before comparing.", "先移動紙條1的右端，再比較。"]]
 ],
 difficult:[
  ["Mei says strip 1 is longer because it ends at a bigger number. How many cm longer is the longer strip?", "小美說紙條1右端的數字較大，所以較長。較長的紙條比另一條長多少厘米？", 2, "Strip 1 runs from 5 to 9, so it is 4 cm long. Strip 2 runs from 1 to 7, so it is 6 cm long. Strip 2 is longer by 2 cm.", "紙條1由5至9，長4厘米。紙條2由1至7，長6厘米。紙條2比紙條1長2厘米。",pic([4,6],{starts:[5,1]}),["Check both starting marks.", "看看兩條紙條各從哪個刻度開始。"]],
  ["Strip 1 looks longer in the enlarged drawing. How many cm should you add to the shorter strip to make them equal?", "圖1放大了，紙條1看來較長。要把較短的紙條加長多少厘米，兩條才一樣長？", 3, "Read each ruler. Strip 1 is 4 cm long and strip 2 is 7 cm long. Add 3 cm to strip 1 because 4 + 3 = 7.", "分別讀兩把尺。紙條1長4厘米，紙條2長7厘米。4加3得7，所以紙條1要加長3厘米。",pic([4,7],{differentZoom:true}),["Compare the numbers on the rulers. The drawings use different scales.", "兩圖放大的程度不同，要比較尺上的讀數。"]],
  ["One snail follows line 1 from S and back. Another follows line 2 from S to dot 2. How many cm farther does the second snail walk?", "一隻蝸牛沿直線由S走到點1，再原路返回。另一隻由S沿直線走到點2便停下。第二隻比第一隻多走多少厘米？", 3, "The first snail walks 3 + 3 = 6 cm. The second walks 9 cm. It walks 9 − 6 = 3 cm farther.", "第一隻走了3加3，即6厘米。第二隻走了9厘米，多走9減6，即3厘米。",pic([3,9],{gap:true}),["Trace the first trip both ways.", "沿着第一隻蝸牛的路線走一來一回。"]]
 ]},
 estimatecm:{normal:[
  ["About how long is the target strip, 5 cm or 15 cm?", "目標紙條約長5厘米還是15厘米？", 15, "About three 5 cm lengths fit. Count 5, 10, 15. About 15 cm fits better.", "大約可放3段5厘米。數5、10、15，估計約15厘米較合理。",ref(5,3,{offset:.12}),["Imagine laying the short strip end to end.", "想像把短紙條首尾相接地排放。"]],
  ["Which estimate is closer for the target, 8 cm or 16 cm?", "哪個估計較接近目標的長度，8厘米還是16厘米？", 8, "About four 2 cm lengths fit. Count 2, 4, 6, 8. The target is about 8 cm long.", "大約可放4段2厘米。數2、4、6、8，目標約長8厘米。",ref(2,4,{offset:-.1}),["How many copies of the reference would fit?", "大約可以放下多少段參考長度？"]],
  ["The reference is 10 cm long. Which is closer to the target length, 40 cm or 20 cm?", "參考長度是10厘米。40厘米和20厘米，哪個較接近目標的長度？", 20, "The reference fits about twice. Two lengths of 10 cm give about 20 cm.", "大約可放兩段參考長度。兩段10厘米合共約20厘米。",ref(10,2,{offset:.08}),["Picture the reference strip sliding along the target.", "想像把參考紙條沿着目標移動。"]]
 ],
 difficult:[
  ["Kai says the target is 4 cm long because about four reference strips fit. Which is closer, 10 cm or 20 cm?", "小佳說目標約長4厘米，因為大約可放4段參考紙條。10厘米和20厘米，哪個較接近？", 20, "Each strip is 5 cm, not 1 cm. Count 5, 10, 15, 20. The target is about 20 cm long.", "每段長5厘米。數5、10、15、20，目標約長20厘米。",ref(5,4),["What does one reference strip measure?", "一段參考紙條長多少厘米？"]],
  ["Join two target strips end to end. Which total is closer, 12 cm or 6 cm?", "把兩條目標紙條首尾相接。總長較接近12厘米還是6厘米？", 12, "One target is about three 2 cm lengths, or 6 cm. Two targets give about 6 + 6 = 12 cm.", "一條目標紙條約有3段2厘米，約長6厘米。兩條約長6加6，即12厘米。",ref(2,3,{offset:.1}),["Estimate one target before joining the two.", "先估計一條的長度，再想兩條合起來有多長。"]],
  ["Cut 10 cm off the target. About how much is left, 30 cm or 20 cm?", "從目標紙條剪去10厘米。約剩30厘米還是20厘米？", 20, "The target is about three 10 cm lengths. Remove one and about two remain, or 20 cm.", "目標約有3段10厘米。剪去一段，約剩兩段，即20厘米。",ref(10,3,{offset:-.08}),["Imagine covering the part that is cut off.", "想像遮住剪去的部分。"]]
 ]}
};
function practice(lesson,level){return ['normal','difficult'].includes(level)?tasks[lesson][level].map((x,i)=>x[6]?{...item(lesson+'-'+level+'-'+i+'-r2',lesson,...x),hint:x[6]}:item(lesson+'-'+level+'-'+i,lesson,...x)):[2,3,4].map(i=>question(lesson,i));}
root.MathQuizLearnRuler={lessons,question,practice};if(typeof module!=='undefined')module.exports=root.MathQuizLearnRuler;
})(typeof window!=='undefined'?window:globalThis);
