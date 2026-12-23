/* Buddy outfits and the activities that earn stars. */
((root)=>{'use strict';

// A plush cap, a face opening and a matching clasp. All poses share head coordinates.
const hoods=[
 ['fox','Fox','狐狸',3,'#fa873a','#b34d2a','#fff1d6','M11 28Q7 -2 14 3L36 16Z','M16 21L14 8 27 16Z'],
 ['panda','Panda','熊貓',3,'#fff9ec','#374052','#485064'],
 ['rabbit','Rabbit','兔子',4,'#fff1ee','#ab607c','#ef9cb3','M21 23Q7 1 19 1Q28 1 35 19Z','M25 18Q15 4 20 5L31 18Z'],
 ['owl','Owl','貓頭鷹',4,'#aca0ef','#615797','#fff4d8','M12 29L9 6 36 17Z','M16 21L14 13 26 17Z'],
 ['otter','Otter','水獺',4,'#bb835c','#704433','#ffddac'],
 ['bear','Brown bear','棕熊',4,'#b97143','#643720','#f4ba78'],
 ['koala','Koala','樹熊',4,'#adc4d7','#4b6681','#f6a3af'],
 ['kangaroo','Kangaroo','袋鼠',5,'#e2a366','#925333','#ffd5af','M18 24Q1 2 9 2Q22 1 33 20Z','M20 19L11 6Q19 8 27 19Z'],
 ['platypus','Platypus','鴨嘴獸',5,'#66c4bf','#256977','#ffc258'],
 ['tortoise','Tortoise','陸龜',5,'#9bd677','#386e53','#ffdf73']
].map(([pet,en,zh,cost,fur,edge,accent,ear,inner])=>{
 const pair=part=>part+'<g transform="translate(96 0) scale(-1 1)">'+part+'</g>';
 const panda=pet==='panda', owl=pet==='owl', turtle=pet==='tortoise', bill=pet==='platypus';
 const r=pet==='koala'?12:panda||pet==='bear'?10:7;
 const ears=ear? `<path d="${ear}"/><path d="${inner}" fill="${accent}" stroke="none"/>`:
  turtle||bill?'':`<circle cx="16" cy="19" r="${r}" fill="${panda?accent:fur}"/><circle cx="16" cy="19" r="${r-4}" fill="${panda?'#76798b':accent}" stroke="none"/>`;
 const mask=pet==='bear'?'<ellipse cx="43" cy="24" rx="5" ry="4.5" fill="#ffda99"/>':panda?'<ellipse cx="34" cy="21" rx="6" ry="7" transform="rotate(26 34 21)" fill="#384155"/>':
  owl?'<circle cx="34" cy="21" r="8" fill="#fff6e0"/>':
  pet==='fox'?'<path d="M17 29Q27 12 48 26V28Q24 28 13 43Z" fill="#fff4da"/>':
  pet==='otter'?'<ellipse cx="44" cy="26" rx="7" ry="4" fill="#ffe6bf"/><path d="M37 25l-11-2m11 4-10 2" stroke="#734834" stroke-width="1.4"/>':
  turtle?'<path d="M38 12L42 6H48V16H42Z" fill="#5eaa67"/>':'';
 const nose=bill?'<path d="M36 26Q38 21 48 21T60 26Q60 30 48 30T36 26Z" fill="#ffb54d" stroke="#995a22" stroke-width="1.3"/>':
  owl?'<path d="M43 22L48 28 53 22 48 19Z" fill="#fcab37"/>':
  pet==='koala'?'<rect x="44" y="16" width="8" height="12" rx="4" fill="#334458"/>':
  turtle?'<path d="M43 24q5 5 10 0" fill="none" stroke="#244939"/>':
  `<path d="M44 22Q48 20 52 22Q48 29 44 22" fill="${pet==='rabbit'?'#cf6385':'#353240'}"/><path d="M43 26q3 3 5 0 2 3 5 0" stroke="#493643" stroke-width="1.35" fill="none"/>`;
 const art=`<g fill="${fur}" stroke="${edge}">
  ${pair(ears)}
  <path fill-rule="evenodd" d="M5 55Q5 10 48 9Q91 10 91 55Q91 90 48 90Q5 90 5 55Z M15 57a33 26 0 1 0 66 0a33 26 0 1 0-66 0Z"/>
  <g stroke="none">${pair(mask+'<circle cx="34" cy="21" r="3.4" fill="#202d3e"/><circle cx="33" cy="20" r="1.15" fill="white"/>')}${nose}</g>
  <ellipse cx="48" cy="57" rx="34" ry="27" fill="none" stroke="#fff5db" stroke-width="3"/>
  <ellipse cx="48" cy="57" rx="36.5" ry="29.5" fill="none" stroke-dasharray="2 4" stroke-width="1.25"/>
  ${pair('<path d="M47 86Q30 75 32 89Q32 98 47 90Z" fill="'+accent+'"/>')}
  <circle cx="48" cy="88" r="6" fill="#ffca53" stroke="#90542c"/><path d="M48 83.7l1.3 2.7 3 .4-2.2 2.1.5 3-2.6-1.4-2.6 1.4.5-3-2.2-2.1 3-.4z" fill="#fffce6" stroke="none"/>
 <path d="M11 47Q14 33 20 30M76 30Q83 36 85 47M39 13Q48 11 56 13" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" fill="none"/>
 <path d="M35 87l7 1m19-1-7 1" stroke="#fff" stroke-opacity=".6" fill="none" stroke-width="1"/>
 </g>`;
 return {id:'hood-'+pet,cost,name:[en+' hood',zh+'頭套'],art,hood:fur};
});
const looks=[
 {id:'plain',cost:0,name:['Everyday','平日模樣'],art:''},
 ...hoods,
 {id:'scarf',cost:2,name:['Rainbow scarf','彩虹圍巾'],art:'<path d="M21 73q27 12 54 0l-3 11q-24 11-48 0z" fill="#ef667a" stroke="#704256"/><path d="M56 82l14 3-5 11-13-3z" fill="#f6c94f" stroke="#704256"/><path d="M28 80l4 7m9-4 2 7m10-7 1 6" stroke="#ffe3a5" stroke-width="4"/>'},
 {id:'glasses',cost:2,name:['Rainbow glasses','彩虹眼鏡'],art:'<g stroke="#6755b3" stroke-width="4"><circle cx="32" cy="48" r="15" fill="#e5f6fc" fill-opacity=".3"/><circle cx="64" cy="48" r="15" fill="#e5f6fc" fill-opacity=".3"/><path d="M47 47q1-3 2 0M17 45l-6-4m68 4 6-4"/></g><path d="M22 42l5-5m28 5 5-5" stroke="white" stroke-width="3"/>'},
 {id:'explorer',cost:3,name:['Explorer hat','探險帽'],art:'<path d="M25 26l5-15q18-10 36 0l5 15z" fill="#efc47f" stroke="#785535"/><path d="M27 20h42v8H25z" fill="#59aa93" stroke="#426e58"/><ellipse cx="48" cy="28" rx="38" ry="7" fill="#edc47e" stroke="#785535"/><path d="M42 9l-3 8" stroke="#fff2c7" stroke-width="4"/>'},
 {id:'crown',cost:3,name:['Star crown','星星皇冠'],art:'<path d="M23 29l-5-17 18 7L48 5l12 14 18-7-5 17z" fill="#ffd15d" stroke="#9f692d"/><path d="M23 29h50v7H23z" fill="#f4ad61" stroke="#9f692d"/><path d="M48 14l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#fff7d4" stroke="#c08a31" stroke-width="1"/>'},
 {id:'space',cost:5,name:['Space explorer','太空探險家'],art:'<circle cx="48" cy="45" r="42" fill="#a9e5f1" fill-opacity=".14" stroke="#4c78b3" stroke-width="4"/><path d="M20 81h56l5 12H15z" fill="#e0e6fc" stroke="#4c78b3"/><rect x="4" y="40" width="10" height="20" rx="4" fill="#b4c5ed" stroke="#4c78b3"/><rect x="82" y="40" width="10" height="20" rx="4" fill="#b4c5ed" stroke="#4c78b3"/><path d="M25 18q8-7 18-7" stroke="white" stroke-width="5"/><circle cx="67" cy="88" r="3" fill="#ef6d7e" stroke="none"/>'},
 {"id":"raincoat","cost":3,"name":["Sunny raincoat","晴天雨衣"],"art":"<path d=\"M15 69Q7 24 27 14Q48 0 69 14Q89 24 81 69\" fill=\"none\" stroke=\"#e4ae27\" stroke-width=\"8\"/><path d=\"M23 76l-8 18h66l-8-18-13 9H36z\" fill=\"#ffdf58\" stroke=\"#986b25\"/><path d=\"M48 86v8m-13-7-5 6m31-6 5 6\" stroke=\"#c69020\"/><circle cx=\"51\" cy=\"90\" r=\"1.5\" fill=\"#388d92\" stroke=\"none\"/><path d=\"M5 15q-5 7 0 9 5-2 0-9zm82-8q-5 7 0 9 5-2 0-9z\" fill=\"#65c7e0\" stroke=\"#397d9e\" stroke-width=\"1.5\"/>"},
 {"id":"chef","cost":3,"name":["Little chef","小廚師"],"art":"<path d=\"M24 25V15C9 9 22 0 34 7C39 0 57 0 62 7C74 0 87 9 72 15v10z\" fill=\"#fffdf7\" stroke=\"#558b9b\"/><path d=\"M24 23h48v10H24z\" fill=\"#b6e8ea\" stroke=\"#558b9b\"/><path d=\"M31 78l-7 16h48l-7-16-7 5H38z\" fill=\"#fffdf7\" stroke=\"#558b9b\"/><path d=\"M37 84v7h22v-7\" fill=\"#ed7584\" stroke=\"#a64b62\"/><path d=\"M43 10v8m10-8v8\" stroke=\"#c9e8eb\"/>"},
 {"id":"detective","cost":4,"name":["Clever detective","小偵探"],"art":"<path d=\"M22 26l8-14q18-10 36 0l8 14z\" fill=\"#d2a575\" stroke=\"#76523b\"/><path d=\"M35 11v15m13-17v17m13-15v15M25 20h46\" stroke=\"#ab7c55\" stroke-width=\"1.5\"/><path d=\"M13 28q15-9 35-4 20-5 35 4l-8 6H21z\" fill=\"#bd8a5a\" stroke=\"#76523b\"/><path d=\"M29 78l-9 16h43L57 83H40z\" fill=\"#d8b993\" stroke=\"#76523b\"/><circle cx=\"75\" cy=\"69\" r=\"11\" fill=\"#c9eff6\" fill-opacity=\".5\" stroke=\"#3b8d9b\" stroke-width=\"4\"/><path d=\"M82 78l9 12\" stroke=\"#906443\" stroke-width=\"6\"/><path d=\"M70 65l4-3\" stroke=\"white\" stroke-width=\"3\"/>"},
 {"id":"pirate","cost":4,"name":["Treasure captain","尋寶船長"],"art":"<path d=\"M13 29Q11 13 26 18Q48-3 70 18Q85 13 83 29L68 34H28z\" fill=\"#57558f\" stroke=\"#37376a\"/><path d=\"M16 29q32-8 64 0\" fill=\"none\" stroke=\"#f4c95e\" stroke-width=\"4\"/><path d=\"M48 10l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z\" fill=\"#ffdf75\" stroke=\"#9b733b\" stroke-width=\"1\"/><path d=\"M23 78l25 9 25-9-3 13-22 4-22-4z\" fill=\"#e76d70\" stroke=\"#9b4958\"/><path d=\"M55 86l10 3-4 6-9-5z\" fill=\"#f8be58\" stroke=\"#9b4958\"/>"},
 {"id":"wizard","cost":5,"name":["Star wizard","星光魔法師"],"art":"<path d=\"M24 28L45 2q5 5 7 14L68 28z\" fill=\"#7f64ca\" stroke=\"#51458c\"/><ellipse cx=\"47\" cy=\"29\" rx=\"34\" ry=\"6\" fill=\"#9a79e0\" stroke=\"#51458c\"/><path d=\"M44 10l2 3 4 1-3 2 1 4-4-2-3 2 1-4-3-2 4-1z\" fill=\"#ffe58b\" stroke=\"none\"/><path d=\"M25 79l-8 15h62l-8-15-23 10z\" fill=\"#7f64ca\" stroke=\"#51458c\"/><path d=\"M48 86l2 3 4 1-3 2v3l-3-2-3 2v-3l-3-2 4-1z\" fill=\"#ffe58b\" stroke=\"none\"/><path d=\"M80 54l10 23\" stroke=\"#b98154\" stroke-width=\"4\"/><path d=\"M78 43l2 5 5 1-4 3 1 5-4-3-5 3 2-5-4-3 5-1z\" fill=\"#ffe58b\" stroke=\"#bf8f37\" stroke-width=\"1.5\"/>"},
 {"id":"hero","cost":4,"name":["Rainbow hero","彩虹小英雄"],"art":"<path d=\"M23 73l-11 21h72L73 73 48 85z\" fill=\"#eb6576\" stroke=\"#9a4661\"/><path d=\"M26 77l-5 17m49-17 5 17\" stroke=\"#ffd083\" stroke-width=\"4\"/><path d=\"M29 37q10-6 19 1 10-7 20-1l5 12q-12 11-25 0-13 11-25 0z\" fill=\"#50b8ce\" fill-opacity=\".8\" stroke=\"#27738a\"/><ellipse cx=\"33\" cy=\"46\" rx=\"7\" ry=\"6\" fill=\"#fff9df\" stroke=\"#27738a\"/><ellipse cx=\"63\" cy=\"46\" rx=\"7\" ry=\"6\" fill=\"#fff9df\" stroke=\"#27738a\"/><circle cx=\"33\" cy=\"46\" r=\"2.5\" fill=\"#263f50\" stroke=\"none\"/><circle cx=\"63\" cy=\"46\" r=\"2.5\" fill=\"#263f50\" stroke=\"none\"/><path d=\"M48 83l2 4 5 1-4 3 1 4-4-2-4 2 1-4-4-3 5-1z\" fill=\"#ffe489\" stroke=\"#c18b39\" stroke-width=\"1\"/>"},
 {"id":"gardener","cost":3,"name":["Flower gardener","花園小園丁"],"art":"<path d=\"M25 26l6-13q17-7 34 0l6 13z\" fill=\"#efd59b\" stroke=\"#927145\"/><path d=\"M27 20h42v8H27z\" fill=\"#8bc89b\" stroke=\"#477d5d\"/><ellipse cx=\"48\" cy=\"28\" rx=\"36\" ry=\"6\" fill=\"#f1dba9\" stroke=\"#927145\"/><g fill=\"#ef9cba\" stroke=\"#b56485\" stroke-width=\"1.5\"><circle cx=\"65\" cy=\"16\" r=\"4\"/><circle cx=\"72\" cy=\"19\" r=\"4\"/><circle cx=\"70\" cy=\"26\" r=\"4\"/><circle cx=\"62\" cy=\"26\" r=\"4\"/><circle cx=\"59\" cy=\"19\" r=\"4\"/></g><circle cx=\"65\" cy=\"21\" r=\"3.5\" fill=\"#ffdf77\" stroke=\"#b08a3c\" stroke-width=\"1\"/><path d=\"M29 78l-7 16h52l-7-16-9 6H38z\" fill=\"#8bc89b\" stroke=\"#477d5d\"/><path d=\"M40 86v5h16v-5\" fill=\"#f8d5df\" stroke=\"#b56485\"/>"},
 {"id":"bee","cost":4,"name":["Bumblebee","小蜜蜂"],"art":"<path d=\"M33 22l-7-14m37 14 7-14\" fill=\"none\" stroke=\"#6c5c4b\" stroke-width=\"3\"/><circle cx=\"24\" cy=\"6\" r=\"4\" fill=\"#f9cf5c\" stroke=\"#6c5c4b\"/><circle cx=\"72\" cy=\"6\" r=\"4\" fill=\"#f9cf5c\" stroke=\"#6c5c4b\"/><ellipse cx=\"9\" cy=\"74\" rx=\"6\" ry=\"11\" transform=\"rotate(-25 9 74)\" fill=\"#dcf1f3\" stroke=\"#78aab2\"/><ellipse cx=\"87\" cy=\"74\" rx=\"6\" ry=\"11\" transform=\"rotate(25 87 74)\" fill=\"#dcf1f3\" stroke=\"#78aab2\"/><path d=\"M28 78l-8 16h56l-8-16-20 8z\" fill=\"#f9d669\" stroke=\"#8a7142\"/><path d=\"M26 85h44m-47 7h50\" stroke=\"#665b54\" stroke-width=\"4\"/>"},
 {"id":"dinosaur","cost":5,"name":["Little dinosaur","小恐龍"],"art":"<path d=\"M16 68Q7 35 20 23Q24 9 48 10Q72 9 76 23Q89 35 80 68\" fill=\"none\" stroke=\"#82c68b\" stroke-width=\"9\"/><path d=\"M23 24l2-14 12 6m1-3L48 2l10 11m1 3 12-6 2 14\" fill=\"#f4c778\" stroke=\"#54895b\" stroke-width=\"2\"/><path d=\"M25 77l-9 17h64l-9-17-14 8H39z\" fill=\"#91cf94\" stroke=\"#54895b\"/><ellipse cx=\"48\" cy=\"89\" rx=\"10\" ry=\"4\" fill=\"#f8e2a3\" stroke=\"none\"/><path d=\"M22 83l5 3m47-3-5 3\" stroke=\"#54895b\" stroke-width=\"3\"/>"},
 {"id":"party","cost":3,"name":["Party star","派對小明星"],"art":"<path d=\"M25 29L45 6l23 23z\" fill=\"#ed91ae\" stroke=\"#aa5b83\"/><path d=\"M32 21l24-3m-19-5 15-1\" stroke=\"#ffe18a\" stroke-width=\"4\"/><ellipse cx=\"47\" cy=\"29\" rx=\"28\" ry=\"4\" fill=\"#c8a0e3\" stroke=\"#85629e\"/><circle cx=\"45\" cy=\"5\" r=\"3.5\" fill=\"#ffdc77\" stroke=\"#b98d41\" stroke-width=\"1.5\"/><path d=\"M48 83l-15-7-4 11 19-1 19 1-4-11z\" fill=\"#ae95d9\" stroke=\"#79619e\"/><circle cx=\"48\" cy=\"84\" r=\"4\" fill=\"#ffe18a\" stroke=\"#b98d41\"/><path d=\"M9 34l-4 4m78-3 6 2M12 16l4 3m68-9-2 5\" stroke=\"#68b9bb\" stroke-width=\"3\"/>"},
 {"id":"music","cost":4,"name":["Music buddy","音樂伙伴"],"art":"<path d=\"M13 45Q9 9 48 9q39 0 35 36\" fill=\"none\" stroke=\"#c187c8\" stroke-width=\"7\"/><path d=\"M22 25q26-22 52 0\" fill=\"none\" stroke=\"#f8c7e4\" stroke-width=\"3\"/><rect x=\"6\" y=\"38\" width=\"12\" height=\"25\" rx=\"5\" fill=\"#c4a4df\" stroke=\"#80619c\"/><rect x=\"78\" y=\"38\" width=\"12\" height=\"25\" rx=\"5\" fill=\"#c4a4df\" stroke=\"#80619c\"/><path d=\"M11 43v13m74-13v13\" stroke=\"#f4daee\" stroke-width=\"3\"/><path d=\"M27 78l-8 16h58l-8-16-11 7H38z\" fill=\"#8ccbd5\" stroke=\"#4a8a99\"/><path d=\"M43 90v-7l9-2v7\" stroke=\"#4e7c98\" stroke-width=\"2\"/><ellipse cx=\"40\" cy=\"90\" rx=\"3\" ry=\"2\" fill=\"#4e7c98\" stroke=\"none\"/><ellipse cx=\"49\" cy=\"88\" rx=\"3\" ry=\"2\" fill=\"#4e7c98\" stroke=\"none\"/>"},
 {"id":"sailor","cost":4,"name":["Ocean sailor","海洋小水手"],"art":"<path d=\"M23 24q2-17 25-17t25 17z\" fill=\"#fffaf0\" stroke=\"#4d789d\"/><path d=\"M22 23h52v9H22z\" fill=\"#96d4df\" stroke=\"#4d789d\"/><path d=\"M32 14q16-7 32 0\" fill=\"none\" stroke=\"#c4dfec\" stroke-width=\"3\"/><path d=\"M25 77l-9 17h64l-9-17-23 10z\" fill=\"#729ec4\" stroke=\"#4d789d\"/><path d=\"M30 79l18 10 18-10\" fill=\"none\" stroke=\"#fffaf0\" stroke-width=\"3\"/><path d=\"M48 87l-9-8-5 9 14 2 14-2-5-9z\" fill=\"#eaa0b2\" stroke=\"#ac6a85\"/><circle cx=\"48\" cy=\"88\" r=\"3\" fill=\"#ffdf84\" stroke=\"#bd974c\" stroke-width=\"1\"/>"},
 {"id":"butterfly","cost":4,"name":["Butterfly buddy","蝴蝶伙伴"],"art":"<path d=\"M19 70C3 66 1 44 10 41q12-3 12 22z\" fill=\"#e8b7e0\" stroke=\"#a06da8\"/><path d=\"M77 70c16-4 18-26 9-29-12-3-12 22-12 22z\" fill=\"#e8b7e0\" stroke=\"#a06da8\"/><path d=\"M19 69Q4 63 4 79q3 12 19 1m54-11q15-6 15 10-3 12-19 1\" fill=\"#c8d5f2\" stroke=\"#8692c4\"/><path d=\"M24 29q24-10 48 0\" fill=\"none\" stroke=\"#b98dc9\" stroke-width=\"4\"/><path d=\"M48 25l-9-6-3 10 12-1 12 1-3-10z\" fill=\"#f4c7e4\" stroke=\"#a06da8\"/><circle cx=\"48\" cy=\"26\" r=\"3\" fill=\"#ffe598\" stroke=\"#b18c45\"/><path d=\"M27 78l-9 16h60l-9-16-21 9z\" fill=\"#c6afe6\" stroke=\"#8d72b0\"/><path d=\"M48 85l2 3 4 1-3 2v3l-3-2-3 2v-3l-3-2 4-1z\" fill=\"#ffe598\" stroke=\"none\"/>"},
 {"id":"pyjamas","cost":3,"name":["Cosy pyjamas","舒適睡衣"],"art":"<path d=\"M24 28Q27 8 52 8q17-2 22 12-13-8-17 9z\" fill=\"#91b7df\" stroke=\"#577fa9\"/><path d=\"M24 26h35v8H24z\" fill=\"#d5e7f5\" stroke=\"#577fa9\"/><circle cx=\"74\" cy=\"20\" r=\"5\" fill=\"#fff1c5\" stroke=\"#b8a575\"/><path d=\"M44 12q-8 7 1 12-13 2-12-6 1-6 11-6z\" fill=\"#ffe498\" stroke=\"none\"/><path d=\"M27 78l-7 16h56l-7-16-13 7-8-4-8 4z\" fill=\"#abc9e9\" stroke=\"#577fa9\"/><path d=\"M40 84l8 4 8-4m-8 4v6\" fill=\"none\" stroke=\"#f6f5e9\" stroke-width=\"2\"/><circle cx=\"52\" cy=\"91\" r=\"1.4\" fill=\"#577fa9\" stroke=\"none\"/>"},
 {"id":"robot","cost":5,"name":["Robot buddy","機械伙伴"],"art":"<path d=\"M48 19V9\" fill=\"none\" stroke=\"#648f99\" stroke-width=\"3\"/><circle cx=\"48\" cy=\"6\" r=\"4\" fill=\"#eaa5bc\" stroke=\"#a66d87\"/><path d=\"M18 37V25q30-13 60 0v12\" fill=\"none\" stroke=\"#7eacb4\" stroke-width=\"6\"/><rect x=\"6\" y=\"38\" width=\"10\" height=\"20\" rx=\"3\" fill=\"#b7d8df\" stroke=\"#648f99\"/><rect x=\"80\" y=\"38\" width=\"10\" height=\"20\" rx=\"3\" fill=\"#b7d8df\" stroke=\"#648f99\"/><path d=\"M10 44v8m76-8v8\" stroke=\"#e9f5f6\" stroke-width=\"2\"/><path d=\"M27 78l-8 16h58l-8-16-21 7z\" fill=\"#c4dce0\" stroke=\"#648f99\"/><rect x=\"34\" y=\"85\" width=\"28\" height=\"7\" rx=\"2\" fill=\"#8fb4be\" stroke=\"#648f99\" stroke-width=\"1.5\"/><circle cx=\"41\" cy=\"88.5\" r=\"2\" fill=\"#f6ce77\" stroke=\"none\"/><circle cx=\"49\" cy=\"88.5\" r=\"2\" fill=\"#ec9fb7\" stroke=\"none\"/><path d=\"M55 87h4m-4 3h4\" stroke=\"#f1faf9\" stroke-width=\"1.5\"/>"},
 {"id":"strawberry","cost":4,"name":["Strawberry buddy","士多啤梨伙伴"],"art":"<path d=\"M21 29q2-19 27-19t27 19z\" fill=\"#eb829b\" stroke=\"#b75d7c\"/><path d=\"M34 12l8-6 6 5 6-5 8 6-9 2-5 7-5-7z\" fill=\"#84bd87\" stroke=\"#55855e\" stroke-width=\"1.5\"/><path d=\"M48 11V5l4-2\" fill=\"none\" stroke=\"#55855e\" stroke-width=\"3\"/><path d=\"M30 22l1 3m8-6 1 3m15-3 1 3m8 0 1 3\" stroke=\"#ffdf9b\" stroke-width=\"2\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#ed8ca2\" stroke=\"#b75d7c\"/><path d=\"M29 78l9 7 10-3 10 3 9-7\" fill=\"#95ca93\" stroke=\"#55855e\" stroke-width=\"1.5\"/><path d=\"M31 88l1 3m8-4 1 3m15-3 1 3m8-2 1 3\" stroke=\"#ffe1a4\" stroke-width=\"2\"/>"},
 {"id":"winter","cost":4,"name":["Snow buddy","冬日伙伴"],"art":"<path d=\"M23 27q1-17 25-17t25 17z\" fill=\"#9acfe3\" stroke=\"#6091b2\"/><circle cx=\"48\" cy=\"6\" r=\"5\" fill=\"#f9f3e3\" stroke=\"#9db6c2\" stroke-width=\"1.5\"/><path d=\"M22 25h52v9H22z\" fill=\"#d8eaf3\" stroke=\"#6091b2\"/><path d=\"M29 28l4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3\" fill=\"none\" stroke=\"#91b8d0\" stroke-width=\"1.5\"/><path d=\"M23 76q25 13 50 0l-3 10q-22 10-44 0z\" fill=\"#df9aad\" stroke=\"#a66c85\"/><path d=\"M55 85l12 2-4 8-11-4z\" fill=\"#eed4df\" stroke=\"#a66c85\"/><path d=\"M31 81l2 7m10-4 1 7\" stroke=\"#f9e7ec\" stroke-width=\"3\"/>"},
 {"id":"painter","cost":3,"name":["Little painter","小畫家"],"art":"<ellipse cx=\"47\" cy=\"21\" rx=\"31\" ry=\"12\" transform=\"rotate(-7 47 21)\" fill=\"#a793d5\" stroke=\"#7762a3\"/><path d=\"M47 9l3-5\" fill=\"none\" stroke=\"#7762a3\" stroke-width=\"4\"/><path d=\"M27 27h41v7H27z\" fill=\"#c7b8e7\" stroke=\"#7762a3\"/><path d=\"M29 78l-8 16h54l-8-16-19 8z\" fill=\"#fff7e5\" stroke=\"#9b9db4\"/><circle cx=\"36\" cy=\"88\" r=\"2.5\" fill=\"#ec99b1\" stroke=\"none\"/><circle cx=\"46\" cy=\"90\" r=\"2.5\" fill=\"#8ac4d9\" stroke=\"none\"/><circle cx=\"57\" cy=\"88\" r=\"2.5\" fill=\"#f1cc72\" stroke=\"none\"/><path d=\"M77 69l12 21\" fill=\"none\" stroke=\"#ac875a\" stroke-width=\"4\"/><path d=\"M73 59l8 5-4 7-6-5z\" fill=\"#b4ced9\" stroke=\"#75929f\" stroke-width=\"1.5\"/><path d=\"M73 59q-3-8 3-10 6 5 5 15z\" fill=\"#e994b1\" stroke=\"#ad668a\" stroke-width=\"1.5\"/>"},
 {"id":"sports","cost":3,"name":["Sports star","運動小健將"],"art":"<path d=\"M24 27q2-15 24-15t24 15z\" fill=\"#86cdbb\" stroke=\"#4d927f\"/><path d=\"M18 29q26-9 55-2l12 7q-37 4-67-5z\" fill=\"#b5e3d2\" stroke=\"#4d927f\"/><path d=\"M43 16l2 3 4 1-3 2v4l-3-2-3 2 1-4-3-2 4-1z\" fill=\"#ffdd82\" stroke=\"none\"/><path d=\"M26 78l-9 16h62l-9-16-22 9z\" fill=\"#78b9d5\" stroke=\"#4d7f9f\"/><path d=\"M35 81l13 9 13-9\" fill=\"none\" stroke=\"#fff6dd\" stroke-width=\"3\"/><path d=\"M48 87l2 3 4 1-3 2v2l-3-1-3 1v-2l-3-2 4-1z\" fill=\"#ffe394\" stroke=\"none\"/><circle cx=\"80\" cy=\"77\" r=\"9\" fill=\"#fffaf0\" stroke=\"#60869c\"/><path d=\"M80 72l4 3-1 5h-6l-1-5z\" fill=\"#7da5bb\" stroke=\"#60869c\" stroke-width=\"1\"/><path d=\"M72 73l4 2m8 0 4-2m-6 7 3 5m-7-5-3 5\" fill=\"none\" stroke=\"#60869c\" stroke-width=\"1\"/>"},
 {"id":"scientist","cost":5,"name":["Little scientist","小科學家"],"art":"<g fill=\"#d9f4ee\" fill-opacity=\".22\" stroke=\"#55a99e\" stroke-width=\"2.5\"><rect x=\"19\" y=\"35\" width=\"26\" height=\"24\" rx=\"9\"/><rect x=\"51\" y=\"35\" width=\"26\" height=\"24\" rx=\"9\"/></g><path d=\"M45 44h6m-32-1-6-3m64 3 6-3\" fill=\"none\" stroke=\"#55a99e\" stroke-width=\"2.5\"/><path d=\"M27 78l-8 16h58l-8-16-21 8z\" fill=\"#fffaf0\" stroke=\"#83a5ac\"/><path d=\"M38 81l10 10 10-10m-10 10v3\" fill=\"none\" stroke=\"#b8dad5\" stroke-width=\"2\"/><rect x=\"56\" y=\"85\" width=\"7\" height=\"5\" rx=\"1\" fill=\"#9ed3c8\" stroke=\"none\"/><path d=\"M9 66h8m-7 1v12l-4 9q6 5 12 0l-4-9V67\" fill=\"#e5f4f3\" stroke=\"#73a6ad\" stroke-width=\"1.5\"/><path d=\"M8 84h8l2 4q-6 4-12 0z\" fill=\"#c2a2dd\" stroke=\"none\"/><circle cx=\"11\" cy=\"80\" r=\"1.5\" fill=\"#a682c5\" stroke=\"none\"/>"},
 {"id":"cloud","cost":4,"name":["Cloud buddy","雲朵伙伴"],"art":"<path d=\"M24 28C12 21 21 11 33 15 35 3 56 3 59 15 72 8 83 20 72 28z\" fill=\"#fffaf0\" stroke=\"#87b2c6\"/><path d=\"M24 27h48v6H24z\" fill=\"#d9ecf4\" stroke=\"#87b2c6\"/><path d=\"M27 78l-9 16h60l-9-16-21 8z\" fill=\"#aad9e8\" stroke=\"#6e9fbd\"/><path d=\"M34 92q14-17 28 0\" fill=\"none\" stroke=\"#eba4bc\" stroke-width=\"3\"/><path d=\"M38 92q10-12 20 0\" fill=\"none\" stroke=\"#f6d68f\" stroke-width=\"3\"/><path d=\"M42 92q6-7 12 0\" fill=\"none\" stroke=\"#a8c89e\" stroke-width=\"3\"/>"},
 {"id":"ladybird","cost":4,"name":["Little ladybird","小瓢蟲"],"art":"<path d=\"M33 22l-7-13m37 13 7-13\" fill=\"none\" stroke=\"#6b5657\" stroke-width=\"2.5\"/><circle cx=\"25\" cy=\"6\" r=\"3.5\" fill=\"#79565b\" stroke=\"none\"/><circle cx=\"71\" cy=\"6\" r=\"3.5\" fill=\"#79565b\" stroke=\"none\"/><path d=\"M23 29q3-16 25-16t25 16z\" fill=\"#e98f9f\" stroke=\"#ab5b73\"/><g fill=\"#835966\" stroke=\"none\"><circle cx=\"35\" cy=\"24\" r=\"3\"/><circle cx=\"61\" cy=\"24\" r=\"3\"/><circle cx=\"48\" cy=\"19\" r=\"2.5\"/></g><path d=\"M27 78l-9 16h60l-9-16-21 8z\" fill=\"#ea93a2\" stroke=\"#ab5b73\"/><path d=\"M48 85v9\" fill=\"none\" stroke=\"#885b67\" stroke-width=\"2\"/><circle cx=\"33\" cy=\"87\" r=\"3.5\" fill=\"#835966\" stroke=\"none\"/><circle cx=\"63\" cy=\"87\" r=\"3.5\" fill=\"#835966\" stroke=\"none\"/>"},
 {"id":"pilot","cost":4,"name":["Little pilot","小飛行員"],"art":"<path d=\"M22 27q2-19 26-19t26 19z\" fill=\"#84a5cf\" stroke=\"#52739d\"/><path d=\"M22 25h52v8H22z\" fill=\"#b7cdec\" stroke=\"#52739d\"/><path d=\"M42 18l-12-3 4 6 11 2m9-5 12-3-4 6-11 2\" fill=\"#f5d38a\" stroke=\"#b39455\" stroke-width=\"1.3\"/><circle cx=\"48\" cy=\"20\" r=\"4\" fill=\"#ffe2a1\" stroke=\"#b39455\" stroke-width=\"1.3\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#8dacd3\" stroke=\"#52739d\"/><path d=\"M34 80l14 11 14-11\" fill=\"none\" stroke=\"#fff2d9\" stroke-width=\"3\"/><path d=\"M49 88l6 1 4 5H49z\" fill=\"#fff2d9\" stroke=\"#b4b7b8\" stroke-width=\"1\"/>"},
 {"id":"bunny","cost":5,"name":["Moon bunny","月兔伙伴"],"art":"<path d=\"M30 29C23 11 28 2 34 3q10 3 6 24m26 2C73 11 68 2 62 3q-10 3-6 24\" fill=\"#fff7eb\" stroke=\"#9b91ba\"/><path d=\"M32 23q-6-15 0-15 5 1 3 15m29 0q6-15 0-15-5 1-3 15\" fill=\"#efc5d7\" stroke=\"none\"/><path d=\"M24 27h48v7H24z\" fill=\"#cbbde4\" stroke=\"#9b91ba\"/><path d=\"M50 26q-5 4 1 7-9 1-8-4 1-4 7-3z\" fill=\"#ffe5a2\" stroke=\"none\"/><path d=\"M27 78l-9 16h60l-9-16-21 9z\" fill=\"#c7b9e1\" stroke=\"#9b91ba\"/><path d=\"M50 85q-7 4 0 8-11 1-9-5 2-4 9-3z\" fill=\"#ffe5a2\" stroke=\"none\"/>"},
 {"id":"unicorn","cost":5,"name":["Rainbow unicorn","彩虹獨角獸"],"art":"<path d=\"M41 27L48 3l7 24z\" fill=\"#e4c6ef\" stroke=\"#a581b7\"/><path d=\"M45 12l6 3m-8 4 10 3\" fill=\"none\" stroke=\"#f3e2ab\" stroke-width=\"2\"/><path d=\"M24 27h48v7H24z\" fill=\"#a9d9d6\" stroke=\"#6ea4a7\"/><circle cx=\"48\" cy=\"30\" r=\"3.5\" fill=\"#efbddb\" stroke=\"#b384a4\" stroke-width=\"1\"/><path d=\"M12 20l2 4 4 1-4 2-2 4-1-4-4-2 4-1zm72 0 1 4 4 1-4 2-1 4-2-4-4-2 4-1z\" fill=\"#f2db8d\" stroke=\"none\"/><path d=\"M26 78l-9 16h62l-9-16-22 9z\" fill=\"#d4b9e5\" stroke=\"#9a7bb2\"/><path d=\"M33 92q15-17 30 0\" fill=\"none\" stroke=\"#efb7ce\" stroke-width=\"3\"/><path d=\"M38 92q10-11 20 0\" fill=\"none\" stroke=\"#ffe4a5\" stroke-width=\"3\"/><path d=\"M43 92q5-5 10 0\" fill=\"none\" stroke=\"#a4d6ca\" stroke-width=\"3\"/>"},
 {"id":"firefighter","cost":4,"name":["Little firefighter","小消防員"],"art":"<path d=\"M22 27q2-19 26-19t26 19z\" fill=\"#e6939c\" stroke=\"#a96576\"/><path d=\"M43 12h10v15H43z\" fill=\"#f7d38c\" stroke=\"#b39355\" stroke-width=\"1.5\"/><ellipse cx=\"48\" cy=\"29\" rx=\"36\" ry=\"6\" fill=\"#efb1ac\" stroke=\"#a96576\"/><path d=\"M48 16l2 3 4 1-3 2v3l-3-2-3 2v-3l-3-2 4-1z\" fill=\"#fff3cf\" stroke=\"none\"/><path d=\"M26 78l-9 16h62l-9-16-22 8z\" fill=\"#db8d99\" stroke=\"#a96576\"/><path d=\"M28 84l20 8 20-8\" fill=\"none\" stroke=\"#f5da90\" stroke-width=\"4\"/><circle cx=\"48\" cy=\"88\" r=\"2\" fill=\"#fff0bf\" stroke=\"none\"/>"},
 {"id":"watermelon","cost":4,"name":["Watermelon buddy","西瓜伙伴"],"art":"<path d=\"M22 28q2-18 26-18t26 18z\" fill=\"#9bc88d\" stroke=\"#63966f\"/><path d=\"M32 23q4-9 11-11m10 0q7 2 11 11\" fill=\"none\" stroke=\"#74aa79\" stroke-width=\"3\"/><ellipse cx=\"48\" cy=\"29\" rx=\"28\" ry=\"6\" fill=\"#f0a7b4\" stroke=\"#f8e2c6\" stroke-width=\"3\"/><g fill=\"#906578\" stroke=\"none\"><ellipse cx=\"35\" cy=\"28\" rx=\"1.5\" ry=\"2\"/><ellipse cx=\"48\" cy=\"31\" rx=\"1.5\" ry=\"2\"/><ellipse cx=\"61\" cy=\"28\" rx=\"1.5\" ry=\"2\"/></g><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#eca7b4\" stroke=\"#a97685\"/><path d=\"M26 79l22 9 22-9\" fill=\"none\" stroke=\"#a6d199\" stroke-width=\"4\"/><path d=\"M33 88l1 3m13-1 1 3m13-5 1 3\" stroke=\"#906578\" stroke-width=\"2\"/>"},
 {"id":"postie","cost":3,"name":["Little postie","小郵差"],"art":"<path d=\"M22 27q2-18 26-18t26 18z\" fill=\"#8ebcda\" stroke=\"#5f8db0\"/><path d=\"M22 25h52v8H22z\" fill=\"#c3ddec\" stroke=\"#5f8db0\"/><rect x=\"40\" y=\"15\" width=\"16\" height=\"10\" rx=\"2\" fill=\"#fff0ca\" stroke=\"#b79b63\" stroke-width=\"1.2\"/><path d=\"M41 16l7 5 7-5\" fill=\"none\" stroke=\"#b79b63\" stroke-width=\"1.2\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#9ac3de\" stroke=\"#5f8db0\"/><path d=\"M31 79l35 15\" fill=\"none\" stroke=\"#d6b783\" stroke-width=\"4\"/><rect x=\"61\" y=\"83\" width=\"16\" height=\"11\" rx=\"3\" fill=\"#e7cc9f\" stroke=\"#b39869\" stroke-width=\"1.5\"/><path d=\"M64 86h10v6H64z\" fill=\"#fff2d5\" stroke=\"#b39869\" stroke-width=\"1\"/><path d=\"M64 86l5 3 5-3\" fill=\"none\" stroke=\"#b39869\" stroke-width=\"1\"/>"},
 {"id":"penguin","cost":5,"name":["Tiny penguin","小企鵝"],"art":"<path d=\"M16 68Q8 33 23 20q25-14 50 0 15 13 7 48\" fill=\"none\" stroke=\"#8096a4\" stroke-width=\"9\"/><path d=\"M23 25q25-11 50 0\" fill=\"none\" stroke=\"#e8eee9\" stroke-width=\"5\"/><path d=\"M43 25q5-3 10 0l-5 6z\" fill=\"#f4c486\" stroke=\"#c49b62\" stroke-width=\"1\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#8ca4b0\" stroke=\"#647f90\"/><ellipse cx=\"48\" cy=\"88\" rx=\"15\" ry=\"5\" fill=\"#fff5dd\" stroke=\"none\"/><path d=\"M26 79l-10 10 6 4 10-11m38-3 10 10-6 4-10-11\" fill=\"#819ba9\" stroke=\"#647f90\" stroke-width=\"1.5\"/>"},
 {"id":"sunflower","cost":4,"name":["Sunflower buddy","向日葵伙伴"],"art":"<g fill=\"#f8d77d\" stroke=\"#cba656\" stroke-width=\"1.3\"><ellipse cx=\"25\" cy=\"20\" rx=\"10\" ry=\"6\" transform=\"rotate(30 25 20)\"/><ellipse cx=\"34\" cy=\"11\" rx=\"10\" ry=\"6\" transform=\"rotate(55 34 11)\"/><ellipse cx=\"48\" cy=\"9\" rx=\"7\" ry=\"7\"/><ellipse cx=\"62\" cy=\"11\" rx=\"10\" ry=\"6\" transform=\"rotate(-55 62 11)\"/><ellipse cx=\"71\" cy=\"20\" rx=\"10\" ry=\"6\" transform=\"rotate(-30 71 20)\"/><ellipse cx=\"31\" cy=\"29\" rx=\"10\" ry=\"5\"/><ellipse cx=\"65\" cy=\"29\" rx=\"10\" ry=\"5\"/></g><ellipse cx=\"48\" cy=\"22\" rx=\"24\" ry=\"10\" fill=\"#c8a774\" stroke=\"#9f825b\"/><g fill=\"#f9dda3\" stroke=\"none\"><circle cx=\"40\" cy=\"21\" r=\"1.5\"/><circle cx=\"48\" cy=\"18\" r=\"1.5\"/><circle cx=\"56\" cy=\"21\" r=\"1.5\"/><circle cx=\"44\" cy=\"26\" r=\"1.5\"/><circle cx=\"52\" cy=\"26\" r=\"1.5\"/></g><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#e8c881\" stroke=\"#ba9a60\"/><path d=\"M48 86q-18-13-20-5 1 9 20 5 19 4 20-5-2-8-20 5z\" fill=\"#9dc28b\" stroke=\"#6f9763\" stroke-width=\"1.5\"/>"},
 {"id":"dragon","cost":5,"name":["Little dragon","小飛龍"],"art":"<path d=\"M15 36Q9 21 24 15q24-16 48 0 15 6 9 21\" fill=\"none\" stroke=\"#92c7ab\" stroke-width=\"8\"/><path d=\"M30 14l-3-9 12 5m18 0 12-5-3 9\" fill=\"#f5d696\" stroke=\"#b49565\" stroke-width=\"1.5\"/><path d=\"M42 18l6-12 6 12-6 6z\" fill=\"#b9a1d5\" stroke=\"#8d79ae\" stroke-width=\"1.5\"/><path d=\"M24 79L8 72l3 19 19-3m42-9 16-7-3 19-19-3\" fill=\"#b8a2d7\" stroke=\"#8d79ae\" stroke-width=\"1.5\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#9bceb0\" stroke=\"#659c83\"/><path d=\"M41 86h14l5 8H36z\" fill=\"#f5dfad\" stroke=\"none\"/><path d=\"M44 90h8\" stroke=\"#c2ad82\" stroke-width=\"1.5\"/>"},
 {"id":"mermaid","cost":5,"name":["Sea sparkle","海洋精靈"],"art":"<path d=\"M24 27q24-12 48 0v6H24z\" fill=\"#9ed8ce\" stroke=\"#639f9a\"/><path d=\"M48 10l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z\" fill=\"#f5d8a0\" stroke=\"#be9a66\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"27\" r=\"3\" fill=\"#fff2dc\" stroke=\"none\"/><circle cx=\"66\" cy=\"27\" r=\"3\" fill=\"#fff2dc\" stroke=\"none\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#a9d8d0\" stroke=\"#699e9d\"/><path d=\"M26 81q6 10 12 0 5 10 10 4 5 6 10-4 6 10 12 0M32 90q6 7 12 0m8 0q6 7 12 0\" fill=\"none\" stroke=\"#76b7ad\" stroke-width=\"1.5\"/><path d=\"M48 89q-12-11-17-4 0 7 17 4 17 3 17-4-5-7-17 4z\" fill=\"#ccb6e5\" stroke=\"#9a83b5\" stroke-width=\"1.3\"/><circle cx=\"10\" cy=\"37\" r=\"4\" fill=\"#e2f4f4\" stroke=\"#8fc6cb\" stroke-width=\"1.3\"/><circle cx=\"85\" cy=\"24\" r=\"3\" fill=\"#e2f4f4\" stroke=\"#8fc6cb\" stroke-width=\"1.3\"/>"},
 {"id":"icecream","cost":4,"name":["Ice-cream swirl","雪糕旋風"],"art":"<path d=\"M28 24q-6-10 6-12-3-9 10-10 10-1 11 7 14-1 12 11 8 2 4 9H27z\" fill=\"#f7c5d7\" stroke=\"#b88caa\" stroke-width=\"1.5\"/><path d=\"M30 18q16 8 36-1m-28-6q9 4 17-2\" fill=\"none\" stroke=\"#fff0dc\" stroke-width=\"3\"/><path d=\"M25 28h46l-5 7H30z\" fill=\"#efd2a2\" stroke=\"#b99b6b\" stroke-width=\"1.5\"/><path d=\"M41 7l3 2m13 10 3-2m-26 5 3-1\" stroke=\"#a5c9bc\" stroke-width=\"2\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#ebc99c\" stroke=\"#b99b6b\"/><path d=\"M31 83l14 11m0-8 10 8m6-12 8 6m-35 4 12-8m7 10 13-10\" fill=\"none\" stroke=\"#c9a777\" stroke-width=\"1.5\"/><path d=\"M26 79l22 9 22-9\" fill=\"none\" stroke=\"#f4bad2\" stroke-width=\"4\"/>"},
 {"id":"knight","cost":4,"name":["Kind knight","小小騎士"],"art":"<path d=\"M23 28q0-18 25-19 25 1 25 19z\" fill=\"#b7cadf\" stroke=\"#7e96b3\"/><path d=\"M43 12h10v15H43z\" fill=\"#dfebf1\" stroke=\"#95abc0\" stroke-width=\"1.3\"/><path d=\"M23 28h50v7H23z\" fill=\"#95b2ce\" stroke=\"#6e89a8\"/><path d=\"M48 9q3-9 16-6-2 10-16 6z\" fill=\"#e3a9c0\" stroke=\"#b77d9c\" stroke-width=\"1.3\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#afc4dc\" stroke=\"#7e96b3\"/><path d=\"M48 86v8m-17-9 4 9m30-9-4 9\" stroke=\"#dfe9ee\" stroke-width=\"2\"/><path d=\"M72 74l15 5-1 10-8 6-8-9z\" fill=\"#d4bee7\" stroke=\"#9b85b4\" stroke-width=\"1.5\"/><path d=\"M78 81q-6-5-5 1l6 6 4-7q0-5-5 0z\" fill=\"#fff0ca\" stroke=\"none\"/>"},
 {"id":"acorn","cost":3,"name":["Acorn friend","橡果朋友"],"art":"<path d=\"M21 27q0-18 27-18t27 18z\" fill=\"#d6b38e\" stroke=\"#a38161\"/><path d=\"M46 9q-3-6 4-7l3 2-3 6\" fill=\"#a7825e\" stroke=\"#896a4e\" stroke-width=\"1.5\"/><path d=\"M30 17l5 8m6-11 5 11m7-11 5 11m7-8 4 8\" stroke=\"#b28d69\" stroke-width=\"2\"/><path d=\"M20 26h56v7H20z\" fill=\"#ba946d\" stroke=\"#896a4e\"/><path d=\"M52 7q8-10 17-3-6 11-17 3z\" fill=\"#b4c891\" stroke=\"#829965\" stroke-width=\"1.3\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#d9b996\" stroke=\"#a38161\"/><path d=\"M48 87q-17-16-21-8 0 10 21 8 21 2 21-8-4-8-21 8z\" fill=\"#b8cc99\" stroke=\"#839b69\" stroke-width=\"1.3\"/><circle cx=\"48\" cy=\"88\" r=\"3\" fill=\"#f6e0b3\" stroke=\"none\"/>"},
 {"id":"train","cost":4,"name":["Train conductor","小車長"],"art":"<path d=\"M22 26l4-14q22-9 44 0l4 14z\" fill=\"#a3bedc\" stroke=\"#6e90b5\"/><path d=\"M23 23h50v7H23z\" fill=\"#d6a5b8\" stroke=\"#aa7d96\"/><path d=\"M26 30h44q-22 11-44 0z\" fill=\"#7e9fc2\" stroke=\"#617f9f\"/><rect x=\"38\" y=\"13\" width=\"20\" height=\"10\" rx=\"3\" fill=\"#fff0c5\" stroke=\"#c0a270\" stroke-width=\"1.3\"/><path d=\"M42 16h12m-10 4h8\" stroke=\"#b59b71\" stroke-width=\"1.5\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#a3bedc\" stroke=\"#6e90b5\"/><path d=\"M40 83l8 4 8-4-4 10h-8z\" fill=\"#dfadbc\" stroke=\"#aa7d96\" stroke-width=\"1.3\"/><circle cx=\"30\" cy=\"90\" r=\"2\" fill=\"#f4dba6\" stroke=\"none\"/><circle cx=\"66\" cy=\"90\" r=\"2\" fill=\"#f4dba6\" stroke=\"none\"/>"},
 {"id":"panda","cost":5,"name":["Panda cuddle","熊貓抱抱"],"art":"<circle cx=\"22\" cy=\"17\" r=\"10\" fill=\"#81939b\" stroke=\"#5d7481\"/><circle cx=\"74\" cy=\"17\" r=\"10\" fill=\"#81939b\" stroke=\"#5d7481\"/><circle cx=\"22\" cy=\"17\" r=\"5\" fill=\"#b1bec0\" stroke=\"none\"/><circle cx=\"74\" cy=\"17\" r=\"5\" fill=\"#b1bec0\" stroke=\"none\"/><path d=\"M20 31q28-17 56 0\" fill=\"none\" stroke=\"#f3f0dd\" stroke-width=\"10\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#91a2a7\" stroke=\"#657e89\"/><ellipse cx=\"48\" cy=\"89\" rx=\"15\" ry=\"5\" fill=\"#faf2df\" stroke=\"none\"/><path d=\"M30 81l-6 9m42-9 6 9\" stroke=\"#657e89\" stroke-width=\"4\"/><path d=\"M81 92l1-15m-1 4q-8-7-10-1 2 5 10 1m1 3q9-7 10-1-2 5-10 1\" fill=\"#adc99b\" stroke=\"#73986e\" stroke-width=\"1.5\"/>"},
 {"id":"peach","cost":4,"name":["Peachy buddy","蜜桃伙伴"],"art":"<path d=\"M25 28q-6-18 10-19 8 0 13 5 5-5 13-5 16 1 10 19l-23 6z\" fill=\"#f2b6bb\" stroke=\"#bd8b9c\"/><path d=\"M48 14q-6 8 0 17\" fill=\"none\" stroke=\"#d393a6\" stroke-width=\"2\"/><path d=\"M47 13q7-14 19-9-1 12-19 9z\" fill=\"#b1cf9f\" stroke=\"#7e9e76\" stroke-width=\"1.5\"/><path d=\"M27 28q21 9 42 0\" fill=\"none\" stroke=\"#f8dcc7\" stroke-width=\"3\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#efb6b9\" stroke=\"#bd8b9c\"/><path d=\"M26 79l22 9 22-9\" fill=\"none\" stroke=\"#f7dcc6\" stroke-width=\"4\"/><path d=\"M48 87q-13-13-16-6 0 8 16 6 16 2 16-6-3-7-16 6z\" fill=\"#b7d1a6\" stroke=\"#7e9e76\" stroke-width=\"1.2\"/>"},
 {"id":"doctor","cost":4,"name":["Caring doctor","愛心小醫生"],"art":"<path d=\"M23 28l2-15q23-8 46 0l2 15z\" fill=\"#c2e2df\" stroke=\"#7faeb1\"/><path d=\"M24 24h48v9H24z\" fill=\"#edf5eb\" stroke=\"#91b7b8\"/><path d=\"M48 15q-7-7-9-1-1 5 9 10 10-5 9-10-2-6-9 1z\" fill=\"#e6acbc\" stroke=\"none\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#eef3e9\" stroke=\"#91b7b8\"/><path d=\"M29 79l8 15m30-15-8 15\" stroke=\"#b9d7d2\" stroke-width=\"2\"/><path d=\"M36 81v6q0 6 7 6h10q7 0 7-6v-6\" fill=\"none\" stroke=\"#7cacc0\" stroke-width=\"2\"/><circle cx=\"60\" cy=\"87\" r=\"4\" fill=\"#b7d9df\" stroke=\"#7cacc0\" stroke-width=\"1.5\"/><circle cx=\"48\" cy=\"89\" r=\"1.5\" fill=\"#d8ad89\" stroke=\"none\"/>"},
 {"id":"jellyfish","cost":5,"name":["Jellyfish float","水母伙伴"],"art":"<path d=\"M18 28q1-24 30-24t30 24q-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0z\" fill=\"#ccb9e5\" stroke=\"#9b85bc\"/><path d=\"M32 14q5-5 11-5\" fill=\"none\" stroke=\"#f5e7fa\" stroke-width=\"3\"/><circle cx=\"57\" cy=\"16\" r=\"2\" fill=\"#aa94c6\" stroke=\"none\"/><circle cx=\"65\" cy=\"21\" r=\"2\" fill=\"#aa94c6\" stroke=\"none\"/><path d=\"M17 31q-6 8 0 15t-1 16m64-31q6 8 0 15t1 16\" fill=\"none\" stroke=\"#a4ced6\" stroke-width=\"3\"/><path d=\"M10 34q-7 10 0 17m76-17q7 10 0 17\" fill=\"none\" stroke=\"#e2b9d8\" stroke-width=\"2\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#cdbce6\" stroke=\"#9b85bc\"/><path d=\"M28 87q6 8 12 0 8 9 16 0 6 8 12 0\" fill=\"none\" stroke=\"#a0cfd8\" stroke-width=\"3\"/>"},
 {"id":"lantern","cost":3,"name":["Lantern glow","小燈籠"],"art":"<path d=\"M25 26q0-17 23-17t23 17z\" fill=\"#efb0a4\" stroke=\"#b77e79\"/><path d=\"M35 14q-6 7 0 13m13-17v17m13-13q6 7 0 13\" fill=\"none\" stroke=\"#d8938c\" stroke-width=\"2\"/><path d=\"M27 26h42v6H27z\" fill=\"#f4d59b\" stroke=\"#b89d70\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"6\" width=\"20\" height=\"5\" rx=\"2\" fill=\"#f4d59b\" stroke=\"#b89d70\" stroke-width=\"1.3\"/><path d=\"M44 6q4-6 8 0\" fill=\"none\" stroke=\"#b89d70\" stroke-width=\"1.5\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#eeb1a6\" stroke=\"#b77e79\"/><path d=\"M26 79l22 9 22-9\" fill=\"none\" stroke=\"#f5daaa\" stroke-width=\"3\"/><path d=\"M48 88v6m-3-3h6\" stroke=\"#f5daaa\" stroke-width=\"2\"/><path d=\"M82 78v7m-3-1 3 8 3-8\" fill=\"#f3d29b\" stroke=\"#b89d70\" stroke-width=\"1.3\"/><ellipse cx=\"82\" cy=\"71\" rx=\"8\" ry=\"10\" fill=\"#f2beab\" stroke=\"#b77e79\" stroke-width=\"1.5\"/><path d=\"M82 62q-4 9 0 18m0-18q4 9 0 18\" fill=\"none\" stroke=\"#d79986\" stroke-width=\"1.3\"/>"},
 {"id":"giraffe","cost":5,"name":["Giraffe giggle","長頸鹿伙伴"],"art":"<path d=\"M31 24l-5-13m39 13 5-13\" stroke=\"#cfac74\" stroke-width=\"5\"/><circle cx=\"25\" cy=\"9\" r=\"5\" fill=\"#ad8864\" stroke=\"#8f7055\" stroke-width=\"1.3\"/><circle cx=\"71\" cy=\"9\" r=\"5\" fill=\"#ad8864\" stroke=\"#8f7055\" stroke-width=\"1.3\"/><path d=\"M22 26q-16-15-13-4 0 12 13 9m52-5q16-15 13-4 0 12-13 9\" fill=\"#efd7a3\" stroke=\"#bd9b68\" stroke-width=\"1.5\"/><path d=\"M25 26q23-12 46 0v7H25z\" fill=\"#f2d39a\" stroke=\"#bd9b68\"/><path d=\"M32 25l6-2 3 5-7 3m20-6 5-2 5 6-7 2\" fill=\"#c39c70\" stroke=\"none\"/><path d=\"M26 78l-8 16h60l-8-16-22 9z\" fill=\"#f0d39c\" stroke=\"#bd9b68\"/><path d=\"M27 83l7-2 5 6-8 5m24-7 8-3 5 7-9 4m-14-4 6 1-1 4h-7\" fill=\"#c39c70\" stroke=\"none\"/>"},
 {id:'frog',cost:3,name:['Pond frog','池塘小青蛙'],art:`
  <path d="M22 30q0-10 5-14a9 9 0 1 1 17 1h8a9 9 0 1 1 17-1q5 4 5 14z" fill="#a3cf7b" stroke="#4e805f"/>
  <g fill="#f6f7df" stroke="#4e805f"><circle cx="35" cy="14" r="5"/><circle cx="61" cy="14" r="5"/></g>
  <path d="M35 14v1m26-1v1" stroke="#35584b" stroke-width="3"/>
  <path d="M26 80q10 2 18 8l4-6 4 6q8-6 18-8-4 13-22 14T26 80z" fill="#71b78e" stroke="#4e805f"/>
  <path d="M36 87l7 3m17-3-7 3" stroke="#d2e6a2"/>
 `},
 {id:'carrot',cost:3,name:['Carrot sprout','胡蘿蔔芽'],art:`
  <path d="M46 20Q35 9 39 3q8 1 11 13 0-11 9-14 4 9-7 19z" fill="#75b48a" stroke="#487657"/>
  <path d="M22 30q7-16 26-16t26 16z" fill="#f7a263" stroke="#a26042"/>
  <path d="M32 23h8m14-3h6m-3 7h8" stroke="#cc774f"/>
  <path d="M29 78q19 10 38 0l-7 16-12-6-12 6z" fill="#f7a263" stroke="#a26042"/>
  <path d="M48 87q-7-9-11-4 3 7 11 4 7-9 11-4-3 7-11 4z" fill="#87bf83" stroke="#487657"/>
 `},
 {id:'paper-crane',cost:5,name:['Paper crane','摺紙鶴'],art:`
  <path d="M16 26l10-19 23 15L70 5l11 20-27 7-9 3z" fill="#c9b9e8" stroke="#7964ae"/>
  <path d="M26 7l19 28 4-13L70 5 54 32m-38-6 29 9 36-10" fill="none" stroke="#7964ae"/>
  <path d="M24 17l9-3m36 0 7 5" stroke="#f1e8fa"/>
  <path d="M26 80l22 5 22-5-6 13-16-3-16 3z" fill="#aebadf" stroke="#687fa9"/>
  <path d="M39 83l10 10 11-10" fill="#e4ddf6" stroke="#7964ae"/>
 `},
 {id:'lifeguard',cost:4,name:['Beach lifeguard','海灘救生員'],art:`
  <path d="M22 25q4-15 26-15t26 15l-9 8H31z" fill="#f18a81" stroke="#a84f53"/>
  <path d="M22 25q26-5 52 0l-2 6H24z" fill="#fff2de" stroke="#a84f53"/>
  <path d="M45 16h6" stroke="#fff2de"/>
  <path d="M28 77l20 8 20-8" fill="none" stroke="#ad5659" stroke-width="3"/>
  <ellipse cx="48" cy="87" rx="15" ry="8" fill="#f18a81" stroke="#a84f53"/>
  <ellipse cx="48" cy="87" rx="7" ry="3" fill="#fff2de" stroke="#a84f53"/>
  <path d="M37 83l3 2m16 4 3 2m-22 0 3-2m16-4 3-2" stroke="#fff2de"/>
 `},
 {id:'acrobat',cost:4,name:['Circus acrobat','馬戲團小雜技員'],art:`
  <path d="M20 25q5-18 20-14 8 2 8 12 0-10 8-12 15-4 20 14l-15-4-13 12-13-12z" fill="#ae9bdc" stroke="#6c569b"/>
  <circle cx="20" cy="25" r="4" fill="#f9d27b" stroke="#a67949"/>
  <circle cx="76" cy="25" r="4" fill="#f9d27b" stroke="#a67949"/>
  <path d="M27 78l11 4 10-1 10 1 11-4-4 11-9 4-8-4-8 4-9-4z" fill="#ae9bdc" stroke="#6c569b"/>
  <path d="M35 84l5 5 8-5 8 5 5-5" fill="none" stroke="#fff0bd"/>
 `},
 {id:'cherry-blossom',cost:4,name:['Cherry blossom','櫻花伙伴'],art:`
  <path d="M20 28q28-16 56 0" fill="none" stroke="#658c76" stroke-width="4"/>
  <g fill="#f2a9c0" stroke="#ad607e" stroke-width="1.5">
   <path d="M32 24c-10 4-12-6-7-8-4-7 4-11 8-5 5-6 13 0 8 6 7 4 2 12-5 7-1 5-4 5-4 0z"/>
   <path d="M58 23c-8 4-11-4-6-7-4-5 3-9 6-4 4-5 11-1 7 4 5 3 2 11-4 7l-2 3z"/>
  </g>
  <g fill="#fff0bb" stroke="none"><circle cx="33" cy="18" r="2.4"/><circle cx="59" cy="17" r="2"/></g>
  <path d="M26 80q22 9 44 0l-6 11q-16 6-32 0z" fill="#f2a9c0" stroke="#ad607e"/>
  <path d="M45 86q3-5 6 0-3 7-6 0z" fill="#fff0bb" stroke="#ad607e"/>
 `},
 {id:'roller-skater',cost:4,name:['Roller skater','滾軸溜冰小將'],art:`
  <path d="M22 28q0-18 26-18t26 18z" fill="#83c6ca" stroke="#487d90"/>
  <path d="M33 25q0-9 8-12m22 12q0-9-8-12M23 28h50" fill="none" stroke="#487d90"/>
  <path d="M25 29l8 8 7-7m31-1-8 8-7-7" fill="none" stroke="#e08194"/>
  <path d="M26 80l22 5 22-5-5 13H31z" fill="#83c6ca" stroke="#487d90"/>
  <path d="M35 91l5-6 5 5 6-5 5 5 5-5" fill="none" stroke="#f7e9af"/>
 `},
 {id:'dumpling',cost:3,name:['Dumpling buddy','餃子伙伴'],art:`
  <path d="M19 29q3-12 8-11 2-8 8-6 5-8 13-4 8-4 13 4 6-2 8 6 5-1 8 11-29 9-58 0z" fill="#f7e6bd" stroke="#ae8765"/>
  <path d="M25 26l5-6m7 3 2-7m9 6v-8m9 9-2-7m16 10-5-6" stroke="#c6a17a"/>
  <path d="M29 79q19 13 38 0-2 14-19 15T29 79z" fill="#f7e6bd" stroke="#ae8765"/>
  <path d="M44 88q-9-4-7-8 7 0 9 7 5-8 12-6-1 6-11 8z" fill="#8abf8b" stroke="#538263" stroke-width="1.3"/>
 `},
 {id:'crab',cost:5,name:['Rockpool crab','潮池小螃蟹'],art:`
  <path d="M26 26l-7-9q-7 3-12-4-2-5 1-8l5 5 1-7q9 1 8 10l10 11m38 2 7-9q7 3 12-4 2-5-1-8l-5 5-1-7q-9 1-8 10L64 24" fill="#f39183" stroke="#ad5758"/>
  <path d="M25 29q4-16 23-16t23 16z" fill="#f39183" stroke="#ad5758"/>
  <path d="M39 17l-2-6m20 6 2-6" stroke="#ad5758"/>
  <g fill="#fff2dc" stroke="#ad5758"><circle cx="37" cy="10" r="4"/><circle cx="59" cy="10" r="4"/></g>
  <path d="M26 80q22 12 44 0l-5 10-17 4-17-4z" fill="#f3b09c" stroke="#ad5758"/>
  <path d="M35 87h26m-19 4h12" stroke="#d78678" stroke-width="1.5"/>
 `},
 {id:'builder',cost:4,name:['Little builder','小小建築工'],art:`
  <path d="M23 25q2-16 25-16t25 16z" fill="#f2cb69" stroke="#9a6b3d"/>
  <path d="M41 24v-9q0-8 7-8t7 8v9" fill="#ffe197" stroke="#9a6b3d"/>
  <path d="M20 24h56q4 0 4 4t-4 4H20q-4 0-4-4t4-4z" fill="#f2cb69" stroke="#9a6b3d"/>
  <path d="M27 78l21 7 21-7-4 15H31z" fill="#ee9e65" stroke="#a76c48"/>
  <path d="M33 83l11 6m19-6-11 6" stroke="#fae9b2" stroke-width="3"/>
 `}
];
const challenges = {
  addition: {
    lesson: [1, 'add'],
    claim: ['I think 8 + 5 = 12. Which number should I write?', '我覺得 8 + 5 = 12。我應該寫哪個數？'],
    options: ['12', '13', '14'],
    answer: 1,
    reason: ['8 + 2 makes 10. Add the remaining 3 to get 13.', '8 加 2 等於 10，再加餘下的 3，得 13。']
  },
  'subtract-through-ten': {
    lesson: [2, 'p2-borrow'],
    claim: ['I think 14 − 6 = 9. Which answer should I write?', '我覺得 14 − 6 = 9。我應該寫哪個答案？'],
    options: ['8', '9', '10'],
    answer: 0,
    reason: ['Take away 4 to get 10, then take away 2 more to get 8.', '先減 4 得 10，再減 2，得 8。']
  },
  'tens-and-ones': {
    lesson: [1, 'tens'],
    claim: ['I have 3 tens and 5 ones. I wrote 53. What number do I have?', '我有 3 個十和 5 個一。我寫了 53。這個數是多少？'],
    options: ['8', '53', '35'],
    answer: 2,
    reason: ['3 tens make 30. Add 5 ones to get 35.', '3 個十是 30，加上 5 個一，得 35。']
  },
  'equal-groups': {
    lesson: [2, 'p2-repeated'],
    claim: ['There are 4 bags with 2 apples in each. I counted 6 apples. How many are there?', '有 4 袋蘋果，每袋有 2 個。我數到 6 個。一共有多少個？'],
    options: ['6', '8', '4'],
    answer: 1,
    reason: ['Count 2 apples for every bag. 2 + 2 + 2 + 2 = 8.', '每袋數 2 個。2 + 2 + 2 + 2 = 8。']
  },
  'time-before-hour': {
    lesson: [2, 'p2-digitaltime'],
    claim: ['I think 15 minutes before 3:00 is 3:15. What time is it?', '我覺得 3 時前 15 分鐘是 3 時 15 分。正確時間是多少？'],
    options: ['2:45', '3:15', '2:15'],
    answer: 0,
    reason: ['Go back 15 minutes from 3:00 to 2:45.', '從 3 時往前數 15 分鐘，就是 2 時 45 分。']
  },
  multiplication: {
    lesson: [3, 'p3-splitproduct'],
    claim: ['I think 24 × 3 = 612. Which answer should I write?', '我覺得 24 × 3 = 612。我應該寫哪個答案？'],
    options: ['612', '62', '72'],
    answer: 2,
    reason: ['Multiply 20 and 4 by 3 separately, then add 60 and 12.', '把 20 和 4 分別乘 3，再把 60 和 12 相加。']
  },
  'round-to-hundred': {
    lesson: [4, 'p4-roundcounts'],
    claim: ['I think 348 rounds to 400. What is 348 to the nearest hundred?', '我覺得 348 四捨五入至最接近的百位是 400。正確答案是多少？'],
    options: ['300', '400', '350'],
    answer: 0,
    reason: ['348 is 48 away from 300 and 52 away from 400. It is closer to 300.', '348 與 300 相差 48，與 400 相差 52，所以較接近 300。']
  },
  'remainder-sharing': {
    lesson: [3, 'p3-divisionremainders'],
    claim: ['I shared 29 stickers equally among 4 children and had 3 left. How many are left?', '我把 29 張貼紙平均分給 4 個小朋友，剩下 3 張。其實剩下多少張？'],
    options: ['3', '1', '2'],
    answer: 1,
    reason: ['Each child gets 7 stickers. That uses 28, so 1 is left.', '每人分到 7 張，一共用了 28 張，所以剩下 1 張。']
  },
  'rectangle-perimeter': {
    lesson: [4, 'p4-rectangleboundary'],
    claim: ['My rectangle is 6 cm long and 4 cm wide. I got a perimeter of 24 cm. What is its perimeter?', '我的長方形長 6 厘米、闊 4 厘米。我算出周界是 24 厘米。正確的周界是多少？'],
    options: ['24 cm', '10 cm', '20 cm'],
    answer: 2,
    reason: ['Add all four sides. 6 + 4 + 6 + 4 = 20 cm.', '把四條邊的長度相加。6 + 4 + 6 + 4 = 20 厘米。']
  },
  'decimal-place-value': {
    lesson: [4, 'p4-comparedecimals'],
    claim: ['I think 0.8 is smaller than 0.75 because 8 is smaller than 75. Which decimal is larger?', '我覺得 0.8 比 0.75 小，因為 8 比 75 小。哪個小數較大？'],
    options: ['0.8', '0.75', ['They are equal', '兩者相等']],
    answer: 0,
    reason: ['0.8 is 0.80, or 80 hundredths. That is more than 75 hundredths.', '0.8 等於 0.80，也就是 80 個百分之一，比 75 個百分之一大。']
  },
  fractions: {
    lesson: [5, 'p5-fractionof'],
    claim: ['I think half of 3/4 is 3/2. Which fraction should I write?', '我覺得 3/4 的一半是 3/2。我應該寫哪個分數？'],
    options: ['3/8', '3/4', '3/2'],
    answer: 0,
    reason: ['Half of 3/4 is 3/4 × 1/2, which gives 3/8.', '3/4 的一半是 3/4 × 1/2，得 3/8。']
  },
  'percent-of-amount': {
    lesson: [6, 'p6-percentamount'],
    claim: ['I think 25% of 80 is 25. What is 25% of 80?', '我覺得 80 的 25% 是 25。80 的 25% 是多少？'],
    options: ['25', '20', '40'],
    answer: 1,
    reason: ['25% is one quarter. Divide 80 by 4 to get 20.', '25% 是四分之一。80 除以 4，得 20。']
  },
  'average': {
    lesson: [6, 'p6-equalgroups'],
    claim: ['I added 6, 8 and 10 and got 24. I think 24 is their average. What is their average?', '我把 6、8 和 10 相加，得 24。我覺得平均數是 24。平均數是多少？'],
    options: ['24', '12', '8'],
    answer: 2,
    reason: ['The total is 24. Divide it by 3 because there are three numbers.', '總和是 24。因為有 3 個數，所以要除以 3。']
  },
  'triangle-area': {
    lesson: [5, 'p5-trianglearea'],
    claim: ['My triangle has a base of 8 cm and a height of 5 cm. I think its area is 40 square centimetres. What is its area?', '我的三角形底是 8 厘米，高是 5 厘米。我覺得面積是 40 平方厘米。正確的面積是多少？'],
    options: ['20 cm²', '40 cm²', '13 cm²'],
    answer: 0,
    reason: ['Multiply the base by the height, then divide by 2. 8 × 5 ÷ 2 = 20 cm².', '底乘高，再除以 2。8 × 5 ÷ 2 = 20 平方厘米。']
  },
  'equation-undo': {
    lesson: [5, 'p5-twostep'],
    claim: ['I got x = 7 for 3x + 4 = 19. What should x be?', '我解 3x + 4 = 19 時得到 x = 7。x 應該是多少？'],
    options: ['7', '5', '15'],
    answer: 1,
    reason: ['Subtract 4 from both sides to get 3x = 15. Divide by 3 to get x = 5.', '等式兩邊各減 4，得 3x = 15。再除以 3，得 x = 5。']
  },
  'compare-lengths': {
    lesson: [1, 'alignlength'],
    claim: ['The end of my ribbon is farther to the right, so mine must be longer. What should we do first?', '我的絲帶右端伸得較遠，所以一定較長。比較前應該先做甚麼？'],
    options: [['Line up one end', '對齊同一端'], ['Look at the colours', '看顏色'], ['Move one farther right', '把其中一條移得更右']],
    answer: 0,
    reason: ['Start both ribbons at the same point. Then compare where their other ends reach.', '把兩條絲帶的起點對齊，再比較另一端伸到哪裏。']
  },
  'odd-number': {
    lesson: [1, 'parity'],
    claim: ['I put 9 counters into pairs with none left over. Is 9 even or odd?', '我把 9 粒棋子兩粒一組，沒有剩餘。9 是雙數還是單數？'],
    options: [['Even', '雙數'], ['Odd', '單數'], ['Both', '兩者都是']],
    answer: 1,
    reason: ['Four pairs use 8 counters. One is left over, so 9 is odd.', '四組用了 8 粒棋子，剩下 1 粒，所以 9 是單數。']
  },
  'addition-exchange': {
    lesson: [2, 'p2-carry'],
    claim: ['I added 27 and 16 and got 313. What is 27 + 16?', '我把 27 和 16 相加，得 313。27 + 16 等於多少？'],
    options: ['313', '33', '43'],
    answer: 2,
    reason: ['7 + 6 gives 13 ones. Exchange 10 ones for one ten, making 4 tens and 3 ones.', '7 + 6 得 13 個一。把 10 個一換成 1 個十，便有 4 個十和 3 個一。']
  },
  'metres-to-centimetres': {
    lesson: [2, 'p2-metrescm'],
    claim: ['I wrote 1 metre and 20 centimetres as 30 centimetres. How many centimetres is it?', '我把 1 米 20 厘米寫成 30 厘米。正確是多少厘米？'],
    options: ['30', '120', '102'],
    answer: 1,
    reason: ['1 metre is 100 centimetres. Add the extra 20 to get 120 centimetres.', '1 米等於 100 厘米，再加 20 厘米，得 120 厘米。']
  },
  'angle-opening': {
    lesson: [2, 'p2-compareangles'],
    claim: ['I drew two angles with the same opening. One has longer arms, so I think it is bigger. Are the angles equal?', '我畫了兩個張開程度相同的角。我覺得邊較長的角較大。這兩個角相等嗎？'],
    options: [['Yes', '相等'], ['No', '不相等']],
    answer: 0,
    reason: ['The opening tells us the size of an angle. Making the arms longer leaves the opening the same.', '角的大小取決於張開的程度。把邊延長，張開的程度仍然一樣。']
  },
  'brackets-first': {
    lesson: [3, 'p3-brackets'],
    claim: ['I worked out (4 + 2) × 3 as 4 + 6. What is the correct answer?', '我把 (4 + 2) × 3 算成 4 + 6。正確答案是多少？'],
    options: ['10', '18', '15'],
    answer: 1,
    reason: ['Do the brackets first. 4 + 2 = 6, then 6 × 3 = 18.', '先算括號內的 4 + 2，得 6，再算 6 × 3，得 18。']
  },
  'fraction-of-objects': {
    lesson: [3, 'p3-setfractions'],
    claim: ['There are 3 red and 5 blue counters. I think 3/5 of the counters are red. What fraction is red?', '有 3 粒紅棋子和 5 粒藍棋子。我覺得紅棋子佔全部的 3/5。正確是幾分之幾？'],
    options: ['3/5', '5/8', '3/8'],
    answer: 2,
    reason: ['There are 8 counters in the whole set. Three of those eight are red.', '全部共有 8 粒棋子，其中 3 粒是紅色，所以紅棋子佔 3/8。']
  },
  'equivalent-fraction': {
    lesson: [4, 'p4-fractionexpand'],
    claim: ['I changed 2/3 to 2/6 and said it was the same amount. Which fraction equals 2/3?', '我把 2/3 改成 2/6，並說大小相同。哪個分數等於 2/3？'],
    options: ['4/6', '2/6', '3/6'],
    answer: 0,
    reason: ['Split each third into two equal pieces. Two thirds become four sixths.', '把每個三分之一平均分成兩份，兩個三分之一就變成四個六分之一。']
  },
  'rectangle-area': {
    lesson: [4, 'p4-rectanglearea'],
    claim: ['My rectangle is 7 cm long and 3 cm wide. I added 7 and 3 to find its area. What is its area?', '我的長方形長 7 厘米、闊 3 厘米。我把 7 和 3 相加來算面積。正確的面積是多少？'],
    options: ['10 cm²', '20 cm²', '21 cm²'],
    answer: 2,
    reason: ['There are 3 rows of 7 square centimetres, so the area is 7 × 3 = 21 cm².', '有 3 行，每行有 7 平方厘米，所以面積是 7 × 3 = 21 平方厘米。']
  },
  'decimal-alignment': {
    lesson: [4, 'p4-aligndecimals'],
    claim: ['I added 1.2 and 0.35 and wrote 0.47. What is the correct sum?', '我把 1.2 和 0.35 相加，寫成 0.47。正確的和是多少？'],
    options: ['0.47', '1.55', '1.37'],
    answer: 1,
    reason: ['Write 1.2 as 1.20 and line up the decimal points. 1.20 + 0.35 = 1.55.', '把 1.2 寫成 1.20，對齊小數點。1.20 + 0.35 = 1.55。']
  },
  'unlike-fraction-sum': {
    lesson: [5, 'p5-unlikeadd'],
    claim: ['I added 1/2 and 1/4 and got 2/6. What is the sum?', '我把 1/2 和 1/4 相加，得 2/6。正確的和是多少？'],
    options: ['2/6', '2/4', '3/4'],
    answer: 2,
    reason: ['Write 1/2 as 2/4. Now add the two quarters and one quarter to get 3/4.', '把 1/2 改寫成 2/4。兩個四分之一加一個四分之一，得 3/4。']
  },
  'divide-by-half': {
    lesson: [5, 'p5-fractiongroupsdiv'],
    claim: ['I think 3 ÷ 1/2 is 1.5. How many halves are in 3 wholes?', '我覺得 3 ÷ 1/2 = 1.5。3 個整體裏有多少個二分之一？'],
    options: ['6', '1.5', '3'],
    answer: 0,
    reason: ['Each whole has two halves. Three wholes contain 3 × 2 = 6 halves.', '每個整體有兩個二分之一。3 個整體共有 3 × 2 = 6 個二分之一。']
  },
  'percent-discount': {
    lesson: [6, 'p6-percentdecrease'],
    claim: ['A bag costs $200 before a 10% discount. I think the sale price is $20. What is the sale price?', '一個袋原價 $200，減價 10%。我覺得折實價是 $20。正確的折實價是多少？'],
    options: ['$20', '$180', '$190'],
    answer: 1,
    reason: ['10% of $200 is $20. Take the $20 discount away from $200 to get $180.', '$200 的 10% 是 $20。從原價 $200 減去 $20，折實價是 $180。']
  },
  'speed-per-hour': {
    lesson: [6, 'p6-findspeed'],
    claim: ['A cyclist rides 18 km in 2 hours. I wrote 36 km/h for the average speed. What is it?', '一名單車手用 2 小時騎了 18 公里。我把平均速率寫成每小時 36 公里。正確是多少？'],
    options: ['36 km/h', '16 km/h', '9 km/h'],
    answer: 2,
    reason: ['Divide the distance by the time. 18 ÷ 2 = 9 kilometres per hour.', '距離除以時間。18 ÷ 2 = 9，所以是每小時 9 公里。']
  },
  'circle-radius-area': {
    lesson: [6, 'p6-radiusarea'],
    claim: ['The radius is 3 cm. I used π × 6 × 6 for the area. What is the area in terms of π?', '圓的半徑是 3 厘米。我用 π × 6 × 6 算面積。以 π 表示的面積是多少？'],
    options: ['9π cm²', '36π cm²', '6π cm²'],
    answer: 0,
    reason: ['Use the radius, 3 cm, twice in the formula. π × 3 × 3 = 9π cm².', '公式用的是半徑 3 厘米。π × 3 × 3 = 9π 平方厘米。']
  },
  'p3-trianglesides': {
    lesson: [3, 'p3-trianglesides'],
    claim: ['I think a triangle with three equal sides can only be called equilateral. Which names fit?', '我覺得三邊相等的三角形只能叫等邊三角形。哪些名稱合適？'],
    options: [['Equilateral only', '只有等邊'], ['Equilateral and isosceles', '等邊和等腰']],
    answer: 1,
    reason: ['Three equal sides include at least two equal sides, so both names fit.', '三邊相等也符合「最少兩邊相等」，所以兩個名稱都合適。']
  },
  'p3-triangleright': {
    lesson: [3, 'p3-triangleright'],
    claim: ['I think turning a right-angled triangle makes it lose its right angle. Am I right?', '我覺得把直角三角形轉一轉，直角就會消失。我說得對嗎？'],
    options: [['Yes', '對'], ['No', '不對']],
    answer: 1,
    reason: ['Turning a triangle changes which way it points. Its angles stay the same.', '轉動三角形只會改變它的方向，角的大小不變。']
  },
  'p3-trianglenames': {
    lesson: [3, 'p3-trianglenames'],
    claim: ['I see a right angle and two equal sides. I picked just “right-angled”. Which names fit?', '我看到一個直角和兩條等長邊，只選了「直角」。哪些名稱合適？'],
    options: [['Right-angled only', '只有直角'], ['Isosceles and right-angled', '等腰和直角']],
    answer: 1,
    reason: ['The right angle gives one name. The equal sides give the other.', '直角給它一個名稱，兩條等長邊給它另一個名稱。']
  },
  'p3-trianglefeasibility': {
    lesson: [3, 'p3-trianglefeasibility'],
    claim: ['I think sticks of 4, 6 and 10 units can make a triangle. Can they?', '我覺得長4、6和10單位的小棒可以圍成三角形。可以嗎？'],
    options: [['Yes', '可以'], ['No', '不可以']],
    answer: 1,
    reason: ['4 + 6 equals 10. The two shorter sticks lie flat against the longest one. Their total needs to be greater than 10.', '4 + 6 等於10。兩根較短的小棒只能沿著最長的一根排成直線。它們的長度和要大於10才可以。']
  },
  'p3-maketriangles': {
    lesson: [3, 'p3-maketriangles'],
    claim: ['I drew a right-angled triangle. I think two sides must be equal. Is that always true?', '我畫了一個直角三角形。我覺得一定有兩邊相等。一定是這樣嗎？'],
    options: [['Yes', '是'], ['No', '不是']],
    answer: 1,
    reason: ['A right angle tells us about a corner. A right-angled triangle can have three different side lengths.', '直角說明其中一個角的大小。直角三角形的三條邊可以各有不同的長度。']
  }
};
function credits(){const out=[];for(let year=1;year<=6;year++)for(const topic of root.MathQuizLearnerCatalog?.[year]||[])for(const lesson of topic.lessons)for(const stage of ['together','easy','normal','difficult'])out.push(`${year}:${topic.id}:${lesson.id}:${stage}`);return out;}
function lessonChallengeId(lesson){return 'lesson-'+lesson;}
function lessonChallengeIds(){
 const curated=new Set(Object.values(challenges).map(question=>question.lesson?.[1]));
 return Object.values(root.MathQuizLearnerCatalog||{}).flatMap(topics=>topics.flatMap(topic=>
  topic.lessons.filter(lesson=>!curated.has(lesson.id)).map(lesson=>lessonChallengeId(lesson.id))));
}
function challenge(id){
 if(Object.hasOwn(challenges,id))return challenges[id];
 for(const {questions} of Object.values(root.MathQuizBuddyLessonQuestions||{})){
  if(Object.hasOwn(questions,id))return questions[id];
 }
}

// Each character assigns one top-level SVG element to headwear, clothes or extras.
// Existing look IDs still own all the pieces of a matching set.
const layers=['head','body','extra'];
const patterns={
 scarf:'eee', glasses:'ee', space:'hbhhhb',raincoat:'hbbbh',chef:'hhbbh',
 detective:'hhhbeee',wizard:'hhhbbe'+'e',hero:'bbeeeeeb',
 bee:'hhhbbbb',party:'hhhhbbh',butterfly:'bbbhhhbb',painter:'hhhbbbbeee',
 sports:'hhhbbbeee',scientist:'eebbbeee',mermaid:'hhhhbbbhh',
 knight:'hhhhbbe'+'e',lantern:'hhhhhbbbbe'+'e'
};
const headCounts={pirate:3,gardener:5,dinosaur:2,music:5,sailor:3,pyjamas:4,robot:6,
 strawberry:4,winter:4,cloud:2,ladybird:5,pilot:4,bunny:4,unicorn:5,firefighter:4,
 watermelon:4,postie:4,penguin:3,sunflower:3,dragon:3,icecream:4,acorn:5,train:5,
 panda:5,peach:4,doctor:3,jellyfish:6,giraffe:6,frog:3,carrot:3,'paper-crane':3,
 lifeguard:3,acrobat:3,'cherry-blossom':3,'roller-skater':3,dumpling:2,crab:4,builder:3};
const pieces=new Map();
for(const item of looks.slice(1)){
 const part={head:'',body:'',extra:''};
 const tags=item.art.match(/<g\b[^>]*>[\s\S]*?<\/g>|<[^>]+\/>/g)||[];
 if(item.hood||!(item.id in patterns||item.id in headCounts))part.head=item.art;
 else {
  const pattern=patterns[item.id];
  tags.forEach((tag,i)=>{
   const letter=pattern?pattern[i]:i<headCounts[item.id]?'h':'b';
   part[{h:'head',b:'body',e:'extra'}[letter]]+=tag;
  });
 }
 pieces.set(item.id,part);
}
function outfit(id){
 return layers.map(k=>pieces.get(id)?.[k]?id:'plain');
}
function surprise(current,owned){
 const pool=layers.map(k=>owned.filter(id=>pieces.get(id)?.[k]));
 const next=pool.map(ids=>ids.length?ids[Math.floor(Math.random()*ids.length)]:'plain');
 if(next.join()===current.join()){
  const choices=pool.map((ids,i)=>ids.filter(id=>id!==current[i]));
  const available=choices.map((ids,i)=>ids.length?i:-1).filter(i=>i>=0);
  if(available.length){
   const i=available[Math.floor(Math.random()*available.length)];
   next[i]=choices[i][Math.floor(Math.random()*choices[i].length)];
  }else if(next.some(id=>id!=='plain')){
   const filled=next.map((id,i)=>id==='plain'?-1:i).filter(i=>i>=0);
   next[filled[Math.floor(Math.random()*filled.length)]]='plain';
  }
 }
 return next;
}
function compose(svg,ids,scope){
 const [head,body,extra]=ids;
 const hood=looks.find(x=>x.id===head)?.hood;
 const standing=svg.includes('data-buddy-pose');
 let art='';
 for(const [i,id] of ids.entries()){
  let part=pieces.get(id)?.[layers[i]];
  if(!part)continue;
  if(i===2&&id==='glasses')part+='<path d="M17 48a15 15 0 0 1 15-15" fill="none" stroke="#f56182" stroke-width="4"/><path d="M32 33a15 15 0 0 1 15 15" fill="none" stroke="#ffb62c" stroke-width="4"/><path d="M49 48a15 15 0 0 1 15-15" fill="none" stroke="#30c29c" stroke-width="4"/><path d="M64 33a15 15 0 0 1 15 15" fill="none" stroke="#599cfa" stroke-width="4"/>';
  if(i===1&&standing&&id==='hero'){
   svg=svg.replace('<g data-buddy-body','<path d="M24 75Q11 107 0 118Q14 116 22 124L48 112 74 124Q83 116 96 118Q85 106 72 75Z" fill="#e94960" stroke="#98334e" stroke-width="2"/><g data-buddy-body');
  }
  if(i===1&&standing&&id==='hero')part+='<path d="M17 88L28 80M79 88L68 80M23 92H73" fill="none" stroke="#fff3ac" stroke-dasharray="2 2" stroke-width="1"/>';
  if(i===2&&id==='glasses')part+='<path d="M26 43l5-4m-3 7 7-6m23 3 5-4m-3 7 7-6" stroke="#fff" opacity=".7" stroke-width="1.4"/>';
  if(i===1&&standing&&id==='hero')part='<g transform="translate(0 10)">'+part+'</g>';
  if(i===2&&id==='scarf'&&body!=='plain')part='<g transform="translate(0 -4)">'+part+'</g>';
  art+='<g data-piece="'+layers[i]+'-'+id+'">'+part+'</g>';
 }
 return decorate(svg,'plain',scope,{id:ids.join('_'),hood,art});
}
function decorate(svg,id,scope='avatar',custom){
 const kind=svg.match(/data-classroom="([a-z]+)"/)?.[1];
 if(kind && root.MathQuizGraphics?.classroomPortrait){
  const pose=svg.match(/data-buddy-pose="([a-z]+)"/)?.[1];
  return root.MathQuizGraphics.classroomPortrait(kind,pose,Array.isArray(id)?id:outfit(id),scope);
 }
 if(Array.isArray(id))return compose(svg,id,scope);
 const look=custom||looks.find(x=>x.id===id)||looks[0];if(look.hood){
 // Keep the original ears inside the hood, leaving the waving body untouched.
 const clip='mq-hood-'+scope+'-'+look.id+'-'+(svg.match(/data-graphic="([a-z]+)"/)?.[1]||'buddy')+'-'+(svg.match(/data-buddy-pose="([a-z]+)"/)?.[1]||'head');
 const start=svg.indexOf('<g stroke-width="2.5">');
 if(start>=0)svg=svg.slice(0,start)+'<ellipse cx="48" cy="57" rx="35" ry="28" fill="'+look.hood+'" stroke="none"/><defs><clipPath id="'+clip+'"><ellipse cx="48" cy="57" rx="35" ry="28"/></clipPath></defs><g clip-path="url(#'+clip+')">'+svg.slice(start).replace('</svg>','</g></svg>');
}
if(svg.includes('data-studio='))svg=svg.replace(/^(<svg[^>]*>)/,'$1<g class="pal-pose">');
return svg.replace('<svg ','<svg data-buddy-look="'+look.id+'" ').replace('</svg>','<g data-buddy-accessory="'+look.id+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+look.art+'</g>'+(svg.includes('data-studio=')?'</g>':'')+'</svg>');}
const api={looks,layers,pieces,outfit,surprise,credits,challenges,challenge,lessonChallengeId,lessonChallengeIds,decorate};root.MathQuizBuddyRewardData=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
