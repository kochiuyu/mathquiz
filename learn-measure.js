/* Original 1M1 teaching; diagrams are comparisons, never on-screen centimetre rulers. */
((root)=>{'use strict';
const pair=(en,zh)=>[en,zh],pic=(mode,a,b,extra={})=>({kind:'measure',mode,a,b,...extra}),units=(rows)=>({kind:'measure',mode:'units',rows}),row=(count,size=18,gap=0,target=count*size)=>({count,size,gap,target}),item=(id,lesson,en,zh,answer,whyEn,whyZh,visual)=>({id,lesson,prompt:pair(en,zh),answer,why:pair(whyEn,whyZh),visual});
const lessons=[
 {id:'alignlength',title:pair('Compare lengths','比較長短'),goal:pair('Line up one end before comparing two lengths.','比較兩件物件前，先把一端對齊。'),steps:[
  {title:pair('Look along the strip','沿着紙條看'),text:pair('Length runs from one end to the other. Strip 2 is longer than strip 1. Look along the strip, not across its width.','長度由一端到另一端。紙條2比紙條1長。沿着紙條看，不要把闊度當作長度。'),visual:pic('length',4,8)},
  {title:pair('Start together','一端對齊'),text:pair('Move both left ends to the same line. Now the strip reaching farther is longer. Moving a strip does not change its length.','把兩條紙條的左端移到同一直線上。伸得較遠的較長。移動紙條不會改變它的長度。'),visual:pic('length',8,5)},
  {title:pair('The same length','一樣長'),text:pair('Aligned starts and matching ends mean the same length. Gently straighten curved cords without stretching, then line up one end.','起點對齊後，另一端也對齊，表示一樣長。比較彎曲的繩子時，先輕輕拉直但不要拉長，再把一端對齊。'),visual:pic('length',6,6)}
 ]},
 {id:'straightgap',title:pair('Compare distances','比較距離'),goal:pair('Compare straight gaps from the same starting point.','由同一起點比較直線距離。'),steps:[
  {title:pair('A straight gap','直線距離'),text:pair('Each row starts at S. The straight line joins S to a point. This shows the distance, not a winding walking route.','每行都由S出發。連接S和另一點的直線表示距離，不是彎曲的步行路線。'),visual:pic('distance',4,8)},
  {title:pair('Nearer or farther','較近還是較遠'),text:pair('From S, point 1 is farther away. Point 2 is nearer. Compare the straight lines from the same start.','由S看，點1較遠，點2較近。比較從同一起點出發的直線。'),visual:pic('distance',8,4)},
  {title:pair('A route can bend','路線可以彎曲'),text:pair('The dashed walking route bends, but its endpoints stay put. The straight distance does not change. Both points shown here are equally far from S.','虛線步行路線彎曲，但兩端位置沒有改變，直線距離也不變。圖中兩點距離S一樣遠。'),visual:pic('distance',6,6,{route:true})}
 ]},
 {id:'equalunits',title:pair('Measure with units','用單位量度'),goal:pair('Use equal units, touching end to end, and count once.','用相同大小的單位首尾相接，每個只數一次。'),steps:[
  {title:pair('Touch end to end','首尾相接'),text:pair('Six equal tiles cover this strip. Start at one end. Leave no gaps or overlaps. The strip is six tile-lengths long.','六塊相同的方塊剛好覆蓋紙條。由一端開始，不留空隙，也不重疊。紙條長六個方塊。'),visual:units([row(6,24)])},
  {title:pair('Use the same unit','用相同的單位'),text:pair('The tiles in both rows are the same size. Strip 2 needs more tiles, so it is longer. Count each tile once.','兩行的方塊大小相同。紙條2需要更多方塊，所以較長。每塊只數一次。'),visual:units([row(4,24),row(7,24)])},
  {title:pair('Unit size matters','單位大小很重要'),text:pair('These strips are the same length. Six small tiles or three large tiles cover each one. Different-sized units give different counts.','兩條紙條一樣長，每條可用六塊小方塊或三塊大方塊覆蓋。單位大小不同，數目也不同。'),visual:units([row(6,24),row(3,48)])}
 ]}
];
const pairs=[[4,8],[8,3],[6,6],[3,7],[9,5],[4,4],[8,4],[5,9],[7,7],[2,8],[9,3],[5,5]],counts=[4,7,6,8,5,9,3,10,7,4,8,6];
function question(lesson,index,seed=0){const k=(index+seed)%12;
 if(lesson==='equalunits'){const n=counts[k];return item('equalunits-'+k,lesson,'How many equal tile-lengths cover the strip?','多少個相同的方塊長度剛好覆蓋紙條？',n,`Count the touching tiles once: ${n}. Each tile has the same length.`,`逐一數首尾相接的方塊，共${n}塊，每塊長度相同。`,units([row(n)]));}
 const [a,b]=pairs[k],short=k%2===1,isLength=lesson==='alignlength',answer=a===b?0:(short?a<b:a>b)?1:2,what=isLength?(short?'shorter':'longer'):(short?'nearer to S':'farther from S'),zhWhat=isLength?(short?'較短':'較長'):(short?'距離S較近':'距離S較遠');
 return item(lesson+'-'+k,lesson,`Which is ${what}? Write 1 or 2; write 0 if equal.`,`哪個${zhWhat}？寫1或2；相同寫0。`,answer,a===b?'The aligned ends match: both are equal. Write 0.':`Compare from the same start. ${isLength?'Strip':'Point'} ${answer} is ${what}.`,a===b?'起點對齊，另一端也對齊，表示相同，寫0。':`由同一起點比較，${isLength?'紙條':'點'}${answer}${zhWhat}。`,pic(isLength?'length':'distance',a,b));
}
const tasks={
 alignlength:{normal:[
  ['Strip 2 is shifted right. After lining up the left ends, which is longer? Write 1 or 2.','紙條2向右移了。把左端對齊後，哪條較長？寫1或2。',1,'Strip 1 has the greater length. A shifted start can make an endpoint misleading.','紙條1較長。起點沒有對齊，不能只看哪個右端伸得遠。',pic('length',8,5,{offsets:[0,3]})],
  ['Which strip is shorter? Write 1 or 2.','哪條紙條較短？寫1或2。',2,'Both left ends are aligned. Strip 2 ends sooner, so it is shorter.','左端對齊後，紙條2較早結束，所以較短。',pic('length',9,4)],
  ['The strips have been moved. Are they equal after aligning? Write 0 if equal, or the longer strip number.','紙條被移動了。對齊後是否一樣長？相同寫0，否則寫較長紙條的號碼。',0,'Both strips have the same length; moving them does not change it.','兩條紙條一樣長，移動不會改變長度。',pic('length',6,6,{offsets:[0,2]})]
 ],difficult:[
  ['Strip 1 is wider. Which strip is LONGER? Write 1 or 2.','紙條1較闊。哪條較長？寫1或2。',2,'Width and length are different. Strip 2 reaches farther from the aligned start.','闊度和長度不同。由對齊的起點看，紙條2伸得較遠。',pic('length',4,8,{thick:[24,10]})],
  ['A pupil chooses 2 because its right end reaches farther. Align the starts. Which strip is really longer? Write 1 or 2.','有學生只看右端，便選紙條2。把起點對齊，哪條真正較長？寫1或2。',1,'Strip 2 starts farther right. Strip 1 is longer when the starts are aligned.','紙條2的起點較右。把起點對齊後，紙條1較長。',pic('length',7,5,{offsets:[0,3]})],
  ['Strip 2 is moved right without stretching. Which is longer now? Write 1 or 2; write 0 if equal.','紙條2向右移，沒有拉長。現在哪條較長？寫1或2，相同寫0。',0,'Moving does not change length. Align the ends to see they are equal.','移動不會改變長度。把一端對齊，可見它們一樣長。',pic('length',5,5,{offsets:[0,3]})]
 ]},
 straightgap:{normal:[
  ["A string reaches exactly from S to dot 1. How many more strings of the same length are needed to reach dot 2 in a straight line?", "一條繩由S剛好伸到點1。要由S沿直線伸到點2，還要加多少條同樣長的繩？", 1, "The second line is twice as long. One string covers half of it. One more reaches dot 2.", "第二條線的長度是第一條的兩倍。一條繩剛好蓋過一半，再加一條便到點2。",pic('distance',4,8),["Imagine putting another copy of the short line after the first.", "想像在短線的末端再接上一條同樣長的線。"]],
  ["A frog hops straight from S to the nearer dot. Which dot does it land on? Write 1 or 2.", "青蛙從S沿直線跳到較近的一點。牠跳到哪一點？寫1或2。", 2, "Both lines start at S. The lower line stops sooner, so the frog lands on dot 2.", "兩條線都由S開始。下面的線較短，所以青蛙跳到點2。",pic('distance',9,5),["Look for the shorter jump.", "找出較短的一跳。"]],
  ["A ribbon just reaches dot 2 from S. Lay it straight from S towards dot 1. Does it stop short (1), fit exactly (2) or go past (3)?", "絲帶由S剛好伸到點2。把它由S向點1拉直，會不夠長（1）、剛好（2）還是超過點1（3）？", 3, "The line to dot 2 is longer than the line to dot 1. The ribbon will go past dot 1. Write 3.", "由S到點2的線比到點1的長。絲帶會超過點1，所以寫3。",pic('distance',4,7),["Imagine sliding the lower line up.", "想像把下面的線向上移。"]]
 ],
 difficult:[
  ["Yan and Tim start at S. Yan follows the dashed path to dot 1. Tim goes straight to dot 2. Who walks farther? Write 1 for Yan or 2 for Tim.", "兩人從S出發。小欣沿虛線走到點1，小添沿直線走到點2。誰走得較遠？小欣寫1，小添寫2。", 1, "The top part of the dashed path alone is already longer than the line to dot 2. Yan also walks around the bends. Write 1.", "單是虛線最上面的一段已比到點2的直線長。小欣還要走其餘路段，所以寫1。",pic('distance',4,8,{route:true,describeRoute:true}),["Trace each actual walk with your finger.", "用手指沿着兩人各自走的路線移動。"]],
  ["The dashed path to dot 1 bends. Are the dots equally far from S in a straight line? Write 0 if equal, or the number of the farther dot.", "到點1的虛線路線有轉彎。兩點與S的直線距離相同嗎？相同寫0，否則寫較遠的點的號碼。", 0, "The two solid lines start and end in line with each other. Bends add walking distance but do not move the dots. Write 0.", "兩條實線的起點和終點分別對齊。繞路會多走一些，但兩點的位置不變，所以寫0。",pic('distance',6,6,{route:true}),["Which lines show the shortest way to each dot?", "哪些線表示到兩點的最短路程？"]],
  ["Ant 1 goes straight from S to dot 1 and back. Ant 2 goes straight from S to dot 2 and stops. Which ant walks farther? Write 1 or 2.", "螞蟻1由S沿直線走到點1，再原路返回。螞蟻2由S沿直線走到點2便停下。哪隻走得較遠？寫1或2。", 1, "The first line is longer than half the second line. Two copies go past dot 2. Ant 1 walks farther.", "第一條線比第二條線的一半長。把第一條線複製一次，再首尾相接會超過點2，所以螞蟻1走得較遠。",pic('distance',6,8),["Imagine laying the return trip after the outward trip.", "想像把回程接在去程的末端。"]]
 ]},
 equalunits:{normal:[
  ["There are 10 tiles in a box. Use some to cover this strip as shown. How many stay in the box?", "盒裏有10塊方塊。取出一些如圖鋪滿紙條。盒裏還有多少塊？", 3, "The strip uses 7 tiles. There are 10 − 7 = 3 tiles left in the box.", "紙條用了7塊。盒裏還有10減7，即3塊。",units([row(7,24)]),["Find how many tiles came out of the box first.", "先數一數從盒裏取出了多少塊。"]],
  ["The tiles are all the same size. How many more tiles does row 2 use than row 1?", "方塊大小相同。第2行比第1行多用多少塊？", 3, "Row 1 uses 5 and row 2 uses 8. Match the first 5. There are 3 extra tiles.", "第1行用5塊，第2行用8塊。先配對5塊，餘下3塊。",units([row(5,20),row(8,20)]),["Which tiles have no partner in the other row?", "哪些方塊在另一行沒有對應的方塊？"]],
  ["Extend this strip by two tile lengths. How many tiles will cover the longer strip?", "把紙條延長兩個方塊的長度。現在要用多少塊才能鋪滿？", 8, "Six tiles fit now. Count on two more, 7 and 8. The longer strip needs 8 tiles.", "原來有6塊，再數兩塊，7、8。延長後需要8塊。",units([row(6,24)]),["Picture two more tiles touching the right end.", "想像在右端緊接着放兩塊。"]]
 ],
 difficult:[
  ["Both strips are equally long. Row 1 has gaps. How many more tiles like these does row 1 need when the tiles touch?", "兩條紙條一樣長，方塊大小相同。第1行有空隙。把方塊排緊後，第1行還需加多少塊才能鋪滿？", 2, "Row 2 shows that 7 touching tiles fit. Row 1 has only 5. It needs 7 − 5 = 2 more tiles.", "第2行顯示7塊緊接的方塊剛好鋪滿。第1行只有5塊，還欠7減5，即2塊。",units([row(5,20,10,140),row(7,20)]),["Which row has no gaps or overlaps?", "哪一行沒有空隙，也沒有重疊？"]],
  ["Both strips are equal in length. All tiles are the same size. Row 2 has overlaps. How many tiles must you remove from row 2 to fit them end to end?", "兩條紙條一樣長，方塊大小相同。第2行有重疊。要拿走多少塊，才能把餘下的方塊首尾相接鋪滿紙條？", 1, "Five tiles fit in row 1. Row 2 has 6 tiles on the same length. Remove 1 and lay the other 5 side by side.", "第1行剛好放5塊。第2行同樣長，卻放了6塊。拿走1塊，把餘下5塊排緊便剛好。",units([row(5,25),row(6,25,-5,125)]),["Use the row without overlaps to find how many fit.", "看看沒有重疊的一行能放多少塊。"]],
  ["Both strips are the same length. How many small tiles from row 1 match the length of ONE big tile in row 2?", "兩條紙條一樣長。第1行多少塊小方塊排起來和第2行一塊大方塊一樣長？", 2, "The first two small tiles end where the first big tile ends. Each pair of small tiles matches one big tile.", "首兩塊小方塊的右端和第一塊大方塊的右端對齊。每兩塊小方塊和一塊大方塊一樣長。",units([row(8,20),row(4,40)]),["Line up the left ends. Look where the first big tile ends.", "把左端對齊，看看第一塊大方塊的右端在哪裏。"]]
 ]}
};
function practice(lesson,level){return ['normal','difficult'].includes(level)?tasks[lesson][level].map((x,i)=>x[6]?{...item(lesson+'-'+level+'-'+i+'-r2',lesson,...x),hint:x[6]}:item(lesson+'-'+level+'-'+i,lesson,...x)):[2,3,4].map(i=>question(lesson,i));}
root.MathQuizLearnMeasure={lessons,question,practice};if(typeof module!=='undefined')module.exports=root.MathQuizLearnMeasure;
})(typeof window!=='undefined'?window:globalThis);
