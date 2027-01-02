/* the card maker on the page: choose, type, download. The picture is made on this device only */
(function(){var D=JSON.parse(document.getElementById('kd').textContent),W=D.w,B=document.querySelector('.kb'),q=function(s){return B.querySelector(s)},cv=q('.kc'),TH=q('.kt'),sz=D.z[0],cur=0,ff=null,n=0,job=0,F=D.f;
function st(i,small){var d=D.d[i];return{d:d[0],v:d[1],f:ff||d[2],t:q('.k1').value.trim()||D.t[0],b:small?'':q('.k2').value.trim(),to:small?'':q('.k3').value.trim(),from:small?'':q('.k4').value.trim(),ic:D.i,lang:D.l,base:D.b,W:sz[1],H:sz[2]}}
function main(){var k=++n;clearTimeout(job);job=setTimeout(function(){cv.width=sz[1];cv.height=sz[2];var t=document.createElement('canvas');t.width=sz[1];t.height=sz[2];LKC.draw(t,st(cur)).then(function(){if(k!==n)return;cv.getContext('2d').drawImage(t,0,0)})},60)}
function thumbs(){var i=0;(function go(){if(i>=D.d.length)return;var b=TH.children[i],c=b.firstChild,o=st(i,1);o.W=1080;o.H=1350;c.width=200;c.height=250;i++;LKC.draw(c,o).then(function(){setTimeout(go,15)})})()}
function on(box,i){[].forEach.call(box.children,function(c,k){c.classList.toggle('on',k===i);c.setAttribute('aria-pressed',k===i)})}
D.d.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',W.ds+' '+(i+1));b.appendChild(document.createElement('canvas'));b.onclick=function(){cur=i;on(TH,i);main()};TH.appendChild(b)});on(TH,0);
function chips(box,L,el,w){L.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){el.value=t;on(box,i);main();if(w){clearTimeout(box.j);box.j=setTimeout(thumbs,350)}};box.appendChild(b)});on(box,0)}
chips(q('.kx'),D.t,q('.k1'),1);chips(q('.ky'),D.x,q('.k2'));
D.z.forEach(function(z,i){var b=document.createElement('button');b.type='button';b.textContent=z[0];b.onclick=function(){sz=z;on(q('.kz'),i);main()};q('.kz').appendChild(b)});on(q('.kz'),0);
W.fn.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){ff='rqem'.charAt(i);on(q('.kf'),i);main()};b.style.fontFamily=F[i];q('.kf').appendChild(b)});
['.k1','.k2','.k3','.k4'].forEach(function(s){q(s).addEventListener('input',function(){if(s==='.k1'){on(q('.kx'),-1);clearTimeout(TH.j);TH.j=setTimeout(thumbs,600)}if(s==='.k2')on(q('.ky'),-1);main()})});
function blob(f){cv.toBlob(f,'image/png')}
q('.kd').onclick=function(){blob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=D.s+'.png';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4e3);q('.km').textContent=W.ok})};
q('.kp').onclick=function(){var i=document.querySelector('.kpr')||document.body.appendChild(Object.assign(document.createElement('img'),{className:'kpr',alt:''}));i.onload=function(){window.print()};i.src=cv.toDataURL('image/png')};
var sh=q('.ks');try{var ok=navigator.canShare&&navigator.canShare({files:[new File(['x'],'a.png',{type:'image/png'})]})}catch(e){}if(!ok)sh.hidden=true;sh.onclick=function(){blob(function(b){navigator.share({files:[new File([b],D.s+'.png',{type:'image/png'})]}).catch(function(){})})};
var L=D.l==='en'?['20px LKP','700 20px LKF','20px LKD','500 20px C','800 20px C']:['20px LKR','700 20px LKQ','20px LKE','20px LKM','500 20px LKB','800 20px LKB','500 20px C','800 20px C'];
Promise.all(L.map(function(f){return document.fonts.load(f,/C$|LK[PFD]$/.test(f)?'abc':'رمضان')})).then(function(){main();thumbs()},function(){main();thumbs()})})();
