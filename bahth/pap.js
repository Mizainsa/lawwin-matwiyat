/* page of a print sheet: choices, typing, print in the real size */
(function(){var D=JSON.parse(document.getElementById('dd').textContent),W=D.w,B=document.querySelector('.db'),q=function(s){return B.querySelector(s)},o={k:D.k,p:{},letter:D.letter,ar:D.ar,dg:D.dg,land:D.land,t:D.t||'',tx:[]},job;
for(var i in D.p)o.p[i]=D.p[i];for(i in D.x)o[i]=D.x[i];
function lab(){o.lb=D.lbs[o.p.lbi||0]}
function draw(){lab();return LKT.make(o)}
function go(){clearTimeout(job);job=setTimeout(function(){if(q('.dt'))o.t=q('.dt').value.trim();if(q('.dx'))o.tx=q('.dx').value.split('\n').map(function(s){return s.trim()});q('.dv').innerHTML=draw().all.join('')},60)}
function row(name,A,on,f){if(A.length<2)return;A=A.filter(function(a){return on(a[0])}).concat(A.filter(function(a){return!on(a[0])}));var l=document.createElement('label'),b=document.createElement('div');l.textContent=name;b.className='kh';A.forEach(function(a){var e=document.createElement('button');e.type='button';e.textContent=a[1];if(on(a[0]))e.className='on';e.onclick=function(){[].forEach.call(b.children,function(c){c.classList.toggle('on',c===e)});f(a[0]);go()};b.appendChild(e)});q('.do').appendChild(l);q('.do').appendChild(b)}
D.o.forEach(function(x){var k=x[0];row(x[1],x[2],function(v){if(k!=='_')return(o.p[k]||0)===v;for(var i in v)if((o.p[i]||0)!==v[i])return false;return true},function(v){if(k!=='_')o.p[k]=v;else for(var i in v)o.p[i]=v[i]})});
if(D.dgs)row(W.dg,[[1,'٠١٢٣'],[0,'0123']],function(v){return v===o.dg},function(v){o.dg=v});
row(W.pp,[[0,'A4'],[1,'Letter']],function(v){return v===o.letter},function(v){o.letter=v});
['.dt','.dx'].forEach(function(s){if(q(s))q(s).addEventListener('input',go)});
if(q('.ex'))q('.ex').onclick=function(){if(q('.dt'))q('.dt').value=D.ex[0];if(q('.dx'))q('.dx').value=D.ex[1].join('\n');go()};
if(q('.nw'))q('.nw').onclick=function(){o.p.sd=1+Math.floor(Math.random()*99999);go()};if(D.p.sd&&!D.fix)o.p.sd=D.p.sd;if(q('.cl'))q('.cl').onclick=function(){if(q('.dt'))q('.dt').value='';if(q('.dx'))q('.dx').value='';go()};
q('.dp').onclick=function(){var x=draw(),b=document.querySelector('.kpr')||document.body.appendChild(Object.assign(document.createElement('div'),{className:'kpr'})),s=document.getElementById('kps')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'kps'}));s.textContent='@media print{@page{size:'+(o.letter?'letter':'A4')+' '+(o.land?'landscape':'portrait')+';margin:0}.kpr>div{height:'+(x.H-.6)+'mm;overflow:hidden;break-after:page}.kpr>div:last-child{break-after:auto}.kpr svg{width:'+x.W+'mm;height:'+x.H+'mm}}';b.innerHTML=x.all.map(function(s){return'<div>'+s+'</div>'}).join('');setTimeout(function(){window.print()},80)};
var t=document.querySelector('.s3');if(t)t.innerHTML=LKT.three(D.s3,D.p);
Promise.all(['500 20px B','800 20px B'].map(function(f){return document.fonts.load(f,'ع')}).concat(['500 20px C','800 20px C'].map(function(f){return document.fonts.load(f,'a1')}))).then(go,go);go()})();
