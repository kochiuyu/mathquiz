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
 fox:`<g stroke-width="2.5"><path d="M23 38Q15 13 22 13L41 31m32 7q8-25 1-25L55 31" fill="#db8249"/><path d="M23 21l4 14 8-5m38-9-4 14-8-5" fill="#f4b7a7" stroke="none"/><path d="M18 46q-3-16 17-17 13-8 26 0 20 1 17 17l7 11-8 3 5 4Q69 80 48 84 27 80 14 64l5-4-8-3z" fill="#d87045"/><g stroke="none"><path d="M18 46q-3-16 17-17 13-8 26 0 20 1 17 17l7 11-8 3 5 4Q69 80 48 84 27 80 14 64l5-4-8-3z" fill="#efa76a" transform="translate(2 3) scale(.958 .92)"/><path d="M18 46q-3-16 17-17 13-8 26 0 20 1 17 17l7 11-8 3 5 4Q69 80 48 84 27 80 14 64l5-4-8-3z" fill="#ffbd76" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g><path d="M15 57q14-10 33 5 19-15 33-5l-8 3 5 5Q66 78 48 82 30 78 18 65l5-5z" fill="#fff7e8" stroke="none"/><g stroke="none"><g transform="translate(33 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#df9057"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(63 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#df9057"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g><g fill="#ef99a8" stroke="none" opacity=".8"><ellipse cx="24" cy="61" rx="5" ry="3"/><ellipse cx="72" cy="61" rx="5" ry="3"/></g><path d="M43 61q5-3 10 0l-5 5z" fill="#473d47" stroke="none"/><path d="M48 66v2m0 0q-4 5-8 0m8 0q4 5 8 0" fill="none" stroke="#65505a" stroke-width="2"/></g>`,
 owl:`<g stroke-width="2.5"><path d="M19 40q-7-23 1-21l15 9q13-8 26 0l15-9q8-2 1 21v20q2 24-29 25-31-1-29-25z" fill="#8980bf"/><g stroke="none"><path d="M19 40q-7-23 1-21l15 9q13-8 26 0l15-9q8-2 1 21v20q2 24-29 25-31-1-29-25z" fill="#b9b7e5" transform="translate(2 3) scale(.958 .92)"/><path d="M19 40q-7-23 1-21l15 9q13-8 26 0l15-9q8-2 1 21v20q2 24-29 25-31-1-29-25z" fill="#d3cffa" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g><path d="M24 36q11-13 24 2 13-15 24-2 11 13-1 28-11 11-23-1-12 12-23 1-12-15-1-28z" fill="#fff8ea" stroke="none"/><g stroke="none"><g transform="translate(33 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#a68ce6"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(63 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#a68ce6"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g><g fill="#ef99a8" stroke="none" opacity=".8"><ellipse cx="24" cy="61" rx="5" ry="3"/><ellipse cx="72" cy="61" rx="5" ry="3"/></g><path d="M43 58q5-3 10 0l-5 7z" fill="#f3c362" stroke="#a4793d" stroke-width="1.5"/><path d="M43 68q5 4 10 0" fill="none" stroke="#655b76" stroke-width="2"/><path d="M21 65q1 8 8 10m46-10q-1 8-8 10" fill="none" stroke="#8f91c3"/><path d="M38 75q2 3 4 0m12 0q2 3 4 0" fill="none" stroke="#8f91c3" stroke-width="2"/></g>`,
 otter:`<g stroke-width="2.5"><circle cx="23" cy="31" r="7" fill="#a17860"/><circle cx="73" cy="31" r="7" fill="#a17860"/><circle cx="23" cy="31" r="3.5" fill="#d8ad94" stroke="none"/><circle cx="73" cy="31" r="3.5" fill="#d8ad94" stroke="none"/><path d="M16 48q0-18 15-20 17-6 34 0 15 2 15 20v9q1 21-19 25-13 5-26 0-20-4-19-25z" fill="#80523e"/><g stroke="none"><path d="M16 48q0-18 15-20 17-6 34 0 15 2 15 20v9q1 21-19 25-13 5-26 0-20-4-19-25z" fill="#b38b70" transform="translate(2 3) scale(.958 .92)"/><path d="M16 48q0-18 15-20 17-6 34 0 15 2 15 20v9q1 21-19 25-13 5-26 0-20-4-19-25z" fill="#ce9e78" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g><ellipse cx="37" cy="64" rx="17" ry="11" fill="#faecd7" stroke="none"/><ellipse cx="59" cy="64" rx="17" ry="11" fill="#faecd7" stroke="none"/><ellipse cx="48" cy="74" rx="17" ry="7" fill="#faecd7" stroke="none"/><g stroke="none"><g transform="translate(33 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#5eb9b0"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(63 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#5eb9b0"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g><g fill="#e6a39e" stroke="none" opacity=".65"><ellipse cx="24" cy="60" rx="4.5" ry="2.5"/><ellipse cx="72" cy="60" rx="4.5" ry="2.5"/></g><path d="M41 57q7-4 14 0l-3 6q-4 3-8 0z" fill="#4b3e3b" stroke="none"/><path d="M48 63v5m0 0q-5 5-10 0m10 0q5 5 10 0" fill="none" stroke="#715346" stroke-width="2"/><path d="M29 62l-12-3m11 8H15m15 4-10 3m47-12 12-3m-11 8h13m-15 4 10 3" fill="none" stroke="#775849" stroke-width="1.6"/></g>`,
 platypus:`<g stroke-width="2.5">
  <path d="M16 49q-2-16 17-20 6-2 10-6 1 4-1 6 6-3 8-7 3 3 1 7 24-2 29 19 2 18-10 27-8 9-22 9t-22-9Q15 64 16 49z" fill="#966448"/><g stroke="none"><path d="M16 49q-2-16 17-20 6-2 10-6 1 4-1 6 6-3 8-7 3 3 1 7 24-2 29 19 2 18-10 27-8 9-22 9t-22-9Q15 64 16 49z" fill="#cd9f70" transform="translate(2 3) scale(.958 .92)"/><path d="M16 49q-2-16 17-20 6-2 10-6 1 4-1 6 6-3 8-7 3 3 1 7 24-2 29 19 2 18-10 27-8 9-22 9t-22-9Q15 64 16 49z" fill="#e6b982" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g>
  <path d="M22 58q9-5 14 2m24 0q7-7 14-2" fill="none" stroke="#e7b0a2" stroke-width="4"/>
  <g stroke="none"><g transform="translate(33 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#5bbbc3"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(63 47) scale(1)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#5bbbc3"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g>
  <path d="M26 65q5-8 22-7 17-1 22 7 2 8-8 13-14 5-28 0-10-5-8-13z" fill="#8ba3a8" stroke="#546b73"/>
  <path d="M32 68q16 7 32 0" stroke="#546b73" stroke-width="1.6"/>
  <path d="M41 62h.1m13.9 0h.1" stroke="#546b73" stroke-width="2"/>
 </g>`,
 panda:`<g stroke-width="2.5">
  <circle cx="23" cy="30" r="12" fill="#344554"/><circle cx="73" cy="30" r="12" fill="#344554"/>
  <path d="M18 36q-3-9 5-12m50 0q8 3 5 12" stroke="#617482" stroke-width="3"/>
  <path d="M14 54q0-26 34-27t34 27q1 28-34 30T14 54z" fill="#c5c6d2"/><g stroke="none"><path d="M14 54q0-26 34-27t34 27q1 28-34 30T14 54z" fill="#fff8eb" transform="translate(2 3) scale(.958 .92)"/><path d="M14 54q0-26 34-27t34 27q1 28-34 30T14 54z" fill="#fffdf5" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g>
  <g stroke="none">
    <ellipse cx="32" cy="49" rx="11" ry="13" transform="rotate(24 32 49)" fill="#344554" stroke="none"/>
    <ellipse cx="64" cy="49" rx="11" ry="13" transform="rotate(-24 64 49)" fill="#344554" stroke="none"/>
    <g transform="translate(32 49) scale(0.93)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#82c3a0"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="white" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(64 49) scale(0.93)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#82c3a0"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="white" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g>
  <g fill="#e8a2a8" stroke="none"><ellipse cx="24" cy="63" rx="5" ry="2.5"/><ellipse cx="72" cy="63" rx="5" ry="2.5"/></g>
  <path d="M43 61q5-3 10 0l-5 5z" fill="#344554" stroke="none"/>
  <path d="M48 65v3m0 0q-4 6-9 0m9 0q4 6 9 0" stroke="#44515b" stroke-width="1.8"/>
 </g>`,
 bear:`<g stroke-width="2.5" stroke="#563024">
  <g fill="#a7623d"><circle cx="20" cy="27" r="13"/><circle cx="76" cy="27" r="13"/></g>
  <g stroke="none" fill="#edaa79"><circle cx="20" cy="27" r="8.5"/><circle cx="76" cy="27" r="8.5"/></g>
  <path d="M11 54Q12 21 48 21T85 54Q88 85 48 85T11 54Z" fill="#925031"/>
  <g stroke="none">
  <ellipse cx="48" cy="52" rx="35" ry="29" fill="#b86d3d"/><ellipse cx="48" cy="45" rx="30" ry="21" fill="#c67d49"/>
  <path d="M39 28q5-4 9 0l5-2" stroke="#f3af70" fill="none" stroke-width="2"/>
  <ellipse cx="48" cy="65" rx="16" ry="13" fill="#ffda99"/>
  <path d="M26 36q5-4 10-2m24 0q5-2 10 2" fill="none" stroke="#723c22" stroke-width="2"/>
    <g transform="translate(32 49) scale(0.93)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#e3a765"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#48291f" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(64 49) scale(0.93)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#e3a765"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#48291f" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g>
  <g stroke="none" fill="#f89b79"><ellipse cx="23" cy="62" rx="5" ry="3"/><ellipse cx="73" cy="62" rx="5" ry="3"/></g>
  <path d="M41 60q0-5 7-5t7 5q-1 5-7 6-6-1-7-6" fill="#3c2020" stroke="none"/><ellipse cx="46" cy="58" rx="2.5" ry="1.2" fill="#ac8170" stroke="none"/>
  <path d="M48 65v3q-4 6-9 1m9-1q4 6 9 1" stroke-width="2"/>
 </g>`,
 tortoise:`<g stroke-width="2.5">
  <path d="M16 53q0-17 12-23 9-5 20-5 18 0 28 10 9 9 8 22-1 14-14 21-9 5-22 5-15 0-24-7-10-7-8-23z" fill="#639969"/><g stroke="none"><path d="M16 53q0-17 12-23 9-5 20-5 18 0 28 10 9 9 8 22-1 14-14 21-9 5-22 5-15 0-24-7-10-7-8-23z" fill="#a7c783" transform="translate(2 3) scale(.958 .92)"/><path d="M16 53q0-17 12-23 9-5 20-5 18 0 28 10 9 9 8 22-1 14-14 21-9 5-22 5-15 0-24-7-10-7-8-23z" fill="#c4e78b" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g>
  <path d="M19 62q20-12 31-7 12-4 32 7-6 20-34 19-22 0-29-19z" fill="#dce5a8" stroke="none"/>
  <path d="M32 31l5 4m10-8v5m10-4-2 5" stroke="#72935d" stroke-width="2.2"/>
  <g stroke="none"><g transform="translate(33 47) scale(0.96)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#90cd68"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(63 47) scale(0.96)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#90cd68"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g>
  <g fill="#eab191" stroke="none"><ellipse cx="25" cy="61" rx="5" ry="2.6"/><ellipse cx="72" cy="61" rx="5" ry="2.6"/></g>
  <path d="M45 59h.1m5.9 0h.1" stroke="#5e764f" stroke-width="2.5"/>
  <path d="M40 65q8 8 16 0" stroke="#5e764f" stroke-width="2"/>
 </g>`,
 rabbit:`<g stroke-width="2.5">
  <path d="M29 39C20 28 17 6 23 4q8-3 16 14 4 8 5 18m9 0q3-29 13-33 10-3 8 14-1 12-8 23" fill="#f3e7d6"/>
  <path d="M30 32q-8-15-5-21 4-1 9 10 2 5 4 12m21 0q2-16 7-22 4-3 3 4-1 8-6 18" fill="#df9aaa" stroke="none"/>
  <path d="M15 55q1-24 33-25 33 1 33 25 2 28-33 29T15 55z" fill="#d6a6a2"/><g stroke="none"><path d="M15 55q1-24 33-25 33 1 33 25 2 28-33 29T15 55z" fill="#f3e7d6" transform="translate(2 3) scale(.958 .92)"/><path d="M15 55q1-24 33-25 33 1 33 25 2 28-33 29T15 55z" fill="#fff7ea" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g>
  <path d="M19 63q12-8 29-2 16-6 29 2-3 17-29 18-24-1-29-18z" fill="#fff8ed" stroke="none"/>
  <g stroke="none"><g transform="translate(33 49) scale(0.95)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#cf91bf"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(63 49) scale(0.95)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#cf91bf"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g>
  <g fill="#eaa4ae" stroke="none"><ellipse cx="24" cy="63" rx="5" ry="2.6"/><ellipse cx="72" cy="63" rx="5" ry="2.6"/></g>
  <path d="M43 60q5-3 10 0l-5 5z" fill="#b76c88" stroke="none"/>
  <path d="M45 68h6v6h-6z" fill="white" stroke="#8c6b70" stroke-width="1.4"/>
  <path d="M48 65v5m0-3q-5 5-9 0m9 0q5 5 9 0" stroke="#755565" stroke-width="1.7"/>
 </g>`,
 kangaroo:`<g stroke-width="2.5">
  <path d="M28 41q-10-7-13-22-1-7 5-5 13 5 20 23m16 0q7-19 20-23 6-3 5 5-3 15-13 22" fill="#c37854"/>
  <path d="M27 35q-5-6-8-15 9 3 15 16m28 0q6-13 15-16-3 9-8 15" fill="#f0afa0" stroke="none"/>
  <path d="M22 53q0-15 12-17 6-5 14-5 11 0 16 5 10 2 10 17 1 7 7 13 3 11-12 15-9 4-21 4-13 0-23-4-13-4-10-15 6-6 7-13z" fill="#ae634a"/><g stroke="none"><path d="M22 53q0-15 12-17 6-5 14-5 11 0 16 5 10 2 10 17 1 7 7 13 3 11-12 15-9 4-21 4-13 0-23-4-13-4-10-15 6-6 7-13z" fill="#d79465" transform="translate(2 3) scale(.958 .92)"/><path d="M22 53q0-15 12-17 6-5 14-5 11 0 16 5 10 2 10 17 1 7 7 13 3 11-12 15-9 4-21 4-13 0-23-4-13-4-10-15 6-6 7-13z" fill="#eeb07a" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g>
  <path d="M20 71q7-12 28-12 21 0 28 12-4 11-28 12-24-1-28-12z" fill="#ffead1" stroke="none"/>
  <g stroke="none"><g transform="translate(33 49) scale(0.92)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#eda357"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(63 49) scale(0.92)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#eda357"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g>
  <g fill="#eca18b" stroke="none"><ellipse cx="25" cy="63" rx="4.5" ry="2.4"/><ellipse cx="71" cy="63" rx="4.5" ry="2.4"/></g>
  <path d="M41 62q7-5 14 0-2 6-7 6t-7-6z" fill="#594642" stroke="none"/>
  <path d="M48 68v3m-8 0q4 5 8 0 4 5 8 0" stroke="#76564a" stroke-width="1.7"/>
 </g>`,
 koala:`<g stroke-width="2.5">
  <path d="M30 33c-6-13-23-14-27-1-5 12 1 26 13 27l14-8m36-18c6-13 23-14 27-1 5 12-1 26-13 27l-14-8" fill="#96a8bd"/>
  <path d="M19 47c-7 2-11-4-10-10 2-8 9-9 15-2zm58 0c7 2 11-4 10-10-2-8-9-9-15-2z" fill="#e9bdc7" stroke="none"/>
  <path d="M16 53q3-17 20-21l-3-5 10 3q2-6 8-8l-1 8q26 1 30 23 6 29-32 30-38-1-32-30z" fill="#70869d"/><g stroke="none"><path d="M16 53q3-17 20-21l-3-5 10 3q2-6 8-8l-1 8q26 1 30 23 6 29-32 30-38-1-32-30z" fill="#a9b9ca" transform="translate(2 3) scale(.958 .92)"/><path d="M16 53q3-17 20-21l-3-5 10 3q2-6 8-8l-1 8q26 1 30 23 6 29-32 30-38-1-32-30z" fill="#c3d4e0" opacity=".7" transform="translate(5 7) scale(.88 .8)"/></g>
  <path d="M20 67q11-9 28-4 17-5 28 4-4 12-28 13-24-1-28-13z" fill="#e5edf1" stroke="none"/>
  <g stroke="none"><g transform="translate(31 53) scale(0.79)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#89bbee"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g><g transform="translate(65 53) scale(0.79)">
    <g class="buddy-eyes"><ellipse rx="8" ry="10" fill="#fff9ee"/>
    <ellipse rx="7.3" ry="9.4" fill="#212c43"/><ellipse cy="2" rx="6.2" ry="6.6" fill="#89bbee"/>
    <ellipse cy="-.9" rx="5.8" ry="7" fill="#18263a"/>
    <circle cx="-2.3" cy="-3.6" r="2.65" fill="white"/><circle cx="3" cy="3.5" r="1.35" fill="#fff"/>
    <path class="buddy-glint" d="M3-7Q3-4 5.6-4 3-4 3-1 3-4 .4-4 3-4 3-7" fill="white"/></g>
    <path class="buddy-smile" d="M-6 2Q0-7 6 2" stroke="#28344b" stroke-width="3.6" fill="none" opacity="0"/>
   </g></g>
  <ellipse cx="48" cy="57" rx="8" ry="12" fill="#304552" stroke="none"/>
  <path d="M46 50q1-3 3-2" stroke="#8197aa" stroke-width="1.7"/>
  <g fill="#dc9faa" stroke="none"><ellipse cx="25" cy="65" rx="4.2" ry="2.3"/><ellipse cx="71" cy="65" rx="4.2" ry="2.3"/></g>
  <path d="M41 70q7 7 14 0" stroke-width="1.8"/>
 </g>`
};
const portraitPaws = {
 fox:'<ellipse cx="34" cy="83" rx="8" ry="5" fill="#fff4df"/><ellipse cx="62" cy="83" rx="8" ry="5" fill="#fff4df"/>',
 owl:'<ellipse cx="36" cy="85" rx="6" ry="3" fill="#f3c362"/><ellipse cx="60" cy="85" rx="6" ry="3" fill="#f3c362"/>',
 otter:'<ellipse cx="34" cy="82" rx="10" ry="4" fill="#b38b70"/><ellipse cx="62" cy="82" rx="10" ry="4" fill="#b38b70"/><path d="M30 81l1 3m5-3 1 3m21-3 1 3m5-3 1 3" stroke="#e6c7aa" stroke-width="1.5"/>',
 platypus:'<path d="M23 83q8-9 18-2l-2 6H22zm34-2q10-7 17 2l1 4H59z" fill="#8ba3a8" stroke="#546b73"/>',
 panda:'<g fill="#344554"><ellipse cx="32" cy="83" rx="8" ry="5"/><ellipse cx="64" cy="83" rx="8" ry="5"/></g>',
 bear:'<g fill="#9b5735"><ellipse cx="32" cy="83" rx="8" ry="5"/><ellipse cx="64" cy="83" rx="8" ry="5"/></g>',
 tortoise:'<path d="M23 83q5-6 13-3 5 1 5 6H22zm32 3q0-5 5-6 8-3 13 3l1 3z" fill="#96b872"/>',
 rabbit:'<g fill="#fff8ed"><ellipse cx="32" cy="84" rx="8" ry="5"/><ellipse cx="64" cy="84" rx="8" ry="5"/></g>',
 kangaroo:'<g fill="#d79465"><ellipse cx="32" cy="84" rx="9" ry="4.5"/><ellipse cx="64" cy="84" rx="9" ry="4.5"/></g>',
 koala:'<g fill="#a9b9ca"><ellipse cx="31" cy="83" rx="8" ry="4.5"/><ellipse cx="65" cy="83" rx="8" ry="4.5"/></g>'
};

