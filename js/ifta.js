(function(){
var $=function(i){return document.getElementById(i)};
var CITIES=[
  ['Atlanta, GA',33.749,-84.388],['Austin, TX',30.2672,-97.7431],['Baltimore, MD',39.2904,-76.6122],
  ['Baton Rouge, LA',30.4515,-91.1871],['Billings, MT',45.7833,-108.5007],['Birmingham, AL',33.5186,-86.8104],
  ['Boise, ID',43.615,-116.2023],['Boston, MA',42.3601,-71.0589],['Charlotte, NC',35.2271,-80.8431],
  ['Chicago, IL',41.8781,-87.6298],['Cincinnati, OH',39.1031,-84.512],['Cleveland, OH',41.4993,-81.6944],
  ['Columbus, OH',39.9612,-82.9988],['Dallas, TX',32.7767,-96.797],['Decaturville, TN',35.5812,-88.1406],
  ['Denver, CO',39.7392,-104.9903],['Des Moines, IA',41.5868,-93.625],['Detroit, MI',42.3314,-83.0458],
  ['El Paso, TX',31.7619,-106.485],['Fargo, ND',46.8772,-96.7898],['Fresno, CA',36.7378,-119.7871],
  ['Green Bay, WI',44.5133,-88.0133],['Houston, TX',29.7604,-95.3698],['Indianapolis, IN',39.7684,-86.1581],
  ['Jackson, MS',32.2988,-90.1848],['Jacksonville, FL',30.3322,-81.6557],['Kansas City, MO',39.0997,-94.5786],
  ['Knoxville, TN',35.9606,-83.9207],['Las Vegas, NV',36.1699,-115.1398],['Little Rock, AR',34.7465,-92.2896],
  ['Los Angeles, CA',34.0522,-118.2437],['Louisville, KY',38.2527,-85.7585],['Memphis, TN',35.1495,-90.049],
  ['Miami, FL',25.7617,-80.1918],['Milwaukee, WI',43.0389,-87.9065],['Minneapolis, MN',44.9778,-93.265],
  ['Mobile, AL',30.6954,-88.0399],['Nashville, TN',36.1627,-86.7816],['New Orleans, LA',29.9511,-90.0715],
  ['New York, NY',40.7128,-74.006],['Oklahoma City, OK',35.4676,-97.5164],['Omaha, NE',41.2565,-95.9345],
  ['Orlando, FL',28.5383,-81.3792],['Philadelphia, PA',39.9526,-75.1652],['Phoenix, AZ',33.4484,-112.074],
  ['Pittsburgh, PA',40.4406,-79.9959],['Portland, OR',45.5152,-122.6784],['Raleigh, NC',35.7796,-78.6382],
  ['Reno, NV',39.5296,-119.8138],['Richmond, VA',37.5407,-77.436],['Sacramento, CA',38.5816,-121.4944],
  ['Salt Lake City, UT',40.7608,-111.891],['San Antonio, TX',29.4241,-98.4936],['San Diego, CA',32.7157,-117.1611],
  ['Savannah, GA',32.0809,-81.0912],['Seattle, WA',47.6062,-122.3321],['Shreveport, LA',32.5252,-93.7502],
  ['Sioux Falls, SD',43.5446,-96.7311],['Spokane, WA',47.6588,-117.426],['St. Louis, MO',38.627,-90.1994],
  ['Syracuse, NY',43.0481,-76.1474],['Tampa, FL',27.9506,-82.4572],['Toledo, OH',41.6528,-83.5379],
  ['Tucson, AZ',32.2226,-110.9747],['Tulsa, OK',36.154,-95.9928],['Wichita, KS',37.6872,-97.3301]
];
window.SR_CITIES=CITIES;
var dl=$('cl');if(dl)CITIES.forEach(function(c){var o=document.createElement('option');o.value=c[0];dl.appendChild(o)});
function findCity(v){if(!v)return null;var s=v.trim().toLowerCase();for(var i=0;i<CITIES.length;i++)if(CITIES[i][0].toLowerCase()===s)return CITIES[i];for(var j=0;j<CITIES.length;j++)if(CITIES[j][0].toLowerCase().indexOf(s)>-1)return CITIES[j];return null}
function hav(a,b,c,d){var R=3958.8,p1=a*Math.PI/180,p2=c*Math.PI/180,dp=(c-a)*Math.PI/180,dl2=(d-b)*Math.PI/180,x=Math.sin(dp/2)*Math.sin(dp/2)+Math.cos(p1)*Math.cos(p2)*Math.sin(dl2/2)*Math.sin(dl2/2);return 2*R*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))*1.18}
var lastIfta=null;
function calcIfta(){
  var ier=$('ier');if(ier)ier.textContent='';
  var o=findCity($('io').value),d=findCity($('idd').value),mpg=+$('im').value||6.5;
  if(!o||!d){if(ier)ier.textContent='Please select valid origin and destination cities from the list.';return}
  var total=Math.round(hav(o[1],o[2],d[1],d[2]));
  var st1=o[0].split(', ')[1]||'US',st2=d[0].split(', ')[1]||'US';
  var rows=[];
  if(st1===st2){rows.push([st1,total])}
  else{
    var m1=Math.round(total*0.45),m2=total-m1;
    if(st1!=='TN'&&st2!=='TN'&&total>250){
      var tn=Math.round(total*0.2);m1=Math.round((total-tn)*0.45);m2=total-tn-m1;
      rows.push([st1,m1],['TN',tn],[st2,m2]);
    }else{rows.push([st1,m1],[st2,m2])}
  }
  var html='<h3>Estimated IFTA Breakdown: '+o[0]+' → '+d[0]+'</h3><p class="sub" style="margin:0 0 12px">Estimated driving distance: <b>'+total.toLocaleString('en-US')+' miles</b> at <b>'+mpg+' MPG</b> ('+(total/mpg).toFixed(1)+' gal est.)</p><table><tr><th>Jurisdiction</th><th>Est. Miles</th><th>Est. Gallons</th></tr>';
  rows.forEach(function(r){html+='<tr><td>'+r[0]+'</td><td>'+r[1].toLocaleString('en-US')+'</td><td>'+(r[1]/mpg).toFixed(1)+'</td></tr>'});
  html+='</table>';
  $('iout').innerHTML=html;
  if($('gif'))$('gif').src='https://maps.google.com/maps?saddr='+encodeURIComponent(o[0])+'&daddr='+encodeURIComponent(d[0])+'&output=embed';
  if($('glink'))$('glink').href='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(o[0])+'&destination='+encodeURIComponent(d[0])+'&travelmode=driving';
  lastIfta={o:o[0],d:d[0],total:total,mpg:mpg,rows:rows};
}
if($('ig'))$('ig').onclick=calcIfta;
if($('isw'))$('isw').onclick=function(){var t=$('io').value;$('io').value=$('idd').value;$('idd').value=t;calcIfta()};
if($('icl'))$('icl').onclick=function(){$('io').value='';$('idd').value='';$('iout').innerHTML='';if($('ier'))$('ier').textContent='';lastIfta=null};
if($('icp'))$('icp').onclick=function(){
  if(!lastIfta){calcIfta();if(!lastIfta)return}
  var txt='IFTA Estimate: '+lastIfta.o+' to '+lastIfta.d+' ('+lastIfta.total+' mi @ '+lastIfta.mpg+' MPG)\n'+lastIfta.rows.map(function(r){return r[0]+': '+r[1]+' mi ('+(r[1]/lastIfta.mpg).toFixed(1)+' gal)'}).join('\n');
  if(navigator.clipboard)navigator.clipboard.writeText(txt).catch(function(){});
  if($('ier'))$('ier').textContent='Summary copied to clipboard.';
};
if($('ipdf'))$('ipdf').onclick=function(){
  if(!lastIfta){calcIfta();if(!lastIfta)return}
  if(!window.jspdf||!window.jspdf.jsPDF){if($('ier'))$('ier').textContent='PDF library loading, please try again.';return}
  var doc=new window.jspdf.jsPDF();
  doc.setFontSize(16);doc.text('SR Auto Transport Corp - IFTA Mileage Estimate',14,20);
  doc.setFontSize(11);doc.text('Route: '+lastIfta.o+' to '+lastIfta.d,14,30);
  doc.text('Total Est. Miles: '+lastIfta.total+' | MPG: '+lastIfta.mpg+' | Est. Fuel: '+(lastIfta.total/lastIfta.mpg).toFixed(1)+' gal',14,37);
  var y=48;
  lastIfta.rows.forEach(function(r){doc.text(r[0]+': '+r[1]+' miles ('+(r[1]/lastIfta.mpg).toFixed(1)+' gal)',14,y);y+=8});
  doc.save('ifta-estimate.pdf');
};
})();
