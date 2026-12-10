(function(){
var $=function(i){return document.getElementById(i)};
// theme toggle (dark / light)
var th=$('thm');if(th)th.onclick=function(){var r=document.documentElement,n=r.getAttribute('data-theme')==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('srt',n)}catch(e){}};
// marquee
var s='FMCSA ACTIVE CARRIER  ★  USDOT 4548612  ★  MC 1806129  ★  GENERAL FREIGHT & VEHICLES  ★  HAZMAT AUTHORIZED  ★  $1M INSURED  ★  ',m=$('mq');m.textContent=s+s+s+s;
// reveal + counters
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');var b=e.target.querySelector&&e.target.querySelector('b[data-n]');if(b&&!b.d){b.d=1;count(b)}io.unobserve(e.target)}})},{threshold:.05});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
setTimeout(function(){document.querySelectorAll('.rv:not(.in)').forEach(function(e){if(e.offsetParent!==null)e.classList.add('in')})},3000);
function count(b){var n=+b.dataset.n,p=b.dataset.p||'',sf=b.dataset.s||'',st=null;function f(ts){st=st||ts;var k=Math.min((ts-st)/1500,1);b.textContent=p+Math.round(n*k).toLocaleString('en-US')+sf;if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
// chatbot
var chat=$('chat'),msgs=$('msgs'),btn=$('chatBtn'),pop=$('pop'),opened=false,started=false;
function beep(){try{var a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.08;o.start();setTimeout(function(){o.stop()},180)}catch(e){}}
function add(t,c){var d=document.createElement('div');d.className='m '+c;d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight}
var kb=[
  ['packet','You can request our W-9, MC Authority, and COI on the Company page, or call Steven directly at (731) 733-3446.'],
  ['w9','Our signed W-9, MC 1806129 Authority, and $1M COI are available via the Company page or by emailing SRAUTOTRANSPORT1@YAHOO.COM.'],
  ['coi','We carry $1,000,000 Primary Liability with Progressive Hawaii Insurance Corp. Request a COI on our Company page.'],
  ['ifta','Our IFTA mileage page estimates trip miles and fuel by state. Open it from the top menu.'],
  ['rate','Use the Rate checker page to test any load offer: it shows rate per mile, fuel cost and net profit.'],
  ['privacy','Our Privacy policy page explains how we handle your information.'],
  ['about','SR Auto Transport Corp is a Tennessee-based interstate carrier led by owner Steven K. Robelia.'],
  ['quote','For a fast rate quote, call (731) 733-3446 or submit your lane details on the Quote page.'],
  ['insur','We carry $1,000,000 primary BI&PD liability coverage via Progressive Hawaii Insurance Corp.'],
  ['safe','Our FMCSA record is 100% clean: 0.0% out-of-service rates and 0 crashes in the last 24 months.'],
  ['hazmat','Yes, we hold active HazMat authorization for regulated materials.'],
  ['fleet','We run a 2021 International tractor with a 2017 MIG LLC semi trailer and a CDL driver across 48 states.'],
  ['truck','We run a 2021 International tractor with a 2017 MIG LLC semi trailer. Call (731) 733-3446 for current availability.'],
  ['lane','We are based in Decaturville, TN and operate interstate lanes across all lower 48 states.'],
  ['where','Our home base is 806 E White Oak St, Decaturville, TN 38329.'],
  ['contact','Direct Owner Dispatch: Steven K. Robelia at (731) 733-3446 or SRAUTOTRANSPORT1@YAHOO.COM.'],
  ['phone','Call dispatch directly at (731) 733-3446.'],
  ['dot','USDOT 4548612 and MC 1806129. Common carrier authority is active and verified on FMCSA SAFER.'],
  ['mc','MC 1806129 and USDOT 4548612. Common carrier authority is active.'],
  ['haul','We haul general freight, motor vehicles and HazMat across the interstate system.'],
  ['cargo','We haul general freight, motor vehicles and HazMat.'],
  ['service','We haul general freight, motor vehicles and HazMat across the lower 48 states.']
];
var opts=['Request a quote','Carrier packet','MC / DOT info','Equipment & lanes','Direct contact'];
function qr(list){var q=$('qr');q.innerHTML='';list.forEach(function(o){var b=document.createElement('button');b.textContent=o;b.onclick=function(){send(o)};q.appendChild(b)})}
function reply(l){for(var i=0;i<kb.length;i++)if(l.indexOf(kb[i][0])>-1)return kb[i][1];return ''}
function bot(t,d){setTimeout(function(){add(t,'bot')},d)}
function send(t){add(t,'me');$('qr').innerHTML='';var l=t.toLowerCase(),hit=reply(l),
asks=/how are you|how r u|how about you|and you|how do you do|kaise ho|kese ho|aap kaise|haal/.test(l),
neg=/not good|not well|not great|bad|sad|tired|terrible|not fine/.test(l),
greet=/^(hi|hello|hey|salam|assalam|good|fine|great|ok|okay|i am|i'm|im |not bad|well|thanks|thank)/.test(l)||asks;
if(hit){bot(hit,500);setTimeout(function(){qr(opts)},650)}
else if(asks){bot("I'm doing well, thank you for asking! Are you looking to move a load or set us up as a carrier?",500);setTimeout(function(){qr(opts)},650)}
else if(neg){bot("Sorry to hear that. I hope your day gets better. How can our dispatch team help you today?",500);setTimeout(function(){qr(opts)},650)}
else if(greet){bot('Hello! How can SR Auto Transport help you today?',500);setTimeout(function(){qr(opts)},650)}
else{bot('For the fastest response, call owner Steven K. Robelia directly at (731) 733-3446 or use our Quote page.',500);setTimeout(function(){qr(opts)},650)}}
function open(){chat.classList.add('open');pop.style.display='none';$('dot').style.display='none';btn.classList.remove('ring');opened=true;if(!started){started=true;add('Welcome to SR Auto Transport (USDOT 4548612). Need a load moved or our Carrier Packet?','bot');setTimeout(function(){qr(opts)},600)}}
btn.onclick=function(){chat.classList.contains('open')?chat.classList.remove('open'):open()};$('x').onclick=function(){chat.classList.remove('open')};
$('cf').onsubmit=function(e){e.preventDefault();var v=$('ci').value.trim();if(v){send(v);$('ci').value=''}};
setTimeout(function(){if(opened)return;btn.classList.add('ring');pop.textContent='Need a quote or Carrier Packet?';pop.style.display='block';beep();try{if(navigator.vibrate)navigator.vibrate(200)}catch(e){}},3500);
setTimeout(function(){if(!opened)pop.style.display='none'},22000);
pop.onclick=open;
})();
