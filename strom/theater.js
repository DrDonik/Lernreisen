/* Theater hinter der Bühne: Übersicht mit fünf dunklen Räumen, Brücken zu den Stationen (szenen.js) und Finale.
   Der Spielstand steht in STROM.S.th. createElement und append meiden, siehe app.js: eine Safari-Erweiterung stört sie. */
const THEATER=(()=>{
const $=i=>document.getElementById(i),{S,save,fertig}=STROM,TH=()=>S.th;
const PFEIL='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M60 24 34 50l26 26" fill="none" stroke="#241f3a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LAUT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
$('theater').innerHTML=`<div id="fit"><div id="st"><div id="w"></div><div id="sg" role="status"></div></div></div><button class="rund" id="bk" aria-label="Zurück zur Übersicht">${PFEIL}</button><div id="bn"></div><button id="toE">Für Eltern</button>
<div id="br"><img id="bg" src="img/bg_licht.webp" alt=""><svg id="sz" role="group"></svg><img id="bR" src="img/plan1.webp" alt=""><div id="bT"><span role="status"></span><button aria-label="Nochmals hören">${LAUT}</button></div><div id="bK"><button id="bG" class="auf"></button><button id="bP" class="leise">Bauplan</button></div><button class="rund" id="bB" aria-label="Zurück in den Raum">${PFEIL}</button></div>
<div id="fit2"><div id="fin"></div></div>
<div id="rede"><div id="rT"><span role="status"></span><button aria-label="Nochmals hören">${LAUT}</button></div><button id="rW"><img src="img/sleep.webp" alt=""></button><div id="rK"><button id="rG" class="auf"></button><button id="rN" class="leise">Nochmals zuschauen</button></div></div><button class="rund" id="finx" aria-label="Finale verlassen">${PFEIL}</button>`;
const st=$('st'),w=$('w'),fin=$('fin');
/* Einmalige Bewegungen laufen über bew(): Ist «Bewegung reduzieren» eingeschaltet, erscheint sofort das Endbild und bleibt stehen */
const bew=(e,kf,o)=>e.animate(kf,STROM.ruhig.matches?{...o,duration:1,delay:0,iterations:1,fill:'forwards'}:o);
/* Räume: poly = Umriss, z = Ausschnitt beim Hineingehen, l = Hebel (x,y), k = Waschbär (x,y,gespiegelt), d = Dinge = Stationen [Nr, x, y, r] in der Reihenfolge von KR */
const R={
licht:{n:'Lichtregie',poly:'48 48,724 48,724 430,434 430,434 972,48 972',z:[20,20,720,966],l:[256,470],k:[320,620,0],d:[[1,150,470,95],[36,215,655,80],[37,350,905,75],[107,345,390,80],[30,300,215,135],[33,385,700,115],[34,632,262,115],[108,515,370,75]]},
magnet:{n:'Kulissenwerkstatt',poly:'48 1018,434 1018,434 1948,48 1948',z:[0,1000,720,966],l:[236,1378],k:[222,1808,0],d:[[42,280,1340,160],[43,165,1785,130],[46,352,1770,110],[50,178,1235,75],[101,150,1120,95],[102,104,1575,100]]},
buehne:{n:'Bühne',poly:'472 472,1020 472,1020 1948,472 1948',z:[300,470,890,1480],l:[880,1420],k:[795,1405,0],d:[[106,990,1400,95],[53,632,1535,75],[56,746,1375,110],[58,595,1768,115],[59,746,545,90],[60,515,1410,110]]},
motor:{n:'Bühnenmaschinen',poly:'768 48,1442 48,1442 972,1060 972,1060 430,768 430',z:[751,20,720,966],l:[1072,470],k:[1060,330,1],d:[[103,1290,890,95],[38,1310,300,155],[41,1222,555,75],[40,1190,745,105],[55,1355,700,100],[39,970,250,145]]},
ton:{n:'Tonraum',poly:'1060 1018,1442 1018,1442 1948,1060 1948',z:[771,1000,720,966],l:[1186,1455],k:[1228,1770,1],d:[[208,1395,1800,110],[216,1150,1855,95],[104,1112,1465,90],[109,1262,1890,65],[105,1155,1655,90]]}};
const IDS=Object.keys(R),RAUM=nr=>IDS.find(i=>R[i].d.some(d=>d[0]===nr)),DING=nr=>R[RAUM(nr)].d.find(d=>d[0]===nr),NAME=nr=>ST.find(s=>s.nr===nr).name;
const T=[[SCHILD.tiere[0],512,205,48],[SCHILD.tiere[1],240,880,62],[SCHILD.tiere[2],820,375,52],[SCHILD.tiere[3],1385,430,58],[SCHILD.tiere[4],1370,925,52],[SCHILD.tiere[5],362,1160,62],[SCHILD.tiere[6],400,1600,62],[SCHILD.tiere[7],1222,1100,46],[SCHILD.tiere[8],1312,1092,42],[SCHILD.tiere[9],930,1800,85]];
const lev=(id,x,y,W,H)=>`<div class="lv" id="${id}" style="left:${x}px;top:${y}px;width:${W}px;height:${H}px"><i></i><img class="a" src="img/lever.webp" alt=""><img class="b" src="img/lever.webp" alt=""></div>`;
const spot=(x,y,r,c,id)=>`<div class="s ${c}" id="${id}" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px"><img src="img/hell.webp" alt="" style="left:${r-x}px;top:${r-y}px"></div>`;
const fx=(id,x,y,r,c)=>`<div class="fx" id="${id}" style="left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;background:radial-gradient(closest-side,${c},transparent)"></div>`;
w.innerHTML=`<img class="f" src="img/dunkel.webp" alt="">`+IDS.map(i=>R[i].d.map(d=>spot(d[1],d[2],d[3],'ort','d'+d[0])).join('')).join('')+
 IDS.map(i=>`<div class="r" id="r_${i}" style="clip-path:polygon(${R[i].poly.split(',').map(p=>p.split(' ').map(v=>v+'px').join(' ')).join(',')})"><img class="f" src="img/hell.webp" alt=""></div>`).join('')+
 `<div class="s" id="tl" style="left:0;top:0;width:400px;height:400px"><img id="tli" src="img/hell.webp" alt="" style="left:0;top:0"></div>`+
 `<div id="r38" style="display:none"><div class="s" style="left:1035px;top:80px;width:500px;height:500px"><img src="img/hell.webp" alt="" style="left:-1035px;top:-80px"><img src="img/raum38.webp" alt="" style="left:40px;top:30px;width:367px;height:450px;clip-path:inset(0 0 21% 0)"></div><div style="position:absolute;pointer-events:none;left:1068px;top:177px;width:290px;height:290px;transform:perspective(900px) rotateY(66deg)"><img id="p38" src="img/prop.webp" alt="" style="left:0;top:0;width:100%;height:100%"></div></div>`+
 fx('fw',1232,322,150,'#ffffffa0')+fx('fh',944,210,120,'#ffffff90')+fx('fg',1270,1310,190,'#fff2b8')+fx('fs',746,545,210,'#ff4a38')+fx('fa',632,325,70,'#7dffa0')+
 IDS.map(i=>lev('l_'+i,...R[i].l,74,146)).join('')+lev('l_v',706,1640,132,260)+`<img id="rc" src="img/lampe.webp" alt=""><div id="kb"></div>`;
fin.innerHTML=`<img class="f" id="saal" src="img/saal.webp" alt=""><div class="h" id="hl"><img src="img/vorhang.webp" alt=""></div><div class="h" id="hr"><img src="img/vorhang.webp" alt=""></div><div id="dk"></div>
<svg id="cone" viewBox="0 0 1491 2000"><defs><linearGradient id="cg" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#fff6cf" stop-opacity=".75"/><stop offset="1" stop-color="#fff0b0" stop-opacity=".28"/></linearGradient></defs><path d="M1085 330 380 1800A370 90 0 0 0 1110 1800L1165 350Z" fill="url(#cg)"/><ellipse cx="745" cy="1790" rx="400" ry="100" fill="#fff3c0" opacity=".5"/></svg>
<img class="o" src="img/spot.webp" alt="" style="left:1010px;top:70px;width:230px"><img class="o" id="mond" src="img/mond.webp" alt="" style="left:150px;top:-420px;width:250px"><img class="o" src="img/sirene.webp" alt="" style="left:690px;top:30px;width:110px">
<img class="o" src="img/sockel.webp" alt="" style="left:610px;top:1450px;width:270px"><img id="dia" src="img/diamant.webp" alt="" style="left:670px;top:1370px;width:150px;z-index:6">
<svg id="dome" width="210" height="260"><path d="M8 252V105a97 97 0 0 1 194 0v147z" fill="#bfe6ff" fill-opacity=".24" stroke="#1d1a2c" stroke-width="6"/><path d="M34 190V108a72 72 0 0 1 40-64" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/></svg>
<div id="rope"></div>${['seil','greif','hat','achsel','ohren','renn','bow'].map(p=>`<img class="rk" id="p_${p}" src="img/${p}.webp" alt="">`).join('')}
<div id="red"></div><button id="cue">${lev('cl',0,0,86,170)}<span id="ct"></span></button>`;
/* ---- Geräusche ---- */
/* bus: gemeinsamer Ausgang aller Geräusche. Er wird leiser, solange der Waschbär spricht */
let ac,bus;const leise=v=>{if(bus)bus.gain.setTargetAtTime(v?.22:1,ac.currentTime,.06)};
const AC=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();bus=ac.createGain();bus.connect(ac.destination)}if(ac.state!='running')ac.resume();return ac};
const tone=(f,d,ty='sine',v=.15,f2=f,at=0)=>{try{const a=AC(),o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(bus);o.start(t);o.stop(t+d)}catch(e){}};
/* Laufendes Rauschen (Wind, Applaus), damit es sich beim Verlassen abstellen lässt */
const rausch=new Set(),stumm=()=>{rausch.forEach(q=>{try{q.stop()}catch(e){}});rausch.clear()};
const noise=(d,f,v,shape)=>{try{const a=AC(),n=a.sampleRate*d|0,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*shape(i/n);const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=.8;g.gain.value=v;s.connect(q).connect(g).connect(bus);rausch.add(s);s.onended=()=>rausch.delete(s);s.start()}catch(e){}};
const gong=(at=0)=>[98,147,233,311].forEach((f,i)=>tone(f,2.6-i*.4,'sine',.16/(i+1),f*.985,at)),klack=()=>{tone(190,.07,'square',.12,80);tone(900,.04,'triangle',.1)},wind=d=>noise(d,480,.55,k=>Math.sin(Math.PI*k)*(.7+.3*Math.sin(k*19))),beep=()=>tone(740,.2,'square',.05,740),
 clap=d=>noise(d,1500,.6,k=>Math.sin(Math.PI*Math.min(1,k*1.15))**.6*(Math.random()<.06?1.6:.35));
