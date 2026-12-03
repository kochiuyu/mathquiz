/* Cosmetic rewards only. A credit identifies a native guided practice set, never a mark. */
((root)=>{'use strict';
const looks=[
 {id:'plain',cost:0,name:['Everyday','平日模樣'],art:''},
 {id:'scarf',cost:2,name:['Rainbow scarf','彩虹圍巾'],art:'<path d="M21 73q27 12 54 0l-3 11q-24 11-48 0z" fill="#ef667a" stroke="#704256"/><path d="M56 82l14 3-5 11-13-3z" fill="#f6c94f" stroke="#704256"/><path d="M28 80l4 7m9-4 2 7m10-7 1 6" stroke="#ffe3a5" stroke-width="4"/>'},
 {id:'glasses',cost:2,name:['Bright glasses','繽紛眼鏡'],art:'<g stroke="#6755b3" stroke-width="4"><circle cx="32" cy="48" r="15" fill="#e5f6fc" fill-opacity=".3"/><circle cx="64" cy="48" r="15" fill="#e5f6fc" fill-opacity=".3"/><path d="M47 47q1-3 2 0M17 45l-6-4m68 4 6-4"/></g><path d="M22 42l5-5m28 5 5-5" stroke="white" stroke-width="3"/>'},
 {id:'explorer',cost:3,name:['Explorer hat','探險帽'],art:'<path d="M25 26l5-15q18-10 36 0l5 15z" fill="#efc47f" stroke="#785535"/><path d="M27 20h42v8H25z" fill="#59aa93" stroke="#426e58"/><ellipse cx="48" cy="28" rx="38" ry="7" fill="#edc47e" stroke="#785535"/><path d="M42 9l-3 8" stroke="#fff2c7" stroke-width="4"/>'},
 {id:'crown',cost:3,name:['Star crown','星星皇冠'],art:'<path d="M23 29l-5-17 18 7L48 5l12 14 18-7-5 17z" fill="#ffd15d" stroke="#9f692d"/><path d="M23 29h50v7H23z" fill="#f4ad61" stroke="#9f692d"/><path d="M48 14l2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#fff7d4" stroke="#c08a31" stroke-width="1"/>'},
 {id:'space',cost:5,name:['Space explorer','太空探險家'],art:'<circle cx="48" cy="45" r="42" fill="#a9e5f1" fill-opacity=".14" stroke="#4c78b3" stroke-width="4"/><path d="M20 81h56l5 12H15z" fill="#e0e6fc" stroke="#4c78b3"/><rect x="4" y="40" width="10" height="20" rx="4" fill="#b4c5ed" stroke="#4c78b3"/><rect x="82" y="40" width="10" height="20" rx="4" fill="#b4c5ed" stroke="#4c78b3"/><path d="M25 18q8-7 18-7" stroke="white" stroke-width="5"/><circle cx="67" cy="88" r="3" fill="#ef6d7e" stroke="none"/>'}
];
function credits(){const out=[];for(let year=1;year<=6;year++)for(const topic of root.MathQuizLearnerCatalog?.[year]||[])for(const lesson of topic.lessons)for(const stage of ['together','easy','normal','difficult'])out.push(`${year}:${topic.id}:${lesson.id}:${stage}`);return out;}
function decorate(svg,id){const look=looks.find(x=>x.id===id)||looks[0];return svg.replace('<svg ','<svg data-buddy-look="'+look.id+'" ').replace('</svg>','<g data-buddy-accessory="'+look.id+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+look.art+'</g></svg>');}
const api={looks,credits,decorate};root.MathQuizBuddyRewardData=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
