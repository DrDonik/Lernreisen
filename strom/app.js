/* Stromreise: Zeichnung, Simulation und Ablauf. Inhalte stehen in stations.js. */
{
const $=i=>document.getElementById(i), still=matchMedia('(prefers-reduced-motion:reduce)');
/* ---------- Zeichnung der Teile ---------- */
const R=' ABCDEFG';
const ln=(a,b,c,d,s,w)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
const badge=(x,y,n,f)=>`<circle cx="${x}" cy="${y}" r="13" fill="${f}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+5.5}" fill="#fff" font-size="16" font-weight="700" text-anchor="middle">${n}</text>`;
const snap=(x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="#fff"/>`;
function wire(p){const[a,b,c,d]=p.w.map(v=>v*100);let s='',o='',w='';
 for(let i=0;i<p.k;i++){const x=c>a?a+i*100:a,y=d>b?b+i*100:b;s+=`<circle cx="${x}" cy="${y+5}" r="27" fill="#1c1238" opacity=".22"/>`;o+=`<circle cx="${x}" cy="${y}" r="27" fill="#1d63bd"/>`;w+=snap(x,y)}
 const h=c>a?50:0,v=d>b?50:0;
 return s+ln(a,b,c,d,'#1d63bd',38)+o+(p.k>1?ln(a,b,c,d,'#fff',9):'')+w+(p.k>1?badge(a+h,b+v,p.k,'#1d63bd'):`<circle cx="${a}" cy="${b}" r="21" fill="none" stroke="#8fc0ff" stroke-width="4"/>`)}
/* Kabel: Bogen mit einer Hülse und einem Steckring an jedem Ende */
const KF={rot:['#d8232a','#8e1319'],schwarz:['#3a3844','#17131f']};
function kabel(p,P=p.p){const Z=kurve(P),[f,g]=KF[p.kab],d='M'+Z.map(q=>q.join(' ')).join('L'),end=(a,b)=>{const w=Math.atan2(b[1]-a[1],b[0]-a[0])*57.3;return`<g transform="translate(${a}) rotate(${w})"><rect x="14" y="-12" width="44" height="24" rx="8" fill="${f}" stroke="${g}" stroke-width="3"/><circle r="25" fill="${f}" stroke="${g}" stroke-width="4"/><circle r="11" fill="#fff"/></g>`};
 return`<path d="${d}" transform="translate(0 6)" fill="none" stroke="#1c1238" stroke-width="13" opacity=".2" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${g}" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>${end(Z[0],Z[2])}${end(Z.at(-1),Z.at(-3))}`}
const D={
relais:()=>`<rect x="358" y="263" width="284" height="284" rx="26" fill="#1c1238" opacity=".2"/><rect x="358" y="258" width="284" height="284" rx="26" fill="#d8232a" stroke="#fff" stroke-width="4"/>
 ${ln(400,300,400,500,'#fff',8)}${ln(500,300,500,500,'#fff',8)}${ln(500,400,545,400,'#fff',8)}${ln(600,300,600,356,'#fff',8)}${ln(600,500,600,444,'#fff',8)}
 <rect class="coil" x="368" y="352" width="64" height="96" rx="8" fill="#7d1015" stroke="#fff" stroke-width="5"/>${[368,384,400,416,432].map(y=>ln(376,y+4,424,y-4,'#f0a35c',7)).join('')}
 <line class="lever" x1="545" y1="400" x2="600" y2="362" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="545" cy="400" r="10" fill="#d8232a" stroke="#fff" stroke-width="5"/><circle cx="600" cy="356" r="8" fill="#fff"/><circle cx="600" cy="444" r="8" fill="#fff"/>
 ${[4,5,6].map(c=>snap(c*100,300)+snap(c*100,500)).join('')}${badge(550,492,61,'#d8232a')}`,
batt:()=>`<rect x="34" y="261" width="222" height="288" rx="22" fill="#1c1238" opacity=".2"/><rect x="34" y="256" width="222" height="288" rx="22" fill="#e3e2e6" stroke="#fff" stroke-width="4"/>
 ${[52,104].map((x,i)=>`<g ${i?`transform="rotate(180 ${x+22} 400)"`:''}><rect x="${x+14}" y="284" width="16" height="12" rx="3" fill="#8d8a96"/><rect x="${x}" y="294" width="44" height="222" rx="7" fill="#2b2a35"/><rect x="${x}" y="294" width="44" height="62" rx="7" fill="#e2a13a"/><rect x="${x+6}" y="300" width="7" height="208" fill="#fff" opacity=".22"/></g>`).join('')}
 ${ln(200,300,200,362,'#d8232a',8)}${ln(184,362,216,362,'#d8232a',8)}${ln(168,386,232,386,'#d8232a',8)}${ln(184,410,216,410,'#d8232a',8)}${ln(168,434,232,434,'#d8232a',8)}${ln(200,434,200,500,'#d8232a',8)}
 ${ln(222,345,240,345,'#2a2140',6)}${ln(222,462,240,462,'#2a2140',6)}${ln(231,453,231,471,'#2a2140',6)}${snap(200,300)}${snap(200,500)}`,
summer:()=>`<rect x="656" y="261" width="88" height="288" rx="42" fill="#1c1238" opacity=".2"/><rect x="656" y="256" width="88" height="288" rx="42" fill="#e3e2e6" stroke="#fff" stroke-width="4"/>
 ${ln(700,300,700,500,'#d8232a',8)}<circle cx="700" cy="400" r="36" fill="#2b2a35"/><circle cx="700" cy="400" r="25" fill="#45434f"/><circle cx="700" cy="400" r="8" fill="#111"/>${ln(717,466,735,466,'#d8232a',6)}${ln(726,457,726,475,'#d8232a',6)}${snap(700,300)}${snap(700,500)}`,
reed:()=>`<rect x="558" y="657" width="284" height="96" rx="44" fill="#1c1238" opacity=".2"/><rect x="558" y="652" width="284" height="96" rx="44" fill="#d8232a" stroke="#fff" stroke-width="4"/>
 ${ln(600,700,650,700,'#fff',8)}${ln(750,700,800,700,'#fff',8)}<rect x="640" y="672" width="120" height="56" rx="28" fill="#8e1319" stroke="#fff" stroke-width="5"/>
 <line class="ra" x1="650" y1="700" x2="712" y2="686" stroke="#fff" stroke-width="8" stroke-linecap="round"/><line class="rb" x1="750" y1="700" x2="688" y2="714" stroke="#fff" stroke-width="8" stroke-linecap="round"/>${snap(600,700)}${snap(800,700)}`,
taster:()=>`<rect x="154" y="257" width="292" height="96" rx="44" fill="#1c1238" opacity=".25"/><rect x="154" y="252" width="292" height="96" rx="44" fill="#1f9d3c" stroke="#fff" stroke-width="4"/>
 ${ln(200,300,262,300,'#fff',8)}${ln(338,300,400,300,'#fff',8)}<circle cx="262" cy="300" r="9" fill="#fff"/><circle cx="338" cy="300" r="9" fill="#fff"/>
 <g class="cap"><rect x="250" y="272" width="100" height="11" rx="5" fill="#fff"/><rect x="274" y="246" width="52" height="30" rx="10" fill="#0d5c20" stroke="#fff" stroke-width="4"/></g>${snap(200,300)}${snap(400,300)}`,
spule:()=>`<rect x="154" y="257" width="292" height="96" rx="44" fill="#1c1238" opacity=".22"/><rect x="154" y="252" width="292" height="96" rx="44" fill="#1d63bd" stroke="#fff" stroke-width="4"/>
 <rect class="coil" data-off="#164c93" x="232" y="266" width="136" height="68" rx="14" fill="#164c93"/>${ln(200,300,240,300,'#fff',8)}${ln(360,300,400,300,'#fff',8)}<path d="M240 300a20 24 0 0 1 40 0a20 24 0 0 1 40 0a20 24 0 0 1 40 0" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>${snap(200,300)}${snap(400,300)}`,
kern:()=>`<rect x="400" y="291" width="164" height="28" rx="5" fill="#1c1238" opacity=".25"/><rect x="400" y="286" width="164" height="28" rx="5" fill="#b9bcc6" stroke="#fff" stroke-width="3"/><rect x="406" y="290" width="152" height="7" rx="3" fill="#fff" opacity=".6"/>
 <g class="field" display="none" fill="none" stroke="#e8622c" stroke-width="6" stroke-linecap="round"><path d="M578 276q14 24 0 48M596 264q22 36 0 72"/></g>`,
lamp:()=>`<rect x="154" y="261" width="292" height="88" rx="42" fill="#1c1238" opacity=".2"/><rect x="154" y="256" width="292" height="88" rx="42" fill="#e3e2e6" stroke="#fff" stroke-width="4"/>
 ${ln(200,300,400,300,'#d8232a',8)}<circle class="halo" cx="300" cy="300" r="66" fill="#ffd92e" opacity="0"/><circle class="bulb" cx="300" cy="300" r="35" fill="#fff" stroke="#d8232a" stroke-width="7"/>${ln(277,277,323,323,'#d8232a',7)}${ln(323,277,277,323,'#d8232a',7)}${snap(200,300)}${snap(400,300)}`,
schalter:()=>`<rect x="154" y="257" width="292" height="96" rx="44" fill="#1c1238" opacity=".25"/><rect x="154" y="252" width="292" height="96" rx="44" fill="#1f9d3c" stroke="#fff" stroke-width="4"/>
 ${ln(200,300,262,300,'#fff',8)}${ln(338,300,400,300,'#fff',8)}<line class="sl" x1="262" y1="300" x2="330" y2="264" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="262" cy="300" r="10" fill="#1f9d3c" stroke="#fff" stroke-width="5"/><circle cx="338" cy="300" r="9" fill="#fff"/><text x="238" y="336" font-size="19" font-weight="700" fill="#fff" text-anchor="middle">AUS</text><text x="362" y="336" font-size="19" font-weight="700" fill="#fff" text-anchor="middle">EIN</text>${snap(200,300)}${snap(400,300)}`,
motor:()=>`<rect x="656" y="261" width="88" height="288" rx="42" fill="#1c1238" opacity=".2"/><rect x="656" y="256" width="88" height="288" rx="42" fill="#e3e2e6" stroke="#fff" stroke-width="4"/>
 ${ln(700,300,700,500,'#d8232a',8)}<rect x="676" y="349" width="48" height="102" rx="6" fill="#e3e2e6" stroke="#d8232a" stroke-width="7"/><circle cx="700" cy="400" r="39" fill="#b9bcc6" stroke="#d8232a" stroke-width="7"/><g class="achse"><path d="M700 370L712 392H688z" fill="#2a2140"/><path d="M700 388v34" stroke="#2a2140" stroke-width="9" stroke-linecap="round"/></g>${ln(717,470,735,470,'#d8232a',6)}${ln(726,461,726,479,'#d8232a',6)}${snap(700,300)}${snap(700,500)}`,
prop:()=>`<g class="prop"><circle r="124" fill="none" stroke="#a8161c" stroke-width="13" opacity=".25" transform="translate(0 7)"/>${[20,140,260].map(q=>`<path transform="rotate(${q})" d="M-13-20L-24-118H24L13-20z" fill="#e8322c" opacity=".88"/>`).join('')}<circle r="124" fill="none" stroke="#e8322c" stroke-width="12"/><circle r="27" fill="#c4202a"/><circle r="9" fill="#fff" opacity=".7"/></g>`,
um:()=>{const f='M158 296L262 182Q256 158 300 158T344 200V400Q344 442 300 442T262 418L158 312Q150 304 158 296z';return`<path d="${f}" fill="#1c1238" opacity=".22" transform="translate(0 6)"/><path d="${f}" fill="#1f9d3c" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
 ${ln(200,300,255,300,'#fff',8)}${ln(300,200,300,262,'#fff',8)}${ln(300,400,300,338,'#fff',8)}<circle cx="300" cy="262" r="9" fill="#fff"/><circle cx="300" cy="338" r="9" fill="#fff"/><line class="ul" x1="255" y1="300" x2="293" y2="268" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="255" cy="300" r="10" fill="#1f9d3c" stroke="#fff" stroke-width="5"/>${snap(200,300)}${snap(300,200)}${snap(300,400)}`}};
/* Gegenstände auf dem Tisch, um 0,0 gezeichnet: Breite, Höhe, Bild */
const stab=(w,h)=>`<rect x="${-w/2}" y="${-h/2+5}" width="${w}" height="${h}" rx="8" fill="#1c1238" opacity=".22"/><rect x="${-w/2}" y="${-h/2}" width="${w/2}" height="${h}" fill="#4d4b57"/><rect y="${-h/2}" width="${w/2}" height="${h}" fill="#d8232a"/><g font-size="40" font-weight="700" fill="#fff" text-anchor="middle"><text x="${-w/2+34}" y="14">S</text><text x="${w/2-34}" y="14">N</text></g>`;
const G={magnet:[270,64,stab(260,64)],
 klammer:[150,64,'<g fill="none" stroke-linecap="round"><path d="M50-12H-42a17 17 0 0 0 0 38H56a26 26 0 0 0 0-52H-24" stroke="#1c1238" stroke-width="9" opacity=".2" transform="translate(0 5)"/><path d="M50-12H-42a17 17 0 0 0 0 38H56a26 26 0 0 0 0-52H-24" stroke="#5a5a68" stroke-width="9"/></g>'],
 stift:[190,40,'<rect x="-92" y="-12" width="140" height="34" rx="4" fill="#1c1238" opacity=".18"/><rect x="-92" y="-17" width="140" height="34" rx="4" fill="#2f7fd0"/><path d="M-92-6H48M-92 6H48" stroke="#1d5da0" stroke-width="3"/><path d="M48-17L92 0 48 17z" fill="#edc48f"/><path d="M76-6L92 0 76 6z" fill="#2f7fd0"/>'],
 muenze:[110,110,'<circle cy="5" r="50" fill="#1c1238" opacity=".2"/><circle r="50" fill="#c9ccd6" stroke="#9a9dab" stroke-width="5"/><circle r="39" fill="none" stroke="#9a9dab" stroke-width="3" stroke-dasharray="2 7"/><text y="16" font-size="46" font-weight="700" fill="#6b6e7c" text-anchor="middle">20</text>'],
 eisen:[180,36,'<rect x="-86" y="-10" width="172" height="30" rx="5" fill="#1c1238" opacity=".2"/><rect x="-86" y="-15" width="172" height="30" rx="5" fill="#8d90a0" stroke="#6b6e7c" stroke-width="3"/><rect x="-80" y="-10" width="160" height="7" rx="3" fill="#fff" opacity=".5"/>'],
 nagel:[190,44,'<path d="M-84-20v40" stroke="#6b6e7c" stroke-width="12" stroke-linecap="round"/><path d="M-84-8H60L92 0 60 8H-84z" fill="#8d90a0"/>'],
 folie:[150,90,'<path d="M-70-30L-20-42 30-32 72-38 64 4 70 36 18 42-34 34-72 40-62 2z" fill="#d5d9e3" stroke="#a9aebd" stroke-width="4" stroke-linejoin="round"/><path d="M-70-30L-10 6 72-38M-10 6L18 42M-10 6l-62 34M30-32L64 4" stroke="#fff" stroke-width="4" fill="none"/>'],
 ente:[150,120,'<ellipse cy="26" rx="68" ry="36" fill="#ffc400"/><path d="M-66 18l-14-30 34 14z" fill="#ffc400"/><circle cx="34" cy="-22" r="33" fill="#ffc400"/><path d="M62-26l28 8-28 10z" fill="#e8622c"/><circle cx="42" cy="-32" r="6" fill="#2a2140"/><path d="M-30 20q20 24 44 2" stroke="#d99a00" stroke-width="6" fill="none" stroke-linecap="round"/>'],
 kompass:[350,350,'<circle cy="8" r="170" fill="#1c1238" opacity=".22"/><circle r="170" fill="#2b2a35" stroke="#c9ccd6" stroke-width="14"/><g font-size="40" font-weight="700" fill="#fff" text-anchor="middle"><text y="-112">N</text><text y="142">S</text><text x="126" y="14">O</text><text x="-126" y="14">W</text></g><g class="nadel"><path d="M-17 0L0-104 17 0z" fill="#e8322c"/><path d="M-17 0L0 104 17 0z" fill="#f1eef5"/></g><circle r="11" fill="#c9ccd6"/>']};
Object.assign(G,{
 loeffel:[160,56,'<path d="M-76 5H20" stroke="#1c1238" stroke-width="14" opacity=".2" stroke-linecap="round"/><path d="M-74 0H20" stroke="#9a9dab" stroke-width="13" stroke-linecap="round"/><ellipse cx="44" rx="34" ry="24" fill="#c9ccd6" stroke="#8d90a0" stroke-width="4"/><ellipse cx="42" cy="-3" rx="20" ry="12" fill="#fff" opacity=".6"/>'],
 holz:[150,70,'<rect x="-72" y="-26" width="144" height="60" rx="8" fill="#1c1238" opacity=".2"/><rect x="-72" y="-31" width="144" height="60" rx="8" fill="#c98f52" stroke="#9c6630" stroke-width="4"/><path d="M-62-14q40 9 70 0t56 2M-62 4q30-9 62 0t62-2M-62 18q50 7 124-1" fill="none" stroke="#9c6630" stroke-width="4" stroke-linecap="round"/>'],
 glas:[110,120,'<path d="M-46-52L-36 54H36L46-52z" fill="#dff2fb" fill-opacity=".75" stroke="#8fb7cc" stroke-width="6" stroke-linejoin="round"/><path d="M-28-40l4 60" stroke="#fff" stroke-width="7" stroke-linecap="round"/>']});
/* Farben der Lämpchen: aus, an */
const COL={rot:['#ffd0cb','#ff4a3d'],gelb:['#fff1b8','#ffd92e'],gruen:['#cdf0d3','#3ddc5a']};
/* Grundstellung (erster Kontakt), Name, Nummer, zweiter Kontakt, Rahmen relativ zum ersten Kontakt */
const B={spule:[200,300,'Spule',63,[2,0],[-50,-56,300,112]],kern:[400,300,'Eisenkern',0,[1,0],[-12,-34,190,68]],relais:[400,300,'Relais',61,[2,2],[-45,-45,290,290]],batt:[200,300,'Batteriefach',19,[0,2],[-170,-45,230,290]],summer:[700,300,'Summer',10,[0,2],[-55,-45,110,290]],
 reed:[600,700,'Magnetschalter',12,[2,0],[-50,-56,300,112]],taster:[200,300,'Taster',15,[2,0],[-50,-62,300,120]],lamp:[200,300,'Lämpchen',18,[2,0],[-50,-68,300,136]],schalter:[200,300,'Ein-Aus-Schalter',14,[2,0],[-50,-56,300,112]],prop:[0,0,'Luftschraube',0,[0,0],[-135,-135,270,270]],motor:[700,300,'Motor',24,[0,2],[-55,-45,110,290]],um:[200,300,'Umschalter',64,[1,-1],[-50,-150,200,300]]};
const turn=(r,x,y)=>r===90?[-y,x]:r===180?[-x,-y]:r===270?[y,-x]:[x,y];
const place=(p,[x,y,w,h])=>{const[a,b]=turn(p.rot,x,y),[c,d]=turn(p.rot,x+w,y+h);return[p.x+Math.min(a,c),p.y+Math.min(b,d),Math.abs(c-a),Math.abs(d-b)]};
const at=(x,y)=>R[y]+x;
/* Versatz der Platte, auf der ein Feld liegt */
const auf=(st,x,y)=>(st.platten||[]).find(q=>x>q.x&&x<=q.x+q.c&&y>q.y&&y<=q.y+q.r)||{x:0,y:0};
for(const st of ST)for(const p of st.parts){
 if(p.kab){const P=kurve(p.p),X=P.map(q=>q[0]),Y=P.map(q=>q[1]),x=Math.min(...X)-34,y=Math.min(...Y)-34;p.n=(p.kab==='rot'?'Rotes':'Schwarzes')+' Kabel';p.b=[x,y,Math.max(...X)+34-x,Math.max(...Y)+34-y];const e=P[Math.floor(P.length/2)];p.h=[e[0]-55,e[1]-55,110,110];continue}
 const o=p.g?0:auf(st,p.w?p.w[0]:p.x/100,p.w?p.w[1]:p.y/100),at=(x,y)=>R[y-o.y]+(x-o.x);if(o.n)p.pl=o.n;
 if(p.g){const[w,h]=G[p.g];p.b=[p.x-w/2-14,p.y-h/2-14,w+28,h+28]}
 else if(p.w){const[a,b,c,d]=p.w,k=Math.max(c-a,d-b)+1;p.k=k;p.n=k+'er-Leiste';p.at=k>1?`${at(a,b)} bis ${at(c,d)}`:at(a,b);p.b=[a*100-45,b*100-45,(c-a)*100+90,(d-b)*100+90]}
 else{const[,,n,nr,e,q]=B[p.t],x=p.x/100,y=p.y/100,k=(a,b)=>{const[u,v]=turn(p.rot,a,b);return at(x+u,y+v)};p.n=n;p.nr=nr;
  p.at=p.t==='um'?`${at(x,y)}, ${k(1,-1)} und ${k(1,1)}`:`${at(x,y)} ${p.t==='relais'?'bis':'und'} ${k(...e)}`;p.b=place(p,q);
  /* h = Tippfläche, falls sie kleiner ist als das Teil */
  p.h=p.t==='um'?place(p,[0,-85,150,170]):p.t==='taster'&&p.c?place(p,[-50,-49,300,98]):p.b}}
const draw=p=>{if(p.kab)return`<g data-k="${p.kab}">${kabel(p)}</g>`;if(p.g)return`<g data-g="${p.g}" transform="translate(${p.x} ${p.y})">${G[p.g][2]}</g>`;if(p.w)return wire(p);const[bx,by]=B[p.t];return`<g transform="translate(${p.x-bx} ${p.y-by}) rotate(${p.rot||0} ${bx} ${by})" data-t="${p.t}" data-c="${p.c||''}">${COL[p.c]?D.lamp().replace('fill="#fff" stroke="#d8232a"',`fill="${COL[p.c][0]}" stroke="#d8232a"`):D[p.t]()}</g>`};
/* ---------- Grundbild ---------- */
const platte=({x,y,c,r})=>{let h='',l='';const X=x*100,Y=y*100,w=c*100+66,k=r*100+50;
 for(let j=1;j<=r;j++)for(let i=1;i<=c;i++){h+=`<circle cx="${X+i*100}" cy="${Y+j*100}" r="8" fill="#c9c5d2"/>`;if(j<r&&i<c)h+=`<path d="M${X+i*100+18} ${Y+j*100+50}l16-28h32l16 28-16 28h-32z" fill="#3f2670" opacity=".16"/>`}
 for(let i=1;i<=c;i++)l+=`<text x="${X+i*100}" y="${Y+52}" text-anchor="middle">${i}</text>`;
 for(let j=1;j<=r;j++)for(const q of [42,c*100+56])l+=`<text x="${X+q}" y="${Y+j*100+10}" text-anchor="middle">${R[j]}</text>`;
 return`<rect x="${X+12}" y="${Y+20}" width="${w}" height="${k}" rx="26" fill="#241344"/><rect x="${X+12}" y="${Y+12}" width="${w}" height="${k}" rx="26" fill="#efedf3"/><g class="loch">${h}<g fill="#7a748a" font-size="30" font-weight="700">${l}</g></g>`};
$('board').innerHTML=`<g id="brett"></g><g id="dinge"></g>
<path id="boden" d="M-900 960v-62q1445-40 2890 0v62z" fill="#2c1852"/>
<g id="tuer"></g><g id="siegel"></g><g id="stab"><rect x="-26" y="6" width="52" height="150" rx="6" fill="#1c1238" opacity=".22"/><rect x="-26" width="52" height="75" fill="#d8232a"/><rect x="-26" y="75" width="52" height="75" fill="#4d4b57"/><g font-size="34" font-weight="700" fill="#fff" text-anchor="middle"><text y="46">N</text><text y="126">S</text></g></g><g id="parts"></g><g id="quer">${stab(260,64).replace('#4d4b57','#x').replace('#d8232a','#4d4b57').replace('#x','#d8232a').replace('>S<','>#<').replace('>N<','>S<').replace('>#<','>N<')}</g><g id="blatt"></g><g id="path" fill="none" stroke="#ffc400" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"></g><g id="mag" transform="translate(345 552)"><rect width="24" height="48" fill="#d8232a"/><rect y="48" width="24" height="48" fill="#4d4b57"/><text x="12" y="32" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">N</text><text x="12" y="80" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">S</text></g><g id="dreh" fill="none" stroke="#e8622c" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"></g><g id="auto"><ellipse cy="46" rx="92" ry="9" fill="#1c1238" opacity=".2"/><path d="M-90 28V4q0-14 16-16l26-4 22-26q6-6 14-6H16q9 0 15 7l20 23 28 6q13 3 13 16v24z" fill="#2f7fd0"/><path d="M-32-16l16-20H-2v20zM8-16v-20h7l17 20z" fill="#d7f0ff"/><path d="M80 2h11v10H80z" fill="#ffe95c"/><g class="rad"><circle r="19" fill="#2a2140"/><path d="M-10 0h20M0-10v20" stroke="#fff" stroke-width="4"/></g><g class="rad"><circle r="19" fill="#2a2140"/><path d="M-10 0h20M0-10v20" stroke="#fff" stroke-width="4"/></g></g><g id="over"></g><g id="flow"></g>
<g id="waves" fill="none" stroke="#e8622c" stroke-width="9" stroke-linecap="round" pointer-events="none"><path d="M752 374q16 26 0 52M648 374q-16 26 0 52"/><path d="M776 358q28 42 0 84M624 358q-28 42 0 84"/></g><g id="ws1" fill="none" stroke="#e8622c" stroke-width="9" stroke-linecap="round" pointer-events="none"><path d="M752 374q16 26 0 52M648 374q-16 26 0 52"/><path d="M776 358q28 42 0 84M624 358q-28 42 0 84"/></g><g id="ws2" fill="none" stroke="#e8622c" stroke-width="9" stroke-linecap="round" pointer-events="none"><path d="M752 374q16 26 0 52M648 374q-16 26 0 52"/><path d="M776 358q28 42 0 84M624 358q-28 42 0 84"/></g>
<g id="rac"><ellipse cx="0" cy="98" rx="105" ry="12" fill="#170a30"/><path d="M62 78q62-20 52-86-2-28-22-22-14 6-6 28 6 40-40 52z" fill="#7b7689"/><path d="M116 8l-26 8M112 36l-28 0M94 62l-22-14" stroke="#2f2b3a" stroke-width="13"/>
<path d="M-62 98q-6-88 62-88t62 88z" fill="#8d889b"/><path d="M-32 98q-4-58 32-58t32 58z" fill="#d9d5e0"/>
<path d="M-62-62l-6-46 42 18zM62-62l6-46-42 18z" fill="#7b7689"/><path d="M-54-68l-3-24 22 10zM54-68l3-24-22 10z" fill="#2f2b3a"/>
<ellipse cx="0" cy="-38" rx="74" ry="58" fill="#8d889b"/><path d="M-72-34q8-30 40-26 20 4 32 20 12-16 32-20 32-4 40 26-6 26-36 24-22-2-36-16-14 14-36 16-30 2-36-24z" fill="#2f2b3a"/><ellipse cx="0" cy="-6" rx="30" ry="22" fill="#f1eef5"/><ellipse cx="0" cy="-16" rx="11" ry="8" fill="#17131f"/><path d="M-10-2q10 9 20 0" stroke="#17131f" stroke-width="4" fill="none"/>
<circle cx="-34" cy="-38" r="12" fill="#fff"/><circle cx="34" cy="-38" r="12" fill="#fff"/><circle cx="-38" cy="-36" r="6" fill="#111"/><circle cx="30" cy="-36" r="6" fill="#111"/><path d="M-50 44q-34 6-50-10" stroke="#7b7689" stroke-width="22" stroke-linecap="round" fill="none"/></g>
<g id="clip" fill="none" stroke-linecap="round"><path d="M44-10H-34a17 17 0 0 0 0 34H52a24 24 0 0 0 0-48H-20" stroke="#1c1238" stroke-width="7" opacity=".2" transform="translate(0 5)"/><path d="M44-10H-34a17 17 0 0 0 0 34H52a24 24 0 0 0 0-48H-20" stroke="#5a5a68" stroke-width="7"/></g><g id="gem"><g><rect x="-62" y="-46" width="62" height="28" fill="#d8232a"/><rect x="0" y="-46" width="62" height="28" fill="#4d4b57"/><text x="-31" y="-24" font-size="22" font-weight="700" fill="#fff" text-anchor="middle">N</text><text x="31" y="-24" font-size="22" font-weight="700" fill="#fff" text-anchor="middle">S</text></g>
<path d="M-40-16h80l26 32-66 62-66-62z" fill="#4cc4ee"/><path d="M-40-16l-26 32h40zM40-16l26 32h-40z" fill="#9be4fb"/><path d="M-26 16L0-16l26 32z" fill="#d7f6ff"/><path d="M-26 16h52L0 78z" fill="#2ba6d6"/><path d="M26 16h40L0 78z" fill="#1c84b8"/></g>
<g id="finger" pointer-events="none"></g><g id="hits"></g><g id="marks"></g>`;

/* ---------- Spielstand ---------- */
/* st = Nummer des Versuchs (0 = Übersicht), k = gewählter Stromkreis */
const S={v:7,st:0,k:0,tab:0,slow:0,p:{}};
try{const o=JSON.parse(localStorage.getItem('stromreise')||'null'),alt=JSON.parse(localStorage.getItem('stromreise59')||'null');
 if(o){const v=o.v||2;if(v<3&&o.st>0)o.st++;if(v<4)for(const k in o.p)if(o.p[k].step>1)o.p[k].step--;if(v<5)o.st=[1,46,53,56,58,59][o.st]||0;
  /* 104 und 105 sind seit v7 enger gebaut, 105 mit mehr Teilen. Nur ganz geschaffte Stationen bleiben, wie sie sind. Alle anderen beginnen wieder beim Bauen */
  if(v<7)for(const[n,neu]of[[104,6],[105,14]]){const r=o.p&&o.p[n];if(r){const d=r.done=r.done||[0,0,0];if(d[1]&&d[2])r.build=neu;else{r.build=d[0]=0;if(o.st===n)o.tab=0}}}
  o.v=7;Object.assign(S,o);if(!KR[S.k])S.k=0}else if(alt)S.p[59]={build:alt.build||0,step:alt.step||0,quiz:alt.quiz||0,done:alt.done||[0,0,0]}}catch(e){}
const save=()=>{try{localStorage.setItem('stromreise',JSON.stringify(S))}catch(e){}};
const me=()=>S.p[X.nr]||(S.p[X.nr]={build:0,step:0,quiz:0,done:[0,0,0]});
const finished=s=>{const p=S.p[s.nr];return!!(p&&p.done[1]&&p.done[2])};
let X=ST[0];
/* ---------- Simulation ---------- */
/* raus = Kennungen der herausgedrehten Lämpchen, aneinandergehängt */
const NUL={power:0,gem:0,mag:0,btn:0,btn2:0,sw:0,u1:0,u2:0,u3:0,raus:'',relay:0,rac:0,clip:0,miss:'',nah:'',seen:0,papier:0,mehr:0,dreh:0,cl:0,cm:0,zeig:0,leer:0,flug:0,pos:0,zu:0,ab:0,bruch:0,offen:0};
const c={...NUL};let guess='',relTimer=0,job=0,busy=0,shape='-',parts=[],T=0,last=0;
const active=(k=c)=>X.paths.map((p,i)=>i).filter(i=>{const p=X.paths[i];return k.power&&p.on(k)&&!(p.need||[]).includes(k.miss)});
const coilOn=()=>active().some(i=>X.paths[i].coil)?1:0;
const len=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
const cutAt=p=>{const[h,...r]=cut1(p);return p.x2?[h,...cut1({w:r[0],x:p.x2})]:[h,...r]},cut1=p=>{if(!p.x)return[p.w];const[x,y,v]=p.x;if(v){const i=p.w.findIndex((q,k)=>k&&q[0]===x&&p.w[k-1][0]===x&&Math.min(q[1],p.w[k-1][1])<y&&Math.max(q[1],p.w[k-1][1])>y),d=p.w[i][1]>y?46:-46;return[[...p.w.slice(0,i),[x,y-d]],[[x,y+d],...p.w.slice(i)]]}const i=p.w.findIndex((q,k)=>k&&q[1]===y&&p.w[k-1][1]===y&&Math.min(q[0],p.w[k-1][0])<x&&Math.max(q[0],p.w[k-1][0])>x),d=p.w[i][0]>x?34:-34;return[[...p.w.slice(0,i),[x-d,y]],[[x+d,y],...p.w.slice(i)]]};
/* Türalarm: Der Magnet klebt an der Türe. offen = Türe offen, ab = Magnet abgefallen */
const magZu=()=>c.gem||c.mag||c.zu||X.tuer&&!c.offen&&!c.ab;
/* Türe rechts neben der Platte. o = wie weit offen, m = wie weit der Magnet gefallen ist, je 0 bis 1 */
function tuer(o,m){const x=1118+176*o,b=1392-x,k=45*o,at=(u,v)=>[x+u*b,40+k*(1-u)+v*(730-k*(1-u)*1.2)],feld=(v,w)=>`<path d="M${at(.2,v)}L${at(.86,v)}L${at(.86,w)}L${at(.2,w)}z" fill="#a87040"/>`,g=at(.11,.5),tape=y=>`<rect x="-32" y="${y}" width="64" height="24" rx="3" fill="#f3e6b8" opacity=".9"/>`;
 return`<path d="M1108 770V30H1402V770z" fill="#241344"/><path d="M${at(0,0)}L${at(1,0)}L${at(1,1)}L${at(0,1)}z" fill="#b9824c"/>${feld(.06,.42)}${feld(.52,.92)}<circle cx="${g[0]}" cy="${g[1]-40}" r="14" fill="#f0c65a"/><path d="M1108 770V30H1402V770" fill="none" stroke="#c9a57a" stroke-width="16"/>
 <g transform="translate(${at(.16,0)[0]+110*m} ${600+145*m}) rotate(${90*m})"><rect x="-15" y="-75" width="30" height="75" fill="#d8232a"/><rect x="-15" width="30" height="75" fill="#4d4b57"/><g font-size="22" font-weight="700" fill="#fff" text-anchor="middle"><text y="-4">N</text><text y="22">S</text></g>${tape(-56)}${tape(32)}</g>`}
/* Gezeichnetes Element eines Teils und ob ein Lämpchen Strom hat */
const el=p=>document.querySelector(`#parts [data-t="${p.t}"][data-c="${p.c||''}"]`),bekommt=p=>active().map(i=>X.paths[i]).filter(q=>[].concat(q.lamp).includes(p.c||1)),lit=p=>bekommt(p).length>0,matt=p=>lit(p)&&bekommt(p).every(q=>q.schwach);
const HAND='<g fill="#fbf8f2" stroke="#2a2140" stroke-width="5" stroke-linejoin="round"><rect x="-20" y="-150" width="88" height="74" rx="24"/><path d="M-18-118V-50a18 18 0 0 0 36 0V-100"/><path d="M18-100v18a12 12 0 0 0 25 0v-16M43-98v12a12 12 0 0 0 25 0v-20" fill="none"/></g>';
function paint(){const a=active(),has=k=>a.some(i=>X.paths[i][k]),q=s=>document.querySelector('#parts '+s);
 $('waves').style.display=has('buzz')&&!X.parts.some(p=>p.c==='s1')?'':'none';for(const k of['s1','s2']){const e=$('w'+k),u=byC(k);e.style.display=u&&a.some(i=>X.paths[i].buzz===k)?'':'none';if(u)e.setAttribute('transform',`translate(${u.x-700} ${u.y-300})`)}
 if(q('.coil'))q('.coil').setAttribute('fill',has('coil')?'#e8a200':q('.coil').dataset.off||'#7d1015');if(q('.field'))q('.field').setAttribute('display',has('coil')?'':'none');
 for(const p of vis)if(p.t==='lamp'){const e=el(p),on=lit(p),k=COL[p.c]||['#fff','#ffe95c'];e.querySelector('.bulb').setAttribute('fill',on&&matt(p)?'#fff6c4':k[on?1:0]);e.querySelector('.halo').setAttribute('fill',COL[p.c]?k[1]:'#ffd92e');e.querySelector('.halo').setAttribute('opacity',on?matt(p)?.22:.75:0);if(p.c)e.setAttribute('opacity',c.raus.includes(p.c)?.3:1)}
 /* Beim Testen und Rätseln bleibt der Taster unten: Eine Hand zeigt, dass ihn jemand gedrückt hält */
 $('finger').innerHTML=S.tab===1||S.tab===2?vis.filter(p=>p.t==='taster'&&c[p.c||'btn']).map(p=>{const[x,y]=turn(p.rot,100,0);return`<g transform="translate(${p.x+x} ${p.y+y}) rotate(${p.rot||0})">${HAND}</g>`}).join(''):'';
 $('mag').style.display=c.mag&&X.nr===56?'':'none';
 /* Tisch: Haken und Kreuze unter den geprüften Dingen, Blatt Papier */
 $('siegel').innerHTML=X.nr===42?vis.filter((p,i)=>p.g!=='magnet'&&!p.z&&i<=c.seen).map(p=>`<g transform="translate(${p.x} 705)"><circle r="27" fill="${p.fe?'#2f9a45':'#8d889b'}"/><path d="${p.fe?'M-13 0l9 10 17-20':'M-10-10L10 10M10-10L-10 10'}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`).join(''):'';
 $('blatt').innerHTML=c.papier?`<rect x="${(byG(c.nah)?.x||890)-145}" y="478" width="290" height="12" rx="3" fill="#fff" stroke="#b7b2c4" stroke-width="3"/>`:''}
/* Wo ein Gegenstand gerade hingehört: x, y, Drehung */
function ziel(p){let x=p.x,y=p.y,r=0;const m=p.g==='magnet';
 if(X.nr===42){const q=c.nah&&byG(c.nah);if(q&&m){x=q.x;y=440}else if(q===p&&p.fe)y=472+(c.papier?26:8)+G[p.g][1]/2}
 if(X.nr===43){if(m){if(strich){const f=Math.min(1,(performance.now()-strich)/650);x=780+190*f;y=580-70*Math.max(0,f-.75)*4}else if(c.mag){x=650;y=400}r=c.dreh?180:0}else if(p.g==='klammer'&&c.cl){x=590;y=400}}
 return[x,y,r]}
const nadel=()=>c.zeig||(c.mag?c.dreh?-90:90:c.cl?c.cm?55:5:0);
const QUER=[[880,150],[500,175],[500,316]];let qA=0;
/* Magnet auf den Schienen: Ort und Drehung. Beim Bauen liegt er noch neben den Teilen */
const SCHUB=[[676,428],[662,478],[748,372]];
const querAt=()=>X.schub?[...(c.power?SCHUB[c.pos]:[880,150]),c.dreh?180:0]:[...QUER[c.pos],0];
let strich=0,nA=0,nV=0;
/* Motor: Tempo mW und Winkel mA, Flughöhe mF, Ort des Autos aX. c.roll = er dreht noch */
let mW=0,mA=0,mF=0,aX=545;
const drive=()=>active().reduce((v,i)=>X.paths[i].motor||v,0);
/* Dinge zwischen den Kabeln: Platz auf dem Tisch und beim Prüfen. dA, kA = jetzige Lage der Dinge und Kabel */
const PRUEF=[927,300],platz=i=>[100+i*178,680];let dA={},kA={};
const naeher=(a,z,dt)=>a.map((v,i)=>still.matches||Math.abs(z[i]-v)<.3?z[i]:v+(z[i]-v)*Math.min(1,dt/130));
function lagen(dt,set){(X.dinge||[]).forEach((d,i)=>{const z=c.nah===d.g?PRUEF:platz(i);dA[d.g]=naeher(dA[d.g]||z,z,dt);set(document.querySelector(`#dinge [data-d="${d.g}"]`),{transform:`translate(${dA[d.g]})`})});
 for(const p of vis)if(p.lage){const z=p.lage(c).flat(),a=kA[p.kab]||z,n=naeher(a,z,dt),e=document.querySelector(`#parts [data-k="${p.kab}"]`);if(e&&(e.dataset.l!==n.join())){e.dataset.l=n.join();e.innerHTML=kabel(p,p.p.map((_,i)=>[n[2*i],n[2*i+1]]))}kA[p.kab]=n}}
function motor(dt,set,q){const m=byT('motor');if(!m)return;const z=drive()*.5,br=active().some(i=>X.paths[i].brems);
 mW+=(z-mW)*Math.min(1,dt/(z?300:br?130:c.flug?4000:950));if(!z&&Math.abs(mW)<.012)mW=0;mA+=still.matches?0:mW*dt;
 const roll=mW?1:0;if(roll!==c.roll){c.roll=roll;if(X.nr===55)physics()}
 mF=still.matches?c.flug:c.flug?Math.min(1,mF+dt/1500):0;
 set(q('.achse'),{transform:`rotate(${mA} 700 400)`});
 set(q('.prop'),{transform:`translate(0 ${-mF*mF*420}) scale(${1+mF*.8}) rotate(${mA})`,opacity:1-mF**4});
 const[dx,dy]=turn(m.rot,0,100),r=byT('prop')?152:66;$('dreh').innerHTML=mW&&!mF?`<path transform="translate(${m.x+dx} ${m.y+dy}) scale(${mW<0?-1:1} 1)" d="M${-r*.64} ${-r*.77}A${r} ${r} 0 0 1 ${r*.64} ${-r*.77}m-24 0h24v-24"/>`:'';$('dreh').setAttribute('opacity',Math.min(1,Math.abs(mW)*5));
 if(X.auto){aX+=still.matches?0:mW*dt*.35;if(aX>1180)aX=-90;if(aX<-90)aX=1180;set($('auto'),{transform:`translate(${aX} 668)`});document.querySelectorAll('.rad').forEach((e,i)=>set(e,{transform:`translate(${i?50:-50} 28) rotate(${mA})`}))}}
function physics(){/* Eigenes Relais: Zumachen braucht beide Magnete oder ganz nah, Festhalten schafft die Spule allein */
 if(X.quer)c.zu=c.pos===2||c.sw&&(c.pos===1||c.zu)?1:0;
 if(X.schub&&c.power&&c.sw)c.pos=c.dreh?2:1;
 const coil=coilOn();if(!coil)c.clip=0;
 if(byT('relais')&&coil!==c.relay){if(!relTimer)relTimer=setTimeout(()=>{relTimer=0;c.relay=coilOn();physics()},coil?750:450)}
 else if(relTimer){clearTimeout(relTimer);relTimer=0}
 const a=active(),key=a.join();
 if(key!==shape){shape=key;$('path').innerHTML=a.map(i=>cutAt(X.paths[i]).map(g=>`<polyline points="${g}" ${X.paths[i].f?`stroke="${X.paths[i].f}"`:''}/>`).join('')).join('');
  const gap=58*a.length;parts=[];a.forEach((i,k)=>{const p=X.paths[i],L=len(p.w);for(let s=0;s<Math.ceil(L/gap);s++)parts.push({f:p.f,p:p.w,x:p.x,x2:p.x2,L,gap,s:s*gap+k*58})});
  $('flow').innerHTML=parts.map(p=>`<path d="M-9-12L12 0-9 12-4 0z" fill="${p.f||'#ffe14a'}" stroke="#4a2a00" stroke-width="3" stroke-linejoin="round"/>`).join('')}
 paint();stats()}
function pos(p,s){for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s<=d){const f=s/d;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])*57.3]}s-=d}return[...p[0],0]}
/* ---------- Bewegung ---------- */
const A={sy:610,lever:0,sl:0,btn:0,btn2:0,u1:0,u2:0,u3:0,reed:0,gx:470,gy:872,rx:1300,cx:690,cy:350,cr:22,tu:0,ab:0};let tL='';
const gemAt=()=>c.gem?X.gem||[470,872]:c.rac?[838,868]:[470,872];
function frame(t){const dt=Math.min(50,t-last);last=t;if(!still.matches)T+=dt*(S.slow?.045:.12)*(S.st&&!zpath&&X.paths.find(p=>p.v&&p.on(c))?.v||1);
 if(!$('zoom').hasAttribute('hidden'))zoomFlow();else if(!S.st)loop(t);else{
 const[gx,gy]=gemAt(),g={lever:c.relay,sl:c.sw,btn:c.btn,btn2:c.btn2,u1:c.u1,u2:c.u2,u3:c.u3,reed:magZu()?1:0,gx,gy,rx:c.rac?X.rac?X.rac[0]:965:1300,cx:c.clip?622:690,cy:c.clip?300:350,cr:c.clip?0:22,tu:c.offen,ab:c.ab};
 for(const k in g)A[k]=still.matches||Math.abs(g[k]-A[k])<.004?g[k]:A[k]+(g[k]-A[k])*Math.min(1,dt/(k[0]==='g'||k[0]==='c'||k==='rx'||k==='tu'||k==='ab'?150:70));
 const q=s=>document.querySelector('#parts '+s),set=(e,o)=>{if(e)for(const k in o)e.setAttribute(k,o[k])};
 set(q('.lever'),{y2:362+76*A.lever});set(q('.sl'),{x2:330+8*A.sl,y2:264+36*A.sl});for(const p of vis)if(p.t==='taster')set(el(p)?.querySelector('.cap'),{transform:`translate(0 ${19*A[p.c||'btn']})`});else if(p.t==='um')set(el(p)?.querySelector('.ul'),{y2:268+64*A[p.c]});
 set(q('.ra'),{y2:686+11*A.reed});set(q('.rb'),{y2:714-11*A.reed});
 set($('clip'),{transform:`translate(${A.cx} ${A.cy}) rotate(${A.cr})`});
 set($('gem'),{transform:`translate(${A.gx} ${A.gy})`+(X.nr===56&&A.gy<800?' scale(.8)':'')});
 set($('rac'),{transform:`translate(${A.rx} ${X.rac?X.rac[1]:852})`,opacity:Math.max(0,Math.min(1,(1290-A.rx)/200))});
 if(X.tuer){const l=A.tu+'|'+A.ab;if(l!==tL){tL=l;$('tuer').innerHTML=tuer(A.tu,A.ab)}set($('rac'),{transform:'translate(1200 688) scale(.8)',opacity:c.rac?A.tu:0})}
 if(X.nr===108){const w=S.tab===1&&X.steps[me().step]?.wb;set($('rac'),{transform:w?`translate(${w}) scale(.42)`:'',opacity:w?1:0})}
 motor(dt,set,q);lagen(dt,set);
 if(X.quer||X.schub){const z=querAt();qA=(qA||z).map((v,i)=>still.matches||Math.abs(z[i]-v)<.3?z[i]:v+(z[i]-v)*Math.min(1,dt/150));set($('quer'),{transform:`translate(${qA[0]} ${qA[1]}) rotate(${qA[2]})${X.schub?' scale(.71)':''}`})}
 if(X.stab){const y=X.stab[1][c.mag?1:0];A.sy=still.matches||Math.abs(y-A.sy)<.3?y:A.sy+(y-A.sy)*Math.min(1,dt/130);set($('stab'),{transform:`translate(${X.stab[0]} ${A.sy})`})}
 if(X.szene){for(const p of vis){const e=document.querySelector(`#parts [data-g="${p.g}"]`),z=ziel(p);p.a=(p.a||z).map((v,i)=>still.matches||Math.abs(z[i]-v)<.3?z[i]:v+(z[i]-v)*Math.min(1,dt/(strich&&p.g==='magnet'?30:130)));set(e,{transform:`translate(${p.a[0]} ${p.a[1]}) rotate(${p.a[2]})`})}
  if(X.nr===43){const z=nadel();if(still.matches)nA=z;else{nV+=((z-nA)*.00006-nV*.0045)*dt;nA+=nV*dt}set(q('.nadel'),{transform:`rotate(${nA})`})}}
 const fl=$('flow').children;parts.forEach((p,i)=>{const s=(p.s+T)%(Math.ceil(p.L/p.gap)*p.gap),[x,y,r]=pos(p.p,Math.min(s,p.L)),under=p.x2&&y===p.x2[1]&&Math.abs(x-p.x2[0])<60||p.x&&(p.x[2]?x===p.x[0]&&Math.abs(y-p.x[1])<46&&Math.abs(r)>1:y===p.x[1]&&Math.abs(x-p.x[0])<34&&r%180<1);
  fl[i].setAttribute('transform',`translate(${x} ${y}) rotate(${r})`);fl[i].setAttribute('opacity',under||s>p.L?0:1)});
 for(const k of['ws1','ws2'])$(k).style.opacity=still.matches?1:.55+.45*Math.sin(t/70);$('waves').style.opacity=still.matches?1:.55+.45*Math.sin(t/70)}
 requestAnimationFrame(frame)}
