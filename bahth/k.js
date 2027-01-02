/* family games: cards, timer, two teams */
(function(){var D=JSON.parse(document.getElementById('dd').textContent),W=D.w,M=D.m,B=document.querySelector('.pb'),R=D.r,Q=[],i=-1,T=0,left=0,A;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function bt(x,c,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function nx(){i++;if(i>=Q.length){var l=Q[Q.length-1];do Q=sh(R);while(R.length>1&&Q[0]===l);i=0}return Q[i]}
function beep(){try{A=A||new (window.AudioContext||window.webkitAudioContext)();[0,.25,.5].forEach(function(s){var o=A.createOscillator(),g=A.createGain();o.frequency.value=660;g.gain.value=.12;o.connect(g);g.connect(A.destination);o.start(A.currentTime+s);o.stop(A.currentTime+s+.15)})}catch(e){}}
function run(s,tick,end){clearInterval(T);left=s;var z=Date.now()+s*1000;tick(s);T=setInterval(function(){var n=Math.max(0,Math.ceil((z-Date.now())/1000));if(n!==left){left=n;tick(n)}if(!n){clearInterval(T);T=0;beep();end()}},200)}
Q=sh(R);
if(M==='act'||M==='tabu'){var P=[0,0],who=0,len=60,on=false,top=el('p','pt'),sc=el('p','ps'),c=el('div','pc'),ch=el('div'),go=el('div');c.setAttribute('aria-live','polite');
 var word=function(){var r=nx();c.textContent='';c.appendChild(el('b','',M==='tabu'?r[0]:r));if(M==='tabu'){c.appendChild(el('i','',W.no));c.appendChild(el('p','',r[1]))}};
 var score=function(){sc.textContent=W.team+' 1: '+P[0]+' · '+W.team+' 2: '+P[1]};
 var idle=function(msg){on=false;c.textContent='';if(msg)c.appendChild(el('b','',msg));c.appendChild(el('p','',W.turn+': '+W.team+' '+(who+1)));c.appendChild(el('p','',W.hide));ch.style.display='';go.textContent='';go.appendChild(bt(W.start,'a',start));top.textContent=len+' '+W.sec;score()};
 var start=function(){on=true;ch.style.display='none';go.textContent='';go.appendChild(bt(W.ok,'a',function(){P[who]++;score();word()}));go.appendChild(bt(W.skip,'s',word));word();run(len,function(n){top.textContent=n+' '+W.sec},function(){who=1-who;idle(W.time)})};
 [30,60,90].forEach(function(n){var b=bt(n+' '+W.sec,'s'+(n===len?' on':''),function(){len=n;[].forEach.call(ch.children,function(x){x.classList.toggle('on',x===b)});top.textContent=n+' '+W.sec});ch.appendChild(b)});
 [top,sc,c,ch,go].forEach(function(e){B.appendChild(e)});idle()}
else if(M==='two'){var two=function(){var r=nx();B.textContent='';B.appendChild(el('p','ps',(i+1)+' / '+R.length));r.forEach(function(x,k){if(k)B.appendChild(el('p','pt',W.oor));var b=bt(x,'ch',function(){[].forEach.call(B.querySelectorAll('.ch'),function(y){y.classList.toggle('on',y===b)})});B.appendChild(b)});B.appendChild(bt(W.next,'a',two))};two()}
else if(M==='who'){var wh=function(){var r=nx(),n=1,c=el('div','pc'),o=el('ol'),g=el('div');c.setAttribute('aria-live','polite');B.textContent='';B.appendChild(el('p','ps',(i+1)+' / '+R.length));o.appendChild(el('li','',r[0]));c.appendChild(o);B.appendChild(c);B.appendChild(g);
  var cl=bt(W.clue,'',function(){o.appendChild(el('li','',r[n++]));if(n>2)cl.remove()}),an=bt(W.ans,'s',function(){while(n<3)o.appendChild(el('li','',r[n++]));cl.remove();an.remove();c.appendChild(el('b','',r[3]))});g.appendChild(cl);g.appendChild(an);g.appendChild(bt(W.next,'a',wh))};wh()}
else if(M==='tf'){var ok=0,k=0,tf=function(){B.textContent='';if(k===10){B.appendChild(el('p','pt',W.end.replace('#',ok).replace('$',10)));B.appendChild(bt(W.again,'a',function(){ok=0;k=0;tf()}));return}
  var r=nx(),c=el('div','pc'),g=el('div');c.setAttribute('aria-live','polite');B.appendChild(el('p','ps',(k+1)+' / 10'));c.appendChild(el('b','',r[0]));B.appendChild(c);B.appendChild(g);[1,0].forEach(function(v){g.appendChild(bt(v?W.t:W.f,v?'a':'',function(){var y=v===r[1];if(y)ok++;k++;c.appendChild(el('i','',(y?W.right:W.wrong)+' · '+W.ans+': '+(r[1]?W.t:W.f)));c.appendChild(el('p','',r[2]));g.textContent='';var n=bt(k<10?W.next:W.res,'a',tf);g.appendChild(n);n.focus({preventScroll:true})}))})};tf()}
else{var tm=M==='three'?10:M==='min'?60:0,cd=function(back){clearInterval(T);if(back){if(i<1)return;i--}else nx();var r=Q[i],c=el('div','pc'),p=el('p','pt'),x=/^([^:]{2,26}): (.+)$/.exec(r);c.setAttribute('aria-live','polite');B.textContent='';B.appendChild(el('p','ps',(i+1)+' / '+R.length));if(x){c.appendChild(el('i','',x[1]));c.appendChild(el('b','',x[2]))}else c.appendChild(el('b','',r));B.appendChild(c);
  if(tm){p.textContent=tm+' '+W.sec;B.appendChild(p);B.appendChild(bt(W.start,'a',function(){run(tm,function(n){p.textContent=n+' '+W.sec},function(){p.textContent=W.time})}))}
  B.appendChild(bt(W.next,tm?'s':'a',function(){cd()}));if(i>0)B.appendChild(bt(W.prev,'s',function(){cd(1)}))};cd()}
})();
