(function(){
var off=false;try{off=localStorage.getItem('sem_pixel')==='1'}catch(e){}
if(!off){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'28139764092390595');fbq('init','28139764092390595');fbq('track','PageView')}else{window.fbq=function(){}}
var K=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'],u=new URLSearchParams(location.search),o={};
try{o=JSON.parse(sessionStorage.getItem('utm')||'{}')}catch(e){}
K.forEach(function(k){if(u.get(k))o[k]=u.get(k).slice(0,120)});try{sessionStorage.setItem('utm',JSON.stringify(o))}catch(e){}
window.UTM=o;
document.addEventListener('DOMContentLoaded',function(){
document.querySelectorAll('a[data-hotmart]').forEach(function(a){var l=new URL(a.href);K.forEach(function(k){if(o[k])l.searchParams.set(k,o[k])});l.searchParams.set('src',a.dataset.hotmart);a.href=l;a.addEventListener('click',function(){var c=l.pathname.indexOf('A104828089B')>-1,d={content_ids:[c?'7354264':'7355123'],content_type:'product',content_name:c?'curso_medicamentos_vitaminas':'livro_manual_medicamentos',value:c?1200:47.9,currency:'BRL',num_items:1};fbq('track','InitiateCheckout',d);fbq('trackCustom','CliqueHotmart',{produto:a.dataset.produto})})})})
})();
