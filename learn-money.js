/* Original P1 1M2 tasks. Labelled tokens support practice, not real-coin recognition. */
((root)=>{'use strict';
const pair=(en,zh)=>[en,zh],label=n=>n<100?n+'¢':'$'+n/100;
const words=n=>{const d=Math.floor(n/100),c=n%100;return pair(d?(d+' dollar'+(d===1?'':'s')+(c?' and '+c+' cents':'')):c+' cents',d?(d+'元'+(c?c+'分':'')):c+'分');};
const price=n=>'$'+Math.floor(n/100)+'.'+String(n%100).padStart(2,'0');
const pic=(coins=[],extra={})=>({kind:'money',coins,...extra});
const item=(id,lesson,en,zh,answer,whyEn,whyZh,visual)=>({id,lesson,prompt:pair(en,zh),answer,why:pair(whyEn,whyZh),visual});
const lessons=[
 {id:'coinvalues',title:pair('Meet Hong Kong coins','認識香港硬幣'),goal:pair('Read a coin’s value and distinguish dollars from cents.','讀取幣值，分辨元與分。'),steps:[
  {title:pair('Seven everyday coin values','七種日常幣值'),text:pair('Hong Kong’s everyday coins are 10¢, 20¢, 50¢, $1, $2, $5 and $10. These labelled tokens help us practise their values.','香港日常使用的硬幣有一毫、二毫、五毫、一元、二元、五元及十元。這些標值圖示幫助我們練習幣值。'),visual:pic([10,20,50,100,200,500,1000],{catalog:true})},
  {title:pair('Read the unit too','連單位一起讀'),text:pair('¢ means cents; $ means dollars here. 20¢ is twenty cents (二毫); $2 is two dollars. They are different values. One dollar is one hundred cents.','¢ 表示分，$ 表示元。10¢ 讀作一毫，20¢ 讀作二毫。$2 讀作二元。'),visual:pic([20,200])},
  {title:pair('Read the two coins','讀兩枚硬幣的幣值'),text:pair('Look at the two coins. Find 50¢ and $5. Read each value aloud.','看看兩枚硬幣。找出 50¢ 和 $5，再讀出它們的幣值。'),visual:pic([50,500])}
 ]},
 {id:'pricetags',title:pair('Read prices and count coins','讀價錢、數硬幣'),goal:pair('Say prices and coin totals in dollars and cents, up to $10.','用元和分讀價錢及硬幣總值，不超過十元。'),steps:[
  {title:pair('Say dollars and cents','用元和分讀'),text:pair('Say $4.20 aloud: four dollars and twenty cents. No price writing or decimal-place explanation is needed.','讀出$4.20：四元二十分，或四元二毫。不用寫價錢或解釋小數位。'),visual:pic([],{price:420})},
  {title:pair('Zero cents is still a price','沒有零錢的價目'),text:pair('$6.00 means six dollars. $0.70 means seventy cents. Read the whole price, including both sides of the dot.',' $6.00表示六元；$0.70表示七十分（七毫）。看清楚點兩旁的數字，讀出完整價錢。'),visual:pic([],{tags:[600,70]})},
  {title:pair('Count each coin once','每枚只數一次'),text:pair('Count the dollar coins: two dollars and one dollar make three dollars. Then fifty cents and twenty cents make seventy cents. Total: three dollars and seventy cents.','先數元：二元和一元共三元。再數分：五十分和二十分共七十分。合共三元七十分。'),visual:pic([200,100,50,20])}
 ]},
 {id:'coinequal',title:pair('Exchange coins','換幣，總值不變'),goal:pair('Change the coins while keeping the same total value.','換用不同硬幣，保持總值相同。'),steps:[
  {title:pair('Small coins can match one dollar','小幣也能湊一元'),text:pair('Two 50¢ coins equal $1. Exchange only 10¢, 20¢, 50¢ and $1 here. Count their value, not just how many coins.','兩枚五毫等於一元。這裏只換一毫、二毫、五毫和一元，要數總值，不只數枚數。'),visual:pic([50,50],{target:100})},
  {title:pair('Make ten dollars','元幣湊出十元'),text:pair('These four coins make ten dollars. Exchange only within $1, $2, $5 and $10 in this group.','五元、二元、二元及一元合共十元。這組只用一元、二元、五元及十元換幣。'),visual:pic([500,200,200,100],{target:1000})},
  {title:pair('Same value','枚數多，不一定錢多'),text:pair('One $5 coin is worth the same as five $1 coins. Count both groups: the value stays five dollars.','一枚五元和五枚一元的總值相同。枚數改變，總值仍是五元。換幣前後都數一次，核對總值。'),visual:pic([100,100,100,100,100],{target:500})}
 ]}
];
const values=[10,20,50,100,200,500,1000,20,200,50,100,10],other=[100,200,500,10,20,50,100,200,20,500,10,100];
const amounts=[420,600,70,250,1000,80,530,300,910,50,680,100];
const trays=[[200,200,20],[500,100],[50,20],[200,50],[500,500],[50,20,10],[500,20,10],[200,100],[500,200,200,10],[50],[500,100,50,20,10],[100]];
const swaps=[[100,50],[500,100],[100,20],[1000,500],[50,10],[1000,200],[20,10],[200,100],[100,10],[1000,100],[100,50],[500,100]];
function question(lesson,index,seed=0){const k=(index+seed)%12;
 if(lesson==='coinvalues'){const n=values[k],opts=k%2?[other[k],n]:[n,other[k]],a=opts.indexOf(n)+1,w=words(n),hk=n<100?({10:'一毫',20:'二毫',50:'五毫'}[n]):w[1];return item('coinvalues-'+k,lesson,`Which token means ${w[0]}? Write 1 or 2.`,`哪枚硬幣值${hk}？填 1 或 2。`,a,`Choose ${a}: ${label(n)} means ${w[0]}. Read the unit as well as the number.`,`選 ${a}。${label(n)} 表示${hk}。看看數字，也看看單位。`,pic(opts,{numbered:true}));}
 if(lesson==='pricetags'){const n=amounts[k],wrong=n<100?n*10:n===1000?100:n-10,opts=k%2?[wrong,n]:[n,wrong],a=opts.indexOf(n)+1,w=words(n),count=k%2===1;return item('pricetags-'+k,lesson,count?'Count the coins. Which reading gives the total? Write 1 or 2.':'Say the price aloud. Which reading matches? Write 1 or 2.',count?'數出硬幣總值。哪個讀法正確？寫1或2。':'讀出價錢。哪個讀法正確？寫1或2。',a,`The ${count?'coins total':'price is'} ${w[0]}. Choose ${a}.`,` ${count?'硬幣總值':'價錢'}是${w[1]}，選${a}。`,pic(count?trays[k]:[],{...(count?{}:{price:n}),choices:opts.map(words)}));}
 const [target,unit]=swaps[k],n=target/unit;return item('coinequal-'+k,lesson,`Exchange ${label(target)} for ${label(unit)} coins only. How many coins are needed?`,`把${label(target)}換成只有${label(unit)}的硬幣，需要多少枚？`,n,`Count ${n} coins, each worth ${words(unit)[0]}. Together they equal ${words(target)[0]}.`,`每枚${words(unit)[1]}，數${n}枚，總值等於${words(target)[1]}。`,pic([target],{unit}));
}
const tasks={
 coinvalues:{normal:[
  ['Which token is five dollars? Write 1 or 2.','哪個圖示是五元？寫1或2。',2,'$5 means five dollars; 50¢ means fifty cents.','$5是五元，50¢是五十分。',pic([50,500],{numbered:true})],
  ['Read the dollar symbol. What is the value in dollars?','看清楚元的符號，圖示是多少元？',10,'$10 is ten dollars. The unit matters.','$10是十元，單位很重要。',pic([1000])],
  ['Which token represents one dollar? Write 1 or 2.','哪個圖示表示一元？寫1或2。',1,'$1 is one dollar, not ten cents.','$1是一元，不是一毫。',pic([100,10],{numbered:true})]
 ],difficult:[
  ['A pupil says 20¢ and $2 have the same value. Which is worth more? Write 1 or 2.','有學生說20¢和$2幣值相同。哪個幣值較大？寫1或2。',2,'Twenty cents is less than one dollar. Two dollars is worth more.','二十分不足一元，二元的幣值較大。',pic([20,200],{numbered:true})],
  ['Which is the better way to identify a real coin? 1 check its number and words; 2 use its size alone. Write 1 or 2.','哪個辨認真硬幣的方法較好？1看數字和文字；2只看大小。寫1或2。',1,'Use the number and words, with other observed features. Size alone does not tell value.','看數字和文字，配合觀察其他特徵；不能只靠大小。',pic([100,500])],
  ['The 50¢ token is drawn bigger. Which has greater value? Write 1 or 2.','50¢圖示畫得較大。哪個幣值較大？寫1或2。',2,'$1 is one hundred cents, more than fifty cents. Drawing size does not set value.','一元等於一百分，比五十分多。圖示大小不決定幣值。',pic([50,100],{numbered:true,enlargeFirst:true})]
 ]},
 pricetags:{normal:[
  ['Which reading matches the tag? Write 1 or 2.','哪個讀法符合價目牌？寫1或2。',2,'$2.50 is two dollars and fifty cents.','$2.50是二元五十分，也可說兩元五毫。',pic([],{price:250,choices:[words(520),words(250)]})],
  ['Count every coin once. Which is the total? Write 1 or 2.','每枚只數一次。總值是哪個？寫1或2。',1,'Five dollars and two dollars make seven dollars; fifty cents and twenty cents make seventy cents.','五元和二元共七元，五十分和二十分共七十分。',pic([500,200,50,20],{choices:[words(770),words(740)]})],
  ['Read the whole tag. Which reading is correct? Write 1 or 2.','看完整價目牌，哪個讀法正確？寫1或2。',2,'$0.90 means ninety cents, less than one dollar.','$0.90是九十分（九毫），不足一元。',pic([],{price:90,choices:[words(900),words(90)]})]
 ],difficult:[
  ['A pupil reads this as ten cents. Which reading corrects it? Write 1 or 2.','有學生把這個價錢讀作一毫。哪個讀法正確？寫1或2。',1,'$10.00 is ten dollars. The .00 means no extra cents.','$10.00是十元，沒有額外的分。',pic([],{price:1000,choices:[words(1000),words(10)]})],
  ['Five coins do not mean five dollars. Which is their total? Write 1 or 2.','五枚硬幣不一定是五元。總值是哪個？寫1或2。',2,'The dollar coins make six dollars; the cent coins make eighty cents. Total: six dollars and eighty cents.','元幣共六元，分幣共八十分，合共六元八十分。',pic([500,100,50,20,10],{choices:[words(500),words(680)]})],
  ['The coins are spread out. Count each once. Which reading matches the total? Write 1 or 2.','硬幣分散擺放。每枚只數一次，哪個總值正確？寫1或2。',1,'Fifty cents, twenty cents, twenty cents and ten cents make one hundred cents: one dollar.','五十分、二十分、二十分及十分，共一百分，即一元。',pic([50,20,20,10],{choices:[words(100),words(90)]})]
 ]},
 coinequal:{normal:[["A pencil costs $1. You have 60¢. How many more 20¢ coins do you need?", "鉛筆售1元。你有6毫，還要多少枚2毫？", 2, "Count on from 60¢. 80¢, then 100¢. That takes two coins.", "從6毫起數，8毫、10毫。10毫是1元，要加兩枚。",pic([50,10],{target:100,unit:20})],
["You need $10. You have $4. How many more $2 coins do you need?", "你要湊足10元。已有4元，還要多少枚2元？", 3, "Start at $4. Three more coins take you to $6, $8 and $10.", "從4元起數，6元、8元、10元，共加了三枚。",pic([200,200],{target:1000,unit:200})],
["Use the coins shown. How many $1 coins must you add to make $10?", "用圖中的硬幣，還要加多少枚1元才有10元？", 3, "The coins make $5 + $2 = $7. Add three $1 coins to reach $10.", "5元加2元是7元。再加三枚1元，便有10元。",pic([500,200],{target:1000,unit:100})]],difficult:[["Make $1 with a 50¢ coin, a 10¢ coin and some 20¢ coins. How many coins in all?", "用一枚5毫、一枚1毫和一些2毫湊成1元。共用多少枚硬幣？", 4, "60¢ needs two more 20¢ coins. Count the first two as well. That makes four coins.", "6毫還欠4毫，要加兩枚2毫。連最初的兩枚，共四枚。",pic([50,10],{target:100,unit:20})],
["Swap one of these $2 coins for $1 coins. How many coins will you have in all?", "把圖中一枚2元換成1元硬幣。換後共有多少枚硬幣？", 3, "Keep one $2 coin. The other becomes two $1 coins. You now have three coins worth $4.", "留下一枚2元，另一枚換成兩枚1元。共三枚，總值仍是4元。",pic([200,200])],
["Make $5 with exactly three coins. Use only $1 and $2 coins. How many $2 coins do you need?", "只用1元和2元硬幣，剛好用三枚湊成5元。要多少枚2元？", 2, "Three $1 coins make $3. Swap two for $2 coins to get $2 + $2 + $1 = $5.", "三枚1元共3元。把其中兩枚改為2元，便有2元加2元加1元，共5元。",pic([],{target:500})]]}
};
function practice(lesson,level){return ['normal','difficult'].includes(level)?tasks[lesson][level].map((x,i)=>item(lesson+'-'+level+'-'+i+(lesson==='coinequal'?'-r2':''),lesson,...x)):[2,3,4].map(i=>question(lesson,i));}
root.MathQuizLearnMoney={lessons,question,practice,label,words,price};if(typeof module!=='undefined')module.exports=root.MathQuizLearnMoney;
})(typeof window!=='undefined'?window:globalThis);
