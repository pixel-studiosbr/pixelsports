
(() => {
 const intro=document.querySelector('#pixel-intro'), a=document.querySelector('#pixel-intro-console'), b=document.querySelector('#pixel-intro-engine');
 const skip=document.querySelector('#pixel-intro-skip'), tools=document.querySelector('#pwa-tools'), install=document.querySelector('#pwa-install'), offline=document.querySelector('#pwa-offline'), status=document.querySelector('#pwa-status');
 window.pixelIntroActive=true;
 let timers=[];
 function end(){if(!window.pixelIntroActive)return;window.pixelIntroActive=false;timers.forEach(clearTimeout);intro.hidden=true;document.activeElement?.blur();window.focus();}
 skip.addEventListener('click',end);
 tools.addEventListener('keydown',e=>e.stopPropagation());tools.addEventListener('keyup',e=>e.stopPropagation());
 window.addEventListener('keydown',e=>{if(window.pixelIntroActive){if(['Escape','Enter',' '].includes(e.key)){e.preventDefault();end();}e.stopImmediatePropagation();}},true);
 requestAnimationFrame(()=>a.classList.add('active'));
 timers.push(setTimeout(()=>a.classList.remove('active'),2000),setTimeout(()=>b.classList.add('active'),2500),setTimeout(()=>b.classList.remove('active'),4500),setTimeout(end,5000));
 let reg, promptEvent, busy=false;
 const supported='serviceWorker'in navigator && location.protocol!=='file:';
 let standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 install.hidden=true;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;install.hidden=standalone;});
 window.addEventListener('appinstalled',()=>{standalone=true;install.hidden=true;});
 install.addEventListener('click',async()=>{if(promptEvent){const p=promptEvent;promptEvent=null;install.hidden=true;await p.prompt();if((await p.userChoice).outcome==='accepted')prepare();}});
 if(!supported){offline.hidden=true;}else{
  navigator.serviceWorker.register('./sw.js').then(async r=>{reg=r;await navigator.serviceWorker.ready;const worker=reg.active||navigator.serviceWorker.controller;worker?.postMessage({type:'STATUS'});}).catch(()=>{status.textContent='Cache indisponível';offline.disabled=true;});
  navigator.serviceWorker.addEventListener('message',e=>{const m=e.data||{};if(m.type==='PROGRESS'){status.textContent='Offline '+m.done+'/'+m.total;busy=true;offline.disabled=true;}
   if(m.type==='COMPLETE'){busy=false;offline.disabled=false;offline.hidden=true;status.textContent='✓ Disponível offline';}
   if(m.type==='ERROR'){busy=false;offline.disabled=false;status.textContent='Download incompleto. Tente novamente.';}
   if(m.type==='STATUS'&&m.ready){offline.hidden=true;status.textContent='✓ Disponível offline';}});
 }
 async function prepare(){if(!supported||busy)return;busy=true;offline.disabled=true;status.textContent='Preparando...';try{const r=await navigator.serviceWorker.ready;(navigator.serviceWorker.controller||r.active).postMessage({type:'PREPARE'});}catch{busy=false;offline.disabled=false;status.textContent='Cache indisponível';}}
 offline.addEventListener('click',prepare);
 setInterval(()=>{tools.hidden=window.pixelIntroActive||window.pixelPwaState!=='title'||(!supported&&install.hidden);},200);
 document.addEventListener('contextmenu',e=>{if(e.target.closest('canvas,#pixel-intro,#pwa-tools'))e.preventDefault();});
})();
