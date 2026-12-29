const ARW='<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2v13M3.5 9.8 9 15.300l5.500-5.500"/></svg>';
let shown=-1;
let seen=new Set(was.seen||[]),focus=null,lock=0,autoT=0;
const wrap=h=>h.split(' ').map((w,i)=>`<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
function say(i){shown=i;focus=null;autoT=0;document.body.dataset.l=KEY[i];const t=t_();let[,h,p,x,ids]=t.L[i];const el=$('#say'),end=i===0&&seen.size===N;if(end){p=t.end;x=t.end2}if(TOUCH&&lang==='en')x=x.replace(/\bClick\b/g,'Tap').replace(/\bclick\b/g,'tap').replace('Move to paint','Drag to paint');
  el.innerHTML=(h?`<h2 style="--n:${h.split(' ').length}" aria-label="${esc(h)}"><span aria-hidden="true">${wrap(h)}</span></h2>`:'')+`<p>${esc(p)}</p>`
  +(i===6?`<div class="race" role="img" aria-label="${t.rl}: ${t.bef} ${t.b1}, ${t.aft} ${t.b2}"><div><span>${t.bef}</span><i class="r1"><u></u></i><b>${t.b1}</b></div><div><span>${t.aft}</span><i class="r2"><u></u></i><b>${t.b2}</b></div></div><input id="q" type="search" autocomplete="off" spellcheck="false" dir="ltr" maxlength="40" aria-label="${t.find}" placeholder="${t.find}"><p id="r" class="t" role="status"></p>`:'')+(x?`<p class="t">${esc(x)}</p>`:'')
  +(ids?`<div class="row">${ids.map(d=>`<button class="b" data-p="${d}">${esc(WORK.find(w=>w.id===d)[lang][0])}</button>`).join('')}</div>`:'')+(i===7||end?linksHTML():'');
  if(i===6){const q=$('#q');q.value=query;runQ=()=>{query=q.value;const r=LV[6].search(query);$('#r').textContent=query.trim()?r.n?t.res(r):t.none:''};q.oninput=runQ;q.onfocus=()=>{demo=-1};runQ();$('#r').setAttribute('role','status')}}
/* until you type, the box types for you */
let runQ=()=>{},demo=CALM?-1:0,demoI=0;const DEMO=['insulin','metformin','vitamin d3','amox','500 mg'],setQ=(s,own)=>{const q=$('#q');if(own)demo=-1;if(!q)return;q.value=s;runQ()};
function typing(dt,here){if(demo<0||!here){if(demo>0)demo=0;return}demo+=dt;const a=DEMO[demoI],b=DEMO[(demoI+1)%DEMO.length],t=demo-5.2;if(t<0)return;const k=t/.05,n=k<a.length?a.slice(0,a.length-floor(k)):b.slice(0,floor((t-a.length*.05)/.12));if(n!==query)setQ(n);if(n===b&&t>a.length*.05){demo=.001;demoI=(demoI+1)%DEMO.length}}
/* pointing at a project's button wakes it up in the scene, and the scene lights its button */
const AUTO=[1,2,3,5];for(const[e,v]of[['pointerover',1],['focusin',1],['pointerout',0],['focusout',0]])$('#say').addEventListener(e,a=>{const b=a.target.closest('[data-p]');if(b&&a.pointerType!=='touch'){focus=v?b.dataset.p:null;autoT=v?0:-4}});
function glow(dt,c,rest_){let id=focus;const ids=W_.en.L[c][4];if(rest_&&typeof shot.over==='string'&&ids?.includes(shot.over)){id=shot.over;autoT=-3}
  if(lock>0){lock-=dt;id=lockId}else if(!id&&rest_&&!CALM&&AUTO.includes(c)){autoT+=dt;const k=floor((autoT-1.6)/3.2);if(autoT>1.6&&(autoT-1.6)%3.2<2.5)id=ids[k%ids.length]}
  for(const w of WORK)FX[w.id]=damp(fx(w.id),rest_&&id===w.id?(focus||lock>0||shot.over===id?1:.8):0,5,dt);
  document.querySelectorAll('#say [data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===id))}
let lockId=null;const flyTo=id=>{$('#work').close();goTo(LIVES[id]);lockId=id;lock=9};
function words(l){lang=l;store('mazin-lang',l);RTL=l==='ar'?-1:1;const t=t_(),h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';
  $('#home').textContent=t.name;$('#bw').textContent=t.work;$('#bc').textContent=t.contact;$('#bl').textContent=t.other;$('#bl').lang=t.ol;$('#go').innerHTML=`<span>${t.go}</span>${ARW}`;$('#skip').textContent=t.skip;sndUI();
  $('#dots').innerHTML=t.L.map((x,i)=>`<button data-i="${i}" aria-label="${esc(x[0])}"><i></i><span>${esc(x[0])}</span></button>`).join('');seen.forEach(i=>$(`#dots [data-i="${i}"]`).classList.add('seen'));
  $('#work').innerHTML=`<div class="top"><h2>${t.all}</h2><button data-x>${t.close}</button></div><div class="wg"><nav class="wl">${WORK.map(w=>`<button data-w="${w.id}">${esc(w[l][0])}</button>`).join('')}</nav><div class="wa">${workHTML()}</div>${credit()}</div>`;pick(cur_);
  if(shown>=0)say(shown);LV[0]?.setName?.(l);LV[3]?.paintUI(l);LV[4]?.setName(l);LV[5]?.setName(l);LV.forEach(L=>L.fit?.());lastLay=-1}
