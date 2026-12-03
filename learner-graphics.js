/* Decorative, local SVG illustrations. Text labels and native records remain authoritative. */
(()=>{'use strict';
const groups={
 number:['count','array','operations','money','algebra'],
 fraction:['fraction','decimal','percent'],
 measure:['ruler','clock','calendar','capacity','weight','area','speed'],
 shape:['solid','shapes','position','compass','angle','circle','symmetry'],
 data:['bars','line','pie','average']
};
const topics={
 1:{first:'count',subtract:'operations',hundred:'count',groups:'array',relations:'position',calculate:'operations',measure:'ruler',ruler:'ruler',money:'money',time:'clock',solids:'solid',flat:'shapes',positions:'position',numberstart:'count',partstart:'array'},
 2:{numbers:'count',arithmetic:'operations',faces:'solid',multiply:'array',facts:'array',metres:'ruler',pictograms:'bars',thousands:'count',money:'money',change:'money',division:'array',angles:'angle',quads:'shapes',minutes:'clock',calendar:'calendar',directions:'compass'},
 3:{numbers:'count',multiply:'array',division:'array',mixed:'operations',fractions:'fraction',fractionops:'fraction',length:'ruler',time:'clock',capacity:'capacity',clock24:'clock',weight:'weight',quads:'shapes',triangles:'shapes',bars:'bars'},
 4:{multiply:'array',division:'array',factors:'array',common:'array',fractions:'fraction',fractionops:'fraction',perimeter:'ruler',area:'area',shapes:'shapes',cutbuild:'shapes',directions:'compass',decimals:'decimal',decimalops:'decimal',bars:'bars',mixed:'operations'},
 5:{numbers:'count',unlike:'fraction',product:'fraction',decimalproduct:'decimal',quotient:'fraction',letters:'algebra',equations:'algebra',area:'area',volume:'solid',circles:'circle',solids:'solid',bars:'bars'},
 6:{division:'decimal',conversion:'fraction',percent:'percent',percentuse:'percent',equations:'algebra',angles:'angle',volume:'capacity',circumference:'circle',circlearea:'circle',averages:'average',linegraphs:'line',time:'clock',speed:'speed',travel:'line',symmetry:'symmetry',piecharts:'pie',statistics:'bars'}
};
const grid=(cols,rows,size,x,y,gap=5)=>Array.from({length:cols*rows},(_,i)=>`<rect x="${x+(i%cols)*(size+gap)}" y="${y+Math.floor(i/cols)*(size+gap)}" width="${size}" height="${size}" rx="3" fill="${i%3===0?'var(--mq-ink)':'var(--mq-fill)'}"/>`).join('');
const drawings={
 count:'<rect x="15" y="45" width="19" height="34" rx="5" fill="var(--mq-fill)"/><rect x="39" y="29" width="19" height="50" rx="5" fill="var(--mq-mid)"/><rect x="63" y="14" width="19" height="65" rx="5" fill="var(--mq-ink)"/><path d="M12 82h73"/>',
 array:grid(4,3,12,17,25),
 operations:'<rect x="13" y="12" width="70" height="72" rx="15" fill="var(--mq-fill)"/><path d="M27 33h18m-9-9v18m18-9h16M27 57l16 16m0-16L27 73m29-12h15m-15 10h15"/>',
 money:'<rect x="12" y="19" width="70" height="42" rx="7" fill="var(--mq-fill)"/><circle cx="47" cy="40" r="12" fill="white"/><circle cx="63" cy="68" r="16" fill="var(--mq-mid)"/><circle cx="35" cy="72" r="12" fill="var(--mq-fill)"/><path d="M20 30h7m43 20h5"/>',
 algebra:'<path d="M48 15v60m-18 7h36M19 29h58"/><circle cx="48" cy="27" r="6" fill="var(--mq-ink)"/><path d="M22 30L10 57h24zm52 0L62 57h24z" fill="var(--mq-fill)"/><path d="M10 57q12 19 24 0m28 0q12 19 24 0" fill="var(--mq-mid)"/>',
 fraction:'<circle cx="48" cy="48" r="32" fill="white"/><path d="M48 48V16a32 32 0 0 1 32 32z" fill="var(--mq-ink)"/><path d="M48 48h32a32 32 0 0 1-32 32z" fill="var(--mq-mid)"/><path d="M16 48h64M48 16v64"/>',
 decimal:'<rect x="13" y="24" width="24" height="48" rx="5" fill="var(--mq-fill)"/><circle cx="46" cy="69" r="3" fill="var(--mq-ink)"/><path d="M58 25v47m8-47v47m8-47v47m8-47v47"/>',
 percent:'<rect x="13" y="13" width="70" height="70" rx="14" fill="var(--mq-fill)"/><circle cx="32" cy="32" r="9" fill="white"/><circle cx="64" cy="64" r="9" fill="white"/><path d="M29 70l38-44"/>',
 ruler:'<path d="M15 68l53-53 17 17-53 53z" fill="var(--mq-fill)"/><path d="M28 56l9 9m1-19l6 6m4-16l9 9m1-19l6 6"/><circle cx="30" cy="70" r="2" fill="var(--mq-ink)"/>',
 clock:'<circle cx="48" cy="48" r="34" fill="white"/><path d="M48 48V27m0 21 18 10M48 16v6m30 26h-6M48 80v-6M16 48h6"/><circle cx="48" cy="48" r="4" fill="var(--mq-ink)"/>',
 calendar:'<rect x="16" y="20" width="64" height="61" rx="10" fill="white"/><path d="M16 37h64M32 13v15m32-15v15"/>'+grid(3,2,9,28,46,6),
 capacity:'<path d="M30 13h36v12l8 53q0 7-8 7H30q-8 0-8-7l8-53z" fill="white"/><path d="M28 55h40l5 23q0 6-7 6H30q-7 0-7-6z" fill="var(--mq-fill)"/><path d="M54 36h10M54 47h11M54 58h12M54 69h14"/>',
 weight:'<path d="M20 41h56l8 39H12z" fill="var(--mq-fill)"/><circle cx="48" cy="45" r="24" fill="white"/><path d="M48 45l12-13M31 45h4m13-17v4m17 13h-4"/><circle cx="48" cy="45" r="3" fill="var(--mq-ink)"/>',
 area:'<path d="M16 17h64v63H16z" fill="var(--mq-fill)"/><path d="M16 38h64M16 59h64M37 17v63M58 17v63"/><path d="M37 38h21v21H37z" fill="var(--mq-ink)"/>',
 speed:'<path d="M19 68a33 33 0 1 1 58 0z" fill="white"/><path d="M48 56l20-23M24 49l6 2m18-30v7m23 21-6 2M17 82h63"/><circle cx="48" cy="56" r="5" fill="var(--mq-ink)"/>',
 solid:'<path d="M48 10l33 19v38L48 86 15 67V29z" fill="var(--mq-fill)"/><path d="M48 48l33-19v38L48 86z" fill="var(--mq-mid)"/><path d="M15 29l33 19 33-19M48 48v38"/>',
 shapes:'<circle cx="29" cy="31" r="17" fill="var(--mq-fill)"/><path d="M66 16l22 38H44z" fill="var(--mq-mid)"/><rect x="23" y="55" width="32" height="29" rx="3" fill="white"/>',
 position:'<path d="M12 31h72M12 67h72M29 14v70m38-70v70" stroke-dasharray="3 5"/><circle cx="48" cy="48" r="14" fill="var(--mq-mid)"/><path d="M48 11l-7 9m7-9 7 9M85 48l-9-7m9 7-9 7"/>',
 compass:'<circle cx="48" cy="48" r="33" fill="white"/><path d="M59 27L53 53 27 69l16-26z" fill="var(--mq-mid)"/><path d="M59 27L43 43l10 10z" fill="var(--mq-ink)"/><path d="M48 10v8m38 30h-8M48 86v-8M10 48h8"/>',
 angle:'<path d="M16 77h68M16 77l48-59"/><path d="M16 77h30a30 30 0 0 0-11-23z" fill="var(--mq-fill)"/><path d="M16 77h68M16 77l48-59"/>',
 circle:'<circle cx="48" cy="48" r="33" fill="var(--mq-fill)"/><path d="M48 48h33"/><circle cx="48" cy="48" r="4" fill="var(--mq-ink)"/><path d="M48 15a33 33 0 0 1 33 33" stroke-width="6"/>',
 symmetry:'<path d="M41 24L17 16v30l22 26-3 12-17-3-6-18 26-13z" fill="var(--mq-fill)"/><path d="M55 24l24-8v30L57 72l3 12 17-3 6-18-26-13z" fill="var(--mq-mid)"/><path d="M48 9v78" stroke-dasharray="4 5"/>',
 bars:'<path d="M14 14v68h70"/><rect x="24" y="49" width="13" height="27" rx="3" fill="var(--mq-fill)"/><rect x="45" y="34" width="13" height="42" rx="3" fill="var(--mq-mid)"/><rect x="66" y="19" width="13" height="57" rx="3" fill="var(--mq-ink)"/>',
 line:'<path d="M14 14v68h70M23 64l18-22 18 8 22-28"/><circle cx="23" cy="64" r="4" fill="var(--mq-mid)"/><circle cx="41" cy="42" r="4" fill="var(--mq-mid)"/><circle cx="59" cy="50" r="4" fill="var(--mq-mid)"/><circle cx="81" cy="22" r="4" fill="var(--mq-ink)"/>',
 pie:'<path d="M44 17a32 32 0 1 0 32 32H44z" fill="var(--mq-fill)"/><path d="M53 10v30h30a30 30 0 0 0-30-30z" fill="var(--mq-mid)"/>',
 average:'<rect x="17" y="50" width="14" height="29" rx="3" fill="var(--mq-fill)"/><rect x="41" y="19" width="14" height="60" rx="3" fill="var(--mq-mid)"/><rect x="65" y="38" width="14" height="41" rx="3" fill="var(--mq-fill)"/><path d="M10 43h76" stroke-dasharray="5 5"/>',
 learn:'<path d="M48 26q-16-11-33-5v52q17-6 33 5 16-11 33-5V21q-17-6-33 5z" fill="white"/><path d="M48 26v52M25 35l13 2m-13 10 13 2m20-12 13-2m-13 14 13-2"/>',
 together:'<circle cx="32" cy="31" r="13" fill="var(--mq-fill)"/><circle cx="66" cy="31" r="13" fill="var(--mq-mid)"/><path d="M11 77v-9q0-18 21-18t21 18v9m-5-19q5-8 18-8 20 0 20 18v9" fill="white"/>',
 practise:'<path d="M20 62l42-42 14 14-42 42-19 5z" fill="var(--mq-fill)"/><path d="M62 20l7-7q4-4 8 0l6 6q4 4 0 8l-7 7M20 62l14 14m21-49 14 14M15 81l5-19"/>',
 fox:'<path d="M15 20l22 9 11-3 11 3 22-9-5 43L48 85 20 63z" fill="#edac64"/><path d="M15 20l22 9-15 17m59-26-22 9 15 17" fill="#bd623d"/><path d="M20 55l28 16 28-16L48 85z" fill="#fff8e8"/><path d="M32 49h1m30 0h1" stroke-width="6"/><path d="M43 65h10l-5 7z" fill="#253e48"/>',
 owl:'<path d="M18 20l19 9h22l19-9v41q0 25-30 25T18 61z" fill="#a6b9da"/><circle cx="33" cy="47" r="17" fill="#fff8e8"/><circle cx="63" cy="47" r="17" fill="#fff8e8"/><circle cx="33" cy="47" r="5" fill="#253e48"/><circle cx="63" cy="47" r="5" fill="#253e48"/><path d="M43 58h10l-5 9z" fill="#e9ad54"/><path d="M36 75h1m11 3h1m11-3h1"/>',
 otter:'<circle cx="20" cy="35" r="11" fill="#b68b6f"/><circle cx="76" cy="35" r="11" fill="#b68b6f"/><ellipse cx="48" cy="52" rx="33" ry="32" fill="#c69b79"/><ellipse cx="48" cy="65" rx="23" ry="16" fill="#fff5df"/><path d="M33 45h1m29 0h1" stroke-width="5"/><path d="M42 58h12l-6 7z" fill="#253e48"/><path d="M48 65v5m0 0q-5 5-10 0m10 0q5 5 10 0M18 62l12 3m48-3-12 3"/>'
};
function svg(kind){return `<svg class="mq-illustration" data-graphic="${kind}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" aria-hidden="true" focusable="false" fill="none" stroke="var(--mq-ink,#28596a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${drawings[kind]||drawings.count}</svg>`;}
function spec(grade,topic){const kind=topics[grade]?.[topic]||'count';return {kind,family:Object.keys(groups).find(g=>groups[g].includes(kind))||'number'};}
function topic(grade,id){return svg(spec(grade,id).kind);}
function avatar(slot){const base=svg(['fox','owl','otter'][slot]||'fox');return window.MathQuizBuddy?.decorate?window.MathQuizBuddy.decorate(base,slot):base;}
const hero=()=>`<svg class="mq-maths-scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190" aria-hidden="true" focusable="false"><ellipse cx="157" cy="168" rx="128" ry="11" fill="#cfddd4"/><path d="M37 138h219" stroke="#2c5360" stroke-width="4" stroke-linecap="round"/><g transform="translate(20 16) rotate(-9 55 65)"><rect x="8" y="8" width="92" height="116" rx="13" fill="#fffdf7" stroke="#28596a" stroke-width="3"/><path d="M25 27h40m-40 10h54" stroke="#bdd7de" stroke-width="5" stroke-linecap="round"/><circle cx="55" cy="80" r="26" fill="#ffe1a9" stroke="#8e6230" stroke-width="3"/><path d="M55 54v26h26" fill="#e3aa5b" stroke="#8e6230" stroke-width="3"/></g><g transform="translate(129 50) rotate(8 60 45)"><rect x="0" y="0" width="111" height="88" rx="14" fill="#c4e5db" stroke="#28596a" stroke-width="3"/><path d="M21 23h19m-10-9v18m30-9h19M22 54l17 17m0-17L22 71m39-14h18m-18 12h18" stroke="#28596a" stroke-width="5" stroke-linecap="round"/></g><path d="M239 21l18 29h-36z" fill="#d8c9ec" stroke="#6b558d" stroke-width="3"/><path d="M258 86l14-5 27 70-14 5z" fill="#ffd18e" stroke="#8e6230" stroke-width="3"/><path d="M274 103l8-3m-3 15 8-3m-4 15 8-3" stroke="#8e6230" stroke-width="3"/><path d="M120 12v12m-6-6h12M271 57v10m-5-5h10" stroke="#5b8d7a" stroke-width="3" stroke-linecap="round"/></svg>`;
window.MathQuizGraphics={topics,spec,topic,avatar,svg,hero};
})();
