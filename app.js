/* ===== EDITABLE WEDDING DETAILS ===== */
const CFG={tz:'+05:30',venue:'Gandhinagar Town, Sewar Road, Bharatpur, Rajasthan, India.',
 ytId:'5grzKuVWKAA',volume:22,
 mapSearch:'https://www.google.com/maps/search/?api=1&query=Gandhinagar+Town%2C+Sewar+Road%2C+Bharatpur%2C+Rajasthan%2C+India',
 mapDir:'https://www.google.com/maps/dir/?api=1&destination=Gandhinagar+Town%2C+Sewar+Road%2C+Bharatpur%2C+Rajasthan%2C+India',
 couples:[{n:'MAHENDRA & KIRTI',date:'2026-12-11'},{n:'RAKESH & SEEMA',date:'2026-12-11'}],
 countdownTo:'2026-12-11T00:00:00', // Wedding day start (IST)
 dress:'To be confirmed',
 // d = YYYYMMDD, t = HHMM (null = all-day), e = end HHMM (optional; calendar uses 1h if missing)
 events:[
 {k:'Sangeet',day:'Saturday, 5 December 2026',time:'6:00 PM',d:'20261205',t:'1800',ic:'💃🥁',bg:'linear-gradient(#b98ad0,#e6b7c4)',sw:['#7b4ea3','#d8a7a0']},
 {k:'Haldi',day:'Thursday, 10 December 2026',time:'11:00 AM',d:'20261210',t:'1100',ic:'🌼🌻',bg:'linear-gradient(#ffe27a,#f5a623)',sw:['#f7d117','#f5a623']},
 {k:'Mehendi',day:'Thursday, 10 December 2026',time:'9:00 PM',d:'20261210',t:'2100',ic:'🌿✋',bg:'linear-gradient(#3fa77f,#0b5d4b)',sw:['#0b5d4b']},
 {k:'Baraat',day:'Friday, 11 December 2026',time:'7:00 PM',d:'20261211',t:'1900',ic:'🐎🎺',bg:'linear-gradient(#c0392b,#b8892f)',sw:['#b3261e','#b8892f']},
 {k:'Pheras',day:'Friday, 11 December 2026',time:'Late night · exact time to be confirmed',d:'20261211',t:null,ic:'🔥🛕',bg:'linear-gradient(#b3261e,#e6c36a)',sw:['#b3261e','#b8892f']},
 {k:'Reception',day:'Friday, 11 December 2026',time:'12:00 PM – 7:00 PM',d:'20261211',t:'1200',e:'1900',ic:'🌹🏮',bg:'linear-gradient(#0b5d4b,#b8892f)',sw:['#0b5d4b','#b8892f']}],
 photos:[{s:'images/photo2.jpg',c:'Beautiful Moments'},{s:'images/photo3.jpg',c:'Together in Celebration'},{s:'images/photo1.jpg',c:'Memories to Cherish Forever'}]};
/* ===================================== */
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('s');setTimeout(()=>t.classList.remove('s'),2200)}
/* music (song.mp3 via HTML audio) */
const bgm=document.getElementById('bgm');bgm.loop=true;bgm.volume=0.35;
function play(){if(!bgm.paused)return;const p=bgm.play();if(p&&p.catch)p.catch(err=>{console.error('Music play failed ['+err.name+']: '+err.message);blocked()})}
function blocked(){$('#tp').style.display='block'}
bgm.addEventListener('playing',()=>{$('#mus').classList.add('pl');$('#mus').textContent='♪';$('#tp').style.display='none'});
bgm.addEventListener('pause',()=>{$('#mus').classList.remove('pl');$('#mus').textContent='▶'});
bgm.addEventListener('error',()=>{const c=bgm.error?bgm.error.code:'?';console.error('song.mp3 could not be loaded (MediaError code '+c+'). Check that song.mp3 is in the same folder as wedding_invitation.html.');blocked()});
$('#tp').onclick=()=>{play()};
$('#mus').onclick=()=>{bgm.paused?play():bgm.pause()};
/* petals */
function petals(n){if(rm)return;for(let i=0;i<n;i++){const p=document.createElement('div');p.className='pet';p.textContent=['🌸','🌼','🤍'][i%3];
 p.style.cssText+=`left:${Math.random()*100}vw;font-size:${12+Math.random()*12}px;--dx:${(Math.random()-.5)*160}px;animation-duration:${7+Math.random()*7}s;animation-delay:${Math.random()*5}s`;document.body.appendChild(p);setTimeout(()=>p.remove(),16000)}}
/* load + open */
const imgs=[...CFG.photos.map(p=>p.s)];let done=0;
function ready(){$('#ld').style.display='none';$('#bx').style.display='block'}
Promise.race([Promise.all(imgs.map(s=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=s}))),new Promise(r=>setTimeout(r,4000))]).then(ready);
$('#bx').onclick=()=>{play();$('#open').classList.add('go');petals(16);$('#mus').style.display='flex';
 setTimeout(()=>{$('#open').style.display='none';document.body.style.overflow=''},1500)};