const boen=(e,n,W,ri)=>{if(STROM.ruhig.matches)return;for(let i=0;i<n;i++){e.insertAdjacentHTML('beforeend',`<div class="wd" style="${ri>0?'left':'right'}:-300px;top:${12+Math.random()*50}%;width:${120+Math.random()*200}px;opacity:0"></div>`);const d=e.lastElementChild;d.animate([{transform:'none',opacity:0},{opacity:.9,offset:.3},{transform:`translateX(${ri*(W+500)}px)`,opacity:0}],{duration:1100,delay:i*150,fill:'both'}).onfinish=()=>d.remove()}};
/* ---- Stimme des Waschbären ---- */
/* Ein einziges Audio-Element: Safari erlaubt das Abspielen ohne Antippen erst, wenn es einmal bei einer Berührung gelaufen ist */
const RED=new Audio(),STILL='data:audio/wav;base64,'+btoa('RIFF\xb4\x01\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0\x40\x1f\0\0\x40\x1f\0\0\x01\0\x08\0data\x90\x01\0\0'+'\x80'.repeat(400));
let redet=0,nachher=null,gesagt='';
const wecken=()=>{if(redet)return;RED.src=STILL;const p=RED.play(),aus=()=>{for(const t of['pointerup','click'])document.removeEventListener(t,wecken,true)};p&&p.then(aus,()=>{})};
for(const t of['pointerup','click'])document.addEventListener(t,wecken,true);
const satz=()=>$('bT').firstChild.textContent;
const fertigGeredet=()=>{redet=0;leise(0);const f=nachher;nachher=null;f&&f()};
/* Schweigen bricht den Satz ab und verwirft, was darauf gewartet hat */
const schweig=()=>{vorne?.(-1);vorne=null;redet=0;nachher=null;gesagt='';leise(0);RED.pause()};
/* Fehlt der Ton (kein Netz, vom Browser gesperrt, App im Hintergrund), geht die Szene trotzdem weiter */
const spiele=pfad=>{RED.pause();if(!pfad||document.hidden)return fertigGeredet();const m=redet=Math.random(),aus=()=>{if(redet!==m)return;RED.pause();fertigGeredet()};
 leise(1);RED.onended=RED.onerror=aus;RED.src=pfad;const p=RED.play();p&&p.catch(aus);setTimeout(aus,20000)};
const sag=t=>{gesagt=t;spiele(STIMME[t]&&`audio/${STIMME[t]}.mp3`)};
/* Vorlesen in den Stationen: Sätze der Reihe nach. dran(i) meldet, welcher gerade gelesen wird, am Schluss und beim Abbruch -1. nach = zuerst den laufenden Satz fertig sprechen */
let vorne=null;const lies=(L,dran=()=>{},nach)=>{
 const los=()=>{schweig();vorne=dran;let i=0;const weiter=()=>{if(i>=L.length){vorne=null;return dran(-1)}dran(i);const id=LESEN[L[i++]];nachher=weiter;spiele(id&&`vorlesen/${id}.mp3`)};weiter()};
 if(nach&&redet){vorne?.(-1);vorne=dran;nachher=()=>{vorne=null;los()}}else los()};
