(() => {
'use strict';
const CONFIG={"apiKey":"AIzaSyD-5atgmkdA0Z1-Ii4dQXo4XQxi8LJnXVI","authDomain":"pixel-id-bd00c.firebaseapp.com","projectId":"pixel-id-bd00c","storageBucket":"pixel-id-bd00c.firebasestorage.app","messagingSenderId":"327861589774","appId":"1:327861589774:web:1d043266accfffe6f2295f","measurementId":"G-GHG0QGEFT8"};
const GAME='pixel-sports',payload=window.SPORTS_RELEASE_PAYLOAD,entry=JSON.parse(payload),required=entry.required,pixel=entry.pixelId,allowed=new Set(required);
const root='https://www.gstatic.com/firebasejs/13.5.0/';
const $=id=>document.getElementById(id),id=n=>'pixel_sports_'+String(n).padStart(2,'0');
const rankNames={bronze:'Bronze',silver:'Prata',gold:'Ouro',pixel:'Pixel'};
const tools=$('pixelTools'),dlg=document.createElement('dialog');dlg.id='sportsPixelDialog';document.body.append(dlg);
let app,A,F,auth,db,user=null,known=new Set(),data=null,match=null,busy=false,epoch=0,boot=null,ready=false,registered=false,retryAfter=0,notice='',dialogMode='account';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const key=uid=>'pixel.sports.medals.v1.'+uid;
const empty=()=>({pending:[],history:0,finished:0,wins:0,points:0,courts:[],captains:[]});
const int=x=>Number.isSafeInteger(x)&&x>=0?x:0;
const ints=(arr,max)=>Array.isArray(arr)?[...new Set(arr.filter(x=>Number.isInteger(x)&&x>=0&&x<=max))]:[];
function load(uid){try{const d=JSON.parse(localStorage.getItem(key(uid))||'null')||{};return {pending:Array.isArray(d.pending)?[...new Set(d.pending.filter(x=>allowed.has(x)))]:[],history:int(d.history),finished:int(d.finished),wins:int(d.wins),points:int(d.points),courts:ints(d.courts,3),captains:ints(d.captains,23)};}catch{return empty();}}
function save(){if(user&&data)try{localStorage.setItem(key(user.uid),JSON.stringify(data));}catch{}}
function verified(){return !!(user?.emailVerified&&data);}
function has(n){return known.has(id(n))||data?.pending.includes(id(n));}
function status(t){notice=t;const el=$('sportsPixelStatus');if(el)el.textContent=t;}
function toast(m){const el=document.createElement('div');el.className='sports-medal-toast';el.textContent='◆ Pixel Medal · '+m.name;document.body.append(el);setTimeout(()=>el.remove(),3500);}
function earn(n){if(!verified()||n===40||has(n)||!allowed.has(id(n)))return;data.pending.push(id(n));save();toast(entry.medals[n-1]);}
function evaluate(){if(!verified())return;
 if([8,9,10,11].every(has))earn(25);
 if([4,5,6,7].every(has))earn(26);
 if([20,21,22,23].every(has))earn(39);
 [5,10,25,50].forEach((n,i)=>{if(data.wins>=n)earn(27+i);});
 [10,25,50].forEach((n,i)=>{if(data.finished>=n)earn(31+i);});
 if(data.points>=100)earn(34);if(data.points>=250)earn(35);
 if(data.courts.length>=4)earn(36);
 if(data.captains.length>=5)earn(37);if(data.captains.length>=10)earn(38);
}
function currentMatch(){return verified()&&match&&match.uid===user.uid&&match.epoch===epoch;}
window.sportsMedals={
 get dialogOpen(){return dlg.open;},
 start(m){match=null;if(!verified())return;if(!Number.isInteger(m.mode)||m.mode<0||m.mode>3)return;match={...m,uid:user.uid,epoch};data.history++;earn(1);save();sync();},
 point(j){if(j===0&&currentMatch())earn(12+match.mode);},
 finish(result){if(!currentMatch())return;const m=match;match=null;
  if(!Array.isArray(result.points)||result.points.length!==2||![0,1].includes(result.winner))return;
  data.finished++;data.points+=int(result.points[0]);earn(2);earn(4+m.mode);
  if(int(result.points[0])>0)earn(12+m.mode);
  if(m.mode===1&&!data.courts.includes(m.arena)&&m.arena>=0&&m.arena<4)data.courts.push(m.arena);
  if(m.duel)earn(24);
  else if(result.winner===0){data.wins++;earn(3);earn(8+m.mode);if(result.points[1]===0)earn(16+m.mode);if(m.cup&&result.cupFinal)earn(20+m.mode);if(!data.captains.includes(m.hero)&&m.hero>=0&&m.hero<24)data.captains.push(m.hero);}
  evaluate();save();sync();
 }
};
function render(mode=dialogMode){
 dialogMode=mode;
 const pending=new Set(data?.pending||[]);
 const count=known.size,rows=entry.medals.map(m=>{const earned=known.has(m.id),queued=pending.has(m.id);return '<li class="'+(earned?'earned':queued?'pending':'locked')+'"><span class="pid-rank '+m.rank+'">◆ '+rankNames[m.rank]+'</span><div><b>'+esc(m.name)+'</b><span>'+esc(m.description)+'</span><small>'+(earned?'Desbloqueada':queued?'Pendente de sincronização':'Bloqueada')+'</small></div></li>'}).join('');
 const header='<div class="pid-head"><b>PIXEL '+(mode==='medals'?'MEDALS':'ID')+'</b><button type="button" class="pid-close" aria-label="Fechar">×</button></div>';
 let body;
 if(mode==='medals')body='<div class="pid-score"><b>'+count+' / 40</b> sincronizadas'+(pending.size?' · '+pending.size+' pendentes':'')+'</div><div class="pid-bar"><div style="width:'+count/40*100+'%"></div></div><button class="pid-action" id="pidAccountSwitch">'+(user?'Minha conta':'Entrar no Pixel ID')+'</button><ul>'+rows+'</ul>';
 else if(user)body='<p class="pid-email">'+esc(user.email||user.displayName||'Jogador')+'</p><button class="pid-action" id="pidSync">Verificar / sincronizar</button>'+(!user.emailVerified?'<button class="pid-action" id="pidResend">Reenviar verificação</button>':'')+'<button class="pid-action secondary" id="pidLogout">Sair</button><button class="pid-action secondary" id="pidMedalsSwitch">Ver medalhas</button>';
 else body='<form id="pidForm"><label>E-mail<input id="pidEmail" type="email" autocomplete="email" required></label><label>Senha<input id="pidPassword" type="password" autocomplete="current-password" required></label><button class="pid-action" type="submit">Entrar</button></form><button class="pid-action secondary" id="pidGoogle">Entrar com Google</button><button class="pid-action secondary" id="pidReset">Recuperar senha</button>';
 dlg.innerHTML=header+'<p id="sportsPixelStatus" role="status">'+esc(notice||(!ready?'Conectando ao Pixel ID…':user?'Conta conectada.':'Entre para registrar suas conquistas.'))+'</p>'+body+'<a class="pid-site" href="https://pixel-studios.pages.dev/" target="_blank" rel="noopener">Criar conta / gerenciar perfil na Pixel Studios</a>';
 dlg.querySelector('.pid-close').onclick=()=>dlg.close();
 const bind=(id,fn)=>{if($(id))$(id).onclick=fn;};
 if($('pidForm'))$('pidForm').onsubmit=e=>{e.preventDefault();const email=$('pidEmail').value.trim(),password=$('pidPassword').value;act(()=>A.signInWithEmailAndPassword(auth,email,password));};
 bind('pidGoogle',()=>act(()=>{const provider=new A.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});return A.signInWithPopup(auth,provider);}));
 bind('pidReset',()=>{const email=$('pidEmail').value.trim();if(!email){status('Informe seu e-mail.');return;}act(async()=>{await A.sendPasswordResetEmail(auth,email);status('Se o endereço estiver cadastrado, verifique sua caixa de entrada.');});});
 bind('pidLogout',()=>act(()=>A.signOut(auth)));
 bind('pidSync',()=>act(async()=>{if(!user)return;await A.reload(user);if(user.emailVerified)await user.getIdToken(true);if(!user.emailVerified){status('Confirme o e-mail antes de sincronizar.');return;}retryAfter=0;await sync(true);refreshDialog();}));
 bind('pidResend',()=>act(async()=>{await A.sendEmailVerification(user);status('Verifique a caixa de entrada e o spam.');}));
 bind('pidAccountSwitch',()=>render('account'));bind('pidMedalsSwitch',()=>render('medals'));
}
function refreshDialog(){if(dlg.open)render();}
async function act(fn){try{await init();await fn();}catch(e){status('Não foi possível: '+(e.code||e.message));}}
function open(mode){render(mode);if(!dlg.open)dlg.showModal();init().catch(()=>status('Pixel ID indisponível. O jogo continua funcionando.'));}
$('pixelAccount').onclick=()=>open('account');$('pixelMedals').onclick=()=>open('medals');
for(const el of [dlg,tools]){el.addEventListener('keydown',e=>e.stopPropagation());el.addEventListener('keyup',e=>e.stopPropagation());}
setInterval(()=>{tools.hidden=window.pixelIntroActive!==false||window.pixelPwaState!=='title';$('pixelMedals').textContent='Medalhas · '+known.size+'/40';},220);
function init(){return boot??=(async()=>{
 [app,A,F]=await Promise.all(['app','auth','firestore'].map(m=>import(root+'firebase-'+m+'.js')));
 const client=app.getApps().find(a=>a.name==='[DEFAULT]')||app.initializeApp(CONFIG);auth=A.getAuth(client);db=F.getFirestore(client);auth.languageCode='pt-BR';ready=true;
 A.onAuthStateChanged(auth,u=>{epoch++;user=u;match=null;registered=false;known=new Set();data=u?load(u.uid):null;retryAfter=0;
 status(u?(u.emailVerified?'Conta conectada.':'Confirme seu e-mail no Pixel ID.'):'Entre para registrar suas conquistas.');
 refreshDialog();if(u?.emailVerified)sync(true);});
})().catch(e=>{boot=null;ready=false;throw e;});}
async function sync(force=false){
 if(!ready||!verified()||busy||(!force&&Date.now()<retryAfter)||!navigator.onLine)return;
 busy=true;const uid=user.uid,version=epoch,queue=[...data.pending],history=data.history;
 const same=()=>version===epoch&&user?.uid===uid;
 try{
 const profile=await F.getDocFromServer(F.doc(db,'players',uid));if(!same())return;
 if(!profile.exists()){status('Crie seu perfil no site Pixel Studios antes de sincronizar.');retryAfter=Date.now()+30000;return;}
 const release=F.doc(db,'pixelReleases',GAME);
 if(!registered){const snap=await F.getDocFromServer(release);if(!same())return;
 if(!snap.exists()||snap.data().payload!==payload)await F.setDoc(release,{payload});if(!same())return;registered=true;}
 const progress=F.doc(db,'players',uid,'achievementsV2',GAME);
 const result=queue.length?await F.runTransaction(db,async tx=>{
 if(!same())throw Error('Conta alterada');
 const snap=await tx.get(progress),flags=snap.data()||{},add={};if(!same())throw Error('Conta alterada');
 for(const k of queue)if(allowed.has(k)&&flags[k]!==true)add[k]=true;
 if(required.every(k=>flags[k]===true||add[k]===true)&&flags[pixel]!==true)add[pixel]=true;
 if(Object.keys(add).length)tx.set(progress,add,{merge:true});
 return {...flags,...add};
 }):(await F.getDocFromServer(progress)).data()||{};
 if(!same())return;
 const prev=known;known=new Set(entry.medals.filter(m=>result[m.id]===true).map(m=>m.id));
 if(known.has(pixel)&&!prev.has(pixel)&&queue.length)toast(entry.medals[39]);
 data.pending=data.pending.filter(k=>!known.has(k));save();
 if(history){await F.setDoc(F.doc(db,'players',uid,'history',GAME),{lastPlayed:F.serverTimestamp()});if(!same())return;data.history=Math.max(0,data.history-history);save();}
 evaluate();status('Pixel ID conectado · '+known.size+' / 40 sincronizadas.');retryAfter=0;refreshDialog();
 }catch(e){if(same()){status('Sincronização pendente: '+(e.code||e.message)+'. Verifique as regras e a conexão.');retryAfter=Date.now()+20000;}}
 finally{busy=false;}
}
setInterval(()=>{if(verified()&&(data.pending.length||data.history||!registered))sync();},4000);
window.addEventListener('online',()=>{retryAfter=0;sync(true);});
init().catch(()=>{});
})();
