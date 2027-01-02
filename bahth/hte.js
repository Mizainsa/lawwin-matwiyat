/* five facts for the school radio of today */
(function(){var B=document.querySelector('.ht');if(!B)return;var L=[].map.call(document.querySelectorAll('.ph span'),function(s){return s.textContent}),P=[];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function pick(){var a=P.length<5?L.slice():P;for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}P=a.slice(5);return a.slice(0,5)}
function draw(){var S=pick(),o=el('ol'),p=el('p'),c=el('button','go','Copy these five'),n=el('button','','Five more');B.textContent='';S.forEach(function(x){o.appendChild(el('li','',x))});c.type=n.type='button';
c.onclick=function(){var t=(B.getAttribute('data-t')||'Did you know?')+'\n'+S.map(function(x,i){return(i+1)+'. '+x}).join('\n'),d=function(){c.textContent='Copied';setTimeout(function(){c.textContent='Copy these five'},1300)},f=function(){var a=el('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();d()};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(d,f);else f()};n.onclick=draw;p.appendChild(c);p.appendChild(n);B.appendChild(o);B.appendChild(p)}
draw()})();