/* f erst ausführen, wenn der Waschbär fertig gesprochen hat, frühestens nach ms. sofort = nicht warten: Hat das Kind gehandelt, folgt die Reaktion gleich, solange der Taster noch gedrückt ist */
const danach=(f,ms,sofort)=>{const z=s;setTimeout(()=>{if(!noch(z))return;if(redet&&!sofort)nachher=()=>noch(z)&&f();else f()},ms)};
$('bT').onclick=()=>{if(Z&&!busy)sag(satz())};
document.addEventListener('visibilitychange',()=>{if(!document.hidden||!redet)return;if(vorne)return schweig();RED.pause();fertigGeredet()});
/* ---- Zustand ---- */
let p38=null;const RUHIG=()=>STROM.ruhig.matches,lauf=()=>{const an=fertig(38)&&TH().w[38];$('r38').style.display=an?'':'none';if(an&&!p38&&!RUHIG())p38=$('p38').animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:1500,iterations:Infinity});if((!an||RUHIG())&&p38){p38.cancel();p38=null}};
const full=i=>R[i].d.every(d=>fertig(d[0])),auf=i=>full(i)&&TH().on[i],allOn=()=>IDS.every(auf);
let room=null,busy=false,sperre=0; /* sperre: Zeit, bis zu der ein zweites Antippen nach dem Verlassen der Brücke nichts auslöst */
const rec=()=>room&&!auf(room)?room:IDS.find(i=>!auf(i));
const paint=()=>{lauf();const n=rec(),nx=n&&R[n].d.find(d=>!fertig(d[0]));
 for(const i of IDS){R[i].d.forEach(d=>{const c=$('d'+d[0]).classList;c.toggle('on',fertig(d[0]));c.toggle('next',d===nx)});const l=$('l_'+i);l.classList.toggle('da',full(i));l.classList.toggle('on',!!auf(i));$('r_'+i).classList.toggle('on',!!auf(i))}
 $('l_v').classList.toggle('da',allOn());$('l_v').classList.remove('on');const k=n?R[n].k:[850,1790,0],c=$('rc').style;c.left=k[0]+'px';c.top=k[1]+'px';c.transform=k[2]?'scaleX(-1)':'';
 $('bn').textContent=room?R[room].n:'';tasten();save()};
/* Tastatur: unsichtbare Knöpfe über Räumen, Dingen und Hebeln. Berührungen gehen durch sie hindurch an tap() */
const tasten=()=>{const e=$('kb'),war=e.contains(document.activeElement)&&document.activeElement.dataset.a,b=(a,x,y,W,H,t)=>`<button data-a="${a}" style="left:${x}px;top:${y}px;width:${W}px;height:${H}px" aria-label="${t}"></button>`;
 e.innerHTML=room?R[room].d.map(d=>b('d'+d[0],d[1]-d[3]*.8,d[2]-d[3]*.8,d[3]*1.6,d[3]*1.6,NAME(d[0])+(fertig(d[0])?', geschafft':''))).join('')+b('l'+room,...R[room].l,74,146,'Hebel'):
  IDS.map(i=>b('r'+i,...R[i].z.map((v,k)=>k<2?v+30:v-60),R[i].n)).join('')+b('v',706,1640,132,260,'Vorhanghebel');
 e.querySelectorAll('button').forEach(q=>q.onclick=()=>{if(busy||performance.now()<sperre)return;AC();const a=q.dataset.a,i=a.slice(1);if(a==='v')return vorhang();if(a[0]==='r'){go(i);$('kb').firstChild.focus({preventScroll:true})}else if(a[0]==='l')pull(i);else ding(R[room].d.find(d=>d[0]==i))});
 const n=war&&e.querySelector(`[data-a="${war}"]`);if(n)n.focus({preventScroll:true})};
const hide=()=>$('sg').style.display='none';
/* Das Raumschild ist kein Knopf. Wer es trotzdem antippt, sieht das nächste Ding (oder den Hebel) aufblitzen */
$('bn').onclick=()=>{if(busy||!room)return;AC();const d=R[room].d.find(d=>!fertig(d[0])),e=$(d?'d'+d[0]:'l_'+room);tone(660,.12,'triangle',.12,880);e.animate([{opacity:0,transform:'scale(1)'},{opacity:1,transform:'scale(1.25)'},{opacity:0,transform:'scale(1)'}].map(k=>d?k:{transform:k.transform}),{duration:600,iterations:3})};
let vx=0,vy=0,vs=1,wx=0;
/* Ausschnitt so gross wie möglich, im Querformat darf er über den Rahmen hinausragen */
const go=i=>{room=i;hide();$('kb').style.display='';if(i){const[x,y,W,H]=R[i].z;vs=Math.min((1491+2*wx)/W,2000/H);const a=1491+wx-1491*vs,b=-wx;vx=Math.max(a,Math.min(b,-(x+W/2)*vs+745));if(a>b)vx=(1491-1491*vs)/2;vy=Math.max(2000-2000*vs,Math.min(0,-(y+H/2)*vs+1000))}else vs=1,vx=vy=0;
 w.style.transform=`translate(${vx}px,${vy}px) scale(${vs})`;$('bk').style.display=$('bn').style.display=i?'block':'none';$('toE').style.display=i?'none':'';paint();STROM.fokus($('kb'))};
const sign=(t,x,y,b,f)=>{const s=$('sg');s.innerHTML=`<span></span>${b?'<button></button>':''}`;s.firstChild.textContent=t;if(b){s.lastChild.textContent=b;s.lastChild.onclick=f}s.style.display='block';schweig();sag(t);const W=s.offsetWidth/2+16,X=x*vs+vx,Y=y*vs+vy;s.style.left=Math.max(W-wx,Math.min(1491+wx-W,X))+'px';s.style.top=Math.max(20,Math.min(1980-s.offsetHeight,Y+50))+'px'};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const fl=(id,n=4,d=260)=>$(id).animate([{opacity:0},{opacity:.95},{opacity:0}],{duration:d,iterations:n});
const EFF={licht(){[523,659,784].forEach((f,i)=>tone(f,.25,'triangle',.12,f,i*.12));fl('fa',3,500)},motor(){wind(2.2);if(!p38)fl('fw',9);fl('fh',9)},magnet(){[0,.09,.2,.28,.42].forEach(t=>tone(1700+Math.random()*900,.12,'triangle',.12,1200,t))},ton(){gong();bew($('fg'),[{opacity:.9,transform:'scale(.6)'},{opacity:0,transform:'scale(1.7)'}],{duration:1400,iterations:1})},buehne(){beep();setTimeout(beep,330);fl('fs',3,420)}};
const wob=e=>bew(e,[0,9,-9,6,-6,0].map(d=>({transform:`rotate(${d}deg)`})),{duration:450});
const pull=i=>{if(!full(i)){tone(150,.18,'triangle',.2,90);wob($('l_'+i));const n=R[i].d.filter(d=>!fertig(d[0])).length;return sign(SCHILD.hebel(n),R[i].l[0]+37,R[i].l[1]+146)}
 hide();klack();TH().on[i]=TH().on[i]?0:1;paint();if(TH().on[i])EFF[i]();if(allOn()&&room)setTimeout(()=>allOn()&&$('br').style.display!=='block'&&go(null),1700)};
const inP=(p,x,y)=>{const a=p.split(',').map(q=>q.split(' ').map(Number));let c=false;for(let i=0,j=a.length-1;i<a.length;j=i++)if(a[i][1]>y!=a[j][1]>y&&x<(a[j][0]-a[i][0])*(y-a[i][1])/(a[j][1]-a[i][1])+a[i][0])c=!c;return c};
const vorhang=()=>{hide();if(allOn())return show();klack();wob($('l_v'));sign(SCHILD.vorhang,772,1560)};
const ding=d=>{hide();if(!fertig(d[0])||!TH().w[d[0]])return rein(d[0]);
 if(d[0]===38){wind(1.4);if(p38){p38.playbackRate=4;setTimeout(()=>p38&&(p38.playbackRate=1),1300)}}else tone(660,.12,'triangle',.12,880);
 sign(NAME(d[0]),d[1],d[2],'Nochmals ansehen',()=>rein(d[0]))};