/* ---------- Bausteine der Anzeige ---------- */
/* Oranger Ring mit weissem Rand, damit er auch auf roten und blauen Teilen zu sehen ist */
const leucht=f=>`<g class="glow" fill="none" pointer-events="none">${f('stroke="#fff" stroke-width="18"')}${f('stroke="#d9531e" stroke-width="10"')}</g>`,ring=b=>leucht(s=>`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="45" ${s}/>`);
let vis=[];
function showParts(f){vis=X.parts.filter(f);$('parts').innerHTML=X.parts.map((p,i)=>[p,i]).filter(([p])=>vis.includes(p)).sort((a,b)=>a[0].l-b[0].l||a[1]-b[1]).map(([p])=>draw(p)).join('');paint()}
const showState=()=>showParts(p=>p.g?!(c.leer&&p.g!=='kompass')&&(p.g==='magnet'||!p.z===!c.mehr):(c.power||p.id!=='last')&&!(p.id&&p.id===c.miss));
const clear=()=>{$('marks').innerHTML='';$('over').innerHTML='';hits([])};
/* Textfeld, Knöpfe und Tippflächen entstehen als fertiges HTML. createElement und append meiden:
   Mit der Safari-Erweiterung «Wipr Extra» brach das Programm beim Anlegen des ersten Knopfs ab. */
