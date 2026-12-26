/* P5 guided, independent and reasoning demands on reviewed frozen contexts. */
((root)=>{
const source=typeof P5SkillSeeds!=='undefined'?P5SkillSeeds:require('./p5-skill-seeds.js');
const graders=typeof module!=='undefined'?require('vm').runInNewContext(require('fs').readFileSync(__dirname+'/marking.js','utf8')+require('fs').readFileSync(__dirname+'/algebra5.js','utf8')+';({parseAlgebra5,scoreAlgebra5,scoreFraction4N6,scoreDecimal4N7,purchaseEquationAnswer,simpleEquationAnswer,fractionAdditionAnswer})'):root;
const levels={easy:['Easy · guided','容易 · 有引導'],normal:['Normal · apply','一般 · 應用'],difficult:['Difficult · reason','較難 · 推理']},questions=[];
const reasons={
"multidigitplace5a":["A digit's value depends on its place; a zero can hold an empty place.","數字的值由數位決定，零可保留沒有數量的數位。","Every digit has the same value wherever it is written.","數字寫在哪個數位，值都一樣。"],
"multidigitsequence5a":["Keep the stated step across a place-value boundary; use the units digit to check parity.","跨越數位界線時保持指定步距，按個位數判斷奇偶。","Restart the sequence whenever a new place appears.","每出現新數位就重新開始數列。"],
"multidigitcompare5a":["Compare aligned place values from the highest differing place.","對齊數位，從最高的不同數位比較。","Only the last digit decides which number is greater.","只看最後一個數字便決定哪個數較大。"],
"multidigitround5a":["Use the target place and next digit; at the midpoint round upward.","按目標數位及下一位判斷，中點向上取值。","Rounding always means removing the last digit.","四捨五入永遠只是刪去最後一位。"],
"fractionorder5a":["Compare fractions using equal wholes and equal-sized parts.","比較分數須用同大小整體及等大的部分。","A larger denominator always means a larger fraction.","分母較大，分數就一定較大。"],
"fractionaddsub5a":["Use a common denominator, combine numerators, then reduce.","先通分，再合併分子，最後約分。","Add or subtract denominators along with numerators.","分母也跟分子一樣相加或相減。"],
"fractionmixed5a":["Addition and subtraction of fractions follow the written order after using common-sized parts.","分數加減先用等大部分，再依寫出的次序計算。","Every subtraction can be regrouped without changing the result.","所有減法都可任意重新分組而不改結果。"],
"fractionstory5a":["Keep the same unit and distinguish the amount removed from the amount added.","保持相同單位，分清取去及加入的量。","Every amount in a word problem should be added.","文字題中的每個量都應相加。"],
"fractionestimate5a":["Use the stated interval and sensible benchmarks to check the possible result.","按指定區間及合理基準檢查結果範圍。","An estimate must always equal the exact answer.","估算永遠必須等於準確答案。"],
"fracadd5a":["Rename the fractions with equal-sized parts and give a lowest-term numerator and denominator.","把分數改寫為等大部分，答案分子及分母須最簡。","Add the two denominators to find the result denominator.","把兩個分母相加便得答案分母。"],
"fractionmeaning5b":["Count marked equal parts relative to the stated whole; groups and overlapping parts represent multiplication.","按指定整體計算有記號的等份，組數及重疊部分表示乘法。","The marked amount is always less than one, even with several groups.","即使有多組，有記號的量也永遠小於一。"],
"fractionproduct5b":["Convert mixed numbers without changing value, multiply, and reduce the product.","帶分數先改寫而不改值，再相乘及約分。","Multiplying any positive fraction always makes a number bigger.","乘以任何正分數永遠使數變大。"],
"productstory5b":["Use the number of equal amounts times each amount, retaining the requested unit.","以相同份數乘每份的量，保留指定單位。","Add the group count to the amount per group.","把份數加上每份的量。"],
"productestimate5b":["Compare the remaining factor or factors' product with one to judge change from the first factor.","把其餘因數的積與一比較，判斷相對第一個因數的變化。","A product is always greater than its first positive factor.","乘積永遠大於第一個正因數。"],
"decscaleup5a":["Multiplying by 10, 100 or 1000 changes each digit's place value.","乘以10、100或1000會改變每個數字的位值。","Appending a zero after a decimal always multiplies its value by ten.","在小數末尾加零永遠使值乘以十。"],
"decscaledown5a":["Multiplying by 0.1, 0.01 or 0.001 scales the amount to a tenth, hundredth or thousandth.","乘以0.1、0.01或0.001使量成為十分之一、百分之一或千分之一。","Multiplication must always make a positive amount larger.","乘法必定使正數的量變大。"],
"decproduct5a":["Use place value to position the decimal point after the whole-number multiplication.","整數相乘後，按位值決定小數點位置。","Remove every zero at the end, even from an integer such as 300.","所有末尾零都刪去，包括300這類整數的零。"],
"decround5a":["Find the exact product first, then round to the requested place.","先求準確乘積，再按指定數位四捨五入。","Round each factor first even when an exact product is requested.","即使要求準確乘積，也先把每個因數四捨五入。"],
"decstory5a":["Multiply the equal unit amount by the stated factor and retain the measurement unit.","把每單位的量乘指定因數，保留量度單位。","The decimal point may be moved anywhere as long as the digits match.","只要數字相同，小數點可任意移動。"],
"fracquotient5c":["Divide by the stated number of shares or the named reference quantity, not an unstated total.","除以指定份數或指明的參考數量，不是未指定的總數。","For red compared with blue, the denominator must be red plus blue.","紅色數量與藍色比較時，分母必須是紅藍總數。"],
"fracdivision5c":["Division by a nonzero fraction is multiplication by its reciprocal; equal-precedence operations go left to right.","除以非零分數等於乘其倒數，同級運算由左至右。","Reverse the dividend instead of the divisor in every division.","每次除法都把被除數倒轉，而非除數。"],
"fracmixedops5c":["Do brackets first, then multiplication/division before addition/subtraction.","先括號，再乘除，後加減。","Always do every operation from left to right, ignoring brackets.","永遠所有運算由左至右，不理括號。"],
"fracremainder5c":["Count complete pieces; original length equals used length plus leftover, and leftover is shorter than one piece.","計完整段數，原長等於已用加剩餘，剩餘長度小於一段。","A fractional number of complete pieces is acceptable as a whole-piece count.","完整段數可用非整數的分數表示。"],
"fracunitary5c":["The stated constant rate allows finding one-unit price, then multiplying by the required quantity.","指定單價不變，可先求單位價，再乘所需數量。","The same one-unit price works even if the problem specifies different quantity discounts.","即使題目指定不同數量折扣，也用同一單位價。"],
"equation5a":["Use the inverse operation, then substitute the value to check both sides are equal.","用逆運算，再代入數值檢查兩邊相等。","Changing only one side of an equation always preserves equality.","只改方程的一邊永遠仍然相等。"],
"purchasestory5a":["An equation must express the stated relationship and use x for the named unknown; solving is not requested.","方程須表示指定關係，以x代表指明未知量；本題不用求解。","Write any equation containing x, even if it changes the stated relationship.","只要方程有x即可，即使改變了指定關係。"],
"triarea5a":["Triangle area is half of base times the corresponding perpendicular height.","三角形面積是底乘對應垂直高的一半。","Any sloping side can replace the perpendicular height.","任何斜邊都可代替垂直高。"],
"volume5a":["Count equal unit cubes per layer, then multiply by the number of layers; volume uses cubic units.","先計每層等大單位立方體，再乘層數，體積用立方單位。","Adding length, width and height gives the volume.","長、闊、高相加就得體積。"],
"circle5a":["A radius joins the centre to a point on the circle; classify segments by their endpoints.","半徑連接圓心及圓上一點，按端點位置辨認線段。","Any segment drawn inside a circle is a radius.","圓內畫出的任何線段都是半徑。"]
,
"lettermeaning5a":["A letter represents the stated number; substitute it into the whole expression.", "字母代表指定數，把它代入整個代數式。", "A letter is only a unit label and never represents a number.", "字母只是單位標籤，永不代表數。"],
"expressionwords5a":["An expression represents a quantity without an equals sign; order matters in subtraction and division.", "代數式表示一個量，沒有等號；減法及除法須留意次序。", "More than and less than always use the same operation.", "多於及少於永遠用同一運算。"],
"expressionforms5a":["Equivalent expressions must agree for every permitted value, not only one chosen value.", "等值代數式須對所有可用數值都相等，不只是某一個數值。", "Matching at one value proves two expressions are always equivalent.", "在一個數值相等，就證明兩式永遠等值。"],
"equationbalance5a":["Perform the same valid operation on both sides to preserve equality.", "兩邊做相同的有效運算，才能保持相等。", "Changing only one side always keeps equality.", "只改一邊也永遠保持相等。"],
"equationeight5a":["Undo the operations in the appropriate order and check by substitution.", "按合適次序用逆運算，再代入驗算。", "Use the same inverse operation for every equation form.", "所有形式的方程都用同一逆運算。"],
"equationcontext5a":["Write the stated quantities' relationship on the two sides, rather than only the solved value.", "兩邊須列出所給數量關係，不只是寫出解的值。", "Any equation with the same solution always describes the original quantities directly.", "任何有相同解的方程都直接描述原有數量。"],
"heightmatch5a":["A corresponding height is perpendicular to the chosen base line, including an extended base line.", "對應高須垂直於所選底邊所在直線，包括延長的底線。", "The longest sloping side is always the corresponding height.", "最長的斜邊永遠是對應高。"],
"paraarea5a":["Use base times its corresponding perpendicular height, not the sloping side.", "用底乘對應垂直高，不是乘斜邊。", "Area is base times any neighbouring side.", "面積是底乘任何相鄰邊。"],
"traparea5a":["Add the two parallel sides, multiply by perpendicular height, then halve.", "兩條平行邊相加，乘垂直高，再除以二。", "Any two sides can replace the parallel sides in the formula.", "公式中的平行邊可用任何兩邊代替。"],
"polyarea5a":["Add disjoint parts or subtract the stated removed part; do not count overlapping space twice.", "相加不重疊部分，或減去所切去部分，不能重複計重疊空間。", "Every boundary length should be added to find area.", "求面積須把所有邊界長度相加。"],
"volumeconcept5a":["Count all equal unit cubes, including hidden cubes in the complete solid.", "計所有等大單位立方體，包括完整實體內被遮擋的方塊。", "Only the cubes visible in the drawing contribute to volume.", "只有圖中可見的方塊才計入體積。"],
"volumeunits5a":["A cubic unit measures occupied space; square and linear units measure different quantities.", "立方單位量度所佔空間，平方及長度單位量度不同的量。", "A square unit and a cubic unit measure the same quantity.", "平方及立方單位量度相同的量。"],
"cubevolume5a":["A cube has equal length, width and height; multiply all three dimensions.", "立方體長闊高相同，三個尺寸相乘。", "Cubing a length means multiplying it by three.", "邊長的三次方就是把邊長乘三。"],
"compositevol5a":["Add volumes of the non-overlapping solid blocks; their joining face is not missing space.", "相加不重疊實心方塊的體積，接合面不是空缺的空間。", "Subtract the joining face area from the total volume.", "把接合面的面積從總體積減去。"],
"circleproperties5a":["Every point on a circle is the same distance from its centre.", "圓上每一點與圓心的距離相等。", "Every pair of points on a circle is the same distance apart.", "圓上任何兩點之間的距離都相等。"],
"circleradiusdiam5a":["A diameter passes through the centre and equals two radii.", "直徑穿過圓心，長度等於兩條半徑。", "The radius is always twice the diameter.", "半徑永遠是直徑的兩倍。"],
"solidsections5a":["Use the named solid and the stated cut direction; a prism's parallel-base sections retain the base shape and size.", "按指定立體及切割方向判斷，柱體平行於底的截面保持底的形狀及大小。", "Every cut in every solid makes the same section.", "任何立體的任何切法都得相同截面。"],
"solidparts5a":["Count each distinct edge or vertex once, including hidden ones, using the solid's structure.", "按立體結構把每條棱或每個頂點計一次，包括看不到的部分。", "Count only the edges and vertices visible from one viewpoint.", "只計某一視點看得到的棱及頂點。"],
"solidnets5a":["A valid net must fold to cover each required face once without overlap.", "有效展開圖須摺成每個所需面恰好一次，沒有重疊。", "Having the right number of pieces alone guarantees a valid net.", "只要塊數正確，就保證是有效展開圖。"],
"sphereproperties5a":["All surface points are equally distant from the centre; a sphere has no flat faces, edges or vertices.", "球面各點離球心一樣遠，球沒有平面、棱或頂點。", "A sphere has one circular flat face hidden underneath.", "球的底部藏着一個圓形平面。"],
"compoundread5a":["Read the series key and common scale before following the selected bar.", "先看組別圖例及共用刻度，再讀指定棒。", "The taller bar always belongs to the first series.", "較高的棒永遠屬第一組。"],
"compoundcompare5a":["Compare the requested categories and series on the same scale.", "按相同刻度比較指定類別及組別。", "Subtract drawn bar lengths without checking the scale.", "不用看刻度，直接相減圖中的棒長。"],
"compoundscale5a":["Use one common scale that fits every bar within the stated interval count.", "用一個共用刻度，使所有棒容納於指定格數。", "Use a different scale for each bar on the same shared axis.", "在同一共用數軸，每條棒各用不同刻度。"],
"compoundround5a":["Round each count to the requested place consistently, with halfway values upward.", "各數量統一按指定數位四捨五入，中點向上取值。", "Rounding changes the original raw observations.", "四捨五入會改變原始觀察數據。"]}
;
const N=(label,n)=>({label,answer:String(n),integer:true}),C=(options,answer,i,label=['Check / explain','核對／解釋'])=>{const order=options.map((_,j)=>j),shift=i%options.length;order.push(...order.splice(0,shift));return{label,options:order.map(j=>options[j]),answer:String(order.indexOf(answer))};};
const gcd=(a,b)=>b?gcd(b,a%b):a,rat=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return[n/g,d/g];},parse=s=>{const p=String(s).split(' ');if(p.length===2){const[n,d]=p[1].split('/').map(BigInt);return[BigInt(p[0])*d+n,d];}return String(s).includes('/')?String(s).split('/').map(BigInt):[BigInt(s),1n];},times=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),divide=(a,b)=>rat(a[0]*b[1],a[1]*b[0]);
const F=(label,p)=>{const[n,d]=rat(...p);return{label,answer:d===1n?String(n):n+'/'+d,fractionSpec:{n:Number(n),d:Number(d),mode:'general',lowest:true}};};
function extras(id,q){const out=[],add=(en,zh,n)=>out.push(N([en,zh],n)),fraction=(en,zh,p)=>out.push(F([en,zh],p));
 if(id==='multidigitround5a'){const m=q.multi5;add('Lower neighbouring multiple','相鄰的較小倍數',Math.floor(m.n/m.unit)*m.unit);add('Upper neighbouring multiple','相鄰的較大倍數',(Math.floor(m.n/m.unit)+1)*m.unit);}
 if(id==='multidigitcompare5a'){const m=q.multi5;add('Difference between the larger and smaller number','較大數與較小數的差',Math.abs(m.a-m.b));}
 if(id==='multidigitsequence5a'&&q.multi5.kind==='sequence')add('The next term AFTER your answer','答案之後的下一項',Number(q.answer[0])+q.multi5.step);
 if(['fractionaddsub5a','fractionmixed5a','fractionstory5a','fractionorder5a'].includes(id)){const m=q.multiFraction5;let den=(id==='fractionorder5a'?m.texts.map(parse):m.parts).reduce((v,p)=>v*BigInt(p[1])/gcd(v,BigInt(p[1])),1n);add('Least common denominator for the written operands','所寫各數的最小公分母',den);}
 if(id==='fracadd5a'){const m=q.fractionAddition;add('Least common denominator of the original fractions','原有兩分數的最小公分母',BigInt(m.b)*BigInt(m.d)/gcd(BigInt(m.b),BigInt(m.d)));}
 if(['fractionmeaning5b','fractionproduct5b','productstory5b'].includes(id)){fraction('FIRST factor in lowest terms','第一個因數的最簡形式',q.product5.parts[0]);}
 if(id==='decround5a')out.push({label:['Exact product BEFORE rounding','四捨五入前的準確乘積'],answer:q.decimalProduct5.exact,decimalSpec:{expected:q.decimalProduct5.exact,mode:'value'}});
 if(['decproduct5a','decstory5a'].includes(id)){const m=q.decimalProduct5;add('Whole-number product with decimal points removed from BOTH factors','兩因數都去小數點後的整數積',BigInt(m.a.replace('.',''))*BigInt(m.b.replace('.','')));}
 if(id==='fracquotient5c')add(q.fraction5N5.kind==='sharing'?'Number of equal shares':'Named reference count (not all counters)',q.fraction5N5.kind==='sharing'?'平均份數':'指明的參考數量（不是全部棋子）',q.fraction5N5.n===undefined?0:q.fraction5N5.d);
 if(id==='fracdivision5c'){const p=parse(q.fraction5N5.operands[1]);fraction('Reciprocal of the SECOND operand','第二個數的倒數',[p[1],p[0]]);}
 if(id==='fracremainder5c'){const m=q.fraction5N5,a=parse(m.amount),b=parse(m.piece),k=a[0]*b[1]/(a[1]*b[0]),rem=rat(a[0]*b[1]-k*b[0]*a[1],a[1]*b[1]);if(m.count)fraction('Leftover length in metres','剩餘長度（米）',rem);else add('Number of COMPLETE pieces','完整段數',k);}
 if(id==='fracunitary5c'){const m=q.fraction5N5;fraction('Price of ONE unit in dollars','每一單位的價錢（元）',divide(parse(m.total),parse(m.quantity)));}
 if(id==='equation5a')add('Value of BOTH sides after substitution','代入後兩邊的值',q.simpleEquation.c);
 if(id==='triarea5a')add('Area of a rectangle with the SAME base and perpendicular height (square cm)','同底及垂直高的長方形面積（平方厘米）',q.triangleArea.base*q.triangleArea.height);
 if(id==='volume5a')add('Unit cubes in ONE layer (length × width)','一層的單位立方體數目（長×闊）',q.cuboidVolume.length*q.cuboidVolume.width);
 if(['lettermeaning5a','expressionwords5a','expressionforms5a'].includes(id)){const m=q.algebraModel5,x=id==='lettermeaning5a'?m.x+1:6,p=graders.parseAlgebra5(m.expr,'x');fraction(`Value of the whole expression when x=${x}` ,`當x=${x}時整個代數式的值`,rat(p.a[0]*BigInt(x)*p.b[1]+p.b[0]*p.a[1],p.a[1]*p.b[1]));}
 if(['equationeight5a','equationcontext5a'].includes(id)){const m=q.algebraModel5;if(m.stage===0)add('Now solve the equation: value of x','再解方程：x的值',m.solution);else add('Value of EACH original side after substitution','代入後原方程每邊的值',m.c);}
 if(id==='paraarea5a'){const [b,h]=q.measure5.dimensions;add('Area if the perpendicular height is doubled, in square cm','垂直高加倍後的面積（平方厘米）',b*h*2);}
 if(id==='traparea5a'){const [a,b,h]=q.measure5.dimensions;add('Area of TWO matching trapeziums, in square cm','兩個全等梯形的總面積（平方厘米）',(a+b)*h);}
 if(id==='polyarea5a'){const [a,b,c,d]=q.measure5.dimensions;add('Area of the removed corner, in square cm','切去角落的面積（平方厘米）',c*d);add('Area BEFORE the corner is removed, in square cm','切去前的面積（平方厘米）',a*b);}
 if(id==='volumeconcept5a'){add('Complete unit-cube count in model A','模型A完整的單位立方體數目',q.measure5.A.reduce((a,b)=>a*b));add('Complete unit-cube count in model B','模型B完整的單位立方體數目',q.measure5.B.reduce((a,b)=>a*b));}
 if(id==='cubevolume5a')add('Number of unit cubes in ONE layer','一層的單位立方體數目',q.measure5.edge**2);
 if(id==='compositevol5a')q.measure5.blocks.forEach((b,i)=>add(`Volume of block ${'AB'[i]}, in cubic cm`,`方塊${'AB'[i]}的體積（立方厘米）`,b.size.reduce((x,y)=>x*y)));
 if(id==='circleproperties5a'||id==='circleradiusdiam5a')add('Diameter of a NEW circle with twice this radius, in cm','半徑為此圓兩倍的新圓的直徑（厘米）',q.shapeData5.r*4);
 if(id==='solidparts5a'){const m=q.shapeData5;add(m.edge?'Number of vertices of this solid':'Number of edges of this solid',m.edge?'此立體的頂點數目':'此立體的棱數目',m.edge?(m.pyramid?m.n+1:2*m.n):(m.pyramid?2*m.n:3*m.n));}
 if(id==='compoundread5a'||id==='compoundcompare5a'){const m=q.shapeData5;add('Combined X and Y visits in the SAME requested category','同一指定類別中X和Y的總到訪次數',m.values[m.row][0]+m.values[m.row][1]);}
 if(id==='compoundscale5a')add('Maximum visits among all supplied bars','所有所給棒的最大到訪次數',Math.max(...q.shapeData5.values.flat()));
 if(id==='compoundround5a'){const {raw:n,scale}=q.shapeData5;add(`Lower neighbouring multiple of ${scale}`,`相鄰的較小${scale}倍數`,Math.floor(n/scale)*scale);add(`Upper neighbouring multiple of ${scale}`,`相鄰的較大${scale}倍數`,(Math.floor(n/scale)+1)*scale);}
 if(id==='multidigitplace5a'){const m=q.multi5,n=Number(q.answer[0]);if(m.kind==='regroup')add(`Number of ${m.unit} groups needed to make ${n*2}`,`組成${n*2}需要多少組${m.unit}`,20);else add('Value of the digit in the ten-thousands place of your numeral','所選數字中萬位數字的值',Math.floor(n/10000)%10*10000);}
 if(id==='multidigitsequence5a'&&q.multi5.kind==='parity')add('Remainder when this number is divided by 2','此數除以2的餘數',q.multi5.n%2);
 if(id==='fractionestimate5a'){const m=q.multiFraction5;let a=rat(...m.parts[0]);for(let j=1;j<m.parts.length;j++){const b=rat(...m.parts[j]);a=rat(a[0]*b[1]+(m.ops[j-1]==='-'?-1n:1n)*b[0]*a[1],a[1]*b[1]);}const lo=a[0]/a[1],boundary=lo+1n;out.push(C([[`A result equal to ${boundary} still belongs to your chosen interval.`,`結果若等於${boundary}，仍屬所選範圍。`],[`A result equal to ${boundary} belongs to the NEXT interval.`,`結果若等於${boundary}，便屬下一範圍。`]],1,Number(lo),['Check the upper endpoint of YOUR chosen interval','核對所選範圍的上端點']));}
 if(id==='productestimate5b'){const p=q.product5.parts.slice(1).reduce((a,b)=>times(a,rat(...b)),[1n,1n]);fraction('Product of all factors AFTER the first factor (not the whole product)','第一個因數之後各因數的積（不是整個乘積）',p);}
 if(id==='decscaleup5a'||id==='decscaledown5a'){const m=q.decimalProduct5;out.push({label:[`Check: multiply your result by ${id==='decscaleup5a'?'0.'+'0'.repeat(m.b.length-2)+'1':'1'+'0'.repeat(m.b.length-2)} to recover the starting amount`,`驗算：把結果乘${id==='decscaleup5a'?'0.'+'0'.repeat(m.b.length-2)+'1':'1'+'0'.repeat(m.b.length-2)}，還原原有的量`],answer:m.a,decimalSpec:{expected:m.a,mode:'value'}});}
 if(id==='fracmixedops5c'){const m=q.fraction5N5,ops=m.expression.match(/[+−×÷]/g),right=m.expression.includes('(')?m.expression.indexOf('(')>0:!['×','÷'].includes(ops[0])&&['×','÷'].includes(ops[1]),k=right?1:0,a=parse(m.operands[k]),b=parse(m.operands[k+1]),op=ops[k],p=op==='×'?times(a,b):op==='÷'?divide(a,b):rat(a[0]*b[1]+(op==='−'?-1n:1n)*b[0]*a[1],a[1]*b[1]);fraction('Result of the operation that must be done FIRST','必須首先計算的運算之結果',p);}
 if(id==='purchasestory5a'){const m=q.purchaseEquation,x=m.x+1;add(`Extra check only: if x=${x}, find x ${m.subtract?'−':'+'} ${m.b}`,`只作額外核對：若x=${x}，求x ${m.subtract?'−':'+'} ${m.b}`,m.c+1);}
 if(id==='circle5a'){const ss=q.circleParts.segments,at=ss.findIndex(s=>s.kind==='diameter');out.push(C(ss.map(s=>[s.letter,s.letter]),at,at,['Which labelled segment is a DIAMETER?','哪條標示線段是直徑？']));}
 if(id==='equationbalance5a'){const [a,b]=q.algebraModel5.equation.split('=').map(s=>graders.parseAlgebra5(s,'x'));fraction('Find x to check the ORIGINAL equation','求x以驗算原方程',divide(rat(b.b[0]*a.b[1]-a.b[0]*b.b[1],b.b[1]*a.b[1]),rat(a.a[0]*b.a[1]-b.a[0]*a.a[1],a.a[1]*b.a[1])));}
 if(id==='heightmatch5a'){const ss=q.measure5.segments,base=q.measure5.base,dx=base[1][0]-base[0][0],dy=base[1][1]-base[0][1],at=ss.findIndex(s=>(s.points[1][0]-s.points[0][0])*dy===(s.points[1][1]-s.points[0][1])*dx);out.push(C(ss.map(s=>[s.label,s.label]),at,at,['Which labelled segment follows the BASE direction, not the height direction?','哪條標示線段沿底邊方向，而非高的方向？']));}
 if(id==='volumeunits5a')add(`Occupied volume in ${q.measure5.unit}`,`所佔體積（${q.measure5.unit}）`,q.measure5.cubes);
 if(id==='solidsections5a'){const m=q.shapeData5;if(m.t%2===0)out.push(C([['The higher section is smaller','較高的截面較小'],['Both sections have the same size','兩個截面大小相同']],m.taper?0:1,m.index,['Compare the base-parallel sections at one-quarter and three-quarter height','比較四分之一及四分之三高度的平行底截面']));else out.push(C([['triangle','三角形'],['rectangle (including square)','長方形（包括正方形）'],['circle','圓']],m.n===3?0:m.n===4?1:2,m.index,['Shape of EACH stated section','每個指定截面的形狀']));}
 if(id==='solidnets5a'){const m=q.shapeData5;if(m.group===0){let joins=0;for(const[x,y]of m.cells)for(const[dx,dy]of[[1,0],[0,1]])if(m.cells.some(([a,b])=>a===x+dx&&b===y+dy))joins++;add('Number of full shared square edges in the FLAT pattern','平面圖樣中正方形之間共用的完整邊數',joins);}else if(m.group===1)add('Required missing face area for an exact match, in square cm','能準確配對的最後一面的所需面積（平方厘米）',m.a*m.b);else add('Extra rectangle length beyond one complete wrap, in cm','長方形超出剛好包圍一周的長度（厘米）',m.valid?0:2);}
 if(id==='sphereproperties5a'){const m=q.shapeData5,d=m.r+(m.index%2?1:-1);out.push(C([['inside','球內'],['on the surface','球面上'],['outside','球外']],d<m.r?0:2,m.index,[`Where is a NEW point ${d} cm from this sphere's centre?`,`另一點距這個球的球心${d}厘米，它位於哪裏？`]));}
 return out;
}
for(const [skill,s]of Object.entries(source.skills))for(const level of Object.keys(levels))for(const [i,seed]of source.seeds.filter(x=>x.skill===skill).entries()){
 const q=seed.q,reason=reasons[skill];if(!reason)throw Error('Missing P5 demand map '+skill);const h=['circleradiusdiam5a','solidparts5a','compoundread5a','compoundcompare5a','compoundscale5a','compoundround5a'].includes(skill)?reason.slice(0,2):(q.practiceHint||reason.slice(0,2)),fields=q.choices?[C(q.choices.map(k=>q.choiceLabels?.[k]||[String(k),String(k)]),q.choices.indexOf(q.answer[0]),i,['Answer','答案'])]:q.answer.map((n,j)=>({...N(q.fields?.[j]?.every(Boolean)?q.fields[j]:['Answer','答案'],n),fractionSpec:q.fraction4N6Answer||null,decimalSpec:q.decimal4N7?.[j]||null,equationSpec:q.purchaseEquation||null,algebraSpec:q.algebra5||null}));
 const baseFields=fields.length,prompt=q.prompt.slice(),why=q.why?.slice()||h.slice();
 if(level==='easy'){prompt[0]+=' Guided step: '+h[0];prompt[1]+=' 引導：'+h[1];}
 if(level==='difficult'){if(skill==='productstory5b'){const expression=q.product5.texts.join(' × ');prompt[0]+=' For the extra check, use this ordered expression: '+expression+'.';prompt[1]+=' 額外核對請按此排列的算式：'+expression+'。';}prompt[0]+=' Complete the answer and the extra checks below.';prompt[1]+=' 完成答案及下方的額外核對。';fields.push(...extras(skill,q),C([reason.slice(0,2),reason.slice(2,4)],0,i));if(skill==='compoundread5a'||skill==='compoundcompare5a'){
  const m=q.shapeData5,[x,y]=m.values[m.row],category=q.figure.cats[m.row];
  why[0]+=` For the total, stay in category ${category} and add both bars. X + Y = ${x} + ${y} = ${x+y} visits.`;
  why[1]+=` 求總數時，把類別${category}的兩條棒所代表的次數相加。X + Y = ${x} + ${y} = ${x+y}次。`;
 }
 if(skill==='compoundround5a'){
  const {raw,scale}=q.shapeData5,lo=Math.floor(raw/scale)*scale,hi=lo+scale;
  why[0]+=` The neighbouring multiples are ${lo} and ${hi}. The gaps are ${raw} − ${lo} = ${raw-lo} and ${hi} − ${raw} = ${hi-raw}. ${raw-lo===hi-raw?'Equal gaps mean we round up.':'Choose the end with the smaller gap.'}`;
  why[1]+=` 相鄰的兩個倍數是${lo}和${hi}。兩段距離分別是${raw} − ${lo} = ${raw-lo}和${hi} − ${raw} = ${hi-raw}。${raw-lo===hi-raw?'距離相等，按四捨五入法向上取近似值。':'選距離較短的一端。'}`;
 }
 why[0]+=' '+reason[0];why[1]+=' '+reason[1];}
 questions.push({id:`p5s-${skill}-${level}-${i+1}`,skill,unit:s.unit,level,prompt,fields,baseFields,why,guide:h,visual:{type:'frozen',pictures:seed.pictures},fraction:!!q.fractionAddition,pairedFraction:q.fractionAddition||null,meta:{coreId:skill+'-'+seed.index,source:q,adaptation:seed.adaptation}});
}
const norm=s=>String(s).normalize('NFKC').trim();
const matches=(f,v)=>f.options?norm(v)===f.answer:f.algebraSpec?graders.scoreAlgebra5(String(v),f.algebraSpec):f.equationSpec?graders.purchaseEquationAnswer(String(v),f.equationSpec):f.fractionSpec?graders.scoreFraction4N6(String(v),f.fractionSpec).correct:f.decimalSpec?graders.scoreDecimal4N7(String(v),f.decimalSpec).correct:graders.simpleEquationAnswer(String(v),+f.answer);
const assess=(q,v)=>{const a=q.fields.map((f,i)=>matches(f,v[i]));if(q.pairedFraction){const ok=graders.fractionAdditionAnswer(v.slice(0,2),q.pairedFraction);a[0]=a[1]=ok;}return a;},pick=(skill,level,set)=>questions.filter(q=>q.skill===skill&&q.level===level).filter((_,i)=>set==='all'||i%4===+set);
root.P5Skills={version:1,skills:source.skills,units:source.units,levels,questions,pick,matches,assess,reasons};if(typeof module!=='undefined')module.exports=root.P5Skills;
})(typeof globalThis!=='undefined'?globalThis:this);
