const CACHE='bixmd-v5';
const PRECACHE=["/", "/about.html", "/accessibility.html", "/appeal-triage.html", "/assets/app.js?v=4", "/assets/chat-widget.js?v=1", "/assets/config.js?v=4", "/assets/img/icon-192.png", "/assets/img/icon-512.png", "/assets/styles.css?v=4", "/claim-denial-crisis-by-the-numbers.html", "/contact.html", "/denial-loss-calculator.html", "/faq.html", "/favicon.svg", "/index.html", "/manifest.webmanifest", "/offline.html", "/partner-vetting-scorecard.html", "/privacy.html", "/research.html", "/services.html", "/terms.html", "/tools.html", "/vet-denial-management-partner.html", "/why-denials-never-appealed.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRECACHE)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const shell=url.pathname.endsWith('.html')||url.pathname==='/'||url.pathname.startsWith('/assets/');
  if(shell){
    e.respondWith(fetch(e.request).then(r=>{
      const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;
    }).catch(()=>caches.match(e.request).then(m=>m||caches.match('/offline.html'))));
  }else{
    e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request)));
  }
});