function panel(h,t,o={}){const n=o.n?Array.from({length:o.n},(_,i)=>`<i class="${i<o.i?'y':i===o.i?'now':''}"></i>`).join(''):'';
 $('panel').innerHTML=`<div id="dots">${n}</div><h2 id="ttl">${h}</h2><div id="pic">${o.pic||''}</div><p id="txt">${t}</p><p id="fb" class="${o.cls||''}">${o.fb||''}</p><div id="knoepfe"></div>`;leer();$('panel').scrollTop=0}
/* reihen = HTML der Knöpfe, tun = was sie auslösen (Nummer in data-f) */
let reihen='',tun=[];
const leer=()=>{reihen='';tun=[];$('knoepfe').innerHTML=''};
const setze=h=>{$('knoepfe').innerHTML=reihen+=h};
const taste=(t,f,cls='big',icon='')=>`<button class="${cls}" data-f="${tun.push(f)-1}">${icon}${t}</button>`;
const btn=(...a)=>setze(taste(...a));
$('panel').onclick=e=>{const b=e.target.closest('[data-f]');if(b)tun[b.dataset.f](b)};
function hits(list){$('hits').innerHTML=list.map(([b,label,,,glow])=>`<g role="button" tabindex="0" aria-label="${label}"><rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="45" fill="transparent"/>${glow?ring(b):''}</g>`).join('');
 [...$('hits').children].forEach((r,i)=>{const[,,down,up]=list[i];
  r.onpointerdown=e=>{e.preventDefault();down()};if(up)r.onpointerup=r.onpointercancel=r.onpointerleave=up;
  r.onkeydown=e=>{if(!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();down();if(up)setTimeout(up,900)}}})}