const tap=(x,y)=>{if(busy||performance.now()<sperre)return;hide();
 if(Math.abs(x-772)<85&&y>1610&&y<1930)return vorhang();
 for(const i of IDS){const[a,b]=R[i].l;if(full(i)&&x>a-22&&x<a+96&&y>b-15&&y<b+165)return pull(i)}
 const t=T.find(t=>Math.hypot(x-t[1],y-t[2])<t[3]*.8);
 if(room){const d=R[room].d.filter(d=>Math.hypot(x-d[1],y-d[2])<d[3]).sort((p,q)=>Math.hypot(x-p[1],y-p[2])/p[3]-Math.hypot(x-q[1],y-q[2])/q[3])[0];
  if(d&&(!t||Math.hypot(x-d[1],y-d[2])/d[3]<Math.hypot(x-t[1],y-t[2])/t[3]))return ding(d)}
 if(t){tone(880,.08,'triangle',.12,1300);return sign(t[0],t[1],t[2])}
 const i=IDS.find(i=>inP(R[i].poly,x,y));if(i&&i===room)return pull(i);if(i)go(i)};
/* ---- Taschenlampe ---- */
let man=false,sx=0,sy=0,mv=false;
const beam=(x,y)=>{const r=vs>1?145:200,t=$('tl').style;t.width=t.height=2*r+'px';t.transform=`translate(${x-r}px,${y-r}px)`;$('tli').style.transform=`translate(${r-x}px,${r-y}px)`};
const pt=e=>{const r=$('fit').getBoundingClientRect(),k=1491/r.width;return[((e.clientX-r.left)*k-vx)/vs,((e.clientY-r.top)*k-vy)/vs]};
w.onpointerdown=e=>{man=true;mv=false;[sx,sy]=pt(e);beam(sx,sy);AC();try{w.setPointerCapture(e.pointerId)}catch(_){}};
w.onpointermove=e=>{const[x,y]=pt(e);if(e.buttons||e.pointerType=='mouse'){man=true;beam(x,y)}if(e.buttons&&Math.hypot(x-sx,y-sy)*vs*$('fit').offsetWidth/1491>16){if(!mv)hide();mv=true}};
w.onpointerup=e=>{if(!mv)tap(...pt(e))};
const t0=performance.now(),auto=t=>{if(man||RUHIG())return;const k=(t-t0)/1000;beam(745+470*Math.sin(k*.8),900+700*Math.sin(k*.47));requestAnimationFrame(auto)};if(RUHIG())beam(745,900);else requestAnimationFrame(auto);
/* «Bewegung reduzieren» wirkt auch, wenn es während des Spielens umgestellt wird. Eigene Abfrage, weil das Ereignis ausbleibt, wenn matches vorher gelesen wurde */
const wechsel=matchMedia(STROM.ruhig.media);
wechsel.addEventListener('change',()=>{lauf();if(RUHIG()){document.querySelectorAll('.wd').forEach(e=>e.remove());steh();fin.getAnimations({subtree:true}).forEach(a=>a.effect.getComputedTiming().endTime===Infinity||a.finish())}else requestAnimationFrame(auto);if(Z&&phase!=='still'&&phase!=='halb')male();if($('red').getAnimations().length)alarm(true)});
/* ---- Brücke: gemaltes Ding und Stromkreis ---- */
const br=$('br'),sz=$('sz');
let B=0,Z=null,s={},phase='',wartet=0,drehA={},los=0;
const len=p=>p.slice(1).reduce((a,q,i)=>a+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
const ort=(p,d)=>{for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,e]=p[i],l=Math.hypot(c-a,e-b);if(d<=l&&l)return[a+(c-a)*d/l,b+(e-b)*d/l,Math.atan2(e-b,c-a)*57.3];d-=l}return[...p.at(-1),0]};
const linie=(p,f,b)=>`<polyline points="${p.map(q=>q.join(',')).join(' ')}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round"/>`;
/* Werkzeuge für szenen.js: Bilder bewegen, ein- und ausblenden, Waschbär stellen */
const o={t(id,x=0,y=0,r=0){const e=$('z_'+id);if(e)e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`},
 sicht(id,v){const e=$('z_'+id);if(e)e.style.opacity=v?1:0},
 dimm(k,v){sz.querySelectorAll(`[data-an="${k}"]`).forEach(e=>{if(v&&!s[k]){e.style.opacity=.3}else e.style.opacity=''})},
 wb(pose,x=0,{y=688,h=330,f=0}={}){const g=$('z_wb'),b=$('z_wbb');if(!g)return;g.style.opacity=pose?1:0;if(!pose)return;if(b.dataset.p!==pose){b.dataset.p=pose;b.setAttribute('href',`img/${pose}.webp`)}b.setAttribute('height',h);b.setAttribute('y',-h);b.setAttribute('transform',f?'scale(-1 1)':'');g.style.transform=`translate(${x}px,${y}px)`},
 mit(k,x,y){const e=sz.querySelector(`#hz [data-k="${k}"]`);if(e)e.style.transform=`translate(${x}px,${y}px)`},
 weg(id,x,ms,ea){const e=$('z_'+id);e.style.transition=`transform ${ms}ms ${ea}`;e.style.transform=`translate(${x}px,0)`}};
const STARTTEXT={still:'Bauplan ausrollen',halb:'Weiterbauen'};
/* Räder und Rotoren sofort anhalten */
const steh=()=>{for(const k in drehA){drehA[k]._v=0;drehA[k].playbackRate=0}};
/* noch(z): Läuft die Szene mit dem Zustand z noch? Verspätete Rückrufe eines früheren Besuchs zählen nicht mehr, auch wenn dieselbe Szene wieder offen ist */
const noch=z=>Z&&s===z;
/* Zustand anzeigen. Ruft nichts auf, was selber wieder zeichnet */
const male=()=>{if(!Z)return;Z.merk&&Z.merk(s);Z.rechne&&Z.rechne(s);const an=phase!=='still';
 sz.querySelectorAll('[data-an]').forEach(e=>{const k=e.dataset.an;e.classList.toggle('on',an&&!!s[k])});
 sz.querySelectorAll('#hz [data-k]').forEach(e=>{const k=e.dataset.k;if(e.getAttribute('aria-pressed')!==null)e.setAttribute('aria-pressed',!!s[k]);const z=Z.zieh&&Z.zieh[k];if(z)e.style.transform=`translate(${z[0][0]+(z[1][0]-z[0][0])*s[k]}px,${z[0][1]+(z[1][1]-z[0][1])*s[k]}px)`});
 wegAn=an?(Z.wege||[]).map((W,i)=>W.an(s)?i:-1).filter(i=>i>=0):[];
 Z.zeig(s,o);
 for(const k in Z.dreh||{}){const v=an&&!RUHIG()?Z.dreh[k](s):0;if(!drehA[k])drehA[k]=$('z_'+k).animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:600,iterations:Infinity});zielT[k]=v}
 for(const k in Z.schwirr||{}){const v=an&&!RUHIG()&&Z.schwirr[k](s);if(v&&!drehA[k])drehA[k]=$('z_'+k).animate([{transform:'scaleX(1)'},{transform:'scaleX(.15)'},{transform:'scaleX(1)'}],{duration:130,iterations:Infinity});if(!v&&drehA[k]){drehA[k].cancel();delete drehA[k]}}
 laerm(an&&hatSummer&&!!(s.b||s.c||s.d));
 if(an){const v=Z.wind?Z.wind(s):0;if(v&&!windT){const f=()=>{boen(br,v>.5?7:2,innerWidth,-1);wind(1.2)};f();windT=setInterval(f,1100);windV=v}else if(windT&&v!==windV){clearInterval(windT);windT=0;if(v)return male()}}};
