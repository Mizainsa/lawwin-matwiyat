/* riddles: play with four answers or think and turn over, two teams */
(function(){var D=JSON.parse(document.getElementById('dd').textContent),B=document.querySelector('.rg');if(!B)return;var mode=D.o?0:1,ord,i,ok,T=[0,0],nx;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}function bt(x,c,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b}
function sh(a){a=a.slice();for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}return a}
function opts(q){var a=q[1];if(/^\d+$/.test(a)){var n=+a,s=[a];sh([n-1,n+1,n+2,n-2,n+4,n*2,n+5]).forEach(function(v){if(s.length<4&&v>0&&s.indexOf(''+v)<0)s.push(''+v)});return sh(s)}var s2=[a];sh(D.p?D.p[q[3]]:D.q.map(function(x){return x[1]})).forEach(function(x){if(s2.length<4&&s2.indexOf(x)<0)s2.push(x)});return sh(s2)}
function start(){ord=sh(D.q);i=0;ok=0;draw()}
function team(){var t=el('div','tm');['الفريق الأحمر','الفريق الأزرق'].forEach(function(n,k){var b=bt(n+': '+T[k],'t'+k,function(){T[k]++;b.textContent=n+': '+T[k]});b.setAttribute('aria-label','نقطة لـ'+n);t.appendChild(b)});t.appendChild(bt('صفّر','',function(){T=[0,0];var o=t;o.parentNode.replaceChild(team(),o)}));return t}
function draw(){B.textContent='';var h=el('p','rh');if(D.o)[['أربعة أجوبة',0],['فكّر ثم اكشف',1]].forEach(function(m){h.appendChild(bt(m[0],mode===m[1]?'on':'',function(){mode=m[1];start()}))});h.appendChild(el('span','',i<ord.length?'اللغز '+(i+1)+' من '+ord.length:'انتهت الألغاز'));B.appendChild(h);
 if(i>=ord.length){B.appendChild(el('p','rq',mode?'انتهت كل الألغاز.':'أجبت عن '+ok+' من '+ord.length+'.'));B.appendChild(bt('العب مرة أخرى','go',start));B.appendChild(team());return}
 var q=ord[i],a=el('div','ro'),r=el('div','rr');r.setAttribute('role','status');B.appendChild(el('p','rq',q[0]));
 function show(t,c){r.className='rr '+c;r.appendChild(el('b','',t));r.appendChild(el('span','',q[2]));nx=bt(i+1<ord.length?'اللغز التالي':'النتيجة','go',function(){i++;draw()});r.appendChild(nx);nx.focus({preventScroll:true})}
 if(mode)a.appendChild(bt('اكشف الجواب','go',function(){this.remove();show(q[1],'y')}));else opts(q).forEach(function(o){a.appendChild(bt(o,'',function(){[].forEach.call(a.children,function(b){b.disabled=true;if(b.textContent===q[1])b.className='y'});if(o===q[1]){ok++;show('صحيح: '+q[1],'y')}else{this.className='n';show('الجواب: '+q[1],'n')}}))});
 B.appendChild(a);B.appendChild(r);B.appendChild(team())}
start()})();
