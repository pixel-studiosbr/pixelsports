
const art=["./assets/images/002-99160f4af2.webp", "./assets/images/003-22c91f1448.webp", "./assets/images/004-e145e40561.webp", "./assets/images/005-b1ea1aed1a.webp", "./assets/images/006-17adc6a3c9.webp", "./assets/images/007-b29cca58ca.webp", "./assets/images/008-766b80a912.webp", "./assets/images/009-6f844d75c3.webp", "./assets/images/010-c7be9950b0.webp", "./assets/images/011-182521beba.webp", "./assets/images/012-9e13ed863d.webp", "./assets/images/013-a1a10f3a92.webp", "./assets/images/014-0994f03c37.webp", "./assets/images/015-80faaa346f.webp", "./assets/images/016-749d7ab04c.webp", "./assets/images/017-529e11912f.webp", "./assets/images/018-3c8d18802e.webp", "./assets/images/019-b3acb79624.webp", "./assets/images/020-90248f8a03.webp", "./assets/images/021-61168a4ed2.webp", "./assets/images/022-c73f1f2e93.webp", "./assets/images/023-ea651534cd.webp", "./assets/images/024-61e70679bc.webp", "./assets/images/025-a8da6456d4.webp"].map(src=>{let i=new Image;i.src=src;return i})
let stick4=null
const touch=window.phone12=(()=>{
 const ua=navigator.userAgent
 const phone=/iPhone|iPod|Windows Phone|IEMobile|Opera Mini/i.test(ua)||(/Android/i.test(ua)&&/Mobile/i.test(ua))||navigator.userAgentData?.mobile===true&&!/iPad|Tablet|Windows NT|Macintosh|CrOS/i.test(ua)
 return !!phone&&(navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches)
})()
const sync12=(()=>{
 if(!touch)return ()=>{}
 const root=document.createElement('div')
 root.id='mobile12';root.hidden=true
 root.innerHTML='<div id="pad"><div id="stick"></div></div><div id="actions"></div>'
 document.body.append(root)
 const pad=root.firstChild,stick=pad.firstChild,actions=root.lastChild,buttons12={}
 function move(e){
  let r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
  let m=Math.max(r.width*.31,Math.hypot(x,y))
  stick4={x:50*x/m,y:50*y/m,id:e.pointerId}
  stick.style.transform='translate('+x/m*r.width*.30+'px,'+y/m*r.width*.30+'px)'
 }
 function center(){stick4=null;stick.style.transform=''}
 pad.onpointerdown=e=>{e.preventDefault();if(stick4)return;pad.setPointerCapture(e.pointerId);move(e)}
 pad.onpointermove=e=>{if(stick4?.id===e.pointerId)move(e)}
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(stick4?.id===e.pointerId)center()}
 for(const k of ['e','v','c','f','q','z','x']){
  const el=buttons12[k]=document.createElement('button');el.id=k+'12';el.type='button'
  if(k==='x')el.className='primary12'
  if(k==='z')el.className='alt12'
  actions.append(el)
  el.onpointerdown=e=>{
   e.preventDefault();if(Object.values(held).includes(k)||paused||state!=='game')return
   wake();el.setPointerCapture(e.pointerId);held[e.pointerId]=k;el.classList.add('on');press(k)
  }
  function end(e,cancel){
   if(held[e.pointerId]!==k)return
   delete held[e.pointerId];el.classList.remove('on')
   if(cancel){if(mode===0)dodge27.cancel();if(next20?.k===k)next20=null;if(k===hold9){hold9=null;force9=0}if(k==='z')charge=-1}
   else release(k)
  }
  el.onpointerup=e=>end(e,false)
  el.onlostpointercapture=el.onpointercancel=e=>end(e,true)
 }
 function clear(){
  center();held={};hold9=null;force9=0;charge=-1
  for(const el of Object.values(buttons12))el.classList.remove('on')
 }
 window.addEventListener('blur',()=>{if(!root.hidden)clear()})
 window.addEventListener('orientationchange',()=>{if(!root.hidden)clear()})
 let prev=''
 return ()=>{
  let show=state==='game'&&!paused
  if(show===root.hidden){root.hidden=!show;document.body.classList.toggle('play12',show);clear();prev=''}
  if(!show)return
  let tennis=mode===1,basket=mode===2,att=owner===active,rep=delay>1.15&&show9
  let key=[mode,spin9,att,flight?.kind,ready,team,rep,hits,power9>=100].join('|')
  if(key===prev)return
  prev=key;actions.classList.toggle('ten12',tennis)
  let labels={f:'Andar',e:power9>=100?'POWER!':'Power',q:tennis?'':'Trocar',
   c:tennis?'Deslizar':basket?(att?'Drible':'Pular'):'Bloqueio',
   v:tennis?['Normal','Topspin','Slice','Lob'][spin9]:basket?'Finalizar':'Mergulho',
   z:rep?'Pular vídeo':tennis?'Rebater':basket?'Arremesso':hits===2&&assist?'Cortar':hits?'Levantar':'Receber',
   x:tennis?'Cortar':basket?(team?'Roubar':'Passar'):ready?'Sacar':'Cortar'}
  if(mode===0)labels={f:'',e:power9>=100?'POWER!':'Power',q:att?'':'Trocar',c:'Esquiva',v:att?'Alvo':'',z:att?'Lançar':'Pegar',x:att?'Passe':''}
  for(let k in labels){
   let el=buttons12[k];el.hidden=!labels[k];el.textContent=labels[k]
   el.disabled=mode===0?(att&&k==='c'||!att&&k==='e'||k==='e'&&power9<100):!rep&&basket&&!att&&!(assist&&!team&&flight?.kind==='pass')&&['z','v'].includes(k)||!rep&&mode===3&&ready&&['c','v','q'].includes(k)
   el.style.opacity=el.disabled?'.55':'1'
  }
 }
})()
var cast='Ayla Ônix Rubi Falcão Rin Lira Kael Téo Aria Talis Zandra Liora Archie Millie Ginga Canto Bruma Redemoinho Argila Asa Avesso Estio Marulho Cubinho'.split(' '),lineup=[]
const g=c.getContext('2d'),ink='#101539',gold='#ffe354',cyan='#53f8ff',pink='#ff5478',white='#fff',sports=['QUEIMADA','TÊNIS','BASQUETE','VÔLEI'],colors=['#16d388','#38caff','#ff773f','#ef549f'],shade=['#067566','#2252ba','#b72a47','#7e2ab6'],heroes=[14,0,11,21]
let state='loading',mode=0,hero=14,rival=0,t=0,last=0,buttons=[],keys={},held={},sound=true,ac,frame,paused=false,points,b,ps,delay,winner,serve,clock,rally
const clamp=(x,a,b)=>Math.min(b,Math.max(x,a)),rand=(a,b)=>a+Math.random()*(b-a)
let bgmStep=3,startCount=0,lastActorByTeam=[14,0]
try{const sa=JSON.parse(localStorage.getItem('pixel.sports.audio11')||'null');if(sa){if(typeof sa.sound==='boolean')sound=sa.sound;if(Number.isInteger(sa.bgmStep)&&sa.bgmStep>=0&&sa.bgmStep<=3)bgmStep=sa.bgmStep}}catch{}
function saveAudio11(){try{localStorage.setItem('pixel.sports.audio11',JSON.stringify({sound,bgmStep}))}catch{}}
const sportsAudio=(()=>{
 const vol=[88,92,68],bus=[],last=new Map(),voices=new Set();
 let ctx=null,master=null,noise=null,curScene='menu',curSport=0,matchPaused=false;
 const midi=m=>440*2**((m-69)/12),rnd=Math.random;
 const bgmGain=()=>!sound||!bgmStep?0:[0,.38,.68,1][bgmStep];
 function dataUriToBlobUrl(uri){return uri}
 function decodeAsset(url,ok,fail){fetch(url).then(r=>{if(!r.ok)throw Error('Audio '+r.status);return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(ok).catch(fail)}
 const WHISTLE_START_DATA='./assets/audio/026-06280dad2c.mp3',WHISTLE_END_DATA='./assets/audio/027-f05e996d65.mp3';
 const COUNT_VOICE_DATA='./assets/audio/028-2621e2f399.mp3';
 const CHAMP_CHEER_DATA='./assets/audio/029-a9f8648531.mp3';
 const FOOT_STEP_DATA='./assets/audio/030-4318717a82.mp3';
 const MENU_BGM_DATA='./assets/audio/031-39510832f7.mp3';
 const BOARD_BGM_33=["./assets/audio/032-a5ce4dc97c.mp3","./assets/audio/033-b5c69768dc.mp3","./assets/audio/034-305e381cb4.mp3","./assets/audio/035-2aa0880369.mp3","./assets/audio/036-69f9624382.mp3","./assets/audio/037-96297cb2c0.mp3","./assets/audio/038-87a1aedd53.mp3","./assets/audio/039-cf6636faa1.mp3","./assets/audio/040-7dbb91fc14.mp3"];
 const FEMALE_VOICES_33={1:"./assets/audio/041-42365c79c8.mp3",3:"./assets/audio/042-d3f03ee9fe.mp3",6:"./assets/audio/043-2e603e6a34.mp3",7:"./assets/audio/044-68a7fd06ce.mp3",9:"./assets/audio/045-eef8304cf3.mp3",12:"./assets/audio/046-a041a24d2c.mp3",14:"./assets/audio/047-0a200397fa.mp3",17:"./assets/audio/048-e682c92d01.mp3",20:"./assets/audio/049-eac589e39d.mp3",22:"./assets/audio/050-2f4ae7d68f.mp3",23:"./assets/audio/051-9463b3805c.mp3",0:"./assets/audio/052-ea0a251d54.mp3",2:"./assets/audio/053-77f9c751de.mp3",4:"./assets/audio/054-a8045b0841.mp3",5:"./assets/audio/055-3a5fc11c0d.mp3",8:"./assets/audio/056-7561ded388.mp3",10:"./assets/audio/057-bad68df070.mp3",11:"./assets/audio/058-c1b3d9689f.mp3",13:"./assets/audio/059-ca9ecb96c8.mp3",15:"./assets/audio/060-569dd4df11.mp3",16:"./assets/audio/061-b1cac80333.mp3",18:"./assets/audio/062-3f24b69e97.mp3",19:"./assets/audio/063-c91df9ae4b.mp3",21:"./assets/audio/064-dc0e20a937.mp3"};
 const CHEER_VOICES_33={0:["./assets/audio/065-da1e5c8770.mp3",[[0.035,0.79],[0.79,1.66]]],1:["./assets/audio/066-1fb8708c6a.mp3",[[0.035,0.9],[0.9,1.91],[1.91,3.19]]],2:["./assets/audio/067-89cc83def3.mp3",[[0.035,0.94],[0.94,2.02]]],3:["./assets/audio/068-a29c541b42.mp3",[[0.035,1.29],[1.29,1.71]]],4:["./assets/audio/069-0f1adb2de1.mp3",[[0.055,1.13],[1.13,2.15]]],5:["./assets/audio/070-2901695b96.mp3",[[0.035,0.96],[0.96,1.64]]],6:["./assets/audio/071-13ba4c91e1.mp3",[[0.095,0.87],[0.87,2.68]]],7:["./assets/audio/072-e6f6f5e838.mp3",[[0.155,0.83],[0.83,1.24],[1.24,3.26]]],8:["./assets/audio/073-c477afc7cb.mp3",[[0.105,0.91],[0.91,1.89]]],9:["./assets/audio/074-6ef7adbda4.mp3",[[0.055,0.82],[0.82,1.69]]],10:["./assets/audio/075-461fb02a9a.mp3",[[0.075,1.14],[1.14,2.08]]],11:["./assets/audio/076-73406cbd8a.mp3",[[0.005,0.77],[0.77,1.71]]],12:["./assets/audio/077-85459916d1.mp3",[[0.055,1.26],[1.26,1.97]]],13:["./assets/audio/078-deb538b461.mp3",[[0.015,0.97],[0.97,1.72]]],14:["./assets/audio/079-183a504b5e.mp3",[[0.065,1.01],[1.01,1.93]]],15:["./assets/audio/080-6ad0fbe317.mp3",[[0.065,1.82],[1.82,2.71]]],16:["./assets/audio/081-df3bf807cf.mp3",[[0.035,1.05],[1.05,1.7]]],17:["./assets/audio/082-dd98cf0638.mp3",[[0.055,0.93],[0.93,1.77]]],18:["./assets/audio/083-5a0f23cb1c.mp3",[[0.025,0.99],[0.99,1.65]]],19:["./assets/audio/084-d9f52bd6eb.mp3",[[0.025,0.94],[0.94,1.64]]],20:["./assets/audio/085-33cbb306fc.mp3",[[0.025,0.76],[0.76,1.67]]],21:["./assets/audio/086-b5328b84c6.mp3",[[0.045,0.82],[0.82,1.75]]],22:["./assets/audio/087-44d76abb4e.mp3",[[0.095,1.03],[1.03,1.69]]],23:["./assets/audio/088-d2da8ff1c0.mp3",[[0.075,1.05],[1.05,1.79]]]};
 const CHAR_PITCH_33={1:1.16,3:1.14,6:1.18,7:1.22,9:1.16,12:1.22,14:1.15,17:1.14,20:1.18,22:1.10,23:1.24};
 let whistleBuf=[null,null],countVoiceBuf=null,countVoiceSrc=null,champCheerBuf=null,champCheerSrc=null,whistleLoading=false;
 let footClips=[],footLoading=false;
 const charVoiceCache=new Map(),charBufCache=new Map(),cheerBufCache=new Map(),cheerLastVar=new Map();
 let curCharVoice=null,charSrc=null,cheerActive=false,cheerSrc=null;
 let menuBgm=null;
 function getMenuBgm(){if(!menuBgm){menuBgm=new Audio();menuBgm.loop=true;menuBgm.preload='auto';menuBgm.src=dataUriToBlobUrl(MENU_BGM_DATA)}return menuBgm}
 const boardBgmCache=new Map(),sportPools=[[5,0,2],[3,4,8],[6,7,5],[1,2,0]],sportTurn=[0,0,0,0];
 let curMatchBgm=null,curTrackId=-1,matchFadeRaf=0;
 function wake(prepare=false){
  if(document.hidden)return;
  try{
   if(!ctx||ctx.state==='closed'){
    ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
    ac=ctx;
    master=ctx.createWaveShaper();
    const curve=new Float32Array(2049);
    for(let i=0;i<curve.length;i++){const x=(i-1024)/1024;curve[i]=.92*Math.tanh(1.15*x)}
    master.curve=curve;master.oversample='none';
    const high=ctx.createBiquadFilter();high.type='highpass';high.frequency.value=45;high.connect(master);master.connect(ctx.destination);
    bus.length=0;for(let i=0;i<3;i++){const g=ctx.createGain();g.gain.value=!sound?0:(vol[i]/100)**1.4;g.connect(high);bus.push(g)}
    noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*1.0),ctx.sampleRate);
    const raw=noise.getChannelData(0);for(let i=0;i<raw.length;i++)raw[i]=2*rnd()-1;
    loadFoot33();loadWhistles33();sync()
   }
   if(!prepare&&ctx.state!=='running')ctx.resume().then(()=>ensureBgm()).catch(()=>{});
   if(!prepare)ensureBgm()
  }catch{}
 }
 function duckFactor(){return (curCharVoice&&!curCharVoice.paused)||cheerActive||champCheerSrc?.58:1}
 function sync(){
  if(master&&ctx)bus.forEach((g,i)=>g.gain.setTargetAtTime(!sound?0:(vol[i]/100)**1.4,ctx.currentTime,.01));
  if(!sound){stopCountVoice33();stopChampCheer33();stopChar33();stopCheer33()}
  const mv=bgmGain()*.58*duckFactor();
  if(menuBgm){
   menuBgm.volume=mv;
   if((!mv||curScene!=='menu'||document.hidden)&&!menuBgm.paused)menuBgm.pause();
   else if(mv&&curScene==='menu'&&!document.hidden&&menuBgm.paused&&ctx?.state==='running')menuBgm.play().catch(()=>{})
  }else if(mv&&curScene==='menu'&&!document.hidden&&ctx?.state==='running'){
   const mb=getMenuBgm();mb.volume=mv;mb.play().catch(()=>{})
  }
  if(curMatchBgm&&!matchFadeRaf){
   const gv=bgmGain()*.68*duckFactor();
   curMatchBgm.volume=gv;
   if((!gv||curScene!=='match'||matchPaused||document.hidden)&&!curMatchBgm.paused)curMatchBgm.pause();
   else if(gv&&curScene==='match'&&!matchPaused&&!document.hidden&&curMatchBgm.paused)curMatchBgm.play().catch(()=>{})
  }
 }
 function ensureBgm(){
  const bg=bgmGain();if(!bg||document.hidden)return;
  if(curScene==='menu'){const mb=getMenuBgm();mb.volume=bg*.58*duckFactor();if(mb.paused)mb.play().catch(()=>{})}
  else if(curScene==='match'&&!matchPaused&&curMatchBgm?.paused){curMatchBgm.volume=bg*.68*duckFactor();curMatchBgm.play().catch(()=>{})}
 }
 function stopMatch(fadeMs=260){
  if(matchFadeRaf){cancelAnimationFrame(matchFadeRaf);matchFadeRaf=0}
  const au=curMatchBgm;if(!au)return;
  if(fadeMs>0&&!au.paused){
   const v0=au.volume,t0=performance.now();
   function fade(now){
    const p=Math.max(0,Math.min(1,(now-t0)/fadeMs));au.volume=Math.max(0,v0*(1-p));
    if(p<1&&!au.paused&&curMatchBgm===au)matchFadeRaf=requestAnimationFrame(fade);
    else{matchFadeRaf=0;au.pause();try{au.currentTime=0}catch{}}
   }
   matchFadeRaf=requestAnimationFrame(fade)
  }else{au.pause();try{au.currentTime=0}catch{}}
 }
 function scene(kind,sport=mode){
  curScene=kind;curSport=sport;
  if(kind==='menu'){
   matchPaused=false;stopMatch(220);sync();
   if(bgmGain()&&!document.hidden&&ctx?.state==='running'){const mb=getMenuBgm();if(mb.paused)mb.play().catch(()=>{})}
   return
  }
  matchPaused=false;
  if(menuBgm&&!menuBgm.paused){menuBgm.pause();try{menuBgm.currentTime=0}catch{}}
  if(matchFadeRaf){cancelAnimationFrame(matchFadeRaf);matchFadeRaf=0}
  const pool=sportPools[sport]||sportPools[0],id=pool[(sportTurn[sport]++)%pool.length];
  if(curMatchBgm&&curTrackId!==id){curMatchBgm.pause();try{curMatchBgm.currentTime=0}catch{}}
  curTrackId=id;
  let au=boardBgmCache.get(id);
  if(!au){au=new Audio();au.loop=true;au.preload='auto';au.src=dataUriToBlobUrl(BOARD_BGM_33[id]);boardBgmCache.set(id,au)}
  try{au.currentTime=0}catch{}
  curMatchBgm=au;
  const target=bgmGain()*.68*duckFactor();
  if(!target||document.hidden)return;
  au.volume=0;
  au.play().then(()=>{
   const t0=performance.now();
   function fadeIn(now){if(curMatchBgm!==au||curScene!=='match'||matchPaused||matchFadeRaf)return;const p=Math.max(0,Math.min(1,(now-t0)/380));au.volume=bgmGain()*.68*duckFactor()*p;if(p<1)requestAnimationFrame(fadeIn)}
   requestAnimationFrame(fadeIn)
  }).catch(()=>{})
 }
 function pauseBgm(p){matchPaused=!!p;sync()}
 function play(src,tail,len,amp,delay,ch,attack){
  const at=ctx.currentTime+delay,g=ctx.createGain(),v=g.gain;
  v.setValueAtTime(0,at);v.linearRampToValueAtTime(amp,at+Math.min(len*.38,attack));v.exponentialRampToValueAtTime(.0001,at+len);
  tail.connect(g);g.connect(bus[ch]);voices.add(src);
  src.onended=()=>{voices.delete(src);src.disconnect();tail.disconnect();g.disconnect()};
  src.start(at);src.stop(at+len+.01)
 }
 function off(ch){return !master||!vol[ch]||!sound||document.hidden||voices.size>=48}
 function note(h,len=.22,amp=.16,delay=0,shape='sine',to=0,ch=1,attack=.003){
  wake();if(off(ch))return;
  const o=ctx.createOscillator(),at=ctx.currentTime+delay;o.type=shape;o.frequency.setValueAtTime(h,at);
  if(to)o.frequency.exponentialRampToValueAtTime(to,at+len*.68);
  play(o,o,len,amp,delay,ch,attack)
 }
 function air(h,len,amp,delay=0,q=.8,ch=1,to=h,rise=.003){
  wake();if(off(ch))return;
  const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),at=ctx.currentTime+delay;
  n.buffer=noise;n.loop=true;n.playbackRate.value=.93+.14*rnd();
  f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(h,at);f.frequency.exponentialRampToValueAtTime(to,at+len);
  n.connect(f);play(n,f,len,amp,delay,ch,rise)
 }
 function bell(m,delay=0,amp=.16,dur=.45,ch=1){const h=midi(m);note(h,dur,amp,delay,'sine',0,ch);note(h*2,dur*.38,amp*.22,delay,'sine',0,ch)}
 function gate(name,gap){
  wake();if(!master||!sound||document.hidden)return false;
  if(ctx.currentTime-(last.get(name)??-1)<gap)return false;
  last.set(name,ctx.currentTime);return true
 }
 function ui(kind='tap'){
  if(!gate('ui',.034))return;
  if(kind==='back'){note(midi(71),.055,.095,0,'sine',0,0);note(midi(64),.09,.10,.035,'sine',0,0);return}
  if(kind==='ok'){note(midi(72),.07,.11,0,'triangle',0,0);note(midi(79),.14,.12,.045,'sine',0,0);return}
  if(kind==='pick'){note(midi(74),.06,.095,0,'triangle',0,0);note(midi(81),.09,.10,.03,'sine',0,0);return}
  note(midi(76),.05,.09,0,'triangle',midi(79),0)
 }
 function thump(v=1,d=0){note(150,.14,.22*v,d,'sine',48);air(380,.06,.08*v,d,.8,1,140)}
 function sparkle(d=0,v=1){note(midi(84),.11,.095*v,d,'sine',0,1);note(midi(91),.18,.085*v,d+.04,'sine',0,1)}
 function bounce(v=1,d=0){const h=420+60*rnd();note(h,.055,.14*v,d,'triangle',190);note(155,.06,.10*v,d,'sine',75);air(1600,.028,.09*v,d,1.4,1,700)}
 function strike(v=1){thump(.85*v);air(1800,.06,.10*v,0,.9,1,550);bounce(.65*v,.012)}
 function prize(){bell(72,0,.13,.22);bell(76,.08,.13,.22);bell(79,.16,.14,.26);bell(84,.25,.17,.52)}
 function guard(){note(midi(76),.06,.12,0,'triangle',0,1);bell(88,.03,.13,.26)}
 function power(i=0){const h=260+(i%6)*15;note(h,.28,.14,0,'triangle',h*2.1);air(800,.22,.08,0,1.0,1,2600,.04);bell(76+(i%5),.10,.12,.28);bell(83+(i%5),.18,.13,.35)}
 function fan(win,final=false){
  if(win){
   const mel=final?[[72,.11],[76,.11],[79,.11],[84,.18],[79,.12],[84,.12],[88,.14],[91,.22],[88,.12],[91,.80]]:[[79,.11],[84,.11],[88,.14],[91,.22],[88,.12],[91,.75]];
   const bas=final?[[48,.22],[55,.22],[60,.28],[55,.22],[64,.22],[60,.80]]:[[60,.22],[67,.14],[64,.22],[67,.12],[60,.75]];
   let t0=0;for(const [m,d] of mel){bell(m,t0,.14,d*1.15);t0+=d}
   let tb=0;for(const [m,d] of bas){note(midi(m),d*1.1,.085,tb,'triangle');tb+=d}
   note(midi(64),.75,.065,t0-.75,'triangle');note(midi(67),.75,.065,t0-.75,'triangle');return
  }
  const sad=[[67,.22,0],[66,.22,0],[65,.22,0],[64,.68,60]],sbas=[[48,.22,0],[47,.22,0],[46,.22,0],[48,.68,43]];
  let t0=0;for(const [m,d,to] of sad){note(midi(m),d,.12,t0,'triangle',to?midi(to):0);note(midi(m+12),d*.85,.045,t0,'sine',to?midi(to+12):0);t0+=d+.02}
  let tb=0;for(const [m,d,to] of sbas){note(midi(m),d,.10,tb,'sine',to?midi(to):0);tb+=d+.02}
 }
 function loadWhistles33(){
  if(whistleLoading||!ctx)return;whistleLoading=true;
  [WHISTLE_START_DATA,WHISTLE_END_DATA,COUNT_VOICE_DATA,CHAMP_CHEER_DATA].forEach((data,idx)=>{
   try{
    decodeAsset(data,buf=>{if(idx<2)whistleBuf[idx]=buf;else if(idx===2)countVoiceBuf=buf;else champCheerBuf=buf},()=>{});
   }catch{}
  })
 }
 function stopCountVoice33(){if(countVoiceSrc){try{countVoiceSrc.stop()}catch{}countVoiceSrc=null}}
 function stopChampCheer33(){if(champCheerSrc){try{champCheerSrc.stop()}catch{}champCheerSrc=null;sync()}}
 function champCheer(amp=.80){
  wake();if(!ctx||!bus[1]||!sound)return false;
  if(!whistleLoading)loadWhistles33();
  if(!champCheerBuf)return false;
  stopChampCheer33();
  const src=ctx.createBufferSource(),g=ctx.createGain();
  src.buffer=champCheerBuf;g.gain.setValueAtTime(amp,ctx.currentTime);
  src.connect(g);g.connect(bus[1]);src.onended=()=>{if(champCheerSrc===src){champCheerSrc=null;sync()}};
  champCheerSrc=src;sync();src.start();return true
 }
 function countStart(){
  wake();if(!ctx||!bus[1]||!sound)return false;
  if(!whistleLoading)loadWhistles33();
  if(!countVoiceBuf){bell(72,0,.14,.2);return false}
  stopCountVoice33();
  const src=ctx.createBufferSource(),g=ctx.createGain();
  src.buffer=countVoiceBuf;g.gain.setValueAtTime(.96,ctx.currentTime);
  src.connect(g);g.connect(bus[1]);src.onended=()=>{if(countVoiceSrc===src)countVoiceSrc=null};
  countVoiceSrc=src;src.start();return true
 }
 function countTick(go=false){
  if(go){whistle(0);return}
  if(!countVoiceBuf)bell(72,0,.13,.18)
 }
 function whistle(idx=0){
  wake();if(!ctx||!bus[1]||!sound)return false;
  if(!whistleLoading)loadWhistles33();
  const buf=whistleBuf[idx];
  if(buf){
   const src=ctx.createBufferSource(),g=ctx.createGain();
   src.buffer=buf;g.gain.setValueAtTime(.84,ctx.currentTime);
   src.connect(g);g.connect(bus[1]);src.start();return true
  }
  note(2750,idx?.42:.22,.16,0,'sine',2480);note(2920,idx?.42:.22,.12,.01,'triangle',2620);return true
 }
 function loadFoot33(){
  if(footLoading||!ctx)return;footLoading=true;
  try{
   decodeAsset(FOOT_STEP_DATA,buf=>{
    const sr=buf.sampleRate,ch=buf.getChannelData(0),len=ch.length;
    const win=Math.floor(sr*.16),pad=Math.floor(sr*.008),gap=Math.floor(sr*.22);
    let maxA=0;for(let i=0;i<len;i++){const v=Math.abs(ch[i]);if(v>maxA)maxA=v}
    const thr=maxA*.16,clips=[];
    for(let i=0;i<len&&clips.length<2;i++){
     if(Math.abs(ch[i])>=thr){
      const s=Math.max(0,i-pad),e=Math.min(len,s+win),nLen=e-s;
      const out=ctx.createBuffer(buf.numberOfChannels,nLen,sr);
      for(let c=0;c<buf.numberOfChannels;c++){
       const src=buf.getChannelData(c),dst=out.getChannelData(c),fade=Math.floor(sr*.014);
       for(let j=0;j<nLen;j++){let v=src[s+j];if(j>nLen-fade)v*=(nLen-j)/fade;dst[j]=v}
      }
      clips.push(out);i+=gap
     }
    }
    footClips=clips
   },()=>{});
  }catch{}
 }
 function step(n=0,wood=false,side=0,fast=false){
  if(!gate('step',.085))return;
  const p=(side?1.06:.95)*(1+rnd()*.05)*(fast?1.06:1),v=(n===23?.65:[18,22].includes(n)?1.18:1)*(fast?1.08:1)*.72;
  if(!footLoading)loadFoot33();
  if(footClips.length&&bus[2]){
   const clip=footClips[side%footClips.length],src=ctx.createBufferSource(),g=ctx.createGain();
   src.buffer=clip;src.playbackRate.value=p*(wood?1.12:1);
   g.gain.setValueAtTime(Math.min(1.3,v),ctx.currentTime);
   src.connect(g);g.connect(bus[2]);src.start();return
  }
  note(135*p,.05,.08*v,0,'sine',62,2);air(920*p,.045,.05*v,0,.9,2,440)
 }
 function fx(name,n=1){
  if(!gate('fx_'+name,name==='meteor'?.22:.055))return;
  switch(name){
   case 'dodge':sparkle();break;
   case 'grab':note(440,.06,.12,0,'triangle',680);note(midi(84),.10,.09,.04,'sine',0,1);break;
   case 'meteor':thump(.95);air(280,.32,.17,0,.9,2,75);note(110,.28,.15,0,'sine',42,2);break;
   case 'push':air(520,.12,.14,0,.9,1,1350,.02);thump(.72,.03);break;
   case 'jump':note(280,.16,.13,0,'triangle',660);break;
   case 'hit':thump(.9);note(190,.12,.14,0,'triangle',60);air(1400,.06,.10,0,1.0,1,400);break;
   default:bounce(.6)
  }
 }
 function stopChar33(){if(charSrc){try{charSrc.stop()}catch{}charSrc=null}if(curCharVoice&&!curCharVoice.paused){curCharVoice.pause();try{curCharVoice.currentTime=0}catch{}}curCharVoice=null}
 function stopCheer33(){if(cheerSrc){try{cheerSrc.stop()}catch{}cheerSrc=null}cheerActive=false}
 function playCharBuf33(n,buf){
  if(!ctx||!bus[0]||!sound||document.hidden)return;
  stopCheer33();stopChar33();
  const rate=CHAR_PITCH_33[n]||1,src=ctx.createBufferSource(),g=ctx.createGain(),t0=ctx.currentTime,playDur=Math.max(.08,buf.duration/rate);
  src.buffer=buf;src.playbackRate.value=rate;
  g.gain.setValueAtTime(.001,t0);g.gain.linearRampToValueAtTime(.88,t0+.015);g.gain.setValueAtTime(.88,t0+Math.max(.02,playDur-.03));g.gain.linearRampToValueAtTime(.001,t0+playDur);
  src.connect(g);g.connect(bus[0]);
  cheerActive=true;sync();
  src.onended=()=>{if(charSrc===src){charSrc=null;cheerActive=false;sync()}};
  charSrc=src;src.start(t0)
 }
 function charVoice(n){
  const src=FEMALE_VOICES_33[n];if(!src||!sound||document.hidden)return;
  stopCheer33();stopChar33();wake();
  if(ctx&&bus[0]&&ctx.state==='running'){
   const cached=charBufCache.get(n);
   if(cached){if(cached!=='loading')playCharBuf33(n,cached);return}
   charBufCache.set(n,'loading');
   try{
    decodeAsset(src,buf=>{charBufCache.set(n,buf);playCharBuf33(n,buf)},()=>{charBufCache.delete(n)});
    return
   }catch{charBufCache.delete(n)}
  }
  let au=charVoiceCache.get(n);
  if(!au){au=new Audio();au.preload='auto';au.src=dataUriToBlobUrl(src);au.addEventListener('ended',sync);charVoiceCache.set(n,au)}
  curCharVoice=au;au.volume=.85;
  if('preservesPitch'in au)au.preservesPitch=false;
  if('mozPreservesPitch'in au)au.mozPreservesPitch=false;
  if('webkitPreservesPitch'in au)au.webkitPreservesPitch=false;
  au.playbackRate=CHAR_PITCH_33[n]||1;
  try{au.currentTime=0}catch{}
  au.play().then(sync).catch(()=>{})
 }
 function playCheerBuf33(n,buf,segs){
  if(!ctx||!bus[0]||!sound||document.hidden)return;
  const prev=cheerLastVar.get(n)??-1,all=segs.map((_,i)=>i);
  const choices=all.length>1?all.filter(i=>i!==prev):all;
  const idx=choices[Math.floor(Math.random()*choices.length)];
  cheerLastVar.set(n,idx);
  const [s0,s1]=segs[idx],dur=Math.max(.08,s1-s0),rate=CHAR_PITCH_33[n]||1;
  stopCheer33();stopChar33();
  const src=ctx.createBufferSource(),g=ctx.createGain(),t0=ctx.currentTime,playDur=dur/rate;
  src.buffer=buf;src.playbackRate.value=rate;
  g.gain.setValueAtTime(.001,t0);g.gain.linearRampToValueAtTime(.88,t0+.015);g.gain.setValueAtTime(.88,t0+Math.max(.02,playDur-.03));g.gain.linearRampToValueAtTime(.001,t0+playDur);
  src.connect(g);g.connect(bus[0]);
  cheerActive=true;sync();
  src.onended=()=>{if(cheerSrc===src){cheerSrc=null;cheerActive=false;sync()}};
  cheerSrc=src;src.start(t0,s0,dur)
 }
 function cheerVoice(n){
  const item=CHEER_VOICES_33[n];if(!item||!sound||document.hidden)return;
  wake();if(!ctx||!bus[0])return;
  const cached=cheerBufCache.get(n);
  if(cached){if(cached!=='loading')playCheerBuf33(n,cached,item[1]);return}
  cheerBufCache.set(n,'loading');
  try{
   decodeAsset(item[0],buf=>{cheerBufCache.set(n,buf);playCheerBuf33(n,buf,item[1])},()=>{cheerBufCache.delete(n)});
  }catch{cheerBufCache.delete(n)}
 }
 function toggleSound(){wake();sound=!sound;saveAudio11();sync();if(sound)ui('ok')}
 function cycleBgm(){wake();bgmStep=(bgmStep+3)%4;saveAudio11();sync();ui('pick')}
 function bgmLabel(){return ['Desligada','40%','70%','100%'][bgmStep]}
 for(const ev of ['pointerdown','touchend','keydown'])document.addEventListener(ev,()=>{wake()},{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(menuBgm&&!menuBgm.paused)menuBgm.pause();if(curMatchBgm&&!curMatchBgm.paused)curMatchBgm.pause();if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})}else{wake();sync()}});
 return {wake,sync,scene,pauseBgm,stopMatch,ui,thump,sparkle,bounce,strike,prize,guard,power,fan,whistle,countStart,countTick,countStop:stopCountVoice33,champCheer,champStop:stopChampCheer33,step,fx,charVoice,cheerVoice,note,toggleSound,cycleBgm,bgmLabel,isSound:()=>sound}
})();
window.sportsAudio=sportsAudio
function beep(f=540,d=.09,end=f*1.55){sportsAudio.note(f,d,.14,0,'triangle',end)}
function wake(){sportsAudio.wake()}
function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function oval(x,y,w,h,col){g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=col;g.fill()}
function line(x,y,X,Y,col,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=w;g.stroke()}
function poly(a,col){g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();g.fillStyle=col;g.fill()}
function txt(s,x,y,size,col=white,border=0,max=950){g.textAlign='center';g.textBaseline='middle';g.font=size+'px pixel,monospace';g.lineJoin='round';if(border){g.lineWidth=border;g.strokeStyle=ink;g.strokeText(s,x,y,max)}g.fillStyle=col;g.fillText(s,x,y,max)}
function box(x,y,w,h,col,edge=ink){rect(x-3,y-3,w+6,h+10,ink);rect(x-2,y-2,w+4,h+4,edge);rect(x,y,w,h,col);rect(x,y,w,3,'#ffffff46')}
function btn(x,y,w,h,s,fn,col='#273572',sz=18,key){box(x,y,w,h,col,white);txt(s,x+w/2,y+h/2+1,sz,col===gold?ink:white,0,w-10);buttons.push({x,y,w,h,fn,key})}
function actor(ctx,id,f,x,y,h,dir=1,tilt=0){if(fxOn&&f===0)return life11.idle(ctx,id,x,y,h,dir,tilt);let size=h*(id===23?1.9:1.30);ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(dir,1);ctx.drawImage(art[id],256*f,0,256,256,-size*.5,-size*.943,size,size);ctx.restore()}
const atlas=["./assets/images/089-69229de93e.webp", "./assets/images/090-f6eb1ef1cc.webp", "./assets/images/091-f04d517468.webp", "./assets/images/092-bbfb5cd672.webp", "./assets/images/093-e0c19079a7.webp", "./assets/images/094-c15abfe7e8.webp", "./assets/images/095-99da2febb9.webp", "./assets/images/096-02c8bc7c9c.webp", "./assets/images/097-b0fb736647.webp", "./assets/images/098-25b002dc8b.webp", "./assets/images/099-d296adb1b2.webp", "./assets/images/100-bcecc30315.webp", "./assets/images/101-ea6a75dd67.webp", "./assets/images/102-dac8d8c488.webp", "./assets/images/103-f8a8a8b8e2.webp", "./assets/images/104-f7efaf85d2.webp", "./assets/images/105-d5088dd360.webp", "./assets/images/106-546b3dcada.webp", "./assets/images/107-6d5b123397.webp", "./assets/images/108-0dbacdb418.webp", "./assets/images/109-c8be7b1934.webp", "./assets/images/110-59b806f5de.webp", "./assets/images/111-dc32dccc3d.webp", "./assets/images/112-87f7d28a73.webp"].map(src=>{const im=new Image();im.src=src;return im})
let previewRun=true,previewDir=0,previewTime=0
function stride(ctx,id,dir,phase,fast,x,y,h,lean=0){
 const row=[0,2,1,2,0,3,4,3][dir]+(fast?5:0),col=Math.floor(phase*16)&15
 const size=h*(id===23?1.87:1.299),flip=dir>=3&&dir<=5?-1:1
 ctx.save();ctx.translate(x,y);ctx.scale(flip,1);ctx.rotate(lean)
 ctx.imageSmoothingEnabled=true
 ctx.drawImage(atlas[id],128*col,128*row,128,128,-size*.5,-size*.942,size,size)
 ctx.restore()
}
function travelPose(p,dt){
 const vx=mode===1?(p.x-p.px)*.602:p.x-p.px,vy=mode===1?(p.y-p.py)*.91:p.y-p.py,step=Math.hypot(vx,vy)
 if(dt<=0)return
 const speed=step/dt
 if(speed<6){p.run=false;p.gaitSpeed=0;p.gaitFast=false;return}
 let a=Math.atan2(vy,vx)*4/Math.PI
 if(!p.run||Math.abs((a-p.view+12)%8-4)>.61)p.view=(Math.round(a)+8)%8
 p.run=true;p.gaitSpeed=speed
 p.gaitFast=speed>(p.gaitFast?112:135)
 let H=mode===1?tennisH5(p):71,prevP=p.phase||0
 p.phase=(prevP+step/(H*(p.gaitFast?1.41:1.08)))%1
 if(state==='game'&&!delay&&!paused&&(p===active||(mode===1&&!p.j))){let hs=p.phase<.5?0:1;if(p._hs!==undefined&&p._hs!==hs)sportsAudio.step(p.id,mode===2,hs,p.gaitFast);p._hs=hs}
}
function ball(i,x,y,r,a=0){
 if(i===0){dodge27.orb(x,y,r,a);return}
 g.save();g.translate(x,y);g.rotate(a);g.scale(r/30,r/30);oval(0,0,33,33,ink);oval(0,0,30,30,['#f9fbff','#d1fa38','#ff832f','#fff6d6'][i]);g.clip()
 if(i===1||i===2){for(let d of [-1,1]){g.beginPath();g.arc(36*d,0,24,0,7);g.strokeStyle=i===1?white:ink;g.lineWidth=4;g.stroke()}if(i===2){line(0,-32,0,32,ink,4);line(-32,0,32,0,ink,4)}}
 if(i===3)for(let j=0;j<3;j++){g.rotate(2.094);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(20,5,38,-9);g.strokeStyle=j?'#2470de':'#ffb316';g.lineWidth=12;g.stroke()}
 g.rotate(-a);oval(-10,-15,10,4,'#ffffff81');g.restore()
}
function stadium(){
 for(let i=0;i<44;i++)rect(0,i*10,960,10,'hsl('+(226+i*1.8)+' 68% '+(29+i*.83)+'%)')
 for(let i=0;i<62;i++)rect(i*149%960,i*47%240,3,3,'#ffffff80')
 for(let x of [98,862]){rect(x-6,82,12,210,ink);rect(x-68,51,136,59,ink);for(let i=0;i<24;i++)rect(x-61+i%8*16,58+16*Math.floor(i/8),12,11,'#e7ffff');poly([x-68,109,x+68,109,x+240,417,x-240,417],'#96ebff24')}
 for(let j=0;j<10;j++){let y=224+j*17;rect(0,y,960,17,j%3?'#26346b':ink);for(let i=0;i<76;i++){let x=i*13+j%2*6;rect(x,y+3,8,8,['#647cb7','#ffbc87','#35448b','#141d52'][i*j%7%4]);rect(x,y+10,9,6,colors[(i*7+j*j)%4])}}
 rect(0,394,960,146,ink);for(let i=0;i<8;i++)rect(0,404+i*19,960,2,'#354880')
}
let bg=document.createElement('canvas');bg.width=960;bg.height=540;stadium();bg.getContext('2d').drawImage(c,0,0)
const card27=new Image();card27.src='./assets/images/113-564e95e182.png';const cover=new Image,sky=new Image;cover.src='./assets/images/114-0fbe799971.png';sky.src='./assets/images/115-2df33ad60f.webp'
let cursor=0,section=0,opened=0,fxOn=true,assist=true
const spotsNames=['Arena dos Bravos','Jardins de Meridia','Quadra Neon','Praia do Sol']
function openScreen(s){state=s;cursor=0;opened=t;keys={};held={};if(['title','prefs','guide','menu','pick'].includes(s)){sportsAudio.countStop();sportsAudio.champStop();sportsAudio.scene('menu')}}
function gem(x,y,w,h,s,sel,fn){
 let lift=sel?2:0;y-=lift
 function layer(p,col,dy=0){g.fillStyle=col;g.beginPath();g.roundRect(x-p,y-p+dy,w+2*p,h+2*p,12+p);g.fill()}
 layer(6,'#2b074e',5);layer(5,'#330554');layer(3,sel?'#ffffd9':'#f9dfff');layer(0,sel?'#b84800':'#500aa5')
 let grad=g.createLinearGradient(x,y,x,y+h)
 ;(sel?['#fff999','#ffdf35','#ffb616','#f98406']:['#d183ff','#963de9','#7921d5','#480ab1']).forEach((v,i)=>grad.addColorStop([0,.44,.45,1][i],v))
 layer(-3,grad,-2);rect(x+13,y+3,w-26,2,'#ffffffa0')
 txt(s,x+w/2,y+h*.5,23,sel?'#501642':white,sel?0:4,w-32)
 if(sel)txt('▶',x-22+Math.sin(t*6)*3,y+h/2,24,gold,5)
 buttons.push({x,y,w,h,fn})
}
function entries(){
 if(state==='title')return [['Jogar',()=>{sportsAudio.ui('ok');sportsAudio.charVoice(hero);openScreen('menu')}],['Como jogar',()=>{sportsAudio.ui('pick');section=mode;openScreen('guide')}],['Opções',()=>{sportsAudio.ui('pick');openScreen('prefs')}],['Tela cheia',()=>{sportsAudio.ui('ok');if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}]]
 if(state==='prefs')return [['Som  '+(sound?'Ligado':'Desligado'),()=>sportsAudio.toggleSound()],['Música  '+sportsAudio.bgmLabel(),()=>sportsAudio.cycleBgm()],['Efeitos  '+(fxOn?'Ligados':'Desligados'),()=>{fxOn=!fxOn;sportsAudio.ui('pick')}],['Assistência  '+(assist?'Ligada':'Desligada'),()=>{assist=!assist;sportsAudio.ui('pick')}],['Voltar',()=>{sportsAudio.ui('back');home()}]]
 return sports.map((s,i)=>[s,()=>section=i]).concat([['Voltar',home]])
}
function lobby(){
 let guide=state==='guide';g.drawImage(guide?sky:cover,0,0,960,540)
 if(fxOn)for(let i=0;i<26;i++){let x=i*193%960,y=(i*311+540-t*9%540)%540,r=Math.max(0,Math.sin(t*3+i*13))**5*6;rect(x-r,y,2*r,1,white);rect(x,y-r,1,2*r,white)}
 let list=entries()
 if(guide){
 txt('COMO JOGAR',480,53,42,gold,8)
 box(358,114,543,341,'#200d54ee','#a379ff')
 ball(section,628,174,32,t*.5)
 txt(sports[section]+'   •   '+['5 × 5','1 × 1','5 × 5','5 × 5'][section],628,242,29,gold,4)
 let lines=pad19.active?[
 ['Elimine os 5 rivais. A lança ou pega a bola.','B passa. X esquiva. Y muda a mira.','LB troca de atleta. RB usa o Power.'],
 ['Mire com o analógico esquerdo.','Segure A ou B e solte para rebater.','A devolve com arco. B corta.'],
 ['Segure A e solte na faixa verde.','B passa ou rouba. X dribla ou salta.','Y finaliza perto da cesta. LB troca.'],
 ['A recebe e levanta. B saca e corta.','X bloqueia. Y mergulha. LB troca.','Use até três toques.']][section]:[
 touch?['Elimine os 5 rivais. Segure Lançar para carregar.','Toque em Alvo para mudar a mira.','Use Pegar ou Esquiva na defesa.']:['Elimine os 5 rivais. Z lança ou pega a bola.','X passa. C esquiva. V muda a mira.','Q troca de atleta. E usa o Power.'],
 ['Você fica embaixo. Mire com ← e →.','Z rebate com arco. X bate rápido.','Devolva até o segundo quique.'],
 ['Segure Z e solte na faixa verde.','X passa ou tenta roubar a bola.','Q troca de atleta. Vença com 11 pontos.'],
 ['X saca e corta. Z levanta para um colega.','Mire com as setas. Q troca de atleta.','Use até três toques. Vença com 7 pontos.']][section]
 lines.forEach((s,i)=>txt(s,628,293+i*40,18,white,0,510))
 txt(pad19.active?['Segure A para carregar e solte para lançar.','X   Deslizar    •    Y   Efeito','RT   Andar    •    RB   Pixel Power','RT   Andar    •    RB   Pixel Power'][section]:[touch?'Mova com o analógico virtual.':'Segure Z para carregar e solte para lançar.','C desliza  •  V efeito  •  Segure e solte Z/X','C dribla ou salta  •  V finaliza perto do aro','C salta e bloqueia  •  V mergulha'][section],628,398,17,gold,0,509)
 txt(['Você tem 6 segundos para arremessar.','Segure para rebater e mire com a direção.','Segure para marcar. Toque no verde para roubar.','Prepare o corte e mire durante a subida.'][section],628,434,15,cyan,0,510)
 }
 let prefs=state==='prefs';list.forEach(([label,fn],i)=>{let slide=fxOn?Math.pow(clamp(1-(t-opened-i*.05)*4,0,1),3)*340:0
 gem(guide?81-slide:641+slide,guide?114+70*i:prefs?182+63*i:218+73*i,guide?230:269,prefs?47:49,label,cursor===i,fn)})
}
const mural=new Image(),grounds=[]
mural.src='./assets/images/116-56de4ddbea.png'
const plays=["./assets/images/117-cabd31eb17.webp", "./assets/images/118-ebae9d9c37.webp", "./assets/images/119-9d87befef7.webp", "./assets/images/120-d0832dc0ff.webp", "./assets/images/121-8349967918.webp", "./assets/images/122-08cd0da95a.webp", "./assets/images/123-218725bdb6.webp", "./assets/images/124-b9fecc6db3.webp", "./assets/images/125-900488ad95.webp", "./assets/images/126-e437fd308a.webp", "./assets/images/127-b31cf43674.webp", "./assets/images/128-02709dc316.webp", "./assets/images/129-1b42173830.webp", "./assets/images/130-a4b88ab1f4.webp", "./assets/images/131-03310bb53a.webp", "./assets/images/132-18a2edbeee.webp", "./assets/images/133-5300069e09.webp", "./assets/images/134-8807039a59.webp", "./assets/images/135-f3dfe3a96c.webp", "./assets/images/136-c9c8d400f1.webp", "./assets/images/137-9233d299ef.webp", "./assets/images/138-867ab906a0.webp", "./assets/images/139-5bfee9e223.webp", "./assets/images/140-cdd87d3bf7.webp"].map(src=>{let i=new Image();i.src=src;return i})
const flashes=new Image();flashes.src='./assets/images/141-50a782664f.png'
function perform(C,id,row,u,x,y,h,dir){
 let sz=h*(id===23?1.87:1.3),frame=Math.min(9,Math.floor(clamp(u,0,1)*10))
 C.save();C.translate(x,y);C.scale(dir,1);C.imageSmoothingEnabled=true
 C.drawImage(row>=6?moves6[id]:plays[id],112*frame,112*(row>=6?row-6:row),112,112,-sz*.5,-sz*.945,sz,sz)
 C.restore()
}
function shine(C,row,u,x,y,s,ang=0){
 if(!fxOn||!flashes.naturalWidth)return
 C.save();C.translate(x,y);C.rotate(ang)
 C.drawImage(flashes,(Math.floor(u*12)%12)*128,row*128,128,128,row<2?-s*.85:-s*.5,-s*.5,s,s);C.restore()
}
let sparks=[]
function pop(row,x,y,size,angle=0,sec=.35){if(fxOn)sparks.push({row,x,y,size,angle,sec,left:sec})}
function flashPlay(){
 if(!fxOn)return
 for(let a of sparks)shine(g,a.row,1-a.left/a.sec,a.x,a.y,a.size,a.angle)
}
const moves6=["./assets/images/142-5a47f38887.webp", "./assets/images/143-aca32f6352.webp", "./assets/images/144-e5c7574774.webp", "./assets/images/145-056e4f304c.webp", "./assets/images/146-3e20d74a1d.webp", "./assets/images/147-130ef27f7f.webp", "./assets/images/148-13ef6a4c59.webp", "./assets/images/149-f4e217b47d.webp", "./assets/images/150-65bc700501.webp", "./assets/images/151-f7b30b8175.webp", "./assets/images/152-1591f52fa4.webp", "./assets/images/153-2e0fa744c9.webp", "./assets/images/154-31fa7fc704.webp", "./assets/images/155-0eaecbae18.webp", "./assets/images/156-66f8cc2d1f.webp", "./assets/images/157-97f55f88d7.webp", "./assets/images/158-cb2e73a075.webp", "./assets/images/159-70920b524d.webp", "./assets/images/160-1cf1abb6ae.webp", "./assets/images/161-96eda1b17a.webp", "./assets/images/162-9b05cba255.webp", "./assets/images/163-ccf745f1ff.webp", "./assets/images/164-e356388cc1.webp", "./assets/images/165-5563e5e475.webp"].map(src=>{let im=new Image;im.src=src;return im})
const sports8=["./assets/images/166-e76cad2b61.webp", "./assets/images/167-57cd081c53.webp", "./assets/images/168-1638cdae64.webp", "./assets/images/169-1d7ba26965.webp", "./assets/images/170-8473dda7e2.webp", "./assets/images/171-f2beabca23.webp", "./assets/images/172-af8fbf696a.webp", "./assets/images/173-60e0dbe2e9.webp", "./assets/images/174-4f3a367816.webp", "./assets/images/175-187ec3ec2f.webp", "./assets/images/176-9a458ee86c.webp", "./assets/images/177-fe0de918c0.webp", "./assets/images/178-627b868061.webp", "./assets/images/179-22f0530ac1.webp", "./assets/images/180-172ab9ec1b.webp", "./assets/images/181-973a13e60b.webp", "./assets/images/182-4770e8877c.webp", "./assets/images/183-0edec4fcaa.webp", "./assets/images/184-a7a74bd5b4.webp", "./assets/images/185-d9e3993d3d.webp", "./assets/images/186-a4c123416a.webp", "./assets/images/187-35db63b238.webp", "./assets/images/188-8a3a3b32f5.webp", "./assets/images/189-2db347cc97.webp"].map(src=>{let im=new Image;im.src=src;return im})
// V10. Separate effects clock, particle budget and random stream.
const arenaFX=(()=>{
 let bits=[],path=[],clock=0,oldBall=null,stamp=-1,seed=1841,fan=0,blast=0,scored=0,tint=0,hoopX=0,hoopTime=0
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),tau=2*Math.PI
 const colors=['#fffde5','#ffdd38','#fd6d29','#ff418e','#54ffff','#729dff','#dd80ff','#acff42','#48d989','#ffd58c','#ffbee1','#3a99ff']
 const palettes=[[7,8,1,0],[10,3,0,1],[4,5,3,0],[9,1,0,4],[1,2,3,0],[4,11,6,0],[3,1,4,7,6,0]]
 const sprites=document.createElement('canvas');sprites.width=colors.length*32;sprites.height=32*7
 const a=sprites.getContext('2d')
 function poly(pts,col){a.beginPath();for(let i=0;i<pts.length;i+=2)a.lineTo(pts[i],pts[i+1]);a.closePath();a.fillStyle=col;a.fill()}
 colors.forEach((col,i)=>{
 a.save();a.translate(i*32+16,16)
 let glow=a.createRadialGradient(0,0,1,0,0,16);glow.addColorStop(0,col);glow.addColorStop(.34,col+'81');glow.addColorStop(1,col+'00')
 a.fillStyle=glow;a.fillRect(-16,-16,32,32);a.fillStyle='#fff';a.fillRect(-3,-3,6,6)
 a.translate(0,32);a.fillStyle=col;a.fillRect(-3,-15,6,30);a.fillRect(-15,-3,30,6);a.fillRect(-7,-7,14,14);a.fillStyle='#fff';a.fillRect(-3,-11,6,22);a.fillRect(-11,-3,22,6)
 a.translate(0,32);poly([-16,0,8,-4,16,0,8,4],col);poly([-7,0,10,-2,14,0,10,2],'#fff')
 a.translate(0,32);poly([-13,-2,-8,-9,2,-9,13,-3,9,5,3,9,-7,7],col);poly([-9,0,5,-7,10,-4,2,1],'#ffffff92')
 a.translate(0,32);a.fillStyle=col;a.fillRect(-7,-13,14,26);a.fillStyle='#ffffff90';a.fillRect(-7,-13,4,14)
 a.translate(0,32);poly([-14,4,-9,-5,-3,-6,1,-13,12,-12,14,-6,7,-2,-7,10],col);a.fillStyle='#ffffff86';a.fillRect(-3,-5,9,4)
 a.translate(0,32);let pts=[];for(let k=0;k<10;k++){let d=k%2?7:15;pts.push(Math.sin(k*.628)*d,-Math.cos(k*.628)*d)}poly(pts,col);a.fillStyle='#fff';a.fillRect(-4,-4,8,8);a.restore()
 })
 function stampAt(C,kind,col,x,y,size,ang=0,ratio=1){
 C.save();C.translate(Math.round(x),Math.round(y));if(ang)C.rotate(ang);C.drawImage(sprites,col*32,kind*32,32,32,-size*.5,-size*ratio*.5,size,size*ratio);C.restore()
 }
 function emit(x,y,count,pal,type=0,amp=1){
 if(!fxOn||x< -80||x>1040||y< -60||y>610)return
 let P=palettes[pal]
 for(let i=0;i<count&&bits.length<360;i++){
 let angle=rand()*tau,s=(70+rand()*240)*amp,life=(.19+rand()*.33)*Math.sqrt(amp),size=(7+rand()*14)*amp
 let dx=Math.cos(angle)*s,dy=Math.sin(angle)*s,kind=i%6===0?1:i%4?2:0,gravity=210,rot=angle,spin=0
 if(type===1){dy=-Math.abs(dy)*.66-24;dx*=.64;kind=pal===0?5:pal===3?3:2;size=4+rand()*8;gravity=430;spin=rand()*15-6}
 if(type===2){kind=i%5?4:6;dy=-rand()*385-185;dx=(x<480?1:-1)*(rand()*345+45);gravity=610;size=8+rand()*14;life=1+rand()*.72;spin=rand()*20-10}
 if(type===3){kind=i%4?0:1;size=6+rand()*10;dx*=.3;dy*=.3;gravity=35;life=.14+rand()*.21;spin=3}
 if(type===4){kind=i%4?2:6;size*=1.12;gravity=95;spin=kind===6?5:0;life+=.18}
 bits.push({x,y,dx,dy,life,ttl:life,gravity,size,kind,col:P[Math.floor(rand()*P.length)],rot,spin})
 }
 }
 function ring(x,y,pal,r=50,aspect=.42){
 if(!fxOn||bits.length>=380)return
 bits.push({x,y,dx:0,dy:0,life:.34,ttl:.34,gravity:0,kind:7,col:palettes[pal][0],size:r,aspect})
 }
 function reset(){bits=[];path=[];oldBall=null;fan=blast=scored=hoopTime=0;stamp=-1}
 function tick(dt){
 if(!fxOn){reset();return}
 clock+=dt;blast=Math.max(0,blast-dt);fan=Math.max(0,fan-dt);hoopTime=Math.max(0,hoopTime-dt)
 let w=0
 for(let p of bits){
 p.life-=dt;if(p.life<=0)continue
 p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=p.gravity*dt;p.dx*=Math.max(0,1-dt*(p.kind===4?.25:1.65))
 if(p.kind!==7)p.rot+=dt*p.spin
 bits[w++]=p
 }
 bits.length=w
 while(path.length&&path[0].t<clock-.22)path.shift()
 if(scored>0){
 let old=scored;scored-=dt
 for(let [time,x] of [[.87,140],[.69,813],[.51,274],[.32,694]])if(old>time&&scored<=time){emit(x,111+rand()*84,28,6,4,.84);ring(x,141,6,60,1)}
 }
 }
 function score(side){if(!fxOn)return;scored=1.08;fan=1.5;blast=.3;tint=side?3:4;path=[];oldBall=null;emit(20,431,54,6,2);emit(940,431,54,6,2)}
 function impact(x,y,hard=1,pal=4){
 if(!fxOn)return
 emit(x,y,hard?29:13,pal,0,hard?1.05:.7);ring(x,y,pal,hard?61:31,.83)
 if(hard){fan=.42;blast=.17;tint=palettes[pal][0]}
 path=[];oldBall=null
 }
 function paint(C){
 if(!fxOn)return
 C.save();C.imageSmoothingEnabled=false
 for(let p of bits){
 let u=p.life/p.ttl
 C.globalAlpha=Math.min(.97,u*1.75)
 if(p.kind===7){
 let r=1+p.size*(1-u*u)
 C.strokeStyle=colors[p.col];C.lineWidth=1+3*u;C.beginPath();C.ellipse(p.x,p.y,r,r*p.aspect,0,0,tau);C.stroke()
 C.globalAlpha*=.65;C.lineWidth=1.5;C.strokeStyle='#fff';C.beginPath();C.ellipse(p.x,p.y,r*.8,r*p.aspect*.8,0,0,tau);C.stroke();continue
 }
 let z=p.size*(.3+.7*u)
 if(p.kind===2){C.globalAlpha*=.85;stampAt(C,2,p.col,p.x,p.y,z*1.68,Math.atan2(p.dy,p.dx),.63)}
 else stampAt(C,p.kind,p.col,p.x,p.y,z,p.rot,p.kind===4?Math.max(.15,Math.abs(Math.cos(p.rot))):1)
 }
 if(blast>0){
 C.globalAlpha=Math.min(.62,blast*3)
 for(let i=0;i<46;i++){
 let x=i%2?960:0,y=65+i*47%402,d=(i%7+3)*(8+25*blast)
 stampAt(C,2,i%3?tint:0,x+(x?-1:1)*d*.28,y,d,Math.atan2(270-y,480-x),.1)
 }}
 C.restore()
 }
 function trail(C,x,y,live,hot){
 if(!fxOn)return
 if(!live){path=[];oldBall=null;return}
 let pal=hot?4:5
 if(!oldBall||Math.hypot(x-oldBall.x,y-oldBall.y)>125){path=[];oldBall={x,y}}
 let dist=Math.hypot(x-oldBall.x,y-oldBall.y)
 if(dist>1&&clock!==stamp){
  stamp=clock
  let n=Math.min(6,Math.ceil(dist/9))
  for(let i=0;i<n;i++){
   let q={x:oldBall.x+(x-oldBall.x)*i/n,y:oldBall.y+(y-oldBall.y)*i/n,t:clock}
   path.push(q)
   if(i%2===0)emit(q.x,q.y,1,pal,3,.76)
  }
  oldBall={x,y}
 }
 if(path.length>30)path.splice(0,path.length-30)
 C.save();C.lineCap='round';C.lineJoin='round'
 let l=path.length,angle=0
 for(let i=0;i<l;i++){
 let p=path[i],q=path[i+1]||{x,y},u=(i+1)/l,w=u*(hot?9:6)
 angle=Math.atan2(q.y-p.y,q.x-p.x)
 C.globalAlpha=u*.54;C.strokeStyle=hot?'#ff5c17':'#4773ff';C.lineWidth=2.2*w;C.beginPath();C.moveTo(p.x,p.y);C.lineTo(q.x,q.y);C.stroke()
 C.globalAlpha=u*.86;C.strokeStyle=hot?'#fff675':'#7efbff';C.lineWidth=w*.64;C.stroke()
 if(i%2===0){let h=Math.sin(i*.73+clock*17)*10*u;stampAt(C,0,hot?1:4,p.x-h*Math.sin(angle),p.y+h*Math.cos(angle),w*1.6)}
 }
 C.restore()
 }
 function run(C,p,x,y,speed,fast,jump,hero,dx,dy){
 if(!fxOn)return
 if(p.wasAir10&&!jump){emit(x,y,14,mode,1,.74);ring(x,y,mode,40)}
 p.wasAir10=jump
 if(!jump&&speed>40&&clock>=(p.puff10||0)){
 p.puff10=clock+(hero?.055:fast?.098:.18)
 emit(x+(Math.sin(clock*30)>0?7:-7),y,fast?4:2,mode,1,fast?.55:.34)
 }
 if(hero&&fast&&speed>80){
 let a=Math.atan2(dy,dx)
 C.save()
 for(let i=0;i<5;i++){
 let d=25+((i*11+clock*127)%43)
 C.globalAlpha=1-d/78;stampAt(C,2,i%2?0:4,x-d*Math.cos(a),y-28-d*Math.sin(a)+i*8-16,27+i*5,a,.24)
 }
 C.restore()
 }
 }
 function ambient(C,m){
 if(!fxOn)return
 C.save();C.imageSmoothingEnabled=false
 if(m===1){
 for(let i=0;i<46;i++){
 let x=(i*373+clock*(23+i%13)+Math.sin(i+clock*1.5)*23)%995,y=(i*67+clock*(35+i%24))%481
 C.globalAlpha=(x<195||x>765)?.88:.48
 stampAt(C,3,i%3?10:0,x,y,7+i%7,clock*1.9+i,Math.sin(i+clock*3)*.47+.59)
 }}
 if(m===3){
 for(let i=0;i<28;i++){let u=Math.sin(clock*3+i*17);if(u>0){C.globalAlpha=.76*u;stampAt(C,1,i%2?0:1,165+i*131%659,98+i*13%42,5+u*11)}}
 for(let i=0;i<41;i++){
 let y=155+(i*43+clock*13)%319,x=i%2?942:20
 C.globalAlpha=.64;stampAt(C,3,i%3?4:0,x+10*Math.sin(i+clock*3),y,i%5+4,clock+i)
 }}
 if(m===2){
 for(let k=0;k<2;k++){
 let x=k?924:32
 for(let i=0;i<12;i++){let y=171+i*25;C.globalAlpha=.3+.65*Math.sin(i*.59-clock*5)**2;C.fillStyle=k?'#ff4ed5':'#4eeaff';C.fillRect(x-5,y,10,14);stampAt(C,0,k?3:4,x,y+6,28)}
 }
 C.globalAlpha=.18
 for(let i=0;i<3;i++){let x=120+i*360+Math.sin(clock*1.7+i)*79;C.fillStyle=i===1?'#ff92fb':'#74edff';C.beginPath();C.moveTo(x,57);C.lineTo(x+61,143);C.lineTo(x+143,143);C.fill()}
 }
 if(m!==0)for(let i=0;i<42;i++){
 let l=Math.sin(i*41.9+clock*(fan?13:4))
 if(l>(fan?.55:.956)){C.globalAlpha=l*.87;stampAt(C,1,i%3?0:1,16+i*139%927,(m===1?58:88)+i*31%(m===1?33:45),fan?19:11)}
 }
 C.restore()
 }
 function orbit(C,x,y,power){
 if(!fxOn)return
 C.save()
 for(let i=0;i<10;i++){
 let a=i*tau/10+clock*5,r=15+(1-power)*20+Math.sin(i*5+clock*7)*4
 C.globalAlpha=.58+.4*power;stampAt(C,i%3?0:1,power>.78?1:4,x+Math.cos(a)*r,y+Math.sin(a)*r,8+power*6,a)
 }
 C.restore()
 }
 function cheerRim(x){hoopX=x;hoopTime=.48;impact(x,172,1,4)}
 function flex(x){return !fxOn||x!==hoopX?0:Math.sin(hoopTime*26)*hoopTime*21}
 return {on:()=>fxOn,tick,reset,score,emit,ring,impact,run,trail,ambient,paint,orbit,cheerRim,flex,stampAt}
})()
window.arenaFX=arenaFX
window.life11=(()=>{
 const {sin,cos,PI,abs,max,min}=Math,N='#17133e',Y='#ffda45',W='#fff9ec',B='#24e0fb',R='#ff367c'
 const words=['Vamos voar!','Sem chance!','Brilhei!','Vapt-vupt!','Foi preciso!','Que ritmo!','Pegou fogo!','Boa, time!','Que beleza!','Na medida!','Eu avisei!','Por Meridia!','Au, au!','Uhuuu!','É ginga!','Lá, lá, lá!','Sumiu!','Que giro!','Firme!','Nas alturas!','Ao avesso!','Tá quente!','Que onda!','Ploc!']
 const eyes=[[73,84,54],[68,77,51],[75,84,54],[70,80,51],[75,85,54],[79,88,55],[71,80,181],[76,86,181],[72,83,181],[76,86,182],[77,87,181],[77,87,182],[67,84,310],[64,82,313],[77,87,301],[79,88,302],[73,82,309],[74,83,302],[76,85,430],[76,85,434],[71,79,427],[76,84,424],[71,79,416],[68,85,477]]
 let frozen=0
 function now(){if(!paused)frozen=t;return frozen}
 function idle(C,i,x,y,h,d,a){
  let u=now(),k=u*(3.4+i%6*.36)+i*4.3,j=i===23,v=sin(k),s=h*(j?1.9:1.3)/128
  C.save();C.translate(x,y);C.rotate(a+sin(k*.5)*(j?.051:.017));C.scale(s*d*(1-v*(j?.045:.007)),s*(1+v*(j?.075:.021)))
  C.translate(-64,-120.7);C.drawImage(art[i],0,0,256,256,0,0,128,128)
  if((u+i*1.457)%(2.65+i%7*.24)<.135&&i!==12&&i!==13){
   let [l,r,b]=eyes[i];b%=128
   for(let X of [l,r]){
    C.fillStyle=j?'#ffcd0f':([7,14,18,21,22].includes(i)?'#bf6b36':'#f6ae6c')
    C.fillRect(X-3,b-3,6,6);C.fillStyle='#321427';C.fillRect(X-3,b,6,2)
   }
  }
  C.restore()
 }
 function win(C,i,x,y,h,d,u){
  let a=(u*(1.65+(i%4)*.22)+i*.07)%1,z=max(0,1-((a-.44)/.4)**2),k=i%4
  C.save();C.translate(x,y-z*h*[.28,.19,.36,.22][k]);C.rotate(sin(PI*a*2)*[.12,.21,.075,.16][k])
  let v=1-.1*max(0,1-z*4)+z*.045;C.scale(1/v,v)
  actor(C,i,k===1||k===2&&z>.5?5:6,0,0,h,d);C.restore()
 }
 function talk(C,id,x,y,h,u){
  if(!fxOn||u<.09||u>1.13)return
  let X=max(75,min(885,x)),above=y-h-26>66,yy=above?y-h-26:y+31,D=above?1:-1
  C.save();C.translate(X,yy);let sc=min(1,(u-.09)*8,(1.13-u)*7);C.scale(sc,sc)
  C.font='bold 15px sans-serif';let r=C.measureText(words[id]).width/2+13
  C.lineWidth=3;C.fillStyle=W;C.strokeStyle=N;C.beginPath();C.roundRect(-r,-15,r*2,30,12);C.stroke();C.fill()
  C.beginPath();C.moveTo(-7,13*D);C.lineTo(x-X,23*D);C.lineTo(6,13*D);C.stroke();C.fill()
  C.textAlign='center';C.textBaseline='middle';C.fillStyle=N;C.fillText(words[id],0,1);C.restore()
 }
 function flag(C,x,y,d,col,u){
  C.save();C.translate(x,y);C.scale(d,1);C.rotate(.19*sin(u*4))
  const p=(a,b,w,h,c)=>{C.fillStyle=c;C.fillRect(a,b,w,h)}
  p(-2,-34,4,35,N);p(-1,-34,2,33,W);p(-2,-37,4,4,Y)
  for(let i=0;i<26;i++){let k=Math.round(sin(u*7-i*.26)*i*.14)-33;p(i+1,k,1,17,N);p(i+1,k+1,1,14,col);p(i+1,k+6,1,4,W)}
  C.restore()
 }
 function fan(C,i,x,y,h,u,rush,d){
  let a=sin(u*4.8+x*.046),b=rush?abs(sin(u*10+i)):max(0,a)**3
  C.save();C.translate(x,y-h*b*.23);C.rotate(.083*sin(u*4+i));actor(C,i,rush||a>.29?6:5,0,0,h,d);C.restore()
 }
 function venue(m){
  if(!fxOn)return
  let u=now(),r=delay>0||left9>0,ids=[]
  for(let j=0;j<24;j++)if(!ps.some(p=>p.id===j))ids.push(j)
  const id=i=>ids[i%ids.length]
  g.save()
  if(m===1){
   for(let d of [1,-1]){
    let x=480-325*d
    for(let j=0;j<3;j++){
     let y=211+j*87
     rect(x-25,y-23,50,34,'#17224a');rect(x-23,y-20,46,29,'#663592')
     fan(g,id(j+(d>0?0:3)),x,y+2,43,u,r,d)
     rect(x-27,y,54,6,N);rect(x-26,y,52,3,Y)
     for(let i=-1;i<=1;i++){let v=x+i*15;poly([v-7,y+4,v+7,y+4,v+sin(6*u+i)*3,y+16],i?R:Y)}
     if(j!==1)flag(g,x-21*d,y-23,-d,j?R:'#9654ff',u+j)
    }
    for(let j=0;j<4;j++){
     let X=480-d*(468-21*sin(j*3+u*1.2)),y=137+j*88+sin(u*2.6+j)*22,w=2+5*abs(sin(12*u+j))
     for(let a of [-1,1]){oval(X+a*w*.7,y-2,w*.7,5,N);oval(X+a*w*.7,y-3,w*.6,4,j%2?Y:'#ff83d9')}
     rect(X-1,y-3,2,8,N)
    }
   }
  }else if(m===2){
   for(let j=0;j<20;j++){
    let x=61+j*44;if(abs(x-480)<135)continue
    fan(g,id(j),x,130,32,u,r,x<480?1:-1)
    if(j%4===1)flag(g,x-18,108,-1,j<10?B:R,u+j)
   }
   for(let j=0;j<48;j++)rect(j*20,125,18,3,sin(j*.5-u*8)>.4?W:j<24?B:R)
   for(let d of [-1,1]){
    let x=480+d*(289+sin(u*.94+d)*112),y=69+sin(u*3+d)*6
    rect(x-16,y-3,32,3,N)
    for(let a of [-11,11]){let w=3+abs(sin(u*35))*7;rect(x+a-w,y-6,2*w,2,W);rect(x+a-2,y-4,4,5,R)}
    rect(x-10,y-3,20,11,N);rect(x-8,y-3,16,3,'#a399ff');oval(x,y+4,5,5,N);oval(x,y+4,3,3,B)
    if((u+d+2)%3<.095){rect(x-14,y+3,28,2,W);rect(x-1,y-7,2,20,W)}
   }
  }else{
   for(let i=0;i<72;i++){
    let x=268+i*9,y=136+sin(.21*i+u*2)*3+sin(u*3+i*.36)*2
    rect(x,y,10,2,'#fffdeec9');rect(x,y+3,9,2,'#67faffaa')
    rect(x,116+(i*17)%14,3+4*abs(sin(i+u*4)),1.6,'#ffffffa8')
   }
   let x=278+u*19%602,y=124+sin(4*u)*1.5
   poly([x-14,y,x+15,y,x+9,y+5,x-9,y+5],N);rect(x-13,y,26,2,R);rect(x-2,y-26,2,26,N)
   poly([x,y-25,x+12,y-3,x,y-3],W);poly([x-3,y-20,x-4,y-3,x-13,y-3],Y)
   for(let i=0;i<5;i++){
    let X=(u*51+32*i)%1170-132,H=68+abs(i-2)*7+sin(u*2+i)*4
    for(let a of [-1,1])line(X,H,X+a*7,H-5*cos(u*7+i),'#471853',2)
   }
   for(let j=0;j<2;j++)fan(g,id(j),82+j*32,141,31,u,r,1)
   for(let d of [-1,1]){
    let X=480+d*(459+sin(u*2)*9),H=306+sin(u*1.8+d)*19
    for(let a of [-1,1]){
     for(let k=0;k<3;k++)rect(X+a*(6+k*2)-1,H+3+k*2+sin(12*u+k)*2,4,2,N)
     oval(X+a*11,H-4+sin(u*8+a)*3,5,5,N);oval(X+a*11,H-5+sin(u*8+a)*3,4,4,'#ff553a')
    }
    oval(X,H,10,7,N);oval(X,H,9,6,'#ff553a')
    for(let a of [-4,4]){oval(X+a,H-5,3,4,W);rect(X+a-1,H-6,2,4,N)}
   }
  }
  g.restore()
 }
 function field(C,P,u,cel){
  if(!fxOn)return
  C.save()
  for(let j=0;j<3;j++){
   let x=(u*77+j*31)%1650-85,y=485+sin(.72*u)*125+j*28,q=P(x,y)
   C.save();C.translate(q.x,q.y);C.scale(q.s,q.s*.52);C.fillStyle='#132e4426';C.beginPath()
   let k=sin(u*5+j)*6
   C.moveTo(6,0);C.lineTo(-4,k-16);C.lineTo(0,-4);C.lineTo(-6,0);C.lineTo(0,4);C.lineTo(-4,16-k);C.fill();C.restore()
  }
  if(cel&&cel.squad){
   let off=100*max(0,1-cel.time*4)
   for(let d of [-1,1]){
    for(let i=0;i<5;i++){
     let x=480+d*(454-i*40),y=561+off-i%2*9
     fan(C,(i+(d>0?11:3))%24,x,y,78,cel.time,true,-d)
    }
    C.save();C.translate(480+d*402,505+off);C.scale(2,2)
    flag(C,0,0,-d,cel.t?R:B,cel.time);C.restore()
   }
  }
  let top=P(0,0).y-41
  if(top>5)for(let i=-8;i<46;i++){let x=P(i*42,0).x;if(x<-45||x>1005)continue
   fan(C,(i+24)%24,x,top,35,u,cel,1)
   if(!(i%5))flag(C,x-16,top-18,-1,i%2?B:R,u+i)
  }
  C.restore()
 }
 return {venue,win,talk,field,idle,now}
})();
// The last two values locate the point of contact relative to the planted foot.
const poses21=["./assets/images/190-cfee00e7f3.webp", "./assets/images/191-8f8b9b9a21.webp", "./assets/images/192-a3ecd186d1.webp", "./assets/images/193-17bfa376fd.webp", "./assets/images/194-dcac60ef3c.webp", "./assets/images/195-6b3842c150.webp"].map(url=>{let a=new Image();a.src=url;return a}),rect21=[[[90,88,44,41,61],[92,88,45,41,61],[101,88,49,46,61],[95,88,47,42,61],[121,88,59,55,61],[111,88,54,50,61],[96,88,47,43,61],[91,88,45,41,61],[102,88,50,46,61],[99,87,49,44,60],[111,88,54,50,61],[102,88,50,46,61],[90,78,44,41,54],[100,82,49,45,57],[94,88,46,42,61],[114,88,56,51,61],[101,86,49,46,59],[118,85,58,53,59],[105,88,51,48,61],[119,84,58,54,58],[99,91,49,44,63],[116,92,57,52,63],[98,92,48,44,63],[90,69,44,41,48]],[[145,91,52,74,49],[142,91,51,73,49],[157,91,57,80,49],[158,91,57,80,50],[178,91,64,92,49],[177,91,64,90,50],[160,91,58,81,50],[156,91,56,80,51],[167,91,60,86,50],[168,90,60,86,47],[173,91,62,90,47],[182,91,66,93,49],[169,81,61,86,49],[177,85,64,90,49],[181,91,65,93,52],[176,91,63,91,55],[174,89,63,89,52],[192,88,69,99,56],[183,91,66,94,54],[190,87,68,99,51],[198,94,71,102,54],[201,96,72,104,56],[206,95,74,106,55],[154,71,55,79,50]],[[114,106,55,48,91],[105,106,50,45,91],[119,106,57,50,91],[110,106,53,46,91],[117,106,56,49,91],[120,106,58,50,91],[106,106,51,44,91],[109,106,52,46,91],[110,106,53,46,91],[115,105,55,49,90],[117,106,56,49,91],[121,106,58,51,91],[99,94,48,41,81],[111,99,53,47,85],[121,106,58,51,91],[118,106,57,49,91],[112,104,54,47,89],[119,103,57,50,89],[117,106,56,49,91],[125,102,60,53,88],[118,109,57,49,94],[126,111,60,53,95],[121,110,58,51,95],[91,83,44,38,71]],[[102,64,49,44,8],[103,64,49,45,8],[100,64,48,43,8],[107,64,51,46,8],[115,64,55,50,8],[108,64,52,46,8],[109,64,52,47,8],[107,64,51,46,8],[103,64,49,45,8],[106,63,51,45,8],[102,64,49,44,8],[103,64,49,45,8],[106,57,51,45,7],[96,60,46,41,7],[106,64,51,45,8],[113,64,54,49,8],[102,63,49,44,8],[126,62,60,55,7],[117,64,56,50,8],[121,61,58,52,7],[121,66,58,52,8],[116,67,56,50,8],[124,67,60,53,8],[95,50,46,40,6]],[[113,96,47,50,70],[100,96,42,43,75],[119,96,49,53,72],[112,96,46,50,74],[123,96,51,55,76],[132,96,55,61,74],[116,96,48,51,74],[111,96,46,49,72],[118,96,49,53,72],[123,95,51,55,75],[124,96,51,57,72],[130,96,54,59,74],[112,85,46,50,69],[122,89,51,55,71],[130,96,54,59,75],[129,96,54,58,76],[127,94,53,57,72],[144,93,60,66,75],[122,96,51,54,74],[134,92,56,63,72],[121,99,50,53,78],[135,101,56,61,79],[141,100,59,64,81],[106,75,44,46,59]],[[74,97,37,22,11],[72,97,36,22,11],[76,97,38,23,11],[74,97,37,22,11],[88,97,44,26,11],[90,97,45,27,11],[78,97,39,23,11],[82,97,41,25,11],[83,97,42,24,11],[85,96,43,25,11],[90,97,45,27,11],[99,97,50,29,11],[78,86,39,23,9],[79,90,40,23,10],[99,97,50,29,11],[99,97,50,29,11],[85,95,43,25,10],[100,94,50,30,10],[100,97,50,30,11],[103,93,52,30,10],[85,100,43,25,11],[99,102,50,29,11],[99,101,50,29,11],[83,76,42,24,8]]]
function frame21(ctx,id,row,x,y,h,dir,angle=0){
 const [w,r,p,m,n]=rect21[row][id],s=h/100,d=dir<0?-1:1
 ctx.save();ctx.translate(x,y);ctx.scale(d*s,s);ctx.rotate(angle)
 ctx.drawImage(poses21[row],id%4*224+Math.floor((224-w)/2),(id>>2)*128+122-r,w,r,-p,-r,w,r)
 ctx.restore()
 return {x:x+d*s*(m*Math.cos(angle)+n*Math.sin(angle)),y:y+s*(m*Math.sin(angle)-n*Math.cos(angle))}
}
window.frame21=frame21
function bat21(p,x,y,H,dir,sw){
 const hitting=p.timer5>0,waiting=ready&&p===owner
 const prepared=p.j?duel&&team&&(p2.hold||p2.buffer>0):(hold9||buffer>0)&&(!team||ready&&p===owner)
 const side=hitting?dir:p.run&&p.view!==2&&p.view!==6?(p.view>=3&&p.view<=5?-1:1):p.fore21||(p.j?-1:1)
 if(hitting&&sw<.62){
  const a=clamp(((H*.43-(p.hitZ||32))/H)*.66,-.51,.18)
  const u=sw/.62,wind=clamp((u-.46)/.54,0,1)
  frame21(g,p.id,1,x,y,H,side,a-.24*wind)
  if(fxOn&&u<.82){
   g.save();g.translate(x,y-H*.44);g.scale(side,1)
   for(let i=0;i<3;i++){
    g.globalAlpha=(1-u/.82)*.82;g.beginPath();g.arc(0,0,H*(.7+i*.085),a-1.16+u*.62,a+.08)
    g.strokeStyle=[p.j?pink:cyan,white,gold][i];g.lineWidth=3-i*.7;g.stroke()
   }g.restore()
  }
 }else if(!p.run||hitting&&sw<.80){
  const sway=fxOn?.015*Math.sin(4*t+p.k):0
  frame21(g,p.id,4,x,y,H,side,sway+(prepared?-.07:0))
 }else{
  stride(g,p.id,p.view,p.phase,p.gaitFast,x,y,H)
  const step=Math.sin(p.phase*Math.PI*2)
  g.save();g.translate(x+side*H*(.26+.075*step),y-H*(.39+.049*Math.abs(step)))
  g.scale(side*H/60,H/60);g.rotate(.48+step*.13)
  line(0,0,0,-20,ink,5);line(0,-7,0,-19,cyan,2);oval(0,-26,10,14,ink);oval(0,-26,8,12,cyan);oval(0,-26,6,10,'#163668')
  for(let i=-4;i<=4;i+=4)line(i,-34,i,-18,white,1)
  for(let i=-32;i<=-20;i+=4)line(-6,i,6,i,white,1)
  g.restore()
 }
}
function tennisPoint21(p,d){
 const h=tennisH5(p),q=tv(p.x,p.y),m=rect21[1][p.id],a=clamp(((h*.43-(p.hitZ||32))/h)*.66,-.51,.18)
 return {x:q.x+d*(m[3]*Math.cos(a)+m[4]*Math.sin(a))*h*.01,y:q.y+(m[3]*Math.sin(a)-m[4]*Math.cos(a))*h*.01}
}
function hand21(p){
 const m=rect21[2][p.id],height=(p.jumpH||0)*Math.sin(Math.PI*p.jump/p.jumpMax)
 return {x:m[3]*.71+3,z:height+m[4]*.71+5}
}
// Match formats and eight-entry elimination bracket
let duel=false,format23=0,pickSide=0,first23=[],second23=[],cup23=null,arena23=0,setting23=0,locked23=false
let saved23=null
const venues23=['Jardins de Meridia','Saibro do Sol','Bosque Real','Noite Neon']
const courts23=['PISO RÁPIDO','SAIBRO','GRAMA','PISO RÁPIDO']
const names23=['SEU TIME','FÊNIX','COMETAS','TROVÕES','PIRATAS','DRAGÕES','NINJAS','LENDAS']
const rounds23=['QUARTAS DE FINAL','SEMIFINAL','FINAL']
function read23(){try{const d=JSON.parse(localStorage.getItem('pixel.sports.cup23.'+(mode||'queimada')));if(d&&d.m===mode&&d.teams?.length===8&&d.groups?.length)return d}catch{}return null}
function save23(){try{localStorage.setItem('pixel.sports.cup23.'+(mode||'queimada'),JSON.stringify(cup23))}catch{}}
function menu23(i){paused=false;
 const fromBracket=state==='bracket',lastPick=state==='pick'&&mode===i?format23:0
 mode=i;format23=setting23=pickSide=0;cup23=null;duel=false;first23=[];second23=[];saved23=read23();locked23=false
 setting23=fromBracket&&saved23&&!(touch&&i===1)?4:lastPick
 format23=setting23===4?2:lastPick
 match26.reset()
 openScreen('setup');sportsAudio.ui('ok')
}
function courtSelect23(a){arena23=(a+4)%4;court5=null;spotsNames[1]=venues23[arena23]}
function select23(i){
 if(i===3){courtSelect23(arena23+1);return}
 if(i===4&&saved23){cup23=saved23;format23=2;squad=cup23.teams[0].slice();hero=squad[0];courtSelect23(cup23.surface);openScreen('bracket');return}
 format23=i;duel=i===1;pickSide=0;choose(mode)
}
// Match selection. Uses the original sports artwork and stills from the cast.
function setup23(){match26.render()}
const match26=(()=>{
 let cache=null,titles=0
 function reset(){cache=null;titles=totals23()}
 function continuing(){return mode===1&&setting23===4&&saved23&&!saved23.done}
 function options(){return saved23?[0,1,2,4]:[0,1,2]}
 function focus(i){
  if(i==null||!options().includes(i))return
  setting23=i
  if(i!==4)format23=i
 }
 function hover(i){if(i!==setting23)focus(i)}
 function open(i){
  if(state!=='setup')return
  focus(i);buttons=[];select23(i)
 }
 function leave(){
  if(state!=='setup')return
  buttons=[];sportsAudio.ui('back');openScreen('menu')
 }
 function surface(d){
  if(state!=='setup'||mode!==1)return
  if(continuing())return
  if(setting23===4)focus(0)
  courtSelect23(arena23+d)
 }
 function key(k){
  if(k==='esc'||k==='x'){leave();return}
  if(k==='enter'||k==='z'){open(setting23);return}
  if(!['up','down','left','right'].includes(k))return
  const step=k==='right'||k==='down'?1:-1,seq=options()
  if(mode===1&&(k==='left'||k==='right'))surface(step)
  else focus(seq[(seq.indexOf(setting23)+step+seq.length)%seq.length])
 }
 function gleam(x,y,r,c='#fffed1'){
  poly([x,y-r,x+r*.22,y-r*.18,x+r*.83,y,x+r*.2,y+r*.21,x,y+r,x-r*.19,y+r*.21,x-r*.78,y,x-r*.2,y-r*.19],c)
 }
 function cup(x,y,s){
  const {grad,panel,star}=ui25
  g.save();g.translate(x,y);g.scale(s,s)
  const shadow='#53163e'
  const metal=g.createLinearGradient(-31,0,31,0)
  ;['#f4810b','#ffdc24','#fff999','#ffca1c','#ff9f05','#ce4b15'].forEach((c,i)=>metal.addColorStop([0,.13,.27,.43,.84,1][i],c))
  g.lineJoin='round'
  for(const d of [-1,1]){
   g.save();g.scale(d,1)
   poly([38,-14,48,-13,55,8,47,2,44,11,39,-6],'#6d124e')
   poly([39,-13,47,-16,53,4,47,-1,45,6],'#fc3170')
   for(const [col,w] of [[shadow,12],['#ed7813',8],['#ffe83c',5],['#fff9b6',1.5]]){
    g.beginPath();g.moveTo(23,-28);g.lineTo(43,-28);g.quadraticCurveTo(43,-5,21,-3)
    g.lineWidth=w;g.strokeStyle=col;g.stroke()
   }
   g.restore()
  }
  panel(-10,5,20,29,4,shadow);panel(-7,6,14,26,2,metal)
  panel(-13,18,26,9,3,shadow);panel(-11,20,22,5,2,'#ffd327')
  panel(-25,29,50,16,4,shadow);panel(-22,31,44,11,1,'#441c80')
  panel(-25,41,50,4,1,'#f59c19');panel(-13,33,26,6,1,'#ffd341')
  g.beginPath();g.moveTo(-31,-36);g.lineTo(31,-36);g.lineTo(27,-9);g.bezierCurveTo(21,19,-21,19,-27,-9);g.closePath()
  g.lineWidth=5;g.strokeStyle=shadow;g.stroke();g.fillStyle=metal;g.fill()
  poly([-27,-30,29,-30,28,-23,-27,-25],'#91401c84')
  panel(-36,-44,72,14,4,shadow);panel(-33,-42,66,9,2,metal);panel(-32,-41,64,3,1,'#fffec9')
  oval(0,-11,15,15,'#df6b0c');oval(0,-11,13,13,'#853095');star(0,-11,12)
  gleam(-26,-36,9);gleam(23,-19,5)
  g.restore()
 }
 function burst(x,y,angle,len=158){
  g.save();g.translate(x,y);g.rotate(angle)
  for(let i=0;i<26;i++){
   g.rotate(Math.PI/13)
   poly([12,0,len,2,len,9+i%3*6,12,2],i%2?'#ffffff15':'#ffffff23')
  }
  g.restore()
 }
 function artStrip(i,h){
  const {portrait,grad,panel,text,plum,star}=ui25
  g.save()
  poly([0,0,197,0,164,h,0,h],'#291153');g.clip()
  rect(0,0,200,h,grad(0,h,...({0:['#063891','#00e3f3'],1:['#0b3baf','#21cfff'],2:['#4810a4','#d445cf'],4:['#104690','#0be3a7']}[i])))
  if(i===0){
   burst(123,h*.58,.05)
   for(let a=0;a<9;a++){
    const x=a*21-34,y=10+(a%4)*23
    poly([x,y,x+23,y-6,x+18,y-2,x-6,y+5],'#fcffff5e')
   }
   const r=h>100?25:20
   portrait([0,14,6,2][mode],3,4,116,h-1,1.17)
   g.save();g.translate(136,h*.51);g.rotate(-.36)
   for(let j=-1;j<=1;j++)poly([-9,j*r*.56-4,-9,j*r*.56+4,-r*1.8-10*(1-Math.abs(j)),j*r*.56],'#fff8ad')
   ball(mode,0,0,r,-.28);g.restore()
   gleam(26,h*.27,6);gleam(159,h*.2,5)
  }else if(i===1){
   poly([103,0,204,0,204,h,72,h],grad(0,h,'#ae1959','#ff63a7'));burst(91,h*.46,.11)
   poly([103,0,111,0,91,h*.43,104,h*.41,75,h,69,h,85,h*.55,76,h*.59],'#fff5ab')
   const [one,two]=[[14,1],[0,2],[11,14],[21,15]][mode]
   const b=h>100?1.12:1.3
   portrait(one,-3,7,91,h-4,b)
   portrait(two,90,7,88,h-4,b,-1)
   g.save();g.translate(90,h*.59);g.rotate(-.14)
   text('VS',0,3,28,'#a02539',43,'center',7)
   text('VS',0,0,28,grad(-13,28,'#fffdd5','#ffd200','#ff8a0b'),43,'center',5)
   g.restore()
  }else if(i===2){
   burst(91,h*.49,-.3)
   for(let j=0;j<22;j++){
    const x=(j*71+6)%180,y=(j*29+15)%h
    g.save();g.translate(x,y);g.rotate(j*3.7)
    rect(-2,-4,4,9,['#4ff6ff','#ff4789','#ffdb12','#fff8cd'][j%4]);g.restore()
   }
   star(28,h*.33,11);star(155,h*.58,10)
   cup(93,h*.5,h/103)
   gleam(43,h*.7,7);gleam(147,h*.22,9)
  }else{
   burst(87,h*.6,.4)
   const id=saved23.teams[0][0]
   portrait(id,5,4,93,h-2,id===23?.89:1.13)
   const progress=saved23.groups.slice(1).filter(v=>v.includes(0)).length
   for(let j=0;j<3;j++){
    const x=113+j*21,y=h/2
    if(j<2)line(x,y,x+21,y,plum,4)
    oval(x,y,9,9,plum);oval(x,y,6,6,j<progress?gold:'#70fcdf')
    if(j<progress){line(x-3,y,x-1,y+2,plum,2);line(x-1,y+2,x+3,y-3,plum,2)}
    if(j===progress&&saved23.done){oval(x,y,6,6,'#ff8099');line(x-3,y-3,x+3,y+3,plum,2);line(x-3,y+3,x+3,y-3,plum,2)}
   }
  }
  g.restore()
  poly([193,0,197,0,164,h,160,h],'#fffbfcaa')
  poly([202,0,206,0,173,h,169,h],'#ffffff42')
 }
 function savedCaption(){
  const d=saved23,tennis=mode===1
  const who=id=>tennis?cast[d.teams[id][0]]:names23[id]
  const round=d.groups.length-1
  if(d.done)return d.groups[round][0]===0?'Você conquistou a taça!':'Campeão  •  '+who(d.groups[round][0])
  return ['Quartas de final','Semifinal','Final'][round]+'   •   '+who(0)+'  ×  '+who(d.groups[round][1])
 }
 function row(i,y,h){
  const {frame,shape,grad,text,plum}=ui25
  const x=338,w=595,sel=setting23===i,small=h<100
  const name=i===4?saved23.done?'VER ÚLTIMA COPA':'CONTINUAR COPA':['AMISTOSO','DUELO LOCAL',saved23?'NOVA COPA':'COPA PIXEL'][i]
  const caption=i===4?savedCaption():[
    '1 jogador   •   Contra a CPU',
    '2 jogadores   •   Teclado ou controles',
    saved23&&!saved23.done?'A nova Copa substitui a atual.':
    (mode===1?'8 atletas':'8 times')+'   •   Mata-mata em 3 rodadas'
  ][i]
  g.save();g.translate(x,y)
  const border=sel?'#fffac2':'#d7c1ff'
  if(sel){g.shadowBlur=18;g.shadowColor='#ffab03'}
  frame(-2,-2,w+4,h+4,18,sel?'#ffbd14':'#220e46',border,2)
  g.shadowBlur=0
  const band=sel?grad(0,h,'#fff8aa','#ffda2d','#ffac0c'):grad(0,h,'#542a94','#321866','#201049')
  g.save();shape(3,3,w-6,h-6,13);g.clip()
  rect(0,0,w,h,band)
  panelEdge(w,h,sel)
  artStrip(i,h)
  rect(0,3,w,1,'#ffffff66')
  g.restore()
  const tx=214
  const accent=sel?plum:white
  text(name,tx,h*.5-(small?12:16),small?25:29,accent,327,'left')
  text(caption,tx,h*.5+(small?16:19),16,sel?'#51204e':'#e1d6ff',324,'left')
  const cx=w-29,cy=h*.5
  poly([cx-9,cy-13,cx-1,cy-13,cx+10,cy,cx-1,cy+13,cx-9,cy+13,cx+1,cy],sel?plum:'#e3c7ff')
  g.restore()
  buttons.push({x:x-2,y:y-3,w:w+4,h:h+6,choice:i,fn:()=>open(i)})
 }
 function panelEdge(w,h,sel){
  for(let j=0;j<4;j++){
   const x=w-64+21*j
   poly([x,0,x+14,0,x-28,h,x-42,h],sel?'#d75a041e':'#d4b7ff12')
  }
  for(let k=0;k<6;k++)for(let n=0;n<k;n++)rect(w-39+n*7,k*6+4,2,2,'#ffffff32')
 }
 function poster(){
  const {grad,text,frame,shape,panel,pale,rays}=ui25
  const x=27,y=91,w=284,h=378,tennis=mode===1
  const bar=tennis?248:316
  g.save();g.translate(x,y)
  frame(-2,-2,w+4,h+4,19,'#210938','#d8bfff',2)
  g.save();shape(3,3,w-6,h-6,14);g.clip()
  const sw=posters18.naturalWidth/2,sh=posters18.naturalHeight/2
  const height=Math.max(bar,w*sh/sw)
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
  if(mode===0)g.drawImage(card27,0,(bar-height)*.38,w,height);else g.drawImage(posters18,mode%2*sw+2,Math.floor(mode/2)*sh+2,sw-4,sh-4,0,tennis?-8:(bar-height)*.55,w,height)
  rect(0,bar-19,w,20,grad(bar-19,20,'#1c084500','#13052880'))
  rect(0,bar,w,h-bar,grad(bar,57,'#461d79','#170a3c'))
  rays(0,bar,w,62)
  rect(0,bar,w,2,colors[mode])
  const mid=bar+(tennis?26:31)
  text(sports[mode],22,mid+1,26,white,150,'left',3)
  panel(w-94,mid-16,76,32,10,'#110832')
  text(count()+' × '+count(),w-56,mid+1,18,['#62f4bf','#66e6ff','#ffac52','#ff90bd'][mode],70)
  if(tennis){
   const by=298,locked=continuing(),court=locked?(saved23.surface+saved23.groups.length-1)%4:arena23
   rect(0,by,w,82,grad(by,74,...[['#147cc0','#233880'],['#c4562b','#792e2e'],['#168764','#085054'],['#792bbd','#291567']][court]))
   rect(0,by,w,2,'#e6dfff7a')
   if(locked){
    text('PRÓXIMA QUADRA',w/2,by+17,13,'#fff5ac',202,'center',2)
    text(venues23[court],w/2,by+39,20,white,231,'center',3)
    text(courts23[court],w/2,by+60,13,pale,171,'center',2)
    buttons.push({x,y:y+by,w,h:h-by,choice:0,fn:()=>focus(0)})
   }else{
   text(venues23[arena23],w/2,by+23,19,white,183,'center',3)
   text(courts23[arena23],w/2,by+45,13,'#fff7b9',171,'center',2)
   for(let i=0;i<4;i++)panel(w/2-29+i*15,by+60,12,4,2,arena23===i?gold:'#ffffff6b')
   for(const d of [-1,1]){
    let mx=d===1?w-25:25
    panel(mx-16,by+15,32,45,9,'#19093dab')
    text(d===1?'▶':'◀',mx,by+39,19,white,25)
    buttons.push({x:x+mx-26,y:y+by,w:52,h:h-by,fn:()=>surface(d)})
   }
   buttons.push({x:x+51,y:y+by,w:w-102,h:h-by,fn:()=>surface(1)})
   }
  }
  g.restore();g.restore()
 }
 function render(){
  const {title,grad,tag,panel,text,hints,pale}=ui25
  const key=[mode,setting23,arena23,pad19.active,touch].join('|')
  if(cache?.key===key){g.drawImage(cache.img,0,0);buttons.push(...cache.targets);return}
  g.save();g.drawImage(sky,0,0,sky.width,sky.height*.59,0,0,960,540)
  rect(0,0,960,540,grad(0,540,'#18074765','#13043ca6','#0a063ade'))
  tag(25,21,126,43,'◀  Voltar',leave,'violet',18)
  title('ESCOLHA A PARTIDA',480,44,40,398)
  panel(789,21,145,43,13,'#180b42ed')
  cup(815,42,.34)
  text(titles+(titles===1?' TÍTULO':' TÍTULOS'),881,44,15,pale,91)
  poster()
  const opts=options()
  const gap=saved23?18:21,height=(378-(opts.length-1)*gap)/opts.length
  opts.forEach((id,k)=>row(id,91+k*(gap+height),height))
  rect(0,491,960,49,'#100731ee');rect(0,491,960,2,'#8b68da')
  if(touch)text(mode===1&&!continuing()?'Use as setas para trocar a quadra e toque no modo para jogar.':'Toque no modo de partida para continuar.',480,517,17,pale,892)
  else{
   const pad=pad19.active
   let pairs=[[pad?'D-PAD':'↑   ↓','Escolher']]
   if(mode===1&&!continuing())pairs.push([pad?'LB   RB':'◀  ▶','Trocar quadra'])
   hints([...pairs,[pad?'A':'ENTER','Confirmar'],[pad?'B':'ESC','Voltar']])
  }
  g.restore()
  const img=document.createElement('canvas');img.width=960;img.height=540
  img.getContext('2d').drawImage(c,0,0)
  cache={key,img,targets:buttons.slice()}
 }
 return {reset,render,key,hover}
})()

function trophy23(x,y,s){
 g.save();g.translate(x,y);g.scale(s,s)
 for(let d of [-1,1]){g.save();g.scale(d,1);rect(21,-29,21,26,'#ffad19');rect(26,-23,11,15,'#74347c');rect(18,-8,18,6,gold);g.restore()}
 rect(-6,4,12,26,'#f19727');rect(-17,25,34,8,gold);rect(-24,32,48,10,ink)
 poly([-28,-32,28,-32,22,0,10,12,-10,12,-22,0],'#ffb21d')
 rect(-30,-37,60,9,gold);rect(-22,-27,6,21,'#fff995');txt('★',0,-12,22,'#fffce2',3);g.restore()
}
function setupKey23(k){match26.key(k)}
function newCup23(){
 let opponents=cast.map((_,i)=>i).filter(i=>!squad.includes(i))
 for(let i=opponents.length-1;i;i--){let j=Math.floor(rand(0,i+1));[opponents[i],opponents[j]]=[opponents[j],opponents[i]]}
 let teams=[squad.slice()]
 for(let i=0;i<7;i++)teams.push(Array.from({length:count()},(_,k)=>opponents[(i+k*7)%opponents.length]))
 // Each side has a unique roster within its own team.
 for(let i=1;i<8;i++)if(new Set(teams[i]).size<count())teams[i]=opponents.slice(i-1,i-1+count())
 cup23={m:mode,teams,groups:[[0,1,2,3,4,5,6,7]],scores:[],surface:arena23,done:false}
 save23();openScreen('bracket')
}
function cupName23(i){return i==null?'A DEFINIR':mode===1?cast[cup23.teams[i][0]].toUpperCase():names23[i]}
function round23(){return cup23?.groups.length-1||0}
function simulate23(){
 const win=mode===2?11:7
 if(!mode)return [5,Math.floor(rand(0,5))]
 return [win,Math.floor(rand(2,win))]
}
function result23(a,b,pen=false){
 if(!cup23||locked23)return
 locked23=true
 do{
  let idx=round23(),list=cup23.groups[idx],next=[],scores=[]
  for(let i=0;i<list.length;i+=2){
   let game
   if(list[i]===0)game=[a,b,pen]
   else{game=simulate23();if(Math.random()<.5)game.reverse()}
   scores.push(game);next.push(list[i+(game[1]>game[0]?1:0)])
  }
  cup23.scores.push(scores);cup23.groups.push(next)
  cup23.done=next.length===1
 }while(!cup23.done&&!cup23.groups.at(-1).includes(0))
 if(cup23.done&&cup23.groups.at(-1)[0]===0)totals23(true)
 save23();frame?.remove();frame=null;paused=false;openScreen('bracket');window.focus()
}
function bracket23(){
 let d=cup23,k=round23(),won=d.done&&d.groups.at(-1)[0]===0
 g.drawImage(sky,0,0,960,540);rect(0,0,960,540,'#100934cf')
 txt('COPA PIXEL   •   '+sports[mode],480,35,29,gold,5)
 let label=d.done?(won?'VOCÊ É CAMPEÃO!':'CAMPEÃO • '+cupName23(d.groups[3][0])):rounds23[k]+'    /    '+cupName23(0)+'  ×  '+cupName23(d.groups[k][1])
 txt(label,480,71,19,white,3)
 for(let j=0;j<3;j++){
  const x=40+j*306,n=4>>j,step=312/n
  txt(rounds23[j],x+128,107,16,k===j?gold:cyan,3)
  for(let i=0;i<n;i++){
   let y=123+(i+.5)*step-32,pair=d.groups[j]?.slice(2*i,i*2+2)||[],r=d.scores[j]?.[i]
   if(j<2){let Y=y+32+(i%2?-1:1)*step/2;line(x+258,y+32,x+282,y+32,cyan);line(x+282,y+32,x+282,Y,cyan);line(x+282,Y,x+306,Y,cyan)}
   box(x,y,257,61,pair.includes(0)?'#463275':'#211b4e',pair.includes(0)?gold:'#6758ad')
   for(let a=0;a<2;a++){
    let id=pair[a],Y=y+16+a*29
    if(id!=null)actor(g,d.teams[id][0],0,x+22,Y+12,27)
    txt(cupName23(id),x+126,Y,15,id===0?gold:id==null?'#8d87ba':white,1,162)
    if(r)txt(r[a]+(r[2]?'p':''),x+231,Y,18,r[a]>r[1-a]?cyan:white)
   }
  }
 }
 trophy23(780,191,1)
 if(d.done)txt('TÍTULOS   '+totals23(),781,399,15,white)
 txt(d.done?(won?'TAÇA CONQUISTADA':'FIM DA CAMPANHA'):'VITÓRIAS   '+k+' / 3',782,368,16,gold,3)
 if(mode===1&&!d.done)txt(venues23[(d.surface+k)%4],781,399,15,white)
 btn(46,467,237,43,'VOLTAR',()=>menu23(mode),'#392576',16)
 btn(355,467,558,43,d.done?'NOVA COPA':'JOGAR  •  '+rounds23[k],cupGo23,gold,19)
}
function cupGo23(){
 if(cup23.done){cup23=null;select23(2);return}
 let r=round23();locked23=false;squad=cup23.teams[0].slice();hero=squad[0];second23=cup23.teams[cup23.groups[r][1]].slice()
 if(mode===1)courtSelect23(cup23.surface+r)
 begin23()
}
function backPick23(){
 if(duel&&pickSide){squad=first23.slice();hero=squad[0];slot=-1;pickSide=0;return}
 menu23(mode)
}
function start(){
 if(state==='pick'){
  if(mode===1)squad=[hero]
  if(squad.length!==count())return
  if(duel&&!pickSide){
   first23=squad.slice();pickSide=1;squad=[];slot=-1;hero=cast.findIndex((_,i)=>!first23.includes(i));return
  }
  if(duel){second23=squad.slice();squad=first23.slice();hero=squad[0];pickSide=0}
  if(format23===2){newCup23();return}
 }
 begin23()
}
window.ps23={get duel(){return duel},get cup(){return !!cup23},get stage(){return cup23?round23():0},result:result23}
window.ps23.foe=()=>cup23?cupName23(cup23.groups[round23()][1]):'Cometas'
function level23(){return cup23&&!cup23.done?round23():0}
function totals23(add=false){
 let key='pixel.sports.palmares.'+(mode||'queimada')
 try{
  let n=Number(localStorage.getItem(key)||0)
  if(add)localStorage.setItem(key,String(++n))
  return n
 }catch{return 0}
}

// Second player has an independent input state and may use a keyboard or gamepad.
let pTwo=null
const p2={keys:{},gp:[],gx:0,gy:0,spin:0,streak:0,cool:0}
function clear23(keep=false){
 Object.assign(p2,{hold:null,buffer:0,charge:0,cool:0,swipe:0,next:null})
 if(!keep)Object.assign(p2,{keys:{},gp:[],gx:0,gy:0,spin:0,had:false})
}
function padMove23(){let x=p2.gx||(+!!p2.keys.right)-(+!!p2.keys.left),y=p2.gy||(+!!p2.keys.down)-(+!!p2.keys.up);let m=Math.max(1,Math.hypot(x,y));return{x:x/m,y:y/m}}
function p2key23(evt,pressed){
 if(!duel||!(state==='game'))return false
 let k=({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyJ:'z',KeyK:'x',KeyL:'c',KeyI:'v',KeyU:'q',KeyO:'e',ShiftRight:'f',KeyP:'pause'})[evt.code]
 if(!k)return false
 evt.preventDefault();evt.stopImmediatePropagation()
 if(!evt.repeat){p2.keys[k]=pressed;button23(k,pressed)}
 return true
}
let devices24=[]
function device24(all,slot){
 if(!duel||!(state==='game'))return all[slot]
 for(const a of all)if(!devices24.includes(a.index)&&devices24.length<2)devices24.push(a.index)
 if(devices24[slot]!=null)return all.find(a=>a.index===devices24[slot])
}
function padTwo23(){
 if(!duel||!(state==='game'))return
 const gp=device24(Array.from(navigator.getGamepads?.()||[]).filter(v=>v?.connected!==false&&v?.buttons),1)
 if(!gp){if(p2.had){p2.had=false;p2.gp=[];p2.gx=p2.gy=0;p2.keys.f=false;clear23(true);
 if(!paused&&state==='game')pause()
}return}
 p2.had=true
 let a=Array.from({length:17},(_,i)=>!!(gp.buttons[i]?.pressed||gp.buttons[i]?.value>.45))
 let mx=a[15]-a[14]||gp.axes?.[0]||0,my=a[13]-a[12]||gp.axes?.[1]||0
 const m=Math.hypot(mx,my),gain=m>.2?Math.min(1,(m-.2)/.77)/m:0;p2.gx=mx*gain;p2.gy=my*gain
 for(let [i,k] of ['z','x','c','v','q','e',null,'f',null,'pause'].entries())if(k&&a[i]!==!!p2.gp[i]){
  p2.keys[k]=a[i];button23(k,a[i])
 }
 p2.gp=a
}
Object.assign(window.ps23,{pad:padTwo23,key:p2key23,move:padMove23,clear:clear23,p2})
function button23(k,down){
 if(state!=='game'||winner>=0)return
 if(k==='pause'&&down){pause();return}
 if(paused)return
 if(startCount>0){if(down&&['z','x'].includes(k)){startCount=0;sportsAudio.countStop();sportsAudio.whistle(0)}return}
 if(mode===0){dodge27.key(1,k,down);return}
 if(delay)return
 let p=pTwo,v=padMove23()
 if(!p)return
 if(!down){
  if(mode===1&&p2.hold===k){p2.hold=null;p2.action=k;p2.buffer=assist?1.05:.48;doSwing(p,.24)}
  if(mode===2&&k==='z'){
   if(p2.next?.k==='z')p2.next.up=true
   else if(owner===p&&charge>=0)shoot()
  }
  return
 }
 if(k==='q'&&mode!==1&&!ready&&owner!==p){
  let list=ps.filter(a=>a.j&&a!==p)
  const cost=a=>D(a,flight||owner||b)-280*((a.x-p.x)*v.x+(a.y-p.y)*v.y)/(D(a,p)||1)
  pTwo=list.sort((a,z)=>cost(a)-cost(z))[0];if(mode===3&&team)target=pTwo
  return
 }
 if(mode===2&&team&&flight?.kind==='pass'&&['z','x','v'].includes(k)){
  p2.next={who:flight.to,k,up:false};return
 }
 if(mode===1&&k==='v'){p2.spin=(p2.spin+1)%4;say('2P • '+['NORMAL','TOPSPIN','SLICE','LOB'][p2.spin]);return}
 if(k==='c'||k==='v'){
  if(p.recover9>0||mode===3&&(p.jump>0||p.timer5>0||p.dive9>0))return
  if(mode===2&&p===owner&&k==='v'){finish9(p);return}
  p.recover9=.59
  if(mode===1){p.dash9=.19;const k=Math.hypot(v.x,v.y)||1;p.dX=(v.x||(!v.y?Math.sign(b.x-p.x)||1:0))/k*805;p.dY=v.y/k*485}
  else if(mode===2&&p===owner){if(charge>=0||p.catch22>0)return;crossover24(p,v.x,v.y)}
  else if(mode===3&&k==='v'&&!ready){if(!dive24(p,v.x,v.y))return;p2.action='z';p2.buffer=assist?.68:.44}
  else if(mode===2||!ready){doJump(p,.54,54);impact(p,1,.54,-1);p.block9=.51}
  return
 }
 if(k!=='z'&&k!=='x')return
 if(mode===1){p2.hold=k;p2.charge=0;return}
 if(mode===3){p2.action=k;p2.buffer=assist?1.36:.49;return}
 if(owner===p){
  if(k==='x')pass(p)
  else if(Math.hypot(p.x-109,p.y-306)<=550)charge=0
  else say('2P • AVANCE PARA ARREMESSAR')
 }else if(k==='x'&&owner&&p2.cool<=0){p2.swipe=.25;p2.cool=.44}
}
function control23(dt){
 const p=pTwo
 if(!duel||!p)return
 p2.buffer-=dt;p2.cool-=dt
 if(p2.hold)p2.charge=Math.min(1,p2.charge+dt*1.65)
 if(p2.swipe>0){
  p2.swipe-=dt
  if(mode===2&&owner&&!team&&invuln<=0&&D(owner,p)<75&&D(p,b)<74){take(p);sportsAudio.fx('grab');p2.swipe=0}
 }
 let {x,y}=padMove23(),mag=Math.hypot(x,y),speed=mode===1?468:mode===2?274:306
 if(mode===2&&p===owner&&charge>=0)x=y=0
 if(p2.keys.f)speed=mode===1?152:98
 if(mode===1){y*=.74;if(ready&&p2.hold&&assist)x=y=0}
 let pace=speed*Math.min(1,Math.hypot(x,y))
 if(assist&&!p2.keys.f&&flight&&team&&mode!==2&&!ready&&(mode!==1||b.vy<0)&&(!mag||p2.hold||p2.buffer>0)){
  let a=mode===1?{x:clamp(b.tx-(p.fore21||1)*64,TN.WL+8,TN.WR-8),y:clamp(b.ty-14,TN.T-12,TN.NET-16)}:
    {x:flight.X+(flight.x-flight.X)*(flight.kind==='set'?.91:.85),y:flight.Y+(flight.y-flight.Y)*(flight.kind==='set'?.91:.85)}
  let d=D(p,a)
  if(d<(mode===1?675:505)&&(mode===1||!mag||(a.x-p.x)*x+(a.y-p.y)*y>-.48*mag*d)){x=a.x-p.x;y=a.y-p.y;pace=clamp((d-7)*15,0,p2.hold||p2.buffer>0?mode===1?548:392:mode===1?320:295)}
 }
 if(p.finish9||p.hang21>0||flight?.lift>0&&flight.hand===p)p.vx=p.vy=0
 else if(p.dash9>0){dash24(p,dt)}
 else move(p,p.x+x*90,p.y+y*90,pace,dt)
 if(mode===1)collideTennisPlayer(p)
 else courtLimit24(p)
}
function secondCatch23(p){
 pTwo=p
 const q=p2.next;p2.next=null
 if(q?.who===p){
  if(q.k==='x')pass(p)
  else if(q.k==='v'&&D(p,{x:109,y:306})<186)finish9(p)
  else if(D(p,{x:109,y:306})<550){charge=.16;if(q.up||q.k==='v')shoot()}
 }
}

function duelHud23(){
 box(675,11,164,37,'#651c53',pink);txt('2P   '+cast[pTwo.id].toUpperCase(),757,30,16,white,3,145)
}
function duelKeys23(){
 let names=mode===1?'REBATER   •   CORTAR   •   DESLIZAR   •   EFEITO':mode===2?'ARREMESSO   •   PASSE / ROUBO   •   DRIBLE / SALTO   •   BANDEJA':'LEVANTAR   •   SACAR / CORTAR   •   BLOQUEAR   •   MERGULHAR'
 txt(names,480,495,15,white,0,932)
 txt(pad19.active?'A    B    X    Y       LB   TROCAR       START   PAUSA':'1P   WASD   Z  X  C  V   Q              2P   SETAS   J  K  L  I   U              ESC   PAUSA',480,521,15,cyan)
}

function venue23(surface,slab){
 const clay=surface===1,grass=surface===2,night=surface===3
 g.drawImage(mural,0,clay?0:grass?627:314,1672,310,0,0,960,100)
 let seed=719+surface*249
 const rng=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const tone=clay?['#ecb35d','#f9ce7e','#ffeb9b']:grass?['#166457','#147054','#95e270']:['#120e40','#201352','#37dcfe']
 rect(0,92,960,388,tone[0])
 for(let i=0;i<24;i++){
  rect(0,92+i*17,960,8,tone[1])
  if(night)line(0,92+i*17,960,92+i*17,'#6b3ca1',1)
 }
 slab(-40,1000,62,512,clay?'#7d382b':grass?'#17483e':'#31b4da')
 slab(-33,993,64,511,clay?'#ac5437':grass?'#288153':'#221568')
 for(let i=0;i<35;i++)slab(-33,993,64+i*13,66+i*13,'#ffffff0c')
 for(let j=0;j<2;j++){
  g.save();if(j){g.translate(960,0);g.scale(-1,1)}
  if(clay){
   for(let u=0;u<5;u++){
    let xx=u%2?42:65,yy=142+u*79
    oval(xx+6,yy+15,36,25,'#75372853')
    for(let i=0;i<12;i++){
     g.beginPath();g.moveTo(xx,yy);g.arc(xx,yy,34,i*Math.PI/6,(i+1)*Math.PI/6);g.closePath()
     g.fillStyle=i%2?'#fff8d2':u%2?'#e44f3f':'#129da8';g.fill()
    }
    oval(xx,yy,5,5,'#ffc35c')
   }
  }else if(grass){
   for(let u=0;u<10;u++){
    let xx=38+u%2*35,yy=108+u*39
    oval(xx+4,yy+12,43,31,'#092c35')
    for(let i=0;i<28;i++){
     let a=i*2.399,r=Math.sqrt(i)*6
     oval(xx+r*Math.cos(a),yy+r*.77*Math.sin(a),11,11,['#0c453f','#177047','#27934b','#4ebc50'][i%4])
    }
    for(let i=0;i<8;i++)rect(xx+rng()*55-27,yy+rng()*24-17,5,5,i%2?'#fff3a1':'#ff7097')
   }
  }else{
   for(let u=0;u<12;u++){
    let yy=105+u*32
    for(let k=0;k<3;k++)poly([18+25*k,yy,35+25*k,yy,45+25*k,yy+8,35+25*k,yy+16,18+25*k,yy+16,28+25*k,yy+8],u%3===0?'#0eeffd':'#713dcb')
   }
  }
  let xx=clay?107:110
  rect(xx,104,17,359,ink);rect(xx+3,106,4,355,tone[2]);rect(xx+10,106,3,355,night?pink:'#fff0b0')
  g.restore()
 }
 const fill=clay?['#bc4d2d','#d96d3e','#f38d55']:grass?['#238748','#42a754','#64ba55']:['#382285','#5239b2','#273487']
 for(let i=0;i<18;i++)slab(98,862,88+22*i,110+22*i,grass?fill[i%2]:fill[1])
 if(night)for(let i=0;i<18;i++)slab(98,862,88+i*22,110+i*22,i%3?'#ffffff04':'#a96aff1d')
 if(clay)for(let i=0;i<18000;i++){let p=tv(98+rng()*764,88+rng()*396);rect(p.x,p.y,1+rng()*2,1,i%2?'#60231344':'#ffdd9549')}
 slab(164,796,178,394,night?'#12086b69':'#00164217')
 for(let i=0;i<10;i++){let y=106+i*38;rect(127,y,5,15,tone[2]);rect(828,y,5,15,tone[2])}
}

const images23=["./assets/images/196-d90822bb9e.webp", "./assets/images/197-7f1543055a.webp", "./assets/images/198-a6498555dd.webp", "./assets/images/199-56a66b10c4.webp", "./assets/images/200-24c908e07b.webp", "./assets/images/201-596677ae01.webp", "./assets/images/202-0b1f55cb4e.webp", "./assets/images/203-3683819585.webp"].map(src=>{let i=new Image();i.src=src;return i}),atlas23=[[[74,86,38,19,29],[71,86,33,21,29],[80,86,41,22,29],[71,86,33,21,29],[81,86,42,22,29],[88,86,46,25,29],[72,86,34,21,29],[72,86,37,18,29],[76,86,36,23,29],[83,85,43,23,29],[88,86,46,25,29],[89,86,46,26,29],[80,77,38,25,26],[78,80,37,24,27],[88,86,46,25,29],[84,86,44,23,29],[87,84,41,29,29],[94,83,49,28,28],[86,86,45,24,29],[100,83,52,31,28],[87,89,41,29,30],[97,90,50,30,31],[91,89,43,31,30],[68,67,32,19,23]],[[101,96,55,22,88],[84,96,42,18,88],[98,96,54,20,88],[85,96,43,18,88],[102,96,56,22,88],[108,96,59,25,88],[87,96,44,19,88],[97,96,53,20,88],[95,96,48,23,88],[94,95,52,18,87],[107,96,59,24,88],[107,96,59,24,88],[92,85,46,22,78],[92,89,46,22,82],[107,96,59,24,88],[102,96,56,22,88],[100,94,50,26,86],[101,93,55,22,86],[104,96,57,23,88],[103,92,56,23,85],[92,99,46,22,91],[115,101,63,28,93],[110,100,55,31,92],[76,75,38,14,69]],[[124,114,65,41,107],[104,114,50,36,107],[122,114,64,40,107],[103,114,49,36,107],[117,114,62,37,107],[124,114,65,41,107],[107,114,51,38,107],[112,114,59,35,107],[114,114,55,41,107],[109,113,58,33,106],[127,114,67,42,107],[126,114,67,41,107],[113,101,54,41,95],[114,106,55,41,100],[123,114,65,40,107],[120,114,63,39,107],[117,112,56,43,105],[121,111,64,39,104],[121,114,64,39,107],[127,109,67,42,102],[108,117,52,38,110],[126,120,67,41,113],[118,119,57,43,112],[100,89,48,34,84]],[[116,109,61,45,101],[105,109,50,45,101],[129,109,68,51,101],[111,109,53,48,101],[133,109,70,53,101],[131,109,69,52,101],[114,109,55,49,101],[111,109,59,42,101],[125,109,60,55,101],[121,108,64,47,100],[127,109,67,50,101],[133,109,70,53,101],[111,97,53,48,90],[118,101,57,51,93],[128,109,68,50,101],[126,109,67,49,101],[124,107,60,54,99],[130,106,69,51,98],[125,109,66,49,101],[148,105,78,60,97],[121,112,58,53,104],[133,114,70,53,105],[122,113,59,53,105],[96,85,46,40,79]],[[96,92,55,-7,0],[92,92,49,-3,0],[103,92,60,-8,0],[99,92,52,-2,0],[116,92,67,-9,0],[117,92,68,-9,0],[101,92,54,-3,0],[95,92,55,-7,0],[99,92,52,-2,0],[105,91,61,-8,0],[112,92,65,-9,0],[111,92,64,-8,0],[90,82,48,-3,0],[93,86,49,-2,0],[106,92,61,-8,0],[109,92,63,-8,0],[99,90,52,-2,0],[113,89,65,-8,0],[108,92,62,-8,0],[110,88,64,-9,0],[101,95,54,-3,0],[112,97,65,-9,0],[112,96,59,-3,0],[85,72,45,-2,0]],[[90,90,49,-4,0],[79,90,40,0,0],[92,90,50,-4,0],[85,90,43,0,0],[109,90,60,-5,0],[104,90,57,-5,0],[87,90,44,0,0],[88,90,48,-4,0],[91,90,46,0,0],[94,89,52,-5,0],[98,90,54,-5,0],[99,90,54,-4,0],[82,80,41,0,0],[85,84,43,0,0],[98,90,54,-5,0],[105,90,58,-5,0],[97,88,49,0,0],[108,87,59,-5,0],[99,90,54,-4,0],[109,86,60,-5,0],[92,93,46,0,0],[112,95,61,-5,0],[108,94,54,0,0],[93,70,47,0,0]],[[73,96,42,-5,0],[56,96,30,-2,0],[76,96,44,-6,0],[60,96,32,-2,0],[83,96,48,-6,0],[79,96,46,-6,0],[61,96,32,-1,0],[66,96,38,-5,0],[82,96,43,-2,0],[75,95,43,-5,0],[81,96,47,-6,0],[83,96,48,-6,0],[78,85,41,-2,0],[78,89,41,-2,0],[78,96,45,-6,0],[78,96,45,-6,0],[81,94,43,-2,0],[82,93,47,-6,0],[76,96,44,-6,0],[78,92,45,-6,0],[60,99,32,-2,0],[84,101,49,-7,0],[78,100,41,-2,0],[77,75,41,-2,0]],[[81,93,46,-5,0],[79,93,41,-1,0],[90,93,51,-6,0],[86,93,45,-2,0],[96,93,55,-7,0],[99,93,56,-6,0],[87,93,45,-1,0],[83,93,47,-5,0],[87,93,45,-1,0],[97,92,55,-6,0],[103,93,59,-7,0],[99,93,56,-6,0],[88,83,46,-2,0],[89,86,46,-1,0],[97,93,55,-6,0],[108,93,61,-7,0],[100,91,52,-2,0],[112,90,64,-8,0],[97,93,55,-6,0],[108,89,61,-7,0],[86,96,45,-2,0],[106,98,60,-7,0],[101,97,53,-2,0],[87,73,45,-1,0]]]
function frame23(C,id,row,x,y,h,d){
 const [w,r,o]=atlas23[row][id]
 C.save();C.translate(x,y);C.scale(d*h*.01,h*.01);C.imageSmoothingEnabled=true
 C.drawImage(images23[row],id%4*160+Math.floor((160-w)/2),(id>>2)*144+138-r,w,r,-o,-r,w,r)
 C.restore()
}
// Each half of the gait lands once and lifts once. Keep the original silhouettes in depth.
const trackSizes24=[[0.982,1.011,0.977,0.991,0.972,1.014,0.977,0.989],[0.947,1.036,0.976,0.984,0.936,1.026,0.977,0.993],[0.961,1.009,0.949,0.984,0.952,1.006,0.947,0.979],[0.962,1.009,0.975,0.978,0.951,0.989,0.978,0.977],[0.96,0.982,0.967,0.965,0.951,0.969,0.964,0.952],[0.917,0.948,0.916,0.931,0.907,0.944,0.917,0.939],[0.944,1.021,0.952,0.947,0.934,0.997,0.945,0.942],[0.919,0.96,0.94,0.932,0.911,0.964,0.937,0.921],[0.956,1.01,0.983,0.988,0.946,1.002,0.985,0.988],[0.972,1.035,0.979,0.996,0.963,1.019,0.978,0.986],[0.962,1.038,0.984,1.0,0.952,1.029,0.982,0.986],[0.985,1.05,0.994,0.999,0.975,1.043,0.993,0.988],[0.912,1.047,0.925,0.926,0.903,1.021,0.925,0.908],[0.942,0.999,0.94,0.957,0.931,0.996,0.937,0.959],[0.878,0.955,0.879,0.883,0.869,0.959,0.878,0.885],[0.993,1.059,0.989,1.005,0.981,1.049,0.99,0.991],[0.887,0.953,0.893,0.925,0.879,0.954,0.896,0.928],[0.998,1.019,0.974,1.012,0.988,0.988,0.97,0.991],[0.962,1.009,0.978,0.97,0.951,0.998,0.97,0.959],[0.96,0.991,0.952,0.952,0.951,0.96,0.952,0.934],[1.009,1.047,1.013,1.004,1.001,1.029,1.014,0.995],[1.067,1.075,1.075,1.075,1.058,1.075,1.075,1.069],[0.964,1.058,0.985,0.998,0.955,1.064,0.98,1.0],[0.975,1.062,1.058,0.99,0.975,1.062,1.066,0.996]]
function depth24(id,dir,fast){
 const i=[-1,1,0,1,-1,3,2,3][dir]
 return i===-1?1:trackSizes24[id][i+(fast?0:4)]
}
window.run23=function(C,id,dir,phase,fast,x,y,h){
 const side=dir===0||dir===4,d=dir>=3&&dir<=5?-1:1
 const u=(phase%1+1)%1
 if(!fast||!side){
  stride(C,id,dir,u,fast,x,y,h*depth24(id,dir,fast));return
 }
 const k=Math.floor(u*10),f=[5,4,6,-2,7,5,4,6,-2,7][k]
 const lift=[0,0,0,.008,.036,0,0,0,.008,.036][k]
 const scale=[1.035,1.005,.992,.918,1.005,1.035,1.005,.992,.918,1.005][k]
 const dx=[-.018,-.019,-.002,.003,.006,-.016,-.019,-.002,.003,.006][k]
 if(f<0)actor(C,id,-f,x+dx*d*h,y-h*lift,h*scale,d)
 else frame23(C,id,f,x+dx*d*h,y-h*lift,h*scale,d)
}
window.kick24=function(C,id,u,contact,x,y,h,d){
 // Plant, strike at actual release and follow through before resuming the run.
 let a=u<contact?.07+.45*u/contact:.52+.48*(u-contact)/(1-contact)
 if(a<.28)frame21(C,id,5,x,y,h,d)
 else if(a<.38)frame23(C,id,6,x,y,h,d)
 else perform(C,id,0,a,x,y,h,d)
}
window.rest24=function(C,id,dir,x,y,h,t){
 // Preserve the last depth-facing stance while waiting for a pass.
 const side=dir===0||dir===4
 if(side){actor(C,id,0,x,y,h,dir===4?-1:1);return}
 const ease=fxOn?Math.sin(t*3.8+id)*.012:0
 stride(C,id,dir,0,false,x,y,h*(1+ease)*depth24(id,dir,false))
}


function volFrame23(p,x,y,H,prepare=false){
 const d=p.j?-1:1
 let a=p.action5,u=1-p.timer5/p.span5
 if(prepare){
  const k=p.j?p2.action:action
  if(!flight||team!==p.j||flight.lift>0||flight.u<.42||D(p,b)>174){
   actor(g,p.id,0,x,y,H,d);return
  }
  a=k==='x'?2:hits?0:5;u=0
 }
 let row
 if(a===5)row=0
 else if(a===1)row=u<.105||u>.8?1:2
 else if(a===2)row=u<.2?1:u<.84?3:0
 else row=u<.23||u>.69?1:2
 if(!prepare&&!p.jump&&u>.7&&p.run){
  stride(g,p.id,p.view,p.phase,p.gaitFast,x,y,H);return
 }
 if(!prepare&&u>.88&&!p.jump){actor(g,p.id,0,x,y,H,d);return}
 frame23(g,p.id,row,x,y,H,d)
}
function dive24(p,vx,vy,auto=false){
 if(p.jump>0||p.dive9>0||p.block9>0||p.timer5>0)return false
 let aimed=!!(vx||vy)
 if(!aimed){
  const goal=assist&&flight&&p.j===team?flight:b
  vx=goal.x-p.x;vy=goal.y-p.y
 }
 const len=Math.hypot(vx,vy)||1
 let speed=auto?625:525
 p.dash9=p.fullDash24=auto?clamp((len-32)/speed,.06,.16):!aimed?clamp((len-19)/speed,.065,.23):.23
 p.dive9=.45;p.dX=vx/len*speed;p.dY=vy/len*speed
 p.dir=vx===0?(p.j?-1:1):Math.sign(vx)
 return true
}
function receive24(p,f,zone,d){
 const v=p.j?p2:{action,buffer}
 if(p.block9>.06&&f.kind==='return'&&p.jump<.50&&Math.abs(p.x-480)<92&&
    Math.abs(b.x-p.x)<55&&Math.abs(b.y-p.y)<55&&b.z>55&&b.z<142){
  sportsAudio.fx('hit');hit('x');netShake=.7;arenaFX.impact(480,b.y-70,1,5);say('BLOQUEIO!');return true
 }
 if(assist&&f.kind==='return'&&v.buffer>0&&f.u>.76&&b.z<72&&d>=74&&d<142&&!p.dive9&&v.action==='z'){
  const ahead=Math.min(.08,f.dur-f.age)
  dive24(p,b.x+f.vx*ahead-p.x,b.y+f.vy*ahead-p.y,true)
 }
 const can=zone||assist&&f.u>(f.kind==='set'?.62:.53)&&b.z<136
 if(v.buffer>0&&can){
  let limit=(assist?(f.u<.82?54:f.u<.94?71:90):96)+boost9(p.id,2)*5+boost9(p.id,3)*2
  if(p.dive9>0){
   if(f.u<.985&&p.dash9>0&&d>46)return false
   limit+=32
  }
  if(d<limit){
   hit(v.action);return true
  }
 }
 if(assist&&v.buffer<=0&&zone&&d<72&&f.kind==='return'&&b.z<64){hit(hits<2?'z':'x');return true}
 return false
}


function volleyStart23(f,p,from){
 const row=p.action5===5?0:p.action5===2?3:2
 const [,h,,x,z]=atlas23[row][p.id]
 let jump=p.jump>0?p.jumpH*Math.sin(Math.PI*Math.max(0,p.jump-f.wind8)/p.jumpMax):0
 if(p.dive9<=0||!p.dive9){f.X=p.x+(p.j?-1:1)*x*.71;f.Y=p.y;f.Z=z*.71+jump+(row===0?6:1)}
 f.grip23=from
 if(f.kind==='return'){
  const u=clamp((480-f.X)/(f.x-f.X),.03,.97)
  f.peak=Math.min(152,Math.max(f.peak,(75-f.Z*(1-u)-f.z*u)/(4*u*(1-u))))
 }
 f.gravity=8*f.peak/(f.dur*f.dur);f.vz=(f.z-f.Z)/f.dur+f.gravity*f.dur/2
 f.vx=(f.x-f.X)/f.dur;f.vy=(f.y-f.Y)/f.dur
 carry22(from)
}
function volleyGrip23(f,u){
 const v=1-(1-u)**2,a=f.grip23
 b.x=a.x+(f.X-a.x)*v;b.y=a.y+(f.Y-a.y)*v
 b.z=a.z+(f.Z-a.z)*v+Math.sin(Math.PI*u)*(f.hand.action5===2?9:-4)
}
// Idle dribble. The upper arm, torso, hair and both shoes stay registered.
// The forearm is read from the very same sprite and pivots about its elbow.
const HB=59
function idle23(p,phase){
 const [w,h,o,dx,dy]=points22[4][p.id],cx=dx+o,cy=h-dy-2
 const joint=cx-(p.id===23?9:13),jy=cy+3
 const angle=.11+.46*Math.cos(phase*2*Math.PI-.68)
 const px=joint+(cx-joint)*Math.cos(angle)-(cy-jy)*Math.sin(angle)
 const py=jy+(cx-joint)*Math.sin(angle)+(cy-jy)*Math.cos(angle)
 return {w,h,o,joint,jy,angle,x:(px-o)*HB/100,z:(h-py)*HB/100-6.4}
}
function idleDraw23(p,X,Y,H,d){
 let {w,h,o,joint,jy,angle}=idle23(p,bounceTime),id=p.id
 let L=id%4*160+Math.floor((160-w)/2),T=(id>>2)*128+122-h
 const x=Math.floor(joint),a=Math.max(0,jy-13),b=Math.min(h,jy+10),image=moves22[4]
 g.save();g.translate(X,Y);g.scale(d*H*.01,H*.01);g.translate(-o,-h);g.imageSmoothingEnabled=true
 g.drawImage(image,L,T,x+1,h,0,0,x+1,h)
 if(a>0)g.drawImage(image,L+x+1,T,w-x-1,a,x+1,0,w-x-1,a)
 if(b<h)g.drawImage(image,L+x+1,T+b,w-x-1,h-b,x+1,b,w-x-1,h-b)
 g.translate(x,jy);g.rotate(angle)
 g.drawImage(image,L+x-3,T+a,w-x+3,b-a,-3,a-jy,w-x+3,b-a)
 g.restore()
}
function stillBall23(p,a,d){
 const palm=idle23(p,a),exit=a>.56,edge=exit?.57:.34
 const v=clamp(exit?(1-a)/(1-edge):a/edge,0,1)
 let drop=(1-v)**1.75
 return {x:d*(palm.x+drop*1.8),z:Math.max(7,palm.z-(palm.z-7)*drop)}
}

function air21(p,X,Y,H){
 const a=p.finish9,u=a?a.age/a.dur:1,d=p.j?-1:1
 if(u<.135)draw22(p,1,d,X,Y,H)
 else frame21(g,p.id,2,X,Y,H,d,0)
}
function dig21(p,x,y,h){
 const u=1-p.dive9/.45,d=p.dX===0?(p.j?-1:1):p.dX<0?-1:1
 if(u<.09||u>.82){frame23(g,p.id,0,x,y,h,d);return}
 frame21(g,p.id,3,x,y-12*Math.sin(Math.PI*(u-.09)/.73),h,d)
}
function basketLane21(p,q){
 const dx=q.x-p.x,dy=q.y-p.y,d=dx*dx+dy*dy||1
 let gap=90
 for(let o of ps)if(o.j!==p.j){
  const t=((o.x-p.x)*dx+(o.y-p.y)*dy)/d
  if(t>.13&&t<.95)gap=Math.min(gap,Math.hypot(o.x-p.x-t*dx,o.y-p.y-t*dy))
 }
 return gap
}
function aim21(){
 if(!assist||team||delay||paused||startCount||(!ready&&!hold9&&buffer<=0))return
 const ax1=ax(),ay1=ay()
 if(!ax1&&!ay1)return
 let x,y
 if(mode===1){
  const even=(points[0]+points[1])%2===0
  let mid=even?325:635
  let q=tv(ready?mid+ax1*126:480+ax1*(290+clamp(1-(active.y-TN.NET)/(TN.B-TN.NET),0,1)*74),ready?TN.ST+clamp(34+ay1*22,12,58):ay1>.16?TN.NET-65:ay1<-.16?TN.T+30:TN.T+52)
  x=q.x;y=q.y
 }else if(mode===3&&(action==='x'||hits===2||ready)){
  x=dx()<0?567:dx()>0?849:732;y=305+dy()*115
 }else return
 g.save();g.lineWidth=2;g.strokeStyle=gold;g.beginPath();g.ellipse(x,y,18,8,0,0,Math.PI*2);g.stroke();oval(x,y,5,3,gold);g.restore()
}

function sportPose(p,row,phase,x,y,dir,H=71){
 const idx=Math.min(11,Math.max(0,Math.floor(phase*12))),sz=H*(p.id===23?1.87:1.30)
 g.save();g.translate(x,y);g.scale(dir,1);g.imageSmoothingEnabled=true
 g.drawImage(sports8[p.id],idx*112,row*112,112,112,-sz*.5,-sz*.945,sz,sz)
 g.restore()
}
// Basketball • artwork and ball anchors use the same origin at the shoes.
const moves22=["./assets/images/204-61775c4aa5.webp", "./assets/images/205-8c2fcf6a33.webp", "./assets/images/206-445bad3727.webp", "./assets/images/207-0a904aabb0.webp", "./assets/images/208-48d3b12aeb.webp", "./assets/images/209-ff071c61eb.webp", "./assets/images/210-813da115ed.webp", "./assets/images/211-4068112740.png"].map(src=>{const img=new Image();img.src=src;return img}),points22=[[[99,95,44,45,45],[88,95,35,43,45],[105,95,47,48,45],[94,95,39,45,45],[114,95,58,46,45],[112,95,47,55,45],[98,95,41,47,45],[103,95,53,40,45],[105,95,45,50,45],[112,94,50,52,44],[111,95,50,51,45],[118,95,58,50,45],[101,85,44,47,40],[101,88,47,44,41],[114,95,54,50,45],[108,95,50,48,45],[114,93,54,50,44],[112,92,55,47,43],[110,95,50,50,45],[122,91,60,52,43],[108,98,45,53,46],[121,100,58,53,47],[118,99,53,55,47],[93,74,33,50,35]],[[78,95,41,17,35],[64,95,29,15,35],[84,95,46,18,35],[68,95,31,17,35],[84,95,50,14,35],[89,95,46,23,35],[67,95,34,13,35],[77,95,45,12,35],[80,95,39,21,35],[82,94,48,14,34],[88,95,47,21,35],[91,95,54,17,35],[82,85,42,20,31],[82,88,46,16,32],[90,95,51,19,35],[93,95,48,25,35],[87,93,45,22,34],[97,92,58,19,34],[90,95,52,18,35],[97,91,58,19,33],[81,98,37,24,36],[101,100,59,22,37],[92,99,45,27,36],[73,74,31,21,31]],[[110,93,44,53,46],[94,93,31,50,46],[108,93,46,49,46],[101,93,35,53,46],[131,93,62,56,46],[123,93,49,61,46],[103,93,39,51,46],[109,93,48,48,46],[111,93,42,56,46],[113,92,50,50,45],[117,93,49,55,46],[118,93,53,52,46],[112,83,44,55,41],[118,86,50,55,42],[124,93,52,59,46],[126,93,50,63,46],[119,91,46,60,45],[132,90,62,57,44],[124,93,52,59,46],[137,89,64,60,44],[118,96,42,63,47],[137,98,63,61,48],[134,97,54,67,48],[111,73,38,58,45]],[[109,93,44,58,47],[98,93,32,59,47],[117,93,50,60,47],[106,93,37,62,47],[127,93,60,60,47],[133,93,53,73,47],[107,93,41,59,47],[108,93,48,53,47],[119,93,45,67,47],[120,92,53,60,46],[128,93,54,67,47],[126,93,57,62,47],[106,83,41,58,42],[110,86,46,57,43],[116,93,49,60,47],[122,93,49,66,47],[119,91,46,66,46],[131,90,62,62,45],[121,93,51,63,47],[120,89,56,57,45],[118,96,42,69,48],[125,98,58,60,49],[129,97,52,70,49],[115,73,39,69,37]],[[101,95,44,44,39],[102,95,41,48,41],[105,95,47,45,41],[96,95,39,44,39],[113,95,58,42,39],[115,95,48,54,39],[99,95,42,44,39],[98,95,50,35,39],[104,95,45,46,41],[106,94,48,45,39],[112,95,50,49,41],[112,95,55,44,39],[98,85,43,42,35],[104,88,49,42,37],[107,95,50,44,39],[111,95,51,47,44],[104,93,49,42,41],[110,92,54,43,39],[110,95,50,47,41],[115,91,56,46,39],[107,98,45,49,39],[117,100,56,48,44],[112,99,50,49,42],[106,74,38,55,45]],[[95,89,42,43,15],[101,89,40,51,15],[98,89,44,44,15],[107,89,44,53,15],[113,89,58,45,15],[106,89,45,51,15],[110,89,46,54,15],[102,89,52,40,15],[102,89,44,48,15],[114,88,51,53,15],[108,89,49,49,15],[106,89,52,44,15],[104,79,46,48,14],[99,83,47,42,14],[112,89,53,49,15],[112,89,52,50,15],[103,87,48,45,15],[119,86,58,51,15],[110,89,50,50,15],[123,85,60,53,15],[113,92,47,56,16],[114,93,55,49,16],[121,93,54,57,16],[108,69,39,59,12]],[[93,101,48,29,85],[83,101,38,29,85],[105,101,55,34,85],[86,101,38,32,85],[96,101,48,32,85],[109,101,61,32,85],[88,101,40,32,85],[97,101,47,34,85],[96,101,45,35,85],[95,100,49,30,84],[107,101,58,33,85],[106,101,58,32,85],[89,90,45,28,74],[98,94,50,32,78],[109,101,61,32,85],[107,101,59,32,85],[102,99,53,33,83],[103,98,56,31,82],[105,101,57,32,85],[102,97,54,32,81],[100,104,45,39,88],[122,106,66,40,90],[115,105,58,41,89],[74,79,27,31,63]]]
function jump22(p){
 return p.jump>0?(p.jumpH||42)*Math.sin(Math.PI*p.jump/(p.jumpMax||.55)):0
}
function hand22(p,row,d,x=0,y=0){
 const m=points22[row][p.id]
 return {x:p.x+d*(x+m[3]*.59),y:p.y,z:jump22(p)+m[4]*.59+y}
}
function carry22(pt){b.x=pt.x;b.y=pt.y;b.z=pt.z}
function draw22(p,row,d,X,Y,H,x=0,y=0){
 const [w,h,o]=points22[row][p.id],id=p.id
 g.save();g.translate(X+d*x,Y-y);g.scale(d*H/100,H/100)
 g.imageSmoothingEnabled=true
 g.drawImage(moves22[row],id%4*160+Math.floor((160-w)/2),(id>>2)*128+122-h,w,h,-o,-h,w,h)
 g.restore()
}
function motion22(p){
 const f=flight,d=p.j?-1:1
 if(f?.from22===p&&f.wind22>0){
  const u=1-f.wind22/f.prep22
  if(f.gather22&&u<.32)return [2,f.in22,-4,0]
  if(f.kind==='shot')return [6,d,0,0]
  if(u<.53)return [1,f.dir22,u*4,0]
  return [2,f.dir22,(u-1)*10,0]
 }
 if(owner===p){
  if(charge>=0)return [charge<.085?1:6,d,0,0]
  if(p.catch22>0){
   const u=1-p.catch22/.174
   return u<.39?[2,p.in22,-u*16,0]:[1,p.in22,(1-u)*5,0]
  }
  if(startCount>0||p.tip24)return [1,d,0,0]
  if(!p.drRun22&&!p.dash9)return [4,p.dir||d,0,0]
  return null
 }
 if(f?.from22&&f.kind==='pass'&&f.to===p&&f.wind22<=0&&f.dur-f.age<.18)
  return [0,f.recv22,0,0]
 if(p.end22>0){
  if(p.shot22)return [7,d,0,0]
  return [3,p.out22,Math.max(-4,6*(p.end22/.148-1)),0]
 }
 if(p===pTwo&&p2.swipe>0&&owner&&!team)return [0,owner.x<p.x?-1:1,0,0]
 if(p===active&&swipe20>0&&owner?.j)return [0,owner.x<p.x?-1:1,0,0]
 if(p.jump>0&&p.timer5>0&&p.action5===1)return [7,b.x<p.x?-1:1,0,0]
 return null
}
function held22(){
 if(mode!==2||delay)return false
 const p=owner||(flight?.wind22>0&&flight.from22)
 if(flight?.finisher?.finish9&&flight.finisher.finish9.age/flight.finisher.finish9.dur<.135)return true
 if(!p||p.finish9||p.hang21>0)return false
 const row=motion22(p)?.[0]
 return row===1||row===2||row===6
}
function animate22(p,X,Y,H){
 let a=motion22(p)
 if(a){
  if(a[0]===4)idleDraw23(p,X,Y,H,a[1]);else if(a[0]===7)frame21(g,p.id,2,X,Y,H,a[1])
  else draw22(p,a[0],a[1],X,Y,H,a[2],a[3])
  return true
 }
 if(p!==owner)return false
 const dir=p.ballDir??(p.j?4:0)
 // One complete stride cycle per bounce, palm forward at the apex.
 const face=hand9<0&&(dir===2||dir===6)?-1:1
 g.save();g.translate(X,Y);g.scale(face,1)
 stride(g,p.id,dir,(bounceTime+.53)%1,p.fast22,0,0,H)
 g.restore()
 return true
}
function dribble22(p,dt){
 const dx=p.x-p.px,dy=p.y-p.py,speed=Math.min(500,Math.hypot(dx,dy)/Math.max(dt,1e-5))
 const running=p.dash9>0||speed>(p.drRun22?15:36)&&(!(p.push24&&!p.wants24)||(p!==active&&p!==pTwo))
 if(!running&&p.drRun22)p.rest24=(p.rest24||0)+dt
 else p.rest24=0
 p.drRun22=running||p.drRun22&&p.rest24<.04
 if(speed>144)p.fast22=true
 else if(speed<100)p.fast22=false
 if(running&&speed>16){
  let a=Math.atan2(dy,dx)*4/Math.PI
  if(p.ballDir==null||Math.abs((a-p.ballDir+12)%8-4)>.645)p.ballDir=(Math.round(a)+8)%8
 }
 const dir=p.ballDir??(p.j?4:0),straight=dir===2||dir===6
 let d=straight?hand9:dir>=3&&dir<=5?-1:1
 p.dir=d
 if(charge>=0||p.catch22>0){
  carry22(hand22(p,...motion22(p)));bounceTime=.49;return
 }
 const old=bounceTime
 const pace=p.drRun22?clamp(speed/(p.fast22?103:75),1.42,3.65):1.82
 bounceTime=(old+dt*pace)%1
 const a=bounceTime,arc=4*a*(1-a)
 let x,z,y=0
 if(!p.drRun22){
  const at=stillBall23(p,a,d);x=at.x;z=at.z
 }else{
  const row=[0,2,1,2,0,3,4,3][dir]
  const offset=p.fast22?[32,18,25,24,17]:[25,16,21,21,16]
  const top=p.fast22?[25,23,25,22,21]:[18,18,20,18,16]
  const k=p.id===23?1.16:1
  x=d*k*.835*(offset[row]+(1-arc)*7)
  y=[0,4,6,4,0,-3,-5,-3][dir]
  z=7.5+(top[row]*.83+y-7.5)*arc
  if(p.dash9>0){
   const u=1-p.dash9/.15,c=u*u*(3-2*u),start=p.startSide24??x
   x=start+(x-start)*c-Math.sign(start)*Math.sin(Math.PI*u)*16
   y+=Math.sin(Math.PI*u)*7;z=7.5+12*Math.abs(2*u-1)
  }
 }
 // Change hands through a low bounce, including diagonal, stop and dash transitions.
 const prevX=b.x-p.px,prevY=b.y-p.py,prevZ=b.z-jump22(p)
 const gap=x-prevX,reach=Math.min(1,dt*520/Math.max(.01,Math.abs(gap)))
 const lateral=prevX+gap*reach
 if(Math.abs(gap)>8)z=Math.min(z,7.5+.31*Math.abs(lateral))
 b.x=p.x+lateral
 b.y=p.y+prevY+clamp(y-prevY,-dt*155,dt*155)
 b.z=jump22(p)+Math.max(7,prevZ+clamp(z-prevZ,-dt*290,dt*290))
 if(a<old&&!p.dash9){sportsAudio.bounce(.52);arenaFX.emit(b.x,b.y,6,2,1,.46);pop(3,b.x,b.y,39,0,.2)}
}


function prep22(p,d,sec){
 const f=flight
 f.from22=p;f.dir22=d;f.gather22=p.catch22>.099;f.in22=p.in22
 f.prep22=f.wind22=sec+(f.gather22?.048:0)
 p.turn22=p.timer5=p.swing=p.end22=p.catch22=p.free22=0;p.dash9=0
 carry22(hand22(p,...motion22(p)))
}
function wind22(f,dt){
 const p=f.from22,d=f.dir22
 f.wind22=Math.max(0,f.wind22-dt)
 if(f.wind22>0){carry22(hand22(p,...motion22(p)));return true}
 p.shot22=f.kind==='shot';p.end22=p.shot22?.245:.148;p.out22=d
 if(p.shot22){
  const h=rect21[2][p.id]
  carry22({x:p.x+d*(h[3]*.59+3),y:p.y,z:jump22(p)+h[4]*.59+4})
  arenaFX.impact(b.x,b.y-b.z,true,2);pop(4,b.x,b.y-b.z,102,p.j?Math.PI:0,.3)
 }else{
  carry22(hand22(p,2,d))
  sportsAudio.fx('grab')
 }
 trace=[];f.X=b.x;f.Y=b.y;f.Z=b.z
 f.vx=(f.x-b.x)/f.dur;f.vy=(f.y-b.y)/f.dur;f.vz=(f.z-b.z)/f.dur+f.gravity*f.dur*.5
 return false
}
function passStep22(f,dt){
 f.age=Math.min(f.dur,f.age+dt)
 const u=f.u=f.age/f.dur,q=f.to,pt=hand22(q,2,f.recv22)
 const x=f.X+(pt.x-f.X)*u,y=f.Y+(pt.y-f.Y)*u,z=f.Z+(pt.z-f.Z)*u+4*f.peak*u*(1-u)
 if(dt>0){f.vx=(x-b.x)/dt;f.vy=(y-b.y)/dt;f.vz=(z-b.z)/dt}
 b.x=x;b.y=y;b.z=z;return u>=1-1e-6
}
function ball22(){
 // The ball is already painted between the fingers during the grip frames.
 if(held22())return
 let pass=flight?.from22&&flight.kind==='pass'
 let r=pass?7.1+.94*Math.pow(2*flight.u-1,4):7
 let angle=pass?flight.dir22*flight.u*3.9:owner?(owner.dir||1)*(bounceTime-.5)*2.15:clock*5
 g.save();g.translate(b.x,screenBall5(b.y,b.z));g.rotate(angle)
 g.imageSmoothingEnabled=true;g.drawImage(moves22[7],-r,-r,r*2,r*2)
 g.restore()
}

function gesture(p,x,y,H){
 let u=1-p.timer5/p.span5,r=p.action5
 if(mode===2&&r!==1)u=(r===3?.33:.25)+u*(r===3?.67:.75)
 sportPose(p,r,u,x,y,p.facing5,H)
}
function liftHeight8(p){
 return [73,71,72,72,77,77,76,74,76,74,74,74,65,65,74,69,72,75,78,74,79,82,83,56][p.id]
}
function hold8(p,d=.19){
 let f=flight;f.lift=f.wind8=d;f.hand=p;f.low8=b.z-(p.action5===2?50:p.action5===1?35:p.action5===5?9:21);b.z=f.low8
}
function tv(x,y){
 let d=(y-88)/396,scale=.81+.37*d
 return {x:480+(x-480)*.584*scale,y:98+364*d*(.84+.16*d),scale}
}
function impact(p,row,len,dir){p.action5=row;p.timer5=p.span5=len;p.facing5=dir}
function tennisH5(p){return tv(p.x,p.y).scale*56}
let court5
function meridia(){
 if(!court5){
 g.drawImage(mural,0,627,1672,311,0,0,960,95)
 rect(0,94,960,388,'#14416a')
 function slab(a,z,l,r,col){
  let points=[[a,l],[a,r],[z,r],[z,l]].map(([x,y])=>tv(x,y))
  poly(points.flatMap(p=>[p.x,p.y]),col)
 }
 function paint(a,b,c,d,w=3,col='#f9feff'){
  let j=tv(a,b),k=tv(c,d);line(j.x,j.y,k.x,k.y,col,w)
 }
 if(arena23)venue23(arena23,slab);else{
 for(let i=0;i<16;i++)slab(-600,1560,44+i*30,74+i*30,i%2?'#108875':'#158f79')
 slab(-100,1060,46,518,'#083e59')
 slab(-89,1049,46,518,'#13758a')
 for(let i=0;i<30;i++)slab(-89,1049,46+i*16,47+i*16,'#a2f8ff14')
 for(let d of [-1,1]){
  let x=480+d*395
  g.save();g.translate(x,286);g.rotate(-d*Math.PI/2)
  rect(-192,-39,385,78,'#101849');rect(-192,-35,385,70,'#382580')
  rect(-192,-32,385,3,'#7856ca');rect(-192,29,385,3,'#7856ca')
  txt('★   MERIDIA   ★',0,1,28,gold,5);g.restore()
  for(let i=0;i<15;i++){
   let X=480+d*(460+Math.sin(i)*4),Y=104+i*27
   oval(X,Y+6,24,19,'#103a53');oval(X,Y,22,18,'#07634e');oval(X-3,Y-5,17,12,'#3ca44a')
   for(let j=0;j<9;j++)rect(X-15+Math.random()*27,Y-15+Math.random()*20,5,5,['#f65aac','#ffdb84','#ffe2ff'][j%3])
  }
 }
 let m=g.createLinearGradient(0,92,0,476);m.addColorStop(0,'#1478ac');m.addColorStop(.54,'#198cc3');m.addColorStop(1,'#1261a6')
 slab(98,862,88,484,m);slab(164,796,178,394,'#0c4d8f50')
 for(let i=0;i<16;i+=2)slab(98,862,88+i*24.75,88+(i+1)*24.75,'#b7f7ff0c')
 for(let i=0;i<13200;i++){
 let p=tv(98+Math.random()*764,88+Math.random()*396)
 rect(p.x,p.y,1.8,1.1,i%2?'#ffffff13':'#001c4a15')
 }
 }
 for(let i of [98,164,796,862])paint(i,88,i,484)
 for(let i of [88,484]){paint(98,i,862,i);paint(480,i,480,i+(i===88?6:-6))}
 for(let i of [178,394])paint(164,i,796,i)
 paint(480,178,480,394)
 court5=document.createElement('canvas');court5.width=960;court5.height=480;court5.getContext('2d').drawImage(c,0,0)
 }
 g.drawImage(court5,0,0);arenaFX.ambient(g,1);life11.venue(1)
 if(fxOn)for(let j=0;j<14;j++)oval((t*18+j*237)%960,(t*26+j*73)%473,3,1.6,'#ffd3f3b0')
 let a=tv(76,286),z=tv(884,286),ny=a.y,wiggle=netShake*5*Math.sin(t*50)
 poly([a.x,ny,z.x,ny,z.x+16,ny+10,a.x+10,ny+10],'#04275066')
 rect(a.x,ny-29,z.x-a.x,29,'#092952ad')
 for(let i=a.x;i<z.x;i+=7)line(i,ny,i+wiggle,ny-29,'#e2f7ff70',1)
 for(let i=0;i<5;i++)line(a.x,ny-i*6,z.x,ny-i*6,'#c3eaff94',1)
 for(let x of [a.x,z.x]){oval(x,ny,9,4,ink);rect(x-5,ny-38,10,38,ink);rect(x-3,ny-36,6,35,gold)}
 g.beginPath();g.moveTo(a.x,ny-32);g.quadraticCurveTo(480,ny-24+wiggle,z.x,ny-32);g.strokeStyle=white;g.lineWidth=4;g.stroke()
 for(let j of marks){let p=tv(j.x,j.y);g.save();g.globalAlpha=Math.max(0,j.life);oval(p.x,p.y,9,4,white);g.restore()}
 if(assist&&flight&&!delay&&!b.bounces){
  let p=tv(flight.x,flight.y)
  g.beginPath();g.ellipse(p.x,p.y,12+19*(1-flight.u),6+9*(1-flight.u),0,0,7)
  g.strokeStyle=flight.u>.65?cyan:gold;g.lineWidth=3;g.stroke();oval(p.x,p.y,5,3,white)
 }
 aim21()
 let pos=tv(b.x,b.y)
 if(!delay&&b.c21&&b.age<.123&&!b.bounces){
  const k=(1-b.age/.123)**2
  pos.x+=b.c21.x*k;pos.y+=b.c21.y*k
 }
 arenaFX.trail(g,pos.x,screenBall5(pos.y,b.z),flight&&!delay,b.power)
 if(hold9&&ready)arenaFX.orbit(g,pos.x,screenBall5(pos.y,b.z),force9)
 oval(pos.x,pos.y,10,4,'#0a204d80')
 for(let p of ps.slice().sort((a,b)=>a.y-b.y)){
  let q=tv(p.x,p.y),dir=p.timer5>0?p.facing5:p.j?-1:1,H=tennisH5(p),x=q.x,y=q.y-(p.jump>0?p.jumpH*Math.sin(p.jump/p.jumpMax*Math.PI):0)
  if(fxOn&&!delay&&p.dash9>0&&p.run){
   g.save()
   for(let j=1;j<=3;j++){let past=tv(p.x-j*.042*p.dX,p.y-j*.042*p.dY);g.globalAlpha=.25/j;stride(g,p.id,p.view,p.phase,p.gaitFast,past.x,past.y,H)}
   g.restore()
  }
  if(!delay)arenaFX.run(g,p,x,q.y,p.gaitSpeed,p.gaitFast,p.jump>0,p===active,p.vx*.6,p.vy)
  aura9(g,p.id,x,q.y,H);oval(x,q.y,23,7,p.j?pink:gold);oval(x,q.y,18,5,'#13214c98')
  let sw=p.timer5>0?1-p.timer5/p.span5:0
  if(delay>0&&p.j!==team)victory9(p,x,y,H);else if(delay>0)actor(g,p.id,7,x,y,H,dir)
  else bat21(p,x,y,H,dir,sw)
  if(duel&&p.j)poly([x-8,y-H-12,x+8,y-H-12,x,y-H-2],pink);if(!p.j)poly([x-8,y-H-12,x+8,y-H-12,x,y-H-2],gold)
 }
 if(flight&&!delay&&b.age>.055){
  let u=tv(b.x-b.vx*.016,b.y-b.vy*.016)
  shine(g,b.power?0:1,clock*2,pos.x,screenBall5(pos.y,b.z),b.power?56:39,Math.atan2(pos.y-u.y-b.vz*.016,pos.x-u.x))
 }
 arenaFX.paint(g);flashPlay()
 ball(1,pos.x,screenBall5(pos.y,b.z),8.5,spinA)
}
// Reserve the scoreboard strip while retaining the physical height for play.
function screenBall5(y,z){
 const top=mode===1?90:109,room=Math.min(44,Math.max(2,y-56)),a=y-z
 return a>=top?a:top-room*(1-Math.exp((a-top)/room))
}
const TN={L:98,R:862,SL:164,SR:796,T:88,B:484,NET:286,NH:38,NL:88,NR:872,ST:178,SB:394,WL:76,WR:884}
function tennisH(p){return 70+clamp((p.y-TN.T)/(TN.B-TN.T),0,1)*18}
function ground(){
 const tennis=mode===1,hoops=mode===2
 if(!grounds[mode]){
 let seed=1824,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let y=tennis?TN.T:hoops?112:153,x=tennis?TN.L:hoops?22:50,h=(tennis?TN.B:468)-y,w=960-2*x,topY=tennis?96:y-5
 function grad(y,h,a,z){let m=g.createLinearGradient(0,y,0,y+h);m.addColorStop(0,a);m.addColorStop(1,z);return m}
 function stroke(x,y,w,h,col,k){g.strokeStyle=col;g.lineWidth=k;g.strokeRect(x,y,w,h)}
 function logo(x,y,col){
 g.save();g.translate(x,y);g.scale(1,.72)
 for(let i=0;i<5;i++){g.rotate(Math.PI*2/5);poly([0,-63,14,-18,-14,-18],col)}
 oval(0,0,25,25,col);g.restore()
 }
 g.drawImage(mural,0,tennis?627:hoops?314:0,1672,tennis?311:310,0,0,960,topY)
 rect(0,topY-1,960,480-topY,tennis?'#125766':hoops?'#1a1039':'#ffcb79')
 if(tennis){
  for(let i=0;i<2;i++){
   g.save();if(i){g.translate(960,0);g.scale(-1,1)}
   rect(0,96,56,380,grad(96,380,'#113559','#142750'))
   for(let j=0;j<11;j++){
    rect(0,96+34*j,54,5,'#4d5691')
    for(let a=0;a<2;a++){
     let id=Math.floor(random()*24);actor(g,id,random()>.5?0:6,a*25+14,96+j*34+32,28)
    }
   }
   rect(54,96,19,380,'#301164');rect(52,96,3,380,gold);rect(73,96,3,380,gold)
   for(let j=0;j<9;j++)txt('★',63,116+41*j,12,gold)
   g.restore()
  }
  rect(x-10,y-8,w+20,h+16,'#064049')
  rect(x,y,w,h,grad(y,h,'#0f8f9d','#1369bb'))
  for(let j=0;j<14;j++)rect(x+j*w/14,y,w/28,h,'#71f7ff18')
  rect(TN.SL,y,TN.SR-TN.SL,h,'#0d4e9624')
  rect(TN.SL,TN.ST,TN.SR-TN.SL,TN.SB-TN.ST,'#123b8b55')
  for(let j=0;j<6800;j++)rect(x+w*random(),y+h*random(),1,1,'#dafaff27')
  for(let a of [TN.SL,TN.SR])line(a,y,a,TN.B,white,3)
  for(let a of [TN.ST,TN.SB])line(TN.SL,a,TN.SR,a,white,3)
  line(480,TN.ST,480,TN.SB,white,3)
  line(480,y,480,y+9,white,3);line(480,TN.B-9,480,TN.B,white,3)
  for(let j of [152,421])txt('MERIDIA',480,j,33,'#d4ffff32')
 }else if(hoops){
  rect(x,y,w,h,grad(y,h,'#ab4a42','#ffb164'))
  for(let j=0;j<30;j++){
    let yy=y+j*12
    for(let l=0;l<8;l++){
     let a=Math.max(x,x+l*129-(47*j)%129),b=Math.min(938,x+(l+1)*129-(47*j)%129)
     if(b<=a)continue
     rect(a,yy,b-a,12,'rgba(255,218,142,'+random()*.34+')');rect(a,yy,b-a,1,'#7e342c68');rect(a,yy,1,11,'#77313777')
     for(let q=0;q<7;q++)rect(a+random()*(b-a-16),yy+1+random()*10,14,1,'#723b3022')
    }
  }
  for(let X of [22,938]){
   let d=X===22?1:-1,color=d>0?'#1571ba':'#bf214f'
   rect(X,231,d*198,150,color)
   for(let n=0;n<7;n++)rect(X+d*28*n,231,2*d,150,'#ffffff20')
   stroke(X,231,198*d,150,white,3)
   g.beginPath();g.ellipse(X+198*d,306,66,51,0,0,7);g.stroke()
   g.beginPath();g.ellipse(X,306,273,158,0,d===1?-1.57:1.57,d===1?1.57:4.71);g.stroke()
   for(let i=0;i<8;i++){rect(X-d*11-6,129+i*43,12,22,d>0?cyan:pink)}
  }
  line(480,y,480,468,white,3)
  oval(480,306,91,67,white);oval(480,306,87,63,'#281856');oval(480,306,80,58,'#452a80')
  logo(480,306,'#b25cc8');txt('PIXEL',480,299,38,gold,6);txt('SPORTS',480,326,21,white,5)
  for(let i of [0,1]){g.save();g.translate(i?960:0,0);g.scale(i?-1:1,1);for(let j=0;j<3;j++)poly([83+j*28,y,96+j*28,y,321+j*28,468,261+j*28,468],'#fff9c71b');g.restore()}
 }else{
  rect(0,y-5,960,345,grad(y,h,'#ffdb95','#e59b55'))
  for(let i=0;i<6600;i++){let a=random()*960,b=y+random()*328;rect(a,b,1+random()*4,1.4,i%3?'#964d2442':'#fff6caaa')}
  for(let j=0;j<70;j++){let a=random()*960,b=y+random()*320;oval(a,b,7,3,'#ad62242a');oval(a+10,b+9,7,3,'#ad62242a')}
  for(let i=0;i<2;i++){let d=i?-1:1
   g.save();g.translate(i?960:0,0);g.scale(d,1)
   for(let j=0;j<3;j++){let yy=y+50+j*103
    oval(14,yy+12,43,34,'#97413288')
    for(let a=0;a<12;a++){g.beginPath();g.moveTo(6,yy);g.arc(6,yy,41,a*.524,(a+1)*.524);g.fillStyle=a%2?'#fffade':i?'#ef3766':'#126cd2';g.fill()}
    oval(6,yy,6,6,white)
   }
   g.restore()
  }
  for(let a of [333,627])line(a,y,a,468,'#fff5cf',3)
  for(let a of [209,751]){logo(a,312,'#96401a21');txt('PRAIA DO SOL',a,351,26,'#99491d42')}
  stroke(x,y,w,h,'#135696',8)
 }
 stroke(x,y,w,h,white,4)
 let tmp=document.createElement('canvas');tmp.width=960;tmp.height=480;tmp.getContext('2d').drawImage(c,0,0)
 grounds[mode]=tmp
 }
 g.drawImage(grounds[mode],0,0);g.save();if(hoops){g.translate(0,-36)}arenaFX.ambient(g,mode);life11.venue(mode);g.restore()
 if(fxOn){
 if(mode===3) for(let i=0;i<24;i++)rect(310+(i*81+t*22)%450,115+i*17%22,13,2,'#fffadd9e')
 if(hoops)for(let i=0;i<14;i++){let a=.5+.5*Math.sin(t*6+i*31);if(a>.9)oval(i*67+28,98+i*17%28,3,3,white)}
 if(tennis)for(let j=0;j<19;j++){let x=(j*249+t*29)%960,y=(j*53+t*35)%460;oval(x+Math.sin(t*3+j)*6,y,3,1.9,'#ffd1ebbf')}
 }
}
function hoop(X){
 let d=X===109?1:-1
 g.save();g.translate(X,172);g.scale(d,1)
 oval(-52,134,30,9,'#280e4666');rect(-63,58,18,75,ink);rect(-60,58,4,74,'#654a87');rect(-70,84,30,43,'#151239');rect(-67,87,24,36,X===109?'#0fabe3':'#fb468c')
 line(-53,60,-33,-1,ink,11)
 poly([-44,-45,-17,-27,-17,27,-44,8],'#90ddffca')
 for(let [a,b,x,y] of [[-44,-45,-17,-27],[-17,-27,-17,27],[-17,27,-44,8],[-44,8,-44,-45]]){
 line(a,b,x,y,ink,6);line(a,b,x,y,white,3)}
 let flex10=arenaFX.flex(X);for(let i=-18;i<=18;i+=6)line(i,0,-i*.68+flex10*.56,29+flex10,'#fff9ec',2)
 oval(0,2,24,10,'#7b233e');oval(0,0,24,10,'#ff572d');oval(0,0,19,6,'#482448')
 g.restore()
}

const posters18=new Image()
posters18.src='./assets/images/212-c0c2c9c2ba.webp'
let menuCache18=null
function menu(){
 const key=mode+'_'+sound+'_'+touch+'_'+pad19.active
 if(menuCache18?.key===key){
  g.drawImage(menuCache18.img,0,0);buttons.push(...menuCache18.targets);return
 }
 g.save()
 function round(x,y,w,h,r,color){
  g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
 }
 function fade(y,h,...cols){
  let grad=g.createLinearGradient(0,y,0,y+h)
  cols.forEach((col,i)=>grad.addColorStop(i/(cols.length-1),col));return grad
 }
 function star(x,y,r){
  let a=[]
  for(let n=0;n<10;n++){
   let z=n%2?r*.49:r
   a.push(x+Math.sin(n*Math.PI/5)*z,y-Math.cos(n*Math.PI/5)*z)
  }
  poly(a,'#ffbe18');poly([x-r*.66,y-r*.2,x-r*.2,y-r*.25,x,y-r,x+.15*r,y-.28*r,x+.7*r,y-.2*r,x,y+.05*r],'#fff99b')
 }
 g.drawImage(sky,0,0,sky.naturalWidth,sky.naturalHeight*.57,0,0,960,540)
 rect(0,0,960,540,fade(0,540,'#13053566','#160744c9','#15063b99'))
 for(const d of [-1,1]){
  for(let j=0;j<3;j++){
   const x=480+234*d,y=46+8*j
   poly([x,y,x+d*(39-j*8),y,x+d*(34-j*8),y+4,x,y+4],j===1?'#ffcb34':'#bf7bff')
  }
  star(480+d*209,53,15)
 }
 txt('ESCOLHA O ESPORTE',480,60,46,'#782497',11,372)
 txt('ESCOLHA O ESPORTE',480,54,46,fade(34,39,'#fffde3','#fff6a1','#ffcb29','#ff9813'),7,372)
 function nav(x,s,fn){
  round(x,34,135,43,14,'#110631')
  round(x,30,135,43,14,'#bf9cff')
  round(x+2,32,131,39,12,fade(30,43,'#6632b8','#29145d'))
  txt(s,x+67,52,18,white,0,114);buttons.push({x:x-6,y:24,w:147,h:56,fn})
 }
 nav(27,'◀  Voltar',()=>{sportsAudio.ui('back');home()})
 nav(798,sound?'Som ligado':'Som desligado',()=>sportsAudio.toggleSound())
 txt('AMISTOSO     •     2 JOGADORES     •     COPA PIXEL',480,89,14,white,3)
 const w=208,h=336,y=113,artH=260
 for(let i=0;i<4;i++){
  const x=34+228*i,sel=i===mode,mid=x+w/2
  function frame(p,c,dy=0){round(x-p,y-p+dy,w+2*p,h+2*p,13+p,c)}
  frame(8,'#100535',6)
  if(sel){
   g.save();g.shadowColor='#ffba1d';g.shadowBlur=18;frame(7,'#ffba11');g.restore()
   frame(7,'#fffbd2');frame(5,fade(y,h,'#ffdf23','#ff9e00','#ffea3b'))
  }else frame(4,'#d9c9ff')
  frame(2,'#200839')
  g.save();g.beginPath();g.roundRect(x,y,w,h,13);g.clip()
  const sw=posters18.naturalWidth/2,sh=posters18.naturalHeight/2
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
  if(i===0)g.drawImage(card27,x,y,w,artH);else g.drawImage(posters18,(i%2)*sw+2,(i>>1)*sh+2,sw-4,sh-4,x,y,w,artH)
  const band=y+artH
  rect(x,band,w,h-artH,sel?fade(band,76,'#fff4a1','#ffdc32','#ffae0c'):fade(band,76,'#482281','#271254','#1a103f'))
  rect(x,band-2,w,2,sel?'#fffbd7':'#b782ff')
  const fg=sel?'#33104b':'#ffffff'
  txt(sports[i],mid,band+26,29,fg,0,183)
  const tint=sel?'#67265a':'#d6bfff'
  for(let d of [-1,1])rect(mid+(d<0?-64:36),band+54,28,2,sel?'#c57929':'#8664b6')
  txt(['5 × 5','1 × 1','5 × 5','5 × 5'][i],mid,band+55,17,tint,0,64)
  g.restore()
  buttons.push({x:x-6,y:y-6,w:w+12,h:h+12,fn:()=>menu23(i)})
 }
 if(pad19.active)txt('◀  ▶    ESCOLHER       A   CONFIRMAR       B   VOLTAR       Y   SOM',480,501,17,white,4,888);else if(touch)txt('Toque no esporte para jogar',480,501,20,white,4,690)
 else{
  round(286,487,37,27,7,'#ebdfff');round(329,487,37,27,7,'#ebdfff')
  txt('◀',304,501,16,ink);txt('▶',347,501,16,ink);txt('Escolher',423,501,18,white,3)
  round(496,487,76,27,7,'#ebdfff');txt('ENTER',534,501,15,ink)
  txt('Confirmar',638,501,18,white,3)
 }
 g.restore()
 const img=document.createElement('canvas');img.width=960;img.height=540
 img.getContext('2d').drawImage(c,0,0)
 menuCache18={key,img,targets:buttons.slice()}
}
let squad=[],savedSquads=[[],[],[],[]],slot=-1
const count=()=>[5,1,5,5][mode]
function choose(i){mode=i;squad=savedSquads[i].slice();slot=-1;hero=squad[0]??heroes[i];sportsAudio.ui('ok');openScreen('pick')}
function selectMember(id){
 hero=id
 let index=squad.indexOf(id),added=true
 if(mode===1){squad=[id];sportsAudio.ui('pick');sportsAudio.charVoice(id);return}
 if(slot>=0){
  if(index>=0)[squad[index],squad[slot]]=[squad[slot],squad[index]]
  else squad[slot]=id
  slot=-1
 }else if(index>=0){squad.splice(index,1);added=false}
 else if(squad.length<count())squad.push(id)
 else {slot=count()-1;squad[slot]=id;slot=-1}
 if(added){sportsAudio.ui('pick');sportsAudio.charVoice(id)}else sportsAudio.ui('back')
}
function fill(){
 let all=cast.map((_,i)=>i).filter(i=>!squad.includes(i))
 while(squad.length<count())squad.push(all.splice(Math.floor(Math.random()*all.length),1)[0])
 slot=-1;sportsAudio.ui('ok');if(squad[0]!=null)sportsAudio.charVoice(squad[0])
}
// Static front-end artwork is sampled from frame zero of the original character sheets.
const ui25=(()=>{
 const plum='#190c42',dark='#10082f',pale='#e9e0ff'
 function shape(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
 function panel(x,y,w,h,r,col){shape(x,y,w,h,r);g.fillStyle=col;g.fill()}
 function grad(y,h,...c){let a=g.createLinearGradient(0,y,0,y+h);c.forEach((s,i)=>a.addColorStop(i/(c.length-1),s));return a}
 function frame(x,y,w,h,r,col,border='#aa89ec',stroke=2){
  panel(x-2,y-2,w+4,h+8,r+2,'#0b032ac9')
  panel(x,y,w,h,r,border)
  panel(x+stroke,y+stroke,w-2*stroke,h-2*stroke,r-stroke,col)
 }
 function text(s,x,y,sz,col=white,max=480,align='center',outline=0){
  g.font=sz+'px pixel,monospace';g.textBaseline='middle';g.textAlign=align;g.lineJoin='round'
  if(outline){g.lineWidth=outline;g.strokeStyle=plum;g.strokeText(s,x,y,max)}
  g.fillStyle=col;g.fillText(s,x,y,max)
 }
 function star(x,y,r){
  let a=[]
  for(let i=0;i<10;i++){let u=i*Math.PI/5,v=i%2?.52*r:r;a.push(x+v*Math.sin(u),y-v*Math.cos(u))}
  poly(a,grad(y-r,2*r,'#ffffb6','#ffd626','#fd7810'))
  poly([x-r*.79,y-r*.28,x-r*.27,y-r*.33,x,y-r,x+.18*r,y-.33*r,x,y+.04*r],'#fffbd8')
 }
 function title(s,x,y,size,w){
  g.font=size+'px pixel,monospace';let length=Math.min(w,g.measureText(s).width)/2
  for(let d of [-1,1]){
   star(x+d*(length+21),y-1,size*.34)
   for(let n=0;n<3;n++){
    let l=x+d*(length+38),a=y-8+6*n,k=26-n*6
    poly([l,a,l+k*d,a,l+(k-4)*d,a+3,l,a+3],n===1?'#ffbd1e':'#c388ff')
   }
  }
  text(s,x,y+4,size,'#8d358d',w,'center',9)
  text(s,x,y,size,grad(y-size*.4,size*.85,'#ffffee','#fff39b','#ffcc27','#ff9513'),w,'center',6)
 }
 const bounds=[]
 function crop(i){
  if(bounds[i])return bounds[i]
  const cc=document.createElement('canvas');cc.width=cc.height=256
  const z=cc.getContext('2d',{willReadFrequently:true});z.drawImage(art[i],0,0,256,256,0,0,256,256)
  const p=z.getImageData(0,0,256,256).data;let l=255,r=0,t=255,b=0
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)if(p[4*(x+y*256)+3]>93){
   if(l>x)l=x;if(r<x)r=x;if(t>y)t=y;if(b<y)b=y
  }
  return bounds[i]={l,t,w:r-l+1,h:b-t+1}
 }
 function portrait(id,x,y,w,h,scale=1.46,flip=1){
  const m=crop(id),factor=Math.min(h*scale/m.h,w*1.29/m.w),dx=m.w*factor,dy=m.h*factor
  let offset=[0,2,5,7,9,10,11,14,15,17,18,21].includes(id)?.055:id===4?.035:0
  g.save();g.translate(x+w/2,y);g.scale(flip,1);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
  g.drawImage(art[id],m.l,m.t,m.w,m.h,Math.round(-dx*(.5+offset)),0,Math.round(dx),Math.round(dy));g.restore()
 }
 function tag(x,y,w,h,label,fn,kind='violet',size=17){
  const hot=kind==='gold',off=kind==='dim',blue=kind==='blue'
  let fill=hot?grad(y,h,'#fff6ac','#ffda32','#ffab09'):off?'#302453':blue?grad(y,h,'#308bff','#3839b9'):grad(y,h,'#6634ae','#38206f')
  frame(x,y,w,h,11,fill,hot?'#fff9ce':off?'#514177':blue?'#84eaff':'#ab8aef')
  text(label,x+w/2,y+h/2+1,size,hot?'#301046':off?'#afa4cd':white,w-15)
  if(fn)buttons.push({x,y,w,h,fn})
 }
 function hints(pairs,y=516){
  g.font='15px pixel,monospace'
  let a=pairs.map(([key,desc])=>[key,desc,key?Math.ceil(g.measureText(key).width)+17:0,Math.ceil(g.measureText(desc).width)])
  let total=a.reduce((n,[s,d,w,z])=>n+w+z+8,0)+26*(a.length-1)
  g.save();g.translate(480,y);g.scale(Math.min(1,906/total),1);let l=-total/2
  for(let [s,d,w,z] of a){
   if(w){panel(l,-12,w,25,6,'#ae94de');panel(l,-13,w,23,6,pale);text(s,l+w/2,-1,15,plum,w-6)}
   text(d,l+w+8,0,15,pale,z,'left');l+=w+z+34
  }g.restore()
 }
 function rays(x,y,w,h){
  for(let i=-h;i<w+h;i+=42)poly([x+i,y+h,x+i+h,y,x+i+h+17,y,x+i+17,y+h],'#ffffff0d')
  for(let yy=0;yy<h;yy+=7)for(let xx=0;xx<w;xx+=7)if(xx+yy<50||xx+yy>w+h-44)rect(x+xx,y+yy,2,2,'#ffffff3d')
 }
 function group(s){return pickSide&&duel?'#ff739f':'#50f6ff'}
 const series=['#2c3e95','#49248b','#68276f','#254575','#244281','#62227d']
 function tile(i,n,solo){
  const on=i===hero,x=22+i%6*99,y=79+(i/6|0)*101,w=90,h=90,sel=!solo&&n>=0
  let trim=on?'#ffdf39':sel?group():'#9181d9'
  if(on){g.save();g.shadowColor='#ffaf00';g.shadowBlur=13;panel(x-3,y-3,w+6,h+6,14,'#fffeb9');g.restore()}
  frame(x-1,y-1,w+2,h+2,11,dark,trim,on||sel?3:2)
  g.save();shape(x+2,y+2,w-4,h-4,8);g.clip()
  let base=series[[0,1,3,1,2,0,4,1,5,0,4,2,1,3,4,1,0,5,3,1,2,4,5,0][i]]
  rect(x,y,w,h,on?grad(y,75,'#e97419','#ffdc45'):sel?grad(y,72,pickSide?'#702047':'#104f84',pickSide?'#dd387b':'#0ab9ce'):grad(y,75,'#241444',base,'#7962c4'))
  rays(x,y,w,71)
  portrait(i,x+3,y+5,w-6,66,i===23?1.02:1.5)
  rect(x,y+67,w,23,on?grad(y+67,23,'#fff593','#ffbd12'):sel?(pickSide?'#6e123f':'#08486d'):'#170e40')
  rect(x,y+67,w,1,sel||on?trim:'#ae91e8')
  text(cast[i],x+45,y+78,15,on?plum:white,81)
  g.restore()
  if(sel){
   panel(x+2,y+2,23,23,6,dark);panel(x+3,y+3,20,20,5,group())
   text(n+1,x+13,y+14,15,dark)
  }
  buttons.push({x:x-2,y:y-2,w:94,h:94,fn:()=>selectMember(i)})
 }
 function placard(x,y,w,h,id,solo){
  const color=group()
  g.save();shape(x,y,w,h,12);g.clip()
  let fill=g.createLinearGradient(x,y,x+w,y+h)
  fill.addColorStop(0,'#31146f');fill.addColorStop(.6,pickSide?'#a22867':'#3146af');fill.addColorStop(1,pickSide?'#fc617d':'#139dd7')
  rect(x,y,w,h,fill);rays(x,y,w,h)
  if(solo){
   oval(x+w/2,y+h-12,76,10,'#16094796')
   const z=crop(id),sz=Math.min(h-18,(w-34)*z.h/z.w)
   g.drawImage(art[id],z.l,z.t,z.w,z.h,x+(w-sz*z.w/z.h)/2,y+h-12-sz,sz*z.w/z.h,sz)
   star(x+48,y+68,8);star(x+w-42,y+120,6)
  }else{
   portrait(id,x+w-109,y+4,109,h-4,id===23?1:1.35,-1)
   text(cast[id].toUpperCase(),x+11,y+22,24,white,176,'left',4)
   text(powerNames[id],x+12,y+48,15,'#ffe36b',176,'left')
   text(powerText9(id).split('•')[1].trim(),x+12,y+68,13,color,160,'left')
  }
  g.restore()
 }
 function slotAt(j){
  if(j<0||j>=squad.length)return
  hero=squad[j];slot=slot===j?-1:j
 }
 function cycle(d){
  if(mode===1||!squad.length)return
  slot=slot<0?(d>0?0:squad.length-1):(slot+d+squad.length)%squad.length;hero=squad[slot];sportsAudio.ui('tap')
 }
 function clear(){squad=[];slot=-1}
 function complete(){if(squad.length===count())clear();fill()}
 function team(){
  const x=625,y=76,w=314,n=count(),solo=mode===1,full=solo||squad.length===n,tip=group()
  frame(x,y,w,402,18,grad(y,390,'#27145f','#160c3b'),'#af95ee')
  if(solo){
   placard(x+7,y+7,w-14,177,hero,true)
   text(cast[hero].toUpperCase(),782,283,27,gold,283)
   text(powerNames[hero],782,309,17,pale,282)
   ;['Velocidade','Força','Alcance','Precisão'].forEach((s,i)=>{
    text(s,x+18,339+21*i,15,pale,106,'left')
    for(let k=0;k<6;k++)panel(x+133+k*27,333+i*21,23,11,3,k<profiles9[hero][i]?tip:'#423869')
   })
  }else{
   placard(x+7,y+7,w-14,82,hero,false)
   text(slot<0?'TITULARES':'TROCAR POSIÇÃO '+(slot+1),x+15,183,16,slot<0?pale:gold,204,'left')
   text(squad.length+' / '+n,x+w-16,183,17,tip,76,'right')
   const roles=mode===0?['CAP','ALA','ALA','REC','FRE']:mode===2?['ARM','ALA','ALA','PIV','PIV']:['SAQ','DEF','DEF','REDE','REDE']
   const stride=n===7?27:38
   for(let j=0;j<n;j++){
    const yy=197+j*stride,id=squad[j],chosen=slot===j,has=id!=null,mid=yy+(stride-2)*.5
    panel(x+12,yy,w-24,stride-3,6,chosen?'#ffda42':has?'#37226c':'#211649')
    text(j+1,x+27,mid,14,chosen?plum:has?tip:'#a091c7')
    text(roles[j],x+64,mid,13,chosen?plum:has?'#d2c4ff':'#a091c7',46)
    if(has){
     g.save();g.beginPath();g.rect(x+91,yy,42,stride-3);g.clip()
     portrait(id,x+91,yy+1,38,stride-3,id===23?.95:1.31)
     g.restore()
    }
    text(has?cast[id]:'Disponível',x+135,mid,16,chosen?plum:has?white:'#9b8bc7',120,'left')
    if(has){
     const xx=x+w-31,fg=chosen?plum:'#ff8ca7'
     line(xx-5,mid-5,xx+5,mid+5,fg,2.5);line(xx+5,mid-5,xx-5,mid+5,fg,2.5)
     buttons.push({x:x+10,y:yy,w:w-61,h:stride,fn:()=>slotAt(j)},{x:x+w-51,y:yy,w:44,h:stride,fn:()=>{squad.splice(j,1);slot=-1}})
    }
   }
   tag(x+12,391,119,31,'LIMPAR',clear,'violet',15)
   tag(x+140,391,162,31,full?'SORTEAR':'COMPLETAR',complete,'blue',15)
  }
  const label=duel&&!pickSide?'VEZ DO 2P':format23===2?'VER CHAVE':'JOGAR'
  tag(x+12,431,290,36,full?label+'   ▶':(n-squad.length===1?'FALTA 1 ATLETA':'FALTAM '+(n-squad.length)+' ATLETAS'),full?start:null,full?'gold':'dim',18)
 }
 let cache=null
 function pick(){
  const solo=mode===1,key=[mode,format23,pickSide,hero,squad.join('/'),slot,!!pad19.active,touch].join('|')
  if(key===cache?.key){g.drawImage(cache.img,0,0);buttons.push(...cache.targets);return}
  g.save();g.drawImage(sky,0,0,sky.width,sky.height*.59,0,0,960,540)
  rect(0,0,960,540,grad(0,540,'#19094770','#17043b9c','#0e072fe3'))
  tag(21,15,122,40,'◀  Voltar',backPick23,'violet',18)
  title(solo?'ESCOLHA SEU ATLETA':'MONTE SEU TIME',472,32,35,375)
  text((duel?(pickSide?'JOGADOR 2':'JOGADOR 1'):format23===2?'COPA PIXEL':'AMISTOSO'),472,61,15,group(),300,'center',3)
  panel(776,15,162,41,13,'#180c42ef');ball(mode,801,35,13,-.28)
  text(sports[mode],873,36,18,white,108)
  for(let i=0;i<24;i++)tile(i,squad.indexOf(i),solo)
  team()
  rect(0,491,960,49,'#100731e3');rect(0,491,960,2,'#8b68da')
  const two=duel&&pickSide,pad=pad19.active
  if(touch)text(solo?'Toque no atleta para escolher':slot>=0?'Escolha quem entra na posição '+(slot+1):'Toque no atleta para escalar ou remover. Toque na posição para trocar.',480,516,16,pale,896)
  else if(solo)hints([[pad?'D-PAD':'SETAS','Escolher'],[pad?'A':'ENTER',duel&&!two?'Avançar':'Confirmar'],[pad?'B':'ESC','Voltar']])
  else hints([[pad?'D-PAD':'SETAS','Mover'],[pad?'A':two?'J':'Z','Escalar / remover'],[pad?'X':two?'K':'X',squad.length===count()?'Sortear':'Completar'],[pad?'LB  RB':'Q  E','Posição'],[pad?'START':'ENTER','Confirmar']])
  g.restore()
  const img=document.createElement('canvas');img.width=960;img.height=540;img.getContext('2d').drawImage(c,0,0)
  cache={key,img,targets:buttons.slice()}
 }
 return {pick,cycle,complete,clear,plum,pale,dark,text,grad,frame,shape,panel,star,title,portrait,tag,hints,rays}
})()
function pick(){ui25.pick()}

// Both renderers use the same frozen score panel, controls and input routing.
const pause25=window.pause25=(()=>{
 const {text,grad,frame,shape,panel,star,title,portrait,hints,rays,plum,pale}=ui25
 let open=false,foot=null,screen='',focus=0,targets=[],still,confirm25=null,dirty=true
 function begin(adapter=null){
  foot=adapter;open=true;screen='main';focus=0;dirty=true;confirm25=null
  if(!foot){
   still=document.createElement('canvas');still.width=960;still.height=540
   still.getContext('2d').drawImage(c,0,0)
  }
  paint()
 }
 function close(){
  open=false;still=null;targets=[];confirm25=null;buttons=[]
  if(foot){foot.dismiss();foot=null}
 }
 function next(p,i=0){screen=p;focus=i;dirty=true;paint()}
 function resume(){if(foot)foot.play();else pause()}
 function leave(){close();home()}
 function edit(){
  if(foot){const restart=foot.restart;close();restart();return}
  close();paused=false
  if(cup23){sportsAudio.stopMatch(150);openScreen('bracket');return}
  pickSide=0;first23=[];second23=[];choose(mode)
 }
 function ask(i,caption,go){
  confirm25={i,caption,go};next('confirm')
 }
 function back(){
  if(screen==='main')resume()
  else if(screen==='confirm')next('main',confirm25.i)
  else if(screen==='guide')next('settings',rowsSettings().length-2)
  else next('main',1)
 }
 function rowsSettings(){
  let opts=[['Som',sportsAudio.toggleSound,sound?'Ligado':'Desligado'],['Música',sportsAudio.cycleBgm,sportsAudio.bgmLabel()]]
  if(foot)opts.push(...foot.options())
  else opts.push(['Efeitos visuais',()=>{fxOn=!fxOn},fxOn?'Ligados':'Desligados'],['Assistência',()=>{assist=!assist},assist?'Ligada':'Desligada'])
  return [...opts,['Controles',()=>next('guide'),'▶'],['Voltar',back]]
 }
 function rows(){
  const change=foot?'Reiniciar partida':cup23?'Voltar à chave':mode===1?'Trocar atleta':'Editar time'
  if(screen==='main')return [
   ['Continuar',resume],['Opções',()=>next('settings')],
   [change,()=>ask(2,change,edit)],['Menu principal',()=>ask(3,'Ir ao menu principal',leave)]]
  if(screen==='settings')return rowsSettings()
  if(screen==='guide')return foot?[['Símbolos do controle',foot.symbols,foot.style()],['Voltar',back]]:[['Voltar',back]]
  return [['Cancelar',back],[confirm25.caption,confirm25.go]]
 }
 function scoreboard(){
  let score=foot?foot.score:points,y=123
  g.save();shape(264,y,432,78,12);g.clip()
  for(let i=0;i<2;i++){
   let x=i?480:264
   rect(x,y,216,78,i?grad(y,78,'#c7367e','#752068'):grad(y,78,'#078dcc','#2635a6'))
   g.save();g.beginPath();g.rect(x,y,216,78);g.clip();rays(x,y,216,78);g.restore()
   let a=lineup[i?13:6]??(i?rival:hero)
   portrait(a,i?607:266,y+5,87,74,a===23?1:1.35,i?-1:1)
   const name=i?(duel?'2P':'CPU'):(duel?'1P':'VOCÊ')
   text(name,i?581:379,y+40,19,white,62,'center',3)
   rect(x,y+74,216,4,i?'#ff82ae':cyan)
  }
  poly([414,y,557,y,543,y+78,400,y+78],'#120a38ed')
  text(score[0],442,y+41,37,cyan,52);text('×',480,y+39,19,pale);text(score[1],518,y+41,37,'#ff89a8',52)
  g.restore()
 }
 function guide(){
  const dodge=mode===0,keys=['Z','X','C','V','Q','E']
  const pad=['A','B','X','Y','LB','RB']
  const lines=[
    ['Lançar / Pegar','Passar','Esquivar','Mudar alvo','Trocar atleta','Pixel Power'],
    ['Rebater','Cortar','Deslizar','Mudar efeito'],
    ['Arremessar','Passar / Roubar','Driblar / Pular','Finalizar','Trocar atleta','Pixel Power'],
    ['Receber / Levantar','Sacar / Cortar','Bloquear','Mergulhar','Trocar atleta','Pixel Power']
  ][mode].slice(0,duel&&!dodge?5:6)
  const keys2=['J','K','L','I','U','O']
  const cols=duel?[277,361,446,507]:[305,400,471]
  ;(duel?['1P','2P','PAD','AÇÃO']:['TECLADO','PAD','AÇÃO']).forEach((s,i)=>text(s,cols[i],111,14,cyan,80,i===cols.length-1?'left':'center'))
  lines.forEach((s,i)=>{
   let y=140+i*31
   panel(242,y-14,476,28,6,i%2?'#302065':'#3c2676')
   const fields=duel?[keys[i],keys2[i],pad[i],s]:[keys[i],pad[i],s]
   fields.forEach((v,k)=>text(v,cols[k],y+1,15,k===0?gold:white,k===fields.length-1?205:77,k===fields.length-1?'left':'center'))
  })
  let notes=duel?['1P usa WASD e 2P usa as setas.','No controle, mova pelo analógico esquerdo.']:
   dodge?['Queime os cinco rivais. Segure e solte para lançar.','Na defesa, pegue a bola no ar ou desvie da mira.','Você tem 6 segundos de posse e até 3 passes.']:
   ['Mova com WASD, setas ou analógico esquerdo.',mode===1?'Segure e solte para rebater.':'Segure F ou RT para andar.']
  if(mode===1&&!duel)notes.push('Use E ou RB para ativar o Pixel Power.')
  if(touch&&!dodge)notes=['Use o analógico virtual para se mover.','Os comandos de ação ficam à direita.']
  notes.forEach((s,i)=>text(s,480,321+i*19,15,pale,469))
 }
 function paint(){
  if(!open)return
  if(!dirty){if(!foot)buttons=targets.slice();return}
  dirty=false;targets=[];buttons=[];g.save()
  if(foot)g.clearRect(0,0,960,540);else g.drawImage(still,0,0)
  rect(0,0,960,540,grad(0,540,'#070322b8','#1206319c','#050321cd'))
  let main=screen==='main',help=screen==='guide',confirm=screen==='confirm'
  let top=confirm?105:29,hh=confirm?328:479,w=help?534:478,x=(960-w)/2
  g.shadowColor='#09022cd9';g.shadowBlur=21
  panel(x,top,w,hh,22,plum);g.shadowBlur=0
  frame(x,top,w,hh,22,grad(top,hh,'#361773','#241153','#150a38'),grad(top,hh,'#e3c5ff','#9763eb','#694abc'),3)
  g.save();shape(x+4,top+4,w-8,hh-8,19);g.clip()
  g.beginPath();g.rect(x,top,w,76);g.clip();rays(x,top,w,76)
  rect(x,top,w,76,grad(top,76,'#32106800','#301569'));g.restore()
  title(main?'PAUSA':help?'CONTROLES':confirm?'SAIR DA PARTIDA?':'OPÇÕES',480,top+38,main?39:32,324)
  if(main){
   const format=cup23?'COPA PIXEL':duel?'DUELO LOCAL':'AMISTOSO'
   text(sports[mode]+'   •   '+format,480,102,15,pale,401)
   scoreboard()
  }else if(confirm){
   text('O placar desta partida será perdido.',480,209,18,pale,420)
  }else if(help)guide()
  const opts=rows()
  let step=main?56:help?45:confirm?63:opts.length>6?49:56
  let y0=main?217:help?462-opts.length*45:confirm?248:opts.length>6?115:117
  let h=main?46:help?37:confirm?49:step-8
  opts.forEach(([label,go,val],i)=>{
    const yy=y0+step*i,sel=i===focus,xx=x+24,ww=w-48
    frame(xx,yy,ww,h,11,sel?grad(yy,h,'#fff4a0','#ffdb33','#ffac06'):grad(yy,h,'#523492','#32205f'),sel?'#fffbd4':'#8565be')
    const fg=sel?plum:white
    if(sel){let a=xx+20,b=yy+h/2;poly([a-4,b-7,a+5,b,a-4,b+7],plum)}
    if(val){
     text(label,xx+36,yy+h/2+1,17,fg,ww*.54,'left')
     text(val,xx+ww-17,yy+h/2+1,16,sel?'#632160':cyan,ww*.33,'right')
    }else text(label.toUpperCase(),480,yy+h/2+1,main?20:18,fg,ww-75)
    targets.push({x:xx,y:yy,w:ww,h,index:i,fn:()=>activate(i)})
  })
  const ps=foot&&foot.style()==='PlayStation'
  if(!touch)hints(pad19.active?[[ps?'×':'A','Confirmar'],[ps?'○':'B','Voltar']]:[['↑  ↓','Mover'],['ENTER','Confirmar'],['ESC','Voltar']],top+hh-32)
  else{text('PIXEL SPORTS',480,top+hh-30,15,'#bb9ef7');star(400,top+hh-31,7);star(560,top+hh-31,7)}
  g.restore()
  if(foot){const h=foot.canvas.getContext('2d');h.clearRect(0,0,960,540);h.drawImage(c,0,0)}
  else buttons=targets.slice()
 }
 function activate(i){
  const option=rows()[i];if(!option)return
  focus=i;dirty=true;option[1]();paint()
 }
 function key(k){
  if(!open)return
  if(duel&&k==='p'){resume();return}
  if(duel)k=({j:'z',k:'x'})[k]||k
  if(k==='esc'||k==='x'){back();return}
  if(k==='enter'||k==='z'){activate(focus);return}
  if(['up','down','left','right'].includes(k)){
   const n=rows().length
   focus=(focus+(['up','left'].includes(k)?n-1:1))%n;dirty=true;sportsAudio.ui('tap');paint()
  }
 }
 function hover(i){
  if(i!=null&&focus!==i){focus=i;dirty=true;paint()}
 }
 function pad(a){
  if(!open)return
  if(a.down[9])resume()
  else if(a.down[1])back()
  else if(a.down[0])activate(focus)
  else if(a.nav)key(a.nav)
 }
 function pointer(x,y,click){
  const b=targets.find(a=>x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h)
  if(!b)return
  if(click){activate(b.index);sportsAudio.ui('tap')}else hover(b.index)
 }
 return {begin,close,paint,key,hover,pad,pointer,get open(){return open},get screen(){return screen},get focus(){return focus}}
})()


let marks=[],netShake=0,spinA=0
function doJump(p,dur=.46,h=42){p.jump=p.jumpMax=dur;p.jumpH=h}
function doSwing(p,dur=.32){p.swing=p.swingMax=dur}
const powerNames=['Estrela cadente','Choque de ônix','Giro rubi','Voo rasante','Pulso sonoro','Ritmo perfeito','Arrancada','Muralha','Arco celeste','Rajada verde','Impacto lunar','Domínio mágico','Corrida explosiva','Salto especial','Capoeira','Maré alta','Passo fantasma','Tornado','Pé de pedra','Voo dourado','Inversão','Fogo vivo','Tsunami','Bola elástica']
const profiles9=[[3,4,1,2],[1,5,3,1],[2,3,1,4],[5,2,2,1],[3,1,2,4],[2,1,2,5],[5,3,1,1],[1,2,5,2],[1,3,2,4],[4,1,3,2],[2,4,3,1],[1,1,3,5],[6,2,1,1],[2,1,6,1],[3,5,1,1],[3,2,3,2],[5,1,1,3],[4,3,2,1],[1,5,2,2],[3,1,5,1],[4,1,1,4],[2,6,1,1],[1,4,4,1],[2,3,4,1]]
let power9=0,star9=-1,left9=0,freeze9=0,zoom9=0,spin9=0,hold9=null,force9=0,hand9=1,films9=[],filmTime9=0,show9=false
const gain9=n=>{if(left9<=0)power9=Math.min(100,power9+n)}
function boost9(id,j){return left9>0&&star9===id?profiles9[id][j]:0}
function powerTick9(dt){left9=Math.max(0,left9-dt);zoom9=Math.max(0,zoom9-dt)}
function playPower9(id){
 if(power9<100||left9>0)return false
 star9=id;power9=0;left9=7;zoom9=.4;sportsAudio.power(id);sportsAudio.charVoice(id);return true
}
window.px9={gain:gain9,tick:powerTick9,boost:boost9,play:playPower9,cheer:cheer9,read:()=>[power9,left9,star9,powerNames[star9]]}
function powerText9(id){
 let p=profiles9[id],a=p.indexOf(Math.max(...p))
 return powerNames[id].toUpperCase()+'  •  '+['VELOCIDADE','FORÇA','ALCANCE','PRECISÃO'][a]
}
function cheer9(scorerId=null,isCpu=false){
 sportsAudio.champCheer(isCpu?.48:.82)
 if(!isCpu)sportsAudio.prize();else sportsAudio.fan(false,false)
 if(scorerId!=null)setTimeout(()=>sportsAudio.cheerVoice(scorerId),120)
}
function punch9(){if(fxOn){freeze9=.042;zoom9=.32}}
function activate9(){
 if(playPower9(active.id)){let pos=mode===1?tv(active.x,active.y):active;arenaFX.impact(pos.x,pos.y-30,true,6);arenaFX.ring(pos.x,pos.y,6,95);say(powerNames[active.id].toUpperCase(),1.05);pop(2,pos.x,pos.y-32,138);punch9()}
 else{sportsAudio.ui('back');say(left9>0?powerNames[star9].toUpperCase():'POWER  '+Math.floor(power9)+'%',.5)}
}
function skill9(k){
 let p=active
 if(k==='e'){activate9();return}
 if(mode===1&&k==='v'){spin9=(spin9+1)%4;sportsAudio.ui('pick');say(['NORMAL','TOPSPIN','SLICE','LOB'][spin9],.54);return}
 if((p.recover9||0)>0||mode===3&&(p.jump>0||p.timer5>0||p.dive9>0))return
 let u=dx(),v=dy(),d=Math.hypot(u,v)||1
 if(mode===1){
  if(!u&&!v){u=Math.sign(b.x-p.x)||1;v=0}
  p.dash9=.19;p.dX=u/d*805;p.dY=v/d*485;p.recover9=.64;sportsAudio.fx('push')
 }else if(mode===2){
  if(p===owner&&k==='v'){finish9(p);return}
  if(p===owner){
   if(charge>=0||p.catch22>0)return;crossover24(p,u,v)
   arenaFX.ring(p.x,p.y,2,57);arenaFX.emit(p.x,p.y,13,2,1,.72);pop(4,p.x,p.y-24,81,hand9*1.5);sportsAudio.fx('dodge')
  }else{doJump(p,.5,54+boost9(p.id,2)*4);impact(p,1,.5,1);p.recover9=.61;sportsAudio.fx('jump')}
 }else if(!ready){
  p.recover9=.59
  if(k==='v'){
   if(!dive24(p,u,v))return
buffer=assist?.68:.44;action='z';pop(3,p.x,p.y,98);sportsAudio.fx('push')
  }else{doJump(p,.54,54+boost9(p.id,2)*4);impact(p,1,.54,1);p.block9=.51;sportsAudio.fx('jump')}
 }
}
function finish9(p){
 let rim=p.j?109:851,r=Math.hypot(p.x-rim,p.y-306),reach=boost9(p.id,2)*6
 if(r>186+reach){if(!p.j)say('CHEGUE MAIS PERTO',.5);return}
 let dunk=r<93+reach,guard=nearest(ps.filter(q=>q.j!==p.j),p),risk=D(guard,p)<51&&guard.jump>0
 charge=-1;let dir=p.j?-1:1
 p.end22=p.catch22=p.timer5=0;p.finish9={x:p.x,y:p.y,rim,dunk,age:0,dur:dunk?.32:.29}
 doJump(p,dunk?.64:.58,(dunk?151:113)-rect21[2][p.id][4]*.59-5)
 p.dash9=0
 b.x=rim-dir*(dunk?0:44);b.y=306;b.z=dunk?151:111
 launch(rim+(risk&&!dunk?26:0),306,dunk?.15:.33,dunk?2:28,134,'shot')
 lastActorByTeam[p.j]=p.id;sportsAudio.fx('jump');flight.n=2;flight.finisher=p;carry22(hand22(p,1,dir))
 say(dunk?'ENTERRADA!':'BANDEJA!',.55);if(!p.j)gain9(9)
}
function inAir9(f,dt){
 let p=f.finisher,a=p.finish9;a.age+=dt;let u=Math.min(1,a.age/a.dur),w=1-(1-u)**2
 const h=hand21(p),d=p.j?-1:1;h.x-=rect21[2][p.id][3]*.12;h.z-=rect21[2][p.id][4]*.12
 p.x=a.x+(f.X-d*h.x-a.x)*w;p.y=a.y+(306-a.y)*w
 if(u<.135)carry22(hand22(p,1,d));else{b.x=p.x+d*h.x;b.y=p.y;b.z=h.z}
 if(u>=1)p.hang21=.125
 if(u>=1){b.x=f.X;b.y=f.Y;b.z=f.Z;f.finisher=null;if(a.dunk)sportsAudio.fx('meteor');else sportsAudio.bounce(.9);p.finish9=null;punch9();pop(2,b.x,b.y-b.z,120)}
}
function courtHud9(){
 let id=left9?star9:active.id,v=left9?left9/7:power9/100
 box(669,7,174,46,ink,left9||power9>=100?gold:cyan)
 txt((left9?powerNames[id]:(power9>=100?(pad19.active?'RB • POWER!':touch?'POWER!':'E  •  POWER!'):'PIXEL POWER  '+Math.floor(power9)+'%')).toUpperCase(),756,23,14,gold,0,158)
 rect(682,36,148,6,'#38306a');rect(682,36,v*148,6,left9||power9>=100?gold:cyan)
 if(!touch)buttons.push({x:669,y:6,w:174,h:48,key:'e'})
 if(mode===1&&!delay){
 let a=active,ed=Math.hypot(Math.max(0,Math.abs(a.x-b.x)-(assist?42:14))/90,(a.y-b.y)/60)
 if(!team&&!ready&&!hold9&&buffer<=0&&ed<1.4&&b.z<104){let q=tv(a.x,a.y);txt(ed<.67?'AGORA!':'PREPARE',q.x,q.y-91,16,ed<.67?gold:white,4)}
 if(hold9){let q=tv(a.x,a.y);rect(q.x-45,q.y-104,90,9,ink);rect(q.x-43,q.y-102,86*force9,5,force9>.75?gold:cyan)}
 }
}
function decorate9(){
 if(paused||state!=='game')return
 if(mode!==1&&delay>0&&show9&&films9.length&&delay>1.15){
  let u=clamp((2.45-delay)/1.3,0,.999)
  g.drawImage(films9[Math.floor(u*films9.length)],0,0,960,540)
  box(18,15,146,32,ink,gold);txt('▶  REPLAY',91,31,17,gold)
  txt(pad19.active?'A  •  PULAR':touch?'REPLAY':'Z  •  PULAR',480,505,17,white,4);return
 }
 let a=mode===1?tv(b.x,b.y):b
 if(fxOn&&zoom9>0){let z=.085*Math.sin(Math.min(1,zoom9/.4)*Math.PI);g.drawImage(c,-clamp(a.x,0,960)*z,-clamp(a.y-b.z,0,540)*z,960*(1+z),540*(1+z))}
 if(mode!==1&&!delay&&fxOn&&t-filmTime9>.06){
  filmTime9=t;let cv=films9.length>=21?films9.shift():document.createElement('canvas')
  if(cv.width!==768){cv.width=768;cv.height=432}
  cv.getContext('2d').drawImage(c,0,0,768,432);films9.push(cv)
 }
}
function victory9(p,x,y,H){
 if(fxOn){let u=Math.max(0,1.15-delay);life11.win(g,p.id,x,y,H,p.dir,u)
 let talker=ps.find(q=>q.j===p.j&&q.id===lastActorByTeam[p.j])||ps.find(q=>q.j===p.j&&(q.j!==active.j||q===active));if(p===talker)life11.talk(g,p.id,x,y-H*.23,H,u)
 return}
 let u=(1.15-delay)*6+p.id*.6,z=Math.abs(Math.sin(u))*(7+p.id%5*3)
 g.save();g.translate(x,y-z);g.rotate(Math.sin(u)*(p.id%3+1)*.055);actor(g,p.id,6,0,0,H,p.dir);g.restore()
}
function aura9(ctx,id,x,y,h){
 if(id!==star9||!left9||!fxOn)return
 const s=left9*6,hue=[45,267,340,24,194,314,6,51,211,125,280,277,140,325,42,185,258,168,28,190,334,14,213,47][id]
 ctx.save();ctx.translate(x,y);ctx.scale(h/71,h/71)
 ctx.strokeStyle='hsl('+hue+',100%,66%)';ctx.fillStyle=ctx.strokeStyle
 ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=7;ctx.lineWidth=3
 for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,-3,34,10,0,s+i*2.094,s+i*2.094+1.46);ctx.stroke()}
 for(let i=0;i<9;i++){let u=(s*.28+i*.37)%1;ctx.globalAlpha=1-u;ctx.fillRect(Math.cos(i*13+s*.48)*32,-u*88,4,5)}
 ctx.restore()
}

function begin23(){if(pause25.open)pause25.close();arenaFX.reset();devices24=[];clear23();paused=false;
 power9=40;left9=freeze9=zoom9=spin9=0;star9=-1;films9=[]
 motes=[];trace=[];marks=[];netShake=0;spinA=0;bounceTime=0;keys={};held={};paused=false;stick4=null
 if(mode===1)squad=[hero]
 if(squad.length!==count())return
 savedSquads[mode]=squad.slice();hero=squad[0]
 let pool=cast.map((_,i)=>i).filter(i=>!squad.includes(i))
 for(let i=pool.length-1;i>0;i--){let j=Math.floor(rand(0,i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 lineup=Array(14)
 squad.forEach((id,j)=>lineup[6-j]=id)
 for(let j=0;j<7;j++)lineup[13-j]=second23[j]??pool[j]
 rival=lineup[13];lastActorByTeam=[hero,rival]
 sportsAudio.countStop();sportsAudio.champStop()
 state='game';points=[0,0];winner=-1;if(mode===0)dodge27.init();else reset(0);startCount=2.85;sportsAudio.scene('match',mode);sportsAudio.countStart();window.sportsMedals?.start({mode,duel,hero,arena:arena23,cup:!!cup23})
}

function home(){if(pause25.open)pause25.close();duel=false;format23=pickSide=0;cup23=null;second23=[];clear23();stick4=null;frame?.remove();frame=null;openScreen('title');paused=false;keys={};held={};window.focus()}

let active,team,owner,flight,charge,cool,ready,notice,ttl,hits,target,aiTime,buffer,action,invuln
const D=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),nearest=(list,p)=>list.slice().sort((a,z)=>D(a,p)-D(z,p))[0]
function say(s,d=.85){
 if(duel){s=s.replace('DEFENDA A ESQUERDA','2P • ATAQUE À ESQUERDA').replace('ATAQUE À DIREITA','1P • ATAQUE À DIREITA').replace('SAQUE DA CPU','SAQUE DO 2P').replace('SEU SAQUE','SAQUE DO 1P')}
 notice=pad19.active?s.replace(/\bZ\b/g,'A').replace(/\bX\b/g,'B'):touch?s.replace('  •  Z OU X','').replace('  •  X','').replace(' COM X','').replace(/^[ZX]  •  /,''):s;ttl=d}
function reset(side){clear23(true);next20=null;swipe20=0;streak19=assist19=0;arenaFX.reset();
 films9=[];show9=false;hold9=null;force9=0;hand9=1;sparks=[];team=side;ps=[];flight=null;charge=-1;delay=0;cool=0;invuln=.7;clock=0;ready=true;hits=0;rally=0;buffer=0;aiTime=mode===2&&side?rand(1.18,2.05):1.6;target=null;netShake=0
 const even=((points?.[0]||0)+(points?.[1]||0))%2===0
 const spots=mode===1?[[even?564:396,TN.B+4]]:mode===2?[[132,306],[259,156],[260,431],[407,226],[408,365]]:[[120,310],[235,201],[235,420],[384,250],[384,370]]
 for(let j=0;j<2;j++)spots.forEach(([x,y],k)=>{if(j)x=960-x;if(j&&mode===1)y=TN.T+2;ps.push({x,y,hx:mode===1?480:x,hy:y,k,j,id:mode===1?(j?rival:hero):lineup[j?13-k:6-k],jump:0,jumpMax:.55,jumpH:42,swing:0,swingMax:.32,hitZ:36,lean:0,skidT:0,dir:mode===1?(x>480?-1:1):(j?-1:1),run:false,vx:0,vy:0})})
 pTwo=duel?ps.find(v=>v.j===1):null;active=ps[0];owner=ps.find(p=>p.j===side);b={x:owner.x,y:owner.y,z:56,vx:0,vy:0,vz:0,topSpin:0,sideSpin:0,bounces:0,netDead:false};if(mode===3){b.x=owner.x+(side?-1:1)*points22[0][owner.id][3]*.71;b.z=points22[0][owner.id][4]*.71+2}
 if(mode===2){ready=false;if(side)active=ps[3];bounceTime=.48;owner.tip24=true;owner.ballDir=side?4:0;carry22(hand22(owner,1,side?-1:1))}
 say(mode===2?(side?'DEFENDA A ESQUERDA':'ATAQUE À DIREITA'):side?'SAQUE DA CPU':'SEU SAQUE  •  '+(mode===1?'Z OU X':'X'),1.4)
}
function point(j,n=1){
 if(mode===1||!fxOn||films9.length<=8)arenaFX.score(j)
 let scorerId=mode===1?ps[j]?.id:(lastActorByTeam[j]??ps.find(q=>q.j===j)?.id??(j?rival:hero));lastActorByTeam[j]=scorerId
 for(let i of [208,480,752])pop(5,i,208,265,0,.85);points[j]+=n;window.sportsMedals?.point(j);show9=mode!==1&&fxOn&&films9.length>8;delay=show9?2.45:1.15;gain9(j?16:28);sportsAudio.whistle(0);cheer9(scorerId,j===1);team=1-j;if(mode===3)team=j
 if(points[j]>=(mode===2?11:7))winner=j
 say((duel?(j?'2P':'1P'):j?'CPU':'VOCÊ')+'  +'+n,1.55)
}
let motes=[],trace=[],bounceTime=0
function burst(x,y,col,n=10){
 if(!fxOn)return
 for(let i=0;i<n;i++)motes.push({x,y,u:rand(-85,85),v:rand(-110,-16),life:rand(.17,.44),col})
}
function effects(dt){
 netShake=Math.max(0,netShake-dt*3.2)
 for(let m of marks)m.life-=dt
 marks=marks.filter(m=>m.life>0)
 for(let a of motes){a.x+=a.u*dt;a.y+=a.v*dt;a.v+=310*dt;a.life-=dt}
 motes=motes.filter(a=>a.life>0)
 if(mode===1||!flight||delay>0||!fxOn||flight.wind22)trace=[];else{trace.push([b.x,screenBall5(b.y,b.z)]);if(trace.length>16)trace.shift()}
}
// Use actual ground travel. A push from another body is not a new stride.
function travel24(p,dt){
 if(!dt)return
 let x=p.x-p.px,y=p.y-p.py,manual=p===active||p===pTwo
 if(mode===1){x*=.602;y*=.91}
 const dist=Math.hypot(x,y),speed=dist/dt
 const air=p.jump>0||p.dive9>0||p.finish9||p.hang21>0
 const planted=air||mode===3&&flight?.lift>0&&flight.hand===p||mode===2&&flight?.wind22>0&&flight.from22===p
 const threshold=manual?(p.run?5:13):(p.run?11:20)
 const moving=!planted&&speed>threshold&&(!manual||!p.push24||p.wants24||p.dash9)
 if(!moving){
  p.still24=(p.still24||0)+dt
  if(planted||p.still24>.033||speed<.5&&!p.wants24){
   p.run=false;p.gaitSpeed=0;p.gaitFast=false;p._hs=null
  }
  return
 }
 p.still24=0
 const a=Math.atan2(y,x)*4/Math.PI
 if(p.view==null||!p.run||Math.abs((a-p.view+12)%8-4)>.645)p.view=(Math.round(a)+8)%8
 if(!p.run)p.phase=.05
 p.run=true;p.gaitSpeed=speed
 const H=mode===1?tennisH5(p):mode===2?HB:71
 if(speed>148)p.gaitFast=true
 if(speed<101)p.gaitFast=false
 const cycle=H*(p.gaitFast?1.69:1.16)
 p.phase=((p.phase||0)+Math.min(.055,dist/cycle))%1
 if(state==='game'&&!delay&&!paused&&manual){
  let hs=p.phase<.5?0:1
  if(p._hs!=null&&p._hs!==hs)sportsAudio.step(p.id,mode===2,hs,p.gaitFast)
  p._hs=hs
 }
}
function courtLimit24(p){
 const bx=mode===2?[37,923]:p.j?[509,895]:[65,451],top=mode===2?132:171
 p.x=clamp(p.x,bx[0],bx[1]);p.y=clamp(p.y,top,452)
 if(p.x===bx[0]&&p.vx<0||p.x===bx[1]&&p.vx>0)p.vx=0
 if(p.y===top&&p.vy<0||p.y===452&&p.vy>0)p.vy=0
}
function dash24(p,dt){
 let dur=p.fullDash24||.15,u=clamp(p.dash9/dur,0,1)
 let k=mode===1?1:.46+1.08*u
 p.x+=p.dX*dt*k;p.y+=p.dY*dt*k
 p.vx=p.dX*.34;p.vy=p.dY*.34
}
function crossover24(p,x,y){
 hand9=-hand9
 if(!x&&!y){x=p.j?-.74:.74;y=hand9*.68}
 let k=425/(Math.hypot(x,y)||1)
 p.dX=x*k;p.dY=y*k;p.dash9=p.fullDash24=.15
 p.startSide24=b.x-p.x;p.recover9=.53;invuln=.4
}

function move(p,x,y,s,dt){
 p.wants24=s>4
 if(mode===3){
  if(p.dive9>0&&!p.dash9||flight?.lift>0&&flight.hand===p){p.vx=p.vy=0;return}
  if(p.timer5>0&&!p.jump)s*=clamp(1-p.timer5/.38,.16,1)
 }
 if(mode===2&&p.end22>0)s*=.42
 if(mode===2&&flight?.from22){
  if(flight.from22===p&&flight.wind22>0)s*=.10
  if(p===flight.to&&flight.dur-flight.age<.18)s*=.12
 }
 let d=Math.hypot(x-p.x,y-p.y),max=(p===active||p===pTwo)?s:Math.min(s,d*9.5),v=max/(d||1),vx=(x-p.x)*v,vy=(y-p.y)*v
 p.vx??=0;p.vy??=0
 let cap=(p===active||p===pTwo)?(mode===1?8300:mode===3?5350:5100):mode===1?4700:mode===3?2190:2370
 let reversing=vx*p.vx+vy*p.vy<-26000
 if(mode===1&&reversing&&(p.skidT||0)<=0){p.skidT=.22;burst(p.x,p.y,'#dffbff',4)}
 let rate=d<1?1.5:vx*p.vx+vy*p.vy<0?1.38:1,k=Math.min(1,cap*rate*dt/(Math.hypot(vx-p.vx,vy-p.vy)||1))
 p.vx+=(vx-p.vx)*k;p.vy+=(vy-p.vy)*k
 if(Math.abs(p.vx)>12&&(p.swing||0)<=.05)p.dir=Math.sign(p.vx)
 p.x+=p.vx*dt;p.y+=p.vy*dt
}
function launch(x,y,dur,peak,z,kind,to=null){
 let gravity=8*peak/(dur*dur)
 flight={x,y,dur,peak,z,kind,to,X:b.x,Y:b.y,Z:b.z,u:0,age:0,gravity,vz:(z-b.z)/dur+gravity*dur/2,vx:(x-b.x)/dur,vy:(y-b.y)/dur}
 owner=null;trace=[];if(mode!==2||!['pass','shot'].includes(kind))burst(b.x,b.y-b.z,'#fff4a9',5)
}
function travel(dt){
 let f=flight;dt=Math.min(dt,f.dur-f.age);f.age+=dt;f.u=Math.min(1,f.age/f.dur)
 if(f.kind==='pass'){
 let left=Math.max(.06,f.dur-f.age+dt);f.vx=(f.to.x-b.x)/left;f.vy=(f.to.y-b.y)/left
 }
 b.x+=f.vx*dt;b.y+=f.vy*dt;b.z+=f.vz*dt-.5*f.gravity*dt*dt;f.vz-=f.gravity*dt
 if(f.curve)b.x=f.X+(f.x-f.X)*f.u+Math.sin(Math.PI*f.u)*f.curve
 return f.age>=f.dur-1e-6
}

function down(k){return !!pad19.held[k]||!!keys[k]||Object.values(held).includes(k)}
function dx(){if(Math.abs(pad19.x)>.28)return Math.sign(pad19.x);if(stick4)return Math.abs(stick4.x)>11?Math.sign(stick4.x):0;return +down('right')-down('left')}
function dy(){if(Math.abs(pad19.y)>.28)return Math.sign(pad19.y);if(stick4)return Math.abs(stick4.y)>11?Math.sign(stick4.y):0;return +down('down')-down('up')}
function ax(){if(pad19.x)return pad19.x;if(stick4){let m=Math.hypot(stick4.x,stick4.y);return m>8?clamp(stick4.x/50,-1,1):0}return +down('right')-down('left')}
function ay(){if(pad19.y)return pad19.y;if(stick4){let m=Math.hypot(stick4.x,stick4.y);return m>8?clamp(stick4.y/50,-1,1):0}return +down('down')-down('up')}
function take(p){
 let incoming=flight
 if(mode===2){
  p.drRun22=false;p.rest24=0;p.in22=incoming?.to===p&&incoming.recv22?incoming.recv22:Math.sign(b.x-p.x)||(p.j?-1:1)
  p.turn22=p.end22=p.hang21=p.timer5=p.swing=p.dash9=0
  p.catch22=.174;p.free22=.105
  p.ballDir=p.in22<0?4:0;p.dir=p.in22
  bounceTime=.49;carry22(hand22(p,2,p.in22))
  if(incoming?.kind==='pass')sportsAudio.fx('grab')
 }
 assist19=(!p.j||duel)&&flight?.kind==='pass'&&flight.to===p&&Math.hypot(p.x-(p.j?109:851),p.y-306)<550?1.32:0
 if(assist19){say('RECEBA E ARREMESSE!',.68);arenaFX.ring(p.x,p.y,2,50)}
 hand9=1;let change=team!==p.j;owner=p;team=p.j;flight=null;charge=-1;invuln=.84;aiTime=rand(.85,1.65);if(!team)active=p;else if(!duel&&(change||assist&&D(active,p)>155))active=nearest(ps.filter(q=>!q.j),p)
 if(!team)gain9(change?21:10)
 let next=next20;next20=null;swipe20=0
 if(next?.who===p&&!team){
  if(next.k==='x')pass(p)
  else if(next.k==='v'&&D(p,{x:851,y:306})<186)finish9(p)
  else if(D(p,{x:851,y:306})<=550){charge=Math.min(.52,next.age);if(next.released||next.k==='v'){charge=.16;shoot()}}
  else say('AVANCE OU PASSE COM X')
 }
 if(duel&&p.j)secondCatch23(p);else if(duel)p2.next=null;
 if(change){say(duel?(team?'BOLA DO 2P':'BOLA DO 1P'):team?'BOLA DA CPU':'SUA BOLA');clock=0}
}
function passTarget(p){
 let opts=ps.filter(q=>q!==p&&q.j===p.j),vx=p.j?(duel?padMove23().x||(!padMove23().y?-1:0):-1):ax()||(!ay()?1:0),vy=p.j?(duel?padMove23().y:0):ay()
 function value(q){let d=D(q,p)||1;let user=(!p.j||duel)&&assist,mag=Math.hypot(vx,vy)||1
  let room=Math.min(120,D(q,nearest(ps.filter(a=>a.j!==p.j),q)))
  return ((q.x-p.x)*vx+(q.y-p.y)*vy)/d/mag*(user?260:180)-d*.16+room*.62+(user?Math.min(52,basketLane21(p,q))*1.85:p.j?Math.min(65,basketLane21(p,q))*3.3:0)}
 return opts.sort((a,b)=>value(b)-value(a))[0]
}
function pass(p){
 charge=-1
 const q=passTarget(p),dx=q.x-p.x,range=D(p,q),d=Math.abs(dx)<18?(p.j?-1:1):Math.sign(dx)
 let recv=Math.abs(dx)>85?-d:d
 const open=(team||assist)&&basketLane21(p,q)<(team?48:31)
 let pt=hand22(q,2,recv)
 launch(pt.x,pt.y,clamp((range-42)/1020,.126,.44),open?48:clamp(range*.087,9,22),pt.z,'pass',q)
 flight.recv22=recv
 prep22(p,d,.113)
}
function tolerance(){
 let r=Math.hypot(owner.x-(owner.j?109:851),owner.y-306)
 return r>550?0:(assist?.05:0)+(assist19>0?.067:0)+(r<143?.33:r<300?.19:.105)-(D(owner,nearest(ps.filter(a=>a.j!==owner.j),owner))<59?.035:0)
}
function shoot(){
 if(!owner||mode!==2)return
 let p=owner,x=team?109:851,r=Math.hypot(p.x-x,p.y-306),contest=D(p,nearest(ps.filter(q=>q.j!==team),p))<59
 let error=team&&!duel?(Math.random()-.5)*(contest?3.6:1.85)*(1-level23()*.09):(charge-.72)/Math.max(.07,tolerance())
 if((!team||duel)&&assist&&charge>=0&&charge<.39&&r<=550){
  if(r<158){finish9(p);return}
  let quality=(contest?.31:0)+(r>340?.38:.13)-(assist19>0?.21:0)
  error=(Math.random()<.5?-1:1)*(.37+quality+Math.random()*.50)
 }
 if(r>550)error=-2
 error/=1+.22*boost9(p.id,3)
 lastActorByTeam[team]=p.id;sportsAudio.fx('jump')
 if((!team||duel)&&assist19>0&&Math.abs(error)<.94){bonus19('PASSE E CESTA!',p.x,p.y-65,2);error=0}
 else if(!team&&Math.abs(error)<.38){gain9(20);sportsAudio.sparkle(.02,1.1);say('PERFEITO!',.5);punch9()}
 let miss=clamp(error,-2.5,2.5)*15
 doJump(p,.41,19);charge=-1
 launch(x+miss*(team?-1:1),306+miss*.24,(.47+r/1040)/(1+.06*boost9(p.id,1)),66+r*.093,134,'shot')
 flight.n=r>290?3:2
 prep22(p,p.j?-1:1,.082)
}

function reach21(){
 return owner?.j&&invuln<=0&&D(owner,active)<(assist?75:65)&&D(active,b)<(assist?74:56)
}
function steal21(){
 if(!reach21())return false
 let x=b.x,y=b.y
 take(active);sportsAudio.fx('grab');say('ROUBADA!',.48);pad19.rumble(72,.22)
 arenaFX.ring(x,y-23,5,44);return true
}
function basket(dt){
 for(let q of ps){
  if(q.tip24){q.tip24=false;q.in22=q.j?-1:1;q.free22=.105}
  if(q.end22>0)q.end22=Math.max(0,q.end22-dt)
  if(q.catch22>0)q.catch22=Math.max(0,q.catch22-dt)
  else if(q.free22>0)q.free22=Math.max(0,q.free22-dt)
 }
 clock+=dt
 if(next20&&!next20.released)next20.age+=dt
 if(swipe20>0){
  swipe20=Math.max(0,swipe20-dt)
  if(!steal21()&&!swipe20&&owner?.j&&D(owner,active)<105)sportsAudio.fx('push')
 }
 assist19=Math.max(0,assist19-dt);if(clock>24&&owner){sportsAudio.whistle(0);take(nearest(ps.filter(p=>p.j!==team),owner));say('24 SEGUNDOS');return}
 if(charge>=0){charge+=dt;if(charge>1.15)shoot()}
 for(let p of ps)if(p!==active&&p!==pTwo&&!p.finish9&&!p.hang21){
 let X,Y,mirror=p.j?-1:1,pace=182
 if(p===owner){let g0=nearest(ps.filter(a=>!a.j),p),evade=D(g0,p)<92?(p.y<g0.y?-64:64):0;X=158;Y=clamp(306+Math.sin(clock*2.1+p.k)*56+evade,184,428);pace=228+level23()*9}
 else if(p.j===team){let advance=clamp((team?960-b.x:b.x)-110,0,465)
 X=p.hx+mirror*advance;Y=p.hy+Math.sin(clock*2.3+p.k)*28;pace=206
 if(owner&&advance>195){let lane=(p.k-owner.k+5)%5;X=team?960-[0,642,618,796,762][lane]:[0,642,618,796,762][lane];Y=[0,153,430,226,372][lane]+22*Math.sin(clock*2.4+p.k*1.3)}}
 else{
 let q=ps.find(a=>a.j===team&&a.k===p.k)||owner||b,rimX=p.j?851:109
 X=q.x+(rimX-q.x)*.22;Y=q.y+(306-q.y)*.18;X=p.j?clamp(X,340,842):clamp(X,118,620);pace=196
 if(q===owner){X=q.x+(rimX-q.x)*.16-mirror*28;Y=q.y+(306-q.y)*.12;pace=224}
 }
 if(flight&&['rebound','loose'].includes(flight.kind)&&p===nearest(ps.filter(q=>q.j===p.j&&q!==active&&q!==pTwo),flight)){X=flight.x;Y=flight.y;pace=240}
 for(let a of ps)if(a.j===p.j&&a!==p){let d=D(a,p);if(d<103){let k=(103-d)/Math.max(1,d);X+=(p.x-a.x)*k;Y+=(p.y-a.y)*k}}
 if(!duel&&p.j&&flight?.kind==='shot'&&!team&&flight.u<.16&&D(p,b)<68&&!p.jump&&Math.random()<dt*6){doJump(p,.49,51);impact(p,1,.49,-1)}
 move(p,clamp(X,61,899),clamp(Y,134,448),pace,dt)
 }
 for(let i=0;i<10;i++)for(let j=0;j<i;j++){
 let a=ps[i],b2=ps[j],d=D(a,b2),space=a.j===b2.j?58:38
 if(d<space&&d>.001&&!a.finish9&&!b2.finish9&&!a.hang21&&!b2.hang21){
  let nx=(a.x-b2.x)/d,ny=(a.y-b2.y)/d,pen=space-d,ha=a===active||a===pTwo,hb=b2===active||b2===pTwo,wa=ha===hb?.5:ha?.20:.80,wb=1-wa
  a.push24=b2.push24=true
  a.x=clamp(a.x+nx*pen*wa,37,923);a.y=clamp(a.y+ny*pen*wa,132,452)
  b2.x=clamp(b2.x-nx*pen*wb,37,923);b2.y=clamp(b2.y-ny*pen*wb,132,452)
  let rvx=(a.vx||0)-(b2.vx||0),rvy=(a.vy||0)-(b2.vy||0),vn=rvx*nx+rvy*ny
  if(vn<0){a.vx=(a.vx||0)-vn*nx*wa;a.vy=(a.vy||0)-vn*ny*wa;b2.vx=(b2.vx||0)+vn*nx*wb;b2.vy=(b2.vy||0)+vn*ny*wb}
 }
 }
 if(owner){
 let p=owner
 dribble22(p,dt)
 if(duel)return
 if(team){
 let g0=nearest(ps.slice(0,5),p),distRim=Math.hypot(p.x-109,p.y-306),pressed=D(g0,p)<54
 aiTime-=dt;if(aiTime<0||(pressed&&p.x>250&&aiTime<.35)){if(distRim<172&&(!pressed||Math.random()<.65))finish9(p);else if((p.x<375&&!pressed)||clock>14||(p.x<290&&Math.random()<.6))shoot();else if((pressed||Math.random()<.78)&&D(p,passTarget(p))>77){pass(p);aiTime=rand(.55,1.15)}else aiTime=.42}
 }else if(invuln<=0&&cool<=0&&charge<0){let q=nearest(ps.slice(5),p);if(D(q,p)<40){cool=1.1;if(D(q,p)<40&&!p.dash9&&Math.random()<.12)take(q)}}
 }else if(flight){
 let f=flight
 if(f.finisher){inAir9(f,dt);return}
 if(f.wind22>0){wind22(f,dt);return}
 let done=f.from22&&f.kind==='pass'?passStep22(f,dt):travel(dt)
 if(duel&&assist&&['loose','rebound'].includes(f.kind)&&f.u>.42&&pTwo.jump>0&&b.z<110&&D(pTwo,b)<62){take(pTwo);say('REBOTE!');return}
 if(assist&&['loose','rebound'].includes(f.kind)&&f.u>.42&&active.jump>0&&b.z<110&&D(active,b)<62){
  take(active);gain9(12);say('REBOTE!',.5);sportsAudio.fx('grab');return
 }
 if(f.kind==='shot'&&f.u<.45&&b.z<123){
 let q=ps.find(a=>a.j!==team&&a.jump>.07&&a.jump<a.jumpMax-.045&&D(a,b)<48+boost9(a.id,2)*3)
 if(q){if(!q.j)gain9(29);sportsAudio.guard();sportsAudio.fx('hit');say('TOCO!');punch9();arenaFX.impact(b.x,b.y-b.z,true,5);pop(2,b.x,b.y-b.z,120);launch(clamp(b.x+(team?115:-115),85,875),clamp(b.y+65,182,428),.43,20,13,'rebound');return}
 }
 if(f.kind==='pass'){
 let q=nearest(ps.filter(p=>p.j!==team),b)
 if(!f.from22&&assist&&!team&&f.u>.58&&D(f.to,b)<35&&b.z<69)take(f.to);else if(f.u>.26&&f.u<.88&&D(q,b)<(assist&&q===active?42:26)&&b.z<75)take(q);else if(done)take(f.to)
 }else if(done){
 if(f.kind==='shot'){let rim=team?109:851,err=Math.hypot(b.x-rim,b.y-306)
 if(err<=15.5){sportsAudio.sparkle(0,1.15);arenaFX.cheerRim(rim);punch9();pop(2,rim,172,119);pop(5,rim,170,174,0,.52);burst(rim,172,gold,18);launch(rim,306,.24,3,74,'swish');flight.n=f.n}
 else{let bank=(b.x-rim)*(team?-1:1)>19;sportsAudio.bounce(.92);say(bank?'NA TABELA!':'NO ARO!');burst(b.x,b.y-b.z,white)
 let speed=Math.abs(f.vx);launch(rim+(team?1:-1)*clamp(speed*.24+err*1.6,65,180),clamp(306+(b.y-306)*7+rand(-42,42),180,421),.52+speed*.0003,bank?28:46,15,'rebound')
 active=nearest(ps.slice(0,5),flight)}}
 else if(f.kind==='swish')point(team,f.n)
 else if(f.kind==='rebound'){let cost=a=>D(a,b)-(a.jump?44:0)-(assist&&a===active?16:0)-boost9(a.id,2)*4;let q=ps.slice().sort((a,z)=>cost(a)-cost(z))[0];if(cost(q)<(assist&&q===active?88:66)){take(q);say('REBOTE!');if(!q.j)gain9(10)}else launch(b.x+(team?28:-28),b.y,.38,27,15,'loose')}
 else {let q=nearest(ps,b);if(D(q,b)<71)take(q);else launch(b.x,b.y,.23,7,15,'loose')}
 }
 }
}
const TDRAG=.26,TGRAV=760,TBALL=10
function dragSpan(T){return T<=1e-5?0:(1-Math.exp(-TDRAG*T))/TDRAG}
function syncTennisFlight(){
 if(!b||ready){flight=null;return}
 let gEff=Math.max(320,TGRAV+(b.topSpin||0))
 let disc=Math.max(0,b.vz*b.vz+2*gEff*Math.max(0,b.z-TBALL))
 let tRem=Math.max(.01,(b.vz+Math.sqrt(disc))/gEff),S=dragSpan(tRem)
 b.tRem=tRem
 b.tx=clamp(b.x+b.vx*S+(b.sideSpin||0)*(tRem-S)/TDRAG,TN.WL+8,TN.WR-8)
 b.ty=clamp(b.y+b.vy*S,TN.T-26,TN.B+26)
 b.dur=Math.max(.05,(b.age||0)+tRem)
 flight={x:b.tx,y:b.ty,u:clamp((b.age||0)/b.dur,0,1),kind:b.bounces?'bounce':'return',power:b.power}
}
function collideTennisPlayer(q){
 if(ready&&q===owner){
  let minX=TN.SL+14,maxX=TN.SR-14,minY=q.j?TN.T-8:TN.B-2,maxY=q.j?TN.T+4:TN.B+11
  if(q.x<minX){q.x=minX;if(q.vx<0)q.vx=0}else if(q.x>maxX){q.x=maxX;if(q.vx>0)q.vx=0}
  if(q.y<minY){q.y=minY;if(q.vy<0)q.vy=0}else if(q.y>maxY){q.y=maxY;if(q.vy>0)q.vy=0}
  return
 }
 let minX=TN.WL+5,maxX=TN.WR-5,minY=q.j?TN.T-12:TN.NET+15,maxY=q.j?TN.NET-13:TN.B+14
 if(q.x<minX){q.x=minX;if(q.vx<0)q.vx=0}else if(q.x>maxX){q.x=maxX;if(q.vx>0)q.vx=0}
 if(q.y<minY){q.y=minY;if(q.vy<0)q.vy=0}else if(q.y>maxY){q.y=maxY;if(q.vy>0)q.vy=0}
 for(let px of [TN.NL,TN.NR]){
  let dxp=q.x-px,dyp=q.y-TN.NET,dp=Math.hypot(dxp,dyp)
  if(dp<20&&dp>.001){
   let nx=dxp/dp,ny=dyp/dp;q.x=px+nx*20;q.y=TN.NET+ny*20
   let vn=(q.vx||0)*nx+(q.vy||0)*ny;if(vn<0){q.vx-=vn*nx;q.vy-=vn*ny}
  }
 }
}
function tennisHit(k){const manual19=buffer>0
 let side=team,p=ready?owner:ps[side],wasServe=ready
 let human2=side&&duel,v2=padMove23(),aimX=side?(human2?v2.x:0):ax(),aimY=side?(human2?v2.y:0):ay()
 ready=false;if(!human2)buffer=0;owner=null
 let hard=k==='x',style=side?(human2?p2.spin:0):spin9,strength=side?(human2?p2.charge:0):force9
 if(human2){p2.buffer=0;p2.hold=null;p2.charge=0}
 let perfect=!side&&!wasServe&&Math.hypot(Math.max(0,Math.abs(b.x-p.x)-55)/80,(b.y-p.y)/60)<.62
 if(!side)streak19=perfect&&manual19?streak19+1:0
 const turbo19=!side&&streak19>=2
 if(!side){gain9(wasServe?6:perfect?25:15);hold9=null;force9=0;if(perfect){say('PERFEITO!',.46);punch9()}}
 if(wasServe){
  ttl=0;b.x=p.x+(side?-42:42);b.y=p.y+(side?7:-7);b.z=48
  doJump(p,.38,24);doSwing(p,.34);p.hitZ=70
 }else{
  if(Math.abs(b.x-p.x)>5)p.dir=Math.sign(b.x-p.x)
  let distXY=Math.hypot(b.x-p.x,b.y-p.y)
  if(distXY>87){
   let pull=Math.min(distXY-82,9)/distXY
   p.x+=pull*(b.x-p.x);p.y+=pull*(b.y-p.y)
   p.vx=(p.vx||0)+(b.x-p.x)*3;p.vy=(p.vy||0)+(b.y-p.y)*2.2
   p.lean=clamp((b.x-p.x)*.0045,-.24,.24)
   collideTennisPlayer(p)
  }
  b.z=clamp(b.z,14,96);p.hitZ=b.z;doSwing(p,.34)
 }
 impact(p,1,.34,b.x<p.x?-1:1)
 let pos5=tv(b.x,b.y),contact=tennisPoint21(p,p.facing5)
 b.c21={x:contact.x-pos5.x,y:contact.y-(pos5.y-b.z)}
 pos5={x:contact.x,y:contact.y+b.z}
 arenaFX.impact(contact.x,screenBall5(contact.y+b.z,b.z),hard,hard?4:5)
 pop(4,pos5.x,pos5.y-b.z,97,side?Math.PI:0,.26)
 pop(2,pos5.x,pos5.y-b.z,hard?90:58,0,.22)
 let isSmash=!wasServe&&hard&&b.z>=50
 let isVolley=!wasServe&&b.bounces===0&&(side?b.y>TN.ST+10:b.y<TN.SB-10)
 if(isSmash){doJump(p,.45,38);b.z=Math.max(b.z,66);p.hitZ=b.z}
 else if(isVolley&&hard)doJump(p,.24,14)
 let reachD=wasServe?0:Math.hypot(Math.max(0,Math.abs(b.x-p.x)-45)/90,(b.y-(p.y+(side?4:-6)))/60)
 let sweet=wasServe?1:clamp(1.06-Math.max(0,reachD-.45)*.36,.78,1.04)
 let tx,ty,even=((points[0]+points[1])%2===0)
 if(wasServe){
  let boxL=side?(even?488:TN.SL+18):(even?TN.SL+18:488)
  let boxR=side?(even?TN.SR-18:472):(even?472:TN.SR-18)
  let mid=(boxL+boxR)*.5,half=(boxR-boxL)*.44
  tx=side&&!duel?rand(boxL+10,boxR-10):clamp(mid+aimX*half+rand(-9,9),boxL+6,boxR-6)
  ty=human2?clamp(TN.SB-(hard?22:42)+aimY*22,TN.NET+34,TN.SB-12):side?rand(TN.NET+44,TN.SB-14):clamp((hard?TN.ST+22:TN.ST+42)+aimY*22+rand(-8,8),TN.ST+12,TN.NET-34)
 }else if(!side){
  let netProx=clamp(1-(p.y-TN.NET)/(TN.B-TN.NET),0,1),maxSpread=290+netProx*74
  if(Math.abs(aimX)>.14)tx=480+clamp(aimX,-1,1)*maxSpread+rand(-12,12)
  else tx=480-(p.x-480)*.34+rand(-44,44)
  if(aimY<-.16)ty=rand(TN.T+16,TN.T+44)
  else if(aimY>.16)ty=rand(TN.NET-94,TN.NET-46)
  else ty=isSmash?rand(TN.T+38,TN.T+96):hard?rand(TN.T+24,TN.T+68):rand(TN.T+22,TN.T+64)
 }else{
  let foe=ps[0],foeAtNet=foe.y<TN.SB-10,foeDeep=foe.y>TN.B-10
  let openSide=foe.x>480?rand(TN.L+26,422):rand(538,TN.R-26)
  tx=Math.random()<(foeAtNet?.82:.72)?openSide:rand(TN.L+34,TN.R-34)
  if(foeAtNet&&!isSmash&&Math.random()<.46){style=3;ty=rand(TN.B-42,TN.B-16)}
  else if(foeDeep&&!isSmash&&Math.random()<.28){style=2;ty=rand(TN.NET+46,TN.NET+92)}
  else ty=isSmash?rand(TN.B-112,TN.B-44):hard?rand(TN.B-74,TN.B-18):rand(TN.B-96,TN.B-24)
 }
 if(human2&&!wasServe){
  tx=Math.abs(aimX)>.14?480+aimX*(290+74*clamp(1-(TN.NET-p.y)/(TN.NET-TN.T),0,1)):480-(p.x-480)*.34
  ty=aimY>.16?rand(TN.B-44,TN.B-16):aimY<-.16?rand(TN.NET+46,TN.NET+94):rand(TN.B-72,TN.B-24)
  style=p2.spin
 }
 tx=clamp(tx,TN.L+18,TN.R-18)
 ty=side?clamp(ty,TN.NET+34,TN.B-14):clamp(ty,TN.T+14,TN.NET-34)
 let topSpin=isSmash?240:hard?(isVolley?95:190):(aimY>.16&&!side?-75:-30)
 let sideSpin=clamp((p.vx||0)*.24,-85,85)+(wasServe&&!hard?(even?-1:1)*(side?-85:85):hard?aimX*28:(side?-52:52)*(aimX||(p.x>480?-.65:.65)))
 if(style===1)topSpin=255
 if(style===2){topSpin=-104;sideSpin=(aimX||1)*165}
 if(style===3){topSpin=60;if(!wasServe)ty=side?clamp(ty,TN.B-46,TN.B-16):TN.T+28}
 let dist=Math.hypot(tx-b.x,ty-b.y)
 let spd=(isSmash?845:wasServe?(hard?765:615):hard?(isVolley?710:660):(aimY>.16&&!side?425:490))*sweet
 spd*=1+strength*.29+(perfect?.11:0)+boost9(p.id,1)*.052
 if(style===2)spd*=.86; if(turbo19)spd*=1.18
 let T=clamp(dist/spd,isSmash?.32:.41,hard?.88:1.18),gEff=TGRAV+topSpin
 let uNet=clamp((TN.NET-b.y)/((ty-b.y)||1),.05,.95)
 let minNetZ=isSmash?TN.NH+8:hard?(sweet<.83&&b.z<21&&Math.random()<.24?TN.NH-1.5:TN.NH+12):(aimY<-.16&&!wasServe?TN.NH+58:TN.NH+38)
 if(style===3){minNetZ=147;T=Math.max(.9,T)}
 if(style===1)minNetZ=TN.NH+16
 let reqT2=(minNetZ-b.z*(1-uNet)-TBALL*uNet)/(.5*gEff*uNet*(1-uNet))
 if(reqT2>0){let tMin=Math.sqrt(reqT2)*1.035;if(T<tMin)T=Math.min(1.28,tMin)}
 let S=dragSpan(T)
 b.vx=(tx-b.x-sideSpin*(T-S)/TDRAG)/S;b.vy=(ty-b.y)/S;b.vz=(TBALL-b.z+.5*gEff*T*T)/T
 b.topSpin=topSpin;b.sideSpin=sideSpin;b.bounces=0;b.age=0;b.netDead=false;b.netClip=false
 b.elastic9=p.id===23&&!!boost9(p.id,1);b.power=!!boost9(p.id,1)||isSmash||(hard&&sweet>.96);b.tried=false
 team=1-side;hits=0;rally++;target=ps[team];if(!team)active=ps[0]
 trace=[]
 lastActorByTeam[side]=p.id;burst(b.x,b.y-b.z,isSmash?gold:hard?'#fff4a9':cyan,isSmash?14:7)
 sportsAudio.strike(isSmash?1.3:hard?1.02:.8);if(isSmash||perfect)sportsAudio.sparkle(.02,1)
 if(turbo19){b.power=true;bonus19('RALI TURBO  ×'+streak19,pos5.x,screenBall5(pos5.y,b.z),5)}
 else if(isSmash)say('SMASH!',.55)
 syncTennisFlight()
 let rec=ps[team]
 rec.fore21=b.tx<180?-1:b.tx>780?1:b.tx<rec.x?-1:1
}
function tennisCourts(dt){
 if(ready){
  b.x=owner.x+(owner.j?-42:42);b.y=owner.y;b.z=34+Math.sin(clock*4.5)*3.5;flight=null
  spinA+=dt*1.3
  if(team&&duel){if(p2.buffer>0||p2.hold&&p2.charge>=1)tennisHit(p2.hold||p2.action)}else if(team&&clock>1.2)tennisHit(Math.random()<.62?'x':'z')
  else if(!team&&buffer>0)tennisHit(action);else if(!team&&assist&&hold9&&force9>=1)tennisHit(hold9)
  return
 }
 let cpu=ps[1]
 if(!duel){
 if(team===1&&!b.netDead){
  if((b.age||0)>.055){
   let rush=b.ty<TN.ST+20&&b.z<64
   if(b.bounces===0)move(cpu,clamp(b.tx+b.vx*.10,TN.WL+10,TN.WR-10),clamp(b.ty-(rush?8:20),TN.T-10,TN.NET-18),361+level23()*23,dt)
   else move(cpu,clamp(b.x+b.vx*.08,TN.WL+10,TN.WR-10),clamp(b.y+b.vy*.08-5,TN.T-10,TN.NET-16),396+level23()*23,dt)
  }
 }else{let homeY=b.y<TN.NET+70&&cpu.y>TN.ST-16?TN.ST-14:TN.T+14;move(cpu,clamp(480+(b.x-480)*.24,TN.SL+24,TN.SR-24),homeY,248,dt)}
 collideTennisPlayer(cpu)}
 let px=b.x,py=b.y,pz=b.z,gEff=Math.max(320,TGRAV+(b.topSpin||0))
 b.vx+=(-TDRAG*b.vx+(b.sideSpin||0))*dt
 b.vy+=(-TDRAG*b.vy)*dt
 b.vz-=gEff*dt
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.age=(b.age||0)+dt
 spinA+=dt*(2.5+Math.hypot(b.vx,b.vy)*.022+Math.abs(b.topSpin||0)*.018)
 if((py-TN.NET)*(b.y-TN.NET)<=0&&Math.abs(b.y-py)>1e-6){
  let u=Math.abs(py-TN.NET)/Math.abs(b.y-py),cx=px+(b.x-px)*u,cz=pz+(b.z-pz)*u
  if(cx>=TN.NL-8&&cx<=TN.NR+8){
   if((Math.abs(cx-TN.NL)<9||Math.abs(cx-TN.NR)<9)&&cz<TN.NH+10&&!b.netDead){
    b.netDead=true;netShake=.95;b.y=TN.NET+(py<TN.NET?-3:3);b.vy=-b.vy*.34;b.vx=-b.vx*.4+(cx<480?75:-75);b.vz*=.3
    burst(cx,TN.NET-Math.min(cz,TN.NH+6),gold,10);sportsAudio.fx('hit');say('POSTE!');point(b.bounces?1-team:team);return
   }
   if(cz>=TN.NH-3.5&&cz<TN.NH+5.5&&!b.netClip&&!b.netDead){
    b.netClip=true;netShake=.85;b.vx*=.64;b.vy*=.52;b.vz=Math.max(b.vz*.45,96);b.topSpin*=.4
    burst(cx,TN.NET-TN.NH,white,9);sportsAudio.guard();say('NA FITA!',.55)
   }else if(cz<TN.NH-3.5&&!b.netDead){
    b.netDead=true;netShake=1.25;b.y=TN.NET+(py<TN.NET?-3:3);b.vy=-b.vy*.24;b.vx*=.42;b.vz=Math.min(b.vz*.2,18)
    burst(cx,TN.NET-Math.max(12,cz),white,11);sportsAudio.fx('hit')
    if(!b.bounces)say('REDE!')
    point(b.bounces?1-team:team);return
   }
  }
 }
 if(b.x<=TN.WL+6&&b.vx<0){b.x=TN.WL+6;b.vx=-b.vx*.52;burst(b.x,b.y-b.z,gold,6);beep(165,.06,75)}
 else if(b.x>=TN.WR-6&&b.vx>0){b.x=TN.WR-6;b.vx=-b.vx*.52;burst(b.x,b.y-b.z,gold,6);beep(165,.06,75)}
 if(b.z<=TBALL&&b.vz<0){
  b.z=TBALL;b.bounces++;b.age=0
  let bounce5=tv(b.x,b.y);arenaFX.emit(bounce5.x,bounce5.y,13,1,1,.79);pop(3,bounce5.x,bounce5.y,70,0,.29);if(fxOn)marks.push({x:b.x,y:b.y,life:.65})
  burst(b.x,b.y,'#d9fbff',6)
  if(b.bounces>=2||b.netDead){arenaFX.emit(b.x,b.y,32,3,1,1.2);arenaFX.ring(b.x,b.y,3,69);burst(b.x,b.y,white,14);point(1-team);return}
  if((team===1&&b.y>TN.NET)||(team===0&&b.y<TN.NET)){point(team);return}
  let sf=clamp((b.topSpin||0)/240,-.5,1)
  b.vz=(b.elastic9?1.32:1)*Math.max(138,Math.min(340,-b.vz*(.69-sf*.06)))
  b.vy*=(.77+sf*.11)
  b.vx=b.vx*.80+(b.sideSpin||0)*.28
  b.topSpin*=.38;b.sideSpin*=.42
  sportsAudio.bounce(.84)
 }
 if(b.bounces>=1&&((team===0&&b.y>TN.B+24)||(team===1&&b.y<TN.T-24))){burst(b.x,clamp(b.y,TN.T,TN.B),gold,14);point(1-team);return}
 if(b.bounces===0&&(b.y>TN.B+28||b.y<TN.T-28)){say('FORA!');point(team);return}
 syncTennisFlight()
 if(!b.netDead&&(team===0?b.y>TN.NET+4:b.y<TN.NET-4)){
  let p=ps[team],cy=p.y+(team?4:-6),ed=Math.hypot(Math.max(0,Math.abs(b.x-p.x)-(team&&!duel?19:assist?42:14))/90,(b.y-cy)/60)
  let receding=(b.x-p.x)*b.vx+(b.y-cy)*b.vy>=0
  if(!team){
   if(assist&&hold9&&ed<1.16&&b.z<=110&&(ed<.59||receding||b.y>=TN.B-3)){
    action=hold9;buffer=.1;tennisHit(action);return
   }
   if(buffer>0&&ed<=(assist?1.29:1.04)+.075*boost9(p.id,2)+.04*boost9(p.id,3)+(p.dash9>0?.3:0)&&b.z<=(assist?112:98)&&(ed<=(assist?.91:.82)||receding||(b.z<22&&b.vz<0))){tennisHit(action);return}
   if(assist&&!hold9&&buffer<=0&&ed<.64&&b.z<61&&(b.bounces>=1||p.y<TN.NET+64)){tennisHit('z');return}
  }else if(duel){
   if((p2.buffer>0||p2.hold)&&ed<=(assist?1.29:1.04)+(p.dash9>0?.3:0)&&b.z<=(assist?112:98)&&(ed<.91||receding||b.z<22)){tennisHit(p2.hold||p2.action);return}
   if(assist&&!p2.hold&&p2.buffer<=0&&ed<.64&&b.z<61&&(b.bounces>=1||p.y>TN.NET-64)){tennisHit('z');return}
  }else if(ed<.78&&b.z<(b.bounces?70:58)&&!b.tried&&(ed<.54||receding)){
   b.tried=true
   let miss=.045-.014*level23()+rally*.011+(b.power?.17:0)+(ed>.63?.14:0)
   if(Math.random()>miss){tennisHit(b.z>=52||Math.random()<.58?'x':'z');return}
  }
 }
}
function hit(k){
 if(mode===1){tennisHit(k);return}
 let arriving23={x:b.x,y:b.y,z:b.z},buffered20=team&&duel?p2.buffer>0:buffer>0,side=team,isV=mode===3,p=ready?owner:side?(duel?pTwo:flight.to||target):active,aim=side&&duel?Math.sign(padMove23().x):dx(),wasServe=ready
 if((!side||duel)&&assist&&hits===2&&k==='z')k='x'
 let block=k==='x'&&!wasServe&&flight?.kind==='return'&&Math.abs(p.x-480)<86&&b.z>60
 let bump=k==='x'&&!wasServe&&flight?.kind==='return'&&b.z<50
 let pose=k==='z'?(p.dive9>0||(!hits&&!wasServe&&b.z<57)?5:0):block?1:bump?5:2
 if(p.dive9>0)pose=5;if(pose===5)bump=true;let digging=p.dive9>0&&bump
 if(!side){gain9(wasServe?5:block?24:15);if(block||hits>0&&k==='x')punch9()}
 ready=false;if(side&&duel)p2.buffer=0;else buffer=0;doSwing(p,.32)
 if((pose===2||block)&&!p.jump)doJump(p,.46,block?27:32);else if(p.jump>0&&pose!==2&&!block&&p.block9>0){pose=1;bump=false;block=true}
 p.vx=p.vy=0;impact(p,pose,pose===5?.33:pose===0?.38:.46,p.j?-1:1)
 if(wasServe){ttl=0;b.x=p.x+(p.j?-31:31);b.y=p.y}
 if(digging){p.dash9=0;p.vx=p.vy=0;p.dive9=Math.min(.33,Math.max(.235,p.dive9))}
 b.x=p.x+(digging?(p.dX<0?-1:1)*rect21[3][p.id][3]*.71:(p.j?-1:1)*(pose===2?23:bump?26:0));b.y=p.y
 lastActorByTeam[side]=p.id;b.z=digging?25:pose===2?98:block?91:bump?39:liftHeight8(p)
 if(isV&&k==='z'&&hits<2&&!wasServe){
 sportsAudio.bounce(.76);let q=nearest(ps.filter(a=>a.j===side&&a!==p),{x:!hits?(side?690:270):side?545:415,y:!side&&dy()?305+dy()*110:clamp(p.y+(306-p.y)*.35,190,420)})
 hits++
 let x21=hits===2?(side?565:395):side?690:270,y21=side&&duel&&padMove23().y?305+padMove23().y*104:!side&&dy()?305+dy()*104:clamp(p.y*.48+q.y*.52,195,416)
 let time21=clamp(.79+D(q,{x:x21,y:y21})/1100,.80,1.02)
 launch(x21,y21,time21,hits===2?99:78,62,'set',q);hold8(p,digging?.105:.15);volleyStart23(flight,p,arriving23);target=q;if(!side)active=q;else if(duel)pTwo=q;say(side?duel?'2P • '+(hits===1?'LEVANTAR':'CORTAR'):'LEVANTAMENTO':hits===1?"Z  •  LEVANTAR":"X  •  CORTAR",.68);return
 }
 let X,Y,hard=k==='x',power=hard&&hits>0
 const spike19=(!side||duel)&&hard&&hits===2&&flight?.kind==='set'&&flight.u>=.62&&flight.u<.985&&(!assist||buffered20)&&pose===2
 if(pose===2)sportsAudio.strike(power?1.25:1);else if(block)sportsAudio.guard();else sportsAudio.bounce(.82)
 if(side&&duel){X=aim<0?111:aim>0?393:rand(152,308);Y=padMove23().y?306+padMove23().y*115:rand(185,420)}else if(side){let openY=ps.slice(0,5).filter(a=>a.y<306).length>2?rand(330,435):rand(177,285);X=power?rand(95,365):rand(85,425);Y=Math.random()<.68?openY:rand(177,435)}else{X=aim<0?567:aim>0?849:rand(652,808);Y=dy()?306+dy()*115:rand(185,420)}
 let range=Math.hypot(X-b.x,Y-b.y)
 let dur=clamp(.41+range/(power?1350:hard?960:670),.58,1.26)
 dur/=1+boost9(p.id,1)*.062+(p.block9>0?.12:0)
 if(side&&power&&!duel)dur*=.86-.026*level23(); if(spike19){dur*=.76;bonus19('CORTE METEORO!',b.x,b.y-b.z,3);sportsAudio.fx('meteor')}
 let arc=spike19?42:power?67:hard?91:119
 let u=clamp((480-b.x)/(X-b.x),.045,.955);arc=Math.max(arc,(79-b.z*(1-u)-14*u)/(4*u*(1-u)))
 launch(X,Y,dur,arc,14,'return');hold8(p,bump?.14:.19);volleyStart23(flight,p,arriving23);flight.curve=0
 flight.power=power||!!boost9(p.id,1);if(boost9(p.id,1))flight.curve=(p.id%2?1:-1)*Math.min(42,range*.06);team=1-side;hits=0;rally++;target=nearest(ps.filter(q=>q.j===team),flight)
 if(team&&duel){pTwo=target;say('2P • RECEBA!',.46)}
 if(!team){
  active=target
  say(flight.power?'CORTE!  •  RECEBA COM Z':'RECEBA COM Z',.54)
 }
}
function courts(dt){
 if(mode===1){tennisCourts(dt);return}
 if(ready){b.x=owner.x+(owner.j?-1:1)*points22[0][owner.id][3]*.71;b.y=owner.y;b.z=points22[0][owner.id][4]*.71+2+Math.sin(clock*4)*1.5;if(team&&duel){if(p2.buffer>0)hit(p2.action)}else if(team&&clock>1.35)hit('x');else if(!team&&buffer>0)hit(action);return}
 let f=flight;if(!f)return
 for(let p of ps)if(p!==active&&p!==pTwo&&!(f.lift>0&&f.hand===p)){
 if((p===target||f.to===p)&&p.j===team&&f.u>.07){
  const meet=f.kind==='return'?.90:.96
  move(p,f.X+(f.x-f.X)*meet,f.Y+(f.y-f.Y)*meet,p.j?266:238,dt)
 }
 else if(p!==target&&f.to!==p){let defend=p.j===team,shift=defend?clamp((f.y-306)*.34,-48,48):0
 move(p,p.hx+(p.k>=3?(p.j?-1:1)*(defend?32:12):0),clamp(p.hy+shift,171,449),188,dt)}
 }
 if(f.lift>0){f.lift=Math.max(0,f.lift-dt);let u=1-f.lift/f.wind8;if(f.grip23)volleyGrip23(f,u);else{b.z=f.low8+(f.Z-f.low8)*Math.sin(u*1.57);b.x=f.X;b.y=f.Y}
 if(!f.lift){arenaFX.impact(b.x,screenBall5(b.y,b.z),f.hand.action5===2,f.hand.action5===2?4:5);if(f.hand.action5===2){pop(2,b.x,b.y-b.z,105,0,.23);pop(4,b.x,b.y-69,112,f.hand.j?3.14:0,.27)}else pop(3,b.x,b.y-b.z,56,0,.22)}return}
 let prevX=b.x,done=travel(dt),p=team?(duel?pTwo:f.to||target):active,d=D(p,b),bounce=f.kind==='bounce'
 if(f.kind==='return'&&(((prevX-480)*(b.x-480)<=0)||Math.abs(b.x-480)<4)&&b.z<56){netShake=1;sportsAudio.fx('hit');arenaFX.impact(480,b.y-b.z,1,5);say('REDE');point(team);return}
 let zone=(bounce||f.u>.62||assist&&f.kind==='drop')&&b.z<121
 if((!team||duel)&&receive24(p,f,zone,d))return
 if(team&&!duel&&zone&&d<63&&b.z<78&&!f.tried){
 f.tried=true
 if(f.kind==='set'||Math.random()>.045-.013*level23()+rally*.012+(f.power?.17:0)+(d>55?.10:0)){hit(hits<2&&Math.random()<.78?'z':'x');return}
 }

 if(!done)return
 if(f.kind==='set'){launch(b.x,b.y,(!team||duel)&&assist?.40:.27,4,14,'drop',f.to);return}
 arenaFX.emit(b.x,b.y,32,3,1,1.2);arenaFX.ring(b.x,b.y,3,69);burst(b.x,b.y,white,14);point(1-team)
}

function update(dt){
 if(mode===0)return dodge27.update(dt)
 if(freeze9>0){freeze9-=dt;return}
 if(startCount>0){arenaFX.tick(dt);effects(dt);let prev=Math.ceil(startCount);startCount-=dt;if(startCount>0&&Math.ceil(startCount)!==prev)sportsAudio.countTick(false);if(startCount<=0){startCount=0;sportsAudio.whistle(0);setTimeout(()=>sportsAudio.charVoice(hero),160);say('VAI!',.6)}return}
 powerTick9(dt);arenaFX.tick(dt)
 if(hold9)force9=Math.min(1,force9+dt*1.65)
 for(let p of ps)for(let k of ['dash9','recover9','dive9','block9','hang21'])if(p[k]>0)p[k]=Math.max(0,p[k]-dt)

 sparks=sparks.filter(a=>(a.left-=dt)>0);effects(dt)
 if(delay>0){
  if(mode===1&&b&&!ready&&(b.z>TBALL||Math.abs(b.vz)>10||Math.hypot(b.vx||0,b.vy||0)>8)){
   b.vx*=(1-1.5*dt);b.vy*=(1-1.5*dt);b.vz-=TGRAV*dt
   b.x=clamp(b.x+b.vx*dt,TN.WL+6,TN.WR-6);b.y=clamp(b.y+b.vy*dt,TN.T-22,TN.B+22);b.z+=b.vz*dt
   if(b.z<=TBALL){b.z=TBALL;if(b.vz<-45){b.vz=-b.vz*.48;b.vx*=.68;b.vy*=.68}else b.vz=0}
  }
  if(show9&&delay>1.15&&delay-dt<=1.15)arenaFX.score(mode===3?team:1-team)
 delay-=dt;if(delay<=0){if(winner>=0){state='end';sportsAudio.stopMatch(300);sportsAudio.whistle(1);setTimeout(()=>{sportsAudio.fan(winner===0,true);if(winner===0){sportsAudio.champCheer(.86);setTimeout(()=>sportsAudio.cheerVoice(hero),280)}},380)}else reset(team)};return
 }
 ttl-=dt;cool-=dt;invuln-=dt;buffer-=dt
 for(let p of ps){p.timer5=Math.max(0,(p.timer5||0)-dt);p.px=p.x;p.py=p.y;p.push24=false;p.wants24=false;p.jump=Math.max(0,p.jump-dt);p.swing=Math.max(0,p.swing-dt);p.skidT=Math.max(0,(p.skidT||0)-dt);p.lean=(p.lean||0)*Math.max(0,1-9*dt)}
 let p=active,x=ax(),y=ay(),auto20=0
 if(assist&&!ready&&flight&&!p.dash9){
  let tx,ty,maxStep=0,pace20=0,soft=0,asking=buffer>0||!!hold9
  if(mode===1&&!team&&!b.netDead&&b.vy>0&&b.tRem>0){
   // Project the incoming flight to a reachable contact, before the second bounce.
   let t0=clamp((p.y-b.y-6)/b.vy,0,Math.max(0,b.tRem-.035))
   let tau=Math.min(b.tRem,Math.max(t0,b.tRem-(b.bounces?.36:.22),0)),s=dragSpan(tau)
   tx=clamp(b.x+b.vx*s+(b.sideSpin||0)*(tau-s)/TDRAG-(p.fore21||1)*64,TN.WL+6,TN.WR-6)
   ty=clamp(b.y+b.vy*s+8,TN.NET+20,TN.B+8)
   maxStep=asking?675:192;pace20=asking?548:320;soft=asking?.72:.18
  }else if(mode===3&&!team&&target===p&&flight.kind!=='bounce'){
   let u=flight.kind==='set'?.91:.85
   u=Math.max(u,flight.u)
   tx=clamp(flight.X+(flight.x-flight.X)*u,67,448)
   ty=clamp(flight.Y+(flight.y-flight.Y)*u,172,449)
   maxStep=505;pace20=asking?392:295;soft=asking?.68:.18
  }else if(mode===2&&['rebound','loose'].includes(flight.kind)){
   tx=flight.x;ty=flight.y;maxStep=150;pace20=290;soft=.2
  }
  if(maxStep){
   let vx=tx-p.x,vy=ty-p.y,gap=Math.hypot(vx,vy),mag=Math.hypot(x,y)
   if(asking&&!team&&(mode===1||mode===3&&(mag<.09||x*vx+y*vy>-.48*mag*gap))&&gap<maxStep&&!down('f')){
    x=gap>8?vx/gap:0;y=gap>8?vy/gap:0
    auto20=clamp((gap-6)*16,0,pace20)
   }else if(gap>12&&gap<maxStep){
    vx/=gap;vy/=gap
    if(mag<.09){x=vx;y=vy;auto20=Math.min(pace20,(gap-6)*12)}
    else if((x*vx+y*vy)/mag>-.25){
     x=x*(1-soft)+vx*soft*mag;y=y*(1-soft)+vy*soft*mag
    }
   }
  }
 }
 if(mode===1&&ready&&hold9&&assist){x=y=0}
 if(mode===2&&assist&&owner?.j&&down('x')&&!x&&!y){
   let gx=owner.x-48-p.x,gy=owner.y-p.y,dist=Math.hypot(gx,gy)||1
   x=gx/dist;y=gy/dist;auto20=Math.min(323,dist*12)
 }
 if(mode===2&&p===owner&&charge>=0){x=y=0;auto20=0}
 let pace=down("f")?(mode===1?155:98):mode===1?455:mode===2?274:306
 if(mode===1){let mag=Math.hypot(x,y);if(mag>0){pace=(down('f')?152:468)*Math.min(1,mag);y*=.74;pace*=Math.hypot(x,y)/mag}}
 if(mode!==1)pace*=Math.min(1,Math.hypot(x,y));if(auto20)pace=down('f')?Math.min(155,auto20):auto20
 pace*=1+.075*boost9(p.id,0)
 if(p.finish9||p.hang21>0){p.vx=p.vy=0}else if(p.dash9>0){dash24(p,dt)}
 else if(mode===3&&flight?.lift>0&&flight.hand===p){p.vx=p.vy=0}else move(p,p.x+x*90,p.y+y*90,pace,dt)
 if(mode===1)collideTennisPlayer(p)
 else{
  let minX=mode===2?37:65,maxX=mode===3?451:923,minY=mode===2?132:171,maxY=452
  if(p.x<minX){p.x=minX;if(p.vx<0)p.vx=0}else if(p.x>maxX){p.x=maxX;if(p.vx>0)p.vx=0}
  if(p.y<minY){p.y=minY;if(p.vy<0)p.vy=0}else if(p.y>maxY){p.y=maxY;if(p.vy>0)p.vy=0}
 }
 if(!x&&Math.abs(p.vx)<.1)p.vx=0
 if(!y&&Math.abs(p.vy)<.1)p.vy=0
 control23(dt);if(mode===2)basket(dt);else{clock+=dt;courts(dt)};for(let q of ps){if(mode!==1) courtLimit24(q);travel24(q,dt)}
}
function net(x,y,X,Y,h){
 let wv=netShake>0?Math.sin(t*56)*netShake*5.5:0
 line(x,y+3,X,Y+3,'#071a3060',5)
 for(let i=0;i<=1.001;i+=.022){
  let px=x+(X-x)*i,py=y+(Y-y)*i,bend=Math.sin(Math.PI*i)*wv
  line(px,py,px,py-h+bend,'#1317358c')
 }
 for(let i=0;i<h;i+=8){
  let k=i/h;g.beginPath();g.moveTo(x,y-i);g.quadraticCurveTo((x+X)*.5,y-i+wv*k*1.35,X,Y-i)
  g.strokeStyle='#16214594';g.lineWidth=1.5;g.stroke()
 }
 let cx=(x+X)*.5,topMid=y-h+wv*.68;rect(cx-2,topMid,4,y-topMid,'#eaf6ffdd');rect(cx-2,topMid,4,4,gold)
 g.beginPath();g.moveTo(x,y-h);g.quadraticCurveTo(cx,y-h+wv*1.35,X,Y-h);g.strokeStyle=white;g.lineWidth=5;g.stroke()
 for(let [a,d] of [[x,y],[X,Y]]){oval(a,d+2,9,4,'#09142e80');line(a,d+2,a,d-h-8,ink,9);line(a,d,a,d-h-8,gold,5)}
}
function drawAthlete(p,tennis){
 let chosen=p===active,H=tennis?tennisH(p):mode===2?HB:71
 let jump=p.jump>0?(p.jumpH||42)*Math.sin(p.jump/(p.jumpMax||.55)*Math.PI):0,X=p.x,Y=p.y-jump
 let sh=clamp(1-jump/150,.65,1)*(mode===2?.84:1)
 oval(X,p.y,28*sh,9*sh,chosen?gold:p.j?pink:cyan);oval(X,p.y,23*sh,6*sh,'#13214c98')
 let f=delay>0?(points[p.j]&&((mode===3?team:1-team)===p.j)?6:7):p.jump>0?5:p.swing>0?3:0
 if(fxOn&&!delay&&p.dash9>0&&p.run){
  g.save()
  for(let j=1;j<=3;j++){g.globalAlpha=.25/j;stride(g,p.id,p.view,p.phase,p.gaitFast,X-j*.042*p.dX,Y-j*.042*p.dY,H)}
  g.restore()
 }
 if(!delay)arenaFX.run(g,p,X,p.y,p.gaitSpeed,p.gaitFast,p.jump>0,chosen,p.vx,p.vy)
 aura9(g,p.id,X,p.y,H)
 if(p.id===16&&boost9(16,0)&&p.run&&fxOn){g.save();g.globalAlpha=.32;stride(g,p.id,p.view,p.phase,p.gaitFast,X-p.vx*.1,Y-p.vy*.1,H);g.restore()}
 let lean=p.lean||0
 if(delay&&f===6)victory9(p,X,Y,H)
 else if(!delay&&mode===3&&p.dive9>0)dig21(p,X,Y,H)
 else if(!delay&&mode===2&&(p.finish9||p.hang21>0))air21(p,X,Y,H)
 else if(!delay&&mode===2&&animate22(p,X,Y,H)){}
 else if(!delay&&mode===3&&p.timer5>0)volFrame23(p,X,Y,H)
 else if(!delay&&mode===3&&ready&&p===owner){
  if(p.run)stride(g,p.id,p.view,p.phase,p.gaitFast,X,Y,H)
  else draw22(p,0,p.j?-1:1,X,Y,H)
 }
 else if(!delay&&mode===3&&!p.run&&(p===active&&buffer>0||p===pTwo&&p2.buffer>0))volFrame23(p,X,Y,H,true)
 else if(!delay&&p.timer5>0)gesture(p,X,Y,H)

 else if(mode===3&&!delay&&!p.run&&!f)actor(g,p.id,0,X,Y,H,p.j?-1:1)
 else if(p.run&&!f&&!delay)run23(g,p.id,p.view,p.phase,p.gaitFast,X,Y,H)
 else actor(g,p.id,f,X,Y,H,p.dir,lean)
 if(tennis){
  let sw=p.swing>0?Math.sin(p.swing/(p.swingMax||.32)*Math.PI):0
  let ry=Y-H*.42-sw*clamp(((p.hitZ||36)-34)*.28,-8,16)
  g.save();g.translate(X+p.dir*(H*.26),ry);g.rotate(p.dir*(.54+1.45*sw))
  line(0,0,0,-32,ink,7);oval(0,-43,15,22,ink);oval(0,-43,12,19,cyan)
  for(let i=-6;i<=6;i+=6)line(i,-56,i,-30,white);g.restore()
 }
 if(duel&&p===pTwo){poly([X-10,Y-H-15,X+10,Y-H-15,X,Y-H-3],pink);txt('2P',X,Y-H-24,15,pink,4)}
 if(chosen){poly([X-10,Y-H-15,X+10,Y-H-15,X,Y-H-3],gold);txt('1P',X,Y-H-24,15,gold,4)}
}
function drawBallFx(tennis){
 if(fxOn){trace.forEach(([x,y],i)=>oval(x,y,2+i*.52,2+i*.52,'#ffffff26'));for(let a of motes)rect(a.x,a.y,4,4,a.col)}
 if(flight&&!flight.lift&&!flight.finisher&&!delay&&!flight.wind22&&(!flight.from22||flight.kind!=='pass'||flight.u>.24&&flight.u<.74)&&['shot','pass','return'].includes(flight.kind)){
  let hot=flight.power||flight.kind==='shot'
  shine(g,hot?0:1,clock*2,b.x,screenBall5(b.y,b.z),hot?65:(mode===2?31:42),Math.atan2(flight.vy-flight.vz,flight.vx))
 }
 arenaFX.paint(g);flashPlay()
 if(mode===2)ball22();else ball(mode,b.x,screenBall5(b.y,b.z),10,clock*6)
}
function court(){
 if(mode===0)dodge27.draw();else{
 let tennis=mode===1,basket=mode===2
 if(tennis)meridia();else{
 ground()
 if(tennis&&fxOn)for(let m of marks){g.save();g.globalAlpha=clamp(m.life/.65,0,1)*.52;oval(m.x,m.y,8,3.4,'#d9ffff');g.restore()}
 if(mode===3){
  g.save();if(fxOn)g.translate(netShake*Math.sin(t*56)*6,0);poly([462,153,497,95,497,409,462,468],'#130e4280')
  for(let i=0;i<=8;i++)line(462+i*4.4,153-i*7.25,462+i*4.4,468-i*7.25,'#322761bb',1.5)
  for(let y=153;y<470;y+=11)line(462,y,497,y-58,white,1)
  line(497,95,497,410,white,6);line(462,153,462,468,'#2b1c60',2)
  for(let y of [153,468]){line(462,y,500,y-65,ink,12);line(462,y,500,y-65,gold,7)}g.restore()
 }
 if(basket&&owner===active&&assist){
  let q=passTarget(active);g.save();g.setLineDash([5,8]);line(active.x,active.y,q.x,q.y,'#cbffff99',2);g.restore()
 }
 if(mode===3)aim21();if(assist&&flight&&!delay&&(mode!==2||['loose','rebound'].includes(flight.kind))){let f=flight;let r=18+(1-f.u)*23;oval(f.x,f.y,21,8,'#171536aa')
 g.beginPath();g.ellipse(f.x,f.y,r,r*.42,0,0,7);g.lineWidth=3;g.strokeStyle=f.u>.64?cyan:gold;g.stroke()
 oval(f.x,f.y,5,3,white)}
 arenaFX.trail(g,b.x,screenBall5(b.y,b.z),flight&&!flight.lift&&!delay&&!flight.finisher&&!flight.wind22&&(!flight.from22||flight.kind!=='pass'||flight.u>.18&&flight.u<.84)&&['shot','pass','set','return'].includes(flight.kind),flight?.power||flight?.kind==='shot')
 if(charge>=0)arenaFX.orbit(g,b.x,screenBall5(b.y,b.z),Math.min(1,charge/.72))
 let shScale=clamp(1-(b.z-10)/260,.44,1)
 oval(b.x,b.y,(basket?7.2:10)*shScale,(basket?2.6:3.6)*shScale,'#191e5262')
 let sorted=ps.slice().sort((a,b)=>a.y-b.y)
 if(tennis){
  let ballBehindNet=b.y<TN.NET&&b.z<TN.NH+2
  for(let p of sorted)if(p.y<TN.NET)drawAthlete(p,true)
  if(ballBehindNet)drawBallFx(true)
  net(TN.NL,TN.NET,TN.NR,TN.NET,TN.NH)
  for(let p of sorted)if(p.y>=TN.NET)drawAthlete(p,true)
  if(!ballBehindNet)drawBallFx(true)
 }else{
  for(let p of sorted)drawAthlete(p,false)
  if(basket){hoop(109);hoop(851)}
  if(basket&&owner?.j&&assist&&!delay&&reach21()&&cool<=0){
   g.save();g.lineWidth=3;g.strokeStyle='#6affb1'
   g.beginPath();g.ellipse(owner.x,owner.y,30,10,0,0,2*Math.PI);g.stroke();g.restore()
   txt(touch?'ROUBAR':pad19.active?'B  ROUBAR':'X  ROUBAR',owner.x,owner.y-90,15,'#73ffc3',5)
  }
  if(basket&&owner===active&&assist&&!delay){
   let q=passTarget(active),x=q.x,y=q.y-87
   oval(x,y,15,15,ink);oval(x,y,12,12,cyan);txt(pad19.active?'B':touch?'➜':'X',x,y+1,15,ink)
  }
  drawBallFx(false)
 }
 }
 if(charge>=0){let X=clamp(owner.x-64,5,827),Y=Math.max(85,owner.y-115);rect(X,Y,128,14,ink);let tol=tolerance();if(tol)rect(X+124*(.72-tol),Y+2,Math.min(.28+tol,2*tol)*124,10,'#38ef87');else txt('MAIS PERTO',X+64,Y-12,14,gold,4);rect(X+clamp(charge,0,1)*124,Y-3,5,20,white)}
 g.fillStyle='#110e35ed';g.beginPath();g.roundRect(305,6,350,47,12);g.fill()
 rect(316,51,95,3,cyan);rect(549,51,95,3,pink)
 txt(duel?'1P':'VOCÊ',349,29,17,cyan);txt(points[0],399,30,28,white);txt(sports[mode],480,21,15,gold);txt(basket?'POSSE  '+Math.max(0,Math.ceil(24-clock))+'s':'ATÉ 7',480,39,12)
 txt(points[1],560,30,28);txt(duel?'2P':cup23?cupName23(cup23.groups[round23()][1]):'CPU',611,29,duel?18:14,pink,0,76)
 txt(cast[active.id].toUpperCase(),110,25,21,white,5,200);txt(cup23?rounds23[round23()]:spotsNames[mode],110,46,14,gold,4,196)
 if(duel)duelHud23();else courtHud9()
 if(!delay&&!paused&&!startCount){
  if(assist&&(mode===1||mode===3)&&!team&&!ready&&flight&&!flight.lift&&(buffer>0||hold9)){
   let pt=mode===1?tv(active.x,active.y):active
   g.save();g.lineWidth=3;g.strokeStyle='#56ffbd';g.beginPath();g.ellipse(pt.x,pt.y+2,27,10,0,0,Math.PI*2);g.stroke();g.restore()
  }
  if(mode===2&&assist19>0&&owner===active){rect(402,57,156,5,ink);rect(402,57,156*assist19/1.32,5,gold)}
  if(mode===1&&streak19>0)txt('RALI  ×'+streak19,480,70,16,gold,4)
  if(mode===3&&!team&&hits===2&&flight?.kind==='set'&&flight.u>.32&&flight.u<.97)txt(buffer>0&&action==='x'?'CORTE PRONTO':flight.u<.62?'PREPARE O CORTE':(pad19.active?'B  •  ':touch?'':'X  •  ')+'AGORA!',480,69,17,flight.u<.62?white:gold,5)
 }
 if(touch){btn(848,4,106,52,'PAUSA',pause,'#273572',18);Object.assign(buttons.at(-1),{x:845,y:0,w:115,h:77})}else btn(854,13,90,33,'PAUSA',pause,'#273572',15)
 if(ttl>0&&(delay>0||!flight||Math.abs((tennis?tv(b.x,b.y).x:b.x)-480)>152||screenBall5(tennis?tv(b.x,b.y).y:b.y,b.z)>128))txt(notice,480,delay>0?250:tennis?264:99,delay>0?44:20,gold,7)
 rect(0,476,960,64,ink)
 let z=tennis?'REBATER':basket?'ARREMESSO':'LEVANTAR',a=tennis?'CORTAR':basket?team?'ROUBAR':'PASSAR':ready?'SACAR':'CORTAR'
 if(duel)duelKeys23();else if(pad19.active){
 txt(tennis?'A   REBATER      B   CORTAR      X   DESLIZAR      Y   EFEITO   •   '+['NORMAL','TOPSPIN','SLICE','LOB'][spin9]:basket?'A   ARREMESSO      B   PASSE / ROUBO      X   DRIBLE / SALTO      Y   FINALIZAR':'A   RECEBER / LEVANTAR      B   SACAR / CORTAR      X   BLOQUEAR      Y   MERGULHAR',480,495,16,white,0,920)
 txt('RT   ANDAR       '+(tennis?'':'LB   TROCAR       ')+'RB   PIXEL POWER       START   PAUSA',480,522,14,cyan)
 }else if(!touch){
 txt(tennis?'Z / X   SEGURE E SOLTE PARA REBATER      C   DESLIZAR      V   EFEITO  •  '+['NORMAL','TOPSPIN','SLICE','LOB'][spin9]:basket?'Z   ARREMESSO     X   PASSE / ROUBO     C   DRIBLE / SALTO     V   BANDEJA / ENTERRADA':'Z   RECEBER / LEVANTAR     X   SACAR / CORTAR     C   SALTAR / BLOQUEAR     V   MERGULHAR',480,495,16,white,0,933)
 txt('SETAS   MOVER     F   ANDAR     '+(tennis?'':'Q   TROCAR     ')+'E   PIXEL POWER     ESC   PAUSA',480,522,14,cyan)
 }
 if(startCount>0){let cNum=Math.ceil(startCount),fr=startCount%1,sc=1+.28*Math.pow(fr,2);g.save();g.translate(480,255);g.scale(sc,sc);oval(0,4,56,56,'#120a3acc');txt(cNum,0,0,72,gold,11);g.restore()}
 decorate9()
 }
 if(state==='end'){
 buttons=[];rect(0,0,960,540,'#090c30c9');box(242,87,476,361,ink,cyan)
 txt(paused?'PAUSA':duel?(winner?'2P VENCEU!':'1P VENCEU!'):winner?'FIM DE JOGO':'VITÓRIA!',480,146,38,gold);txt(points.join('  ×  '),480,202,34)
 btn(319,244,322,49,paused?'CONTINUAR':'JOGAR DE NOVO',paused?pause:start,gold,22);btn(319,308,322,46,mode===1?'TROCAR ATLETA':'EDITAR TIME',()=>menu23(mode));btn(319,371,322,46,'MENU PRINCIPAL',home)
 }
}
function pause(){clear23(true);next20=null;swipe20=0;buffer=0;hold9=null;force9=0;stick4=null;paused=!paused;sportsAudio.ui(paused?'tap':'ok');sportsAudio.pauseBgm(paused);charge=-1;held={}
 if(paused)pause25.begin();else pause25.close()
}
function press(k){
 if(state==='game'&&paused){pause25.key(k);return}
 if(state==='setup'){setupKey23(k);return}
 if(state==='bracket'){if(k==='esc'||k==='x')menu23(mode);else if(['enter','z'].includes(k))cupGo23();return}
 if(mode!==0&&duel&&state==='game'&&k==='e')return
 if(['title','prefs','guide'].includes(state)){let list=entries()
 if(k==='esc'){sportsAudio.ui('back');home()}else if(k==='down'||k==='up'){cursor=(cursor+list.length+(k==='up'?-1:1))%list.length;sportsAudio.ui('tap')}else if(k==='enter'||k==='z')list[cursor][1]();return}
 if(state==='menu'&&k==='esc'){sportsAudio.ui('back');home();return}
 if(state==='menu'){if(k==='left'||k==='right'){mode=(mode+(k==='left'?3:1))%4;sportsAudio.ui('tap')}else if(['enter','z','x'].includes(k))menu23(mode);return}
 if(state==='pick'){
 if(duel&&pickSide)k=({j:'z',k:'x',u:'enter'})[k]||k
 if(k==='esc'){sportsAudio.ui('back');backPick23()}
 else if(k==='q'||k==='e')ui25.cycle(k==='q'?-1:1)
 else if(k==='x'&&mode!==1)ui25.complete()
 else if(k==='enter'&&(mode===1||squad.length===count())){sportsAudio.ui('ok');start()}
 else if(k==='z'||k==='enter')selectMember(hero)
 else{let d={left:-1,right:1,up:-6,down:6}[k];if(d){hero=(hero+24+d)%24;sportsAudio.ui('tap')}}
 return}
 if(state==='end'){if(k==='enter'){sportsAudio.ui('ok');start()}else if(k==='esc'){sportsAudio.ui('back');home()}return}
 if(state!=='game')return
 if(k==='esc'||paused&&k==='enter'){pause();return}
 if(!paused&&startCount>0&&['enter','z','x'].includes(k)){startCount=0;sportsAudio.countStop();sportsAudio.whistle(0);setTimeout(()=>sportsAudio.charVoice(hero),140);say('VAI!',.55);return}
 if(!mode){dodge27.key(0,k,true);return}
 if(!paused&&delay>1.15&&k==='z'){delay=1.15;arenaFX.score(mode===3?team:1-team);return}
 if(paused||delay>0||startCount>0)return
 if(assist&&mode===2&&!team&&flight?.kind==='pass'&&['z','v','x'].includes(k)){
  next20={who:flight.to,k,age:0,released:false};return
 }
 if(['c','v','e'].includes(k)){skill9(k);return}
 if(mode===1&&(k==='z'||k==='x')){hold9=k;force9=0;return}
 if(k==='q' &&mode!==1&&!ready&&(!owner||owner.j)){
 let list=ps.filter(p=>!p.j&&p!==active),vx=ax(),vy=ay(),mag=Math.hypot(vx,vy)
 const cost=q=>D(q,flight||owner||b)-(mag>.2?290*((q.x-active.x)*vx+(q.y-active.y)*vy)/(mag*(D(q,active)||1)):0)
 active=list.sort((a,b)=>cost(a)-cost(b))[0];if(mode===3&&!team)target=active;return
 }
 if(mode===2){
 if(k==='z'&&owner===active){
 if(Math.hypot(owner.x-851,owner.y-306)>550)say('AVANCE OU PASSE COM X')
 else charge=0
 }
 if(k==='x'&&owner){
   if(owner===active)pass(active)
   else if(cool<=0&&D(owner,active)<147){
    active.swing=0;cool=.44
    if(!steal21())swipe20=assist?.25:.13
   }
 }
 }else if(k==='z'||k==='x'){buffer=mode===3?(assist?1.36:.49):.42;action=k;if(mode!==3)doSwing(active,.24)}
}
function release(k){if(mode===0){if(state==='game')dodge27.key(0,k,false);return}if(k==='z'&&next20?.k==='z'){next20.released=true;return}
 if(mode===1&&hold9&&k===hold9&&state==='game'&&!paused){hold9=null;action=k;buffer=assist?1.05:.48;doSwing(active,.24);return}
 if(k==='z'&&state==='game'&&!paused&&charge>=0&&(!duel||owner===active))shoot()}
function key(e){let k=e.key.toLowerCase();return ({a:'left',d:'right',w:'up',s:'down',escape:'esc',' ':'z'})[k]||k.replace('arrow','')}
onkeydown=e=>{
 if(window.pixelIntroActive||window.sportsMedals?.dialogOpen)return;
 if(pause25.open){e.preventDefault();if(!e.repeat)pause25.key(key(e));return}
 if(p2key23(e,true))return;if(e.repeat)return;wake();let k=key(e);keys[k]=true;press(k)}
onkeyup=e=>{if(window.pixelIntroActive||window.sportsMedals?.dialogOpen)return;if(p2key23(e,false))return;let k=key(e);keys[k]=false;release(k)}
function at(e){let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*540/r.height;return buttons.find(q=>x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h)}
c.onpointerdown=e=>{wake();let q=at(e);if(!q)return;c.setPointerCapture(e.pointerId);if(q.key){held[e.pointerId]=q.key;press(q.key)}else{q.fn();sportsAudio.ui('tap')}}
c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===stick4?.id)stick4=null;release(held[e.pointerId]);delete held[e.pointerId]}
c.onpointermove=e=>{
 if(state==='game'&&paused&&e.pointerType==='mouse'){pause25.hover(at(e)?.index);return}
 if(['title','prefs','guide'].includes(state)&&e.pointerType==='mouse'){let i=buttons.indexOf(at(e));if(i>=0)cursor=i}if(held[e.pointerId]&&['up','left','down','right'].includes(held[e.pointerId])){let k=at(e)?.key;if(['up','left','down','right'].includes(k))held[e.pointerId]=k}if(state==='setup'&&e.pointerType==='mouse')match26.hover(at(e)?.choice)
 
if(state==='menu'&&e.pointerType==='mouse'){let i=buttons.indexOf(at(e));if(i>=2)mode=i-2}}
window.addEventListener('blur',()=>{
 if(state==='game'){keys={};held={};p2.keys={};if(!paused)pause()}
})
document.onvisibilitychange=()=>{if(document.hidden&&state==='game'&&!paused)pause()}
const pad19=window.pad19=(()=>{
 let index=-1,device=null,prev=[],axis='',repeat=0,screen='',choice=0,cap={},used=false,dirKey=''
 const pad={x:0,y:0,active:false,held:{},read,poll,rumble,choice:0,menu:false,mouse}
 function mouse(){pad.active=false}
 addEventListener('keydown',mouse);addEventListener('pointerdown',mouse)
 function rumble(ms=95,strong=.35){
  if(!device||!pad.active||!fxOn)return
  try{const a=device.vibrationActuator;if(a?.playEffect)a.playEffect('dual-rumble',{duration:ms,startDelay:0,strongMagnitude:strong,weakMagnitude:.6}).catch(()=>{})}catch{}
 }
 function clear(){
  if(cap.z||cap.x){hold9=null;charge=-1;force9=0}
  cap={};pad.held={};pad.x=pad.y=0
 }
 function read(){
  let all=[]
  try{if(!document.hidden)all=Array.from(navigator.getGamepads?.()||[]).filter(p=>p?.connected!==false&&p?.buttons)}catch{}
  let old=device,gp=duel?(state==='pick'&&pickSide&&all[1]?all[1]:device24(all,0)):all.find(p=>p.index===index)||all.find(p=>p.buttons.some(b=>b?.pressed))||all[0]
  device=gp
  if(!gp){
   if(old){clear();prev=[];axis='';pad.active=false;index=-1}
   return {lost:!!old,ok:false,x:0,y:0,held:[],down:[],up:[],nav:''}
  }
  index=gp.index
  let held=Array.from({length:17},(_,i)=>!!(gp.buttons[i]?.pressed||gp.buttons[i]?.value>.45))
  let x=+held[15]-held[14],y=+held[13]-held[12]
  if(!x&&!y){x=gp.axes?.[0]||0;y=gp.axes?.[1]||0}
  let m=Math.hypot(x,y),gain=m>.2?Math.min(1,(m-.2)/.77)/m:0
  x*=gain;y*=gain
  let down=held.map((v,i)=>v&&!prev[i]),up=held.map((v,i)=>!v&&prev[i])
  const gesture=down.some(Boolean)||m>.42
  if(gesture){pad.active=true;if(!used){used=true;wake()}}
  prev=held
  let k=Math.max(Math.abs(x),Math.abs(y))<.46?'':Math.abs(x)>Math.abs(y)?x>0?'right':'left':y>0?'down':'up'
  let nav='',now=performance.now()
  if(k&&(k!==axis||now>=repeat)){nav=k;repeat=now+(k!==axis?320:150)}
  axis=k
  return {ok:true,held,down,up,nav,x,y}
 }
 function poll(){
  const a=read(),d=a.down,k=a.nav
  if(a.lost&&state==='game'&&!paused){pause();return}
  const page=state+(paused?'/pause':'')
  if(screen!==page){clear();screen=page;choice=pad.choice=0}
  if(!a.ok||state==='loading')return
  if(state==='game'&&paused){pause25.pad(a);return}
  if(state==='end'){
   if(k){choice=(choice+(['left','up'].includes(k)?2:1))%3;pad.choice=choice;sportsAudio.ui('tap')}
   if(d[1]||d[9]){if(paused)pause();else if(d[1])home();else start()}
   else if(d[0]){if(choice===0)paused?pause():start();else if(choice===1){paused=false;menu23(mode)}else home()}
   return
  }
  if(state==='game'){
   if(d[9]||d[8]){clear();pause();return}
   pad.x=a.x;pad.y=a.y;pad.held.f=a.held[7]
   for(let [i,v] of [[0,'z'],[1,'x'],[2,'c'],[3,'v'],[4,'q'],[5,'e']]){
    if(a.up[i]&&cap[v]){delete cap[v];release(v)}
    if(d[i]){if(!startCount&&!delay)cap[v]=1;press(v)}
   }
   return
  }
  if(d[1]||d[8]){press('esc');return}
  if(k){
   if(state==='setup')press(k);else if(state==='menu')press(k==='up'?'left':k==='down'?'right':k)
   else if(state==='pick')press(k)
   else press(k==='left'?'up':k==='right'?'down':k)
   if(state!=='title'&&state!=='prefs'&&state!=='guide')sportsAudio.ui('tap')
  }
  if(state==='pick'){
   if(d[2]&&mode!==1)ui25.complete()
   if(d[3]&&mode!==1)ui25.clear()
   if(d[4]||d[5])ui25.cycle(d[4]?-1:1)
   if(d[0]){if(mode===1)start();else{press('z');if(squad.length===count())rumble()}}
   if(d[9]){if(mode!==1&&squad.length<count())fill();start()}
   return
  }
  if(state==='setup'&&mode===1&&(d[4]||d[5])){match26.key(d[4]?'left':'right');return}
  if(state==='menu'&&d[3])sportsAudio.toggleSound()
  if(d[0]||d[9])press('enter')
 }
 return pad
})()
window.help20=()=>assist;let next20=null,swipe20=0;let streak19=0,assist19=0
function bonus19(s,x,y,pal=4){
 gain9(12);sportsAudio.sparkle(.02,1.18);say(s,.78);punch9()
 pad19.rumble(145,.62);arenaFX.ring(x,y,pal,74);arenaFX.impact(x,y,true,pal);pop(2,x,y,120)
}
function hint19(){
 if(!pad19.active)return
 if(state==='title'){box(26,476,272,40,'#1b1247',cyan);txt('CONTROLE   •   A  CONFIRMAR',162,497,15,white,0,250)}
 if(state==='guide'||state==='prefs')txt('A   Confirmar      B   Voltar',480,511,17,white,4)

 if(state==='end')txt('▶',291,[268,331,394][pad19.choice],25,gold,5)
}

// Queimada. One live ball. Each of the five eliminations scores a point.
const dodge27=(()=>{
 const face=j=>j?-1:1, live=j=>ps.filter(p=>p.j===j&&!p.out)
 const human=j=>!j||duel, player=j=>j?pTwo:active
 const input=j=>j?padMove23():{x:ax(),y:ay()}
 const rows=[[325,295],[205,181],[204,406],[96,295],[369,414]]
 const color=['#51f7ff','#ff7c9e']
 const minY=181,maxY=touch?405:440
 let focus=null,energy,wind,thinking,limit,manual,windowLeft,cpuev,toPass,passCount,serveAgain,source,flag,flash,courtImage
 const H=p=>60+(p.y-minY)*.031
 function select(p){
  if(!p||p.out)return
  if(p.j){if(duel)pTwo=p}else active=p
 }
 function init(){
  ps=[];active=pTwo=flight=owner=null;freeze9=delay=clock=ttl=0
  show9=ready=false;charge=-1;hold9=next20=null;hits=0;force9=0;notice=''
  flag='';flash=wind=limit=0
  manual=[0,0];energy=[40,40];passCount=0;windowLeft=null
  for(let j of [0,1])rows.forEach(([a,b],k)=>{
   let x=j?960-a:a,y=touch?181+(b-166)*.82:b
   ps.push({x,y,px:x,py:y,hx:x,hy:y,vx:0,vy:0,k,j,id:lineup[j?13-k:6-k],phase:0,view:j?4:0,run:false,duck:0,cd:0,grab:0,gcd:0,sw:0,hit:0,pop:0,hold:0,out:false})
  })
  b={x:0,y:0,z:28}
  active=ps[0];pTwo=duel?ps[5]:null
  take(ps[0]);flag=''
 }
 function cycle(list,p,d=1){return list[(list.indexOf(p)+d+list.length)%list.length]}
 function msg(s,sec=.75){flag=s;flash=sec}
 function power(j,q){energy[j]=Math.min(100,energy[j]+q);power9=energy[0]}
 function take(p,pass=false,caught=false){
  if(!p)return
  flight=null;owner=p;team=p.j;select(p);p.duck=p.grab=p.sw=0;p.hold=.16
  charge=-1;wind=0
  if(!pass){passCount=0;limit=6}
  thinking=rand(1.05,1.64)-level23()*.12
  cpuev='';manual[team]=0
  const targets=live(1-team)
  focus=human(team)?nearest(targets,p):targets[Math.floor(rand(0,targets.length))]
  if(caught){power(team,32);sportsAudio.guard();msg('DEFESA DE '+cast[p.id].toUpperCase()+'!');arenaFX.ring(p.x,p.y-30,5,57,1)}
  hand()
 }
 function aimDefender(){
  if(focus&&human(focus.j)&&manual[focus.j]<=0&&(assist||duel))select(focus)
 }
 function hand(){
  if(!owner)return
  const p=owner,d=face(p.j),h=H(p),r=wind>0&&wind<.11?0:charge>=0||wind>0?4:0
  const [,,,m,n]=points22[r][p.id]
  b.x=p.x+d*(m-(r===4?0:5))*h/100;b.y=p.y
  b.z=n*h/100+(r===4?7:1)
  if(p.run&&p.gaitSpeed>32&&wind<=0&&p.hold<=0){
   const dir=p.view,sign=dir===2||dir===6?d:dir>=3&&dir<=5?-1:1
   const shift=[.31,.255,.235,.255,.31,.3,.27,.3][dir]
   b.x=p.x+sign*h*shift
   b.z=h*(.39-.045*Math.sin(dir*Math.PI/4)-.032*Math.sin(p.phase*4*Math.PI))
  }
 }
 function passTo(p){
  const a=live(p.j).filter(v=>v!==p)
  const {x,y}=input(p.j)
  if(!a.length)return
  if(Math.hypot(x,y)<.25)return cycle(live(p.j),p)
  const cost=q=>D(p,q)*.001-((q.x-p.x)*x+(q.y-p.y)*y)/Math.max(D(p,q),1)
  return a.sort((p,q)=>cost(p)-cost(q))[0]
 }
 function startWind(pass=false,superball=false){
  if(!owner||wind||!focus)return
  toPass=pass?passTo(owner):null
  if(pass&&(!toPass||passCount>=3||limit<.65)){
   if(human(team))msg(!toPass?'SÓ RESTA VOCÊ!':'ARREMESSE AGORA!',.55)
   return
  }
  if(toPass)passCount++
  if(superball){if(energy[team]<100){if(human(team))msg('POWER  '+Math.floor(energy[team])+'%',.45);return}
   energy[team]=0;power9=energy[0];sportsAudio.power(owner.id);sportsAudio.charVoice(owner.id);msg(powerNames[owner.id].toUpperCase(),.68)
  }
  source={q:clamp(Math.max(charge,0)/.66,0,1),superball}
  wind=pass?.135:superball?.32:.18;charge=-1
  if(!toPass)aimDefender()
 }
 function launch(){
  const p=owner,q=toPass||focus,pass=!!toPass,superball=source.superball
  const d=face(team),[,,,mx,my]=points22[3][p.id],h=H(p)
  b.x=p.x+d*(mx+5)*h/100;b.y=p.y;b.z=my*h/100
  p.sw=.22
  const a=profiles9[p.id],len=D(b,q)
  const dur=pass?clamp(len/825,.19,.46):clamp(.29+len/1840-.088*source.q-.006*a[1]-(superball?.096:0),superball?.22:.31,.69)
  const lead=pass?0:Math.min(.113,.014*a[3]+.022*source.q)
  flight={kind:pass?'pass':'shot',from:p,to:q,sx:b.x,sy:b.y,sz:b.z,x:q.x+clamp(q.vx*lead,-17,17),y:q.y+clamp(q.vy*lead,-15,15),dur,u:0,superball}
  if(!pass&&human(q.j)&&assist&&q.grab>0)q.grab=Math.max(q.grab,dur+.045)
  if(!pass&&q.j&&!duel){
   const roll=Math.random(),difficulty=level23()
   cpuev=roll<(superball?.035:.14+difficulty*.045)?'catch':roll<(superball?.14:.32+difficulty*.08-.048*source.q)?'duck':''
  }
  if(!pass){power(team,9);sportsAudio.strike(superball?1.3:.85);arenaFX.impact(b.x,b.y-b.z,superball?1:0,superball?4:5)}
  else sportsAudio.bounce(.62)
  wind=0;owner=null
 }
 function dive(p,v){
  if(!p||p.out||p.cd>0||p.grab>0)return
  let dx=v.x,dy=v.y,m=Math.hypot(dx,dy)
  if(m<.15){dx=0;dy=p.y>(minY+maxY)/2?-1:1;m=1}
  p.duck=.395;p.cd=1.13;p.dx=dx/m;p.dy=dy/m
  sportsAudio.thump(.32);arenaFX.emit(p.x,p.y,8,p.j?3:5,1,.64)
 }
 function grab(p){
  if(!p||p.out||p.gcd>0||p.duck>0)return
  p.grab=(assist?.52:.35)+profiles9[p.id][2]*.017;p.gcd=.87
  if(flight?.to===p&&flight.kind==='shot'&&assist)p.grab=Math.max(p.grab,flight.dur*(1-flight.u)+.04)
 }
 function key(j,k,on){
  if(startCount>0||paused||winner>=0||windowLeft||state!=='game')return
  const p=player(j)
  if(!p||p.out)return
  if(!on){
   if(k==='z'&&owner===p&&charge>=0&&!wind)startWind()
   return
  }
  if(owner===p){
   if(wind)return
   if(k==='v'){focus=cycle(live(1-j),focus);sportsAudio.ui('tap');return}
   if(k==='x'||k==='q'){startWind(true);return}
   if(k==='e'){startWind(false,true);return}
   if(k==='z'&&charge<0){charge=0}
  }else if(j!==team){
   if(k==='q'){
    const next=cycle(live(j),p)
    select(next);manual[j]=1.25;sportsAudio.ui('tap')
   }
   if(flight?.kind==='pass')return
   if(k==='c'||k==='v'||k==='z'||k==='x'){
    if((assist||duel)&&manual[j]<=0&&focus?.j===j&&(!flight||flight.kind==='shot'))select(focus)
    const a=player(j)
    if(k==='c'||k==='v')dive(a,input(j));else grab(a)
   }
  }
 }
 function clampPlayer(p){
  const bottom=maxY
  p.x=clamp(p.x,p.j?520:61,p.j?899:440);p.y=clamp(p.y,minY,bottom)
 }
 function moveAll(dt){
  for(const p of ps){
   if(p.out){p.hit=Math.max(0,p.hit-dt);continue}
   const j=p.j,d=face(j),ctrl=human(j)&&p===player(j)
   p.px=p.x;p.py=p.y
   for(const k of ['sw','cd','gcd','grab','hold','duck','pop'])p[k]=Math.max(0,p[k]-dt)
   let vx=0,vy=0
   if(p.duck>0){
    const thrust=380*Math.sin(Math.PI*p.duck/.395);vx=p.dx*thrust;vy=p.dy*thrust
   }else if(p===owner&&wind>0||p.sw>.14){vx=0;vy=0}
   else if(ctrl){
    let {x,y}=input(j),speed=(245+profiles9[p.id][0]*7)*(owner===p?charge>=0?.42:.78:1)*(p.grab>0?.58:1)
    if(j?p2.keys.f:down('f'))speed*=.5
    let m=Math.max(1,Math.hypot(x,y))
    vx=x/m*speed;vy=y/m*speed
   }else{
    const a=clock*1.76+p.k*4.22+j
    const h=owner===p&&focus,nearTarget=p===focus&&flight?.kind==='shot'
    const x=h?(j?629:331):p.hx+Math.sin(a*.77)*33+(j===team?d*17:0)
    const y=h?clamp(h.y+Math.sin(a)*30,minY+20,maxY-12):p.hy+Math.cos(a)*27
    const sp=h?119:68,r=Math.min(3,sp/Math.max(1,Math.hypot(x-p.x,y-p.y)))
    if(!nearTarget&&p.grab<=0){vx=(x-p.x)*r;vy=(y-p.y)*r}
   }
   const blend=p.duck>0||p===owner&&wind?1:1-Math.exp(-(ctrl?29:13)*dt)
   p.vx+=(vx-p.vx)*blend;p.vy+=(vy-p.vy)*blend
   p.x+=dt*p.vx;p.y+=dt*p.vy;clampPlayer(p)
  }
  for(let i=0;i<ps.length;i++)for(let k=i+1;k<ps.length;k++){
   let p=ps[i],q=ps[k]
   if(p.j!==q.j||p.out||q.out||p.duck||q.duck)continue
   const dx=q.x-p.x,dy=(q.y-p.y)*1.24,L=Math.hypot(dx,dy)
   if(L>=73||!L)continue
   const w=Math.min(2.3,(73-L)*dt*22)/L
   let a=p===player(p.j)||p===owner?.06:q===player(q.j)||q===owner?.94:.5
   p.x-=dx*w*a;p.y-=dy*w*a*.8;q.x+=dx*w*(1-a);q.y+=dy*w*(1-a)*.8
   clampPlayer(p);clampPlayer(q)
  }
  for(const p of ps)if(!p.out)travelPose(p,dt)
 }
 function finish(f,who,blocked){
  const j=f.from.j
  if(blocked){take(who,false,true);return}
  const hit=!!who
  if(hit){
   who.out=true;who.hit=.63
   points[j]++;window.sportsMedals?.point(j);power(j,19);power(1-j,22)
   arenaFX.impact(b.x,b.y-b.z,1,4);sportsAudio.strike(1.16)
   sportsAudio.champCheer(.48);pad19.rumble(130,.56)
   if(fxOn)freeze9=.043
   msg(cast[who.id].toUpperCase()+' FORA!',.78)
   if(points[j]===5){
    winner=j;arenaFX.score(j);sportsAudio.whistle(1)
    sportsAudio.fan(j===0||duel,true);sportsAudio.champCheer(.89)
    msg(duel?(j?'2P VENCEU!':'1P VENCEU!'):j?'VITÓRIA DA CPU':'VITÓRIA!',1.38)
   }
  }else{
   sportsAudio.bounce(.72);power(1-j,13)
   msg(f.to.duck>0?'ESQUIVA!':'PASSOU DIRETO!',.59)
  }
  const next=live(1-j)
  serveAgain=next.length?nearest(next,b):null
  if(serveAgain&&player(1-j)?.out)select(serveAgain)
  windowLeft={age:0,max:winner>=0?1.45:hit?.82:.55,x:b.x,y:b.y,z:b.z,dx:face(j)*(hit?-84:123)}
  flight=owner=focus=null
 }
 function ballStep(dt){
  const f=flight,q=f.to,pass=f.kind==='pass'
  f.u=Math.min(1,f.u+dt/f.dur)
  const u=f.u
  if(pass){
   const d=face(q.j),data=points22[0][q.id]
   f.x=q.x+d*(data[3]-5)*H(q)/100;f.y=q.y
  }
  const z=pass?points22[0][q.id][4]*H(q)/100:27
  b.x=f.sx+(f.x-f.sx)*u;b.y=f.sy+(f.y-f.sy)*u
  b.z=f.sz+(z-f.sz)*u+(pass?42:f.superball?10:26)*4*u*(1-u)
  if(pass){if(u===1){take(q,true);sportsAudio.guard()}return}
  if(!human(q.j)&&u>.25&&cpuev){
   if(cpuev==='catch')grab(q);else dive(q,{x:0,y:0})
   cpuev=''
  }
  // The first active defender along the flight path can intercept the throw.
  if(u>.14){
   let victim=null,defense=null
   for(const p of ps){
    if(p.out||p.j===f.from.j||p.duck>.018)continue
    const dx=b.x-p.x,dy=b.y-p.y
    const catchRadius=(assist?52:43)+profiles9[p.id][2]
    if(p.grab>0&&b.z<62&&Math.hypot(dx,dy*1.16)<catchRadius){defense=p;break}
    if(b.z<48&&Math.hypot(dx,dy*1.19)<(f.superball?37:31)){victim=p}
   }
   if(defense||victim||u===1)finish(f,defense||victim,!!defense)
  }
 }
 function update27(dt){
  if(freeze9>0){freeze9=Math.max(0,freeze9-dt);return}
  arenaFX.tick(dt)
  if(startCount>0){
   const old=Math.ceil(startCount);startCount=Math.max(0,startCount-dt)
   if(Math.ceil(startCount)!==old)sportsAudio.countTick(!startCount)
   return
  }
  clock+=dt;flash=Math.max(0,flash-dt)
  if(windowLeft){
   const u=windowLeft;u.age+=dt
   for(const p of ps)p.hit=Math.max(0,p.hit-dt)
   b.x=clamp(u.x+u.dx*u.age,40,920);b.y=u.y
   b.z=11+Math.abs((u.z-11)*Math.cos(u.age*8)+13*Math.sin(u.age*8))*Math.exp(-2*u.age)
   if(serveAgain&&winner<0){
    const v=clamp((u.age-u.max+.36)/.36,0,1)
    const p=serveAgain,[,,,dx,dz]=points22[0][p.id],size=H(p)/100
    b.x+=v*(p.x+face(p.j)*(dx-5)*size-b.x);b.y+=v*(p.y-b.y)
    b.z+=v*(dz*size+1-b.z)+4*v*(1-v)*Math.min(65,17+D(p,u)*.14)
    if(v>.56){p.grab=.12;p.run=false}
   }
   if(u.age>=u.max){
    windowLeft=null
    if(winner>=0){state='end';sportsAudio.stopMatch(250);return}
    take(serveAgain)
   }
   return
  }
  for(let j=0;j<2;j++)manual[j]=Math.max(0,manual[j]-dt)
  moveAll(dt)
  if(flight){ballStep(dt);return}
  if(!owner)return
  if(wind>0){
   wind-=dt
   if(wind<=0){launch();return}
  }else{
   limit=Math.max(0,limit-dt)
   if(!human(team)){
    thinking-=dt
    if(thinking<.62&&charge<0){
     if(passCount<1&&Math.random()<.24&&live(team).length>1)startWind(true)
     else{charge=0;aimDefender()}
    }
   }
   if(charge>=0)charge+=dt
   if(!wind&&limit<=0&&charge<0){
    const j=owner.j
    serveAgain=nearest(live(1-j),owner)
    windowLeft={age:0,max:.68,x:b.x,y:b.y,z:b.z,dx:0}
    msg('TEMPO! TROCA DE POSSE',.82);sportsAudio.whistle(0)
    focus=owner=flight=null;return
   }
   if(!wind&&(charge>=.86||!human(team)&&thinking<=0||limit<=0))startWind(false,!human(team)&&energy[team]>=100)
  }
  hand()
 }
 function cancel(){if(!wind&&owner&&human(owner.j))charge=-1}
 function orb(x,y,r,a=0){
  const {star}=ui25
  g.save();g.translate(x,y);g.scale(r/30,r/30)
  oval(0,0,34,34,'#3d062c');oval(0,0,31.5,31.5,'#fff3a1')
  const col=g.createRadialGradient(-10,-12,2,1,1,32)
  ;['#ff8e51','#ff3a3b','#e8052f','#84002c'].forEach((v,i)=>col.addColorStop(i/3,v))
  oval(0,0,29.5,29.5,col)
  oval(-11,-20,8,3.4,'#fff7b1af');g.rotate(a)
  star(1,1,19);g.restore()
 }
 function arena(){
  if(courtImage){g.drawImage(courtImage,0,0);return}
  const {grad,star,text,panel}=ui25
  g.save()
  rect(0,0,960,540,'#0b0b30')
  g.drawImage(mural,0,627,1672,310,0,0,960,132)
  rect(0,0,960,136,grad(0,136,'#070f4ac7','#10428c21','#120c382c'))
  rect(0,122,960,21,'#110943')
  for(let i=0;i<50;i++){
   rect(19*i+2,128,16,9,i%3?'#494696':'#6165c3')
   rect(19*i+2,128,16,2,'#d4f5ff')
  }
  for(let j=0;j<2;j++){
   g.save();if(j){g.translate(960,0);g.scale(-1,1)}
   const tint=color[j],back=j?['#8c2859','#df516c','#fb885f']:['#0d6f91','#15aeb3','#59d6c3']
   rect(0,140,480,334,grad(140,330,...back))
   for(let i=0;i<34;i++){
    const y=140+i*10
    if(i%2)rect(0,y,480,10,'#fffce312')
    rect(0,y,480,1,'#170e4c15')
    for(let k=0;k<4;k++)rect((i*29)%113+k*134,y,1,10,'#26094816')
   }
   poly([0,140,65,140,29,472,0,472],j?'#691956':'#134273')
   poly([0,140,25,140,2,472,0,472],'#171243')
   poly([60,145,129,145,100,462,23,462],'#11144029')
   poly([365,145,480,145,480,462,356,462],'#fff9df13')
   line(367,145,356,462,'#ffffff82',3)
   line(65,145,29,462,white,4);line(30,463,480,463,white,4)
   line(62,145,480,145,white,4)
   g.save();g.beginPath();g.rect(0,150,480,310);g.clip()
   g.beginPath();g.ellipse(22,303,129,95,0,0,7);g.strokeStyle='#ffffff91';g.lineWidth=3;g.stroke()
   g.restore()
   for(let k=0;k<9;k++){
    const x=40-k*3.8,y=159+k*34
    poly([x-10,y,x+7,y,x+1,y+20,x-15,y+20],k%2?tint:white)
   }
   for(let y of [178,303,428]){
    const x=356-(y-150)*.033
    for(let k=0;k<2;k++){
     const X=x-k*14-16
     poly([X,y-9,X+7,y-9,X+14,y,X+7,y+9,X,y+9,X+7,y],'#ffffff5c')
    }
   }
   for(let i=0;i<38;i++){
    let x=51+(i*2311%407),y=151+(i*677%304)
    rect(x,y,6+i*7%20,1,'#fffadc33')
   }
   g.restore()
  }
  rect(477,144,6,320,'#ffffe9')
  oval(480,303,81,66,'#ffffec');oval(480,303,77,62,'#342067');oval(480,303,71,57,'#56469d')
  g.save();g.translate(480,303);g.scale(1,.79)
  star(0,-2,63);text('PIXEL',0,-6,31,white,126,'center',7)
  text('SPORTS',0,23,19,gold,105,'center',5);g.restore()
  rect(0,469,960,7,'#0f0a2f');rect(0,471,480,3,color[0]);rect(480,471,480,3,color[1])
  g.restore()
  courtImage=document.createElement('canvas');courtImage.width=960;courtImage.height=540
  courtImage.getContext('2d').drawImage(c,0,0)
 }
 function drawOne(p){
  if(p.out&&p.hit<=0)return
  const x=p.x,y=p.y,d=face(p.j),h=H(p),ctrl=p===player(p.j),has=owner===p
  const mark=ctrl?(p.j?'#ffc1e8':gold):color[p.j]
  g.save()
  if(p.out)g.globalAlpha=clamp(p.hit*3,0,1)
  oval(x,y+2,26,8,'#13082d94');oval(x,y,25,7.7,mark);oval(x,y,21,5,'#151335a1')
  if(p.out){
   actor(g,p.id,7,x-d*(1-p.hit/.63)*14,y-14*Math.sin(p.hit*Math.PI/.63),h,d,-.16)
  }else if(winner===p.j){
   actor(g,p.id,6,x,y-17*Math.abs(Math.sin(clock*8+p.id)),h,d)
  }else if(p.duck>0){
   let u=1-p.duck/.395
   if(u<.12||u>.86)frame23(g,p.id,0,x,y,h,d)
   else frame21(g,p.id,3,x,y-9*Math.sin(Math.PI*u),h,Math.abs(p.dx)>.5?Math.sign(p.dx):d)
  }else if(p.sw>0)draw22(p,p.sw>.09?3:0,d,x,y,h)
  else if(has&&(charge>=0||wind>0)){
   draw22(p,wind>0&&wind<.11?0:4,d,x,y,h)
  }else if(p.grab>0||has&&(p.hold>0||!p.run||p.gaitSpeed<=32)){
   draw22(p,0,d,x,y,h)
   if(!has&&p.grab>0&&!windowLeft){
    g.beginPath();g.ellipse(x+d*h*.44,y-27,16,24,-d*.22,0,7)
    g.fillStyle='#a5ffff5a';g.fill();g.strokeStyle='#fffed2';g.lineWidth=2.4;g.stroke()
   }
  }else if(p.run){
   arenaFX.run(g,p,x,y,p.gaitSpeed,p.gaitFast,false,ctrl,p.vx,p.vy)
   run23(g,p.id,p.view,p.phase,p.gaitFast,x,y,h)
  }else actor(g,p.id,0,x,y,h,d)
  if(!p.out&&ctrl&&!windowLeft){
   let Y=y-(p.duck>0?47:h)-8
   poly([x-8,Y-5,x+8,Y-5,x,Y+4],ink)
   poly([x-6,Y-4,x+6,Y-4,x,Y+2],mark)
   txt(p.j?'2P':'1P',x,Y-13,15,mark,4,48)
   if(p.cd>0||p.gcd>0){rect(x-17,y+9,34,4,ink);rect(x-16,y+10,32*(1-Math.max(p.cd/1.13,p.gcd/.87)),2,mark)}
  }
  if(has&&(charge>=0||wind>0)){
   const a=wind?source.q:Math.min(1,charge/.66)
   ui25.panel(x-24,y+8,48,8,4,ink);ui25.panel(x-22,y+10,44*a,4,2,a>.85?gold:cyan)
  }
  g.restore()
 }
 function sight(){
  if(!focus||flight?.kind==='pass'||windowLeft||startCount>0)return
  const danger=team===1&&!duel,x=focus.x,y=focus.y
  const warning=wind||charge>=0||flight
  if(danger&&!warning)return
  const col=warning?'#ffe347':'#fffffb'
  const targetX=flight?flight.x:x,targetY=flight?flight.y:y
  if(!flight&&assist){
   g.save();g.setLineDash([5,10]);g.lineCap='round'
   line(b.x,b.y-b.z,targetX,targetY-28,warning?'#fff9abbd':'#feffff79',2.4);g.restore()
  }
  g.save();g.translate(targetX,targetY-26)
  const radius=flight?22+12*(1-flight.u):31
  for(let j=0;j<4;j++){
   g.rotate(Math.PI/2)
   for(const [w,c] of [[5,'#3f1639cc'],[2.8,col]]){
    g.beginPath();g.arc(0,0,radius,-.37,.37);g.strokeStyle=c;g.lineWidth=w;g.stroke()
    line(radius-6,0,radius+5,0,c,w)
   }
  }
  g.restore()
 }
 function hud(){
  const {text,panel,grad,frame,portrait}=ui25
  g.save()
  for(let j=0;j<2;j++){
   let x=j?602:20,blue=color[j],list=ps.filter(p=>p.j===j),p=player(j)||owner&&owner.j===j&&owner||focus&&focus.j===j&&focus||list.find(a=>!a.out)||list[0]
   frame(x,10,238,61,13,grad(10,61,j?'#79205a':'#164780','#16123c'),blue,2)
   let label=j?duel?'2P':'CPU':duel?'1P':'VOCÊ'
   text(label,x+41,27,15,blue,68);text(cast[p.id],x+38,49,14,white,62)
   for(let i=0;i<5;i++){
    const xx=x+73+31*i,yy=17,a=list[i]
    panel(xx,yy,29,29,6,a.out?'#160d2c':'#25144e')
    g.save();g.beginPath();g.rect(xx,yy,29,28);g.clip()
    if(a.out)g.globalAlpha=.34
    portrait(a.id,xx,yy+2,29,26,a.id===23?.97:1.25,face(j));g.restore()
    if(a.out){line(xx+6,yy+6,xx+22,yy+22,pink,3);line(xx+6,yy+22,xx+22,yy+6,pink,3)}
   }
   panel(x+74,51,150,12,5,'#0b082c')
   if(energy[j]>0)panel(x+75,52,148*energy[j]/100,10,4,energy[j]>=100?gold:blue)
   text(energy[j]>=100?'POWER!':'POWER  '+Math.floor(energy[j])+'%',x+149,57,11,white,127,'center',2)
  }
  frame(270,7,320,67,15,grad(7,67,'#473185','#180c3a'),'#c5a9ff',2)
  text(points[0],306,43,37,color[0],54,'center',4)
  text(points[1],554,43,37,color[1],54,'center',4)
  text('QUEIMADA',430,30,21,gold,154,'center',3)
  text(cup23?rounds23[round23()]:'5 PARA VENCER',430,55,13,white,155)
  if(state==='game'&&winner<0)ui25.tag(853,12,92,47,'PAUSA',pause,'violet',16)
  let help='',pad=pad19.active
  if(startCount>0)help='ACERTE OS CINCO ADVERSÁRIOS'
  else if(flash>0)help=flag
  else if(owner){
   if(owner.j&&!duel)help=wind||charge>.42?'PEGUE OU DESVIE!':charge>=0?'PREPARE A DEFESA!':'BOLA DA CPU'
   else help=(duel?team?'2P':'1P':'SUA VEZ')+'   •   '+(charge>=0?'SOLTE PARA LANÇAR':limit<2?'LANCE AGORA!':'ALVO  '+cast[focus.id].toUpperCase())+'   •   '+Math.ceil(limit)+'s'
  }else if(flight)help=flight.kind==='pass'?'PASSE':team&&!duel?'DEFENDA OU DESVIE!':'ARREMESSO!'
  if(help){
   const w=Math.max(212,Math.min(415,help.length*10+51))
   panel(480-w/2,82,w,29,11,'#10072cea')
   text(help,480,97,15,flash>0||charge>=0?gold:white,w-20)
  }
  if(!touch){
   text(pad?'A   LANÇAR / PEGAR      B   PASSE      X   ESQUIVA      Y   ALVO      LB   TROCAR      RB   POWER':
    duel?'LANÇAR / PEGAR        PASSE        ESQUIVA        ALVO        TROCAR        POWER':
    'Z   LANÇAR / PEGAR      X   PASSE      C   ESQUIVA      V   ALVO      Q   TROCAR      E   POWER',480,494,16,white,921)
   text(pad?'ANALÓGICO   MOVER       RT   ANDAR       START   PAUSA':duel?'1P    WASD    Z   X   C   V   Q   E            2P    SETAS    J   K   L   I   U   O            ESC   PAUSA':'WASD OU SETAS   MOVER        SEGURE Z PARA CARREGAR        ESC   PAUSA',480,522,14,cyan,920)
  }
  if(startCount>0){
   oval(480,303,52,48,'#190936e0');text(Math.ceil(startCount),480,305,62,gold,97,'center',6)
  }
  g.restore()
 }
 function draw(){
  g.save();arena();life11.venue(2)
  const bx=b.x,by=b.y-b.z
  oval(bx,b.y,11,4,'#1c0a3861')
  arenaFX.trail(g,bx,by,!!flight,!!flight?.superball)
  for(let p of ps.slice().sort((a,b)=>a.y-b.y))drawOne(p)
  sight()
  if(!windowLeft||winner<0){
   if(flight?.superball||charge>.48)arenaFX.orbit(g,bx,by,1)
   g.save();g.shadowColor='#fff183';g.shadowBlur=fxOn?9:0
   orb(bx,by,flight?.superball?15:12,flight?flight.u*5:.12);g.restore()
  }
  arenaFX.paint(g);hud();g.restore()
 }
 return {init,draw,update:update27,key,cancel,orb,get focus(){return focus},get wind(){return wind},get energy(){return energy},get limit(){return limit}}
})()

function draw(ms){
 if(state==='end')window.sportsMedals?.finish({points,winner,cupFinal:!!cup23&&round23()===2});
 if(cup23&&state==='end')result23(...points)
 if(!window.pixelIntroActive&&!window.sportsMedals?.dialogOpen){pad19.poll();padTwo23()}
 let dt=clamp((ms-last)/1000,0,.04);last=ms;t+=dt;previewTime=(previewTime+dt*(previewRun?1.95:1.14))%1;buttons=[]
 if(state==='game'&&paused)pause25.paint()
 else{
 g.drawImage(sky.naturalWidth?sky:bg,0,0,960,540)
 if(state==='loading'){txt('PIXEL SPORTS',480,248,48,gold,7);txt('PREPARANDO ATLETAS',480,309,18,white,4);rect(288,342,384,10,ink);rect(288,342,atlas.filter(im=>im.naturalWidth).length*16,10,cyan)}
 else if(['title','prefs','guide'].includes(state))lobby();else if(state==='menu')menu()
 else if(state==='pick')pick()
 else if(state==='setup')setup23()
 else if(state==='bracket')bracket23()
 else{if(state==='game'&&!paused){let n=Math.ceil(dt*120);for(let i=0;i<n&&state==='game';i++)update(dt/n)}court()}
 }
 hint19();sync12();window.pixelPwaState=state;requestAnimationFrame(draw)
}
Promise.all([...[card27,cover,sky,posters18,mural,...poses21,...images23,...moves22,...art,...atlas,...plays,...moves6,...sports8,flashes].map(i=>i.decode()),document.fonts.load('20px pixel')]).then(home)
requestAnimationFrame(draw)