let zielT={},hatSummer=0,windT=0,windV=0,sumT=0;
const laerm=v=>{if(v&&!sumT){beep();sumT=setInterval(beep,300)}else if(!v&&sumT){clearInterval(sumT);sumT=0}};
/* Pfeile und Drehzahlen laufen hier */
/* Gleiche Regel wie auf dem Bauplan: die Anzahl Pfeile zeigt den Strom (staerke, strom, pfeil in app.js). wege: v = Name in AMPERE, q = gleicher Verbraucher */
let fT=0,lT=0,plan0='',wegAn=[],pf=[];
const wegPlan=()=>{const k=B+':'+wegAn;if(k===plan0)return;plan0=k;const f=wegAn.map(i=>Z.wege[i].f||'#ffe14a');
 pf=STROM.strom(STROM.staerke(wegAn.map(i=>{const W=Z.wege[i];return{w:W.p,v:anteil(W.v||'lampe'),q:W.q||i}})),131).flatMap((z,k)=>Array.from({length:z.n},(_,j)=>({z,j,f:f[k]})));
 $('fluss').innerHTML=pf.map(p=>`<path d="M-13-15L16 0-13 15-6 0z" fill="${p.f}" stroke="#20140e" stroke-width="3.5" stroke-linejoin="round"/>`).join('')};
let bild=0;const tick=t=>{if(!Z)return;const dt=Math.min(50,t-lT);lT=t;if(!STROM.ruhig.matches)fT+=dt*.16;wegPlan();const E=$('fluss').children;pf.forEach((p,i)=>{const o=STROM.pfeil(p.z,p.j,fT),e=E[i];e.setAttribute('opacity',o?o[3]:0);if(o)e.setAttribute('transform',`translate(${o[0]} ${o[1]}) rotate(${o[2]})`)});
 for(const k in Z.dreh||{}){const a=drehA[k];if(a){a._v=(a._v||0)+((zielT[k]||0)-(a._v||0))*Math.min(1,dt/420);a.playbackRate=a._v<.004?0:a._v}}bild=requestAnimationFrame(tick)};
const schritt=()=>Z.schritte[s.n];
/* Ring um das, was als Nächstes dran ist */
const zeigSchritt=()=>{const q=phase==='schluss'&&schritt(),K=q&&q.k&&!wartet?[].concat(q.k):[];sz.querySelectorAll('#hz [data-k]').forEach(e=>e.classList.toggle('soll',K.includes(e.dataset.k)));const t=phase==='ende'?Z.ende:q?q.t:satz();$('bT').firstChild.textContent=t;flaechen();if(t!==gesagt)sag(t)};
const weiter=()=>{s.n++;wartet=0;const q=schritt();
 if(!q){phase='ende';TH().w[B]=1;save();male();gesagt=Z.ende;zeigSchritt();anordnen();tone(523,.14,'triangle',.15);tone(784,.25,'triangle',.15,784,.13);danach(()=>sag(Z.ende),420,1);return}
 q.vor&&q.vor(s);if(q.nach)Z.zurueck(s,o);male();if(!q.tu&&q.ok(s)&&s.n)return weiter();zeigSchritt();if(q.tu){wartet=1;danach(()=>{q.tu(s);klack();male();danach(weiter,q.w||900)},700)}};
const pruef=()=>{if(phase!=='schluss'||wartet)return;const q=schritt();if(q.ok&&q.ok(s)){wartet=1;zeigSchritt();danach(weiter,q.w||700,1)}};
const folge=()=>{const m=s;Z.folge&&Z.folge(s,()=>{if(noch(m))neu()})};
const neu=()=>{male();flaechen();folge();pruef();
 if(Z.faellt&&!los&&Z.faellt(s))for(const k in Z.zieh)if(s[k]>0)gleite(k,0,500)};
let glT={};const gleite=(k,ziel,ms=600)=>{cancelAnimationFrame(glT[k]);const von=s[k],t0=performance.now(),m=s,f=t=>{if(!noch(m))return;const q=Math.min(1,(t-t0)/ms),e=q*q*(3-2*q);s[k]=von+(ziel-von)*e;if(q<1){male();glT[k]=requestAnimationFrame(f)}else{s[k]=ziel;glT[k]=0;neu()}};glT[k]=requestAnimationFrame(f)};
/* Bedienung: Taster (halten oder tippen), Hebel, Dinge ziehen */
const bedien=(e,k,art)=>{let t1=0,down=0,drag=0,p0,v0;
 const xy=ev=>{const r=sz.createSVGPoint();r.x=ev.clientX;r.y=ev.clientY;const q=r.matrixTransform(sz.getScreenCTM().inverse());return[q.x,q.y]};
 const druck=()=>{if(s[k]&&!Z.halten)return;if(Z.puls){if(los)return;los=1;if(Z.zurueck&&s.x)Z.zurueck(s,o);const m=s;setTimeout(()=>{if(!noch(m))return;s[k]=1;Z.lauf(s,o,'an');klack();neu();setTimeout(()=>{if(!noch(m))return;s[k]=0;Z.lauf(s,o,'aus');neu();los=0},Z.puls)},s.x===0&&Z.zurueck&&s._z?950:0);s._z=1;return}
  klack();if(Z.halten){s[k]=s[k]?0:1;return neu()}s[k]=1;t1=performance.now();neu()};
 const lass=()=>{if(Z.halten||Z.puls||!s[k])return;const m=s;setTimeout(()=>{if(noch(m)&&!down){s[k]=0;neu()}},Math.max(0,1200-(performance.now()-t1)))};
 const kipp=()=>{klack();s[k]=s[k]?0:1;neu()};
 const tippe=()=>{if(art==='zieh'){if(Z.einzeln)for(const j of Z.einzeln)if(j!==k&&s[j])gleite(j,0,400);gleite(k,s[k]>.5?0:1)}else kipp()};
 e.onpointerdown=ev=>{if(phase!=='schluss'&&phase!=='ende')return;if(wartet)return;AC();down=1;try{e.setPointerCapture(ev.pointerId)}catch(_){}if(art==='taster')druck();else if(art==='zieh'){p0=xy(ev);v0=s[k];drag=0;los=1;cancelAnimationFrame(glT[k])}};
 e.onpointermove=ev=>{if(!down||!Z||art!=='zieh')return;const[a,b]=Z.zieh[k],d=[b[0]-a[0],b[1]-a[1]],p=xy(ev),q=((p[0]-p0[0])*d[0]+(p[1]-p0[1])*d[1])/(d[0]**2+d[1]**2);if(Math.hypot(p[0]-p0[0],p[1]-p0[1])>14)drag=1;if(drag){if(Z.einzeln)for(const j of Z.einzeln)if(j!==k&&s[j])gleite(j,0,400);s[k]=Math.max(0,Math.min(1,v0+q));male()}};
 e.onpointerup=e.onpointercancel=ev=>{if(!down)return;down=0;if(!Z)return;if(art==='zieh')los=0;if(art==='taster')return lass();if(ev.type==='pointercancel'&&art!=='zieh')return;if(drag)gleite(k,B===42?s[k]>.9?1:s[k]:s[k]>.5?1:0,250);else tippe()};
 e.onkeydown=ev=>{if((ev.key==='Enter'||ev.key===' ')&&!ev.repeat&&(phase==='schluss'||phase==='ende')&&!wartet){ev.preventDefault();if(art==='taster'){druck();lass()}else tippe()}}};