document.body.style.overflow='hidden';
/* reveal + typing */
function type(el){const t=el.dataset.t;if(el.dataset.d)return;el.dataset.d=1;let i=0;const f=()=>{el.textContent=t.slice(0,++i);if(i<t.length)setTimeout(f,rm?0:90)};f()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in','vis');e.target.querySelectorAll?.('.nm').forEach(type);if(e.target.classList.contains('nm'))type(e.target)}}),{threshold:.25});
document.querySelectorAll('.rv,.nm,section').forEach(e=>io.observe(e));
/* scroll */
$('#pn').innerHTML=CFG.couples.map((c,i)=>`<div class="pn"><div class="cg" style="font-size:1.4rem;color:var(--em)">${c.n.replace(/\b(\w)(\w*)/g,(m,a,b)=>a+b.toLowerCase())}</div><div>Friday, 11 December 2026</div><div class="cd" id="cd${i}"></div><button class="btn" data-c="${i}">Add to Calendar</button></div>`).join('');
const un=()=>$('#s2').classList.add('un');$('#tas').onclick=un;
let y0=null;$('#tas').onpointerdown=e=>{y0=e.clientY;$('#tas').setPointerCapture(e.pointerId)};$('#tas').onpointermove=e=>{if(y0!==null&&e.clientY-y0>35){un();y0=null}};$('#tas').onpointerup=()=>y0=null;
function tick(){const t=new Date(CFG.countdownTo+CFG.tz).getTime()-Date.now();CFG.couples.forEach((c,i)=>{const el=$('#cd'+i);if(!el)return;
 if(t<=0){el.innerHTML='<span class="cg" style="font-size:1.1rem">The celebration has begun — thank you for your blessings 🙏</span>';return}
 const v=[Math.floor(t/864e5),Math.floor(t/36e5)%24,Math.floor(t/6e4)%60,Math.floor(t/1e3)%60];
 el.innerHTML=['Days','Hours','Mins','Secs'].map((l,j)=>`<b>${pad(v[j])}<i>${l}</i></b>`).join('')})}
tick();setInterval(tick,1000);
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=CFG.couples[b.dataset.c];
 const ev=CFG.events.map((x,i)=>{const dt=(d,t)=>t?`DTSTART;TZID=Asia/Kolkata:${d}T${t}00`:`DTSTART;VALUE=DATE:${d}`;
  let end='';if(x.t){const e=x.e||pad((+x.t.slice(0,2)+1)%24)+x.t.slice(2);end=`\nDTEND;TZID=Asia/Kolkata:${x.d}T${e}00`}
  return `BEGIN:VEVENT\nUID:w${b.dataset.c}${i}@invite\nDTSTAMP:20261129T000000Z\n${dt(x.d,x.t)}${end}\nSUMMARY:${x.k} – ${c.n}\nLOCATION:${CFG.venue}\nDESCRIPTION:${x.time}\nEND:VEVENT`}).join('\n');
 const ics=`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Invite//EN\n${ev}\nEND:VCALENDAR`.replace(/\n/g,'\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download=c.n.replace(/\W+/g,'_')+'.ics';a.click();toast('Calendar file ready')});
/* carousels */
function carousel(id,dotsId,html){const c=$(id),d=$(dotsId);c.innerHTML=html;const k=[...c.children];d.innerHTML=k.map(()=>'<i></i>').join('');
 const up=()=>{const m=c.scrollLeft+c.clientWidth/2;let best=0,bd=1e9;k.forEach((x,i)=>{const dist=Math.abs(x.offsetLeft+x.offsetWidth/2-m),r=Math.min(dist/x.offsetWidth,1.2);
  x.style.transform=`scale(${1-r*.14}) rotateY(${(x.offsetLeft+x.offsetWidth/2<m?1:-1)*Math.min(r,1)*18}deg)`;x.style.opacity=1-r*.45;if(dist<bd){bd=dist;best=i}});
  d.querySelectorAll('i').forEach((x,i)=>x.classList.toggle('on',i===best))};
 let q;c.addEventListener('scroll',()=>{cancelAnimationFrame(q);q=requestAnimationFrame(up)},{passive:true});setTimeout(up,100);addEventListener('resize',up);
 d.querySelectorAll('i').forEach((x,i)=>x.onclick=()=>k[i].scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}))}
const bothNames='Mahendra & Kirti · Rakesh & Seema';
carousel('#fc','#fd',CFG.events.map(e=>`<div class="card"><div class="ic" style="background:${e.bg}">${e.ic}</div><h3>${e.k}</h3><p class="gold" style="font-weight:700">${bothNames}</p><p>${e.day}</p><p>${e.time}</p><p>${CFG.venue}</p><p>Dress code: ${CFG.dress}</p>${e.sw.map(s=>`<span class="sw" style="background:${s}"></span>`).join('')}</div>`).join(''));
carousel('#gc','#gd',CFG.photos.map((p,i)=>`<figure class="ph"><div class="arch"><img src="${p.s}" alt="${p.c}" data-i="${i}"></div><figcaption>${p.c}</figcaption></figure>`).join(''));
$('#gc').onclick=e=>{if(e.target.tagName==='IMG'){$('#fs img').src=e.target.src;$('#fs').style.display='flex'}};
let zoom=false;$('#fs img').onclick=e=>{e.stopPropagation();zoom=!zoom;e.target.style.transform=zoom?'scale(1.8)':''};$('#fs').onclick=()=>{$('#fs').style.display='none';zoom=false;$('#fs img').style.transform=''};
/* location */
$('#dir').href=CFG.mapDir;$('#gm').href=CFG.mapSearch;
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(CFG.venue)}catch(e){const t=document.createElement('textarea');t.value=CFG.venue;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}toast('Address copied ✓')};

/* schedule list (built from CFG.events) */
$('#sl').innerHTML=[...CFG.events].sort((a,b)=>(a.d+(a.t||'2359')).localeCompare(b.d+(b.t||'2359'))).map(e=>`<div class="it"><b>${e.k}</b><span>${e.day}</span><span class="gold">${e.time}</span></div>`).join('');