let lastLay=-1;
let cur_='daar';const WIDE=matchMedia('(min-width:900px)');
function pick(id){cur_=id;for(const w of WORK){$('#p-'+w.id).classList.toggle('sel',w.id===id);const b=$(`[data-w="${w.id}"]`);b.classList.toggle('sel',w.id===id);b.setAttribute('aria-current',w.id===id)}$('#work').style.setProperty('--pc',WORK.find(w=>w.id===id).c)}
for(const e of['pointerover','focusin'])$('#work').addEventListener(e,a=>{const b=a.target.closest('[data-w]');if(b&&b.dataset.w!==cur_)pick(b.dataset.w)});
const openWork=id=>{const d=$('#work');if(id)pick(id);d.showModal();d.scrollTop=0;if(id&&!WIDE.matches)$('#p-'+id)?.scrollIntoView();(WIDE.matches?$(`[data-w="${cur_}"]`):$('[data-x]')).focus({preventScroll:true});blip(1.5,.05)};
/* metres, in words */
const fmt=e=>{const m=10**e,U_=lang==='ar'?['كم','م','سم','مم','ميكرومتر','نانومتر']:['km','m','cm','mm','µm','nm'];const n=(v,u)=>`${v>=100?(+v.toPrecision(2)).toLocaleString('en'):v>=10?v.toFixed(0):v.toFixed(1)} ${u}`;return m>=1000?n(m/1000,U_[0]):m>=1?n(m,U_[1]):m>=.01?n(m*100,U_[2]):m>=.0001?n(m*1e3,U_[3]):m>=1e-7?n(m*1e6,U_[4]):n(m*1e9,U_[5])};

/* ================= sound: a falling tone that never reaches the bottom ================= */
let AC=null,snd=0,au;
function audio(){AC=new(window.AudioContext||webkitAudioContext)();const m=AC.createGain();m.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const cv=AC.createConvolver(),b=AC.createBuffer(2,AC.sampleRate*3,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(random()*2-1)*(1-i/d.length)**2.6}cv.buffer=b;
  const os=[];for(let k=0;k<8;k++)for(const dt of[0,7.02]){const o=AC.createOscillator(),g=AC.createGain();o.type=dt?'sine':'triangle';g.gain.value=0;o.connect(g).connect(lp);o.start();os.push({o,g,k,dt})}
  const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=random()*2-1;const ns=AC.createBufferSource();ns.buffer=nb;ns.loop=true;const nf=AC.createBiquadFilter();nf.type='bandpass';nf.Q.value=.8;const ng=AC.createGain();ng.gain.value=0;ns.connect(nf).connect(ng).connect(m);ns.start();
  lp.connect(m);lp.connect(cv);const wg=AC.createGain();wg.gain.value=.5;cv.connect(wg).connect(m);m.connect(AC.destination);au={m,lp,os,nf,ng,cv}}
