((root)=>{'use strict';const P=(en,zh)=>[en,zh],levels=['easy','normal','difficult'],yn=[['yes',P('Yes','是')],['no',P('No','否')]],opts=(...xs)=>xs.map(([v,en,zh])=>[v,P(en,zh)]),time=n=>`${Math.floor(n/60)%12||12}:${String(n%60).padStart(2,'0')}`;
const choice=(id,prompt,answer,options,hint,visual)=>({id,type:'choice',prompt,answer,options,hint,visual,explain:true});
const clock=(id,h,m,digital=false)=>({id,type:'parts',clockTime:true,labels:[P('Hour (1–12)','時（1至12）'),P('Minute (0–59)','分（0至59）')],limits:[12,59],prompt:digital?P('Read the digital clock. Write its hour and minute separately.','讀電子鐘，分別填時和分。'):P('Read this clock to the nearest minute.','讀出這個鐘的時刻，準確至分。'),answer:h+','+m,hint:P('The long hand shows minutes. The short hand moves between hour numbers: use the hour it has already passed. On a digital clock, read the digits before and after the colon.','長針表示分，短針在時數之間移動，要讀它已經經過的時數。電子鐘分別讀冒號前後的數字。'),visual:{kind:digital?'timedigital':'timeclock',h,m},explain:true});
const compare=(id,a,b,later=false,analogue=false)=>choice(id,P('These clocks show times in the same morning. Which is '+(later?'later':'earlier')+'?','這些鐘顯示同一早上的時刻，哪個較'+(later?'遲':'早')+'？'),a===b?'equal':(later?a>b:a<b)?'a':'b',opts(['a','A','A'],['b','B','B'],['equal','The same time','相同時刻']),P('Compare hours first, then minutes. A larger minute value does not make a time later if its hour is earlier.','先比較時，再比較分。如時數較早，分數較大也不代表較遲。'),{kind:'timepair',a,b,analogue});
const digital=(id,mode,a,b,later=false,analogue=false)=>mode==='read'?clock(id,Math.floor(a/60),a%60,true):compare(id,a,b,later,analogue);
const measure=(id,a,b,difference=false)=>difference?{id,type:'number',prompt:P('Reported activity A took '+a+' min and B took '+b+' min. How many minutes longer did the longer activity take?','所記活動A用了'+a+'分鐘，B用了'+b+'分鐘，較長的活動多用了多少分鐘？'),answer:String(Math.abs(a-b)),hint:P('Compare the reported intervals, then find their difference. These are example records, not measurements you have made.','比較所記時距，再求相差。這些是例子紀錄，不是你已做的量度。'),visual:{kind:'timerecords',a,b},explain:true}:choice(id,P('Compare these example measured intervals. Which activity took longer?','比較這些量度紀錄例子，哪項活動時間較長？'),a===b?'equal':a>b?'a':'b',opts(['a','Activity A','活動A'],['b','Activity B','活動B'],['equal','Equal time','時間相等']),P('Both records use minutes. Compare the intervals, not the activity names or your screen speed.','兩個紀錄都用分鐘，比較時距，不按活動名稱或你的螢幕速度判斷。'),{kind:'timerecords',a,b});
const finish=(id,start,duration)=>({...clock(id,Math.floor((start+duration)/60)%12||12,(start+duration)%60),prompt:P('An activity starts at '+time(start)+' and lasts '+duration+' min. What time does it finish? Stay within the same part of the day.','活動在'+time(start)+'開始，持續'+duration+'分鐘，何時結束？時刻在同一日的同一上午或下午。'),hint:P('Count forward by the duration. You may first count to the next hour, then add the remaining minutes. Sixty minutes make one hour.','按時距向前數，可先數至下一整點，再加餘下分鐘。60分鐘等於1小時。'),visual:{kind:'timestart',start,duration},start,duration});
const elapsed=(id,start,duration)=>({id,type:'number',prompt:P('An activity starts at '+time(start)+' and finishes at '+time(start+duration)+'. How many minutes does it last? Both times are in the same part of one day.','活動由'+time(start)+'開始，到'+time(start+duration)+'結束，持續多少分鐘？兩時刻在同一日的同一上午或下午。'),answer:String(duration),hint:P('Count forward from start to finish. If an hour changes, count to the next hour first. Do not subtract the minute digits alone.','從開始向前數至結束。如跨整點，先數至下一整點。不要只把分的數字相減。'),visual:{kind:'timepair',a:start,b:start+duration,analogue:true,roles:true},start,duration,explain:true});
const idea=(id,prompt,answer,options)=>choice(id,prompt,answer,options,P('Try it with a real clock or stopwatch. Use the model to explain minute steps; its button presses are not real elapsed time.','用真正鐘或秒錶試。模型用來解釋分鐘步進，按鈕次數不是真正經過的時間。'));
const ideas=[
 [P('How many minutes make one hour?','多少分鐘等於1小時？'),'60',opts(['60','60 minutes','60分鐘'],['12','12 minutes','12分鐘'],['100','100 minutes','100分鐘'])],
 [P('On a clock, the long hand moves one small tick forward. How much time is that?','鐘的長針向前移一小格，是多少時間？'),'1',opts(['1','1 minute','1分鐘'],['5','5 minutes','5分鐘'])],
 [P('How many minutes are five small clock ticks?','鐘面五小格是多少分鐘？'),'5',opts(['5','5 minutes','5分鐘'],['25','25 minutes','25分鐘'])],
 [P('The long hand completes one full round. How much time has passed?','長針走完整個鐘面一圈，經過多少時間？'),'60',opts(['60','60 minutes','60分鐘'],['1','1 minute','1分鐘'])],
 [P('Half an hour is how many minutes?','半小時是多少分鐘？'),'30',opts(['30','30 minutes','30分鐘'],['50','50 minutes','50分鐘'])],
 [P('There are twelve groups of five minute ticks. What do they make?','十二組、每組五分鐘的刻度，共是多少？'),'hour',opts(['hour','One hour','1小時'],['minute','One minute','1分鐘'])],
 [P('When the long hand moves through minutes, does the short hand move gradually too?','長針逐分移動，短針也逐漸移動嗎？'),'yes',yn],
 [P('Which helps you experience one minute?','哪方法可幫你體驗1分鐘？'),'real',opts(['real','An adult times a real one-minute activity','成人為真實活動計時1分鐘'],['click','Click a model button as fast as possible','盡快按模型按鈕'])],
 [P('You press “advance 1 minute” on a model. Has one real minute necessarily passed?','在模型按「前進1分鐘」，是否必定真正經過1分鐘？'),'no',yn],
 [P('Which tool can measure how long an activity lasts?','哪工具可量活動持續多久？'),'stopwatch',opts(['stopwatch','A stopwatch','秒錶'],['calendar','A month calendar alone','單靠月曆'])],
 [P('Two children do different safe activities for exactly one minute. Are the intervals equal?','兩名學生各做不同的安全活動，剛好1分鐘，時距相等嗎？'),'yes',yn]
];
const sets=(prefix,make,rows)=>({together:rows.slice(0,2).map((r,i)=>make(prefix+'-g'+(i+1),...r)),practice:Object.fromEntries(levels.map((s,k)=>[s,rows.slice(2+k*3,5+k*3).map((r,i)=>make(prefix+'-'+s[0]+(i+1),...r))]))});
const lessons=[
{id:'p2-oneminute',title:P('Experience a minute','體驗1分鐘'),objective:[2],teach:[
 {text:P('A minute is a unit of time. Watch the second hand. One full turn takes one minute.','分鐘是時間單位。看看秒針。秒針走一圈，就是一分鐘。'),visual:{kind:'timeclock',h:3,m:0,showDigital:true}},
 {text:P('Each small tick is one minute. Count five ticks between neighbouring hour numbers. There are sixty minute ticks around the face: 60 minutes make 1 hour.','每小格是1分鐘，相鄰時數之間有五小格。鐘面一圈有60分鐘刻度，60分鐘等於1小時。'),visual:{kind:'timewalk',start:180,elapsed:0}},
 {text:P('The minute hand goes all the way round in one hour; the hour hand moves to the next hour. Half an hour is 30 minutes. Model buttons advance shown time instantly; they are not a real timer.','分針1小時走一圈，時針到下一時數；半小時是30分鐘。模型按鈕即時推進顯示時刻，不是真正計時器。'),visual:{kind:'timeclock',h:3,m:30,showDigital:true}}],practical:P('Experience one minute in two safe activities with adult start/stop signals. Use a real clock or stopwatch, not this model. Describe the same interval feeling different. Record what happened and any help.','在成人開始／停止訊號下，用真正鐘或秒錶體驗兩種安全活動各1分鐘，不用此模型計時。描述相同時距感覺有何不同，記錄經過及協助。'),...sets('mi',idea,ideas)},
{id:'p2-readminutes',title:P('Read every minute on a clock','讀鐘面每一分鐘'),objective:[1],teach:[
 {text:P('Read the short hour hand first: it has passed 3. For the long minute hand, count five at the 1, then two more ticks. It is 3:07.','先看短時針，已過3；長分針在1是五分，再數兩小格，所以是3時07分。'),visual:{kind:'timeclock',h:3,m:7,showDigital:true}},
 {text:P('At 8:42 the short hand is between 8 and 9. It has not reached 9. Count eight groups of five and two more ticks for the minutes.','8時42分的短針在8與9之間，尚未到9。分針數八組五分，再加兩小格。'),visual:{kind:'timeclock',h:8,m:42,showDigital:true}},
 {text:P('At 11:58 the short hand is nearly at 12, but the hour is still 11. After two more minutes it is 12:00. At 12:01 it has just passed 12. No hand drawing is required.','11時58分的短針接近12，但仍是11時；再過兩分鐘是12時00分，12時01分則剛過12。不要求畫鐘針。'),visual:{kind:'timepair',a:718,b:721,analogue:true,showDigital:true}}],practical:P('Read real or movable clocks at several times, including a few minutes before and after an hour. Say how the short hand decides the hour. Adult notes distinguish independent reading from prompts.','讀實物或可調鐘的不同時刻，包括整點前後數分鐘，說明如何用短針判斷時數。成人分別記錄獨立讀出及提示。'),...sets('mr',clock,[[3,7],[8,42],[2,5],[4,12],[7,30],[9,46],[11,58],[12,1],[5,59],[12,0],[1,3]])},
{id:'p2-digitaltime',title:P('Digital clocks, earlier and later','電子鐘、較早與較遲'),objective:[1],teach:[
 {text:P('On a digital clock, read the hour before the colon and the minute after it. 09:06 is read as nine oh six: the hour is 9 and the minute is 6. The zero keeps two minute digits.','電子鐘冒號前是時，後是分。09:06表示9時6分，零用來保留兩位分數。'),visual:{kind:'timedigital',h:9,m:6,padded:true}},
 {text:P('In the same morning, 9:06 is earlier than 9:16. The hours match, so compare minutes. 9:11 lies between them.','同一早上，9時06分比9時16分早。時數相同，便比較分，9時11分在兩者之間。'),visual:{kind:'timepair',a:546,b:556}},
 {text:P('9:45 is earlier than 10:05 in the same morning. Compare the hour first. Forty-five is larger than five, but that does not make 9:45 later.','同一早上9時45分比10時05分早。先比較時，雖然45比5大，9時45分也不是較遲。'),visual:{kind:'timepair',a:585,b:605}}],practical:P('Read three real digital displays or adult-prepared cards. Put same-morning times in order and explain earlier/later. Match one to a movable analogue clock; hand drawing is not required.','讀三個真電子顯示或成人準備的卡，把同一早上的時刻排序，解釋早遲，再與可調指針鐘配對，不要求畫鐘針。'),...sets('md',digital,[['read',546],['compare',546,556],['read',427],['read',608],['compare',495,505],['read',599],['compare',585,605,true],['compare',515,515],['read',660],['compare',658,642,false,true],['compare',565,572,true,true]])},
{id:'p2-measureminutes',title:P('Measure and compare minutes','量度及比較分鐘'),objective:[3],notebook:'timing',teach:[
 {text:P('Look at the start time and the stop time. Count how many minutes passed between them.','看看開始和結束的時間。數一數中間過了多少分鐘。'),visual:{kind:'timerecords',a:2,b:3}},
 {text:P('These are example records: A took 2 min and B took 3 min. B took longer. Enter your own two real measurements below; do not copy these numbers as if you measured them.','這些是例子：A用了2分鐘，B用了3分鐘，所以B較久。下面填你自己兩次實際量度，不要把例子數字當作已量結果。'),visual:{kind:'timerecords',a:2,b:3}},
 {text:P('Compare intervals in the same unit. Equal measured minutes mean equal durations, even if the activities feel different. If you miss the signal, repeat; do not invent or round a result to fit.','用相同單位比較。量得分鐘相同，時距就相同，即使感覺不同。如錯過訊號便重做，不要捏造或湊整讀數。'),visual:{kind:'timerecords',a:4,b:4}}],practical:P('Adult privately chooses two whole-minute durations from 1–60 and gives accurate start/stop signals. Pupil operates/reads a real clock or stopwatch and records activity, tool, result and help in the notebook. Repeat missed signals. Adult notes actual observation separately; reported entries are not certification.','成人私下選兩個1至60的整分鐘時距，準確給開始及停止訊號。學生操作／讀真正鐘或秒錶，在筆記記活動、工具、結果及協助。錯過訊號便重做。成人另記實際觀察，自報紀錄不是認證。'),...sets('mm',measure,[[2,3],[4,4],[5,8],[12,7],[6,6],[15,20,true],[30,10],[25,25],[59,60,true],[60,45],[18,23,true]])},
{id:'p2-finishingtime',title:P('Find the finishing time','找結束時刻'),objective:[4],teach:[
 {text:P('Start at 3:20. An activity lasts 15 minutes. Count 15 minutes forward to 3:35. A time names a point on the clock; a duration tells how long.','3時20分開始，活動持續15分鐘，向前數15分鐘至3時35分。時刻是鐘上的一點，時距表示多久。'),visual:{kind:'timetimeline',start:200,duration:15}},
 {text:P('From 3:50, a 20-minute activity reaches 4:10. First use 10 minutes to reach 4:00, then the remaining 10. Do not write 3:70.','3時50分開始，20分鐘後是4時10分。先用10分鐘到4時00分，再用餘下10分鐘，不寫3時70分。'),visual:{kind:'timetimeline',start:230,duration:20}},
 {text:P('Explore different minute jumps. Sixty minutes advances the hour by one and keeps the minute reading the same. Work with intervals up to 60 minutes.','試不同的分鐘步進。60分鐘令時數前進1，分數相同。使用不超過60分鐘的時距。'),visual:{kind:'timewalk',start:230,elapsed:0}}],practical:P('Use a movable clock and a real planned activity. Say the start and whole-minute duration (up to 60), predict the finish, then explain by counting forward. Keep reasoning separate from actual timing observations.','用可調鐘及真實活動，說出開始時刻和整分鐘時距（不超過60），預測結束，再向前數解釋。推理與實際計時觀察分開記。'),...sets('mf',finish,[[200,15],[230,20],[125,10],[310,20],[440,5],[295,15],[485,35],[615,45],[135,60],[590,11],[650,10]])},
{id:'p2-elapsedminutes',title:P('Find how many minutes passed','找經過多少分鐘'),objective:[4],teach:[
 {text:P('From 4:05 to 4:25, count 20 minutes forward. The activity lasted 20 min. The answer is a duration, not another clock time.','由4時05分至4時25分，向前數20分鐘，活動持續20分鐘。答案是時距，不是另一時刻。'),visual:{kind:'timetimeline',start:245,duration:20}},
 {text:P('From 4:35 to 5:10: 25 minutes to 5:00 and 10 more make 35 minutes. Subtracting 35 from 10 alone would ignore the change of hour.','由4時35分至5時10分：到5時00分是25分鐘，再加10，共35分鐘。只用10減35會忽略跨整點。'),visual:{kind:'timetimeline',start:275,duration:35}},
 {text:P('From 2:15 to 3:15 is 60 minutes, not zero. Check by counting a full round of minute steps. All intervals here stay within 60 minutes; finding a missing starting time comes later.','2時15分至3時15分是60分鐘，不是零。數完整圈分鐘步進檢查。這裏時距都不超過60分鐘，找未知開始時刻留待日後。'),visual:{kind:'timetimeline',start:135,duration:60}}],practical:P('Set start and finish clocks for an interval of 1–60 minutes in the same morning or afternoon. Count forward, explain any bridge through an hour, and check using the movable clock. Say whether your answer is a time or a duration.','在同一上午或下午設定相距1至60分鐘的開始及結束鐘，向前數，解釋如何跨整點，再用可調鐘檢查，說明答案是時刻還是時距。'),...sets('me',elapsed,[[245,20],[275,35],[185,10],[420,25],[550,5],[350,20],[495,45],[610,50],[135,60],[599,1],[465,55]])}
];
const check=[idea('mt-1',...ideas[0]),idea('mt-2',...ideas[8]),clock('mt-3',11,58),clock('mt-4',12,1),clock('mt-5',9,6,true),compare('mt-6',585,605,true),measure('mt-7',12,17),measure('mt-8',60,45,true),finish('mt-9',230,20),finish('mt-10',135,60),elapsed('mt-11',275,35),elapsed('mt-12',599,1)];
const applications={"mr-n1":{"id":"mr-n1-r2","type":"number","prompt":["The clock shows when you arrive. Class starts at 10 o’clock. How many minutes can you wait?","鐘面顯示你到達的時刻。10時正上課，還有多少分鐘？"],"answer":"14","hint":["Count the minute marks up to 12.","數到12還有多少小格。"],"solution":["It is 9:46. From 46 minutes to 60 minutes is 14 minutes.","現在是9時46分。由46分到60分，相差14分鐘。"],"explain":true},"mr-n2":{"id":"mr-n2-r2","type":"parts","prompt":["The bell rings 5 minutes after the time shown. At what time does it ring?","圖中時刻再過5分鐘便響鐘。幾時幾分響鐘？"],"answer":"12,3","hint":["Watch what happens when the long hand passes 12.","留意長針經過12時，時數怎樣改變。"],"solution":["It is 11:58. Two minutes take us to 12:00 and 3 more to 12:03.","現在是11時58分。2分鐘後是12時正，再過3分鐘是12時03分。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"mr-n3":{"id":"mr-n3-r2","type":"number","prompt":["Lunch began at 12 o’clock. How many minutes have passed by the time shown?","午餐在12時正開始。到了圖中的時刻，過了多少分鐘？"],"answer":"1","hint":["Count the small marks after 12.","數長針走過12後的小格。"],"solution":["The long hand is one small mark past 12. It is 12:01, so 1 minute has passed.","長針過了12一小格。現在是12時01分，所以過了1分鐘。"],"explain":true},"mr-d1":{"id":"mr-d1-r2","type":"number","prompt":["Wing says it is already 6 o’clock because the short hand nearly touches 6. How many minutes early is he? Explain.","榮看見短針快到6，便說已是6時正。他早了多少分鐘？解釋原因。"],"answer":"1","hint":["Where must the long hand be at 6 o’clock?","6時正時長針應指向哪裏？"],"solution":["The long hand is one mark before 12. It is 5:59, still 1 minute before 6:00.","長針差一小格才到12。現在是5時59分，還差1分鐘才到6時正。"],"explain":true},"mr-d2":{"id":"mr-d2-r2","type":"parts","prompt":["The clock shows noon. A bus left 5 minutes ago. When did it leave? Explain which hour to use.","鐘面顯示正午。巴士在5分鐘前開出。幾時幾分開車？解釋時數怎樣定。"],"answer":"11,55","hint":["Move the long hand back five marks. Which hour has just ended?","把長針往回移5小格。剛過去的是哪一個小時？"],"solution":["Five minutes before 12:00 is 11:55. The short hand was just before 12.","12時正往回數5分鐘是11時55分。當時短針還未到12。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"mr-d3":{"id":"mr-d3-r2","type":"parts","prompt":["The clock is 4 minutes fast. What is the real time? Explain why the hour changes.","這個鐘快了4分鐘。實際是幾時幾分？解釋為何時數改變。"],"answer":"12,59","hint":["A fast clock shows a later time. Move back.","鐘快了，顯示的時刻較遲，要往回數。"],"solution":["It shows 1:03. Back 3 minutes gives 1:00, then 1 more gives 12:59.","鐘面是1時03分。退3分鐘到1時正，再退1分鐘就是12時59分。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"md-n1":{"id":"md-n1-r2","type":"number","prompt":["A show starts at 10:00. How many minutes after the digital time shown is that?","表演在10時正開始，比圖中電子鐘的時刻遲多少分鐘？"],"answer":"1","hint":["Look at the minutes left in this hour.","看看這個小時還剩多少分鐘。"],"solution":["9:59 is one minute before 10:00. The wait is 1 minute.","9時59分到10時正，還有1分鐘。"],"explain":true},"md-n2":{"id":"md-n2-r2","type":"number","prompt":["Two buses leave this morning at times A and B. How many minutes apart are they?","兩班巴士在今早圖中A和B的時刻開出。兩班相隔多少分鐘？"],"answer":"20","hint":["Count to the next whole hour, then count on.","先數到下一個整點，再繼續數。"],"solution":["9:45 to 10:00 is 15 minutes. Add 5 minutes to 10:05 for a total of 20 minutes.","9時45分到10時正是15分鐘，再到10時05分多5分鐘，共20分鐘。"],"explain":true},"md-n3":{"id":"md-n3-r2","type":"parts","prompt":["Both clocks show the same morning time. A lesson starts 10 minutes later. At what time does it start?","兩個鐘顯示今早同一時刻。10分鐘後上課，幾時幾分開始？"],"answer":"8,45","hint":["Use just one of the two clocks.","只需用其中一個鐘。"],"solution":["Both show 8:35. Add 10 minutes once to reach 8:45.","兩個鐘都顯示8時35分。只加一次10分鐘，得8時45分。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"md-d1":{"id":"md-d1-r2","type":"parts","prompt":["A digital clock is 10 minutes fast. Yan adds 10 minutes to its display. Find the real time and explain her mistake.","電子鐘快了10分鐘。欣把顯示的時刻加10分鐘。求實際時刻，解釋她的錯誤。"],"answer":"10,50","hint":["Is the real time earlier or later than the display?","實際時刻比顯示的早還是遲？"],"solution":["It shows 11:00 too soon. Count back 10 minutes to 10:50. Adding would make it later still.","電子鐘提早顯示11時正。往回數10分鐘是10時50分，加10分鐘反而更遲。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"md-d2":{"id":"md-d2-r2","type":"number","prompt":["A and B show times this morning. Yan thinks B is later because its long hand is closer to 6. Find the gap in minutes and explain which clock shows the later time.","A和B顯示今早的時刻。欣認為B較遲，因為它的長針較接近6。兩個時刻相隔多少分鐘？說明哪個較遲。"],"answer":"16","hint":["Read both hour hands before comparing minutes.","先讀兩個鐘的時數，再比較分鐘。"],"solution":["A shows 10:58 and B shows 10:42. A is later by 58 − 42 = 16 minutes.","A是10時58分，B是10時42分。A較遲，相差58 − 42 = 16分鐘。"],"explain":true},"md-d3":{"id":"md-d3-r2","type":"number","prompt":["Clock A shows when you start a 10-minute walk. Clock B shows when the bus leaves that morning. How many minutes late will you arrive? Explain.","鐘A顯示你開始步行的時刻，走到車站要10分鐘。鐘B顯示今早巴士開出的時刻。你會遲到多少分鐘？解釋原因。"],"answer":"3","hint":["Find the time you reach the stop first.","先求到達車站的時刻。"],"solution":["9:25 plus 10 minutes is 9:35. The bus leaves at 9:32, so you are 3 minutes late.","9時25分起走10分鐘，9時35分到達。巴士9時32分開出，所以遲了3分鐘。"],"explain":true},"mm-n1":{"id":"mm-n1-r2","type":"number","prompt":["Do A and then B without a break. How many minutes do they take together?","先做A再做B，中間不停頓，共需多少分鐘？"],"answer":"35","hint":["Count both intervals.","兩段時間都要計算。"],"solution":["15 + 20 = 35 minutes.","15 + 20 = 35分鐘。"],"explain":true},"mm-n2":{"id":"mm-n2-r2","type":"number","prompt":["How many extra minutes would B need to last as long as A?","活動B要多用多少分鐘才跟A一樣長？"],"answer":"20","hint":["Count up from B to A.","由B的分鐘數數到A的分鐘數。"],"solution":["A takes 30 minutes and B takes 10. Add 30 − 10 = 20 minutes to B.","A用30分鐘，B用10分鐘。B要多用30 − 10 = 20分鐘。"],"explain":true},"mm-n3":{"id":"mm-n3-r2","type":"number","prompt":["You have 1 hour. After doing A then B, how many minutes are left?","你有1小時。先做A再做B後，餘下多少分鐘？"],"answer":"10","hint":["Turn the hour into minutes before comparing.","先把1小時化成分鐘。"],"solution":["25 + 25 = 50 minutes. One hour has 60 minutes, leaving 10 minutes.","25 + 25 = 50分鐘。1小時有60分鐘，餘下10分鐘。"],"explain":true},"mm-d1":{"id":"mm-d1-r2","type":"number","prompt":["Lok says both activities last exactly an hour. How many minutes must be added to the shorter one to make this true? Explain.","樂說兩項活動都剛好用1小時。較短的活動要加多少分鐘才符合？解釋原因。"],"answer":"1","hint":["Which record already equals one hour?","哪個紀錄已等於1小時？"],"solution":["Only B takes 60 minutes. A takes 59, so it needs 1 more minute.","只有B用60分鐘。A用59分鐘，還差1分鐘。"],"explain":true},"mm-d2":{"id":"mm-d2-r2","type":"number","prompt":["A and B begin together. When B ends, how many more minutes does A need? Explain why you do not add the two times.","A和B同時開始。B結束時，A還需多少分鐘？解釋為何不用把兩段時間相加。"],"answer":"15","hint":["How long has A already been running when B ends?","B結束時，A已進行了多久？"],"solution":["Both run for the first 45 minutes. A still needs 60 − 45 = 15 minutes.","頭45分鐘兩項活動同時進行，所以A還需60 − 45 = 15分鐘。"],"explain":true},"mm-d3":{"id":"mm-d3-r2","type":"number","prompt":["A pupil plans to do A then B in 40 minutes. By how many minutes is the plan too short? Explain.","有同學打算用40分鐘先做A再做B。時間少了多少分鐘？解釋原因。"],"answer":"1","hint":["Compare the total time needed with the plan.","把所需總時間與計劃時間比較。"],"solution":["18 + 23 = 41 minutes. The plan allows only 40, so it is short by 1 minute.","18 + 23 = 41分鐘。計劃只有40分鐘，少了1分鐘。"],"explain":true},"mf-n1":{"id":"mf-n1-r2","type":"parts","prompt":["The clock shows when a 15-minute reading session starts. When does it end?","鐘面顯示開始閱讀的時刻。讀15分鐘後，幾時幾分結束？"],"answer":"5,10","hint":["Count to the next hour first.","先數到下一個整點。"],"solution":["From 4:55 it takes 5 minutes to reach 5:00. The remaining 10 minutes take you to 5:10.","4時55分再過5分鐘是5時正，餘下10分鐘到5時10分。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"mf-n2":{"id":"mf-n2-r2","type":"parts","prompt":["A 35-minute lesson starts at the time shown. Packing up then takes 5 minutes. When are you ready to leave?","圖中時刻開始上課，課堂長35分鐘，下課後收拾要5分鐘。幾時幾分可離開？"],"answer":"8,45","hint":["Include the time after the lesson.","記得計下課後的時間。"],"solution":["8:05 plus 35 minutes is 8:40. Add 5 more minutes to get 8:45.","8時05分上課，35分鐘後是8時40分。再加5分鐘是8時45分。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"mf-n3":{"id":"mf-n3-r2","type":"parts","prompt":["A ferry leaves at the time shown. It takes 45 minutes to cross. When does it arrive?","渡輪在圖中時刻開出，航程45分鐘。幾時幾分到達？"],"answer":"11,0","hint":["Check whether the minutes make a whole hour.","看看分鐘數是否剛好滿1小時。"],"solution":["10:15 plus 45 minutes gives 60 minutes past 10. Write 11:00.","10時15分再過45分鐘，分鐘數剛好滿60，所以是11時正。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"mf-d1":{"id":"mf-d1-r2","type":"parts","prompt":["Yan writes 2:75 for the finish. Give the correct clock time. Explain what to do with 60 minutes.","欣把結束時刻寫成2時75分。求正確時刻，說明滿60分鐘要怎樣做。"],"answer":"3,15","hint":["Which hand goes all the way round in an hour?","哪一支針在1小時內走一圈？"],"solution":["60 minutes is 1 hour. From 2:15 the minute hand makes a full turn and the hour changes to 3. It is 3:15.","60分鐘是1小時。從2時15分開始，長針走一圈，時數變成3，所以是3時15分。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"mf-d2":{"id":"mf-d2-r2","type":"number","prompt":["A race starts as shown and lasts 11 minutes. Lok says it ends at 10:00. How many minutes later does it actually end? Explain.","比賽在圖中時刻開始，歷時11分鐘。樂說10時正結束。實際比他說的遲多少分鐘？解釋原因。"],"answer":"1","hint":["How much of the race is over at 10:00?","到10時正時，比賽已進行了多久？"],"solution":["9:50 to 10:00 takes 10 minutes. One minute remains, so the race ends at 10:01, 1 minute later.","9時50分到10時正過了10分鐘，還有1分鐘，所以10時01分才結束，遲了1分鐘。"],"explain":true},"mf-d3":{"id":"mf-d3-r2","type":"parts","prompt":["The clock shows the planned start of a 10-minute talk. It must end at 11:00. The speaker now needs only 5 minutes. When can she start if she still finishes at 11:00? Explain.","圖中是原定開始時刻，演講原需10分鐘，必須在11時正結束。現在只需5分鐘。若仍在11時正結束，應幾時幾分開始？解釋原因。"],"answer":"10,55","hint":["Work back from the fixed finish.","從不變的結束時刻往回數。"],"solution":["11:00 less 5 minutes is 10:55. The talk is 5 minutes shorter, so it can start 5 minutes later.","11時正往回數5分鐘是10時55分。演講縮短5分鐘，便可遲5分鐘開始。"],"explain":true,"clockTime":true,"labels":[["Hour (1–12)","時（1至12）"],["Minute (0–59)","分（0至59）"]],"limits":[12,59]},"me-n1":{"id":"me-n1-r2","type":"number","prompt":["The clocks show the start and finish of a bus ride. How many minutes did it take?","兩個鐘顯示乘巴士的開始及結束時刻。車程多少分鐘？"],"answer":"20","hint":["Count to 6 o’clock, then on to the finish.","先數到6時正，再數到終點。"],"solution":["5:50 to 6:00 takes 10 minutes. Another 10 minutes to 6:10 makes 20 minutes.","5時50分至6時正是10分鐘，再到6時10分多10分鐘，共20分鐘。"],"explain":true},"me-n2":{"id":"me-n2-r2","type":"number","prompt":["The clocks show a lesson. How many minutes of a full hour are left after this lesson?","兩個鐘顯示課堂的開始和結束時刻。在1小時內上完這一課，還餘多少分鐘？"],"answer":"15","hint":["Find the lesson length, then compare it with 60 minutes.","先求課堂長度，再與60分鐘比較。"],"solution":["8:15 to 9:00 takes 45 minutes. 60 − 45 = 15 minutes remain.","8時15分到9時正是45分鐘，還餘60 − 45 = 15分鐘。"],"explain":true},"me-n3":{"id":"me-n3-r2","type":"number","prompt":["A visit lasts from the first clock to the second. You spend 5 minutes resting. How many minutes are you active?","參觀由第一個鐘的時刻到第二個鐘的時刻，當中休息5分鐘。實際活動多少分鐘？"],"answer":"45","hint":["Take the rest out of the whole visit.","從整段時間扣除休息時間。"],"solution":["10:10 to 11:00 is 50 minutes. Take away 5 minutes of rest to get 45 active minutes.","10時10分到11時正是50分鐘，減去5分鐘休息時間，活動了45分鐘。"],"explain":true},"me-d1":{"id":"me-d1-r2","type":"number","prompt":["The long hands point to the same number. Mei says no time has passed. How many minutes have passed? Explain.","兩支長針指着相同的數字。美說時間沒有過去。實際過了多少分鐘？解釋原因。"],"answer":"60","hint":["Look at the short hands as well.","也要看看短針。"],"solution":["2:15 to 3:15 is one full hour. The long hand went round once, taking 60 minutes.","2時15分到3時15分是整整1小時。長針走了一圈，過了60分鐘。"],"explain":true},"me-d2":{"id":"me-d2-r2","type":"number","prompt":["A pupil subtracts the minute numbers and says 59 minutes passed. How many minutes actually passed? Explain the mistake.","有同學只把分鐘數相減，說過了59分鐘。實際過了多少分鐘？解釋錯誤。"],"answer":"1","hint":["Count how far the long hand moves forward.","順時針數長針走過多少小格。"],"solution":["9:59 is one mark before 10:00. Only 1 minute passed. The hour changed too.","9時59分只差一小格就到10時正。時數也改變了，實際只過了1分鐘。"],"explain":true},"me-d3":{"id":"me-d3-r2","type":"number","prompt":["A team books a room for an hour from the first time shown. They leave at the second time. How many minutes early do they leave? Explain.","小隊從第一個時刻起租用房間1小時，在第二個時刻離開。他們早了多少分鐘離開？解釋原因。"],"answer":"5","hint":["Find the end of the booking before comparing.","先求租用時間何時結束，再比較。"],"solution":["One hour after 7:45 is 8:45. They leave at 8:40, which is 5 minutes early.","7時45分後1小時是8時45分。他們8時40分離開，早了5分鐘。"],"explain":true}};
for(const lesson of lessons)for(const level of ["normal","difficult"])lesson.practice[level]=lesson.practice[level].map(q=>applications[q.id]?{...applications[q.id],visual:q.visual}:q);
const D={version:1,path:'minutes',code:'2M2 · 1–4',storageKey:'mathquiz-p2-minutes-v1',title:P('Minutes, clocks and elapsed time','分鐘、鐘面與經過時間'),checkTitle:P('Minutes and clocks sample check','分鐘與鐘面抽樣小測'),intro:P('First part of Time II: read minutes, experience and measure real intervals, then find finishes and elapsed minutes. Times of day and calendars are still planned. Real timing observations are separate from screen marks.','時間（二）第一部分：讀分鐘、體驗及量度真實時距，再找結束時刻及經過分鐘。時段及月曆課節仍待製作，實際計時觀察與螢幕分數分開。'),activity:'activities/p2-time-ii.html',levels,lessons,check,checkRevisits:[0,0,1,1,2,2,3,3,4,4,5,5]};const appliedTasks={
  "mi-n1": {
    "id": "mi-n1-r2",
    "answer": "3",
    "type": "number",
    "hint": [
      "Think about one full turn of the second hand.",
      "想想秒針走一整圈要多久。"
    ],
    "prompt": [
      "The second hand makes 3 full turns while you draw. How many minutes did you draw for?",
      "你畫畫時秒針走了3整圈。你畫了多少分鐘？"
    ],
    "solution": [
      "Each turn takes 1 minute. Three turns take 3 minutes.",
      "每圈用1分鐘，3圈用3分鐘。"
    ],
    "explain": true
  },
  "mi-n2": {
    "id": "mi-n2-r2",
    "answer": "15",
    "type": "number",
    "hint": [
      "Count the small spaces between neighbouring numbers.",
      "數數相鄰兩個數字之間的小格。"
    ],
    "prompt": [
      "The minute hand moves from 12 to 3 without a full turn. How many minutes pass?",
      "分針由12順時針走到3，不足一圈。過了多少分鐘？"
    ],
    "solution": [
      "There are 3 groups of 5 spaces. 3 × 5 = 15 minutes.",
      "有3組，每組5小格，3 × 5＝15分鐘。"
    ],
    "explain": true
  },
  "mi-n3": {
    "id": "mi-n3-r2",
    "answer": "30",
    "type": "number",
    "hint": [
      "Change half an hour to minutes first.",
      "先把半小時換算成分鐘。"
    ],
    "prompt": [
      "A timer runs for half an hour. How many full turns does the second hand make in that time?",
      "計時器運行半小時。這段時間秒針走了多少整圈？"
    ],
    "solution": [
      "Half of 60 minutes is 30 minutes. At one turn per minute, that is 30 turns.",
      "60分鐘的一半是30分鐘，每分鐘一圈，共30圈。"
    ],
    "explain": true
  },
  "mi-d1": {
    "id": "mi-d1-r2",
    "answer": "60",
    "type": "number",
    "hint": [
      "Compare the two hands over one minute.",
      "比較兩根針在1分鐘內走過的距離。"
    ],
    "prompt": [
      "Ting says the minute hand goes round once in one minute. How many minutes does it really take? Explain which hand Ting confused it with.",
      "婷婷說分針走一圈要1分鐘。實際要多少分鐘？解釋她把分針跟哪一根針混淆了。"
    ],
    "solution": [
      "In one minute the second hand makes one turn, but the minute hand moves just one small space. It needs 60 minutes for all 60 spaces.",
      "1分鐘內秒針走一圈，分針只走一小格。分針走完60小格要60分鐘。"
    ],
    "explain": true
  },
  "mi-d2": {
    "id": "mi-d2-r2",
    "answer": "0",
    "type": "number",
    "hint": [
      "Compare the timer readings.",
      "比較計時器的讀數。"
    ],
    "prompt": [
      "Yan draws for one minute and then reads for one minute. Reading feels longer. By how many minutes do the two times differ? Explain.",
      "欣欣畫畫1分鐘，再閱讀1分鐘。她覺得閱讀較久。兩段時間相差多少分鐘？解釋原因。"
    ],
    "solution": [
      "Both readings are 1 minute. The difference is 1 − 1 = 0 minutes even if the activities feel different.",
      "兩次都是1分鐘，感覺雖不同，時間相差1－1＝0分鐘。"
    ],
    "explain": true
  },
  "mi-d3": {
    "id": "mi-d3-r2",
    "answer": "2",
    "type": "number",
    "hint": [
      "Which clock measures the time spent tapping?",
      "哪個鐘量度按按鈕所用的時間？"
    ],
    "prompt": [
      "A model clock jumps forward 5 minutes with each tap. Bo taps it 4 times while a real clock’s second hand makes exactly 2 turns. How many real minutes pass? Explain.",
      "模型鐘每按一下就前進5分鐘。小寶按了4下，期間真鐘的秒針剛好走了2圈。實際過了多少分鐘？解釋原因。"
    ],
    "solution": [
      "The model jumps 20 minutes. Only the real clock measures elapsed time. Two turns take 2 minutes.",
      "模型鐘前進了20分鐘。真鐘才量度實際經過的時間，秒針走2圈就是2分鐘。"
    ],
    "explain": true
  }
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(q=>appliedTasks[q.id]||q);
}
D.all=[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check];root.MathQuizP2Minutes=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
