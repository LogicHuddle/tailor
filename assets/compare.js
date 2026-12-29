(function(){
var d=document,root=d.querySelector('[data-compare]'),nav=d.querySelector('.nav'),mb=d.querySelector('.menu');
function menu(o){nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)}
if(mb){mb.onclick=function(){menu(!nav.classList.contains('open'))};d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}})}
/* the star count shows once there are enough stars to be worth showing */
var sc=d.querySelector('[data-stars]');function stars(n){if(n>=50){sc.textContent=n<1000?n:(n/1000).toFixed(1).replace('.0','')+'k';sc.hidden=false}}
if(sc&&location.protocol==='https:'){var kept=null;try{kept=sessionStorage.getItem('stars')}catch(x){}if(kept!==null)stars(+kept);else fetch('https://api.github.com/repos/LogicHuddle/tailor').then(function(r){return r.ok?r.json():null}).then(function(j){if(!j)return;stars(j.stargazers_count);try{sessionStorage.setItem('stars',j.stargazers_count)}catch(x){}}).catch(function(){})}
var status=d.querySelector('.status');
var gone;function say(t){if(!status)return;status.textContent=t;clearTimeout(gone);gone=setTimeout(function(){status.textContent=''},8000)}
d.addEventListener('click',function(e){var b=e.target.closest('[data-copy-from]');if(!b)return;
  var src=d.getElementById(b.dataset.copyFrom);if(src.dataset.site)src.textContent=src.textContent.replace('{{SITE}}',new URL(src.dataset.site,location.href).href);var t=src.textContent,old=b.dataset.label||(b.dataset.label=b.textContent);
  function ok(){b.textContent='Copied';say(b.dataset.done);setTimeout(function(){b.textContent=old},2000)}
  function no(){var p=src.closest('details');if(p)p.open=true;else src.style.display='block';var r=d.createRange();r.selectNodeContents(src);var s=getSelection();s.removeAllRanges();s.addRange(r);src.scrollIntoView({block:'center'});say('Your browser blocked copying. The text is selected: press Ctrl or Command and C.')}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,no);
  else{var a=d.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:-99px';d.body.append(a);a.select();var y=false;try{y=d.execCommand('copy')}catch(x){}a.remove();y?ok():no()}});
if(!root)return;
var lanes=[].slice.call(root.querySelectorAll('.lane')),wide=matchMedia('(min-width:821px)'),phone=false,together=true,at=0;
function fit(l){var f=l.frame;if(!f)return;var v=l.querySelector('.view'),w=v.clientWidth,h=v.clientHeight,pw=phone?390:Math.max(1280,root.classList.contains('one')?w:0),k=phone?Math.min(1,w/pw):w/pw;
  f.style.width=pw+'px';f.style.height=Math.round(h/k)+'px';f.style.transform='translateX('+Math.max(0,(w-pw*k)/2)+'px) scale('+k+')'}
function load(l){if(l.frame)return;var a=l.querySelector('.view>a'),f=d.createElement('iframe');f.title=a.dataset.title;f.src=a.getAttribute('href');l.querySelector('.view').append(f);l.frame=f}
function send(l,p){if(l.frame)l.frame.contentWindow.postMessage({tc:'to',p:p},'*')}
function start(){if(!wide.matches)return;var one=root.classList.contains('one');lanes.forEach(function(l){if(!one||l.classList.contains('on')){load(l);fit(l)}})}
addEventListener('message',function(e){var l=lanes.filter(function(x){return x.frame&&x.frame.contentWindow===e.source})[0];if(!l||!e.data)return;
  if(e.data.tc==='ready'){var a=l.querySelector('.view>a');a.hidden=true;if(together&&at>0)send(l,at)}
  if(e.data.tc==='at'){if(!together)return;at=e.data.p;lanes.forEach(function(x){if(x!==l)send(x,at)})}});
root.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var k=b.dataset;
  if(k.view){root.classList.toggle('one',k.view==='one');press(b)}
  else if(k.screen){phone=k.screen==='phone';root.classList.toggle('phone',phone);press(b)}
  else if(k.maker){lanes.forEach(function(l){l.classList.toggle('on',l.dataset.maker===k.maker)});press(b)}
  else return;start();lanes.forEach(fit)});
function press(b){[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',x===b)})}
root.querySelector('[data-together]').onchange=function(){together=this.checked};
new ResizeObserver(function(){lanes.forEach(fit)}).observe(root);wide.addEventListener('change',start);start();
})();
