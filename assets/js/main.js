(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var ST=[['Warm-up','Quick questions on last session','#5DA9E9'],['Teach','One idea with a worked example','#F7E35A'],['Practise together','Guided problems, fading hints','#FF6F59'],['Practise alone','Independent work, tutor observes','#7BC67E'],['Recap and plan','Summary, small task, next steps','#B89CE0']];
var W={home:[1,1,3,3,1.2],exam:[1.4,1.2,2,3,1.2],topic:[1,3,2.4,1.6,1],conf:[1.6,1,3,1.6,1.6]};var NT={home:'Start from the homework itself, but leave time to practise one similar question alone.',exam:'Use past questions under gentle time pressure, then review every mistake together.',topic:'Check the building blocks first; new topics stick better when earlier ideas are secure.',conf:'Begin with questions the learner can answer, and build up slowly. Praise effort out loud.'};
var L=60,G='exam',A=1;function sp(){var len=L,br=0;if(A===0&&len>45){br=5;}if(len>=90){br=10;}var w=W[G].slice();if(A===0){w[1]*=.8;w[2]*=1.2;}if(A===2){w[3]*=1.2;}var tot=w.reduce(function(a,b){return a+b;},0),avail=len-br,m=w.map(function(x){return Math.max(3,Math.round(x/tot*avail));});
 var diff=avail-m.reduce(function(a,b){return a+b;},0);m[3]+=diff;var t=0,out=[];ST.forEach(function(s,k){out.push('<li><b>'+t+'′</b><div><strong><em style="background:'+s[2]+'"></em>'+s[0]+' &middot; '+m[k]+' min</strong><span>'+s[1]+'</span></div></li>');t+=m[k];if(k===2&&br){out.push('<li><b>'+t+'′</b><div><strong>Short break &middot; '+br+' min</strong><span>Stand up, stretch, drink some water</span></div></li>');t+=br;}});
 $('sp-o').innerHTML=out.join('');$('sp-bar').innerHTML=m.map(function(x,k){return '<i style="flex-grow:'+x+';background:'+ST[k][2]+'"></i>';}).join('');$('sp-x').textContent=NT[G]+(A===0?' Keep tasks short and varied for younger learners.':'');}
function seg(id,fn){all('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){fn(b);all('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b);});sp();});});}
if($('sp-o')){seg('sp-l',function(b){L=+b.dataset.l;});seg('sp-g',function(b){G=b.dataset.g;});seg('sp-a',function(b){A=+b.dataset.a;});sp();}
function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function gp(){var n=+$('gp-n').value;$('gp-nv').textContent=n;var rows=all('#gp-r .tu-row').map(function(r){var i=r.querySelectorAll('input');return {t:i[0].value.trim(),c:+i[1].value,w:+i[2].value};}).filter(function(x){return x.t;});
 rows.forEach(function(r){r.s=(6-r.c)*r.w;});rows.sort(function(a,b){return b.s-a.s;});var tot=rows.reduce(function(a,r){return a+r.s;},0)||1,mx=rows.length?rows[0].s:1,left=n;
 var base=n>=rows.length?1:0;left=n-base*rows.length;var rest=left;rows.forEach(function(r,k){var x=k===rows.length-1?left:Math.min(left,Math.round(r.s/tot*rest));r.n=base+x;left-=x;});
 $('gp-o').innerHTML=rows.length?rows.map(function(r,k){return '<div class="tu-fi"><b>'+(k+1)+'</b><div><strong>'+esc(r.t)+'</strong><i style="width:'+Math.round(r.s/mx*100)+'%"></i></div><span>'+r.n+(r.n===1?' session':' sessions')+'</span></div>';}).join(''):'<p>Add at least one topic.</p>';
 var top=rows[0];$('gp-x').textContent=top?('Start with '+top.t+': it combines low confidence with high importance. Topics already rated 5 can wait or get a quick review.'):'';}
if($('gp-r')){all('#gp-r input').forEach(function(i){i.addEventListener('input',gp);});$('gp-n').addEventListener('input',gp);gp();}
})();