const WORT={taster:'Taster',schalter:'Ein-Aus-Schalter',um:'Hebel',zieh:'Ziehen',tipp:'Antippen'};
const HOF=Object.entries({gelb:'#fff0a8',ro:'#ff5a48',ge:'#ffd92e',gr:'#3ddc5a'}).map(([k,f])=>`<radialGradient id="hof_${k}"><stop stop-color="${f}" stop-opacity=".95"/><stop offset=".45" stop-color="${f}" stop-opacity=".5"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient>`).join('');
/* Bühne aufbauen: Kabel, Pfeile, Bild, Tippflächen */
const bauen=nr=>{plan0='';wegAn=[];B=nr;Z=SZENEN[nr];s={n:-1,...Z.start};for(const t of[Z.satz,...Z.schritte.map(q=>q.t),Z.ende])if(STIMME[t])fetch(`audio/${STIMME[t]}.mp3`).catch(()=>{});for(const k in drehA)drehA[k].cancel();drehA={};zielT={};los=0;wartet=0;
 const K=[...(Z.wege||[]).filter(q=>!q.ohne).map(q=>({p:q.p})),...(Z.kabel||[]).map(p=>({p})),...(Z.farben||[])];
 hatSummer=/M752 374/.test(Z.bild);
 sz.innerHTML=`<defs>${HOF}</defs><g id="ks">${K.map(q=>linie(q.p,q.f?q.f[0]:'#20140e',20)).join('')}${K.map(q=>linie(q.p,q.f?q.f[1]:'#1d63bd',12)).join('')}</g><g id="fluss"></g>${Z.bild}<g id="hz"></g>`;
 let h='';const da={},ORT=[...sz.querySelectorAll('[data-bed]')].map(e=>[e.dataset.art,...e.dataset.box.split(',').map(Number)]);
 /* Gibt es mehrere gleiche Bedienteile, gehört die Lage zum Namen: «Taster unten» */
 const lage=(a,x,y)=>{const G=ORT.filter(q=>q[0]===a),sp=i=>Math.max(...G.map(q=>q[i]))-Math.min(...G.map(q=>q[i]));if(G.length<2)return'';const i=sp(1)>=sp(2)?1:2,n=[...new Set(G.map(q=>q[i]))].sort((p,q)=>p-q),j=n.indexOf(i===1?x:y);return' '+(j===0?i===1?'links':'oben':j===n.length-1?i===1?'rechts':'unten':n.length===3?'in der Mitte':'Nummer '+(j+1))};
 sz.querySelectorAll('[data-bed]').forEach(e=>{const k=e.dataset.bed,a=e.dataset.art,[x,y,W,H]=e.dataset.box.split(',').map(Number);const id=k+(da[k]?'_':'');da[k]=1;h+=`<g role="button" tabindex="0" data-k="${k}" data-b="${[x,y,W,H]}" data-a="${a}" aria-label="${WORT[a]+lage(a,x,y)}"${/taster|schalter|um/.test(a)?' aria-pressed="false"':''}><rect x="${x-W/2}" y="${y-H/2}" width="${W}" height="${H}" fill="transparent"/><rect class="ri" x="${x-W/2-6}" y="${y-H/2-6}" width="${W+12}" height="${H+12}" rx="${Math.min(60,H/2.2)}" fill="none" stroke="#fff" stroke-width="13"/><rect class="ri" x="${x-W/2-6}" y="${y-H/2-6}" width="${W+12}" height="${H+12}" rx="${Math.min(60,H/2.2)}" fill="none" stroke="#e8622c" stroke-width="7"/></g>`});
 $('hz').innerHTML=h;sz.querySelectorAll('#hz [data-k]').forEach(e=>bedien(e,e.dataset.k,e.dataset.a));
 $('bg').src=`img/bg_${RAUM(nr)}.webp`;cancelAnimationFrame(bild);bild=requestAnimationFrame(t=>{lT=t;tick(t)})};
/* Tippflächen der Schaltung: das ganze gezeichnete Teil, mindestens 56 px (m = px pro Einheit), bis höchstens zur Mitte zwischen zwei Teilen. Gerechnet wird mit der Lage nach dem Ziehen, darum nach jeder Bewegung neu */
let mass=1;const flaechen=(m=mass)=>{mass=m;const min=56/m,E=[...sz.querySelectorAll('#hz [data-b]')],Q=E.map(e=>{const z=Z.zieh&&Z.zieh[e.dataset.k],[dx,dy]=z?[0,1].map(i=>z[0][i]+(z[1][i]-z[0][i])*s[e.dataset.k]):[0,0],[x0,y0,W,H]=e.dataset.b.split(',').map(Number),x=x0+dx,y=y0+dy,f=/taster|schalter/.test(e.dataset.a)?[1.8,1.25]:[1.15,1.15];if(W<H)f.reverse();
  const box=(w,h)=>[x-w/2,y-h/2,x+w/2,y+h/2];return{d:[dx,dy],o:box(W,H),b:box(Math.max(min,W*f[0]),Math.max(min,H*f[1]))}});
 Q.forEach((p,i)=>Q.slice(i+1).forEach(q=>{if(p.b[0]>=q.b[2]||q.b[0]>=p.b[2]||p.b[1]>=q.b[3]||q.b[1]>=p.b[3])return;
  const luecke=a=>Math.max(q.o[a]-p.o[a+2],p.o[a]-q.o[a+2]),a=luecke(0)>luecke(1)?0:1,[v,n]=p.o[a]<q.o[a]?[p,q]:[q,p],mitte=(v.o[a+2]+n.o[a])/2;v.b[a+2]=Math.min(v.b[a+2],mitte);n.b[a]=Math.max(n.b[a],mitte)}));
 E.forEach((e,i)=>{const[x,y,X,Y]=Q[i].b,[dx,dy]=Q[i].d,r=e.firstElementChild;for(const[k,v]of Object.entries({x:x-dx,y:y-dy,width:X-x,height:Y-y}))r.setAttribute(k,v)})};
/* Anordnung: hochkant Text oben, Bild in der Mitte, Knöpfe unten. Quer: links Text, Waschbär und Knöpfe, rechts das Bild */
const anordnen=()=>{if(!Z)return;const W=innerWidth,H=innerHeight,quer=W>H,vor=phase==='still'||phase==='halb',V=vor||Z.flach?700:1140,t=$('bT').style,k=$('bK').style,r=$('bR').style;
 sz.setAttribute('viewBox',`0 0 1400 ${V}`);sz.classList.toggle('vor',vor);$('ks').style.display=vor?'none':'';
 $('hz').style.display=vor?'none':'';sz.setAttribute('aria-label',NAME(B));br.classList.toggle('hell',phase==='ende');
 $('bR').style.display=vor?'':'none';$('bG').style.display=phase==='schluss'?'none':'';$('bG').textContent=phase==='ende'?'Zurück in den Raum':STARTTEXT[phase]||'';$('bP').style.display=vor?'none':'';
 let x,y,w,h;if(quer){const L=Math.max(250,W*.27);x=L+20;w=W-x-14;h=H-24;y=12;t.left='16px';t.top='92px';t.width=L-10+'px';t.right='auto';k.left='16px';k.width=L-10+'px';k.right='auto';k.bottom='18px';r.left=L*.1+'px';r.height=Math.min(H*.42,L*1.05)+'px';r.bottom=k.bottom='18px';if(vor)k.bottom=`calc(18px + ${r.height})`}
 else{t.left='92px';t.right='14px';t.width='auto';t.top='14px';const o=Math.max(110,H*.115);x=8;w=W-16;y=o+10;h=H-y-(vor?H*.3:H*.12);k.right='18px';k.left=vor?'42%':'18px';k.width='auto';k.bottom=vor?H*.1+'px':'16px';r.left='18px';r.bottom='10px';r.height=H*.29+'px'}
 $('bK').style.flexDirection=!quer&&!vor?'row-reverse':'column';$('bG').style.flex=$('bP').style.flex=!quer&&!vor?'1':'';
 const m=Math.min(w/1400,h/V);flaechen(m);sz.style.width=1400*m+'px';sz.style.height=V*m+'px';sz.style.left=x+(w-1400*m)/2+'px';sz.style.top=y+(h-V*m)/2+'px';if(br.style.display==='block')STROM.fokus(br)};