const bodies = {
 fox: {
  color: '#efa76a',
  belly: '#fff4df',
  back: '<path d="M69 107q15 1 17-17 17-6 23-19 13 30-4 43-13 11-32 4z" fill="#e58e51"/><path d="M94 87q12-6 15-16 8 15 4 26-6-8-19-10z" fill="#fff4df" stroke="none"/>',
  feet: '<ellipse cx="34" cy="120" rx="11" ry="7" fill="#fff4df"/><ellipse cx="62" cy="120" rx="11" ry="7" fill="#fff4df"/>',
  rest: '<path d="M26 86Q13 89 16 105q4 6 10 1l7-10M70 86q13 3 10 19-4 6-10 1l-7-10" fill="#efa76a"/>',
  wave: '<path d="M69 95q15 1 23-16l5-8q-1-6 3-7 3 0 4 4 4-8 8-4 3 2-1 8 8-5 9 0 0 5-9 11-11 15-32 21z" fill="#efa76a"/><path d="M104 77l4-2m-7 7 4-1" stroke="#b26445" stroke-width="1.6"/>'
 },
 owl: {
  color: '#b9b7e5',
  belly: '#f0e7f8',
  back: '<path d="M38 106l-6 17 12-2 4 6 5-6 11 2-6-17z" fill="#9394c8"/>',
  feet: '<path d="M35 116q-9 0-9 8h16q2-7-7-8zm26 0q9 0 9 8H54q-2-7 7-8z" fill="#f3c362"/>',
  rest: '<path d="M27 85q-16 5-12 20 4 10 15 12 5-14-3-32zm42 0q16 5 12 20-4 10-15 12-5-14 3-32z" fill="#a5a5d9"/><path d="M21 100l4 7m50-7-4 7" stroke="#8589bd" stroke-width="1.6"/>',
  wave: '<path d="M69 91q17 0 28-20 4-7 7-5 3 2-1 9 11-12 13-7 2 4-8 15 11-6 11-2-2 13-26 22-9 4-16 4z" fill="#a5a5d9"/><path d="M88 94q8-1 17-9m-14 14q9-2 17-8" stroke="#8589bd" stroke-width="1.6"/>'
 },
 otter: {
  color: '#b38b70',
  belly: '#faecd7',
  back: '<path d="M64 111q15 2 28-4 10-7 19-20 2-3 4 1 2 12-7 24-11 13-38 11z" fill="#a17860"/>',
  feet: '<ellipse cx="34" cy="120" rx="12" ry="7" fill="#a17860"/><ellipse cx="62" cy="120" rx="12" ry="7" fill="#a17860"/><path d="M28 120l-1 3m7-3-1 4m29-4 1 4m5-4 1 3" stroke="#e6c7aa" stroke-width="1.5"/>',
  rest: '<path d="M27 86q-10 3-12 14-1 10 8 9l9-12m37-11q10 3 12 14 1 10-8 9l-9-12" fill="#b38b70"/>',
  wave: '<path d="M68 95q15-1 23-15l5-11q2-4 6-2 2 2 0 6 6-8 10-5 2 3-3 9 7-5 10 0 1 5-9 12-12 13-33 15z" fill="#b38b70"/><path d="M101 80l2-3m2 7 4-3" stroke="#e6c7aa" stroke-width="1.6"/>'
 },
 platypus: {
  color: '#cd9f70',
  belly: '#f6e0bb',
  back: '<path d="M66 113q9-6 15-14 12-16 24-12 11 4 9 12-2 13-22 22-12 6-25 2z" fill="#ae805d"/><path d="M91 109l13-12m-19 13 10-12" stroke="#c49470" stroke-width="1.6"/>',
  feet: '<path d="M25 119q8-8 18-1l-2 8H22zm28-1q10-7 18 1l3 7H55z" fill="#8ba3a8" stroke="#546b73"/>',
  rest: '<path d="M28 86q-9 2-13 14-2 7 5 8 6 1 12-10m36-12q9 2 13 14 2 7-5 8-6 1-12-10" fill="#cd9f70"/>',
  wave: '<path d="M69 95q15-1 23-16l5-9 4 4 6-8 3 7 7-3 1 7q-1 7-12 14-13 11-30 13z" fill="#cd9f70"/><path d="M97 70l4 4 6-8 3 7 7-3 1 7q-4 7-13 8-9 0-8-15z" fill="#8ba3a8" stroke="#546b73" stroke-width="1.6"/>'
 },
 panda: {
  color: '#eee9de',
  belly: '#fff8eb',
  armColor: '#344554',
  back: '<ellipse cx="71" cy="117" rx="9" ry="6" fill="#344554"/>',
  feet: '<g fill="#344554"><ellipse cx="34" cy="121" rx="12" ry="7"/><ellipse cx="62" cy="121" rx="12" ry="7"/></g><path d="M30 122h8m20 0h8" stroke="#788991" stroke-width="1.6"/>',
  rest: '<path d="M28 86q-12 1-14 15-1 8 6 9 7 1 12-14m36-10q12 1 14 15 1 8-6 9-7 1-12-14" fill="#344554"/>',
  wave: '<path d="M69 94q16-1 25-17 0-12 10-13 10-1 14 7 3 9-9 17-12 14-32 17z" fill="#344554"/><g fill="#e9a8af" stroke="none"><ellipse cx="105" cy="78" rx="5" ry="3.7"/><circle cx="100" cy="72" r="1.4"/><circle cx="105" cy="70" r="1.4"/><circle cx="110" cy="72" r="1.4"/></g>'
 },
 bear: {
  color: '#bd7745',
  belly: '#ffdc9e',
  armColor: '#9b5735',
  back: '<ellipse cx="71" cy="117" rx="9" ry="6" fill="#9b5735"/>',
  feet: '<g fill="#9b5735"><ellipse cx="34" cy="121" rx="12" ry="7"/><ellipse cx="62" cy="121" rx="12" ry="7"/></g><path d="M30 122h8m20 0h8" stroke="#f5b375" stroke-width="1.6"/>',
  rest: '<path d="M28 86q-12 1-14 15-1 8 6 9 7 1 12-14m36-10q12 1 14 15 1 8-6 9-7 1-12-14" fill="#9b5735"/>',
  wave: '<path d="M69 94q16-1 25-17 0-12 10-13 10-1 14 7 3 9-9 17-12 14-32 17z" fill="#9b5735"/><g fill="#ffbf8a" stroke="none"><ellipse cx="105" cy="78" rx="5" ry="3.7"/><circle cx="100" cy="72" r="1.4"/><circle cx="105" cy="70" r="1.4"/><circle cx="110" cy="72" r="1.4"/></g>'
 },
 tortoise: {
  color: '#96b872',
  belly: '#dce5a8',
  back: '<path d="M71 120q-4-16 10-30 11-11 24-5 13 5 13 20 0 13-13 18-18 6-34-3z" fill="#a57143"/><path d="M79 117q-1-13 9-22 9-8 18-3 7 4 7 14 0 9-10 13-11 4-24-2z" fill="#c69356"/><path d="M88 95l-1 11 9 6 10-5v-15m-19 14-8 1m17 5-2 8m12-13 6 5" stroke="#875b39" stroke-width="2"/>',
  feet: '<path d="M24 122q3-8 13-7 6 1 7 9l-2 3H23zm28 2q1-8 7-9 10-1 13 7l1 5H54z" fill="#96b872"/><path d="M30 124l1 3m4-4 1 4m24-4-1 4m6-3-1 3" stroke="#66874f" stroke-width="1.6"/>',
  rest: '<path d="M29 86q-9 1-13 12-3 7 3 10 6 2 13-10m35-12q9 1 13 12 3 7-3 10-6 2-13-10" fill="#a7c783"/>',
  wave: '<path d="M69 94q13 0 23-14l4-10q2-4 6-3l9 1q6 1 6 7 0 7-10 13-12 14-30 17z" fill="#a7c783"/><path d="M100 74l1-4m5 5 1-5m4 7 2-4" stroke="#6d8e54" stroke-width="1.7"/>'
 },
 rabbit: {
  color: '#f3e7d6',
  belly: '#fff8ed',
  back: '<path d="M76 109q2-6 8-5 4-5 10-1 6 1 6 7 3 7-4 10-3 4-9 2-9 1-12-7z" fill="#fff8ed"/><path d="M86 112q3-3 7-1" stroke="#dabfba" stroke-width="1.6"/>',
  feet: '<g fill="#f3e7d6"><ellipse cx="32" cy="121" rx="13" ry="7"/><ellipse cx="64" cy="121" rx="13" ry="7"/></g><path d="M27 121l1 3m5-3 1 3m28 0 1-3m5 3 1-3" stroke="#b9988c" stroke-width="1.5"/>',
  rest: '<path d="M29 86q-11 2-14 15-1 7 6 8 6 2 11-11m35-12q11 2 14 15 1 7-6 8-6 2-11-11" fill="#f3e7d6"/>',
  wave: '<path d="M69 95q15-1 24-17 0-11 8-13l7-1q9 0 10 8 2 9-9 17-14 14-32 16z" fill="#f3e7d6"/><g fill="#eaa4ae" stroke="none"><ellipse cx="105" cy="78" rx="5" ry="3.6"/><circle cx="100" cy="72" r="1.4"/><circle cx="105" cy="70" r="1.4"/><circle cx="110" cy="72" r="1.4"/></g>'
 },
 kangaroo: {
  color: '#d79465',
  belly: '#ffead1',
  back: '<path d="M65 112q14 2 25-2 16-6 29-18 4-4 5-1 0 9-13 20-17 15-43 13z" fill="#bc7656"/>',
  feet: '<path d="M22 115q7-6 17-1 7 5 3 11H17q-4-3 5-10zm52 0q-7-6-17-1-7 5-3 11h25q4-3-5-10z" fill="#c78460"/><path d="M25 121l-1 3m7-3-1 3m35-3 1 3m5-3 1 3" stroke="#a3644d" stroke-width="1.5"/>',
  front: '<path d="M35 101q13 5 26 0 0 12-13 13-13-1-13-13z" fill="#f6ce9d" stroke="#a66951" stroke-width="1.7"/>',
  rest: '<path d="M29 87q-10 2-12 13-1 6 6 7 6 0 9-10m35-10q10 2 12 13 1 6-6 7-6 0-9-10" fill="#d79465"/>',
  wave: '<path d="M69 96q14-1 23-16l5-9q1-5 5-5 3 1 2 5 5-6 9-4 3 2 0 7 7-3 8 1 0 5-9 11-11 14-35 19z" fill="#d79465"/><path d="M101 79q5-4 9-4m-6 9q4-2 7-5" stroke="#aa674e" stroke-width="1.6"/>'
 },
 koala: {
  color: '#a9b9ca',
  belly: '#e5edf1',
  back: '',
  feet: '<g fill="#96a8bd"><ellipse cx="31" cy="121" rx="12" ry="6.5"/><ellipse cx="65" cy="121" rx="12" ry="6.5"/></g><path d="M25 122l1 2m5-2 1 2m31-2 1 2m5-2 1 2" stroke="#657a8f" stroke-width="1.5"/>',
  rest: '<path d="M28 85q-11 4-13 15-1 8 6 8 7 0 9-10m38-13q11 4 13 15 1 8-6 8-7 0-9-10" fill="#a9b9ca"/>',
  wave: '<path d="M69 96q13-1 23-16-1-11 7-14 7-4 13 1 8 6 2 16-14 20-36 22z" fill="#a9b9ca"/><ellipse cx="105" cy="77" rx="5.8" ry="4.8" fill="#e9bdc7" stroke="none"/><path d="M100 70l-1-2m6 1v-3m5 5 1-2" stroke="#657a8f" stroke-width="1.5"/>'
 }
};

