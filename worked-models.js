/* Worked models are teaching material only. No attempt, scoring or storage hooks. */
(() => {
'use strict';
// Match the actual guided item. Only these examples need more than the original hint.
const solutions = {
 'p2-sequence/s-g1': [
  ['198 to 199 is one more. Keep adding 1.', '198 到 199 多了 1。繼續逐一加 1。'],
  ['199 + 1 = 200. One more makes 201, just as shown.', '199 + 1 = 200。再加 1 就是 201，跟題目相同。']],
 'p2-factuse/use-g1': [
  ['Each shelf holds 8 books. There are 6 equal groups of 8.', '每層放 8 本書。6 層就有 6 組，每組 8 本。'],
  ['8 + 8 + 8 + 8 + 8 + 8 = 48. Write 6 × 8 = 48 books.', '8 + 8 + 8 + 8 + 8 + 8 = 48。可以寫成 6 × 8 = 48（本）。']],
 'p2-lengthdistance/ld-g1': [
  ['Start at 0. Count the spaces between marks, without counting the starting mark.', '由 0 開始，數刻度之間的格數，起點不算一格。'],
  ['0 to 1, 1 to 2, 2 to 3. Three spaces of 1 m make 3 m.', '0 到 1、1 到 2、2 到 3。每格 1 米，3 格共 3 米。']],
 'p2-readrows/rows-g1': [
  ['Find the row labelled Book. Read across that row only.', '找出「書本」那一行，只數這一行的圖案。'],
  ['There are 2 symbols. Each stands for 1 card, so 1 + 1 = 2.', '有 2 個圖案，每個代表 1 張卡。1 + 1 = 2。']],
 'p2-readcolumns/cols-g1': [
  ['Find Ball at the bottom. Look straight up that column.', '在下方找到「球」，沿着這一直行往上數。'],
  ['Count 3 symbols. Each stands for 1 card, so 1 + 1 + 1 = 3.', '有 3 個圖案，每個代表 1 張卡。1 + 1 + 1 = 3。']],
 'p2-thousand/th-g1': [
  ['1 thousand and 3 hundreds make 1,000 + 300 = 1,300.', '1 個千和 3 個百合共 1,000 + 300 = 1,300。'],
  ['Add 2 tens and 6 ones. 1,300 + 20 + 6 = 1,326.', '再加 2 個十和 6 個一。1,300 + 20 + 6 = 1,326。']],
 'p2-readfour/rw-g1': [
  ['Write 1 in the thousands place. There are no hundreds or tens, so write two zeros.', '千位寫 1。沒有百和十，所以百位和十位各寫 0。'],
  ['Write 8 in the ones place. 1,000 + 8 = 1,008.', '個位寫 8。1,000 + 8 = 1,008。']],
 'p2-crossfour/cr-g1': [
  ['998, 999, 1,000. Each number is 1 more than the last.', '998、999、1,000，每個數都比前一個多 1。'],
  ['Add 1 to the ones place. 1,000 + 1 = 1,001.', '在個位加 1。1,000 + 1 = 1,001。']],
 'p2-largegroups/lg-g1': [
  ['The first group has 200. Add the second group to get 200 + 200 = 400.', '第一組有 200。加上第二組，200 + 200 = 400。'],
  ['Add the third group. 400 + 200 = 600. Write the totals in order.', '再加第三組，400 + 200 = 600。依次寫下每次的總數。']],
 'p2-countmoney/mc-g1': [
  ['Count the notes first. $100 + $20 + $10 = $130.', '先數紙幣，100 元 + 20 元 + 10 元 = 130 元。'],
  ['Add the dollar coins. $130 + $2 + $1 = $133.', '再加以元為單位的硬幣，130 元 + 2 元 + 1 元 = 133 元。'],
  ['50¢ + 20¢ + 10¢ = 80¢. That is less than another dollar.', '50 分 + 20 分 + 10 分 = 80 分，還不足 1 元。']],
 'p2-smallexchange/ms-g1': [
  ['The first tray has $100. The other tray already has $50 + $20 + $20 = $90.', '第一盤有 100 元，另一盤已有 50 元 + 20 元 + 20 元 = 90 元。'],
  ['The gap is $100 − $90 = $10. One $10 note fills it.', '還差 100 元 − 90 元 = 10 元。放入 1 張 10 元紙幣就剛好。']],
 'p2-largemoney/ml-g1': [
  ['Match the $1,000 note. One $500 note leaves $500 still to find.', '要換成 1,000 元。先放 1 張 500 元紙幣，還差 500 元。'],
  ['Add one more. $500 + $500 = $1,000, so count 2 notes.', '再放 1 張。500 元 + 500 元 = 1,000 元，共 2 張。']],
 'p2-subhundreds/sh-g1': [
  ['2 ones are too few to take away 7. Exchange 1 ten for 10 ones.', '個位的 2 不夠減 7。把 1 個十換成 10 個一。'],
  ['352 now has 3 hundreds, 4 tens and 12 ones.', '352 現在是 3 個百、4 個十和 12 個一。'],
  ['Ones: 12 − 7 = 5.', '個位：12 − 7 = 5。'],
  ['Tens: 4 − 2 = 2.', '十位：4 − 2 = 2。'],
  ['Hundreds: 3 − 1 = 2. Check by adding 225 + 127 = 352.', '百位：3 − 1 = 2。加法驗算：225 + 127 = 352。']],
 'p2-subzeros/sz-g1': [
  ['We need 8 ones. Both the ones and tens places are zero. Start with the hundreds.', '個位的 0 不夠減 8，十位也是 0。先從百位換。'],
  ['Exchange 1 hundred for 10 tens. We have 4 hundreds and 10 tens.', '把 1 個百換成 10 個十。現在有 4 個百和 10 個十。'],
  ['Exchange 1 ten for 10 ones. There are 9 tens left. 400 + 90 + 10 is still 500.', '把其中 1 個十換成 10 個一，還剩 9 個十。400 + 90 + 10 仍是 500。'],
  ['Ones: 10 − 8 = 2.', '個位：10 − 8 = 2。'],
  ['Tens: 9 − 6 = 3.', '十位：9 − 6 = 3。'],
  ['Hundreds: 4 − 2 = 2. Check by adding 232 + 268 = 500.', '百位：4 − 2 = 2。加法驗算：232 + 268 = 500。']],
 'p2-mixedsteps/mx-g1': [
  ['Start on the left. 256 + 167 = 423. Put 423 in the first box.', '從左邊開始，256 + 167 = 423。第一格填 423。'],
  ['Subtract 196 from that total. 423 − 196 = 227.', '從剛才的總數減去 196。423 − 196 = 227。']],
 'p2-eventstories/ev-g1': [
  ['Using paper leaves fewer sheets. 625 − 178 = 447 sheets left.', '用了紙，張數減少。625 − 178 = 447，還有 447 張。'],
  ['Receiving paper adds sheets. 447 + 96 = 543 sheets now.', '收到紙，張數增加。447 + 96 = 543，現在有 543 張。']],
 'p2-moneychange/ch-g1': [
  ['Count up from $3.80. Add 20¢ to reach $4.', '由 3 元 80 分往上數。加 20 分就到 4 元。'],
  ['From $4 to $10 is another $6. Put the two amounts together.', '由 4 元到 10 元還差 6 元。把兩次加上的錢合起來。'],
  ['Check: $3.80 + $6.20 = $10.', '驗算：3 元 80 分 + 6 元 20 分 = 10 元。']],
 'p2-share/ds-g1': [
  ['Give each of the 3 trays one counter at a time. Each round uses 3 counters.', '每次在 3 個盤子各放 1 個圓片，每輪用 3 個。'],
  ['3 + 3 + 3 + 3 = 12. After 4 rounds each tray has 4 and none are left.', '3 + 3 + 3 + 3 = 12。分了 4 輪，每盤有 4 個，沒有剩下。']],
 'p2-group/dg-g1': [
  ['Take out 3 counters for each full group. Count 3, 6, 9, 12.', '每 3 個圓片分成一組。逐組數：3、6、9、12。'],
  ['That makes 4 groups. 4 × 3 = 12, so 12 − 12 = 0 loose counters.', '共分成 4 組。4 × 3 = 12，12 − 12 = 0，沒有剩下。']],
 'p2-remainders/dr-g1': [
  ['Count in threes up to 14. Stop at 3, 6, 9, 12 because 15 is too many.', '每次數 3 個：3、6、9、12。下一個是 15，已超過 14。'],
  ['4 groups use 12. That leaves 14 − 12 = 2, too few for another group of 3.', '4 組用了 12 個。14 − 12 = 2，剩下 2 個，不夠再分一組。']],
 'p2-divcheck/dc-g1': [
  ['Count rows of 4. One row has 4, two rows have 8 and three have 12.', '每行有 4 個。1 行有 4 個，2 行有 8 個，3 行有 12 個。'],
  ['3 × 4 = 12, so 12 ÷ 4 = 3.', '3 × 4 = 12，所以 12 ÷ 4 = 3。']],
 'p2-divzeroone/dz-g1': [
  ['There are 4 trays but no counters. Each tray gets 0.', '有 4 個盤子，但沒有圓片。每盤分到 0 個。'],
  ['Nothing is left either. 0 ÷ 4 = 0 with remainder 0.', '也沒有剩下。0 ÷ 4 = 0，餘數是 0。']],
 'p2-divstories/dt-g1': [
  ['Give 3 stickers to each child. 5 × 3 = 15 stickers used.', '每人分 3 張貼紙。5 × 3 = 15，共分去 15 張。'],
  ['17 − 15 = 2. Two stickers cannot cover another round for 5 children, so the teacher keeps them.', '17 − 15 = 2。剩下 2 張，不夠 5 人每人再分 1 張，交給老師保留。']],
 'p2-readminutes/mr-g1': [
  ['The short hand has just passed 3. The hour is 3.', '短針剛過 3，是 3 時多。'],
  ['Count from 12. The long hand is 2 ticks past the 1. That is 5 + 2 = 7 minutes.', '從 12 開始數。長針過了 1 再走 2 小格，共 5 + 2 = 7 分。']],
 'p2-digitaltime/md-g1': [
  ['Read the number on the left of the colon. The hour is 9.', '先看冒號左邊，是 9 時。'],
  ['The two digits on the right are 06. That means 6 minutes.', '右邊的 06 表示 6 分。']],
 'p2-finishingtime/mf-g1': [
  ['Start at 3:20. Add 10 minutes to reach 3:30.', '從 3 時 20 分開始，加 10 分鐘，到 3 時 30 分。'],
  ['15 − 10 = 5 minutes left. Add 5 minutes to reach 3:35.', '還有 15 − 10 = 5 分鐘。再加 5 分鐘，到 3 時 35 分。']],
 'p2-elapsedminutes/me-g1': [
  ['From 4:05 to 4:15 is 10 minutes. From 4:15 to 4:25 is 10 more.', '從 4 時 05 分到 4 時 15 分是 10 分鐘，再到 4 時 25 分又過了 10 分鐘。'],
  ['Add both parts. 10 + 10 = 20 minutes.', '兩段時間合共 10 + 10 = 20 分鐘。']],
 'p2-monthlengths/cm-g0': [
  ['Find January. Follow the dates from 1 to the last numbered box.', '找出一月。由 1 日順着日期看到最後一個有數字的格。'],
  ['The last date is 31. Ignore empty boxes, so January has 31 days.', '最後是 31 日。空格不算，一月共有 31 天。']],
 'p2-commonleap/cy-g0': [
  ['February ends on the 28th. There is no 29 February, so 2027 is a common year.', '二月最後一天是 28 日。沒有 2 月 29 日，所以 2027 年是平年。'],
  ['A common year has 365 days. A leap year has one extra day.', '平年有 365 天。閏年才多一天。']],
 'p2-eventdays/ce-g0': [
  ['Count 10 January as day 1. Then 11 January is day 2.', '1 月 10 日也要算，是第 1 天。1 月 11 日是第 2 天。'],
  ['12 January is day 3. Both end dates count, so there are 3 days.', '1 月 12 日是第 3 天。頭尾兩天都算，共有 3 天。']],
 'p2-eventdates/cf-g0': [
  ['Day 1 is 29 April. Day 2 is 30 April, the last day of the month.', '第 1 天是 4 月 29 日，第 2 天是 4 月 30 日，剛好是四月的最後一天。'],
  ['Move to May. Day 3 is 1 May and day 4 is 2 May.', '接着看五月。第 3 天是 5 月 1 日，第 4 天是 5 月 2 日。']]
};

const labels = {
 'p2-factuse/use-g1':['6 × 8 = 48 books','6 × 8 = 48（本）'], 'p2-lengthdistance/ld-g1':['3 m','3 米'],
 'p2-largegroups/lg-g1':['200 → 400 → 600','200 → 400 → 600'], 'p2-countmoney/mc-g1':['$133.80','133 元 80 分'],
 'p2-smallexchange/ms-g1':['1 note','1 張'], 'p2-largemoney/ml-g1':['2 notes','2 張'],
 'p2-mixedsteps/mx-g1':['423 → 227','423 → 227'], 'p2-eventstories/ev-g1':['447 sheets → 543 sheets','447 張 → 543 張'],
 'p2-moneychange/ch-g1':['$6.20','6 元 20 分'], 'p2-share/ds-g1':['4 in each tray, 0 left','每盤 4 個，餘 0 個'],
 'p2-group/dg-g1':['4 groups, 0 left','4 組，餘 0 個'], 'p2-remainders/dr-g1':['4 remainder 2','商是 4，餘數是 2'],
 'p2-divzeroone/dz-g1':['0 remainder 0','商是 0，餘數是 0'], 'p2-divstories/dt-g1':['3 each, 2 left','每人 3 張，剩下 2 張'],
 'p2-readminutes/mr-g1':['3:07','3 時 7 分'], 'p2-digitaltime/md-g1':['9:06','9 時 6 分'], 'p2-finishingtime/mf-g1':['3:35','3 時 35 分'],
 'p2-elapsedminutes/me-g1':['20 minutes','20 分鐘'], 'p2-monthlengths/cm-g0':['31 days','31 天'], 'p2-commonleap/cy-g0':['365 days','365 天'],
 'p2-eventdays/ce-g0':['3 days','3 天'], 'p2-eventdates/cf-g0':['2 May','5 月 2 日']
};
function solution(lesson,q,zh) {
 const key = lesson.id + '/' + q.id;
 if (!Object.hasOwn(solutions,key)) return null;
 return {steps:solutions[key].map(line=>line[+zh]),answer:labels[key]?.[+zh]};
}

// Each model below has its own prompt, evidence and explanation. Practice data stays intact.
// Pairs are ordered English, Traditional Chinese. All diagram labels are author-supplied constants.
const svg=(desc,inside)=>'<svg class="mq-sketch" viewBox="0 0 260 126" role="img" aria-label="'+desc+'">'+inside+'</svg>';
const box=(s)=>'<div class="mq-demo-strip">'+s+'</div>';
const dot=(x,y,label)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#0b6955"/><text x="'+(x+10)+'" y="'+(y+5)+'">'+label+'</text>';
function map(zh,north,x,y,end='B',start='A'){
 const desc=(zh?'北方指向':'North points ')+north+' '+start+' • '+end+' '+(x<0?'←':x>0?'→':'')+(y<0?'↑':y>0?'↓':'');
 return svg(desc,'<text x="20" y="30">'+(zh?'北':'N')+' '+north+'</text><path d="M133 63h'+x+'M133 63v'+y+'M133 63l'+x+' '+y+'" fill="none" stroke="#578e91" stroke-width="2" stroke-dasharray="4 3"/>'+dot(133,63,start)+dot(133+x,63+y,end));
}
const shapes=(alt,d)=>svg(alt,'<path d="'+d+'" stroke="#186554" stroke-width="3" fill="#b9ecdc" stroke-linejoin="round"/>');
const fresh = {
 solidexplore:[
  ['A can stands on its flat end. How can we make it roll?', '罐子直立在平面上。怎樣放才容易滾動？'],
  ['Lay it on its curved side.', '把罐子橫放，讓曲面貼着桌面。'],
  ['A flat end can slide. Turn the can so its curved side touches the table.', '平面貼着桌面時，罐子可以滑動。把罐子轉到曲面貼着桌面。'],
  ['Give it a little push. The curved side rolls along the table.', '輕輕一推，罐子便沿着曲面滾動。'],
  z=>svg(z?'直立和橫放的圓柱體':'Upright and sideways cylinders','<g stroke="#226054" stroke-width="3" fill="#b9ecdc"><path d="M27 28v66a28 10 0 0 0 56 0V28"/><ellipse cx="55" cy="28" rx="28" ry="10"/><path d="M155 48h66a13 28 0 0 1 0 56h-66"/><ellipse cx="155" cy="76" rx="13" ry="28"/></g><text x="100" y="70">→</text>')],
 countsteps:[
  ['Count on by ones. What comes after 6?', '逐一往上數。6 後面是甚麼數？'],['7','7'],
  ['Start at 5. One more is 6.', '從 5 開始。多 1 就是 6。'],
  ['One more is 7. Then comes 8.', '再多 1 就是 7。接着是 8。'],()=>box('5　6　?　8')],
 order20:[
  ['Where is the star counting from the left?', '從左邊數起，星星排第幾？'],['Third','第 3'],
  ['Start at the left circle. It is first.', '從最左邊的圓形開始，它排第 1。'],
  ['The next circle is second. The star comes third.', '下一個圓形排第 2。星星排第 3。'],()=>box('●　●　★　●　●')],
 pair20:[
  ['Pair up 5 counters. How many are left alone?', '把 5 個圓片兩個一對地配好。剩下多少個未能配對？'],['1 counter','1 個'],
  ['Make 2 pairs. They use 2 + 2 = 4 counters.', '配成 2 對，用了 2 + 2 = 4 個圓片。'],
  ['5 − 4 = 1. One counter has no partner.', '5 − 4 = 1。還有 1 個找不到伙伴。'],()=>box('●●　●●　●')],
 split18:[
  ['Join 2 red beads and 5 blue beads. How many beads are there?', '把 2 粒紅珠和 5 粒藍珠放在一起。共有多少粒？'],['7 beads','7 粒'],
  ['Start at 5. Count on twice.', '從 5 開始，再往上數兩次。'],
  ['6, 7. The whole is 2 + 5 = 7.', '6、7。合起來是 2 + 5 = 7。'],()=>box('<span style="color:#ae4232">●●</span>　<span style="color:#175994">●●●●●</span>')],
 swapjoin:[
  ['Does swapping 1 + 3 to 3 + 1 change the total?', '把 1 + 3 換成 3 + 1，總數會改變嗎？'],['Both make 4.','兩者都是 4。'],
  ['1 and 3 make 4. Move the single counter to the other side.', '1 加 3 是 4。把單獨的圓片移到另一邊。'],
  ['There are still 4 counters. 3 + 1 = 4.', '圓片仍有 4 個。3 + 1 = 4。'],()=>box('●　●●●　→　●●●　●')],
 zeromoves:[
  ['There are 9 shells. No more arrive. How many now?', '有 9 個貝殼，沒有再添。現在有多少個？'],['9 shells','9 個'],
  ['No more means we add 0.', '沒有再添，即是加 0。'],
  ['The number stays the same. 9 + 0 = 9.', '數量不變。9 + 0 = 9。'],()=>box('9 + 0 = ?')],
 'p2-compare':[
  ['Which number is larger, 462 or 426?', '462 和 426，哪個數較大？'],['462 > 426','462 > 426'],
  ['Both have 4 hundreds, so compare the tens.', '兩個數都有 4 個百，再比較十位。'],
  ['6 tens are more than 2 tens. We can stop here.', '6 個十比 2 個十多，不用再比較個位。'],()=>box('4<b>6</b>2　?　4<b>2</b>6')],
 'p2-basenames':[
  ['A prism has this base. What is the name of the prism?', '柱體的底面如下。這個柱體叫甚麼？'],['Triangular prism','三角柱體'],
  ['Trace the base. Count its 3 straight sides.', '沿着底面的邊數一數，有 3 條直邊。'],
  ['The base is a triangle. Name the prism after its base.', '底面是三角形。用底面的形狀為柱體命名。'],z=>shapes(z?'柱體的底面':'Base of the prism','M48 104L99 16L212 104Z')],
 'p2-onemetre':[
  ['Four strips are each 25 cm long. Do they make a metre?', '4 條紙帶，每條長 25 厘米。接起來有 1 米嗎？'],['Yes, 100 cm = 1 m.','有，100 厘米 = 1 米。'],
  ['Join the ends with no gaps. Two strips make 25 + 25 = 50 cm.', '把紙帶首尾相接，不留空隙。兩條長 25 + 25 = 50 厘米。'],
  ['Two pairs make 50 + 50 = 100 cm.', '兩對合共 50 + 50 = 100 厘米。'],()=>box('25 | 25 | 25 | 25')],
 'p2-measuretools':[
  ['A shelf is 24 cm longer than a metre ruler. How long is it in centimetres?', '用米尺量層板的長度，量了一整米後還有24厘米。層板長多少厘米？'],['124 cm', '124厘米'],
  ['Line up zero with one end. Mark where the 100 cm line reaches. Move zero to that mark, leaving no gap or overlap.', '把零刻度對準層板一端，在100厘米處做記號。把零刻度移到記號上，不留空隙，也不重疊。'],
  ['One full metre is 100 cm. The shelf is 100 + 24 = 124 cm long.', '1米等於100厘米。層板長100＋24＝124厘米。']],
 'p2-bodyruler':[
  ['My usual step is 50 cm. About how far are 4 steps?', '我平常一步約長 50 厘米。走 4 步大約有多遠？'],['About 2 m','約 2 米'],
  ['Two steps are about 50 + 50 = 100 cm, or 1 m.', '兩步約長 50 + 50 = 100 厘米，即 1 米。'],
  ['Two more steps add about 1 m. Steps can vary, so this is an estimate.', '再走兩步約多 1 米。每步長度可能不同，所以這是估計。']],
 'p2-metreestimate':[
  ['A bench looks as long as 3 mats. Each mat is 60 cm. Estimate the length.', '長椅看來約有 3 張地墊那麼長。每張長 60 厘米。估計長椅有多長。'],['About 180 cm','約 180 厘米'],
  ['Picture 3 mats end to end. 60 + 60 + 60 = 180.', '想像把 3 張地墊首尾相接。60 + 60 + 60 = 180。'],
  ['Write your estimate before measuring. Then compare it with the measured length.', '先記下估計，再量度，比較兩個結果。']],
 'p2-chartparts':[
  ['Each star stands for one book. How many books did we read?', '每顆星代表 1 本書。我們讀了多少本？'],['4 books','4 本'],
  ['The key tells us to count one book for each star.', '圖例說明每顆星代表 1 本書。'],
  ['Count the stars from left to right. 1, 2, 3, 4.', '從左到右逐顆數：1、2、3、4。'],()=>box('★　★　★　★')],
 'p2-buildcharts':[
  ['There are 3 red cards and 2 green cards. Each dot stands for one card. Is this chart right?', '紅卡有 3 張，綠卡有 2 張。每個圓點代表 1 張卡。這張圖對嗎？'],['Add one dot to the red row.','紅卡那一行要加 1 個圓點。'],
  ['The green row has 2 dots. That matches.', '綠卡一行有 2 個圓點，數目正確。'],
  ['The red row has 2 dots. It needs 3, so 1 is missing.', '紅卡一行只有 2 個圓點，應有 3 個，少了 1 個。'],z=>box(z?'紅卡　● ●<br>綠卡　● ●':'Red　 ● ●<br>Green　● ●')],
 'p2-linedistance':[
  ['Which path from the dot to the wall is shorter?', '從圓點到牆，哪條路較短？'],['Path A','路線 A'],
  ['Find the small square. It marks a right angle where A meets the wall.', '找出小方格。它表示路線 A 和牆相交成直角。'],
  ['The path at a right angle is the shortest one to the wall.', '從一點到一條直線，垂直的路線最短。'],z=>svg(z?'路線 A 與牆垂直，B 斜向牆':'A meets the wall at a right angle. B is slanted.','<path d="M26 106H235M70 106V18L199 106M70 94h12v12" fill="none" stroke="#216a58" stroke-width="3"/><circle cx="70" cy="18" r="5"/><text x="43" y="70">A</text><text x="146" y="56">B</text>')],
 'p2-makequads':[
  ['Can strips of 3, 5, 3 and 5 cm make a square without cutting?', '用長 3、5、3、5 厘米的紙條，不剪短，可以拼成正方形嗎？'],['No. They can make a rectangle.','不可以。可以拼成長方形。'],
  ['A square needs four equal sides. Here 3 cm and 5 cm are different.', '正方形的四條邊一樣長。3 厘米和 5 厘米不同。'],
  ['Put equal strips opposite each other. Make all four corners right angles.', '把一樣長的紙條放在相對的位置，讓四個角都是直角。'],z=>shapes(z?'兩長兩短的紙條':'Two long and two short strips','M55 18H205V108H55Z')],
 'p2-cardinal':[
  ['You face north and turn right a quarter turn. Which compass letter shows your new direction?', '你面向北方，向右轉四分之一圈。現在面向哪個方向？用英文字母表示。'],['E','E'],
  ['Point up towards north on the compass. Turn right to face east.', '在方向圖上指向上方的北，再向右轉，便是東。'],
  ['The first letter of east is E.', '東方的英文是 East，簡寫是 E。'],()=>box('N ↑　→ ?')],
 'p2-northarrow':[
  ['North points left. The park is directly to the right of the shop. Which direction is that?', '北箭嘴指向左。公園在商店的正右方，這是哪個方向？'],['South','南方'],
  ['Find the north arrow. It points left on this map.', '找出北箭嘴，這幅圖的北方在左邊。'],
  ['South is opposite north. Here south points right, towards the park.', '南與北相反，所以南方在右邊，正是公園的方向。'],z=>box(z?'北 ←<br>商店　→　公園':'N ←<br>Shop　→　Park')],
 'p4-coversurface':[
  ['Which do we measure to paint the front of this sign, area or perimeter?', '要把招牌的正面塗上顏色，應量度面積還是周界？'],['Area','面積'],
  ['Paint covers the whole shaded face.', '顏料要蓋滿整個着色的面。'],
  ['Area measures how much surface we cover. Perimeter measures only the distance around the edge.', '面積表示要覆蓋的面有多大。周界只表示沿着邊走一圈的長度。'],z=>shapes(z?'着色的招牌':'Shaded sign','M35 22H177L225 63L177 104H35Z')],
 'p4-comparethroughthird':[
  ['A red tile covers less than a blue tile. The blue tile covers less than a green tile. Which covers most?', '紅磚的面積比藍磚小，藍磚的面積比綠磚小。哪塊磚的面積最大？'],['Green','綠磚'],
  ['Use blue as the middle step. Red is smaller than blue.', '用藍磚作中間比較。紅磚比藍磚小。'],
  ['Green is larger than blue, so it must also be larger than red.', '綠磚比藍磚大，所以也比紅磚大。'],z=>box(z?'紅 < 藍 < 綠':'Red < Blue < Green')],
 'p4-squareunits':[
  ['Every small square has sides of 1 cm. What area do these tiles cover?', '每個小正方形的邊長是 1 厘米。這些磚共覆蓋多少面積？'],['6 cm²','6 平方厘米'],
  ['Each small square covers 1 cm². Count 3 squares in the top row.', '每格的面積是 1 平方厘米。上面一行有 3 格。'],
  ['The bottom row adds another 3. Together they cover 3 + 3 = 6 cm².', '下面一行也有 3 格。合共 3 + 3 = 6 平方厘米。'],z=>shapes(z?'每行 3 格，共 2 行':'Two rows of three unit squares','M55 13H205V113H55ZM105 13V113M155 13V113M55 63H205')],
 'p4-rectanglearea':[
  ['A card is 6 cm long and 3 cm wide. What is its area?', '卡紙長 6 厘米，闊 3 厘米。面積是多少？'],['18 cm²','18 平方厘米'],
  ['One row fits 6 squares of 1 cm². There are 3 rows.', '每行可放 6 個面積為 1 平方厘米的正方形，共有 3 行。'],
  ['Multiply length by width. 6 × 3 = 18.', '長乘闊，6 × 3 = 18。'],z=>shapes(z?'長是闊的兩倍':'Rectangle twice as long as it is wide','M40 18H220V108H40Z')],
 'p4-spotrhombus':[
  ['A kite has sides of 5, 5, 3 and 3 cm. Is it a rhombus?', '風箏形的四邊分別長 5、5、3 和 3 厘米。它是菱形嗎？'],['No','不是'],
  ['A rhombus has four sides of the same length.', '菱形的四條邊都一樣長。'],
  ['The kite has two pairs of equal sides, but 5 cm and 3 cm differ.', '這個風箏形有兩對等長的邊，但 5 厘米和 3 厘米不相等。'],z=>shapes(z?'兩條長邊和兩條短邊的風箏形':'Kite with two longer and two shorter sides','M130 9L166 92L130 116L94 92Z')],
 'p4-allshapenames':[
  ['A tile is 7 cm by 2 cm and has four right angles. Is it a rectangle, a parallelogram or both?', '磚長 7 厘米，闊 2 厘米，有四個直角。它是長方形、平行四邊形，還是兩者都是？'],['Both names fit.','兩者都是。'],
  ['Four right angles make this quadrilateral a rectangle.', '這個四邊形有四個直角，所以是長方形。'],
  ['Both pairs of opposite sides are parallel, so it is also a parallelogram.', '兩組對邊分別平行，所以它也是平行四邊形。'],z=>shapes(z?'長方形磚':'Rectangular tile','M25 33H235V93H25Z')],
 'p4-shapeclaims':[
  ['Is every quadrilateral a rectangle?', '每個四邊形都是長方形嗎？'],['No','不是'],
  ['A single example that breaks the rule is enough. Count the four sides here.', '找出一個反例便可以。數一數，圖形有四條邊。'],
  ['The corners are not all right angles. This quadrilateral is not a rectangle.', '它的角並非全是直角。這個四邊形不是長方形。'],z=>shapes(z?'上窄下闊的四邊形':'Quadrilateral with a shorter top edge','M92 22H168L222 104H38Z')],
 'p4-cutcorners':[
  ['Cut a 7 cm by 3 cm rectangle along the dashed line. Where is the right angle in each triangle?', '沿虛線剪開長 7 厘米、闊 3 厘米的長方形。兩個三角形的直角在哪裏？'],['Top right and bottom left','右上角和左下角'],
  ['The cut joins the top left and bottom right corners.', '剪線連接左上角和右下角。'],
  ['Each triangle keeps one uncut corner of the rectangle. Both are right angles.', '每個三角形都保留了長方形一個沒有剪開的角。這兩個角都是直角。'],z=>svg(z?'從左上角向右下角剪':'A cut from top left to bottom right','<rect x="25" y="18" width="210" height="90" fill="#b9ecdc" stroke="#186554" stroke-width="3"/><path d="M25 18L235 108" stroke="#8b420b" stroke-width="3" stroke-dasharray="6 4"/>')],
 'p4-repairfitting':[
  ['These pieces leave a white gap. How can we fill the outline?', '這兩塊拼圖之間留有空隙。怎樣才能剛好填滿虛線框？'],['Slide the right piece left.','把右邊的一塊向左移。'],
  ['The left piece fits. The right piece sticks out by the width of the gap.', '左邊的一塊放對了。右邊突出部分的闊度剛好等於空隙的闊度。'],
  ['Slide the right piece until the two edges touch. Check for gaps and overlaps.', '把右邊的一塊向左移，直到兩邊貼齊。檢查有沒有空隙或重疊。'],z=>svg(z?'右邊的拼塊超出虛線框':'Right tile extends beyond the outline','<rect x="23" y="20" width="87" height="84" fill="#a3e3d1"/><rect x="145" y="20" width="87" height="84" fill="#ffcb74"/><rect x="23" y="20" width="174" height="84" fill="none" stroke="#144a47" stroke-width="3" stroke-dasharray="6 4"/>')],
 'p4-eightpoints':[
  ['From O, which way is the lake L?', '從 O 看，湖泊 L 在哪個方向？'],['South-east (SE)','東南方（SE）'],
  ['North points up. From O, L is down and to the right.', '北方在上。從 O 看，L 在右下方。'],
  ['Down is south and right is east. Halfway between them is south-east.', '下方是南，右方是東。兩者正中間就是東南。'],z=>map(z,'↑',42,42,'L','O')],
 'p4-fromaplace':[
  ['Start at the library L. Which direction is the park P?', '從圖書館 L 看，公園 P 在哪個方向？'],['North-west (NW)','西北方（NW）'],
  ['Start your finger at L. Move up and left to P.', '手指先放在 L，向左上方移到 P。'],
  ['North is up and west is left. The park is north-west of the library.', '上方是北，左方是西。公園在圖書館的西北方。'],z=>map(z,'↑',-42,-42,'P','L')],
 'p4-reversedirection':[
  ['The shop S is south-west of home H. From the shop, which way is home?', '商店 S 在家 H 的西南方。從商店看，家在哪個方向？'],['North-east (NE)','東北方（NE）'],
  ['Change the starting point. Trace from S back to H.', '換個起點。從 S 沿線返回 H。'],
  ['The return direction is opposite to south-west. It is north-east.', '回程的方向與西南相反，就是東北。'],z=>map(z,'↑',-42,42,'S','H')],
 'p4-turnthemap':[
  ['North points right. From X, which direction is Y?', '北箭嘴指向右。從 X 看，Y 在哪個方向？'],['East','東方'],
  ['Follow the north arrow to the right. Turn a quarter turn clockwise to find east.', '跟着北箭嘴指向右，再順時針轉四分之一圈，便是東。'],
  ['East points down on this map. Y is directly below X.', '這幅圖的東方在下。Y 就在 X 的正下方。'],z=>map(z,'→',0,43,'Y','X')],
 'p4-usecompass':[
  ['A compass is level and the needle has settled. The path points halfway between north and east. Which way is it?', '指南針放平後，指針已停定。小路指向北和東正中間，是哪個方向？'],['North-east (NE)','東北方（NE）'],
  ['Find north and east. The angle between them is a right angle.', '找出北和東。兩者之間是直角。'],
  ['The path splits it into two equal angles. Read NE on the compass.', '小路把直角分成兩個相等的角。指南針上是 NE。'],z=>svg(z?'小路在北和東之間':'Path between north and east','<path d="M110 26V98H182" stroke="#176555" stroke-width="3" fill="none"/><path d="M110 98L166 42" stroke="#8b420b" stroke-width="3" stroke-dasharray="6 4"/><text x="104" y="20">N</text><text x="192" y="104">E</text>')]
};

function model(id,zh) {
 const row=fresh[id];
 if(!row)return null;
 const lang=+zh;
 return {text:row[0][lang],answer:row[1][lang],steps:[row[2][lang],row[3][lang]],picture:row[4]?.(zh)||''};
}

// Top row and visible result evolve with the existing buddy step reader.
const exchanges={
 'p2-subzeros':{take:[2,6,8],answer:[2,3,2],rows:[[5,0,0],[4,10,0],[4,9,10]]},
 'p2-subhundreds':{take:[1,2,7],answer:[2,2,5],rows:[[3,5,2],[3,4,12]]}
};
function board(id,zh) {
 if (!exchanges[id])return '';
 const names=zh?['百','十','個']:['Hundreds','Tens','Ones'];
 return '<table class="mq-exchange" data-exchange="'+id+'"><caption>'+(zh?'換一換，總值不變':'Same number, different groups')+'</caption><thead><tr><th></th>'+
  names.map(s=>'<th scope="col">'+s+'</th>').join('')+'</tr></thead><tbody>'+
  ['','−','='].map((s,i)=>'<tr><th scope="row">'+s+'</th>'+ (i===0?exchanges[id].rows.at(-1):i===1?exchanges[id].take:exchanges[id].answer).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function paintBoard(table,count){
 const m=exchanges[table.dataset.exchange], n=m.rows.length;
 const pos=count?Math.min(count,n+3):n+3;
 const top=m.rows[Math.min(pos,n)-1], prev=m.rows[Math.max(0,pos-2)];
 for (const [r,row] of [...table.tBodies[0].rows].entries()) {
  for(let i=0;i<3;i++){
   const cell=row.cells[i+1],value=String(r===0?top[i]:r===1?m.take[i]:pos>=n+3-i?m.answer[i]:'?');
   if(cell.textContent!==value)cell.textContent=value;
   const active=count>0&&count<=n+3&&(pos<=n?r===0&&prev[i]!==top[i]:i===n+3-pos);
   cell.classList.toggle('mq-changing',active);
  }
 }
}
// Prompt a child to revisit their first mismatching column without giving away the answer.
function retry(id,q,value,zh) {
 if(!exchanges[id]||q.type!=='number'||q.ops!=='-'||q.a?.length!==2)return '';
 const [a,b]=q.a,ones=a%10,tens=Math.floor(a/10)%10,exchange=ones<b%10;
 const correct=Number(q.answer),given=Number(value),T=(a,b)=>zh?b:a;
 if(given%10!==correct%10){
  if(exchange&&tens===0)return T('The tens place is empty. Exchange one hundred for 10 tens. Now turn one ten into 10 ones and subtract the ones.','十位是 0。先把 1 個百換成 10 個十，再把 1 個十換成 10 個一。現在試減個位。');
  if(exchange)return T('Exchange one ten for 10 ones before subtracting the ones.','先把 1 個十換成 10 個一，再減個位。');
  return T('Look at the ones first. Subtract the bottom digit from the top digit.','先看個位。用上面的數字減去下面的數字。');
 }
 if(Math.floor(given/10)%10!==Math.floor(correct/10)%10){
  if(exchange&&tens===0)return T('You used one of the 10 tens to make ones. How many tens are left before you subtract?','剛才用 10 個十中的 1 個十換成了 10 個一。未減之前，還有多少個十？');
  if(exchange)return T('You traded a ten for ones. Remember to take that ten away before subtracting the tens.','你已經把 1 個十換成 10 個一。十位少了 1，現在再減。');
  return T('Compare the tens. If there are too few, exchange a hundred for 10 tens.','比較十位。不夠減時，把 1 個百換成 10 個十。');
 }
 return T('Check the hundreds. Did you exchange a hundred for tens? Add your answer to the smaller number to check.','檢查百位。剛才有沒有把 1 個百換成 10 個十？把你的答案加上減數驗算。');
}
window.MathQuizWorkedModels={solution,model,board,paintBoard,retry};
})();