const szene=p=>{phase=p;$('sz').querySelectorAll('.aus').forEach(e=>e.classList.remove('aus'));
 if(p==='still'||p==='halb'){$('bT').firstChild.textContent=p==='still'?Z.satz:'Der Bauplan wartet auf dich.';o.wb('');male0()}
 anordnen();if(p==='schluss'){s.n=-1;weiter()}};
/* Vor dem Bauen: nur das Ding, ohne Teile und ohne Waschbär auf der Bühne */
const male0=()=>{const p=phase;phase='still';male();phase=p;o.wb('')};
const rein=async nr=>{if(busy)return;busy=true;hide();$('kb').style.display='none';S.k=KR.findIndex(k=>k.nr.includes(nr));const[,mx,my]=DING(nr),k=3.1;for(const i of['bk','bn','toE'])$(i).style.display='none';w.style.transform=`translate(${745-mx*k}px,${1000-my*k}px) scale(${k})`;tone(300,.35,'triangle',.08,520);
 await sleep(480);try{bauen(nr);br.style.pointerEvents='';br.style.display='block';szene(fertig(nr)?'schluss':TH().h[nr]||S.p[nr]?'halb':'still');br.animate([{opacity:0},{opacity:1}],{duration:380});bew($('bR'),[{transform:'translateX(-120%)'},{transform:'none'}],{duration:600,delay:200,fill:'backwards',easing:'cubic-bezier(.3,1.3,.6,1)'});if(phase!=='schluss')sag(satz());await sleep(400)}finally{busy=false}};