const spk='<path d="M5 18h9l11-10v32L14 30H5z" fill="F"/>',bulb='<path d="M24 5a13 13 0 0 0-7 24v5h14v-5a13 13 0 0 0-7-24z" fill="F" stroke="#655c7a" stroke-width="3"/><path d="M18 39h12M20 44h8" stroke="#655c7a" stroke-width="3.5" stroke-linecap="round"/>';
const ico=s=>`<svg viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`;
const I={loud:ico(spk.replace('F','#e8622c')+'<path d="M31 16q7 8 0 16M37 10q13 14 0 28" fill="none" stroke="#e8622c" stroke-width="4" stroke-linecap="round"/>'),
 quiet:ico(spk.replace('F','#655c7a')+'<path d="M32 18l12 12M44 18L32 30" stroke="#655c7a" stroke-width="4" stroke-linecap="round"/>'),stick:ico('<rect x="3" y="18" width="20" height="12" rx="2" fill="#8d90a0"/><path d="M42 20H29a4 4 0 0 0 0 8h13a6 6 0 0 0 0-12H32" fill="none" stroke="#2a2140" stroke-width="3" stroke-linecap="round"/>'),fall:ico('<rect x="3" y="4" width="20" height="12" rx="2" fill="#8d90a0"/><path d="M42 34H29a4 4 0 0 0 0 8h13a6 6 0 0 0 0-12H32" fill="none" stroke="#2a2140" stroke-width="3" stroke-linecap="round"/><path d="M36 6v13m-6-6l6 6 6-6" fill="none" stroke="#e8622c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),light:ico(bulb.replace('F','#ffd92e')),dark:ico(bulb.replace('F','#fff'))};
const PIC={dose:'<svg viewBox="0 0 150 110" aria-hidden="true"><rect x="28" y="8" width="94" height="94" rx="14" fill="#fff" stroke="#8d90a0" stroke-width="5"/><path d="M75 26l30 17v24L75 84 45 67V43z" fill="#e3e2e6" stroke="#8d90a0" stroke-width="4"/><circle cx="60" cy="52" r="5" fill="#2a2140"/><circle cx="90" cy="52" r="5" fill="#2a2140"/><circle cx="75" cy="62" r="5" fill="#2a2140"/><circle cx="75" cy="55" r="50" fill="none" stroke="#d8232a" stroke-width="10"/><path d="M40 20l70 70" stroke="#d8232a" stroke-width="10"/></svg>',
 sos:'<svg viewBox="0 0 300 60" aria-hidden="true"><g fill="#e8622c"><circle cx="20" cy="30" r="9"/><circle cx="46" cy="30" r="9"/><circle cx="72" cy="30" r="9"/><rect x="98" y="21" width="28" height="18" rx="9"/><rect x="136" y="21" width="28" height="18" rx="9"/><rect x="174" y="21" width="28" height="18" rx="9"/><circle cx="228" cy="30" r="9"/><circle cx="254" cy="30" r="9"/><circle cx="280" cy="30" r="9"/></g></svg>'};
I.ja=ico('<path d="M12 5v17a12 12 0 0 0 24 0V5" fill="none" stroke="#d8232a" stroke-width="9"/><path d="M12 3v7M36 3v7" stroke="#8d90a0" stroke-width="9"/><path d="M15 42h18" stroke="#2f9a45" stroke-width="6" stroke-linecap="round"/>');I.nein=ico('<path d="M12 5v17a12 12 0 0 0 24 0V5" fill="none" stroke="#b7b2c4" stroke-width="9"/><path d="M8 6l32 36" stroke="#c4472f" stroke-width="5" stroke-linecap="round"/>');
/* l01 = oben aus, unten an; a110 = Ampel Rot und Gelb */
for(const k of['l01','l11','l00'])I[k]=ico([0,1].map(i=>`<circle cx="24" cy="${13+i*22}" r="9" fill="${k[i+1]==='1'?'#ffd92e':'#fff'}" stroke="#655c7a" stroke-width="3"/>`).join(''));
for(const k of['a100','a110','a010','a001'])I[k]=ico('<rect x="14" y="1" width="20" height="46" rx="7" fill="#2a2140"/>'+Object.values(COL).map((q,i)=>`<circle cx="24" cy="${10+i*14}" r="6" fill="${k[i+1]==='1'?q[1]:'#655c7a'}"/>`).join(''));
const byId=id=>X.parts.find(p=>p.id===id),byT=t=>X.parts.find(p=>p.t===t),byC=k=>X.parts.find(p=>p.c===k),byG=g=>X.parts.find(p=>p.g===g);
/* Tippfläche um einen Gegenstand am jetzigen Ort, um den Magnet an der Platte */
const gBox=p=>{const[x,y]=ziel(p),w=Math.max(150,G[p.g][0]+30),h=Math.max(120,G[p.g][1]+30);return[x-w/2,y-h/2,w,h]},querBox=()=>{const[x,y]=querAt();return X.schub?[x-115,y-55,230,110]:[x-150,y-52,300,104]},stabBox=()=>[X.stab[0]-70,X.stab[1][c.mag?1:0]-10,140,165];
const dingBox=g=>{const[x,y]=g==='kabel'||c.nah===g?PRUEF:platz(X.dinge.findIndex(d=>d.g===g));return[x-88,y-(g==='kabel'?140:80),176,g==='kabel'?280:160]};
const TUER=[1112,34,286,732];
const gemBox=()=>{const[x,y]=gemAt();return[x-70,y-55,140,140]};
/* Der Taster bleibt mindestens so lange unten, bis das Relais reagieren kann */
const downAt={},upT={};
const press=(k='btn')=>{clearTimeout(upT[k]);c[k]=1;downAt[k]=performance.now();physics()};
const release=(k='btn',cb)=>{if(!c[k])return;clearTimeout(upT[k]);upT[k]=setTimeout(()=>{c[k]=0;physics();if(cb)cb()},Math.max(0,(X.hold||1500)-(performance.now()-downAt[k])))};
const stop=()=>{for(const t of[relTimer,upT.btn,upT.btn2,job])clearTimeout(t);relTimer=0};
/* Ein Strich mit dem Magnet über die Klammer */
const stroke=f=>{strich=performance.now();later(()=>{strich=0;f()},700)};
const later=(f,ms)=>{clearTimeout(job);job=setTimeout(f,ms)};
function set(o){stop();strich=0;busy=0;Object.assign(c,NUL,o);shape='-';physics()}
/* ---------- 1 Bauen ---------- */
/* Station, deren Hinweis vor dem Bauen schon bestätigt ist. Bewusst nicht im Spielstand, open() löscht es */
let vorOk=0;
function build(){const m=me(),P=X.parts.filter(p=>!p.z),i=m.build;clear();set({power:i>=P.length});
 if(X.vor&&!i&&vorOk!==X.nr){showParts(()=>0);panel(X.vor.h,X.vor.t);btn(X.vor.b,()=>{vorOk=X.nr;build()});save();return}
 if(i>=P.length){showParts(p=>!p.z);m.done[0]=1;panel(X.fertig||'Gebaut!',X.built);btn('Weiter',()=>go(1));btn(X.szene?'Zurück':'Ein Teil zurück',()=>{m.build--;build()},'lite');save();nav();return}
 const p=P[i];showParts((_,k)=>k<=i);$('over').innerHTML=ring(p.b);const[x,y,w,h]=p.b;
 panel(p.n,(p.wo||(p.pl?p.pl+': ':'')+`Stecke es auf ${p.at}.`)+(p.tip?' '+p.tip:''),{pic:`<svg viewBox="${x-8} ${y-8} ${w+16} ${h+16}" aria-hidden="true">${draw(p)}</svg>`,fb:`${X.szene?'Ding':'Teil'} ${i+1} von ${P.length}`});
 btn(X.ok||'Steckt!',()=>{m.build++;build()});
 setze(`<div class="two">${i?taste('Zurück',()=>{m.build--;build()},'lite'):''}${taste('Alles zeigen',()=>{m.build=P.length;build()},'lite')}</div>`);save()}
/* ---------- 2 Testen ---------- */
function test(){const m=me(),L=X.steps,n=L.length,i=m.step=Math.min(m.step,n-1),s=L[i],end=i===n-1;busy=0;clear();
 const want={...NUL,...s.s};if(Object.keys(NUL).some(k=>c[k]!==want[k])||shape==='-')set(s.s);
 showState();
 panel(s.h,s.t,{n,i,pic:PIC[s.pic],fb:guess==='ok'?'Du hattest recht!':guess==='no'?'Überraschung!':'',cls:guess==='ok'?'ok':''});guess='';
 if(end){m.done[1]=1;nav()}save();
 const next=()=>{m.step=i+1;test()};
 const once=f=>()=>{if(busy)return;busy=1;hits([]);f()};
 const run={pull(){c.miss=s.id;showState();physics();later(next,1000)},put(){c.miss='';showState();physics();later(next,1000)},
  gem(){c.gem=1;physics();later(next,1900)},steal(){c.rac=1;later(()=>{c.gem=0;physics();later(next,1700)},900)},back(){c.gem=1;physics();later(()=>{c.rac=0;later(next,1500)},900)},
  press(){press();later(next,1700)},kontakt(){c.nah=s.id;later(()=>{physics();later(next,2200)},500)},stolper(){c.rac=1;later(()=>{c.ab=1;physics();later(next,2300)},900)},flick(){c.ab=0;later(()=>{c.rac=0;physics();later(next,1700)},500)},tuer(){c.offen=1;c.rac=c.sw;later(()=>{physics();later(next,2000)},300)},zu(){c.offen=0;c.rac=0;later(()=>{physics();later(next,1300)},300)},ran(){c.pos=2;physics();later(next,1900)},fort(){c.pos=0;physics();later(next,2300)},leg(){c.pos=1;physics();later(next,1700)},nah(){c.nah=s.id;later(next,1900)},mag(){c.mag=1;physics();later(next,2300)},weg(){c.mag=0;physics();later(next,1700)},dreh(){c.dreh=1;c.pos=0;later(next,2600)},klamm(){c.cl=1;later(next,2300)},press2(){press('btn2');later(next,1700)},u1(){c.u1=c.u1?0:1;physics();later(next,s.w||1500)},u2(){c.u2=c.u2?0:1;physics();later(next,1500)},u3(){c.u3=c.u3?0:1;physics();later(next,1500)},beide(){press();press('btn2');later(next,1900)},raus(){c.raus=s.id;physics();later(next,1700)},rein(){c.raus='';physics();later(next,1500)},clip(){c.clip=1;later(()=>{c.clip=0;later(next,900)},1000)},pressclip(){press();c.clip=1;later(next,1700)},release(){c.btn=0;if(X.flug)c.flug=1;physics();later(next,s.w||1400)},sw(){c.sw=c.sw?0:1;physics();later(next,s.w||1300)}};
 /* Beide Hebel frei stellen, bis das Ziel stimmt */
 const goal=tip=>{const U=['u1','u2','u3'].filter(byC),ok=()=>U.every(k=>!(k in s.ziel)||c[k]===s.ziel[k]),L=()=>hits(U.map(k=>[byC(k).h,byC(k).nm+' umlegen',()=>{if(busy)return;c[k]=c[k]?0:1;physics();if(X.nr===34||X.nr===108)$('fb').textContent='Jetzt leuchtet: '+(active().map(i=>X.paths[i].nm).join(' und ')||'nichts')+'.';if(ok()){busy=1;hits([]);later(next,1500)}else L()},0,tip&&k in s.ziel&&c[k]!==s.ziel[k]]));L();if(!tip)btn('Tipp',b=>{b.remove();goal(1)},'lite')};
 const arm=()=>{const a=s.act;
  if(a==='pull'||a==='put')hits([[byId(s.id).b,a==='pull'?'Teil wegnehmen':'Teil anstecken',once(run[a]),0,1]]);
  if(a==='gem')hits([[gemBox(),'Diamant hinlegen',once(run.gem),0,1]]);
  if(a==='clip')hits([[[600,290,190,130],'Büroklammer ans Eisen halten',once(run.clip),0,1]]);
  if(a==='press'||a==='pressclip')hits([[(byC('btn')||byT('taster')).h,((byC('btn')||byT('taster')).nm||'Taster')+' drücken',once(run[a]),0,1]]);
  if(['press2','u1','u2','u3'].includes(a)){const p=byC(a==='press2'?'btn2':a);hits([[p.h,p.nm+(a==='press2'?' drücken':' umlegen'),once(run[a]),0,1]])}
  if(a==='raus'||a==='rein')hits([[byC(s.id).b,byC(s.id).nm+(a==='raus'?' herausdrehen':' hineindrehen'),once(run[a]),0,1]]);
  if(a==='tuer'||a==='zu')hits([[TUER,a==='zu'?'Türe schliessen':'Türe öffnen',once(run[a]),0,1]]);
  if(a==='ziel')goal(0);
  if(['ran','fort','leg'].includes(a))hits([[querBox(),'Magnet schieben',once(run[a]),0,1]]);
  if(a==='release')hits([[byT('taster').h,'Taster loslassen',once(run.release),0,1]]);
  if(a==='nah')hits([[gBox(byG(s.id)),byG(s.id).n,once(run.nah),0,1]]);
  if(a==='kontakt')hits([[dingBox(s.id),s.id==='kabel'?'Enden zusammenhalten':X.dinge.find(d=>d.g===s.id).n+' prüfen',once(run.kontakt),0,1]]);
  if(a==='mag'||a==='dreh')hits([[X.schub?querBox():X.stab?stabBox():gBox(byG('magnet')),a==='mag'?'Magnet hinschieben':'Magnet umdrehen',once(run[a]),0,1]]);
  if(a==='klamm')hits([[gBox(byG('klammer')),'Büroklammer hinschieben',once(run.klamm),0,1]]);
  if(a==='streich'){let n=5;hits([[gBox(byG('klammer')),'Büroklammer streichen',()=>{if(busy)return;busy=1;stroke(()=>{busy=0;if(--n)$('fb').textContent='Noch '+n+'-mal.';else{busy=1;c.cm=1;hits([]);later(next,900)}})},0,1]])}
  if(a==='sw')hits([[byT('schalter').b,'Schalter umlegen',once(run.sw),0,1]]);
  if(a==='btn'){const tap=g=>[byT('taster').b,'Taster drücken',()=>press(),()=>release('btn',()=>later(next,700)),g];
   const r=X.nr===59&&byT('reed'),no=r?[[r.b[0],r.b[1],r.b[2],300],'Magnetschalter',()=>{$('fb').textContent='Der Magnet ist schon da. Das reicht nicht.';$('fb').className='no'}]:0;
   hits([tap(s.hint!==2),...(no?[no]:[])]);if(s.hint===2)btn('Tipp',b=>{b.remove();hits([tap(1)])},'lite')}};
 const back=()=>{if(i)btn('Zurück',()=>{m.step=i-1;test()},'lite')};
 if(s.o){s.o.forEach((o,k)=>btn(o,()=>{guess=k===s.r?'ok':'no';leer();$('fb').textContent='Du glaubst: '+o+(o.endsWith('!')?'':'.');$('txt').textContent=s.do||'Schau genau hin!';if(s.do){arm();back()}else run[s.act]()},'opt',s.ic?I[s.ic[k]]:''))}
 else if(s.act)arm();
 else btn(end?'Zum Rätsel':s.b||'Weiter',end?()=>go(2):next);
 back()}
/* ---------- 3 Rätsel ---------- */
function riddle(){const m=me(),L=X.quiz,n=L.length,i=m.quiz;clear();
 if(i>=n){set(X.steps.at(-1).s);showState();m.done[2]=1;save();nav();panel('Geschafft!',X.end,{n,i});btn('Zur Karte',home,'big');btn('Frei spielen',()=>go(3),'lite');btn('Rätsel nochmals',()=>{m.quiz=0;riddle()},'lite');return}
 const q=L[i];set(q.s);showState();panel(q.h,q.t,{n,i});save();
 const good=()=>{clear();leer();$('txt').textContent=q.ok;$('fb').textContent='';btn('Weiter',()=>{m.quiz=i+1;riddle()})};
 const bad=k=>{$('fb').textContent=q.no[k];$('fb').className='no'};
 const right=()=>{if(!q.demo){good();return}
   clear();leer();$('fb').textContent='';$('txt').textContent='Schau genau hin!';
   const D=[...q.demo],play=()=>{const d=D.shift();if(!d){good();return}Object.assign(c,d);showState();physics();later(play,1900)};later(play,500)};
 if(q.o)q.o.forEach((o,k)=>btn(o,b=>{if(k!==q.r){b.classList.add('bad');bad(k);return}right()},'opt'));
 else{$('marks').innerHTML=q.spots.map(([x,y])=>leucht(s=>`<circle cx="${x}" cy="${y}" r="48" ${s}/>`)).join('');
  hits(q.spots.map(([x,y,l],k)=>[[x-50,y-50,100,100],l,()=>k===q.r?right():bad(k)]))}
 if(i)btn('Zurück',()=>{m.quiz--;riddle()},'lite')}
/* ---------- 4 Frei spielen ---------- */
function stats(){const d=$('live');if(!d)return;const a=active(),has=k=>a.some(i=>X.paths[i][k]),L=[];
 if(X.tuer)L.push(['Türe',c.offen?'offen':'zu']);if(byT('reed'))L.push(['Magnetschalter',magZu()?'zu':'offen']);for(const p of X.parts)if(p.t==='taster')L.push([p.nm||'Taster',c[p.c||'btn']?'gedrückt':'offen']);else if(p.t==='um')L.push([p.nm,p.rot===270?c[p.c]?'rechts':'links':p.rot===90?c[p.c]?'links':'rechts':!c[p.c]===(p.rot===180)?'unten':'oben']);if(byT('schalter'))L.push(['Schalter',c.sw?'Ein':'Aus']);
 if(byT('kern'))L.push(['Spule',has('coil')?'Magnet':'kein Magnet']);if(X.nr===46)L.push(['Klammer',c.clip?'klebt':'liegt da']);if(X.quer)L.push(['Dein Magnet',['weit weg','in der Nähe','ganz nah'][c.pos]]);if(X.schub)L.push(['Dein Magnet',['liegt bereit','klebt am Eisen','abgestossen'][c.pos]]);if(byT('relais'))L.push(['Relais',c.relay?'wach':'schläft']);for(const p of X.parts)if(p.t==='lamp')L.push([p.nm||'Lämpchen',p.c&&c.raus.includes(p.c)?'herausgedreht':matt(p)?'schwach':lit(p)?'leuchtet':'dunkel']);if(byT('motor')){const v=drive();L.push(['Motor',!v?'ohne Strom':Math.abs(v)<1?'langsam':X.auto?v>0?'vorwärts':'rückwärts':byT('prop')?'schnell':'läuft'])}for(const p of X.parts)if(p.t==='summer')L.push([p.nm||'Summer',a.some(i=>p.c?X.paths[i].buzz===p.c:X.paths[i].buzz)?'lärmt':'still']);
 if(X.dinge)L.push(['Dazwischen',c.nah?c.nah==='kabel'?'nichts':X.dinge.find(d=>d.g===c.nah).n.split(' ')[0]:'Luft']);if(X.rac)L.push(['Rotes Kabel',c.ab?'abgerissen':'steckt']);
 d.innerHTML=L.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}
function free(){clear();set({power:1});showState();save();panel('Frei spielen',X.free);
 setze('<dl id="live" class="st"></dl>');
 if(X.szene){table();stats();return}
 const lab=()=>S.slow?'Strom schneller':'Strom langsamer';btn(lab(),b=>{S.slow=S.slow?0:1;b.textContent=lab();save()});
 const arm=()=>{const h=[];
  for(const p of X.parts){const k=p.c||'btn';if(p.t==='taster')h.push([p.h,(p.nm||'Taster')+' drücken',()=>{c.flug=0;press(k);if(X.nr===46)c.clip=1;stats()},()=>release(k,X.flug?()=>{c.flug=1;later(()=>{c.flug=0;mW=0},2600)}:0)]);
   if(p.t==='um')h.push([p.h,p.nm+' umlegen',()=>{c[k]=c[k]?0:1;physics()}])}
  if(X.nr===107)for(const p of X.parts)if(p.t==='lamp')h.push([p.b,p.nm+' drehen',()=>{c.raus=c.raus.includes(p.c)?c.raus.replace(p.c,''):c.raus+p.c;physics()}]);
  if(byT('schalter'))h.push([byT('schalter').b,'Schalter umlegen',()=>{c.sw=c.sw?0:1;physics();if(X.schub)arm()}]);
  if(X.quer)h.push([querBox(),'Magnet schieben',()=>{c.pos=(c.pos+1)%3;physics();arm()}]);
  if(X.schub)h.push([querBox(),'Magnet umdrehen',()=>{c.dreh=c.dreh?0:1;c.pos=0;physics();arm()}]);
  if(X.stab)h.push([stabBox(),c.mag?'Magnet wegziehen':'Magnet hinschieben',()=>{c.mag=c.mag?0:1;physics();arm()}]);
  if(X.tuer)h.push([TUER,c.offen?'Türe schliessen':'Türe öffnen',()=>{c.offen=c.rac=c.offen?0:1;later(physics,300);arm()}]);
  if(X.gem)h.push([gemBox(),c.gem?'Diamant wegnehmen':'Diamant hinlegen',()=>{c.gem=c.gem?0:1;c.rac=c.gem?0:1;physics();arm()}]);
  if(X.dinge)for(const g of[...X.dinge.map(d=>d.g),'kabel'])if(g!=='kabel'||!c.nah||c.nah===g)h.push([dingBox(g),g==='kabel'?'Enden der Kabel':X.dinge.find(d=>d.g===g).n,()=>{c.nah=c.nah===g?'':g;const d=X.dinge.find(d=>d.g===c.nah);$('fb').textContent=c.nah?d?d.n+(d.leit?' leitet.':' leitet nicht.'):'Der Kreis ist zu.':'';$('path').innerHTML='';shape='-';later(physics,400);arm()}]);
  if(X.rac)h.push([[540,c.ab?600:340,200,120],c.ab?'Kabel anstecken':'Kabel abreissen',()=>{c.ab=c.rac=c.ab?0:1;physics();arm()}]);
  if(X.nr===1)h.push([byId('top').b,c.miss?'Teil anstecken':'Teil wegnehmen',()=>{c.miss=c.miss?'':'top';showState();physics();arm()}]);hits(h)};if(X.schub)btn('Magnet zurücklegen',()=>{c.pos=0;physics();arm()},'lite');arm();stats()}
/* Frei spielen am Tisch */
function table(){const tip=t=>{$('fb').textContent=t;$('fb').className=''},arm=()=>{showState();
  if(X.nr===42)hits(vis.filter(p=>p.g!=='magnet').map(p=>[gBox(p),p.n,()=>{c.nah=c.nah===p.g?'':p.g;tip(c.nah?p.n+(p.fe?': klebt!':': klebt nicht.'):'');arm()}]));
  else hits([['magnet','Magnet','mag','cl'],['klammer','Büroklammer','cl','mag']].map(([g,n,k,o])=>[gBox(byG(g)),n+(c[k]?' wegziehen':' hinschieben'),()=>{if(strich)return;c[k]=c[k]?0:1;c[o]=0;arm()}]))};
 if(X.nr===42){btn('Andere Dinge',()=>{c.mehr=c.mehr?0:1;c.nah='';tip('');arm()});btn('Papier dazwischen',b=>{c.papier=c.papier?0:1;b.textContent=c.papier?'Papier weg':'Papier dazwischen';paint()},'lite')}
 else{btn('Magnet umdrehen',()=>{c.dreh=c.dreh?0:1});btn('Klammer streichen',()=>{if(strich)return;c.mag=c.cl=0;arm();stroke(()=>{c.cm=1;tip('Jetzt ist die Klammer ein schwacher Magnet.')})})}
 arm()}
/* ---------- Karte ---------- */
/* b = Batterie (Mitte), pl/mi = Pole, z = Drehpunkt des Hebels, k = Plätze der Kreise, in = Weg vom Kreis zur ersten Station, out = Rückweg zum Minuspol, n = Plätze je Anzahl, e = Ecken vor einer Station */
const MAPS=[{v:[1040,775],b:[180,730],pl:[70,730],mi:[264,730],z:[70,335],k:[[175,100],[300,175],[300,325],[300,475],[175,588]],in:x=>[[390,x[1]],[390,130]],out:[[480,730]],
  n:{8:[[430,130],[600,130],[770,130],[940,130],[940,450],[770,450],[600,450],[430,450]],4:[[600,130],[920,130],[920,450],[600,450]],5:[[480,130],[700,130],[920,130],[820,450],[590,450]],6:[[480,130],[700,130],[920,130],[920,450],[700,450],[480,450]]},e:{5:{3:[920,450]}}},
 {v:[660,1030],b:[180,50],pl:[290,50],mi:[96,50],z:[330,70],k:[[74,195],[202,262],[330,262],[458,262],[586,195]],in:x=>[[x[0],378],[70,378],[70,480]],out:[[480,1000],[25,1000],[25,50]],
  n:{8:[[140,480],[330,480],[520,480],[520,668],[330,668],[140,668],[140,856],[330,856]],4:[[200,480],[480,480],[480,780],[200,780]],5:[[200,480],[480,480],[480,668],[200,668],[340,856]],6:[[200,480],[480,480],[480,668],[200,668],[200,856],[480,856]]},e:{5:{4:[200,856]}}}];
let mp=null,ring0=[],mL=0,zOld=null;
const ICO={stoss:'<rect x="-36" y="-9" width="26" height="18" fill="#4d4b57"/><rect x="10" y="-9" width="26" height="18" fill="#4d4b57"/><path d="M-10-9h5v18h-5zM5-9h5v18H5z" fill="#d8232a"/><path d="M-6-24h-20m7-6l-7 6 7 6M6-24h20m-7-6l7 6-7 6" stroke="#e8622c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-28 24h20m-7-6l7 6-7 6M28 24H8m7-6l-7 6 7 6" stroke="#2f7fd0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 halt:'<rect x="-30" y="-27" width="60" height="19" rx="9" fill="#d8232a"/><path d="M-19-17h38" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="-30" y="9" width="60" height="10" rx="3" fill="#8d90a0"/><rect x="-16" y="-1" width="32" height="30" rx="5" fill="#1d63bd"/><path d="M-8-1v30M0-1v30M8-1v30" stroke="#fff" stroke-width="4"/>',
 eigen:'<path d="M-34 6V-12h20M14-12H34V6" fill="none" stroke="#ffc400" stroke-width="6"/><rect x="-18" y="-22" width="36" height="17" rx="8" fill="#d8232a"/><path d="M-30 26H-14M14 26H30" stroke="#c58bff" stroke-width="6"/><rect x="-16" y="6" width="32" height="26" rx="5" fill="#1d63bd"/><path d="M-8 6v26M0 6v26M8 6v26" stroke="#fff" stroke-width="4"/>',
 prop:'<circle r="29" fill="none" stroke="#e8322c" stroke-width="6"/><path d="M0 0L-7-27H7zM0 0L27 8 20 20zM0 0L-27 8-20 20z" fill="#e8322c"/><circle r="8" fill="#a8161c"/>',
 tempo:'<path d="M-29 14a29 29 0 0 1 58 0" fill="none" stroke="#655c7a" stroke-width="8"/><path d="M12-14a29 29 0 0 1 17 28" fill="none" stroke="#e8622c" stroke-width="8"/><path d="M0 14L15-5" stroke="#2a2140" stroke-width="6" stroke-linecap="round"/><circle cy="14" r="6" fill="#2a2140"/>',
 auto:'<path d="M-28 6V-3l12-3 8-12H9l9 12 11 3v9z" fill="#2f7fd0"/><circle cx="-15" cy="8" r="8" fill="#2a2140"/><circle cx="16" cy="8" r="8" fill="#2a2140"/><path d="M-6 26h-20m7-6l-7 6 7 6M6 26h20m-7-6l7 6-7 6" stroke="#e8622c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 bremse:'<path d="M-13-31H13L31-13V13L13 31H-13L-31 13V-13z" fill="#d8232a"/><path d="M-9 12V-9M-1 10V-14M7 11V-11M14 13V-4M-9 6q-8-8-9 0 5 14 15 14 17 0 17-12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
 flug:'<ellipse cy="-8" rx="31" ry="10" fill="none" stroke="#e8322c" stroke-width="6"/><path d="M-26-8h52" stroke="#e8322c" stroke-width="7"/><path d="M0 30V12m-9 8l9-9 9 9M-20 30V18M20 30V18" stroke="#2f7fd0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 und:'<path d="M-40 0h80" stroke="#1d63bd" stroke-width="7"/><rect x="-34" y="-11" width="30" height="22" rx="9" fill="#1f9d3c"/><rect x="4" y="-11" width="30" height="22" rx="9" fill="#1f9d3c"/><path d="M-27-16h16M11-16h16" stroke="#0d5c20" stroke-width="7" stroke-linecap="round"/>',
 oder:'<path d="M-40 0h12v-16h56v16h12M-28 0v18h56V0" fill="none" stroke="#1d63bd" stroke-width="6"/><rect x="-17" y="-26" width="34" height="19" rx="8" fill="#1f9d3c"/><rect x="-17" y="9" width="34" height="19" rx="8" fill="#1f9d3c"/>',
 um:'<path d="M-32 0L14-30q10-4 10 8v44q0 12-10 8z" fill="#1f9d3c"/><path d="M-22 0h10L10-14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="16" r="4" fill="#fff"/>',
 treppe:'<path d="M-32 26V14h16V2h16v-12h16v-12h16v48z" fill="#8d889b"/><circle cx="-14" cy="-18" r="11" fill="#ffe95c" stroke="#d8232a" stroke-width="4"/>',
 ampel:'<rect x="-15" y="-34" width="30" height="68" rx="9" fill="#2a2140"/><circle cy="-21" r="8" fill="#ff4a3d"/><circle r="8" fill="#ffd92e"/><circle cy="21" r="8" fill="#3ddc5a"/>',
 kompass:'<circle r="29" fill="#2b2a35" stroke="#b9bcc6" stroke-width="5"/><g transform="rotate(35)"><path d="M-7 0L0-21 7 0z" fill="#e8322c"/><path d="M-7 0L0 21 7 0z" fill="#fff"/></g>',
 reed:'<rect x="-34" y="-20" width="68" height="25" rx="12" fill="#d8232a"/><path d="M-24-8h20l12-5M24-8H8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-9 12H9v11H-9z" fill="#d8232a"/><path d="M-9 23H9v9H-9z" fill="#4d4b57"/>',
 magnet:'<path d="M-18-24V2a18 18 0 0 0 36 0v-26" fill="none" stroke="#d8232a" stroke-width="14"/><path d="M-18-28v13M18-28v13" stroke="#b9bcc6" stroke-width="14"/>',
 lamp:'<circle r="19" fill="#ffe95c" stroke="#d8232a" stroke-width="6"/><path d="M-12-12L12 12M12-12L-12 12" stroke="#d8232a" stroke-width="6"/>',
 coil:'<rect x="-28" y="-6" width="56" height="12" rx="3" fill="#8d90a0"/><rect x="-17" y="-17" width="34" height="34" rx="5" fill="#1d63bd"/><path d="M-10-17v34M0-17v34M10-17v34" stroke="#fff" stroke-width="4"/>',
 relais:'<rect x="-27" y="-23" width="54" height="46" rx="8" fill="#d8232a"/><path d="M-15-14v28M4 0L18-13M-3 0h7M18 10v8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>',
 gem:'<path d="M-15-17h30l12 14-27 27-27-27z" fill="#4cc4ee"/><path d="M-15-17l15 14 15-14 12 14H-27z" fill="#9be4fb"/>',
 mem:'<path d="M-13 12V-2a13 13 0 0 1 26 0v14" fill="none" stroke="#655c7a" stroke-width="7"/><rect x="-22" y="-2" width="44" height="29" rx="6" fill="#1f9d3c"/><circle cy="11" r="5" fill="#fff"/>',
 kabel:'<path d="M-22-18C20-34 26 6-4 2S-16 34 22 18" fill="none" stroke="#d8232a" stroke-width="7" stroke-linecap="round"/><circle cx="-24" cy="-17" r="9" fill="#d8232a"/><circle cx="-24" cy="-17" r="4" fill="#fff"/><circle cx="25" cy="17" r="9" fill="#d8232a"/><circle cx="25" cy="17" r="4" fill="#fff"/>',
 leitet:'<path d="M-34 14H-20M20 14H34" stroke="#d8232a" stroke-width="7" stroke-linecap="round"/><path d="M-16 14H6" stroke="#8d90a0" stroke-width="7" stroke-linecap="round"/><ellipse cx="10" cy="14" rx="11" ry="8" fill="#8d90a0"/><circle cy="-14" r="13" fill="#ffe95c" stroke="#d8232a" stroke-width="4"/><path d="M-7-21L7-7M7-21L-7-7" stroke="#d8232a" stroke-width="4"/>',
 stolper:'<path d="M-34 22C-20 2-12 24 0 12" fill="none" stroke="#d8232a" stroke-width="6" stroke-linecap="round"/><path d="M14 24h20" stroke="#d8232a" stroke-width="6" stroke-linecap="round"/><path d="M-8-30v26q0 10 10 10h18q8 0 4-8-4-6-14-8v-20z" fill="#7b7689"/>',
 kette:'<path d="M-36-16Q0 18 36-16" fill="none" stroke="#1c5fb8" stroke-width="5" stroke-linecap="round"/><circle cx="-23" cy="2" r="9" fill="#ffe95c" stroke="#d8232a" stroke-width="3.5"/><circle cx="0" cy="11" r="9" fill="#ffe95c" stroke="#d8232a" stroke-width="3.5"/><circle cx="23" cy="2" r="9" fill="#ffe95c" stroke="#d8232a" stroke-width="3.5"/>',
 vier:'<circle cx="-15" cy="-15" r="11" fill="#fff" stroke="#d8232a" stroke-width="4"/><circle cx="15" cy="-15" r="11" fill="#ffe95c" stroke="#d8232a" stroke-width="4"/><circle cx="-15" cy="15" r="11" fill="#fff" stroke="#d8232a" stroke-width="4"/><circle cx="15" cy="15" r="11" fill="#fff" stroke="#d8232a" stroke-width="4"/>',
 ruf:'<g transform="translate(-17 9) scale(.6)"><path d="M-20 14v-12a20 20 0 0 1 40 0v12l6 8h-52z" fill="#ffc400" stroke="#c98a2c" stroke-width="6" stroke-linejoin="round"/><circle cy="28" r="6" fill="#c98a2c"/></g><g transform="translate(17 9) scale(.6)"><path d="M-20 14v-12a20 20 0 0 1 40 0v12l6 8h-52z" fill="#ffc400" stroke="#c98a2c" stroke-width="6" stroke-linejoin="round"/><circle cy="28" r="6" fill="#c98a2c"/></g><path d="M-16-19H16M9-26l7 7-7 7M-9-26l-7 7 7 7" fill="none" stroke="#e8622c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
 klingel:'<path d="M-20 14v-12a20 20 0 0 1 40 0v12l6 8h-52z" fill="#ffc400" stroke="#c98a2c" stroke-width="4" stroke-linejoin="round"/><circle cy="27" r="6" fill="#c98a2c"/><circle cy="-22" r="5" fill="#c98a2c"/>',
 telegraf:'<path d="M-24-30v60M24-30v60M-34-20h20M14-20h20" stroke="#9c6630" stroke-width="6" stroke-linecap="round"/><path d="M-24-14Q0 6 24-14" fill="none" stroke="#d8232a" stroke-width="4"/><circle cx="-9" cy="18" r="4" fill="#e8622c"/><path d="M1 18h12" stroke="#e8622c" stroke-width="8" stroke-linecap="round"/>',
 tresor:'<rect x="-31" y="-30" width="62" height="56" rx="8" fill="#655c7a"/><rect x="-23" y="-22" width="46" height="40" rx="4" fill="#b9bcc6"/><path d="M-22 26v7M22 26v7" stroke="#655c7a" stroke-width="10"/><circle cy="-2" r="12" fill="#fff" stroke="#2a2140" stroke-width="5"/><path d="M0-2V-19M0-2L15 7M0-2L-15 7" stroke="#2a2140" stroke-width="5" stroke-linecap="round"/>',
 tuer:'<path d="M-24 32V-32H24V32" fill="#b9824c" stroke="#7b5230" stroke-width="6"/><circle cx="-13" cy="-2" r="4" fill="#f0c65a"/><path d="M-19 10h12v9h-12z" fill="#d8232a"/><path d="M-19 19h12v9h-12z" fill="#4d4b57"/>',
 alarm:'<path d="M-18 14v-13a18 18 0 0 1 36 0v13z" fill="#e8622c"/><rect x="-26" y="13" width="52" height="11" rx="4" fill="#2a2140"/><path d="M0-31v7M-24-24l5 6M24-24l-5 6" stroke="#e8622c" stroke-width="5" stroke-linecap="round"/>'};
const stOf=nr=>ST.find(s=>s.nr===nr),kDone=k=>!k.bald&&k.nr.every(n=>finished(stOf(n)));
function map(){const box=$('map').getBoundingClientRect();mp=MAPS[box.width>box.height?0:1];const M=mp,[bx,by]=M.b,K=KR[S.k],L=K.nr.map(stOf),N=L.length+(K.bald||0),n=M.n[N],E=M.e[N]||{};$('map').setAttribute('viewBox','0 0 '+M.v.join(' '));
 const seg=[];let from=[M.pl,M.z,M.k[S.k],...M.in(M.k[S.k])];n.forEach((q,i)=>{seg.push([...from,...(E[i]?[E[i]]:[]),q]);from=[q]});seg.push([...from,[n[N-1][0],M.out[0][1]],...M.out.slice(1),M.mi]);
 const all=kDone(K),nx=L.findIndex(s=>!finished(s)),rest=KR.some(k=>!kDone(k)&&k!==K&&k.nr.some(q=>!finished(stOf(q)))),move=nx<0&&rest;ring0=[...seg.flat(),M.pl];mL=len(ring0);
 const ang=i=>Math.atan2(M.k[i][1]-M.z[1],M.k[i][0]-M.z[0])*57.2958,za=ang(S.k),zf=zOld??za,zl=Math.hypot(M.k[S.k][0]-M.z[0],M.k[S.k][1]-M.z[1])-88;zOld=za;
 $('map').innerHTML=seg.map((s,i)=>{const ok=i<L.length?finished(L[i]):all;return`<polyline points="${s}" fill="none" stroke="${ok?'#3d86e6':'#7a5fb5'}" stroke-width="${ok?26:12}" stroke-linejoin="round" stroke-linecap="round" ${ok?'':'stroke-dasharray="1 24"'}/>`+(ok?`<polyline points="${s}" fill="none" stroke="${all?'#ffc400':'#fff'}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`:'')}).join('')
 +`<g id="mflow">${all?Array.from({length:Math.round(mL/70)},()=>'<path d="M-11-14L14 0-11 14-5 0z" fill="#ffe14a" stroke="#4a2a00" stroke-width="3" stroke-linejoin="round"/>').join(''):''}</g>
 <g transform="translate(${bx} ${by}) rotate(${M.pl[0]<bx?-90:90}) scale(1 1.15)"><rect x="-34" y="-70" width="68" height="140" rx="12" fill="#2b2a35"/><rect x="-34" y="-70" width="68" height="46" rx="12" fill="#e2a13a"/><rect x="-12" y="-82" width="24" height="14" rx="4" fill="#b9b5c6"/><path d="M-11-47h22M0-58v22M0 34v22" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`
 +KR.map((k,i)=>{const[x,y]=M.k[i],me=i===S.k,ok=kDone(k);return`<g role="button" tabindex="0" data-k="${i}" aria-label="Stromkreis ${k.name}${me?', gewählt':''}${ok?', geschafft':''}" transform="translate(${x} ${y})">${move&&!me&&!ok&&k.nr.some(q=>!finished(stOf(q)))?'<circle class="glow" r="67" fill="none" stroke="#ffc400" stroke-width="8"/>':''}<rect x="-54" y="-49" width="108" height="108" rx="26" fill="#241344"/><rect x="-54" y="-54" width="108" height="108" rx="26" fill="${ok?'#ffe95c':me?'#fbf8f2':'#b7a6d8'}"/><g transform="scale(1.25)">${ICO[k.ic]}</g><text y="${i||M.v[0]<M.v[1]?88:-68}" text-anchor="middle">${k.name}</text></g>`}).join('')
 +`<g id="hebel" style="transform-origin:${M.z[0]}px ${M.z[1]}px;transform:rotate(${zf}deg)" pointer-events="none"><line x1="${M.z[0]}" y1="${M.z[1]}" x2="${M.z[0]+zl}" y2="${M.z[1]}" stroke="#241344" stroke-width="34" stroke-linecap="round"/><line x1="${M.z[0]}" y1="${M.z[1]}" x2="${M.z[0]+zl}" y2="${M.z[1]}" stroke="#e8622c" stroke-width="24" stroke-linecap="round"/></g><circle cx="${M.z[0]}" cy="${M.z[1]}" r="21" fill="#fff" stroke="#241344" stroke-width="6" pointer-events="none"/>`
 +n.map(([x,y],i)=>{const s=L[i];if(!s)return`<g transform="translate(${x} ${y})" opacity=".55"><circle r="50" fill="#4b3080" stroke="#7a5fb5" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/><text y="9" text-anchor="middle">bald</text></g>`;
  const ok=finished(s),w=s.name.split(' '),two=s.name.length>15?[w.slice(0,-1).join(' '),w.at(-1)]:[s.name];return`<g role="button" tabindex="0" data-nr="${s.nr}" aria-label="Station ${i+1}: ${s.name}${ok?', geschafft':''}" transform="translate(${x} ${y})">${i===nx?'<circle class="glow" r="69" fill="none" stroke="#ffc400" stroke-width="8"/>':''}<circle cy="6" r="56" fill="#241344"/><circle r="56" fill="#fbf8f2"/><g transform="scale(1.25)">${ICO[s.ic]}</g>
  <circle cx="-42" cy="-42" r="21" fill="${ok?'#2f9a45':'#e8622c'}"/>${ok?'<path d="M-52-42l7 8 13-15" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>':`<text x="-42" y="-33" text-anchor="middle" style="stroke:none">${i+1}</text>`}${two.map((q,k)=>`<text y="${90+k*26}" text-anchor="middle">${q}</text>`).join('')}</g>`}).join('');
 if(zf!==za){$('hebel').getBoundingClientRect();$('hebel').style.transform=`rotate(${za}deg)`}
 $('hint').textContent=(all?'Der Kreis ist zu. Der Strom fliesst!':K.bald?'Hier kommen noch Stationen dazu.':`Schliesse den Kreis «${K.name}»! Dann fliesst der Strom.${K.dazu?' '+K.dazu:''}`)+(move?' Lege jetzt den Hebel um.':'');
 const act=(q,f)=>document.querySelectorAll('#map ['+q+']').forEach(g=>{g.onclick=()=>f(g);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f(g)}}});
 act('data-nr',g=>open(+g.dataset.nr));act('data-k',g=>{S.k=+g.dataset.k;save();map()})}