function hum(z){if(!au)return;const t=AC.currentTime,s=min(1,abs(vel));for(const{o,g,k,dt}of au.os){const p=mod(k-z*1.0,8);o.frequency.setTargetAtTime(32.7*2**(p+dt/12),t,.03);const w=exp(-((p-2.6)**2)/2.6);g.gain.setTargetAtTime(w*(dt?.05:.075),t,.05)}au.lp.frequency.setTargetAtTime(420+s*2600,t,.1);au.nf.frequency.setTargetAtTime(260+s*1500,t,.1);au.ng.gain.setTargetAtTime(s*.10,t,.1);au.m.gain.setTargetAtTime(snd*.55,t,.25)}
/* a bell for each arrival, a tick for each touch */
function blip(k=1,v=.08,len=1.6){if(!snd||!au)return;const t=AC.currentTime;for(const[m,g]of[[1,1],[2.76,.35],[5.4,.12]]){const o=AC.createOscillator(),e=AC.createGain();o.frequency.value=392*k*m;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*g,t+.006);e.gain.exponentialRampToValueAtTime(1e-4,t+len/m**.5);o.connect(e);e.connect(au.m);e.connect(au.cv);o.start(t);o.stop(t+len)}}
const chime=i=>blip([1,1.125,1.25,1.5,1.6875,2,2.25,2.5][i]/2,.13,3.2);
const sndUI=()=>{const b=$('#snd');b.setAttribute('aria-pressed',!!snd);b.setAttribute('aria-label',snd?t_().soff:t_().son);b.title=snd?t_().soff:t_().son;b.innerHTML=`<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.500v5h3l4.500 3.700V3.800L6 7.500z" fill="currentColor"/>${snd?'<path d="M13.500 7.300a4 4 0 0 1 0 5.400M15.900 5a7.200 7.200 0 0 1 0 10"/>':'<path d="m13.500 8 4 4m0-4-4 4"/>'}</svg>`};

/* ================= moving through the shot ================= */
let z=REST,tz=REST,hold=0,idle=9,dirn=1,cruise=0,intro=null,vmax=.6;
const rest=k=>k+REST,live=()=>document.body.classList.contains('live');
const goTo=i=>{const c=round(z-REST);let d=mod(i-c,N);if(d>N/2)d-=N;tz=rest(c+d);idle=9;vmax=max(.6,abs(tz-z)*.42)};
const step=d=>{const c=round((abs(tz-z)>.4?tz:z)-REST);tz=rest(c+d);idle=9;vmax=max(.6,abs(tz-z)*.5)};
const shove=d=>{if(!live()||!d)return;if(abs(tz-z)>.9&&sign(d)===sign(tz-z))d*=.3;tz+=d;dirn=sign(d);idle=0;vmax=1.6};
addEventListener('wheel',e=>{if($('#work').open)return;e.preventDefault();if(intro)return endIntro();const k=e.deltaMode===1?30:1;if(e.ctrlKey)return shove(-clamp(e.deltaY,-40,40)*.012);shove(clamp(e.deltaY*k,-160,160)*.0009)},{passive:false});
const cv_=$('#gl'),pts_=new Map();let moved=0,dragT=9;
const setPtr=e=>{ptr.tx=e.clientX/innerWidth*2-1;ptr.ty=1-e.clientY/innerHeight*2;ptr.moved=1};
addEventListener('pointermove',e=>{if(e.pointerType!=='touch')setPtr(e)});
cv_.addEventListener('pointerdown',e=>{if(intro)return endIntro();cv_.setPointerCapture(e.pointerId);pts_.set(e.pointerId,[e.clientX,e.clientY]);moved=0;ptr.down=1;setPtr(e);if(e.pointerType==='touch'){ptr.x=ptr.tx;ptr.y=ptr.ty}});
cv_.addEventListener('pointermove',e=>{const p=pts_.get(e.pointerId);if(!p)return;const dy=e.clientY-p[1],dx=e.clientX-p[0];moved+=abs(dy)+abs(dx);
  if(pts_.size===2){const a=[...pts_.values()],d0=hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);p[0]=e.clientX;p[1]=e.clientY;const b=[...pts_.values()],d1=hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]);shove((d1-d0)/innerHeight*2.2);return}
  p[0]=e.clientX;p[1]=e.clientY;ptr.yaw+=dx/innerWidth*(e.pointerType==='touch'?2.4:3)*(floor(mod(z,N))===7?1.7:1);dragT=0;if(e.pointerType==='touch'){setPtr(e);shove(-dy/innerHeight*1.7)}else{ptr.pit+=dy/innerHeight*1.6}});
