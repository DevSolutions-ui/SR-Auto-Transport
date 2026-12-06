(function(){
var R=['home','about','services','gallery','company','rate','ifta','quote','privacy'],lk=document.getElementById('lk');
function route(){var k=(location.hash||'#home').slice(1);if(R.indexOf(k)<0)k='home';
document.querySelectorAll('.view').forEach(function(v){v.classList.toggle('act',v.id==='v-'+k)});
document.querySelectorAll('.links a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+k)});
var on=document.querySelector('.links a.on');if(on)lk.scrollLeft=on.offsetLeft-24;window.scrollTo(0,0)}
addEventListener('hashchange',route);route();

function g(i){return parseFloat(document.getElementById(i).value)||0}
function m(n){return '$'+n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function calc(){var r=g('rt'),lm=g('lm'),dm=g('dm'),fp=g('fp'),mg=g('mg')||1,ex=g('ex'),tg=g('tg'),tm=lm+dm,fuel=tm/mg*fp,net=r-fuel-ex,ra=tm?r/tm:0,v=ra>=tg?['g','Good rate. Meets your target.']:ra>=tg*.85?['f','Fair rate. Try negotiating up.']:['l','Low rate. Below your target.'];
document.getElementById('rout').innerHTML='<div>Rate per loaded mile</div><div class="big">'+m(lm?r/lm:0)+'</div><div>All-in rate per mile ('+tm+' mi)</div><div class="big">'+m(ra)+'</div><p>Fuel cost: <b>'+m(fuel)+'</b><br>Net after fuel and costs: <b>'+m(net)+'</b> ('+m(tm?net/tm:0)+'/mi)<br>Minimum rate to hit target: <b>'+m(tg*tm)+'</b></p><div class="v '+v[0]+'">'+v[1]+'</div>'}
document.getElementById('rf').addEventListener('input',calc);calc();
document.getElementById('qf').onsubmit=function(e){e.preventDefault();var f=function(i){return document.getElementById(i).value},b='Name: '+f('qn')+'\nPhone: '+f('qp')+'\nEmail: '+f('qe')+'\nPickup date: '+f('qd')+'\nFrom: '+f('qa')+'\nTo: '+f('qb')+'\nFreight: '+f('qt')+'\nWeight (lbs): '+f('qw')+'\nDetails: '+f('qm');
document.getElementById('qs').textContent='Opening your email app. You can also call (731) 733-3446.';
location.href='mailto:SRAUTOTRANSPORT1@YAHOO.COM?subject='+encodeURIComponent('Quote request from '+f('qn'))+'&body='+encodeURIComponent(b)};
})();