const ruhe=()=>{schweig();plan0='';laerm(0);stumm();clearInterval(windT);windT=0;cancelAnimationFrame(bild);for(const k in drehA)drehA[k].cancel();drehA={};Z=null;B=0;phase=''};
/* Beim Ausblenden nimmt die Brücke keine Berührung mehr an, sonst startet ein zweites Antippen einen Bauplan ohne Station */
const raus=()=>{const nr=B;if(!nr)return;ruhe();sperre=performance.now()+450;br.style.pointerEvents='none';br.animate([{opacity:1},{opacity:0}],{duration:380}).onfinish=()=>{if(!Z){br.style.display='none';STROM.fokus($('kb'))}};go(RAUM(nr));if(full(room)&&!auf(room))setTimeout(klack,500)};
$('bB').onclick=()=>{if(!busy)raus()};
/* Der Bauplan rollt über das ganze Bild: S.st setzt app.js */
const rolle=async auf=>{const H=innerHeight,a=$('app');noise(1,2400,.16,k=>Math.sin(Math.PI*k)*(.4+.6*Math.random()));$('r1').style.cssText='display:block;top:-8px';$('r2').style.display='block';
 const q={duration:900,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'},K=auf?[0,H]:[H,0],x=bew(a,K.map(h=>({clipPath:`inset(0 0 ${H-h}px 0)`})),q),y=bew($('r2'),K.map(h=>({top:Math.max(0,h-28)+'px'})),q);
 await Promise.race([y.finished,sleep(1300)]);if(!auf)STROM.zu();x.cancel();y.cancel();$('r1').style.display=$('r2').style.display='none'};
/* ruhe() beendet die Szene, damit keine verspäteten Rückrufe Wind oder Summer hinter dem Bauplan neu starten. B bleibt für den Rückweg */
const plan=async()=>{if(busy||!B)return;busy=true;try{AC();klack();TH().h[B]=1;const nr=B;ruhe();B=nr;STROM.vor(B);await rolle(1)}finally{busy=false}};
$('bP').onclick=plan;$('bG').onclick=()=>{if(busy)return;if(phase==='ende')return raus();plan()};
/* ---- Finale ---- */
let run=0;const P=['seil','greif','hat','achsel','ohren','renn','bow'];
const pose=(n,x,y=1290)=>{P.forEach(p=>$('p_'+p).style.display=p==n?'block':'none');if(n){$('p_'+n).style.left=x+'px';$('p_'+n).style.top=y+'px'}};
/* Ohne Bewegung bleibt das Endbild so lange stehen, wie die Bewegung gedauert hätte */
const an=(id,kf,ms,o={})=>{const a=bew($(id),kf,{duration:ms,fill:'forwards',easing:'ease-in-out',...o});return Promise.all([a.finished.catch(()=>{}),RUHIG()&&sleep(ms*(o.iterations||1))])};
const cue=t=>new Promise(r=>{$('ct').textContent=t;$('cl').className='lv da';const c=$('cue');c.style.display='flex';STROM.fokus(c);c.onclick=()=>{c.onclick=null;klack();$('cl').className='lv on';setTimeout(()=>c.style.display='none',420);r()}});
let al;const alarm=on=>{clearInterval(al);$('red').getAnimations().forEach(a=>a.cancel());if(on){beep();al=setInterval(beep,420);$('red').animate(RUHIG()?[{opacity:.4},{opacity:.4}]:[{opacity:.15},{opacity:.62},{opacity:.15}],{duration:840,iterations:Infinity})}};
const hopp=(id,n=2,h=26)=>an(id,[{translate:'0 0'},{translate:`0 -${h}px`},{translate:'0 0'}],280,{iterations:n,fill:'none'});
/* Intro und Outro: der Waschbär gross im Bild. n = -1: er schläft und wartet auf das Antippen, erst danach darf das iPad Ton abspielen.
   Die Übersicht dahinter ist so lange nicht bedienbar */
let R1=null,rN=-1;
const zeigRede=()=>{const q=R1[rN],outro=R1===REDEN.outro,ende=rN===R1.length-1,W=$('rW'),b=W.firstChild;$('rede').className=(outro?'outro ':'')+(q?'':'schlaf');
 b.src=`img/${q?q[0]:'sleep'}.webp`;W.setAttribute('aria-label',q?'Waschbär':'Waschbär wecken');W.disabled=!!q&&ende;
 $('rT').firstChild.textContent=q?q[1]:'';$('rG').textContent=!ende?'Weiter':outro?'Weiterspielen':'Ja, ich helfe!';$('rN').style.display=outro&&ende?'':'none';
 if(q){bew(b,[{transform:'none'},{transform:'translateY(-5%)'},{transform:'none'}],{duration:320});sag(q[1])};STROM.fokus($('rede'))};
const rede=n=>{R1=REDEN[n];rN=n==='intro'?-1:0;hide();$('fit').inert=true;$('toE').style.display='none';$('rede').style.display='flex';for(const q of R1)new Image().src=`img/${q[0]}.webp`;zeigRede();
 if(rN===0)bew($('rW'),[{transform:'translateY(120%)'},{transform:'none'}],{duration:700,easing:'cubic-bezier(.3,1.3,.6,1)'})};
const redeZu=()=>{if(!R1)return;schweig();R1=null;$('rede').style.display='none';$('fit').inert=false};
let rZeit=0;const redeWeiter=()=>{if(!R1||performance.now()<rZeit)return;rZeit=performance.now()+400;AC();
 if(rN<R1.length-1){if(rN<0)tone(420,.22,'triangle',.15,840);else klack();rN++;return zeigRede()}
 klack();if(R1===REDEN.outro)return leave();TH().i=1;redeZu();sperre=performance.now()+400;go(null)};
$('rG').onclick=$('rW').onclick=redeWeiter;$('rN').onclick=()=>show();$('rT').onclick=()=>R1&&rN>=0&&sag(R1[rN][1]);
/* Schläft er noch, weckt ihn ein Tipp irgendwo aufs Bild */
$('rede').onclick=e=>{if(rN<0&&e.target===$('rede'))redeWeiter()};
const show=async()=>{redeZu();const me=++run,ok=()=>me===run;const W=async p=>{await p;if(me!==run)throw 0};
 try{busy=true;hide();$('kb').style.display='none';$('l_v').classList.add('on');klack();
 fin.getAnimations({subtree:true}).forEach(a=>a.id||a instanceof CSSAnimation||a.cancel());alarm(false);
 fin.classList.remove('auf');pose();$('cue').style.display='none';$('dk').style.opacity=.55;$('cone').style.opacity=0;$('rope').style.display='none';$('saal').style.filter='';$('dia').style.display='';
 if(fin.style.display!='block'){$('toE').style.display=$('bn').style.display=$('bk').style.display='none';w.style.transform='translate(-1118px,-1700px) scale(2.5)';await W(sleep(650));fin.style.display='block';$('finx').style.display='block';fin.animate([{opacity:0},{opacity:1}],{duration:500})}
 await W(sleep(500));gong();await W(sleep(900));gong();await W(sleep(1100));fin.classList.add('auf');noise(2.2,900,.12,k=>Math.sin(Math.PI*k));await W(sleep(2600));
 await W(cue('Licht'));$('cone').style.opacity=1;$('dk').style.opacity=.25;tone(500,.2,'triangle',.1,900);await W(sleep(1000));
 await W(cue('Kulisse'));noise(1.4,300,.25,k=>.6);await W(an('mond',[{transform:'none'},{transform:'translateY(620px)'},{transform:'translateY(590px)'}],1500));await W(sleep(400));
 await W(cue('Wind'));wind(4);
 boen(fin,16,1491,1);
 pose('seil',230,1290);const o={left:230+$('p_seil').offsetWidth*.79};$('rope').style.cssText+=`;display:block;left:${o.left}px;height:1330px`;
 const sw=[{t:-1500,r:0},{t:-900,r:5},{t:-400,r:-4},{t:0,r:0}];
 bew($('rope'),sw.map(s=>({transform:`translateY(${s.t}px) rotate(${s.r*.4}deg)`})),{duration:3000,easing:'ease-out'});await W(an('p_seil',sw.map(s=>({transform:`translateY(${s.t}px) rotate(${s.r*.4}deg)`})),3000,{easing:'ease-out',fill:'none'}));
 await W(sleep(300));an('rope',[{transform:'none'},{transform:'translateY(-1500px)'}],900);
 pose('greif',60);for(let i=0;i<4;i++){tone(130,.05,'sine',.2);$('p_greif').style.left=60+i*32+'px';await W(hopp('p_greif',1,14))}await W(sleep(500));
 await W(an('dome',[{transform:'none'},{transform:'translateY(-230px)'},{transform:'translate(330px,-120px)'},{transform:'translate(330px,350px)'}],1500));tone(1500,.3,'sine',.08);await W(sleep(300));
 $('dia').style.display='none';pose('hat',130);alarm(true);await W(hopp('p_hat',2));await W(sleep(500));
 pose('ohren',160);await W(sleep(1500));
 pose('greif',156);$('dia').style.display='';await W(sleep(1300));
 pose('achsel',160);await W(hopp('p_achsel',1,12));await W(sleep(2300));
 $('dia').style.display='none';pose('hat',130);await W(sleep(700));
 pose('renn',180);for(let i=0;i<7;i++)tone(170,.05,'sine',.2,120,i*.17);await W(an('p_renn',[{transform:'none'},{transform:'translate(300px,-40px)'},{transform:'translate(700px,10px)'},/* Endbild ohne Bewegung: noch sichtbar auf der Flucht */...RUHIG()?[]:[{transform:'translate(1400px,-20px)'}]],1300,{easing:'ease-in',fill:'none'}));
 pose();await W(sleep(1500));alarm(false);await W(sleep(700));
 await W(cue('Ton'));clap(5.5);$('dk').style.opacity=0;$('saal').style.filter='brightness(1.45)';bew($('saal'),[{transform:'none'},{transform:'translateY(-9px)'},{transform:'none'}],{duration:300,iterations:17});
 await W(sleep(900));pose('bow',500,1330);await W(an('p_bow',[{transform:'translateX(-1000px)'},{transform:'none'}],900,{fill:'none'}));
 for(let i=0;i<2;i++){await W(an('p_bow',[{transform:'none'},{transform:'rotate(13deg)'},{transform:'none'}],1100,{fill:'none'}))}
 await W(sleep(900));$('cone').style.opacity=0;an('mond',[{transform:'translateY(590px)'},{transform:'none'}],1500);fin.classList.remove('auf');await W(sleep(2500));pose();busy=false;rede('outro')}catch(e){if(e!==0)throw e}};
const leave=()=>{redeZu();run++;alarm(false);stumm();fin.style.display='none';$('finx').style.display='none';busy=false;go(null)};
$('finx').onclick=leave;$('bk').onclick=()=>{if(!busy&&performance.now()>sperre)go(null)};$('toE').onclick=()=>STROM.eltern();
const fit=()=>{const W=innerWidth,H=innerHeight,k=Math.min(W/1491,H/2000);wx=(W/k-1491)/2;for(const i of['fit','fit2']){const e=$(i).style;e.width=1491*k+'px';e.height=2000*k+'px';e.left=(W-1491*k)/2+'px';e.top=(H-2000*k)/2+'px'}st.style.transform=fin.style.transform=`scale(${k})`;anordnen()};
addEventListener('resize',()=>{const r=w.style.transition;w.style.transition='none';fit();if(!B&&!busy&&!R1&&fin.style.display!=='block')go(room);w.style.transition=r});fit();
return{lies,schweig,da(){if(busy&&B)return;redeZu();run++;alarm(false);stumm();fin.style.display='none';if(B)ruhe();br.style.display='none';busy=false;go(null);if(!TH().i)rede('intro')},
 /* Beim Neuladen mitten in einer Station: Brücke hinter dem Bauplan bereitlegen */
 hinter(nr){room=RAUM(nr);bauen(nr);br.style.pointerEvents='';br.style.display='block';szene('halb');go(room);$('kb').style.display='none';for(const i of['bk','bn'])$(i).style.display='none'},
 async zurueck(nr,f){busy=true;try{bauen(nr);br.style.pointerEvents='';br.style.display='block';szene('halb');await rolle(0)}finally{busy=false}if(B!==nr)return;if(f)szene('schluss');else sag(satz())}}})();
STROM.start();