const up_=e=>{if(!pts_.delete(e.pointerId))return;if(!pts_.size)ptr.down=0;if(moved<8&&e.type==='pointerup'&&live()){ptr.tap={x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2}}};cv_.addEventListener('pointerup',up_);cv_.addEventListener('pointercancel',up_);
const G_=$('#go');let gt=0;G_.addEventListener('pointerdown',e=>{G_.setPointerCapture(e.pointerId);gt=setTimeout(()=>{hold=1},260)});for(const k of['pointerup','pointercancel'])G_.addEventListener(k,()=>{clearTimeout(gt);if(hold){hold=2;idle=.2;dirn=1;tz=z}});G_.addEventListener('contextmenu',e=>e.preventDefault());
G_.addEventListener('click',()=>{if(hold===2){hold=0;return}step(1)});
addEventListener('keydown',e=>{if($('#work').open||e.metaKey||e.ctrlKey||e.altKey)return;if(intro)return endIntro();const inQ=e.target.id==='q',k=e.key;if(k==='ArrowDown'||k==='PageDown'||(!inQ&&k===' '&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A')){e.preventDefault();step(1)}else if(k==='ArrowUp'||k==='PageUp'){e.preventDefault();step(-1)}else if(!inQ&&/^[1-8]$/.test(k))goTo(k-1)});
document.addEventListener('click',e=>{const p=e.target.closest('[data-p]'),d=e.target.closest('[data-i]');if(p)openWork(p.dataset.p);else if(d)goTo(+d.dataset.i);else if(e.target.closest('[data-see]'))flyTo(e.target.closest('[data-see]').dataset.see);else if(e.target.closest('[data-w]'))pick(e.target.closest('[data-w]').dataset.w);else if(e.target.closest('[data-x]')||e.target.id==='work')$('#work').close()});
$('#home').onclick=()=>goTo(0);$('#bw').onclick=()=>openWork();$('#bc').onclick=()=>goTo(7);$('#bl').onclick=()=>words(lang==='ar'?'en':'ar');$('#skip').onclick=()=>endIntro();
$('#snd').onclick=()=>{if(!AC)audio();AC.resume?.();snd=snd?0:1;sndUI()};
function endIntro(){if(!intro)return;intro=null;z=tz=REST;vel=0;fadeT=1;arrive()}
function arrive(){document.body.classList.add('live');z=tz=REST;nameT=0;namer=1}
let fadeT=1,namer=0,nameT=0,slow=0,cnt=0,acc=0;
function tick(dt,now){DT=dt;U.T.value+=dt;ptr.x=damp(ptr.x,ptr.tx,6,dt);ptr.y=damp(ptr.y,ptr.ty,6,dt);const z0=z;ptr.pit=clamp(ptr.pit,-1.2,1.2);dragT+=dt;if(!ptr.down&&dragT>1.2||abs(vel)>.2){const k=exp(-dt*(abs(vel)>.2?2.5:.8));ptr.yaw*=k;ptr.pit*=k}
  if(intro){intro.t+=dt;const T_=intro.T,x=clamp(intro.t/T_);const e=x<.5?4*x*x*x:1-(-2*x+2)**3/2,q=lerp(x,e,.62);z=lerp(REST-N,REST,q);vel=(z-z0)/dt;if(x>=1){intro=null;arrive()}}
  else{idle+=dt;if(hold===1){vel=damp(vel,.75,2.5,dt);z+=vel*dt;tz=z}else{if(idle>.16&&idle<8){const c=floor(tz-REST+(dirn>0?.93:.07));tz=rest(c);idle=9;vmax=max(.6,abs(tz-z)*.7)}
    if(CALM){if(abs(tz-z)>.01&&idle>=9){z=tz;fadeT=1}vel=0}else{const want=clamp((tz-z)*2.6,-vmax,vmax);vel=damp(vel,want,idle<1?9:3.4,dt);z+=vel*dt;if(abs(tz-z)<.0004&&abs(vel)<.002){z=tz;vel=0}}}
    if(abs(z)>N*4){const k=round(z/N)*N;z-=k;tz-=k}}
  if(namer){nameT+=dt;LV[0].nameOn=sst(0,1.6,nameT)}
  fadeT=max(0,fadeT-dt*1.3);mOut.uniforms.fade.value=fadeT*fadeT;frame(z);hud(z);hum(z)}
function hud(z){const m=mod(z,N),c=mod(round(z-REST),N),off=z-REST-round(z-REST),a=1-sst(.05,.20,abs(off)),s=$('#say');if(c!==shown)say(c);
  s.style.setProperty('--a',CALM?1:a.toFixed(3));s.style.opacity=live()?sst(0,.45,a):0;$('#shade').style.opacity=live()?a:0;s.classList.toggle('off',a<.6);if(a>.95&&live()&&!seen.has(c)){seen.add(c);$(`#dots [data-i="${c}"]`)?.classList.add('seen')}if(a>.6!==near_){near_=a>.6;if(near_&&live())chime(c)}glow(DT,c,a>.6&&live());typing(DT,c===6&&a>.95&&live());s.inert=a<.4;if(!CALM)s.style.transform=`scale(${exp(off*1.3).toFixed(4)})`;
  const u=mod(z-REST,N),i=floor(u),k=u-i,e=lerp(EXPO[i],EXPO[(i+1)%N],smoother(k));$('#len').textContent=fmt(e);$('#len').style.fontStretch=(94+min(31,abs(vel)*30)).toFixed(0)+'%';
  if(c!==lastLay){lastLay=c;$('#lay').textContent=t_().L[c][0];document.querySelectorAll('#dots button').forEach((b,i)=>{b.classList.toggle('on',i===c);i===c?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})}
  const o=shot.over;cv_.style.cursor=ptr.down&&moved>8?'grabbing':o&&o!=='x'&&a>.4?'pointer':'grab'}
let near_=false;
hot?.snapshot?.(()=>({lang,q:query,seen:[...seen],z:live()?mod(z,N):REST}));

/* ================= start ================= */
//DEV window.G={DB,get sharp(){return sharp},FX,shot,LV,frame,U,ptr,T,ren,get z(){return z},set z(v){z=tz=v},at(q,t=5,v=0){intro=null;vel=v;U.T.value=t;DT=.03;document.body.className='live';z=tz=q;LV[0].nameOn=1;ptr.yaw=ptr.pit=0;mOut.uniforms.fade.value=0;frame(q);hud(q)},fit,words,tick,goTo,step,shove,openWork,stop(){run=0},go(){run=1},PR:()=>PR,q(n){PR=n;size()}};
let run=1,tried=null,held=0;const sharp=[];
await Promise.race([wait(5000),Promise.all([document.fonts.load('620 80px "Mona Sans"','Mazin'),document.fonts.load('700 80px "Aref Ruqaa"','مازن'),document.fonts.load('600 80px Alexandria','مازن'),LV[0].ready,LV[1].ready,LV[3].ready])]);
fit();words(lang);LV[6].search(query);
for(let i=0;i<N;i++){frame(i+.9);frame(i+REST);$('#load u').style.width=(i+1)/N*100+'%';await wait(20)}
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(fit,60)});
const at0=KEY.indexOf(location.hash.slice(1));
window.UP=performance.now();document.body.className='';
if(was.z!==undefined||at0>=0||CALM){z=tz=was.z!==undefined?rest(round(was.z-REST)):rest(max(0,at0));document.body.classList.add('live');namer=1}else intro={t:0,T:11};
if(location.hash==='#work'){endIntro();openWork()}
addEventListener('hashchange',()=>{const i=KEY.indexOf(location.hash.slice(1));if(i>=0){endIntro();goTo(i)}});
let last=performance.now();
(function loop(now){requestAnimationFrame(loop);const ms=now-last;last=now;if(!run||!(ms>0))return;tick(min(.05,ms/1000),now);
  /* full sharpness whenever the camera is still. Each layer learns what this device can hold; if drawing less did not make it faster, the drawing was not the problem, so take it back */
  if(ms>200||document.hidden)return;const still=abs(vel)<.03,i=shot.i,m=PRMAX(),want=still?(sharp[i]??=m):min(sharp[i]??m,max(1,(2.2e6/(W*H))**.5));
  if(abs(want-PR)>.04&&(still||want<PR)){PR=want;size();cnt=acc=0;return}
  acc+=ms;if(++cnt<40)return;const a=acc/cnt;cnt=acc=0;if(!still)return;
  if(tried){const t=tried;tried=null;if(t.i===i&&a>t.a*.93){sharp[i]=t.q;held=now+3e4;return}}
  if(a>19.5&&now>held&&sharp[i]>1){tried={i,a,q:sharp[i]};sharp[i]=max(1,sharp[i]*(a>28?.72:.86))}})(last);
//DEV window.READY=1;
