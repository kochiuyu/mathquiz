/* Original P1 1S2 teaching; drawings/making need practical observation. */
((root)=>{'use strict';
const pair=(en,zh)=>[en,zh],names={triangle:pair('triangle','三角形'),quadrilateral:pair('quadrilateral','四邊形'),pentagon:pair('pentagon','五邊形'),hexagon:pair('hexagon','六邊形'),circle:pair('circle','圓形')};
const figures=[
 {name:'triangle',points:[[25,90],[95,90],[60,20]]},
 {name:'quadrilateral',points:[[20,30],[95,25],[85,90],[35,95]]},
 {name:'pentagon',points:[[60,15],[105,50],[90,100],[30,100],[15,50]]},
 {name:'hexagon',points:[[30,20],[90,20],[110,60],[90,100],[30,100],[10,60]]},
 {name:'circle'},
 {name:'pentagon',points:[[20,20],[100,20],[60,55],[100,100],[20,100]]},
 {name:'triangle',points:[[20,95],[100,95],[35,30]]},
 {name:'hexagon',points:[[20,20],[100,20],[100,50],[50,50],[50,100],[20,100]]}
];
// Pieces meet exactly: each union has one simple outside boundary.
const joins=[
 {name:'quadrilateral',outline:[[25,25],[95,25],[95,95],[25,95]],pieces:[[[25,25],[95,25],[95,95]],[[25,25],[95,95],[25,95]]]},
 {name:'triangle',outline:[[60,20],[100,100],[20,100]],pieces:[[[60,20],[100,100],[60,100]],[[60,20],[60,100],[20,100]]]},
 {name:'pentagon',outline:[[60,15],[100,50],[100,100],[20,100],[20,50]],pieces:[[[60,15],[100,50],[20,50]],[[20,50],[100,50],[100,100],[20,100]]]},
 {name:'hexagon',outline:[[30,20],[90,20],[110,60],[90,100],[30,100],[10,60]],pieces:[[[30,20],[90,20],[110,60],[10,60]],[[10,60],[110,60],[90,100],[30,100]]]},
 {name:'quadrilateral',outline:[[15,35],[105,35],[105,85],[15,85]],pieces:[[[15,35],[105,35],[105,85]],[[15,35],[105,85],[15,85]]]},
 {name:'quadrilateral',outline:[[25,25],[95,25],[95,95],[25,95]],pieces:[[[25,25],[95,25],[95,95]],[[25,25],[95,95],[25,95]]]}
];
const pic=(mode,extra={})=>({kind:'flat',mode,...extra}),shape=(index,extra={})=>pic('shape',{figure:figures[index],...extra}),join=(index,extra={})=>pic('join',{join:joins[index],...extra});
const item=(id,lesson,en,zh,answer,whyEn,whyZh,visual)=>({id,lesson,prompt:pair(en,zh),answer,why:pair(whyEn,whyZh),visual});
const choose=(id,lesson,en,zh,right,wrong,why,visual,reverse=false)=>item(id,lesson,en+' Write 1 or 2.',zh+'寫1或2。',reverse?2:1,...why,{...visual,choices:reverse?[wrong,right]:[right,wrong]});
const step=(en,zh,text,ztext,visual)=>({title:pair(en,zh),text:pair(text,ztext),visual});
const lessons=[
 {id:'pointlines',title:pair('Points and lines','點和線'),goal:pair('Use marks for points; recognise straight lines and curves.','用記號表示點，辨認直線和曲線。'),steps:[
  step('A mark shows a place','記號表示位置','Dots and crosses show where points are. A mathematical point has no size; the ink mark helps us see its place.','圓點和交叉記號表示點的位置。數學中的點沒有大小；墨跡讓我們看見它的位置。',pic('marks')),
  step('Straight or curved?','直還是彎？','A straight line does not bend. A curve bends. Think of a book edge and the rim of a cup.','直線不會彎。曲線會彎。想想書邊和杯口的形狀。',pic('lines',{both:true})),
  step('Between two points','兩點之間','Two fixed points lie on one straight line. Different curves can pass through them. Thick ink still represents a line with no breadth.','兩個固定點只有一條直線通過，也可畫出不同曲線通過它們。粗墨跡仍表示沒有寬度的線。',pic('routes'))
 ]},
 {id:'flatnames',title:pair('Name flat shapes','認識平面圖形'),goal:pair('Recognise five types, even when turned.','辨認五種圖形，包括轉動後的圖形。'),steps:[
  step('Follow the outside','沿外邊走一圈','Count each side once. A triangle is closed with three straight sides; a quadrilateral has four. Start anywhere.','沿外邊數，每邊只數一次，可從任何邊開始。三條直邊圍成三角形，四邊形有四條。',pic('gallery',{indices:[0,1],labels:true})),
  step('Five, six or round','五邊、六邊或圓形','A pentagon has five straight sides; a hexagon has six. A circle has a round boundary, not straight sides.','五邊形有五條直邊，六邊形有六條。圓形的外邊是圓的，不是直邊。',pic('gallery',{indices:[2,3,4],labels:true})),
  step('Turning keeps the type','轉動不改變種類','This shape still has five sides, even with a dent. Turning it or changing its colour does not change its type.','這個圖形有凹入的部分，但仍有五條邊。轉動它或改顏色，不會改變種類。',shape(5,{turn:20}))
 ]},
 {id:'joinshapes',title:pair('Put shapes together','拼合圖形'),goal:pair('Distinguish the pieces from the outside shape.','分辨小拼片和整個外形。'),steps:[
  step('Two pieces, one outline','兩塊拼片，一個外形','These two triangles meet without gaps or overlaps. Together their outside is a quadrilateral.','兩個三角形緊貼拼合，沒有空隙或重疊，外形是四邊形。',join(0)),
  step('Do not count the join','不數中間的接線','A triangle and a quadrilateral make this pentagon. Trace only the outside; the join is inside.','一個三角形和一個四邊形拼成這個五邊形。只沿外邊走，中間接線在裏面。',join(2)),
  step('Try your own design','自己拼一拼','Look at the pieces. Name each piece. Now trace around the outside with your eyes and name the whole shape.','看看每塊拼片，說出它們的名稱。再用眼睛沿着外邊看一圈，說出整個圖形的名稱。',join(3))
 ]}
];
function question(lesson,index,seed=0){const k=(index+seed*(lesson==='flatnames'?2:1))%12,reverse=k%4>=2;
 if(lesson==='pointlines'){const curved=k%3===1;return choose(lesson+'-'+k,lesson,'Which describes this line?','哪個描述這條線？',pair(curved?'curve':'straight line',curved?'曲線':'直線'),pair(curved?'straight line':'curve',curved?'直線':'曲線'),pair(curved?'The line bends. Its ink thickness does not decide this.':'The line does not bend, even when it is slanted.',curved?'線會彎曲，並非按墨跡粗幼分類。':'線沒有彎曲，斜放仍是直線。'),pic('lines',{curved,turn:[0,30,-25][k%3],thick:k%2===1}),reverse);}
 if(lesson==='flatnames'){const j=[0,1,2,3,4,5,1,6,3,7,4,0][k],f=figures[j],wrong=f.name==='circle'?'hexagon':'circle';return choose(lesson+'-'+k,lesson,'Name the whole flat shape.','這個平面圖形叫甚麼？',names[f.name],names[wrong],pair(f.name==='circle'?'Its boundary is round, with no straight sides.':`Count ${f.points.length} straight sides around the outside.`,f.name==='circle'?'外邊是圓的，沒有直邊。':`沿外邊數，共${f.points.length}條直邊。`),shape(j,{turn:k%2?20:0,tone:k%3===0}),reverse);}
 const j=k%6,f=joins[j],wrong=f.name==='triangle'?'quadrilateral':'triangle';return choose(lesson+'-'+k,lesson,'Name the outside shape, not the pieces.','說出整個外形，不是小拼片的名稱。',names[f.name],names[wrong],pair(`Follow the outside: ${f.outline.length} straight sides. Ignore the inside join.`,`沿外邊數，有${f.outline.length}條直邊，不數中間接線。`),join(j,{turn:k%2?20:0}),reverse);
}
const tasks={pointlines:{normal:[
 ['How many marked point locations are shown?','圖中標示了多少個點的位置？',3,'Each dot or cross marks one location.','每個圓點或交叉記號表示一個位置。',pic('marks')],
 ['How many different straight lines pass through these two fixed points?','通過這兩個固定點的直線有多少條？',1,'There is one straight line through the two points.','通過兩點的直線只有一條。',pic('routes')],
 ['Which is curved? Write 1 or 2.','哪條是曲線？寫1或2。',2,'Line 2 bends; line 1 is straight.','第2條會彎曲，第1條是直線。',pic('lines',{both:true})]
 ],difficult:[
 ['A dot is drawn bigger at the same place. How many point locations does it mark?','同一位置的圓點畫大了，表示多少個點的位置？',1,'A bigger ink mark still marks one location; a mathematical point has no size.','較大的墨跡仍表示一個位置，數學中的點沒有大小。',pic('marks',{one:true})],
 ['A thick line is slanted but does not bend. Choose: 1 straight, 2 curved.','粗線斜放但沒有彎曲。選1直線或2曲線。',1,'Slant and ink thickness do not make a straight line curved.','斜放和墨跡粗幼不會把直線變成曲線。',pic('lines',{turn:30,thick:true})],
 ['Two different curves join these points. Must one be wrong? Write 1 yes or 2 no.','兩條不同曲線通過這兩點，是否一定有一條錯？寫1是或2否。',2,'Different curves can pass through the same two points.','不同曲線可以通過相同兩點。',pic('routes')]
 ]},flatnames:{normal:[
 ["Put 2 stickers on each straight side. How many stickers do you need?", "每條直邊貼2張貼紙。共要多少張？", 6, "There are 3 sides. Two stickers on each give 2 + 2 + 2 = 6 stickers.", "共有3條邊，每條貼2張，2加2再加2，共6張。",shape(6,{turn:15}),["A tilted triangle.","一個斜放的三角形。"],["Count in twos as you trace the outline.", "沿外邊每次數2。"]],
 ["One stick makes one side. You have 3 sticks. How many more do you need for this outline?", "每條邊用一枝小棒。你有3枝，還欠多少枝才能圍成圖中的外形？", 1, "The outline has 4 sides. Three sticks cover 3 sides. You need 1 more.", "外形有4條邊。3枝只夠做3條邊，還欠1枝。",shape(1),["A quadrilateral with unequal sides.","一個邊長不全相等的四邊形。"],["Match a stick to each side in turn.", "試把小棒逐一配對每條邊。"]],
 ["Place a bead at every corner. Two corners already have beads. How many more beads do you need?", "每個角放一粒珠。已有兩個角放了珠，還需要多少粒？", 3, "Five corners need 5 beads. Two are in place, so 5 − 2 = 3 more beads are needed.", "5個角共要5粒。已放了2粒，還要5減2，即3粒。",shape(2),["A pentagon shaped like a house.","一個像屋子的五邊形。"],["Touch each corner once. Skip the first two when counting empty corners.", "逐個角指一次，頭兩個角不用再放。"]]
 ], difficult:[
 ["Bo used 3 sticks for the outline and missed the dent. Each side needs one stick. How many more sticks does he need?", "小寶用3枝小棒圍外形，漏了凹入的部分。每條邊用一枝，還欠多少枝？", 2, "The top, bottom and left use 3 sticks. The two sloping sides at the dent need 2 more.", "上、下和左邊用了3枝。凹入處的兩條斜邊還要2枝。",shape(5),["The top, left and bottom are straight. On the right the outline goes in to the middle and back out.","上、左、下各有一條直邊。右邊向中間凹入，再向外伸。"],["Trace into the dent and back out.", "沿着凹入的部分走進去，再走出來。"]],
 ["Mei puts a dot on each corner of this shape. She puts 8 dots on two squares in total. How many fewer dots does this shape need?", "小美在每個角點一點。兩個正方形共要點8點。圖中這個圖形比它們合共少用多少點？", 2, "The outline turns at 6 corners. Compared with 8 dots, it needs 8 − 6 = 2 fewer dots.", "沿外邊走會在6個角轉彎。8減6得2，少用2點。",shape(7),["An L shape. Trace right, down, left, down, left and up to the start.","像英文字母L。由左上角向右、下、左、下、左、上，回到起點。"],["Do not skip the corner that goes inwards.", "別漏掉凹入的角。"]],
 ["A triangle and this shape each need one stick per side. You have 6 sticks. How many more do you need to make both separately?", "一個三角形和圖中的圖形，每條邊用一枝小棒。你有6枝，要分開砌出兩個圖形，還欠多少枝？", 3, "This hexagon uses all 6 sticks. The triangle needs 3 more sticks.", "這個六邊形用盡6枝。三角形還需要3枝。",shape(3),["A hexagon with a flat top and bottom.","一個頂邊和底邊水平的六邊形。"],["Find how many sticks are left after making the pictured shape.", "先砌圖中的圖形，看看還剩多少枝。"]]
 ]},joinshapes:{normal:[
 ["Use one stick for each outer side. You have 2 sticks. How many more do you need?", "每條外邊用一枝小棒。已有2枝，還欠多少枝？", 2, "There are 4 outer sides. The two sticks cover only 2 sides, so 2 more are needed.", "外形有4條邊。2枝只夠做2條邊，還欠2枝。",join(0),["Two triangles meet along a diagonal to make a square.","兩個三角形沿斜邊相接，拼成正方形。"],["Leave the line inside alone.", "不用理會中間的接線。"]],
 ["Lift off the roof of this house. How many sides does the bottom piece have on its own?", "拿走屋頂後，下面那塊拼片本身有多少條邊？", 4, "The bottom piece has a left side, a right side, a bottom and a top where the roof was. That makes 4.", "下面的拼片有左、右、下三條邊，還有原來接着屋頂的上邊，共4條。",join(2),["A triangular roof rests on a rectangular block. They share the whole bottom edge of the roof.","三角形屋頂放在長方形上。屋頂整條底邊和長方形的上邊重合。"],["Think about the edge hidden by the join.", "想想原來相接的那條邊。"]],
 ["Put a star on each outside corner. Both bottom corners have stars. How many more stars do you need?", "外形每個角貼一顆星。下面兩角已貼了星，還要多少顆？", 1, "There are 3 outside corners. The middle of the base is straight. Only the top corner needs a star.", "外形有3個角。底邊中間沒有轉彎，只有頂角還欠一顆星。",join(1),["Two triangles form one large triangle. The join runs from the top corner to the middle of the base.","兩個三角形拼成一個大三角形。接線由頂角連到底邊中點。"],["Does the outside change direction where the join meets the base?", "接線碰到底邊時，外邊有轉彎嗎？"]]
 ], difficult:[
 ["Yan counts 3 sides on each loose piece. After joining, how many of those 6 sides are hidden inside the rectangle?", "小欣數到每塊拼片有3條邊。拼成長方形後，原來6條邊中有多少條藏在裏面？", 2, "The outside has 4 sides. One edge from each piece lies along the same join. That accounts for 6 − 4 = 2 sides.", "外面有4條邊。每塊各有一條邊在接線上，所以藏在裏面的有6減4，即2條。",join(4),["A rectangle made from two triangles joined along a diagonal.","兩個三角形沿斜邊拼成一個長方形。"],["Each piece brings an edge to the join.", "每塊拼片各有一條邊用來相接。"]],
 ["Cut along the middle line. Count the sides of both loose pieces separately. How many sides are there altogether?", "沿中間的接線剪開，分別數兩塊拼片的邊。合共有多少條邊？", 8, "Each piece has 3 outer edges and 1 cut edge. That makes 4 + 4 = 8 sides.", "每塊有3條原來的外邊和1條剪開的邊。4加4，共8條。",join(3,{turn:15}),["A tilted hexagon. A straight join links opposite corners, dividing it into two matching pieces.","一個斜放的六邊形。一條直線連接相對的兩個角，把圖形分成形狀和大小相同的兩部分。"],["Trace each piece all the way round, including the cut.", "沿每塊拼片繞一圈，剪開的邊也要數。"]],
 ["Bo counts 6 sides on the two loose triangles. How many fewer sides does the joined outline have?", "小寶數到兩塊分開的三角形共有6條邊。拼好後，整個外形的邊少了多少條？", 3, "Two edges meet inside. The two bottom edges make one straight side. The outside has 3 sides, so there are 6 − 3 = 3 fewer.", "兩條邊在裏面相接，下面兩段又連成一條直邊。外形只有3條邊，6減3，少了3條。",join(1),["Two triangles join to make a larger triangle. Their bottom edges form one straight line.","兩個三角形拼成一個大三角形。兩條底邊接成一直線。"],["Look at the two bottom edges. Do they make a turn?", "看看下面兩段邊，接起來有沒有轉彎？"]]
 ]}};
function practice(lesson,level){return ['normal','difficult'].includes(level)?tasks[lesson][level].map((x,i)=>x[6]?{...item(lesson+'-'+level+'-'+i+'-r2',lesson,...x),hint:x[7],visual:{...x[5],alt:x[6]}}:item(lesson+'-'+level+'-'+i,lesson,...x)):[2,3,4].map(i=>question(lesson,i));}
root.MathQuizLearnFlat={lessons,question,practice,names,figures,joins};if(typeof module!=='undefined')module.exports=root.MathQuizLearnFlat;
})(typeof window!=='undefined'?window:globalThis);
