((root)=>{'use strict';const P=(e,z)=>[e,z];
const N=(id,e,z,answer,hE,hZ,visual,meta={})=>({id,type:'number',prompt:P(e,z),answer:String(answer),hint:P(hE,hZ),visual,...meta});
const C=(id,e,z,answer,options,hE,hZ,visual,accept)=>({id,type:'choice',prompt:P(e,z),answer,options:options.map(([v,a,b])=>[v,P(a,b)]),hint:P(hE,hZ),visual,...(accept?{accept,explain:true}:{})});
const convert=(id,m,cm)=>N(id,`A measured length is recorded as ${m} m${cm?' '+cm+' cm':''}. Write the same length in cm.`,`量得長度記作${m}米${cm?' '+cm+'厘米':''}，把同一長度以厘米表示。`,m*100+cm,'Each whole metre is 100 cm. Add the leftover centimetres.','每米是100厘米，再加餘下厘米。',{kind:'metreparts',m,cm},{m,cm,convert:true});
const count=(id,n)=>N(id,`${n} strips each measure 10 cm and meet without gaps or overlaps. What is their total length in cm?`,`${n}條紙帶每條10厘米，首尾相接沒有空隙或重疊，共長多少厘米？`,n*10,'Count ten centimetres for each strip.','每條數十厘米。',{kind:'metrestrip',n},{strips:n});
const read=(id,m,context='object')=>N(id,context==='object'?'Read the supplied diagram: the ribbon starts at 0 m. What is its length in m?':'Read the supplied diagram: what is the straight distance from A to B in m?',context==='object'?'讀提供的圖：絲帶由0米開始，長多少米？':'讀提供的圖：A至B的直線距離是多少米？',m,'Count the metre intervals from the zero mark to the endpoint. This diagram is not actual size.','由零刻度數到終點有多少段一米，圖並非實際大小。',{kind:'metrescale',m,context},{reading:m,context});
const cmp=(id,am,ac,bm,bc,context='object')=>C(id,`Two ${context==='object'?'ribbons':'straight distances'} are measured: A = ${am} m ${ac} cm; B = ${bm} m ${bc} cm. Which is longer?`,`量得兩${context==='object'?'條絲帶':'段直線距離'}：A是${am}米${ac}厘米，B是${bm}米${bc}厘米，哪個較長？`,am*100+ac===bm*100+bc?'same':am*100+ac>bm*100+bc?'A':'B',[['A','A','A'],['B','B','B'],['same','The same length','一樣長']],'Compare whole metres first, then the centimetres.','先比較整米，再比較厘米。',{kind:'measurerecords',values:[`A: ${am} m ${ac} cm`,`B: ${bm} m ${bc} cm`]});
const unit=(id,what,zh,n,correct)=>C(id,`Choose the sensible unit for this example: a ${what} measures about ${n} __.`,`為這例子選合理單位：${zh}約${n}__。`,correct,[['cm','cm','厘米'],['m','m','米']],'Think about the size of a real centimetre and a real metre. Then measure a real example to check.','想想真正一厘米與一米的大小，再量實物驗證。');
const tool=(id,distance=false)=>C(id,distance?'On a clear straight floor, measure a distance longer than one metre. Choose ONE workable plan.':'Measure a long ribbon lying straight on a table. Choose ONE workable plan.',distance?'在暢通的直線地面量度長於一米的距離，選一個可行方法。':'量度平放在桌上的長絲帶，選一個可行方法。','tape',[['tape','Use a suitable tape, starting at zero and keeping it straight','用合適捲尺，由零開始並拉直'],['repeat','Repeat a metre ruler, marking each endpoint with no gaps or overlaps','重複放米尺，每次標記終點，不留空隙或重疊'],['guess','Guess from the screen picture and call it a measurement','從屏幕圖估數，當作量度結果']],'More than one tool can work. Explain how you will place it and check the endpoints.','可有多種合適量具，解釋如何擺放和核對兩端。',undefined,['tape','repeat']);
const join=id=>C(id,'When moving a metre ruler along a long ribbon, where should the next zero mark go?','沿長絲帶移動米尺時，下一次的零刻度應放在哪裏？','end',[['end','Exactly at the previous endpoint','正好在上一次的終點'],['gap','A little beyond the endpoint','稍微越過終點，留空隙'],['overlap','Before the endpoint','在終點之前，重疊一段']],'Mark the last endpoint, then align zero with that mark.','標記上一次終點，再把零對準該點。',{kind:'metrejoins'});
const start=id=>C(id,'Which placement measures the ribbon correctly?','哪種擺法能正確量度絲帶？','zero',[['zero','One end at the zero mark; tool straight beside the ribbon','一端對準零刻度，量具沿絲帶拉直'],['edge','Start at the plastic edge even if zero is further in','即使零刻度在內，也從塑膠邊緣開始'],['bend','Let the tape bend away from the ribbon','讓捲尺彎離絲帶']],'Use the marked zero, not an unmarked edge.','用零刻度，不是沒有刻度的邊緣。');
const body=id=>C(id,'Can we assume every child’s arm span or pace is exactly 1 m?','能否假定每位小朋友的臂展或步幅剛好一米？','no',[['no','No. Measure the chosen reference for this person','不能，要量度這個人的參考長度'],['yes','Yes. Everyone has the same one-metre reference','能，人人的參考長度都是一米']],'People differ, and posture or pace can vary. Calibrate with a real tool.','人人不同，姿勢或步幅也可變，要用真正量具校準。');
const calibrate=id=>C(id,'After measuring real lengths and distances, how should you prepare an arm reference?','已實際量度長度和距離後，怎樣準備手臂參考？','twice',[['twice','Measure it twice with a tool, keep the position consistent and choose an approximate value','用量具量兩次，保持姿勢一致，再選近似值'],['assume','Write 100 cm without measuring','沒有量度就寫100厘米'],['copy','Copy another pupil’s length','抄另一位同學的長度']],'A personal reference must come from your own measurements.','個人參考要來自自己的量度。');
const variation=(id,a,b)=>C(id,`Example only: a pupil measures the same arm reference as ${a} cm and ${b} cm. What should they do?`,`只是例子：學生兩次量同一手臂參考，得${a}厘米和${b}厘米，應怎樣做？`,'check',[['check','Check posture and endpoints, measure again if needed, then choose an approximate reference','核對姿勢和兩端，需要時再量，才選近似參考'],['exact','Say the body reference is always exact','說身體參考永遠準確'],['ignore','Ignore units and copy either number','不理單位，隨便抄一個數']],'Record both readings. Discuss variation; there is no fixed acceptable-error score here.','保留兩次讀數，討論差異，這裏沒有固定誤差分數。',{kind:'measurerecords',values:[`${a} cm`,`${b} cm`]});
const estimateFirst=id=>C(id,'For a NEW target, which order preserves a real estimate?','對一個新目標，哪個次序保留真正估計？','first',[['first','Use a calibrated reference → record estimate and reason → measure → reflect','用已校準參考→記錄估計及理由→量度→反思'],['after','Measure first → copy the result into the estimate','先量度→把結果抄入估計'],['erase','Estimate → measure → erase the first estimate','估計→量度→擦掉首次估計']],'Keep the first estimate so you can compare methods afterwards.','保留首次估計，之後才能比較方法。');
const estimateExample=(id,cm,repeats)=>N(id,`Example only: a measured reference is about ${cm} cm. A new length looks about ${repeats} such references. Give an approximate length in cm.`,`只是例子：已量的參考約${cm}厘米，新長度看來約${repeats}個這樣的參考，估計約多少厘米？`,cm*repeats,'Add the approximate reference lengths. This checks the supplied example, not your real measuring skill.','把近似參考長度相加，這只檢查所給例子，不評估實際量度技能。',{kind:'measurerecords',values:Array(repeats).fill(`about ${cm} cm / 約${cm}厘米`)},{reference:cm,repeats});
const L=(id,title,objective,teach,practical,together,easy,normal,difficult,notebook)=>({id,title,objective,teach,practical,together,practice:{easy,normal,difficult},...(notebook?{notebook}:{})});
const lessons=[
L('p2-onemetre',P('Build and recognise one metre','製作及認識一米'),[1],[
 {text:P('A centimetre is useful for small lengths. A metre is a larger standard unit, written m. One metre equals 100 centimetres: 1 m = 100 cm.','厘米適合小長度，米是較大的標準單位，記作m。一米等於一百厘米：1 m＝100 cm。'),visual:{kind:'metrestrip',n:10}},
 {text:P('Use a real centimetre ruler to mark ten consecutive 10 cm lengths on a strip. Join endpoints without gaps or overlaps, then compare with a standard metre ruler or tape.','用真正厘米尺，在紙帶連續標示十段10厘米，首尾相接，不留空隙或重疊，再與標準米尺或捲尺比較。'),visual:{kind:'metrejoins'}},
 {text:P('Look for things shorter than, about, and longer than your metre strip. Measuring a long room in metres is more convenient than counting every centimetre. Screen diagrams change size; use real tools for real measurements.','找出比一米紙帶短、約一米和比一米長的物件。量長房間用米比逐厘米數方便。屏幕圖會改變大小，實際量度要用真正量具。')}],
 P('Build the strip, compare it with a standard metre and explain 100 cm = 1 m. Find one real object shorter and one longer. An adult records alignment and the explanation.','製作紙帶，與標準米比較並解釋100厘米＝1米，找一件較短及一件較長的實物。成人記錄對齊方法和解釋。'),
 [count('met-g1',10),unit('met-g2','classroom','課室長度',8,'m')],
 [count('met-e1',5),count('met-e2',10),unit('met-e3','pencil','鉛筆長度',18,'cm')],
 [convert('met-n1',2,0),unit('met-n2','door','門的高度',2,'m'),join('met-n3')],
 [convert('met-d1',5,0),unit('met-d2','small eraser','小擦膠長度',4,'cm'),C('met-d3','Why use a metre for a long room?','為甚麼長房間用米量度？','larger',[['larger','It is a larger unit, so fewer whole units need counting','單位較大，需要數的整單位較少'],['change','It changes the room’s actual length','會改變房間實際長度']],'The length stays the same whichever unit records it.','無論用哪個單位，實際長度不變。')]),
L('p2-measuretools',P('Choose tools and measure carefully','選量具及小心量度'),[2],[
 {text:P('Choose a metre ruler, suitable tape or metric trundle wheel for a longer measurement. Explain how it suits the object or ground route. Several choices may work.','量較長的長度，可選米尺、合適捲尺或公制測距輪。說明怎樣配合物件或地面路線，可有多種可行選擇。')},
 {text:P('For a straight ribbon, align one end with the zero mark and keep the tool straight beside it. If the tool is too short, mark the endpoint and place the next zero exactly there.','量直絲帶時，一端對準零刻度，量具沿旁邊拉直。量具不夠長，先標記終點，再把下一次零刻度正好放在那裏。'),visual:{kind:'metrejoins'}},
 {text:P('Find the two ends. To measure the straight distance, follow a straight line from one end to the other.','先找出兩端。量直線距離時，由一端沿直線量到另一端。'),visual:{kind:'metrescale',m:4,context:'distance'}}],
 P('Measure two long ribbons and two straight floor-point distances with real tools. Choose a workable tool each time and explain. Show zero, straightness and any repeated placements; compare each pair. Record help given.','用真正量具量兩條長絲帶和兩對地面標記的直線距離，每次選可行量具並解釋，展示零刻度、直線和移尺方法，再分別比較兩對結果，記錄協助。'),
 [tool('tools-g1'),start('tools-g2')],
 [start('tools-e1'),join('tools-e2'),tool('tools-e3',true)],
 [tool('tools-n1'),C('tools-n2','Before rolling a metric trundle wheel, what should you check?','滾動公制測距輪前，應檢查甚麼？','reset',[['reset','Its unit/scale, zero reading and clear route','單位／刻度、歸零及路線暢通'],['start','Start at any reading','任何讀數都可開始']],'Ask an adult to demonstrate this particular wheel.','請成人示範這個測距輪。'),join('tools-n3')],
 [tool('tools-d1',true),C('tools-d2','Two measurements disagree. What is a useful next step?','兩次量度結果不同，下一步怎樣做較有用？','repeat',[['repeat','Check the same endpoints, zero and straightness, then remeasure','核對同一對端點、零及直線，再量度'],['large','Choose the larger answer without checking','不檢查就選較大答案']],'Review the method rather than guessing which result is right.','檢查方法，不要猜哪個結果正確。'),C('tools-d3','A ruler is moved forward leaving gaps. Is the record reliable?','移尺時留下空隙，記錄可靠嗎？','no',[['no','No. Place consecutive units without gaps or overlaps and remeasure','不可靠，連續單位不能留空隙或重疊，要再量'],['yes','Yes. Gaps are part of the ruler','可靠，空隙是尺的一部分']],'Every part of the length must be covered once.','每一段長度要量一次。')]),
L('p2-lengthdistance',P('Read and compare lengths and distances','讀取及比較長度與距離'),[2,3],[
 {text:P('This supplied diagram shows a ribbon starting at zero and ending at 3 m. There are three one-metre intervals. Read the labels; do not use the physical width of the screen.','所給圖顯示絲帶由零至3米，有三段一米。讀標示，不要量屏幕的實際闊度。'),visual:{kind:'metrescale',m:3,context:'object'}},
 {text:P('The next diagram gives a straight distance from A to B of 4 m. A walking route around an obstacle could be longer. State which distance you are measuring.','下一圖提供A至B的直線距離4米，繞障礙物的步行路線可能更長，要說清量哪段距離。'),visual:{kind:'metrescale',m:4,context:'distance'}},
 {text:P('Keep the unit with every record. A ribbon of 2 m 30 cm is longer than one of 2 m 5 cm: the whole metres match, so compare 30 cm and 5 cm. Use the same reasoning for measured distances.','每個記錄都附單位。2米30厘米絲帶比2米5厘米長，整米相同，就比較30厘米與5厘米。比較已量距離也用同樣方法。'),visual:{kind:'measurerecords',values:['A: 2 m 30 cm','B: 2 m 5 cm']}}],
 P('Measure and record two object lengths and two distances. Include units, identify endpoints and compare each pair. Use a ribbon with a centimetre remainder so you can record a mixed-unit length.','量並記錄兩件物件長度及兩段距離，附單位和兩端位置，再分別比較。選至少一條有厘米餘段的絲帶，記錄米與厘米。'),
 [read('ld-g1',3),read('ld-g2',4,'distance')],
 [read('ld-e1',2),read('ld-e2',5,'distance'),cmp('ld-e3',2,0,3,0)],
 [cmp('ld-n1',2,30,2,5),cmp('ld-n2',4,10,4,50,'distance'),cmp('ld-n3',3,20,3,20)],
 [cmp('ld-d1',2,90,3,5),cmp('ld-d2',5,8,5,80,'distance'),C('ld-d3','A straight distance is 4 m and the route around a table is 6 m. Which number records the straight distance?','直線距離4米，繞桌路線6米。哪個記錄直線距離？','4',[['4','4 m','4米'],['6','6 m','6米']],'Choose the agreed direct endpoints and straight line.','看指定兩端之間的直線。')]),
L('p2-metrescm',P('Record metres and centimetres','記錄米與厘米'),[1,3],[
 {text:P('A measured length can be written as 1 m 10 cm. Each metre gives 100 cm, so this is also 100 + 10 = 110 cm. Both records describe the same length.','量得長度可記1米10厘米，每米100厘米，所以也可記100＋10＝110厘米，兩種記錄是同一長度。'),visual:{kind:'metreparts',m:1,cm:10}},
 {text:P('For 2 m 5 cm, combine 100 + 100 + 5 = 205 cm. Do not join the digits to write 25 cm. With 3 m, there are no leftover centimetres: 300 cm.','2米5厘米是100＋100＋5＝205厘米，不要把數字接成25厘米。3米沒有餘下厘米，是300厘米。'),visual:{kind:'metreparts',m:2,cm:5}},
 {text:P('Choose units that suit the real length. Record whole m, cm, or m and cm when needed. Here we change m and cm into cm; decimal records and changing a cm amount back into mixed units come later.','按實際長度選合適單位，需要時記整米、厘米或米和厘米。這裏把米和厘米換成厘米，小數記錄及把厘米反換成複名數留待以後。')}],
 P('Choose one of your actual mixed-unit measurements. Use 100 cm for each metre and record the same length in centimetres. Explain how both labels refer to the same object or endpoints.','選一個自己實際量得的米和厘米記錄，每米當100厘米，把同一長度記成厘米，解釋兩個記錄是同一物件或兩端。'),
 [convert('mcm-g1',1,10),convert('mcm-g2',2,5)],
 [convert('mcm-e1',1,20),convert('mcm-e2',2,0),convert('mcm-e3',3,40)],
 [convert('mcm-n1',4,8),convert('mcm-n2',5,50),convert('mcm-n3',2,75)],
 [convert('mcm-d1',9,9),convert('mcm-d2',6,90),C('mcm-d3','Which record equals 3 m 5 cm?','哪個記錄等於3米5厘米？','305',[['305','305 cm','305厘米'],['35','35 cm','35厘米'],['350','350 cm','350厘米']],'Three whole metres make three hundreds of centimetres, then add five.','三整米是三個100厘米，再加5。')]),
L('p2-bodyruler',P('Measure a personal reference','量度個人參考長度'),[4],[
 {text:P('A step or an arm length can help you estimate. People take different-sized steps, so a step might be shorter than one metre.','一步的距離或手臂的長度，都可以用來估計。每個人的步幅不同，一步可能短過一米。')},
 {text:P('Look at the example. The two readings are 58 cm and 60 cm. Which number is halfway between them?','看看例子。兩次量度是 58 厘米和 60 厘米。哪個數在兩者中間？'),visual:{kind:'measurerecords',values:['Example only / 只是例子','58 cm','60 cm']}},
 {text:P('You can use an arm length instead of a step. If you take two measurements, check how close they are.','也可以用手臂的長度作參考。如果量了兩次，看看兩次的結果相差多少。')}],
 P('Use a real tool to measure the chosen reference twice. An adult notes endpoints, consistent position, readings, chosen approximation and support. Record actual results below; do not copy the example values.','用真正量具量所選參考兩次，成人記下兩端、姿勢一致、讀數、選定近似值及協助，在下面記實際結果，不要抄例子數值。'),
 [body('body-g1'),calibrate('body-g2')],
 [body('body-e1'),calibrate('body-e2'),variation('body-e3',58,60)],
 [variation('body-n1',72,74),C('body-n2','If a normal pace is uncomfortable, what can be used instead?','如正常步幅不舒服，可改用甚麼？','arm',[['arm','A comfortable measured arm reference','舒服而已量度的手臂參考'],['force','Force everyone to use the same pace','強迫人人用相同步幅']],'Choose an accessible reference and record support.','選適合自己的參考並記錄協助。'),C('body-n3','Your partner’s arm span is 120 cm. Must yours be 120 cm?','同伴臂展120厘米，你的必須也是120厘米嗎？','no',[['no','No; measure your own','不是，量自己的'],['yes','Yes; copy the partner','是，抄同伴的']],'Personal references vary.','個人參考各有不同。')],
 [variation('body-d1',80,95),C('body-d2','An adult held the tape and read the marks. What should the note say?','成人拿捲尺並讀刻度，筆記應怎樣記？','help',[['help','Describe that help and what the pupil did','記下協助及學生做了甚麼'],['independent','Claim the pupil measured independently','說學生獨立量度']],'Record actual actions and assistance.','記錄實際動作和協助。'),C('body-d3','Why keep the same arm position when estimating?','估計時為何要保持相同手臂姿勢？','consistent',[['consistent','So the reference length is used consistently','使參考長度保持一致'],['exact','So every estimate becomes exact','使每次估計都完全準確']],'A stable reference supports an approximation, not certainty.','穩定參考幫助近似估計，不保證完全準確。')],'calibrate'),
L('p2-metreestimate',P('Estimate first, then measure','先估計，再量度'),[4,2,3],[
 {text:P('Choose a new long object and straight distance. Before using tools, estimate with your measured body reference. Say how many reference lengths fit; record the estimate and unit.','選新的長物件和直線距離。未用量具前，用已量度的身體參考估計，說相當於多少個參考長度，記下估計及單位。')},
 {text:P('Example only: a reference of about 50 cm appears to fit four times, suggesting about 200 cm. This is an approximate judgement. Your own reference and target must be measured separately.','只是例子：約50厘米的參考看來可放四次，估計約200厘米。這是近似判斷，你自己的參考和目標要另行量度。'),visual:{kind:'measurerecords',values:['about 50 cm / 約50厘米','about 50 cm / 約50厘米','about 50 cm / 約50厘米','about 50 cm / 約50厘米']}},
 {text:P('Keep the original estimate. Measure the same target with a suitable real tool, record the result and explain a difference or improvement. The notebook never invents a measured length or awards an accuracy score.','保留首次估計，用合適真正量具量同一目標，記結果並解釋差異或改善方法。筆記不會虛構量度長度，也不設準確度分數。')}],
 P('Complete one object-length trial and one straight-distance trial with an adult. Record the reference and estimate first; then measure the same endpoints. Discuss repeat placement, posture and gaps. Use the activity sheet for further targets.','與成人完成一次物件長度及一次直線距離試驗，先記參考及估計，再量相同兩端，討論重複擺放、姿勢和空隙。更多目標可用工作紙記錄。'),
 [estimateFirst('est-g1'),estimateExample('est-g2',50,4)],
 [estimateFirst('est-e1'),estimateExample('est-e2',50,2),estimateExample('est-e3',100,3)],
 [estimateExample('est-n1',60,3),C('est-n2','The measured result differs from the first estimate. What should you keep?','量度結果與首次估計不同，應保留甚麼？','both',[['both','Both records and an explanation','兩個記錄及解釋'],['replace','Only the measured result, replacing the estimate','只留量度結果，取代估計']],'The first estimate helps you reflect on your reference and method.','首次估計有助反思參考和方法。'),estimateExample('est-n3',80,4)],
 [C('est-d1','A pupil estimates an object well. Does that alone show they can use a tape correctly?','學生把物件估得很接近，能否單憑這樣證明會正確用捲尺？','no',[['no','No; observe their tool use separately','不能，要另觀察量具使用'],['yes','Yes; a close estimate proves tool skill','能，接近估計證明量具技能']],'An estimate and an observed measurement are different evidence.','估計與觀察量度是不同證據。'),estimateExample('est-d2',75,4),C('est-d3','If you change the personal reference after a trial, should its original estimate record change?','完成試驗後改了個人參考，原來估計記錄應跟着改嗎？','keep',[['keep','Keep the original reference and estimate for that trial','保留該次原來參考和估計'],['change','Rewrite the old record to match the new reference','改寫舊記錄配合新參考']],'A record should preserve the method used at that time.','記錄要保留當時使用的方法。')],'estimate')
];
const check=[count('mtc-1',10),unit('mtc-2','playground straight distance','操場直線距離',20,'m'),tool('mtc-3',true),join('mtc-4'),read('mtc-5',3),read('mtc-6',5,'distance'),cmp('mtc-7',2,80,3,5,'distance'),convert('mtc-8',2,5),convert('mtc-9',4,30),body('mtc-10'),calibrate('mtc-11'),estimateFirst('mtc-12')];
const applications={
"met-n1":["35","A ribbon should be 1 m long. You have 65 cm. How many more centimetres do you need?","要一條長1米的絲帶，已有65厘米。還欠多少厘米？","Use centimetres for both lengths.","把兩個長度都用厘米表示。","1 m is 100 cm. 100 − 65 = 35 cm.","1米是100厘米，100 − 65 = 35厘米。"],
"met-n2":["20","Lay five equal strips end to end to make 1 m. How long is each strip in centimetres?","5條等長紙條首尾相接，全長1米。每條長多少厘米？","Try counting in tens to reach a metre in five equal steps.","試用整十數，每次加相同的數，分5次數到一米。","20, 40, 60, 80, 100 cm. Each strip is 20 cm long.","20、40、60、80、100厘米。每條長20厘米。"],
"met-n3":["10","A string is 1 m long. You cut off 40 cm and then 50 cm. How many centimetres remain?","一條繩長1米，先剪去40厘米，再剪去50厘米。餘下多少厘米？","Combine both cuts first.","先求兩次共剪去多少。","40 + 50 = 90 cm. 100 − 90 = 10 cm.","共剪去40 + 50 = 90厘米，餘下100 − 90 = 10厘米。"],
"met-d1":["5","Two 50 cm strips overlap by 5 cm. How many centimetres short of 1 m is the joined strip?","兩條50厘米長的紙條重疊5厘米接起來。接好後距離1米還差多少厘米？","Count the shared part once.","重疊部分只算一次。","50 + 50 − 5 = 95 cm. That is 5 cm short of 100 cm.","50 + 50 − 5 = 95厘米，距離100厘米還差5厘米。"],
"met-d2":["108","On a long tape, one end of a metre stick is at the 8 cm mark. At what centimetre mark is the other end towards the larger numbers?","米尺的一端對準長捲尺的8厘米刻度，另一端朝數字較大的方向。它對準多少厘米的刻度？","The start is past zero.","起點不在零刻度。","A metre spans 100 cm. The end is at 8 + 100 = 108 cm.","米尺長100厘米，終點在8 + 100 = 108厘米的刻度。"],
"met-d3":["4","Kai lays three 32 cm strips end to end and calls it a metre. How many centimetres short is he?","小佳把3條32厘米長的紙條首尾相接，說剛好一米。其實還差多少厘米？","Compare the three lengths together with 100 cm.","把三條的總長和100厘米比較。","32 + 32 + 32 = 96 cm. 100 − 96 = 4 cm.","32 + 32 + 32 = 96厘米，100 − 96 = 4厘米。"],
"ld-n1":["25","A red rope is 2 m 30 cm long. A blue rope is 2 m 5 cm long. How many centimetres longer is the red rope?","紅繩長2米30厘米，藍繩長2米5厘米。紅繩比藍繩長多少厘米？","The whole metres match.","兩條繩的整米部分相同。","Compare the extra lengths. 30 − 5 = 25 cm.","比較餘下的長度，30 − 5 = 25厘米。"],
"ld-n2":["40","The library is 4 m 10 cm from the gate. The bench is 4 m 50 cm from the gate. How much farther from the gate is the bench in centimetres?","圖書館距大門4米10厘米，長椅距大門4米50厘米。長椅比圖書館離大門遠多少厘米？","Compare the distances from the same starting point.","比較從同一起點量得的距離。","Both include 4 m. The difference is 50 − 10 = 40 cm.","兩者都有4米，相差50 − 10 = 40厘米。"],
"ld-n3":["15","A shelf is 1 m long. A row of books takes up 85 cm. How many centimetres of space remain?","書架長1米，一排書佔85厘米。還有多少厘米的空位？","Change the shelf length to centimetres.","把書架長度換算成厘米。","100 − 85 = 15 cm of space remain.","餘下100 − 85 = 15厘米。"],
"ld-d1":["15","Bo says 2 m 90 cm is longer than 3 m 5 cm because 90 is greater than 5. How many centimetres longer is the longer length than the shorter one?","小寶說90比5大，所以2米90厘米較3米5厘米長。兩個長度實際相差多少厘米？","Use the 3 m mark as a stopping point.","先算到3米還差多少。","From 2 m 90 cm to 3 m is 10 cm. Another 5 cm makes 15 cm, so 3 m 5 cm is longer.","2米90厘米距3米差10厘米，再加5厘米，共差15厘米。3米5厘米較長。"],
"ld-d2":["72","A runner takes a 5 m 80 cm route out and a 5 m 8 cm shortcut back. How many centimetres does the shortcut save on the return trip?","去程長5米80厘米，回程走捷徑，長5米8厘米。回程比去程少走多少厘米？","Check the place of the digit 8 in each length.","留意兩個長度中8的數位。","80 cm is eight tens of centimetres. 8 cm is eight ones. 80 − 8 = 72 cm.","80厘米是8個十厘米，8厘米是8個一厘米。80 − 8 = 72厘米。"],
"ld-d3":["4","Two doors are 4 m apart in a straight line. Walking around a table takes 6 m each way. How many extra metres do you walk going there and back around the table compared with going straight both ways?","兩門的直線距離是4米，繞桌走單程是6米。來回都繞桌走比來回都直走多走多少米？","Find the extra distance for one trip first.","先求單程多走的距離。","Each trip adds 6 − 4 = 2 m. Both trips add 2 + 2 = 4 m.","單程多走6 − 4 = 2米，來回多走2 + 2 = 4米。"],
"mcm-n1":["408","A banner measures 4 m 8 cm. Its label has space for centimetres only. What number goes on it?","橫額長4米8厘米，標籤只用厘米記錄。應填甚麼數？","Write the whole metres as hundreds of centimetres.","先把整米換算成幾百厘米。","400 + 8 = 408 cm.","4米是400厘米，400 + 8 = 408厘米。"],
"mcm-n2":["50","A tape measures 550 cm. Write this as 5 m and how many centimetres?","捲尺長550厘米，即5米零多少厘米？","Remove five whole metres.","先扣去5整米。","550 − 500 = 50 cm. The length is 5 m 50 cm.","550 − 500 = 50厘米，全長5米50厘米。"],
"mcm-n3":["325","A 2 m 75 cm rope is joined end to end with 50 cm of rope. What is the total length in centimetres?","把2米75厘米和50厘米的繩首尾相接，沒有重疊。全長多少厘米？","Convert the first rope before adding.","先把第一條繩的長度換算成厘米。","2 m 75 cm is 275 cm. 275 + 50 = 325 cm.","2米75厘米是275厘米，275 + 50 = 325厘米。"],
"mcm-d1":["81","Lam writes 990 cm for 9 m 9 cm. By how many centimetres is the record too long?","小林把9米9厘米寫成990厘米。記錄比實際長多少厘米？","Check whether the extra centimetres are ones or tens.","看看餘下的厘米是個位數還是兩位數。","9 m 9 cm is 909 cm. 990 − 909 = 81 cm.","9米9厘米是909厘米，990 − 909 = 81厘米。"],
"mcm-d2":["15","A cord was shortened by 25 cm. It is now 6 m 90 cm. Before cutting, it was 7 m and how many centimetres?","一條繩剪短25厘米後長6米90厘米。原長是7米零多少厘米？","Undo the cut and regroup each 100 cm as a metre.","把剪去的長度加回，每100厘米換成1米。","690 + 25 = 715 cm. That is 7 m 15 cm.","690 + 25 = 715厘米，即7米15厘米。"],
"mcm-d3":["95","Two strips together measure 4 m without overlap. One is 3 m 5 cm. What is the length of the other in centimetres?","兩條紙帶首尾相接，沒有重疊，全長4米。其中一條長3米5厘米，另一條長多少厘米？","Use the same unit for both lengths.","先統一長度單位。","4 m is 400 cm and 3 m 5 cm is 305 cm. 400 − 305 = 95 cm.","4米是400厘米，3米5厘米是305厘米。400 − 305 = 95厘米。"]
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(old=>{
  if(!applications[old.id])return old;
  const [answer,en,zh,h,z,f,g]=applications[old.id],reason=stage==='difficult';
  const visual=null;
  return {id:old.id+'-r2',type:'number',answer,visual,explain:true,prompt:P(en+(reason?' Explain your thinking.':''),zh+(reason?'說明理由。':'')),hint:P(h,z),solution:P(f,g)};
 });
}
const appliedTasks={
  "tools-n1": {
    "id": "tools-n1-r2",
    "type": "choice",
    "answer": "b",
    "prompt": [
      "You need to measure once around a round tin. Which tool can follow its edge in one go?",
      "要沿圓罐外圍量一圈，哪種量具能貼着罐身一次量完？"
    ],
    "hint": [
      "Think about the shape the tool must follow.",
      "想想量具要沿着甚麼形狀量度。"
    ],
    "solution": [
      "A flexible tape bends round the tin. Start at zero and read where the tape meets its start.",
      "軟尺能貼着罐身彎曲。由零刻度開始，繞一圈後讀出與起點重合的刻度。"
    ],
    "options": [
      [
        "a",
        [
          "Metre stick",
          "米尺"
        ]
      ],
      [
        "b",
        [
          "Flexible tape",
          "軟尺"
        ]
      ],
      [
        "c",
        [
          "Set square",
          "三角尺"
        ]
      ]
    ]
  },
  "tools-n2": {
    "id": "tools-n2-r2",
    "type": "number",
    "answer": "35",
    "prompt": [
      "A book starts at the zero mark on a tape. Its other end is halfway between 30 cm and 40 cm. How long is it in centimetres?",
      "書本一端對準捲尺的零刻度，另一端在30厘米和40厘米的正中間。書本長多少厘米？"
    ],
    "hint": [
      "How many centimetres separate the two marks?",
      "兩個刻度相距多少厘米？"
    ],
    "solution": [
      "The marks are 10 cm apart. Half of 10 is 5, so the length is 30 + 5 = 35 cm.",
      "兩個刻度相距10厘米，一半是5厘米，所以書長30＋5＝35厘米。"
    ]
  },
  "tools-n3": {
    "id": "tools-n3-r2",
    "type": "choice",
    "answer": "c",
    "prompt": [
      "A measuring wheel reads 8 m before you start. You want the final reading to show just the length of the path. What should you do at the start line?",
      "測距輪在出發前顯示8米。要讓終點的讀數剛好是小路的長度，在起點應怎樣做？"
    ],
    "hint": [
      "How far have you travelled along this path at the start?",
      "在起點時，你已沿這條小路走了多遠？"
    ],
    "solution": [
      "Reset to zero. Otherwise the wheel will include the earlier 8 m in the reading.",
      "先歸零，否則讀數會包括之前的8米。"
    ],
    "options": [
      [
        "a",
        [
          "Keep the 8 m",
          "保留8米"
        ]
      ],
      [
        "b",
        [
          "Set it to 1 m",
          "調至1米"
        ]
      ],
      [
        "c",
        [
          "Reset to 0 m",
          "調至0米"
        ]
      ]
    ]
  },
  "body-n1": {
    "id": "body-n1-r2",
    "type": "number",
    "answer": "20",
    "prompt": [
      "Yan places her hand span 3 times end to end with no gaps or overlaps. Together the spans measure 60 cm. Each span is the same. How many centimetres is one span?",
      "小欣張開手掌，從拇指尖到尾指尖的距離算一拃。相同的3拃首尾相接，共60厘米。每拃長多少厘米？"
    ],
    "hint": [
      "Split the total into three equal lengths.",
      "把總長度分成相等的三段。"
    ],
    "solution": [
      "20 + 20 + 20 = 60, so each hand span measures 20 cm.",
      "20＋20＋20＝60，所以每拃長20厘米。"
    ]
  },
  "body-n2": {
    "id": "body-n2-r2",
    "type": "choice",
    "answer": "a",
    "prompt": [
      "Bo measures his arm span twice with his arms stretched out. He gets 119 cm and 121 cm. Which length is closest to both readings?",
      "小寶張開雙臂量了兩次臂展，分別是119厘米和121厘米。哪個長度最接近這兩個讀數？"
    ],
    "hint": [
      "Compare each choice with both readings.",
      "把每個選項和兩個讀數比較。"
    ],
    "solution": [
      "120 cm is just 1 cm away from each reading. Bo can use about 120 cm as a guide.",
      "120厘米和兩個讀數都只相差1厘米。小寶可以用約120厘米作參考。"
    ],
    "options": [
      [
        "a",
        [
          "120 cm",
          "120厘米"
        ]
      ],
      [
        "b",
        [
          "110 cm",
          "110厘米"
        ]
      ],
      [
        "c",
        [
          "130 cm",
          "130厘米"
        ]
      ]
    ]
  },
  "body-n3": {
    "id": "body-n3-r2",
    "type": "number",
    "answer": "10",
    "prompt": [
      "Mei walks 4 equal steps over 200 cm. Ho walks 4 equal steps over 240 cm. How many centimetres longer is one of Ho’s steps than one of Mei’s?",
      "小美走4步共200厘米，小豪走4步共240厘米。每人的步幅各自保持不變。小豪每步比小美長多少厘米？"
    ],
    "hint": [
      "Find the extra distance over four steps.",
      "先找出走4步的距離相差多少。"
    ],
    "solution": [
      "The extra 40 cm is spread over 4 steps. 10 + 10 + 10 + 10 = 40, so each step is 10 cm longer.",
      "4步共相差40厘米。10＋10＋10＋10＝40，所以每步長10厘米。"
    ]
  },
  "est-n1": {
    "id": "est-n1-r2",
    "type": "number",
    "answer": "150",
    "prompt": [
      "A bench looks about as long as 3 of Kai’s steps. He uses 50 cm for each step. What is his estimate in centimetres?",
      "長椅看來約有小佳的3步長。他用每步50厘米來估計。估計長椅長多少厘米？"
    ],
    "hint": [
      "Use the same length for each step.",
      "每步都用相同的長度來估計。"
    ],
    "solution": [
      "50 + 50 + 50 = 150. His estimate is 150 cm. A tape can check the actual length.",
      "50＋50＋50＝150。估計長150厘米，可用捲尺量度實際長度。"
    ]
  },
  "est-n2": {
    "id": "est-n2-r2",
    "type": "number",
    "answer": "15",
    "prompt": [
      "A shelf was estimated to be 1 m long. It measures 85 cm. By how many centimetres was the estimate too long?",
      "估計書架長1米，實際量得85厘米。估計比實際長多少厘米？"
    ],
    "hint": [
      "Express both lengths in centimetres.",
      "把兩個長度都用厘米表示。"
    ],
    "solution": [
      "1 m is 100 cm. The estimate was 100 − 85 = 15 cm too long.",
      "1米＝100厘米，估計比實際長100－85＝15厘米。"
    ]
  },
  "est-n3": {
    "id": "est-n3-r2",
    "type": "choice",
    "answer": "b",
    "prompt": [
      "A mat looks a little longer than two 1 m rulers laid end to end, but shorter than three. Which estimate fits?",
      "地墊看來比兩把首尾相接的米尺長一點，但比三把短。哪個估計合理？"
    ],
    "hint": [
      "Find the shortest and longest limits in centimetres.",
      "用厘米找出兩把和三把米尺的總長度。"
    ],
    "solution": [
      "Two rulers cover 200 cm and three cover 300 cm. Only 215 cm lies between them.",
      "兩把米尺共長200厘米，三把共長300厘米。只有215厘米在兩者之間。"
    ],
    "options": [
      [
        "a",
        [
          "185 cm",
          "185厘米"
        ]
      ],
      [
        "b",
        [
          "215 cm",
          "215厘米"
        ]
      ],
      [
        "c",
        [
          "315 cm",
          "315厘米"
        ]
      ]
    ]
  },
  "body-d1": {
    "id": "body-d1-r2",
    "answer": "15",
    "type": "number",
    "hint": [
      "Compare Bo’s estimate with his measurement.",
      "比較小寶的估計和實量結果。"
    ],
    "prompt": [
      "Yan’s arm span is 90 cm. Bo assumes his own is the same, but a tape shows 105 cm. By how many centimetres did he underestimate his span? Explain why they need separate records.",
      "欣欣的臂展長90厘米。小寶以為自己的也一樣，實量卻是105厘米。他少估了多少厘米？解釋為何兩人要分開記錄。"
    ],
    "solution": [
      "105 − 90 = 15 cm. Arm spans vary, so each pupil should use their own measured length.",
      "105－90＝15厘米。各人的臂展可以不同，應用自己實量的長度。"
    ],
    "explain": true
  },
  "body-d2": {
    "id": "body-d2-r2",
    "answer": "10",
    "type": "number",
    "hint": [
      "Check the starting mark and arm position.",
      "留意起點刻度和手臂姿勢。"
    ],
    "prompt": [
      "Two records of the same arm span say 95 cm and 85 cm. How many centimetres apart are they? Explain why you would measure again before using either value.",
      "同一人的臂展記錄是95厘米和85厘米。兩次相差多少厘米？解釋為何選用前應再量一次。"
    ],
    "solution": [
      "95 − 85 = 10 cm. The readings disagree. Keep the arms in the same position and start at zero to check.",
      "95－85＝10厘米。讀數不一致，應保持相同姿勢並由零刻度重新量度。"
    ],
    "explain": true
  },
  "body-d3": {
    "id": "body-d3-r2",
    "answer": "30",
    "type": "number",
    "hint": [
      "Find the extra length for each step.",
      "想想每步多算了多少。"
    ],
    "prompt": [
      "Kai uses three of his own steps to estimate a path. His step is about 50 cm but he uses his friend’s 60 cm instead. By about how many centimetres is his estimate too long? Explain.",
      "小佳用自己的3步估計小徑長度。他每步約50厘米，卻用了朋友每步60厘米來算。估計長度多了約多少厘米？說明理由。"
    ],
    "solution": [
      "Each step adds an extra 60 − 50 = 10 cm. Over 3 steps this is about 30 cm too much.",
      "每步多算60－50＝10厘米，3步共多算約30厘米。"
    ],
    "explain": true
  },
  "tools-d1": {
    "id": "tools-d1-r2",
    "answer": "76",
    "type": "number",
    "hint": [
      "Was the first end at zero?",
      "起點在零刻度嗎？"
    ],
    "prompt": [
      "The ends of a ribbon line up with 12 cm and 88 cm on a tape. Lee says it is 88 cm long. What is its length in centimetres? Explain.",
      "絲帶兩端對準捲尺的12厘米和88厘米刻度。小莉說絲帶長88厘米。實際長多少厘米？說明理由。"
    ],
    "solution": [
      "The first 12 cm are outside the ribbon. Its length is 88 − 12 = 76 cm.",
      "開頭12厘米不屬於絲帶，長度是88－12＝76厘米。"
    ],
    "explain": true
  },
  "tools-d2": {
    "id": "tools-d2-r2",
    "answer": "205",
    "type": "number",
    "hint": [
      "Is the gap part of the line?",
      "空隙是否直線的一部分？"
    ],
    "prompt": [
      "A pupil lays a metre ruler twice along a line. There is a 5 cm gap between the two positions. How many centimetres does the line cover from the first start to the last end? Explain.",
      "同學沿直線擺放米尺兩次，兩次擺放的位置之間有5厘米空隙。從第一次的起點到第二次的終點共長多少厘米？說明理由。"
    ],
    "solution": [
      "The two ruler lengths cover 200 cm. Include the unmeasured gap to get 200 + 5 = 205 cm.",
      "兩次米尺共量了200厘米，還要加上漏量的5厘米，合共205厘米。"
    ],
    "explain": true
  },
  "tools-d3": {
    "id": "tools-d3-r2",
    "answer": "190",
    "type": "number",
    "hint": [
      "How often is the overlap counted if you add the two lengths?",
      "直接把兩把尺的長度相加，重疊部分算了多少次？"
    ],
    "prompt": [
      "Two metre rulers overlap by 10 cm along a straight line. What length in centimetres do they cover together? Explain.",
      "兩把米尺沿直線擺放，重疊10厘米。合共覆蓋多少厘米？說明理由。"
    ],
    "solution": [
      "100 + 100 counts the overlap twice. Remove one copy to get 200 − 10 = 190 cm.",
      "100＋100把重疊部分算了兩次，減去多算的一次，200－10＝190厘米。"
    ],
    "explain": true
  },
  "est-d1": {
    "id": "est-d1-r2",
    "answer": "20",
    "type": "number",
    "hint": [
      "Find the estimate before comparing.",
      "先求估計長度再比較。"
    ],
    "prompt": [
      "A shelf looks about 3 arm spans long. Each span is about 60 cm. A tape shows 200 cm. By how many centimetres was the estimate too short? Explain.",
      "架子看來約有3個臂展長，每個臂展約60厘米。用捲尺量得200厘米。估計短了多少厘米？說明理由。"
    ],
    "solution": [
      "3 × 60 = 180 cm. The measurement is 200 − 180 = 20 cm longer.",
      "估計是3 × 60＝180厘米，實量多了200－180＝20厘米。"
    ],
    "explain": true
  },
  "est-d2": {
    "id": "est-d2-r2",
    "answer": "4",
    "type": "number",
    "hint": [
      "Use the same unit for both lengths.",
      "兩個長度要用相同單位。"
    ],
    "prompt": [
      "A 75 cm reference is used to estimate a 3 m wall. Mei says three such lengths are enough. How many are actually needed? Explain.",
      "用75厘米長的物件估計一幅3米長的牆。美美說3個就夠。實際要多少個才剛好？說明理由。"
    ],
    "solution": [
      "3 m is 300 cm. Three lengths reach only 225 cm. One more reaches 300 cm, so 4 are needed.",
      "3米是300厘米。3個只有225厘米，再加75厘米才有300厘米，所以要4個。"
    ],
    "explain": true
  },
  "est-d3": {
    "id": "est-d3-r2",
    "answer": "5",
    "type": "number",
    "hint": [
      "Check each estimate against the measured length.",
      "分別比較兩個估計和實量長度。"
    ],
    "prompt": [
      "A table measures 155 cm. Yan estimates 150 cm and Ho estimates 170 cm. How many centimetres off is the closer estimate? Explain.",
      "桌長實量155厘米。欣欣估計150厘米，小豪估計170厘米。較接近的估計相差多少厘米？說明理由。"
    ],
    "solution": [
      "Yan is 5 cm short and Ho is 15 cm over. The smaller difference is 5 cm.",
      "欣欣少估5厘米，小豪多估15厘米。較小的差是5厘米。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(q=>appliedTasks[q.id]||q);
}
const D={path:'metres',storageKey:'mathquiz-p2-metres-v1',code:'2M1',title:P('Metres, lengths and distances','米、長度與距離'),checkTitle:P('Metres ideas sample check','米的概念抽樣小測'),intro:P('Build a real metre, choose tools, measure objects and distances, then calibrate a personal reference and estimate. Screen examples and this check do not certify real measuring skill. Use the separate notebook for actual readings.','製作真正一米、選量具、量物件及距離，再校準個人參考並估計。屏幕例子和小測不證明實際量度技能，實際讀數用獨立筆記記錄。'),activity:'activities/p2-length-distance-iii.html',levels:['easy','normal','difficult'],lessons,check,checkRevisits:[0,0,1,1,2,2,2,3,3,4,4,5],all:[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check]};root.MathQuizP2Metres=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
