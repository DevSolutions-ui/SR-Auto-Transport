(function(){
var $=function(i){return document.getElementById(i)};
var views=document.querySelectorAll('.view'),links=document.querySelectorAll('nav .links a');
function show(k,scroll){
  if(!k)k='home';
  var t=document.getElementById('v-'+k)||document.getElementById('v-home');
  if(!t)return;
  views.forEach(function(v){v.classList.remove('act')});
  t.classList.add('act');
  links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+k)});
  if(scroll)window.scrollTo({top:0,behavior:'smooth'});
  t.querySelectorAll('.rv').forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top<window.innerHeight*1.15){el.classList.add('in');var b=el.querySelector&&el.querySelector('b[data-n]');if(b&&!b.d){b.d=1;var n=+b.dataset.n,p=b.dataset.p||'',sf=b.dataset.s||'',st=null;function f(ts){st=st||ts;var m=Math.min((ts-st)/1500,1);b.textContent=p+Math.round(n*m).toLocaleString('en-US')+sf;if(m<1)requestAnimationFrame(f)}requestAnimationFrame(f)}}
  });
}
function route(){var h=(location.hash||'').replace(/^#/,'');show(h||'home',true)}
window.addEventListener('hashchange',route);
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');
  if(!a)return;
  var raw=a.getAttribute('href').slice(1);
  if(!raw)return;
  if(document.getElementById('v-'+raw)){
    e.preventDefault();
    if(location.hash!=='#'+raw){history.pushState(null,'','#'+raw)}
    show(raw,true);
  }
});
window.addEventListener('popstate',function(){show((location.hash||'').replace(/^#/,'')||'home',true)});
show((location.hash||'').replace(/^#/,'')||'home',false);

// rate per mile checker
var rf=$('rf');
function calcR(){
  if(!$('rout'))return;
  var rt=+$('rt').value||0,lm=+$('lm').value||0,dm=+$('dm').value||0,fp=+$('fp').value||0,mg=+$('mg').value||6.5,ex=+$('ex').value||0,tg=+$('tg').value||2;
  var tm=lm+dm,gal=mg>0?tm/mg:0,fuel=gal*fp,net=rt-fuel-ex;
  var rpmAll=tm>0?rt/tm:0,rpmLoad=lm>0?rt/lm:0,netAll=tm>0?net/tm:0;
  var cls='g',msg='Meets your $'+tg.toFixed(2)+'/mi target (all miles).';
  if(net<0){cls='l';msg='Net loss on this load after fuel and expenses.'}
  else if(rpmAll<tg){cls='f';msg='Below your $'+tg.toFixed(2)+'/mi target (currently $'+rpmAll.toFixed(2)+'/mi all miles).'}
  $('rout').innerHTML='<h3>Load summary</h3>'+
    '<div class="big">$'+rpmAll.toFixed(2)+'<span style="font-size:18px;font-weight:600"> / mi (all miles)</span></div>'+
    '<p style="margin:6px 0 0;color:var(--mute)">Loaded RPM: <b>$'+rpmLoad.toFixed(2)+'/mi</b> · Total miles: <b>'+tm.toLocaleString('en-US')+' mi</b></p>'+
    '<table>'+
    '<tr><th>Gross load rate</th><td>$'+rt.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>'+
    '<tr><th>Est. fuel ('+gal.toFixed(1)+' gal)</th><td>-$'+fuel.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>'+
    '<tr><th>Tolls &amp; other</th><td>-$'+ex.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>'+
    '<tr><th>Est. net before driver/fixed</th><td><b>$'+net.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> ($'+netAll.toFixed(2)+'/mi)</td></tr>'+
    '</table>'+
    '<div class="v '+cls+'">'+msg+'</div>';
}
if(rf){rf.addEventListener('input',calcR);calcR()}

// quote form
var qf=$('qf');
if(qf)qf.onsubmit=function(e){
  e.preventDefault();
  var n=$('qn').value.trim(),p=$('qp').value.trim(),em=$('qe').value.trim(),d=$('qd').value,a=$('qa').value.trim(),b=$('qb').value.trim(),t=$('qt').value,w=$('qw').value,m=$('qm').value.trim();
  var subj='Quote Request: '+a+' to '+b+' ('+t+')';
  var body='Name: '+n+'\nPhone: '+p+'\nEmail: '+em+'\nPickup Date: '+(d||'N/A')+'\nPickup: '+a+'\nDelivery: '+b+'\nFreight Type: '+t+'\nWeight: '+(w?w+' lbs':'N/A')+'\nDetails: '+(m||'None');
  window.location.href='mailto:SRAUTOTRANSPORT1@YAHOO.COM?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
  $('qs').textContent='Opening your email client to send your quote request to SRAUTOTRANSPORT1@YAHOO.COM...';
};
})();
