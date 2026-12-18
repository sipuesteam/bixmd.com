
(function(){
"use strict";
var root=document.documentElement;
function setTheme(t){root.setAttribute('data-theme',t);try{localStorage.setItem('bixmd-theme',t);}catch(e){}}
var saved=null;try{saved=localStorage.getItem('bixmd-theme');}catch(e){}
if(saved){setTheme(saved);}
else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){root.setAttribute('data-theme','dark');}
document.addEventListener('DOMContentLoaded',function(){
 var tb=document.getElementById('theme-btn');
 if(tb){tb.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark');});}
 var mb=document.getElementById('menu-btn'),nav=document.getElementById('main-nav');
 if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');});}
 // contact email (single source: assets/config.js)
 var em=(window.BIXMD_CONFIG||{}).contactEmail||'';
 document.querySelectorAll('[data-contact-email]').forEach(function(el){
   if(em){el.innerHTML='<a href="mailto:'+em+'">'+em+'</a>';}
   else{el.textContent='A domain email address is being verified — please use the phone or Gmail address on this page.';}
 });
 // install prompt
 var deferred=null,bar=document.getElementById('install-bar'),btn=document.getElementById('install-btn');
 window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;if(bar){bar.classList.add('show');}});
 if(btn){btn.addEventListener('click',function(){if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null;if(bar){bar.classList.remove('show');}});}});}
 // service worker (network-first shell; update notice, no forced reload)
 if('serviceWorker' in navigator){
   navigator.serviceWorker.register('/sw.js').then(function(reg){
     reg.addEventListener('updatefound',function(){
       var w=reg.installing;if(!w)return;
       w.addEventListener('statechange',function(){
         if(w.state==='installed'&&navigator.serviceWorker.controller){
           var n=document.getElementById('update-note');if(n){n.hidden=false;}
         }});
     });
   }).catch(function(){});
 }
});
window.BIXMD={money:function(n){return '$'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,',');}};
})();

/* VoiceFlow chat widget loader (2026-12-18) */
(function(){if(window.__vfChatLoader)return;window.__vfChatLoader=true;var s=document.createElement("script");s.src="/assets/chat-widget.js?v=1";s.defer=true;(document.body||document.documentElement).appendChild(s);})();
