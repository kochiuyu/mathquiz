((root)=>{'use strict';const P=(en,zh)=>[en,zh],levels=['easy','normal','difficult'],months=['January','February','March','April','May','June','July','August','September','October','November','December'];
const days=(y,m)=>new Date(Date.UTC(y,m,0)).getUTCDate(),date=(y,m,d)=>new Date(Date.UTC(y,m-1,d)),parts=d=>[d.getUTCMonth()+1,d.getUTCDate()],shift=(y,m,d,n)=>{const x=date(y,m,d);x.setUTCDate(x.getUTCDate()+n);return parts(x);},fmt=(m,d)=>P(months[m-1]+' '+d,m+'月'+d+'日');
const choice=(id,prompt,answer,options,hint,visual)=>({id,type:'choice',prompt,answer,options,hint,visual,explain:true});
const number=(id,prompt,answer,hint,visual)=>({id,type:'number',prompt,answer:String(answer),hint,visual,explain:true});
const periodOpts=[['am',P('a.m. — before noon','上午：中午前')],['pm',P('p.m. — after noon','下午：中午後')]];
const period=(id,h,m,am,analogue=true)=>{const val=(h,m,a)=>h+','+m+','+(a?'am':'pm'),label=(h,m,a)=>P(h+':'+String(m).padStart(2,'0')+(a?' a.m.':' p.m.'),(a?'上午':'下午')+h+'時'+String(m).padStart(2,'0')+'分');return choice(id,P('Read the clock for '+(am?'a morning activity before noon.':'an afternoon activity after noon.')+' Choose the complete time.','讀出'+(am?'中午前早上活動':'中午後下午活動')+'的鐘，選完整時刻。'),val(h,m,am),[[val(h,m,am),label(h,m,am)],[val(h,m,!am),label(h,m,!am)],[val(h===12?1:h+1,m,am),label(h===12?1:h+1,m,am)],[val(h,(m+5)%60,am),label(h,(m+5)%60,am)]],P('Read the hour and minute, then use the stated context for a.m. or p.m. The clock face alone does not show the period.','先讀時和分，再用情境判斷上午或下午。單靠鐘面不能知道時段。'),{kind:'calclock',h,m,analogue});};
const boundary=(id,kind)=>{const questions=[
 [P('How many hours are in one whole day?','完整一天有多少小時？'),'24', [['12',P('12 hours','12小時')],['24',P('24 hours','24小時')]]],
 [P('It is the middle of the day, at 12:00. Which label is clear?','在一天的中間，時刻是12:00，哪個標記清楚？'),'noon',[['noon',P('12:00 noon','中午12時')],['midnight',P('12:00 midnight','午夜12時')]]],
 [P('Monday has just ended and Tuesday begins at 12:00. What is this boundary called?','星期一剛結束，星期二在12:00開始，這分界叫甚麼？'),'midnight',[['noon',P('Noon','中午')],['midnight',P('Midnight','午夜')]]],
 [P('Can this clock alone tell you whether it is morning or afternoon?','單靠這鐘能知道是上午還是下午嗎？'),'no',[['yes',P('Yes','能')],['no',P('No — context is needed','不能，需要情境')]]],
 [P('At midnight ending Friday, which day begins?','星期五結束的午夜，開始哪一天？'),'sat',[['sat',P('Saturday','星期六')],['sun',P('Sunday','星期日')]]],
 [P('Does time stop when one day changes into the next?','一天轉到下一天時，時間會停止嗎？'),'no',[['yes',P('Yes','會')],['no',P('No — time continues','不會，時間連續')]]],
 [P('At midnight ending Sunday, which day begins?','星期日結束的午夜，開始哪一天？'),'mon',[['mon',P('Monday','星期一')],['sun',P('Sunday','星期日')]]],
 [P('From one midnight to the next midnight is how many hours?','由一個午夜到下一個午夜是多少小時？'),'24',[['24',P('24 hours','24小時')],['60',P('60 hours','60小時')]]],
 [P('Two clocks both show 12:00. Must they mean the same part of the day?','兩個鐘都顯示12:00，是否必定是同一時段？'),'no',[['no',P('No — one may be noon and the other midnight','不是，一個可為中午，另一個為午夜')],['yes',P('Yes','是')]]],
 [P('Which wording clearly names the start of the next day?','哪句清楚表示下一天的開始？'),'midnight',[['midnight',P('12:00 midnight','午夜12時')],['noon',P('12:00 noon','中午12時')]]],
 [P('A whole day includes before noon and after noon. Is it only the daylight hours?','完整一天包括中午前與中午後，是否只有日照時間？'),'no',[['no',P('No','不是')],['yes',P('Yes','是')]]]
 ];const q=questions[kind];return choice(id,q[0],q[1],q[2],P('A whole day has 24 hours. Noon is the middle; midnight ends one day and begins the next. A clock without context does not identify the period.','一天有24小時，中午在中間，午夜是一天結束和下一天開始；沒有情境的鐘不能辨別時段。'),kind===3?{kind:'calclock',h:8,m:5,analogue:true}:kind===1||kind===2||kind===8?{kind:'calclock',h:12,m:0,analogue:kind!==8}:undefined);};
const monthQ=(id,y,m)=>number(id,P('Read the calendar. How many days are in '+months[m-1]+' '+y+'?','讀月曆，'+y+'年'+m+'月有多少日？'),days(y,m),P('Find the last numbered date, not the number of rows or the weekday of the last date.','找最後日期的數字，不是行數或最後日期的星期。'),{kind:'calmonths',months:[[y,m]]});
const yearQ=(id,y,mode='total')=>number(id,mode==='feb'?P('How many days are in February '+y+'?',''+y+'年2月有多少日？'):P('This year has the February calendar shown. How many days are in the whole year '+y+'?','這年2月月曆如下，'+y+'年全年有多少日？'),mode==='feb'?days(y,2):days(y,2)===29?366:365,P('Compare February with nearby years: 28 days gives a common year of 365 days; 29 gives a leap year of 366. No divisibility rule is needed.','比較相鄰年份2月：28日是平年，全年365日；29日是閏年，全年366日。不需用整除規則。'),{kind:'calmonths',months:[[y,2]]});
const event=(id,y,m,d,n,mode)=>{const end=shift(y,m,d,n-1),a=fmt(m,d),b=fmt(...end),shown=[[y,m],...(end[0]!==m?[[y,end[0]]]:[])],common=P('Count both the first and last event dates. One event on one date lasts one day. Use the calendar, crossing into the next month when needed.','首日及末日都計算，同一日開始及結束算一天。用月曆點算，需要時跨到下一月。');let q;
 if(mode==='count')q=number(id,P('In '+y+', a club runs every day from '+a[0]+' to '+b[0]+', including both dates. How many event days?',''+y+'年活動由'+a[1]+'至'+b[1]+'，每天舉行，包括首日及末日，共多少日？'),n,common);
 else q={id,type:'parts',calendarDate:true,year:y,labels:[P('Month (1–12)','月（1至12）'),P('Day','日')],limits:[12,31],answer:(mode==='finish'?end:[m,d]).join(','),prompt:mode==='finish'?P('In '+y+', an event starts on '+a[0]+' and lasts '+n+' consecutive days, counting its first day. What is its last date?',''+y+'年活動由'+a[1]+'開始，連續'+n+'日，首日也計算，最後日期是何月何日？'):P('In '+y+', an event lasts '+n+' consecutive days and ends on '+b[0]+', counting its last day. What is its first date?',''+y+'年活動連續'+n+'日，在'+b[1]+'結束，末日也計算，開始日期是何月何日？'),hint:common,explain:true};
 q.visual={kind:'calmonths',months:shown};q.event={year:y,start:[m,d],end,days:n,mode};return q;};
const sets=(prefix,make,rows)=>({together:rows.slice(0,2).map((r,i)=>make(prefix+'-g'+i,...r)),practice:Object.fromEntries(levels.map((s,k)=>[s,rows.slice(2+k*3,5+k*3).map((r,i)=>make(prefix+'-'+s[0]+i,...r))]))});
const lessons=[
{id:'p2-dayparts',title:P('A whole day, morning and afternoon','一天、上午與下午'),objective:[5,6,7],teach:[
 {text:P('A whole day has 24 hours, including times when we sleep. Midnight to noon is 12 hours; noon to the next midnight is another 12. This is not a lesson on 24-hour clock notation.','完整一天有24小時，包括睡覺時段。午夜到中午12小時，中午到下一午夜又12小時。這裏不學24小時報時制。'),visual:{kind:'calday'}},
 {text:P('Before noon, write a.m.; after noon, write p.m. At a morning school activity this clock is 8:05 a.m. Say the time and the period together.','中午前寫a.m.（上午），中午後寫p.m.（下午）。這是早上學校活動的鐘，讀上午8時05分，時刻與時段一起說。'),visual:{kind:'calclock',h:8,m:5,analogue:true}},
 {text:P('At an afternoon activity, this display is 3:20 p.m. The clock digits alone do not give the period. Read the situation as well.','這是下午活動，電子鐘讀下午3時20分。單靠數字不能知道時段，還要看情境。'),visual:{kind:'calclock',h:3,m:20,analogue:false}}],practical:P('Read real analogue and digital clocks at known morning and afternoon activities. Say hour, minute and period; an adult records whether context or reading needed help.','在已知上午及下午活動讀實物指針鐘與電子鐘，說時、分及時段；成人記錄讀鐘或判斷情境是否需協助。'),...sets('cp',period,[[8,5,true],[3,20,false,false],[7,30,true],[2,10,false],[9,15,true,false],[4,45,false,false],[10,7,true],[5,55,false],[11,58,true],[1,1,false],[6,20,false,false]])},
{id:'p2-dayboundary',title:P('Noon, midnight and the next day','中午、午夜與下一天'),objective:[5,7],teach:[
 {text:P('At the middle of the day, say 12:00 noon. Both an analogue clock and a digital clock can show this. We use the clear word noon instead of testing ambiguous 12 a.m./p.m. labels.','一天中間說中午12時，指針鐘與電子鐘都可顯示。用清楚的「中午」，不考易混淆的12 a.m./p.m.標記。'),visual:{kind:'calclock',h:12,m:0,analogue:true}},
 {text:P('At 12:00 midnight, Monday ends and Tuesday begins. Time continues across this boundary. The same 12:00 display may mean noon or midnight, so context matters.','午夜12時，星期一結束、星期二開始，時間繼續。相同12:00可表示中午或午夜，要看情境。'),visual:{kind:'calclock',h:12,m:0,analogue:false}},
 {text:P('Place a card just before midnight, then one just after it. Their day labels differ even though only a little time has passed. One whole day goes from midnight to the next midnight: 24 hours.','把午夜前及午夜後的卡依次排列，雖只過了一點時間，日期已不同。完整一天由午夜到下一午夜，共24小時。'),visual:{kind:'calday'}}],practical:P('With an adult, arrange morning, noon, afternoon and midnight cards across two days. Use both clock types. Explain which day ends and begins; keep the explanation separate from marks.','與成人把早上、中午、下午及午夜卡跨兩天排列，使用兩種鐘，解釋哪天結束及開始，解說與分數分開。'),...sets('cb',boundary,Array.from({length:11},(_,i)=>[i]))},
{id:'p2-monthlengths',title:P('Read all twelve month lengths','讀十二個月的日數'),objective:[8],teach:[
 {text:P('A calendar has weekday columns. Read the final numbered date to find a month’s length. January has 31 days; April has 30. Blank cells are not extra dates.','月曆按星期分欄，讀最後日期便知全月日數。1月31日，4月30日，空格不是額外日期。'),visual:{kind:'calmonths',months:[[2027,1],[2027,4]]}},
 {text:P('Explore every month in 2027. January, March, May, July, August, October and December have 31 days. April, June, September and November have 30. February has 28 this year.','探索2027年每月。1、3、5、7、8、10、12月有31日；4、6、9、11月有30日；這年2月有28日。'),visual:{kind:'calexplore',year:2027,month:1}},
 {text:P('Record all twelve month lengths on paper, then check each against its calendar. Do not assume every month has four weeks or 30 days. Investigate February in other years next.','在紙上記十二個月日數，再逐月核對，不要以為每月只有四星期或30日。下一課比較不同年份2月。'),visual:{kind:'calmonths',months:[[2027,2]]}}],practical:P('Use a real year calendar to record all twelve month lengths. Sort the months into 28, 29 (when applicable), 30 and 31 days for that year, explaining where you found each length.','用真實年曆記十二個月日數，按該年分為28、29（適用時）、30及31日，說明每個日數在哪裏找到。'),...sets('cm',monthQ,[[2027,1],[2027,4],[2027,2],[2027,3],[2027,5],[2027,6],[2027,7],[2027,8],[2027,9],[2027,10],[2027,12]])},
{id:'p2-commonleap',title:P('Common years and leap years','平年與閏年'),objective:[9],teach:[
 {text:P('Compare February in three consecutive years. 2026 and 2027 end at 28; 2028 has a 29th day. All the other months keep their usual lengths.','比較連續三年的2月：2026及2027年到28日，2028年有29日；其餘月份日數不變。'),visual:{kind:'calmonths',months:[[2026,2],[2027,2],[2028,2]]}},
 {text:P('A common year has 365 days: seven 31-day months, four 30-day months and February’s 28 days. Add the month lengths on paper with support if needed.','平年365日：七個31日月、四個30日月及2月28日，可在紙上加起來，需要時請人協助。'),visual:{kind:'calyear',year:2027}},
 {text:P('A leap year has one extra day in February, so it has 366 days. Use calendar evidence to identify the year; no divisibility algorithm is required.','閏年2月多一天，所以全年366日。用月曆證據辨別，不需學整除算法。'),visual:{kind:'calyear',year:2028}}],practical:P('Compare real calendars for consecutive years. Find February’s final dates, label common/leap years and explain the difference of one day in the year totals.','比較連續年份真實月曆，找2月最後日期，標示平年／閏年，解釋全年總日數相差一天。'),...sets('cy',yearQ,[[2027,'total'],[2028,'total'],[2026,'feb'],[2027,'feb'],[2028,'feb'],[2026,'total'],[2029,'total'],[2032,'total'],[2030,'total'],[2031,'total'],[2032,'feb']])},
{id:'p2-eventdays',title:P('Count the days of an event','計算活動日數'),objective:[10],teach:[
 {text:P('For these events, count both the first and last dates. An event on January 10 only lasts one day. January 10 through January 12 lasts three days, not two.','這些活動包括首日及末日。只在1月10日舉行是一天；1月10至12日是三天，不是兩天。'),visual:{kind:'calmonths',months:[[2027,1]],marked:[[1,10],[1,11],[1,12]]}},
 {text:P('From January 30 to February 2, count January 30, January 31, February 1 and February 2: four event days. Continue into the next month without counting blank cells.','1月30日至2月2日：數1月30、31日、2月1、2日，共四天，跨月繼續，不數空格。'),visual:{kind:'calmonths',months:[[2027,1],[2027,2]],marked:[[1,30],[1,31],[2,1],[2,2]]}},
 {text:P('Use the calendar model to mark each event date once. Its mark count is a temporary aid, not a score or a saved real event. Changing month clears the marks.','用月曆模型每個活動日期標一次。標記數只是暫時計數工具，不是分數，也不儲存真實活動；轉月清除標記。'),visual:{kind:'calexplore',year:2027,month:1}}],practical:P('Choose a short event on a paper calendar. State whether endpoints count, mark every event date and explain a same-month and a cross-month example.','在紙月曆選短活動，先說首末日是否計算，逐日標記，解釋同月及跨月例子。'),...sets('ce',event,[[2027,1,10,3,'count'],[2027,1,30,4,'count'],[2027,4,2,1,'count'],[2027,5,7,4,'count'],[2027,6,12,5,'count'],[2027,4,29,4,'count'],[2027,2,28,3,'count'],[2028,2,28,3,'count'],[2027,7,29,6,'count'],[2027,11,29,4,'count'],[2028,2,27,5,'count']])},
{id:'p2-eventdates',title:P('Find the first or last date','找開始或結束日期'),objective:[10],teach:[
 {text:P('An event starts April 29 and lasts four days, counting April 29 as day 1. Count April 29, 30, May 1, 2. Its last date is May 2.','活動4月29日開始，連續四天，4月29日是第一天。數29、30日、5月1、2日，最後是5月2日。'),visual:{kind:'calmonths',months:[[2027,4],[2027,5]],marked:[[4,29],[4,30],[5,1],[5,2]]}},
 {text:P('An event ends March 2 and lasts three days. Count backwards including March 2: March 2, March 1, February 28 in 2027. It starts February 28. Check forwards too.','活動3月2日結束，連續三天，包括3月2日倒數：3月2日、1日、2027年2月28日，所以2月28日開始，再向前檢查。'),visual:{kind:'calmonths',months:[[2027,2],[2027,3]],marked:[[2,28],[3,1],[3,2]]}},
 {text:P('The year matters near February. For three event days ending March 2 in 2028, count back to February 29. Write both month and day so a cross-month answer is clear.','2月附近要留意年份，2028年3月2日結束的三天活動，倒數到2月29日。寫月與日，跨月答案才清楚。'),visual:{kind:'calmonths',months:[[2028,2],[2028,3]],marked:[[2,29],[3,1],[3,2]]}}],practical:P('On a paper calendar, create one missing-first-date and one missing-last-date problem. Give the day count and one endpoint; have a partner mark the dates and explain, then check together.','在紙月曆設計一道找首日及一道找末日題，給日數及一個端點，請同伴標日期並解釋，再一起檢查。'),...sets('cf',event,[[2027,4,29,4,'finish'],[2027,2,28,3,'start'],[2027,1,5,3,'finish'],[2027,3,10,1,'start'],[2027,5,20,4,'finish'],[2027,6,29,4,'start'],[2027,7,30,5,'finish'],[2027,9,29,4,'start'],[2028,2,28,4,'finish'],[2028,2,29,3,'start'],[2027,11,29,4,'finish']])}
];
const check=[boundary('ct-1',0),period('ct-2',8,5,true),boundary('ct-3',1),boundary('ct-4',2),monthQ('ct-5',2027,11),monthQ('ct-6',2028,2),yearQ('ct-7',2027),yearQ('ct-8',2028),event('ct-9',2027,1,30,4,'count'),event('ct-10',2027,5,3,1,'count'),event('ct-11',2027,4,29,4,'finish'),event('ct-12',2028,2,29,3,'start')];
const applications={
"cb-n0":["3","The library opens at 9 a.m. and closes at noon. How many hours is it open?","圖書館上午9時開門，中午12時關門。開放多少小時？","Count the hourly jumps to noon.","每次跳一小時，數到中午。","9 to 10, 10 to 11 and 11 to 12 make 3 hours.","9時到10時、10時到11時、11時到12時，共3小時。"],
"cb-n1":["4","A light comes on at 8 p.m. and goes off at midnight. How many hours is it on?","一盞燈晚上8時亮起，午夜12時熄滅。亮了多少小時？","Which 12 o’clock follows the evening?","晚上之後的12時是哪個時刻？","From 8 p.m. to midnight is 12 − 8 = 4 hours.","晚上8時至午夜12時相隔12 − 8 = 4小時。"],
"cb-n2":["12","A clock starts at noon on Monday. How many hours pass before Tuesday begins?","星期一中午12時開始計時，過多少小時便到星期二？","Which part of Monday is already over?","星期一已經過了哪一半？","Tuesday begins at midnight. Half of a 24-hour day is 12 hours.","星期二在午夜開始。一天24小時，一半是12小時。"],
"cb-d0":["5","A night bus leaves at 10 p.m. on Friday and arrives at 3 a.m. on Saturday. How many hours is the trip?","夜班巴士星期五晚上10時開出，星期六凌晨3時到達。車程多少小時？","Split the journey at midnight.","以午夜為界，把車程分成兩段。","There are 2 hours to midnight and 3 more to arrival. 2 + 3 = 5 hours.","到午夜有2小時，再過3小時到達。2 + 3 = 5小時。"],
"cb-d1":["14","At 11 a.m. on Tuesday, Mei says it is just 2 hours until 1 a.m. on Wednesday. How many hours must she actually wait?","星期二上午11時，小美說再過2小時便是星期三凌晨1時。實際還要等多少小時？","Which 1 o’clock comes first, afternoon or early morning?","接下來的1時是下午還是凌晨？","It takes 1 hour to noon, 12 more to midnight and 1 more to 1 a.m. That is 14 hours.","到中午有1小時，再過12小時到午夜，多1小時到凌晨1時，共14小時。"],
"cb-d2":["8","A lamp is on from 6 p.m. until midnight, then stays on until 2 a.m. A pupil counts only the hours before midnight. How many hours is the lamp on altogether?","一盞燈從下午6時亮到午夜，再亮至凌晨2時。同學只算了午夜前的時間。這盞燈合共亮了多少小時？","Does the change of date switch off the lamp?","日期轉變時，燈熄滅了嗎？","6 hours before midnight plus 2 after midnight gives 8 hours.","午夜前6小時，午夜後2小時，合共8小時。"],
"cp-n0":["15","The clock shows the afternoon. A club starts at 5 p.m. How many minutes until it starts?","圖中是下午的時刻。興趣班下午5時開始，還有多少分鐘？","Count on to the next whole hour.","數到下一個正點。","From 4:45 p.m. to 5 p.m. is 60 − 45 = 15 minutes.","下午4時45分至5時相隔60 − 45 = 15分鐘。"],
"cp-n1":["7","The morning bell rang at 10 a.m. The clock shows the time now. How many minutes ago did the bell ring?","早上10時響鐘，圖中是現在的上午時刻。距離響鐘過了多少分鐘？","Read the minutes past ten.","看看10時過了多少分鐘。","The clock reads 10:07 a.m., seven minutes after the bell.","現在是上午10時7分，響鐘後過了7分鐘。"],
"cp-n2":["5","It is afternoon. The ferry leaves at 6 p.m. How many minutes are left before it leaves?","現在是下午。渡輪下午6時開出，還有多少分鐘才開船？","Count each minute from the long hand to 12.","由分針的位置逐分鐘數到12。","From 5:55 p.m. to 6 p.m. is 60 − 55 = 5 minutes.","下午5時55分至6時相隔60 − 55 = 5分鐘。"],
"cp-d0":["7","The clock shows a time just before noon. Lunch starts 5 minutes after noon. How many minutes must you wait?","圖中是快到中午的時刻。午餐在中午12時過5分鐘開始，還要等多少分鐘？","Split the wait at noon.","以中午12時為界，分兩段計算。","From 11:58 a.m. to noon is 2 minutes. Add 5 to get 7 minutes.","上午11時58分至中午12時有2分鐘，再加5分鐘，共7分鐘。"],
"cp-d1":["2","A race began at 12:59 p.m. and ended at the afternoon time shown. How many minutes did it last?","比賽在中午12時59分開始，在圖中的下午時刻結束。比賽歷時多少分鐘？","Count across 1 p.m.","先數到下午1時，再繼續數。","12:59 to 1:00 takes 1 minute and 1:00 to 1:01 takes another. That makes 2 minutes.","12時59分至1時是1分鐘，1時至1時1分又是1分鐘，共2分鐘。"],
"cp-d2":["12","A clock shows the time of breakfast. Dinner is at the same clock reading in the evening. How many hours separate the meals on that day?","圖中是吃早餐的時間。同一天吃晚餐時，鐘面顯示相同的時刻。兩餐相隔多少小時？","Think about how often a 12-hour clock repeats.","想想鐘面每隔多少小時重複一次。","From 6:20 a.m. to 6:20 p.m. the hour hand makes one full turn of 12 hours.","上午6時20分至下午6時20分，時針轉一圈，相隔12小時。"],
"cm-n0":["5","In June 2027, a pupil reads daily from the 26th to the end of the month. How many reading days are there, including the 26th?","2027年6月26日起，小朋友每天閱讀至月底。連26日在內，共閱讀多少天？","Find the last date, then count from the 26th.","找出最後一天，由26日開始數。","June ends on the 30th. Count 26, 27, 28, 29 and 30 for 5 days.","6月最後一天是30日。數26、27、28、29、30日，共5天。"],
"cm-n1":["3","July 2027 begins with four full weeks of practice starting on July 1. How many days are left in July after that?","由2027年7月1日起連續練習4星期。之後7月還餘多少天？","A week is 7 days. Count four groups of 7.","一星期有7天，數4組7天。","Four weeks take 28 days. July has 31 days, so 31 − 28 = 3 days remain.","4星期有28天，7月有31天，餘下31 − 28 = 3天。"],
"cm-n2":["28","A shop closes for the last 3 days of August 2027. It opens on all other days. How many days does it open that month?","商店在2027年8月最後3天休息，其餘日子都營業。這個月營業多少天？","Find the number of days in August before subtracting.","先找出8月有多少天，再扣除休息日。","August has 31 days. 31 − 3 = 28 days open.","8月有31天，營業31 − 3 = 28天。"],
"cm-d0":["4","Jo says September 27 to the end of September 2027 is 5 days, counting both ends. What is the correct number of days?","小祖說2027年9月27日至月底，首尾兩天也算，共5天。正確是多少天？","Check whether the month has a 31st.","看看這個月有沒有31日。","September ends on the 30th. Only 27, 28, 29 and 30 count, so there are 4 days.","9月只有30天，數27、28、29、30日，共4天。"],
"cm-d1":["27","A five-day fair ends on the last day of October 2027. What October date is day 1? Enter the day number.","一連5天的展覽在2027年10月最後一天結束。首日是10月幾日？只填日數。","Count backwards with the final day included.","由最後一天開始倒數，最後一天也要算。","Count 31, 30, 29, 28, 27. The fair starts on October 27.","倒數31、30、29、28、27日，展覽在10月27日開始。"],
"cm-d2":["2","A pupil has 29 stickers for December 2027. One is needed every day. How many extra stickers are needed if the pupil skips no days?","小朋友有29張貼紙，打算在2027年12月每天貼一張，一天也不漏。還需要多少張？","Compare the last date with the last day covered by the stickers.","比較月底日期和現有貼紙可用到的日期。","The stickers cover December 1 to 29. The 30th and 31st need 2 more.","貼紙可用到12月29日，30日和31日還需要2張。"],
"cy-n0":["59","How many days are there in January and February 2026 together?","2026年1月和2月合共有多少天？","Read the first two rows of the month table.","查看月份表的首兩行。","January has 31 days and February has 28. 31 + 28 = 59 days.","1月有31天，2月有28天，31 + 28 = 59天。"],
"cy-n1":["5","A diary has 370 pages. Use one page for each day of 2029. How many pages stay blank?","日記簿有370頁，2029年每天用一頁。餘下多少頁空白？","Use February to decide the year type.","看2月的日數判斷年份類別。","February has 28 days, so 2029 has 365 days. 370 − 365 = 5 blank pages.","2月有28天，全年365天。餘下370 − 365 = 5頁。"],
"cy-n2":["60","A pupil saves $1 daily from January 1 to the last day of February 2032, including both days. How many dollars are saved?","由2032年1月1日至2月最後一天，小朋友每天儲1元，首尾兩天也算。共儲多少元？","Check February before adding both months.","先查2月的日數，再把兩個月的日數相加。","February has 29 days in this leap year. 31 + 29 = 60 days, so $60 is saved.","這年是閏年，2月有29天。31 + 29 = 60天，共儲60元。"],
"cy-d0":["1","An organiser prints 366 dated tickets for 2030, one per day, including February 29. How many tickets have an impossible date if all the other dates are correct?","主辦人在2030年每天印一張有日期的票，共印366張，包括2月29日。其餘日期都正確，有多少張票的日期不存在？","Look at the final date of February.","查看2月的最後一天。","February ends on the 28th. The extra ticket for February 29 is the only invalid one.","2月只有28天，只有2月29日這1張票的日期不存在。"],
"cy-d1":["28","A three-day camp ends on March 2, 2031. What February date did it start on? Enter the day number.","一連3天的營會在2031年3月2日結束。開始日期是2月幾日？只填日數。","Count March 2 and March 1 before stepping back into February.","先數3月2日和1日，再倒數至2月。","March 2 is day 3 and March 1 is day 2. February has 28 days, so day 1 is February 28.","3月2日是第3天，3月1日是第2天。2月有28天，所以首日是2月28日。"],
"cy-d2":["3","A pupil counts only 2 days from February 28 to March 1, 2032, including both dates. How many days should be counted?","小朋友計算2032年2月28日至3月1日的日數，首尾都算，只數到2天。應有多少天？","Check for a date between the two given dates.","看看這兩個日期之間還有沒有另一天。","2032 is a leap year. February 28, February 29 and March 1 make 3 days.","2032年是閏年。2月28日、29日和3月1日，共3天。"]
};
for(const lesson of lessons)for(const stage of ['normal','difficult']){
 lesson.practice[stage]=lesson.practice[stage].map(old=>{
  if(!applications[old.id])return old;
  const [answer,en,zh,h,z,f,g]=applications[old.id],reason=stage==='difficult';
  const visual=old.id.startsWith('cy-')?{kind:'calyear',year:old.visual.months[0][0]}:old.visual;
  return {id:old.id+'-r2',type:'number',answer,visual,explain:true,prompt:P(en+(reason?' Explain your thinking.':''),zh+(reason?'說明理由。':'')),hint:P(h,z),solution:P(f,g)};
 });
}
const D={version:1,path:'calendar',code:'2M2 · 5–10',storageKey:'mathquiz-p2-calendar-v1',title:P('Times of day and calendars','時段與月曆'),checkTitle:P('Times and calendars sample check','時段與月曆抽樣小測'),intro:P('Complete the Time II guided sequence: connect morning, noon and midnight, explore month lengths and common/leap years, then use calendars to find event dates and day counts. Real explanations and calendar use need separate observation.','完成時間（二）導學：連結上午、中午及午夜，探索月份日數與平年／閏年，再用月曆找活動日期及日數。實際解說與月曆使用須另行觀察。'),activity:'activities/p2-time-ii.html',levels,lessons,check,checkRevisits:[0,0,1,1,2,2,3,3,4,4,5,5]};const calendarReasoning={
  "ce-d0": {
    "id": "ce-d0-r2",
    "answer": "6",
    "prompt": [
      "A fair opens every day from 29 July to 3 August 2027, including both dates. Lin counts 5 nights and says it opens for 5 days. How many days is it open? Explain.",
      "市集由2027年7月29日至8月3日每天開放，包括首尾兩天。小蓮數到5晚，便說開放5天。實際開放多少天？解釋原因。"
    ],
    "hint": [
      "Mark each opening date, not the spaces between dates.",
      "逐一標出開放日期，留意日期之間的間隔。"
    ],
    "solution": [
      "July has 29, 30 and 31. August has 1, 2 and 3. That makes 6 days with 5 nights between them.",
      "7月有29、30、31日，8月有1、2、3日。共6天，中間有5晚。"
    ],
    "explain": true
  },
  "ce-d1": {
    "id": "ce-d1-r2",
    "answer": "4",
    "prompt": [
      "An exhibition opens daily from 29 November to 2 December 2027 inclusive. Ho counts 29, 30, 31, 1, 2. How many days should he count? Explain the mistake.",
      "展覽由2027年11月29日至12月2日每天開放，首尾兩天都計。小豪數了29、30、31、1、2。應有多少天？解釋錯處。"
    ],
    "hint": [
      "Check the last date in November.",
      "看看11月最後一天是哪一天。"
    ],
    "solution": [
      "November ends on the 30th. Count 29 and 30 November, then 1 and 2 December. That gives 4 days.",
      "11月只有30天。數11月29、30日和12月1、2日，共4天。"
    ],
    "explain": true
  },
  "ce-d2": {
    "id": "ce-d2-r2",
    "answer": "5",
    "prompt": [
      "A club meets daily from 27 February to 2 March 2028 inclusive. In 2027 those dates gave 4 meetings. How many meetings are there in 2028? Explain the difference.",
      "學會在2028年2月27日至3月2日每天聚會，首尾兩天都計。2027年同一段日期聚會4次。2028年有多少次？解釋差別。"
    ],
    "hint": [
      "Compare the last date of February in the two years.",
      "比較兩年2月的最後一天。"
    ],
    "solution": [
      "In 2028 count 27, 28 and 29 February, then 1 and 2 March. The extra leap day makes 5 meetings.",
      "2028年有2月27、28、29日和3月1、2日。閏年多了2月29日，共5次。"
    ],
    "explain": true
  },
  "cf-d0": {
    "id": "cf-d0-r2",
    "answer": "3,2",
    "prompt": [
      "A four-day camp starts on 28 February 2028. Yan says it ends on 3 March. What is the correct last date? Explain with the calendar.",
      "為期4天的營會在2028年2月28日開始。欣欣說3月3日結束。正確的最後一天是何月何日？用月曆解釋。"
    ],
    "hint": [
      "Check whether February has another day after the 28th.",
      "看看2月28日之後是否還有一天才到3月。"
    ],
    "solution": [
      "Day 1 is 28 February. Day 2 is 29 February. Days 3 and 4 are 1 and 2 March. The last date is 2 March.",
      "第1天是2月28日，第2天是2月29日，第3、4天是3月1、2日。最後一天是3月2日。"
    ],
    "explain": true
  },
  "cf-d1": {
    "id": "cf-d1-r2",
    "answer": "4,29",
    "prompt": [
      "A show runs for five consecutive days, ending on 3 May 2028. Bo counts back five jumps and gets 28 April. What was the first date? Explain.",
      "表演連續5天，最後一天是2028年5月3日。小寶倒退5格，得到4月28日。第一天是何月何日？解釋原因。"
    ],
    "hint": [
      "Which day of the show is 3 May?",
      "5月3日是表演的第幾天？"
    ],
    "solution": [
      "Count 3, 2 and 1 May, then 30 and 29 April. Five dates need only four jumps. The first day is 29 April.",
      "倒數5月3、2、1日，再數4月30、29日。5個日期只需倒退4格。第一天是4月29日。"
    ],
    "explain": true
  },
  "cf-d2": {
    "id": "cf-d2-r2",
    "answer": "12,2",
    "prompt": [
      "A four-day sale starts on 29 November 2027. The shop advertises 1 December as the last day. What should the last date be? Explain how many days the advert covers.",
      "為期4天的減價活動於2027年11月29日開始。廣告說12月1日是最後一天。正確的最後一天是何月何日？解釋廣告所列的日期共幾天。"
    ],
    "hint": [
      "Number the dates starting with day 1.",
      "從第1天起逐日編號。"
    ],
    "solution": [
      "29 and 30 November are days 1 and 2. The advert stops on day 3, 1 December. Day 4 is 2 December.",
      "11月29、30日是第1、2天。廣告只列到第3天，即12月1日。第4天是12月2日。"
    ],
    "explain": true
  }
};
for(const l of lessons){
 l.practice.difficult=l.practice.difficult.map(q=>calendarReasoning[q.id]?{...(q.id==="cf-d1"?event(q.id,2028,4,29,5,"start"):q),...calendarReasoning[q.id]}:q);
}
const calendarPractice={
  "ce-n0": {
    "args": [
      2027,
      6,
      28,
      5,
      "count"
    ],
    "prompt": [
      "A swimming course runs daily from 28 June to 2 July 2027, including both dates. How many lessons are there?",
      "游泳班由2027年6月28日至7月2日每天上課一次，首尾兩天都計。共有多少課？"
    ],
    "hint": [
      "Find the last date in June before counting the July lessons.",
      "先找出6月最後一天，再數7月的課堂。"
    ],
    "solution": [
      "June has lessons on 28, 29 and 30 June. Add 1 and 2 July. There are 3 + 2 = 5 lessons.",
      "6月28、29、30日有3課，7月1、2日有2課，共3 + 2 = 5課。"
    ],
    "explain": true
  },
  "ce-n1": {
    "args": [
      2027,
      2,
      27,
      4,
      "count"
    ],
    "prompt": [
      "A library closes on 27 February 2027 and reopens on 3 March. How many days is it closed?",
      "圖書館由2027年2月27日起休館，3月3日重開。共休館多少天？"
    ],
    "hint": [
      "Decide whether the reopening day counts as a closed day.",
      "想想重開當天是否休館。"
    ],
    "solution": [
      "The library is closed on 27 and 28 February and on 1 and 2 March. It opens on 3 March, so only 4 days count.",
      "2月27、28日及3月1、2日休館，3月3日已重開，所以只計4天。"
    ],
    "explain": true
  },
  "ce-n2": {
    "args": [
      2028,
      2,
      28,
      3,
      "count"
    ],
    "prompt": [
      "Yan waters a plant once a day from 28 February to 1 March 2028, including both dates. How many times does she water it?",
      "欣欣由2028年2月28日至3月1日每天澆花一次，首尾兩天都計。她共澆花多少次？"
    ],
    "hint": [
      "Look at the last row of the February calendar.",
      "看看2月月曆的最後一行。"
    ],
    "solution": [
      "February 2028 has a 29th day. Count 28 February, 29 February and 1 March. That makes 3 times.",
      "2028年2月有29日。數2月28日、29日和3月1日，共3次。"
    ],
    "explain": true
  },
  "cf-n0": {
    "args": [
      2027,
      6,
      29,
      4,
      "start"
    ],
    "prompt": [
      "A four-day book fair closes at the end of 2 July 2027. On what date did it open? Give the month and day.",
      "書展連續舉行4天，2027年7月2日是最後一天。書展在何月何日開幕？"
    ],
    "hint": [
      "Label the closing date as day 4.",
      "把最後一天標為第4天。"
    ],
    "solution": [
      "Counting back from day 4 gives 2 July, 1 July, 30 June and 29 June. The fair opened on 29 June.",
      "由第4天倒數，依次是7月2日、7月1日、6月30日和6月29日。書展於6月29日開幕。"
    ],
    "explain": true
  },
  "cf-n1": {
    "args": [
      2027,
      7,
      30,
      5,
      "finish"
    ],
    "prompt": [
      "A five-day bus pass is valid from 30 July 2027, counting that day. What is the last date you can use it?",
      "一張巴士票由2027年7月30日起連續5天有效，當天算第1天。最後可在何月何日使用？"
    ],
    "hint": [
      "How many of the five days fall in July?",
      "5天之中有幾天在7月？"
    ],
    "solution": [
      "30 and 31 July use two days. The other three are 1, 2 and 3 August. The last day is 3 August.",
      "7月30、31日佔2天。餘下3天是8月1、2、3日，最後一天是8月3日。"
    ],
    "explain": true
  },
  "cf-n2": {
    "args": [
      2027,
      9,
      28,
      5,
      "start"
    ],
    "prompt": [
      "A team practises on five consecutive days. Its fifth practice is on 2 October 2027. On what date is its first practice?",
      "球隊連續5天每天練習一次。第5次在2027年10月2日。第1次在何月何日？"
    ],
    "hint": [
      "Count how many practices took place before October.",
      "先想想10月之前有多少次練習。"
    ],
    "solution": [
      "1 and 2 October are practices 4 and 5. The last three days of September are 28, 29 and 30 September. The first practice is on 28 September.",
      "10月1、2日是第4、5次。9月最後3天是28、29、30日，所以第1次練習在9月28日。"
    ],
    "explain": true
  }
};
for(const l of lessons){
 l.practice.normal=l.practice.normal.map(q=>{
  if(!calendarPractice[q.id])return q;
  const {args,...text}=calendarPractice[q.id];
  return {...event(q.id+'-r2',...args),...text};
 });
}
D.all=[...lessons.flatMap(l=>[...l.together,...Object.values(l.practice).flat()]),...check];root.MathQuizP2Calendar=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);
