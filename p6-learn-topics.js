(()=>{'use strict';
const p=new URLSearchParams(location.search),division={data:window.MathQuizP6Data,store:window.MathQuizP6Store,model:window.MathQuizP6Division},conversion={data:window.MathQuizP6ConversionData,store:window.MathQuizP6ConversionStore,model:window.MathQuizP6Conversion},topics={division,conversion};
const inferred=Object.keys(topics).find(k=>topics[k].data.lessons.some(l=>l.id===p.get('lesson'))),path=Object.hasOwn(topics,p.get('path'))?p.get('path'):inferred||'division',selected=topics[path];
window.MathQuizP6Topics=topics;window.MathQuizP6Data=selected.data;window.MathQuizP6Store=selected.store;window.MathQuizP6Model=selected.model;
})();