function loop(){const f=$('mflow');if(!f)return;const n=f.children.length;for(let i=0;i<n;i++){const[x,y,r]=pos(ring0,(i*mL/n+T)%mL);f.children[i].setAttribute('transform',`translate(${x} ${y}) rotate(${r})`)}}
/* ---------- Lupe und Blick ins Relais ---------- */
let zpath=null,zon=0;
const arrow='<path d="M-11-14L14 0-11 14-5 0z" fill="#ffe14a" stroke="#4a2a00" stroke-width="3" stroke-linejoin="round"/>';
const big=(t,cx,cy,k,x=500,y=350)=>`<g transform="translate(${x-cx*k} ${y-cy*k}) scale(${k})">${D[t]()}</g>`;
const winding=(x,y,w,h,n)=>`<rect x="${x-6}" y="${y}" width="${w+12}" height="${h}" rx="10" fill="#8a4a1c"/>`+Array.from({length:n},(_,i)=>`<rect class="wind" x="${x-14}" y="${y+4+i*(h-8)/n}" width="${w+28}" height="${(h-8)/n-3}" rx="7"/>`).join('');
const knopf=(x,y)=>`<g class="zcap"><rect x="${x-46}" y="${y-62}" width="92" height="40" rx="12" fill="#0d5c20" stroke="#fff" stroke-width="5"/></g><rect x="${x-80}" y="${y-30}" width="160" height="60" rx="28" fill="#1f9d3c" stroke="#fff" stroke-width="5"/>`;
const birne=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle class="zhalo" cy="-40" r="120" fill="#ffd92e"/><path d="M0-130a88 88 0 0 0-44 164v36h88v-36a88 88 0 0 0-44-164z" fill="#f4f6ff" stroke="#8d90a0" stroke-width="7"/><path d="M-20 66v-70l-14-40 11 14 11-18 12 18 12-18 11 18 11-14-14 40v70" fill="none" class="glut" stroke-width="6" stroke-linejoin="round"/><rect x="-46" y="70" width="92" height="56" rx="8" fill="#b9bcc6"/><path d="M-46 88h92M-46 106h92" stroke="#7b7e8c" stroke-width="6"/><rect x="-18" y="126" width="36" height="16" rx="5" fill="#2b2a35"/></g>`;
/* Liegende Batterie, Plus links: Anschlüsse bei x-95 und x+95 */
const zelle=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-95" y="-11" width="16" height="22" rx="4" fill="#8d8a96"/><rect x="-82" y="-32" width="177" height="64" rx="12" fill="#2b2a35"/><rect x="-82" y="-32" width="58" height="64" rx="12" fill="#e2a13a"/><path d="M-53-12v24M-65 0h24M52 0h24" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`;
const draht=(...p)=>p.map(q=>`<path d="M${q.map(v=>v.join(' ')).join('L')}" fill="none" stroke="#1d63bd" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
/* Ein-Aus-Schalter im Schema: Anschlüsse bei x-110 und x+110 */
const kipp=(x,y)=>big('schalter',300,300,1.1,x,y);
/* Kreis um ein Teil der Lupe: Batterie und Lämpchen unten, a und b = Anschlüsse links und rechts, m = Weg durch das Teil, on = Strom fliesst von Anfang an */
const lupKreis=(s,a,b,m=[],on=0)=>({s:draht([[235,653],[90,653],[90,a[1]],a],[b,[910,b[1]],[910,680],[720,680]],[[425,653],[692,653]])+zelle(330,653)+birne(720,595,.6)+s,p:[[235,653],[90,653],[90,a[1]],...m,[910,b[1]],[910,680],[720,680],[720,653],[235,653]],on});
/* Schema des offenen Relais, 1000 x 700: Lämpchen-Kreis über den Hebel, Spulen-Kreis über den Taster, eine Batterie */
const inside=()=>`${draht([[645,610],[620,610],[620,675],[50,675],[50,250],[150,250]],[[620,610],[620,540],[600,540]],[[440,540],[414,540]],[[414,432],[975,432]],[[935,222],[975,222],[975,610],[835,610]])}<circle cx="620" cy="610" r="13" fill="#1d63bd"/><circle cx="975" cy="432" r="13" fill="#1d63bd"/>
 <path d="M150 262V588H340" fill="none" stroke="#6b6e7c" stroke-width="28" stroke-linejoin="round"/><g data-r="coil"><rect x="312" y="280" width="56" height="320" fill="#9a9dab"/><rect x="292" y="266" width="96" height="26" rx="5" fill="#b9bcc6"/>${winding(280,340,120,220,8)}</g>
 <path d="M790 330V275" stroke="#c98a2c" stroke-width="22"/><rect x="762" y="268" width="56" height="16" rx="7" fill="#f0c65a"/>
 <path d="M790 70V166M790 78H900V196" stroke="#c98a2c" stroke-width="22" fill="none" stroke-linejoin="round"/><rect x="762" y="160" width="56" height="16" rx="7" fill="#f0c65a"/>
 <g data-r="spring"><rect x="530" y="52" width="100" height="18" rx="6" fill="#6b6e7c"/><path class="zspring" d="M580 70v14l-26 12 52 16-52 16 52 16-52 16 52 16-26 12v44" fill="none" stroke="#6b6e7c" stroke-width="8" stroke-linejoin="round"/></g>
 <g class="zarm" data-r="arm"><rect x="140" y="238" width="680" height="24" rx="8" fill="#b9bcc6" stroke="#6b6e7c" stroke-width="3"/><rect x="762" y="230" width="56" height="40" rx="8" fill="#f0c65a"/></g><circle cx="150" cy="250" r="15" fill="#2b2a35"/>
 <g transform="rotate(180 900 296)">${birne(900,296,.75)}</g>${knopf(520,540)}${zelle(740,610)}`;
/* Wege im Relais: INL = Hebel oben, INP = Taster gedrückt */
const INL=[[645,610],[620,610],[620,675],[50,675],[50,250],[150,250],[790,194],[790,78],[900,78],[900,222],[975,222],[975,610],[645,610]],INP=[[645,610],[620,610],[620,540],[340,540],[340,432],[975,432],[975,610],[645,610]];
/* Schema des offenen Motors */
const innen=()=>`${draht([[405,640],[180,640],[180,270],[440,270]],[[560,270],[820,270],[820,640],[780,640]],[[620,640],[595,640]])}<circle cx="500" cy="270" r="222" fill="#e3e2e6" stroke="#b9bcc6" stroke-width="8"/>${draht([[290,270],[440,270]],[[560,270],[710,270]])}
 <path d="M349 163A185 185 0 0 1 651 163" fill="none" stroke="#d8232a" stroke-width="50"/><path d="M349 377A185 185 0 0 0 651 377" fill="none" stroke="#4d4b57" stroke-width="50"/><g font-size="40" font-weight="700" fill="#fff" text-anchor="middle"><text x="500" y="99">N</text><text x="500" y="469">S</text></g>
 <g class="zrot"><rect x="482" y="128" width="36" height="284" rx="8" fill="#9a9dab"/>${winding(463,150,74,84,3)}${winding(463,306,74,84,3)}</g><path d="M446 246v48M554 246v48" stroke="#2b2a35" stroke-width="16"/><circle cx="500" cy="270" r="44" fill="#f0c65a" stroke="#c98a2c" stroke-width="6"/><circle cx="500" cy="270" r="15" fill="#2b2a35"/>${knopf(700,640)}${zelle(500,640)}`;
const INM=[[405,640],[180,640],[180,270],[820,270],[820,640],[405,640]];
const Z={
 prop:()=>({s:`<g transform="translate(500 350) scale(2.3)"><g class="zprop">${D.prop()}</g></g>`,p:[[0,0],[1,0]]}),
 batt:()=>({s:draht([[615,560],[850,560],[850,452]],[[882,419],[955,419],[955,140],[615,140]])+birne(850,350,.7)+big('batt',145,400,2.1),p:[[615,560],[850,560],[850,419],[955,419],[955,140],[615,140],[615,560]],on:1}),
 lamp:()=>({s:draht([[235,616],[130,616],[130,474],[500,474]],[[560,407],[870,407],[870,616],[780,616]],[[560,616],[425,616]])+birne(500,270,1.4)+zelle(330,616)+kipp(670,616),p:[[235,616],[130,616],[130,474],[500,474],[500,407],[870,407],[870,616],[235,616]],sw:[670,616]}),
 taster:()=>lupKreis(big('taster',300,300,2.4,500,190),[260,190],[740,190]),
 schalter:()=>lupKreis(big('schalter',300,300,2.4,500,190),[260,190],[740,190]),
 um:()=>({s:draht([[325,640],[120,640],[120,270],[255,270]],[[405,120],[560,120],[560,168],[622,168]],[[405,420],[560,420],[560,468],[622,468]],[[650,195],[650,230],[880,230],[880,640],[515,640]],[[650,495],[650,530],[880,530]])+zelle(420,640)
  +`<g class="nur0">${birne(650,110,.6)}</g><g class="nur1">${birne(650,410,.6)}</g>`+big('um',250,300,1.5,330,270),p:[[325,640],[120,640],[120,270],[337,270],[405,213],[405,120],[560,120],[560,168],[650,168],[650,230],[880,230],[880,640],[325,640]],q:[[325,640],[120,640],[120,270],[337,270],[405,327],[405,420],[560,420],[560,468],[650,468],[650,530],[880,530],[880,640],[325,640]]}),
 reed:()=>lupKreis(big('reed',700,700,2.4,500,190)+'<g class="zmag"><rect x="380" y="466" width="120" height="58" fill="#d8232a"/><rect x="500" y="466" width="120" height="58" fill="#4d4b57"/><text x="440" y="509" font-size="40" font-weight="700" fill="#fff" text-anchor="middle">N</text><text x="560" y="509" font-size="40" font-weight="700" fill="#fff" text-anchor="middle">S</text></g>',[260,190],[740,190]),
 summer:()=>({s:`${draht([[235,616],[130,616],[130,510],[330,510]],[[670,510],[870,510],[870,616],[780,616]],[[560,616],[425,616]])}${zelle(330,616)}${kipp(670,616)}<path d="M270 545V330a40 40 0 0 1 40-40h380a40 40 0 0 1 40 40v215z" fill="#2b2a35"/><rect x="300" y="320" width="400" height="210" rx="16" fill="#e3e2e6"/><rect x="455" y="284" width="90" height="42" fill="#e3e2e6"/><path d="M300 425h30M670 425h30" stroke="#6b6e7c" stroke-width="26"/><g class="zplate"><rect x="322" y="414" width="356" height="16" rx="6" fill="#f0c65a"/><rect x="400" y="402" width="200" height="12" rx="4" fill="#fff" stroke="#8d90a0" stroke-width="3"/></g><g class="zwaves" fill="none" stroke="#e8622c" stroke-width="14" stroke-linecap="round"><path d="M440 230q60-50 120 0M400 180q100-84 200 0M360 130q140-118 280 0"/></g>`,p:[[235,616],[130,616],[130,510],[870,510],[870,616],[235,616]],hide:[270,730,510],sw:[670,616]}),
 spule:()=>({s:`${draht([[330,470],[330,540],[100,540],[100,616],[150,616]],[[550,470],[550,540],[800,540],[800,616],[710,616]],[[490,616],[340,616]])}${zelle(245,616)}${kipp(600,616)}<rect x="150" y="318" width="590" height="64" rx="8" fill="#b9bcc6" stroke="#8d90a0" stroke-width="4"/><rect x="300" y="230" width="280" height="240" rx="12" fill="#8a4a1c"/>${Array.from({length:9},(_,i)=>`<rect class="wind" x="${304+i*31}" y="216" width="25" height="268" rx="10"/>`).join('')}<g class="zfield" fill="none" stroke="#e8622c" stroke-width="10" stroke-linecap="round"><path d="M770 290q34 60 0 120M130 290q-34 60 0 120"/></g><g class="zclip"><path d="M850 336H772a24 24 0 0 0 0 48H862a34 34 0 0 0 0-68H790" fill="none" stroke="#5a5a68" stroke-width="11" stroke-linecap="round"/></g>`,p:[[150,616],[100,616],[100,540],[330,540],[330,350],[550,350],[550,540],[800,540],[800,616],[150,616]],sw:[600,616]}),
 leiste:k=>{const n=Math.min(k,3),x=i=>500+(i-(n-1)/2)*280,L=x(0),r=x(n-1),stud=(x,y)=>`<rect x="${x-34}" y="${y}" width="68" height="34" rx="9" fill="#dfe1ea" stroke="#8d90a0" stroke-width="4"/>`;
  return lupKreis(`<g transform="translate(0 -110)"><rect x="130" y="560" width="740" height="50" rx="8" fill="#d2cedd"/>`+(n===3?`<rect x="430" y="462" width="140" height="70" rx="16" fill="#7fa9e0"/>${stud(500,432)}<path d="M466 532v28h68v-28" fill="#8d90a0"/>`:'')
  +[L,r].map(q=>`<rect x="${q-60}" y="440" width="120" height="92" rx="16" fill="#d8232a"/>${stud(q,410)}<rect x="${q-34}" y="530" width="68" height="30" fill="#8d90a0"/>`).join('')
  +`<rect x="${L-75}" y="300" width="${r-L+150}" height="80" rx="30" fill="#1d63bd" stroke="#fff" stroke-width="5"/>`+Array.from({length:n},(_,i)=>stud(x(i),268)).join('')+[L,r].map(q=>`<rect x="${q-44}" y="376" width="88" height="40" rx="8" fill="#17509b"/>`).join('')
  +(n===3?'<text x="500" y="420" text-anchor="middle" font-size="30" font-weight="700" fill="#c4472f">Lücke</text>':'')+Array.from({length:n===3?3:0},(_,i)=>`<path d="M${x(i)} 180v60m-20-20l20 20 20-20" fill="none" stroke="#2f9a45" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`).join('')+'</g>'+(n>1?'':draht([[500,165],[500,110],[520,110]])),[L-60,376],n>1?[r+60,376]:[500,110],n>1?[[L,376],[L,230],[r,230],[r,376]]:[[500,376],[500,110]],1)}};
Z.kern=Z.spule;
Z.kabel=()=>lupKreis(`<g transform="translate(60 -50) scale(.85)"><path d="M60 350H640" stroke="#8e1319" stroke-width="190"/><path d="M60 350H640" stroke="#d8232a" stroke-width="170"/><path d="M60 300H640" stroke="#fff" stroke-width="16" opacity=".25"/><ellipse cx="640" cy="350" rx="34" ry="90" fill="#a8161c"/>${[-44,-22,0,22,44].map((y,i)=>`<path d="M640 ${350+y}H${900-Math.abs(i-2)*24}" stroke="${i%2?'#e09a56':'#c9772e'}" stroke-width="21" stroke-linecap="round"/>`).join('')}<g font-size="34" font-weight="700" fill="#2a2140" text-anchor="middle"><text x="340" y="200">Kunststoff</text><text x="790" y="250">Draht aus Metall</text></g></g>`,[112,247.5],[820,247.5],[],1);
function zoomFlow(){const f=$('zf');if(!f||!zpath)return;const P=zpath.q&&zon?zpath.q:zpath.p,L=len(P),e=f.children,n=Math.min(e.length,Math.round(L/85)),d=zpath.hide;
 for(let i=0;i<e.length;i++){const[x,y,r]=pos(P,(i*L/n+T)%L);e[i].setAttribute('transform',`translate(${x} ${y}) rotate(${r})`);e[i].setAttribute('opacity',i<n&&(zon||zpath.q)&&!(d&&x>d[0]&&x<d[1]&&y===d[2])?1:0)}}
function zoom(z,extra=''){zpath=z;$('zoom').innerHTML=`<rect x="8" y="8" width="984" height="684" rx="34" fill="#efedf3"/>${z.s}<g id="zf" pointer-events="none">${arrow.repeat(Math.round(Math.max(len(z.p),z.q?len(z.q):0)/85))}</g>${extra}<g id="zh"></g>`;$('board').style.display='none';$('zoom').removeAttribute('hidden');zset(z.on||0)}
function zset(v){zon=v;$('zoom').classList.toggle('on',!!v)}
function unzoom(){delete $('zoom').dataset.inv;$('zoom').setAttribute('hidden','');$('zoom').innerHTML='';zpath=null;$('board').style.display=''}
const halt=()=>{stop();clear();unzoom()};
const zhit=(b,label,f)=>{$('zh').innerHTML=`<g role="button" tabindex="0" aria-label="${label}"><rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="40" fill="transparent"/>${ring(b)}</g>`;const g=$('zh').firstChild;g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}};
function pick(){halt();tool('tL');panel('Lupe','Tippe auf ein Teil. Dann siehst du es ganz gross.');
 const L=vis.slice().sort((p,q)=>p.l-q.l||q.b[2]*q.b[3]-p.b[2]*p.b[3]);hits(L.map(p=>[p.h||p.b,p.n,()=>detail(p),0,0]));
 $('over').innerHTML=L.filter(p=>!p.w).map(p=>ring(p.kab?p.h:p.b)).join('');btn('Lupe weglegen',()=>resume())}
function detail(p){if(BLICK[p.t]){look(0,()=>pick(),p.t);return}
 clear();const key=p.kab?'kabel':p.w?p.k<3?'leiste'+p.k:'leiste':p.t,q=LUPE[key];zoom(p.w?Z.leiste(p.k):Z[p.kab?'kabel':p.t]());panel(p.n,q.t);
 if(q.a){btn(q.a,b=>{zset(zon?0:1);b.textContent=zon?q.b:q.a});
  /* Der Schalter im Bild tut dasselbe wie der Knopf */
  if(zpath.sw){const[x,y]=zpath.sw;zhit([x-170,y-62,340,122],'Schalter',()=>$('panel').querySelector('[data-f]').click())}}
 btn('Anderes Teil',pick,q.a?'lite':'big');btn('Lupe weglegen',()=>resume(),'lite')}
const BLICK={relais:{L:LOOK,s:inside,p:INL,q:INP,lid:()=>big('relais',500,400,2.25),ring:{coil:[250,250,180,330],arm:[110,150,730,130],spring:[520,36,120,210]},hit:[412,464,216,122]},
 motor:{L:LOOKM,s:innen,p:INM,hide:[420,580,270],lid:()=>big('motor',700,400,2.2),ring:{mag:[265,34,470,472],rotor:[430,110,140,320]},hit:[592,562,216,122]}};
function look(i,done,kind='relais'){halt();tool('tL');const V=BLICK[kind],LK=V.L,n=LK.length,s=LK[i];
 const lid=`<g class="zlid"><rect x="8" y="8" width="984" height="684" rx="34" fill="#4d2f86"/>${V.lid()}</g>`;
 const z={s:V.s(),p:V.p,q:V.q,hide:V.hide};
 if(s.sym){z.s=`<g transform="translate(20 130) scale(.55)">${inside()}</g><g transform="translate(${775-500*1.25} ${330-400*1.25}) scale(1.25)">${D.relais()}</g>`;for(const k of['p','q'])z[k]=z[k].map(([x,y])=>[20+x*.55,130+y*.55])}
 zoom(z,s.open?'':lid);if(V.q)$('zoom').dataset.inv=1;zset(s.on||0);
 if(s.ring){const R=V.ring[s.ring];$('zh').innerHTML=ring(R)}
 panel(s.h,s.t,{n,i});const next=()=>look(i+1,done,kind),go1=()=>{$('zh').innerHTML='';busy=1};busy=0;
 if(s.act==='lid')zhit([180,30,640,640],'Deckel öffnen',()=>{if(busy)return;go1();$('zoom').classList.add('auf');later(()=>{$('zoom').classList.remove('auf');next()},900)});
 else if(s.act)zhit(V.hit,'Taster',()=>{if(busy)return;go1();zset(s.act==='on'?1:0);later(next,1300)});
 else if(s.sym){btn('Drücken',b=>{zset(zon?0:1);b.textContent=zon?'Loslassen':'Drücken'},'big');btn('Fertig',done,'big alt')}
 else btn(i<n-1?'Weiter':'Fertig',i<n-1?next:done);
 if(i)btn('Zurück',()=>look(i-1,done,kind),'lite');else btn('Überspringen',done,'lite')}
/* ---------- Von vorn ---------- */
function again(){halt();tool('tR');const m=me(),n=[X.tab||'Bauen','Testen','Rätsel','Frei spielen'][S.tab],K=['build','step','quiz'][S.tab];
 panel('Von vorn?','Was möchtest du nochmals machen?');
 btn('Nur «'+n+'»',()=>{if(K){m[K]=0;m.done[S.tab]=0;if(!S.tab)vorOk=0}go(S.tab)});
 btn('Die ganze Station',()=>{delete S.p[X.nr];open(S.st)});
 btn('Nein, weiter wie bisher',()=>resume(),'lite')}
/* ---------- Navigation ---------- */
const views=[build,test,riddle,free],navEl=document.querySelector('nav');
const show=v=>{for(const i of['home','play','eltern'])$(i).hidden=i!==v;navEl.hidden=v!=='play'};
const tool=id=>{for(const i of['tL','tR'])$(i).setAttribute('aria-current',i===id);if(id)[0,1,2,3].forEach(i=>$('t'+i).setAttribute('aria-current',false))};
function nav(){const d=me().done;tool('');[0,1,2,3].forEach(i=>{const b=$('t'+i);b.setAttribute('aria-current',S.tab===i);b.classList.toggle('done',!!d[i])})}
function go(i){guess='';unzoom();S.tab=i;set({});views[i]();nav();save()}
const resume=()=>go(S.tab);
function open(nr,tab){vorOk=0;S.st=nr;S.k=Math.max(0,KR.findIndex(k=>k.nr.includes(nr)));X=stOf(nr);$('board').setAttribute('viewBox',X.gem?'0 0 1090 960':X.tuer?'0 0 1420 780':X.platten?.length>1?'0 0 1090 1170':'0 0 1090 780');$('boden').style.display=X.gem?'':'none';$('board').setAttribute('aria-label',(X.szene?'Tisch: ':'Steckplatte: ')+X.name);
 for(const i of['gem','rac'])$(i).style.display=X.gem||(X.rac||X.tuer||X.nr===108)&&i==='rac'?'':'none';$('clip').style.display=X.nr===46?'':'none';{const u=byT('summer');if(u)$('waves').setAttribute('transform',`translate(${u.x+turn(u.rot,0,100)[0]-700} ${u.y+turn(u.rot,0,100)[1]-400}) rotate(${u.rot||0} 700 400)`)}$('stab').style.display=X.stab?'':'none';$('tuer').style.display=X.tuer?'':'none';$('quer').style.display=X.quer||X.schub?'':'none';qA=0;{$('brett').innerHTML=(X.platten||[{x:0,y:0,c:10,r:7}]).map(platte).join('');if(X.szene)document.querySelector('.loch').style.display='none';$('dinge').innerHTML=(X.dinge||[]).map(d=>`<g data-d="${d.g}">${G[d.g][2]}</g>`).join('');dA={};kA={}}$('tL').style.display=X.szene?'none':'';$('t0').textContent=X.tab||'Bauen';for(const p of X.parts)p.a=0;nA=nV=mW=mA=mF=0;aX=545;$('auto').style.display=X.auto?'':'none';$('dreh').innerHTML='';show('play');const neu=!S.p[nr],m=me();
 /* gleicher Aufbau wie an der Station davor: nicht nochmals bauen */
 if(neu&&X.wie&&S.p[X.wie]?.done[0]){m.build=X.parts.length;m.done[0]=1}
 go(tab??(m.done[0]?m.done[1]?m.done[2]?3:2:1:0));if(X.look&&!m.look)look(0,()=>{m.look=1;resume()},X.look)}
function home(){halt();set({});S.st=0;save();show('home');map()}
[0,1,2,3].forEach(i=>$('t'+i).onclick=()=>go(i));
$('tL').onclick=pick;$('tR').onclick=again;$('tH').onclick=home;$('noE').onclick=home;
$('toE').onclick=()=>{show('eltern');wipe(0)};
let armed=0;const wipe=v=>{armed=v;$('allE').textContent=v?'Wirklich alles löschen':'Ganze Reise zurücksetzen';$('noA').hidden=!v};
$('allE').onclick=()=>{if(!armed){wipe(1);return}S.p={};S.tab=S.k=0;save();wipe(0);home()};$('noA').onclick=()=>wipe(0);
const fit=()=>{const e=$('panel');e.classList.remove('tight');if(e.scrollHeight>e.clientHeight+1)e.classList.add('tight')};
addEventListener('resize',()=>{fit();if(!$('home').hidden)map()});
if(stOf(S.st))open(S.st,S.tab);else home();
requestAnimationFrame(frame);
/* Zuletzt, weil hier nur die Schriftgrösse davon abhängt */
fit();new MutationObserver(fit).observe($('panel'),{childList:true,characterData:true,subtree:true});
}