function fullBody(kind, waving) {
 const body = bodies[kind];
 const arms = waving
  ? `<path d="M29 85q-12 4-13 15-1 9 7 8l9-12" fill="${body.armColor || body.color}"/><g class="buddy-wave-arm">${body.wave}</g>`
  : body.rest;
 return `<g data-buddy-body="${kind}" stroke-width="2.5">
  <ellipse cx="49" cy="129" rx="37" ry="4" fill="#315d50" fill-opacity=".16" stroke="none"/>
  <g transform="translate(96 0) scale(-1 1)">${body.back}</g>
  ${body.feet}
  <path d="M25 82q7-10 23-10t23 10q9 11 8 23-1 15-31 15t-31-15q-1-12 8-23z" fill="${body.color}"/>
  <path d="M31 95q4-11 17-11t17 11q6 10 1 16-6 6-18 6t-18-6q-5-6 1-16z" fill="${body.belly}" stroke="none"/>
  ${body.front||''}${arms}
  ${waving ? '<g class="buddy-wave-sparks" stroke="#a46b1b" stroke-width="2"><path d="M107 53v7m-3.5-3.5h7M119 60l4-4m-4 10 6-2"/></g>' : ''}
 </g>`;
}

// Portraits share the Buddy Classroom shapes and wardrobe coordinates.
const animals=['fox','owl','otter','platypus','panda','tortoise','rabbit','kangaroo','koala','bear'];
const portraits=new Map();
function classroomPortrait(kind, pose, outfit=['plain','plain','plain'], scope='base'){
 const who=animals.indexOf(kind), closet=window.MathQuizBuddyRewardData;
 if(who<0)return '';
 const key=[kind,pose,scope,...outfit].join('-').replace(/[^a-z0-9_-]/gi,'');
 if(portraits.has(key))return portraits.get(key);
 const holder=document.createElement('div');
 holder.innerHTML="<svg id=pet viewBox=\"0 0 210 220\" role=img aria-label=\"Otter \u00b7 \u6c34\u737a\">\n\n<defs>\n\n<radialGradient id=fur cx=\".38\" cy=\".24\" r=\".76\"><stop stop-color=\"#f7be7e\"/><stop offset=\".52\" stop-color=\"#c77d49\"/><stop offset=\".88\" stop-color=\"#975333\"/><stop offset=\"1\" stop-color=\"#723421\"/></radialGradient>\n\n<radialGradient id=cream cx=\".45\" cy=\".35\" r=\".7\"><stop stop-color=\"#fff8d9\"/><stop offset=\".75\" stop-color=\"#ffdda4\"/><stop offset=\"1\" stop-color=\"#dc9357\"/></radialGradient>\n\n<linearGradient id=iris x2=\"0\" y2=\"1\"><stop stop-color=\"#241720\"/><stop offset=\".66\" stop-color=\"#44272a\"/><stop offset=\"1\" stop-color=\"#b76c38\"/></linearGradient>\n\n<linearGradient id=scarf x2=\".25\" y2=\"1\"><stop stop-color=\"#79ece0\"/><stop offset=\".5\" stop-color=\"#1da89d\"/><stop offset=\"1\" stop-color=\"#096965\"/></linearGradient>\n\n<g id=eye><ellipse rx=\"15\" ry=\"19\" fill=\"#fffae8\" stroke-width=\"1.5\"/><ellipse cx=\"1\" cy=\"1\" rx=\"13\" ry=\"17\" fill=\"url(#iris)\" stroke-width=\"2\"/><circle cy=\"-2\" r=\"9\" fill=\"#22161b\" stroke=\"none\"/><circle cx=\"-4\" cy=\"-8\" r=\"5\" fill=\"white\" stroke=\"none\"/><circle cx=\"6\" cy=\"4\" r=\"2.5\" fill=\"#fff\" stroke=\"none\"/></g>\n\n</defs>\n\n<g id=body stroke=\"#542d22\" stroke-width=\"3.4\" fill=\"url(#fur)\">\n\n<path d=\"M37 230Q26 141 96 139Q164 140 165 230\"/><ellipse cx=\"100\" cy=\"213\" rx=\"39\" ry=\"43\" fill=\"url(#cream)\" stroke=\"none\"/>\n\n<g id=\"baseScarf\"><path d=\"M42 155Q92 177 151 152L156 174Q110 209 41 174Z\" fill=\"url(#scarf)\"/><path d=\"M111 183L144 206L148 181Z\" fill=\"url(#scarf)\"/><circle cx=\"110\" cy=\"182\" r=\"11\" fill=\"#ffbc39\"/><circle cx=\"107\" cy=\"179\" r=\"4\" fill=\"#fff6a4\" stroke=\"none\"/>\n\n</g><g id=head>\n\n<circle cx=\"34\" cy=\"56\" r=\"22\"/><circle cx=\"157\" cy=\"56\" r=\"22\"/><g fill=\"#894732\" stroke=\"#f5b374\" stroke-width=\"3\"><circle cx=\"34\" cy=\"56\" r=\"13\"/><circle cx=\"157\" cy=\"56\" r=\"13\"/></g>\n\n<path d=\"M12 101Q13 25 85 24Q72 13 92 17Q103 19 108 26Q122 15 124 29Q175 39 179 101C186 151 148 171 97 171S5 149 12 101Z\"/>\n\n<path d=\"M29 79Q41 40 77 38\" stroke=\"#ffe2a4\" opacity=\".55\" stroke-width=\"6\" fill=\"none\"/>\n\n<path d=\"M20 119Q25 100 56 107Q72 110 80 102Q96 91 113 102Q126 110 142 107Q168 101 172 120C177 150 130 166 97 166S16 150 20 119\" stroke=\"none\" fill=\"url(#cream)\"/>\n\n<path d=\"M47 69Q54 62 64 65M126 65Q135 62 143 69\" fill=\"none\" stroke-width=\"5\"/>\n\n<g class=eyes><use href=\"#eye\" x=\"59\" y=\"90\"/><use href=\"#eye\" x=\"133\" y=\"90\"/></g>\n\n<g class=happy><path d=\"M44 94Q57 71 73 93M119 94Q133 71 148 93\" fill=\"none\" stroke-width=\"7\"/><path d=\"M78 127Q96 132 114 127Q109 160 91 149Q81 145 78 127\" fill=\"#762b32\"/><path d=\"M86 141Q94 135 106 141Q98 155 86 141\" fill=\"#ff9183\" stroke=\"none\"/></g>\n\n<g fill=\"#ff907a\" stroke=\"none\" opacity=\".7\"><ellipse cx=\"44\" cy=\"113\" rx=\"13\" ry=\"7\"/><ellipse cx=\"148\" cy=\"113\" rx=\"13\" ry=\"7\"/></g>\n\n<path d=\"M84 110C83 100 110 100 108 110Q96 128 84 110\" fill=\"url(#iris)\"/><path d=\"M90 107L96 106\" stroke=\"#ffcfa7\" stroke-width=\"3\"/>\n\n<path class=smile d=\"M96 119V124Q86 136 77 125M96 124Q107 136 115 125\" fill=\"none\"/>\n\n<path d=\"M49 122L10 116M47 130L14 137M143 122L182 116M145 130L178 137\" stroke-width=\"2.4\"/>\n\n</g>\n\n<path d=\"M34 215Q27 177 52 178Q74 183 63 214M40 192L41 199M50 191L51 198\"/>\n\n<g id=paw><path d=\"M143 216Q134 187 158 171C155 152 169 151 174 159C182 143 193 154 190 163C204 161 205 176 196 185Q189 203 170 219\"/><ellipse cx=\"177\" cy=\"182\" rx=\"12\" ry=\"10\" fill=\"#ffbd95\" stroke-width=\"2\"/></g>\n\n<path class=spark fill=\"#ffdb52\" stroke=\"#a05322\" stroke-width=\"2\" d=\"M186 25L190 40L203 45L190 50L186 65L181 50L168 45L181 40Z M18 18L21 27L30 30L21 33L18 42L15 33L6 30L15 27Z\"/>\n\n</g></svg>";
 const pet=holder.firstChild,el=id=>id==='pet'?pet:pet.querySelector('#'+id);
 const colors=['ffd785 f88935 d54e21 ab351d','ffdb94 d59a52 98502d 65321d','f7be7e c77d49 975333 723421','f1ba93 aa7462 794c45 553139','ffffff fffaf1 e0e1da bcb6aa','e0f995 9cca59 568943 36683e','ffffff fff7ed f1d5d4 d9adab','ffdc9c d99b59 b97238 93552d','eef3ff aebed0 768599 536079','f6b471 b56f42 8d492b 5e311f'];

const original="\n<circle cx=\"34\" cy=\"56\" r=\"22\"/><circle cx=\"157\" cy=\"56\" r=\"22\"/><g fill=\"#894732\" stroke=\"#f5b374\" stroke-width=\"3\"><circle cx=\"34\" cy=\"56\" r=\"13\"/><circle cx=\"157\" cy=\"56\" r=\"13\"/></g>\n<path d=\"M12 101Q13 25 85 24Q72 13 92 17Q103 19 108 26Q122 15 124 29Q175 39 179 101C186 151 148 171 97 171S5 149 12 101Z\"/>\n<path d=\"M29 79Q41 40 77 38\" stroke=\"#ffe2a4\" opacity=\".55\" stroke-width=\"6\" fill=\"none\"/>\n<path d=\"M20 119Q25 100 56 107Q72 110 80 102Q96 91 113 102Q126 110 142 107Q168 101 172 120C177 150 130 166 97 166S16 150 20 119\" stroke=\"none\" fill=\"url(#cream)\"/>\n<path d=\"M47 69Q54 62 64 65M126 65Q135 62 143 69\" fill=\"none\" stroke-width=\"5\"/>\n<g class=eyes><use href=\"#eye\" x=\"59\" y=\"90\"/><use href=\"#eye\" x=\"133\" y=\"90\"/></g>\n<g class=happy><path d=\"M44 94Q57 71 73 93M119 94Q133 71 148 93\" fill=\"none\" stroke-width=\"7\"/><path d=\"M78 127Q96 132 114 127Q109 160 91 149Q81 145 78 127\" fill=\"#762b32\"/><path d=\"M86 141Q94 135 106 141Q98 155 86 141\" fill=\"#ff9183\" stroke=\"none\"/></g>\n<g fill=\"#ff907a\" stroke=\"none\" opacity=\".7\"><ellipse cx=\"44\" cy=\"113\" rx=\"13\" ry=\"7\"/><ellipse cx=\"148\" cy=\"113\" rx=\"13\" ry=\"7\"/></g>\n<path d=\"M84 110C83 100 110 100 108 110Q96 128 84 110\" fill=\"url(#iris)\"/><path d=\"M90 107L96 106\" stroke=\"#ffcfa7\" stroke-width=\"3\"/>\n<path class=smile d=\"M96 119V124Q86 136 77 125M96 124Q107 136 115 125\" fill=\"none\"/>\n<path d=\"M49 122L10 116M47 130L14 137M143 122L182 116M145 130L178 137\" stroke-width=\"2.4\"/>";

function draw(){

const k=who,ink='#302b39',fur='url(#fur)',cream='url(#cream)',h=el('head');

function pair(mark){return mark+'<g transform="translate(192 0) scale(-1 1)">'+mark+'</g>'}

function path(d,fill){return '<path d="'+d+'" fill="'+fill+'"/>'}

function oval(x,y,w,r,f){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+r+'" fill="'+f+'"/>'}

const ear=original.slice(0,original.indexOf('<path')),tip=pair(path('M19 86Q5 44 14 9Q52 18 70 54Z',fur)+path('M25 65L23 26L52 51Z','#ffb18f'));

let ears=[tip,pair(path('M18 83L13 18Q54 47 82 35Z',fur)),ear,'',pair(oval(35,46,28,28,ink)+oval(35,46,15,15,'#645461')),'',

pair(path('M41 65C-10 -14 46 -79 73 44Z',fur)+path('M49 45C19 -17 46 -52 60 39Z','#f8a9b2')),

pair(path('M37 67Q1 40 17 -23Q58 -13 69 54Z',fur)+path('M39 46Q20 19 25 -8Q50 9 56 37Z','#945236')),

pair(oval(34,65,34,39,fur)+oval(34,65,25,28,'#fff8ed')+oval(34,64,16,19,'#f5b8b3')),pair(oval(40,48,29,30,fur)+oval(40,48,18,18,'#713d31'))][k];

const face=['<path d="M15 94 Q48 87 96 119 Q144 87 177 94 Q182 167 96 166 Q14 167 15 94" fill="#fff6de" stroke="none"/>',

pair(oval(60,89,39,43,cream)+oval(60,90,26,28,'#dc8a42')),'',

path('M96 103Q108 103 126 114C178 143 129 158 96 157C53 158 18 136 65 114Z','#eca248'),

pair('<g transform="rotate(27 57 90)">'+oval(57,90,25,34,ink)+'</g>'),

'<g stroke="none" fill="#638d3d"><circle cx="96" cy="49" r="8"/><circle cx="77" cy="53" r="5"/><circle cx="115" cy="53" r="5"/></g>',

oval(96,125,40,25,'#fffdf8'),oval(96,120,37,34,cream),'',oval(96,122,42,33,cream)][k];

const noses={1:path('M82 109Q96 95 110 109L96 124Z','#ffac32'),3:pair(oval(86,113,2,1,'#613729')),5:pair(oval(90,113,1,1,'#31422c')),6:path('M86 113Q96 104 106 113Q96 126 86 113','#f17f8a'),8:oval(96,103,15,20,ink)+path('M89 96L95 91','#fff')};

h.innerHTML='<g class="ears">'+ears+'</g>'+original.slice(ear.length).replace(/<path d="M49 122[^>]+\/>/,k===2||k===6?'$&':'').replace(/<path d="M20 119[^>]+\/>/,[0,2,5].includes(k)?'$&':'').replace('<g class=eyes>',face+'<g class=eyes>').replace(/<path d="M84 110[^>]+\/><path d="M90 107[^>]+\/>/,noses[k]||'$&');

el('pet').setAttribute('viewBox',k===6?'0 -53 210 273':k===7?'0 -32 210 252':'0 0 210 220');

el('fur').querySelectorAll('stop').forEach((s,i)=>s.setAttribute('stop-color','#'+colors[k].split(' ')[i]));

el('paw').style.fill=k===4?ink:fur;

el('body').querySelectorAll('.detail').forEach(n=>n.remove());

if(k===5)el('body').insertAdjacentHTML('afterbegin','<g class="detail" stroke="#325338" fill="#568348"><path d="M12 218Q-2 132 94 133Q188 132 182 218L157 211Q96 160 38 211Z"/><path d="M12 188L34 184L42 160M34 184L44 199M153 157L161 185L182 190" fill="none" stroke="#b8ce6a"/></g>');

if(k===4)h.querySelector('.happy path').setAttribute('stroke','#fff2c8');

if(k===1)el('paw').insertAdjacentHTML('beforeend','<path class="detail" d="M147 210Q140 187 187 150Q203 179 178 204L175 193L161 209L162 198Z" fill="url(#fur)"/>');

}
 draw();
 const torso=el('body').querySelector('path[d^="M37 230"]');
 torso.setAttribute('d','M37 210Q26 141 96 139Q164 140 165 210Q161 250 96 250Q39 250 37 210Z');
 torso.nextElementSibling.setAttribute('ry','30');
 torso.nextElementSibling.setAttribute('cy','211');
 if(pose==='standing'||pose==='wave'){
  el('body').insertAdjacentHTML('beforeend','<ellipse cx="59" cy="239" rx="26" ry="14"/><ellipse cx="137" cy="239" rx="26" ry="14"/>');
 }
 const head=el('head'),body=el('body');
 if(closet){
 const [hat,coat,item]=outfit;

 const hood=hat.startsWith('hood-');

 el('baseScarf').style.display=coat==='plain'&&item!=='scarf'?'':'none';

 // Measurements in classroom coordinates. Crown width, brim height,
// shoulder half-width, hem, lens spacing, lens height, neck width.
const [cap,brim,shoulder,hem,lens,eyeY,neck]=[
 [1.00,47,61,216,2.27,89,1.00], // fox
 [1.04,44,68,211,2.36,90,1.07], // owl
 [.96,49,59,214,2.27,90,.97], // otter
 [1.02,48,65,217,2.29,86,1.04], // platypus
 [.94,45,69,219,2.32,90,1.09], // panda
 [1.01,42,56,210,2.25,90,.93], // tortoise
 [.81,47,57,214,2.26,89,.94], // rabbit
 [.85,44,62,205,2.28,89,1.01], // kangaroo
 [.88,47,65,215,2.35,86,1.06], // koala
 [.95,48,70,219,2.31,90,1.10] // bear
][who];
const pivot=(x,y,sx,sy,cx,cy)=>'translate('+x+' '+y+') scale('+sx+' '+sy+') translate('+(-cx)+' '+(-cy)+')';
const fit=(i,name)=>{
 if(i===0){
  if(hood)return pivot(96,83,2.23*([1.02,1.05,1,1.03,1.04,.99,.97,1.01,1.04,1.03][who]),who===3?2.18:2.06,48,51);
  if(name==='space')return pivot(96,82,2.19,2.22,48,44);
  if(wide)return pivot(96,84,who===8?2.38:2.27,2.05,48,48);
  const y=['bee','butterfly'].includes(name)?23:['frog','carrot','panda','cherry-blossom','crab','dumpling','paper-crane'].includes(name)?29:34;
  return pivot(96,brim,2*cap,1.95,48,y);
 }
 if(i===1){
  if(['bee','butterfly','dragon','party'].includes(name))return pivot(96,208,2,2.24,48,94);
  const width=({hero:72,space:66,raincoat:66,chef:48,detective:53,pirate:50,wizard:62,gardener:52,dinosaur:64,music:58,sailor:64,pyjamas:56,robot:58,winter:50,sports:62,scientist:58,penguin:64,frog:44,carrot:38,'paper-crane':44,lifeguard:40,acrobat:42,'cherry-blossom':44,'roller-skater':44,dumpling:38,crab:44,builder:42})[name]||60;
  return pivot(96,hem,Math.min(2.75,2*shoulder/width),(hem-161)/(name==='space'?13:name==='hero'?21:16),48,94);
 }
 if(name==='scarf')return pivot(96,173,2*neck,2,48,81);
 if(name==='glasses'||name==='scientist')return pivot(96,eyeY,lens,who===3||who===8?1.69:1.94,48,name==='glasses'?48:47);
 if(name==='hero')return pivot(96,eyeY,2.48,who===3?2:2.33,48,46);
 return pivot(96,181,2*neck,2.1,48,87);
};


function mount(index,target,before=null){

   let name=outfit[index],key=closet.layers[index],art=closet.pieces.get(name)?.[key];

   if(!art)return;

   const g=document.createElementNS('http://www.w3.org/2000/svg','g');

   g.setAttribute('class','clothing');g.setAttribute('data-piece',key+'-'+name);

   g.setAttribute('transform',fit(index,name));g.setAttribute('stroke','none');g.setAttribute('stroke-width','2');g.setAttribute('fill','black');

   g.innerHTML=art;
   if(index===0 && hood && (who===6||who===7)){
    // Stretch just the costume ears, keeping the face opening aligned.
    const shell=g.querySelector('[fill-rule="evenodd"]');
    for(let ear=shell?.previousElementSibling;ear;ear=ear.previousElementSibling){
     const lift=who===6?1.55:1.32;
     ear.setAttribute('transform',pivot(48,27,1,lift,48,27)+' '+(ear.getAttribute('transform')||''));
    }
   }

   if(name==='hero' && key==='extra'){

    g.querySelectorAll('ellipse,circle').forEach(n=>n.remove());

    g.firstElementChild.setAttribute('fill-opacity','.32');

    

   }

   target.insertBefore(g,before);

 }

 let raised=hat!=='plain';

 let top=Math.min(raised?-23:0,who===6&&!hood?-53:who===7&&!hood?-32:0);

 pet.setAttribute('viewBox','-5 '+top+' 214 '+(220-top));

 if(hood){

  let ears=head.querySelector('.ears');if(ears)ears.style.display='none';

 }

 const wide=['raincoat','dinosaur','music','robot','penguin','jellyfish'].includes(hat);

 mount(0,head);
 mount(1,body,head);
 if(item==='scarf')mount(2,body,head);
 else if(['glasses','hero','scientist'].includes(item))mount(2,head);
 else mount(2,body);
 if(coat!=='plain'){
 const fabric=body.querySelector('[data-piece="body-'+coat+'"]');
 if(fabric){
  const tone=fabric.querySelector('[fill^="#"]')?.getAttribute('fill')||'#58b2af';
  const side=who===1?14:who===5?2:7;
  const left=96-shoulder,right=96+shoulder;
  fabric.insertAdjacentHTML('beforebegin','<g class="tailored" stroke="#583a32" stroke-width="3" stroke-linejoin="round"><path fill="'+tone+'" d="M53 151 Q'+(left-side)+' 153 '+left+' '+(hem-6)+' Q96 '+(hem+16)+' '+right+' '+(hem-6)+' Q'+(right+side)+' 153 139 151Z"/></g>');
  fabric.insertAdjacentHTML('afterend','<g class="seams" stroke-linecap="round" fill="none"><path d="M'+(left+6)+' '+(hem-7)+' Q96 '+(hem+12)+' '+(right-6)+' '+(hem-7)+'" stroke="#452638" opacity=".22" stroke-width="6"/><path d="M'+(left+12)+' '+(hem-11)+' q-3 -11 6 -21" stroke="#fff" opacity=".54" stroke-width="4"/><path d="M'+(right-15)+' '+(hem-23)+' l5 13" stroke="#48223c" opacity=".22" stroke-width="5"/></g>');
  if(who===7)fabric.insertAdjacentHTML('afterend','<path class="pouch" d="M67 204Q96 217 125 204Q122 238 96 239Q70 238 67 204Z" fill="url(#cream)" stroke="#794628" stroke-width="3"/>');
 }
}
if(hat!=='plain'){
 const high=who===6?-53:who===7?-34:-30;
 pet.setAttribute('viewBox','-14 '+high+' 234 '+(220-high));
}


}
pet.querySelector('.happy').remove();
 pet.querySelector('.spark').remove();
 pet.querySelector('.eyes').setAttribute('class','mq-lids buddy-eyes');
 body.setAttribute('data-buddy-body',kind);
 const full=pose==='standing'||pose==='wave';
 const top=+pet.getAttribute('viewBox').split(' ')[1];
 const defs=pet.querySelector('defs');defs.remove();
 const prefix='mq-bc-'+key+'-';
 for(const n of pet.querySelectorAll('[id]'))n.removeAttribute('id');
 for(const n of defs.querySelectorAll('[id]'))n.id=prefix+n.id;
 const view=outfit.some(v=>v!=='plain')?'-8 '+(top*.45-4)+' 107 '+(120-top*.45):full?'-11 '+(top*.45-4)+' 114 '+(118-top*.45):'-3 '+(top*.45-3)+' 98 '+(118-top*.45);
 const art='<svg width="512" height="512" data-studio="512" data-classroom="'+kind+'" data-graphic="'+kind+'" class="mq-illustration" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round" viewBox="'+view+'"'+(full?' data-buddy-pose="'+pose+'"':'')+' data-buddy-look="'+outfit.join('_')+'">'+defs.outerHTML+'<g class="pal-pose"><g transform="scale(.45)" data-buddy-accessory="'+outfit.join('_')+'">'+pet.innerHTML+'</g></g></svg>';
 const result=art.replace(/url\(#(fur|iris|cream|scarf)\)/g,'url(#'+prefix+'$1)').replaceAll('href="#eye"','href="#'+prefix+'eye"');
 if(portraits.size>=180)portraits.clear();
 portraits.set(key,result);
 return result;
}
function svg(kind, pose) {
 if(animals.includes(kind)&&typeof document!=='undefined')return classroomPortrait(kind,pose);

 const body = (pose === 'standing' || pose === 'wave') && Object.hasOwn(bodies, kind);
 const art = drawings[kind] || drawings.count;
 let content = body ? fullBody(kind, pose === 'wave') + art :
  portraitPaws[kind] ? art.replace(/<\/g>$/, '<g class="buddy-paws">' + portraitPaws[kind] + '</g></g>') : art;
 const buddy=Object.hasOwn(bodies,kind);
 if(buddy){
  content=content.replace(/<g class="buddy-eyes">([\s\S]*?)<\/g>/g,(_,eye)=>
    '<g class="mq-lids"><g class="buddy-eyes">'+eye.replace('<ellipse cy="-.9"', '<path d="M-5 4Q0 10 5 4" fill="none" stroke="#bcf7ff" stroke-width="1.15"/><g class="mq-gaze"><ellipse cy="-.9"')+
    '<path d="M-5-4Q-2-9 3-6" stroke="#fff" stroke-opacity=".36" stroke-width=".68" fill="none"/><circle cx="-1" cy="4" r=".65" fill="#c5ffff"/></g></g></g>');
 }
 const size = body ? '-29 -6 160 145' : '0 0 96 96';
 const poseAttribute = body ? ` data-buddy-pose="${pose}"` : '';
 return `<svg ${buddy?'width="512" height="512" data-studio="512" ':''}class="mq-illustration" data-graphic="${kind}"${poseAttribute} xmlns="http://www.w3.org/2000/svg" viewBox="${size}" aria-hidden="true" focusable="false" fill="none" stroke="var(--mq-ink,#28596a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
}
function spec(grade,topic){const kind=topics[grade]?.[topic]||'count';return {kind,family:Object.keys(groups).find(g=>groups[g].includes(kind))||'number'};}
function topic(grade,id){return svg(spec(grade,id).kind);}
function avatar(slot){const base=svg(['fox','owl','otter','platypus','panda','tortoise','rabbit','kangaroo','koala','bear'][slot]||'fox');return window.MathQuizBuddy?.decorate?window.MathQuizBuddy.decorate(base,slot):base;}
const hero=()=>`<svg class="mq-maths-scene" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 190" aria-hidden="true" focusable="false"><ellipse cx="157" cy="168" rx="128" ry="11" fill="#cfddd4"/><path d="M37 138h219" stroke="#2c5360" stroke-width="4" stroke-linecap="round"/><g transform="translate(20 16) rotate(-9 55 65)"><rect x="8" y="8" width="92" height="116" rx="13" fill="#fffdf7" stroke="#28596a" stroke-width="3"/><path d="M25 27h40m-40 10h54" stroke="#bdd7de" stroke-width="5" stroke-linecap="round"/><circle cx="55" cy="80" r="26" fill="#ffe1a9" stroke="#8e6230" stroke-width="3"/><path d="M55 54v26h26" fill="#e3aa5b" stroke="#8e6230" stroke-width="3"/></g><g transform="translate(129 50) rotate(8 60 45)"><rect x="0" y="0" width="111" height="88" rx="14" fill="#c4e5db" stroke="#28596a" stroke-width="3"/><path d="M21 23h19m-10-9v18m30-9h19M22 54l17 17m0-17L22 71m39-14h18m-18 12h18" stroke="#28596a" stroke-width="5" stroke-linecap="round"/></g><path d="M239 21l18 29h-36z" fill="#d8c9ec" stroke="#6b558d" stroke-width="3"/><path d="M258 86l14-5 27 70-14 5z" fill="#ffd18e" stroke="#8e6230" stroke-width="3"/><path d="M274 103l8-3m-3 15 8-3m-4 15 8-3" stroke="#8e6230" stroke-width="3"/><path d="M120 12v12m-6-6h12M271 57v10m-5-5h10" stroke="#5b8d7a" stroke-width="3" stroke-linecap="round"/></svg>`;
window.MathQuizGraphics={classroomPortrait,topics,spec,topic,avatar,svg,hero};
})();
