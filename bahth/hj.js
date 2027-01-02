/* quiz over the surahs of Juz Amma */
(function(){var D=JSON.parse(document.getElementById('dd').textContent),S=D.s,B=document.querySelector('.hg'),N='٠١٢٣٤٥٦٧٨٩';
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function bt(x,c,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var cnt={};S.forEach(function(s){s.v.forEach(function(v){cnt[v]=(cnt[v]||0)+1})});
function which(){return sh(S).slice(0,10).map(function(s){var v=sh(s.v.filter(function(x){return cnt[x]===1}))[0]||s.v[0];return['من أي سورة هذه الآية؟',v,s.n,near(s,function(x){return x.n})]})}
function near(s,f,no){var i=S.indexOf(s),o=S.filter(function(x,j){return x!==s&&x!==no&&Math.abs(i-j)<9&&f(x)!==f(s)});o=sh(o).map(f).filter(function(x,j,a){return a.indexOf(x)===j});return o.slice(0,3)}
function count(){return sh(S).slice(0,10).map(function(s){return['كم آية في سورة '+s.n+'؟','',String(s.v.length),near(s,function(x){return String(x.v.length)})]})}
function after(){return sh(S.slice(0,-1)).slice(0,10).map(function(s){var n=S[S.indexOf(s)+1];return['ما السورة التي بعد سورة '+s.n+' في المصحف؟','',n.n,near(n,function(x){return x.n},s)]})}
var M=[['من أي سورة؟',which],['ترتيب السور',after],['عدد الآيات',count]],nav=el('p','hb'),box=el('div','hx');B.appendChild(nav);B.appendChild(box);M.forEach(function(m,i){nav.appendChild(bt(m[0],i?'':'on',function(){[].forEach.call(nav.children,function(c){c.classList.remove('on')});this.classList.add('on');run(m[1])}))});
function run(f){var L=f(),i=0,ok=0;(function go(){box.textContent='';if(i>=L.length){box.appendChild(el('p','hr','النتيجة: '+ok+' من '+L.length));box.appendChild(bt('العب مرة أخرى','a',function(){run(f)}));return}var q=L[i],d=el('div','ho');box.appendChild(el('p','hk',(i+1)+' من '+L.length));box.appendChild(el('p','hq',q[0]));if(q[1])box.appendChild(el('p','qv',q[1]));sh([q[2]].concat(q[3])).forEach(function(o){var b=bt(o,'q s',function(){if(d.dataset.d)return;d.dataset.d=1;if(o===q[2])ok++;[].forEach.call(d.children,function(c){c.classList.add(c.textContent===q[2]?'r':c===b?'f':'z')});i++;var n=bt(i<L.length?'التالي':'النتيجة','a',go);box.appendChild(n);n.focus({preventScroll:true})});d.appendChild(b)});box.appendChild(d)})()}
run(which)})();
