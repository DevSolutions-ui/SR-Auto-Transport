// pointer spotlight on cards
document.addEventListener('pointermove',function(e){
  var c=e.target.closest&&e.target.closest('.card');if(!c)return;
  var r=c.getBoundingClientRect();
  c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px');
});
