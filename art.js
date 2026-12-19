/* Marvel Tracker poster artwork: an original illustrated poster for every title.
   window.ART(item, groups) returns an SVG string. */
(function(){
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rng=seed=>{let x=seed||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return((x>>>0)%10000)/10000}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* palettes: top, bottom, light, ink */
const P={steel:['#3667ad','#0a1430','#cfe6ff','#050b1c'],red:['#c01a22','#260407','#ffd6a8','#160203'],gold:['#cf8f16','#2a1803','#ffe9a8','#160c01'],
 violet:['#6a32b0','#12061f','#e6ccff','#0a0314'],teal:['#11847f','#031d1c','#b0fff4','#021212'],emerald:['#228a43','#051709','#c2ffd1','#030d06'],
 crimson:['#9c1233','#1a0208','#ffbccb','#100105'],night:['#2b3870','#060914','#cfd9ff','#03050d'],orange:['#d95c1c','#280b02','#ffd5b0','#170601'],
 ice:['#5f97ba','#0c1a24','#ebf8ff','#061018'],noir:['#5a5a5a','#080808','#f4f4f4','#000000'],magenta:['#b0237f','#200317','#ffc8ee','#12010d'],
 sand:['#bb9250','#271a08','#fff2d1','#160e03'],toxic:['#6a9a14','#101a02','#e9ffa6','#091001'],ocean:['#1667a6','#03142a','#bfe8ff','#020a16']};
const LINE=(p,w)=>`fill="none" stroke="${p[2]}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"`;
const FIG='M-8-60a8 8 0 1 1 16 0a8 8 0 1 1-16 0M-11-48h22l5 44h-6l-3 48h-7l-1-38-1 38h-7l-3-48h-6z';
const fig=(x,y,s,c)=>`<path d="${FIG}" transform="translate(${x} ${y}) scale(${s})" fill="${c}"/>`;
function skyline(r,p,base,h,op){let d='',x=0;while(x<200){const w=10+r()*20,hh=h*.35+r()*h;d+=`M${x.toFixed(0)} 300V${(base-hh).toFixed(0)}h${w.toFixed(0)}V300z`;x+=w+1}return `<path d="${d}" fill="${p[3]}" opacity="${op||1}"/>`}
function stars(r,p,n,maxY){let s='';for(let k=0;k<n;k++)s+=`<circle cx="${(r()*200).toFixed(0)}" cy="${(r()*maxY).toFixed(0)}" r="${(r()*1.5+.3).toFixed(1)}" fill="${p[2]}" opacity="${(.4+r()*.6).toFixed(2)}"/>`;return s}
const glow=(id,x,y,rad,c,o)=>`<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${rad}" fill="url(#${id})"/>`;
const bolt=(x,y,s,c,w)=>`<path d="M${x} ${y}l${-14*s} ${34*s}h${12*s}l${-10*s} ${36*s}l${30*s}-${46*s}h${-13*s}l${12*s}-${24*s}z" fill="${c}" opacity="${w||1}"/>`;

const M={
 hammer:(p,r,u)=>glow(u+'a',100,105,90,p[2],.55)+bolt(40,20,1,p[2],.8)+bolt(165,40,.8,p[2],.6)+
  `<g transform="rotate(-18 100 120)"><rect x="94" y="110" width="12" height="80" rx="3" fill="${p[3]}"/><rect x="66" y="80" width="68" height="38" rx="5" fill="${p[3]}"/><rect x="70" y="84" width="60" height="6" fill="${p[2]}" opacity=".35"/><circle cx="100" cy="194" r="7" fill="${p[3]}"/></g>`,
 web:(p,r,u)=>{let s=glow(u+'a',100,70,110,p[2],.3);for(let k=0;k<9;k++){const a=Math.PI*(.05+k*.11);s+=`<path d="M100 -10L${(100+Math.cos(a)*260).toFixed(0)} ${(-10+Math.sin(a)*260).toFixed(0)}" ${LINE(p,1)} opacity=".55"/>`}
  for(let q=1;q<6;q++){let d='';for(let k=0;k<9;k++){const a=Math.PI*(.05+k*.11),rr=q*34;d+=(k?'L':'M')+(100+Math.cos(a)*rr).toFixed(0)+' '+(-10+Math.sin(a)*rr).toFixed(0)}s+=`<path d="${d}" ${LINE(p,1)} opacity=".45"/>`}
  return s+skyline(r,p,230,120)+`<path d="M100 -10V150" ${LINE(p,1.2)}/>`+fig(100,190,.62,p[3])},
 claws:(p,r,u)=>glow(u+'a',100,120,100,p[2],.35)+[0,1,2].map(k=>`<path d="M${52+k*30} 40 Q${80+k*30} 120 ${70+k*30} 210" fill="none" stroke="${p[2]}" stroke-width="7" stroke-linecap="round"/>`).join('')+`<path d="M0 235 L70 205 L140 225 L200 200 V300 H0Z" fill="${p[3]}"/>`,
 sun:(p,r,u)=>`<circle cx="100" cy="125" r="62" fill="${p[2]}" opacity=".85"/>`+[0,1,2].map(k=>`<path d="M${58+k*30} 60 Q${86+k*30} 130 ${76+k*30} 200" fill="none" stroke="${p[3]}" stroke-width="6" stroke-linecap="round"/>`).join('')+`<path d="M0 240 L40 215 L60 225 L100 200 L140 222 L200 205 V300 H0Z" fill="${p[3]}"/>`,
 swords:(p,r,u)=>glow(u+'a',100,120,95,p[2],.4)+[[-1],[1]].map(([d])=>`<g transform="rotate(${d*32} 100 130)"><rect x="97" y="30" width="6" height="140" rx="2" fill="${p[2]}"/><rect x="86" y="166" width="28" height="6" rx="2" fill="${p[3]}"/><rect x="96" y="172" width="8" height="30" rx="2" fill="${p[3]}"/></g>`).join('')+`<path d="M0 240 Q100 210 200 240 V300 H0Z" fill="${p[3]}"/>`,
 blade:(p,r,u)=>`<circle cx="130" cy="80" r="40" fill="#b0141c" opacity=".85"/>`+skyline(r,p,240,90)+`<g transform="rotate(-24 100 140)"><rect x="97" y="40" width="7" height="140" fill="${p[2]}"/><rect x="84" y="176" width="33" height="7" fill="${p[3]}"/><rect x="96" y="183" width="9" height="30" fill="${p[3]}"/></g>`,
 core:(p,r,u)=>glow(u+'a',100,120,100,p[2],.6)+[60,46,32].map((rr,k)=>`<circle cx="100" cy="120" r="${rr}" fill="none" stroke="${p[2]}" stroke-width="${4-k}" opacity="${.5+k*.2}"/>`).join('')+
  Array.from({length:10},(_,k)=>{const a=k*Math.PI/5;return `<rect x="97" y="62" width="6" height="12" fill="${p[2]}" transform="rotate(${k*36} 100 120)" opacity=".8"/>`}).join('')+`<circle cx="100" cy="120" r="16" fill="#fff" opacity=".9"/>`,
 shield:(p,r,u)=>glow(u+'a',100,120,100,p[2],.4)+`<path d="M100 50 L150 68 V118 Q150 168 100 192 Q50 168 50 118 V68 Z" fill="${p[3]}" stroke="${p[2]}" stroke-width="3"/><path d="M100 70 L134 82 V118 Q134 154 100 172 Q66 154 66 118 V82 Z" fill="none" stroke="${p[2]}" stroke-width="2" opacity=".6"/><path d="M100 92 L108 112 H128 L112 124 L118 144 L100 132 L82 144 L88 124 L72 112 H92 Z" fill="${p[2]}" opacity=".0"/>`,
 wings:(p,r,u)=>glow(u+'a',100,120,100,p[2],.4)+[-1,1].map(d=>`<path d="M100 120 ${[0,1,2,3,4].map(k=>`L${100+d*(30+k*16)} ${70+k*16} L${100+d*(20+k*14)} ${96+k*14}`).join(' ')} Z" fill="${p[2]}" opacity=".85"/>`).join('')+`<path d="M100 92 L122 100 V122 Q122 144 100 156 Q78 144 78 122 V100 Z" fill="${p[3]}"/>`,
 planets:(p,r,u)=>stars(r,p,40,200)+glow(u+'a',140,80,70,p[2],.35)+`<circle cx="140" cy="80" r="34" fill="${p[2]}" opacity=".75"/><ellipse cx="140" cy="80" rx="58" ry="12" fill="none" stroke="${p[2]}" stroke-width="2" opacity=".7" transform="rotate(-16 140 80)"/><circle cx="52" cy="54" r="10" fill="${p[2]}" opacity=".5"/><circle cx="100" cy="430" r="240" fill="${p[3]}"/>`+fig(100,190,.75,p[3]),
 cassette:(p,r,u)=>stars(r,p,34,300)+glow(u+'a',100,120,95,p[2],.35)+`<rect x="40" y="78" width="120" height="80" rx="8" fill="${p[3]}" stroke="${p[2]}" stroke-width="3"/><rect x="56" y="92" width="88" height="34" rx="4" fill="${p[2]}" opacity=".25"/><circle cx="76" cy="109" r="11" fill="none" stroke="${p[2]}" stroke-width="3"/><circle cx="124" cy="109" r="11" fill="none" stroke="${p[2]}" stroke-width="3"/><path d="M62 158 L72 140 H128 L138 158" fill="none" stroke="${p[2]}" stroke-width="2"/>`,
 portal:(p,r,u)=>glow(u+'a',100,115,100,'#ffb347',.45)+[66,54,42].map((rr,k)=>`<circle cx="100" cy="115" r="${rr}" fill="none" stroke="#ffb347" stroke-width="${3-k*.7}" stroke-dasharray="${4+k*3} ${3+k}" opacity="${.9-k*.2}"/>`).join('')+
  `<path d="M100 61 L147 142 H53 Z M100 169 L53 88 H147 Z" fill="none" stroke="#ffcf87" stroke-width="1.2" opacity=".7"/>`+fig(100,206,.7,p[3]),
 hourglass:(p,r,u)=>glow(u+'a',100,120,90,p[2],.4)+`<path d="M62 50 H138 M62 190 H138" stroke="${p[2]}" stroke-width="6" stroke-linecap="round"/><path d="M68 54 Q68 100 100 120 Q132 100 132 54 Z M68 186 Q68 140 100 120 Q132 140 132 186 Z" fill="none" stroke="${p[2]}" stroke-width="3"/><path d="M80 186 Q100 160 120 186 Z M84 70 Q100 96 116 70 Z" fill="${p[2]}" opacity=".7"/>`,
 tv:(p,r,u)=>glow(u+'a',100,115,95,p[2],.35)+`<rect x="44" y="70" width="112" height="88" rx="14" fill="${p[3]}" stroke="${p[2]}" stroke-width="3"/><rect x="56" y="82" width="74" height="64" rx="8" fill="${p[2]}" opacity=".35"/>`+Array.from({length:8},(_,k)=>`<rect x="56" y="${84+k*8}" width="74" height="2" fill="${p[2]}" opacity=".4"/>`).join('')+`<circle cx="143" cy="96" r="4" fill="${p[2]}"/><circle cx="143" cy="112" r="4" fill="${p[2]}"/><path d="M80 70 L66 44 M120 70 L134 44" stroke="${p[2]}" stroke-width="2"/>`,
 moon:(p,r,u)=>stars(r,p,20,160)+`<circle cx="100" cy="100" r="58" fill="${p[2]}" opacity=".9"/><circle cx="122" cy="88" r="54" fill="${p[1]}" opacity="${u.includes('m')?.0:0}"/>`+Array.from({length:14},(_,k)=>{const x=k*15,h=60+r()*60;return `<path d="M${x} 300 L${x+7} ${240-h} L${x+14} 300Z" fill="${p[3]}"/>`}).join(''),
 crescent:(p,r,u)=>stars(r,p,26,200)+`<path d="M120 50 A62 62 0 1 0 120 190 A50 50 0 1 1 120 50 Z" fill="${p[2]}"/>`+skyline(r,p,250,70),
 ant:(p,r,u)=>glow(u+'a',100,120,95,p[2],.4)+`<g fill="${p[2]}"><ellipse cx="100" cy="78" rx="16" ry="14"/><ellipse cx="100" cy="112" rx="14" ry="18"/><ellipse cx="100" cy="154" rx="22" ry="28"/></g><g ${LINE(p,3)}><path d="M88 70 L70 44 M112 70 L130 44 M86 106 L56 92 M114 106 L144 92 M86 116 L52 128 M114 116 L148 128 M88 126 L62 160 M112 126 L138 160"/></g>`,
 smash:(p,r,u)=>glow(u+'a',100,170,110,p[2],.5)+Array.from({length:12},(_,k)=>{const a=-Math.PI*(k/11);return `<path d="M100 200 L${(100+Math.cos(a)*(70+r()*50)).toFixed(0)} ${(200+Math.sin(a)*(70+r()*50)).toFixed(0)}" ${LINE(p,2.5)}/>`}).join('')+`<path d="M0 205 L60 200 L80 212 L100 200 L120 214 L140 200 L200 206 V300 H0Z" fill="${p[3]}"/><path d="M70 205 L90 240 L84 270 M120 210 L112 250 L126 290" ${LINE(p,2)} opacity=".7"/>`,
 flames:(p,r,u)=>glow(u+'a',100,140,110,'#ff7a1a',.6)+Array.from({length:7},(_,k)=>{const x=30+k*24,h=80+r()*70;return `<path d="M${x-16} 230 Q${x-14} ${230-h*.5} ${x} ${230-h} Q${x+14} ${230-h*.5} ${x+16} 230Z" fill="${k%2?'#ffb02e':'#ff5a14'}" opacity=".85"/>`}).join('')+`<path d="M0 230 H200 V300 H0Z" fill="${p[3]}"/>`+Array.from({length:8},(_,k)=>`<ellipse cx="${20+k*22}" cy="220" rx="9" ry="5" fill="none" stroke="#bbb" stroke-width="3"/>`).join(''),
 crosshair:(p,r,u)=>skyline(r,p,250,100,.9)+`<g ${LINE(p,2.5)}><circle cx="100" cy="115" r="52"/><circle cx="100" cy="115" r="30" opacity=".6"/><path d="M100 50 V88 M100 142 V180 M35 115 H73 M127 115 H165"/></g><circle cx="100" cy="115" r="4" fill="#e62429"/>`,
 scales:(p,r,u)=>`<path d="M30 300 V120 L100 40 L170 120 V300 Z" fill="${p[3]}" opacity=".55"/>`+glow(u+'a',100,110,80,p[2],.35)+`<g ${LINE(p,3)}><path d="M100 60 V190 M70 190 H130 M52 86 H148"/><path d="M52 86 L36 130 H68 Z M148 86 L132 130 H164 Z"/></g><path d="M36 130 Q52 146 68 130 M132 130 Q148 146 164 130" fill="${p[2]}" opacity=".6"/>`,
 arrow:(p,r,u)=>[60,44,28,12].map((rr,k)=>`<circle cx="112" cy="116" r="${rr}" fill="${k%2?p[3]:p[2]}" opacity=".9"/>`).join('')+`<path d="M20 196 L112 116" stroke="${p[2]}" stroke-width="3"/><path d="M20 196 l-6 -12 m6 12 l-13 -2 M28 189 l-6 -12 m6 12 l-13 -2" stroke="${p[2]}" stroke-width="2"/>`,
 dna:(p,r,u)=>glow(u+'a',100,120,95,p[2],.4)+(()=>{let a='',b='',rungs='';for(let y=30;y<=210;y+=6){const t=(y-30)/180*Math.PI*3,x1=100+Math.sin(t)*36,x2=100-Math.sin(t)*36;a+=(y==30?'M':'L')+x1.toFixed(1)+' '+y;b+=(y==30?'M':'L')+x2.toFixed(1)+' '+y;if(y%18==0)rungs+=`<path d="M${x1.toFixed(1)} ${y}H${x2.toFixed(1)}" ${LINE(p,1.5)} opacity=".6"/>`}return `<path d="${a}" ${LINE(p,4)}/><path d="${b}" ${LINE(p,4)} opacity=".7"/>`+rungs})(),
 rings:(p,r,u)=>glow(u+'a',100,120,95,'#ffd36a',.4)+Array.from({length:10},(_,k)=>{const a=k*Math.PI/5;return `<circle cx="${(100+Math.cos(a)*48).toFixed(1)}" cy="${(120+Math.sin(a)*48).toFixed(1)}" r="13" fill="none" stroke="#ffd36a" stroke-width="3.5"/>`}).join('')+fig(100,150,.7,p[3]),
 team:(p,r,u)=>glow(u+'a',100,110,100,p[2],.45)+Array.from({length:9},(_,k)=>`<path d="M100 110 L${(k*25).toFixed(0)} -20" ${LINE(p,1)} opacity=".25"/>`).join('')+`<path d="M0 222 L50 196 L100 210 L150 190 L200 214 V300 H0Z" fill="${p[3]}"/>`+[[52,.8],[76,.9],[100,1],[124,.9],[148,.8]].map(([x,s])=>fig(x,200-8*s,s*.85,p[3])).join(''),
 rocket:(p,r,u)=>stars(r,p,30,180)+glow(u+'a',100,120,90,p[2],.35)+`<g transform="rotate(20 100 120)"><path d="M100 40 Q124 70 124 130 H76 Q76 70 100 40Z" fill="${p[2]}"/><circle cx="100" cy="88" r="9" fill="${p[3]}"/><path d="M76 120 L60 150 H78 Z M124 120 L140 150 H122 Z" fill="${p[2]}" opacity=".8"/><path d="M84 132 Q100 186 116 132 Z" fill="#ff9a2e"/></g>`,
 gems:(p,r,u)=>glow(u+'a',100,140,110,p[2],.35)+['#ffd23f','#3f8cff','#ff3f3f','#9a3fff','#3fff7a','#ff9f3f'].map((c,k)=>{const a=Math.PI*(1.15+k*.14);return glow(u+k,100+Math.cos(a)*62,170+Math.sin(a)*62,16,c,.9)+`<circle cx="${(100+Math.cos(a)*62).toFixed(1)}" cy="${(170+Math.sin(a)*62).toFixed(1)}" r="6" fill="${c}"/>`}).join('')+`<path d="M0 235 L80 215 L200 238 V300 H0Z" fill="${p[3]}"/>`,
 timeline:(p,r,u)=>stars(r,p,30,200)+[0,1,2,3].map(k=>`<ellipse cx="100" cy="115" rx="${30+k*18}" ry="${70-k*6}" fill="none" stroke="${p[2]}" stroke-width="${2.5-k*.4}" opacity="${.9-k*.18}" transform="rotate(${k*20-30} 100 115)"/>`).join('')+glow(u+'a',100,115,40,'#fff',.8),
 bat:(p,r,u)=>`<circle cx="100" cy="95" r="54" fill="${p[2]}" opacity=".85"/><path d="M100 96 Q88 80 70 84 Q60 72 40 74 Q52 90 48 104 Q66 98 76 108 Q88 102 100 116 Q112 102 124 108 Q134 98 152 104 Q148 90 160 74 Q140 72 130 84 Q112 80 100 96Z" fill="${p[3]}"/>`+skyline(r,p,255,80),
 spear:(p,r,u)=>`<circle cx="100" cy="110" r="60" fill="${p[2]}" opacity=".55"/><g transform="rotate(30 100 120)"><rect x="98" y="30" width="5" height="190" fill="${p[3]}"/><path d="M100.5 10 L110 40 H91Z" fill="${p[3]}"/></g>`+Array.from({length:10},(_,k)=>{const x=k*22;return `<path d="M${x} 300 Q${x+10} ${180+r()*40} ${x+22} 300" fill="${p[3]}"/>`}).join(''),
 waves:(p,r,u)=>glow(u+'a',100,70,90,p[2],.45)+Array.from({length:6},(_,k)=>`<path d="M-10 ${150+k*22} q25 -16 50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="${p[2]}" stroke-width="${3-k*.3}" opacity="${.9-k*.12}"/>`).join('')+`<path d="M86 60 L100 30 L114 60 L100 90Z" fill="${p[2]}" opacity=".8"/>`,
 tree:(p,r,u)=>glow(u+'a',100,110,95,p[2],.4)+`<path d="M100 230 V140 M100 170 Q70 150 64 120 M100 158 Q130 138 138 108 M100 140 Q92 112 100 84" ${LINE(p,7)}/>`+[[64,116],[138,104],[100,80],[80,96],[124,128]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="9" fill="${p[2]}" opacity=".8"/>`).join('')+`<path d="M0 232 Q100 212 200 232 V300 H0Z" fill="${p[3]}"/>`,
 eye:(p,r,u)=>stars(r,p,30,300)+glow(u+'a',100,120,95,p[2],.45)+`<path d="M30 120 Q100 50 170 120 Q100 190 30 120Z" fill="${p[3]}" stroke="${p[2]}" stroke-width="3"/><circle cx="100" cy="120" r="26" fill="${p[2]}"/><circle cx="100" cy="120" r="11" fill="${p[3]}"/>`,
 zombie:(p,r,u)=>`<circle cx="100" cy="90" r="50" fill="${p[2]}" opacity=".7"/>`+[40,82,128,166].map((x,k)=>`<path d="M${x} 300 V${190-k%2*20} l-8 -18 m8 18 l-2 -22 m2 22 l6 -20 m-6 20 l12 -12" fill="none" stroke="${p[3]}" stroke-width="7" stroke-linecap="round"/>`).join('')+`<path d="M0 240 Q100 220 200 240 V300 H0Z" fill="${p[3]}"/>`,
 phoenix:(p,r,u)=>glow(u+'a',100,120,110,'#ff7a1a',.6)+[-1,1].map(d=>`<path d="M100 130 Q${100+d*40} 70 ${100+d*92} 50 Q${100+d*70} 90 ${100+d*86} 100 Q${100+d*58} 108 ${100+d*72} 130 Q${100+d*40} 128 100 150Z" fill="#ffb02e" opacity=".9"/>`).join('')+`<path d="M100 150 Q90 200 100 240 Q110 200 100 150Z" fill="#ff5a14"/><circle cx="100" cy="122" r="9" fill="#fff3c4"/>`,
 pyramid:(p,r,u)=>`<circle cx="140" cy="80" r="40" fill="${p[2]}" opacity=".8"/><path d="M20 240 L100 90 L180 240Z" fill="${p[3]}"/><path d="M100 90 L180 240 H130Z" fill="${p[0]}" opacity=".35"/><path d="M0 240 H200 V300 H0Z" fill="${p[3]}"/>`,
 thunder:(p,r,u)=>glow(u+'a',100,120,100,p[2],.5)+bolt(110,30,2.1,p[2])+bolt(48,60,.8,p[2],.5)+bolt(170,80,.7,p[2],.5),
 star:(p,r,u)=>stars(r,p,30,300)+glow(u+'a',100,115,100,'#ffd23f',.5)+`<path d="M100 45 L116 98 L170 98 L126 130 L142 182 L100 150 L58 182 L74 130 L30 98 L84 98Z" fill="#ffd23f" opacity=".9"/>`,
 spotlight:(p,r,u)=>`<path d="M30 0 L100 230 L60 230Z M170 0 L100 230 L140 230Z" fill="${p[2]}" opacity=".18"/>`+glow(u+'a',100,230,90,p[2],.5)+fig(100,214,.9,p[3])+`<path d="M0 240 H200 V300 H0Z" fill="${p[3]}"/>`,
 crystal:(p,r,u)=>glow(u+'a',100,120,100,p[2],.5)+`<path d="M100 40 L140 100 L100 200 L60 100Z" fill="${p[2]}" opacity=".85"/><path d="M100 40 L118 100 L100 200 L82 100Z" fill="#fff" opacity=".35"/><path d="M60 100 H140" stroke="${p[3]}" stroke-width="2"/>`,
 maze:(p,r,u)=>{let s=glow(u+'a',100,120,100,p[2],.35);for(let k=0;k<6;k++){const rr=14+k*12,a=r()*6;s+=`<circle cx="100" cy="120" r="${rr}" fill="none" stroke="${p[2]}" stroke-width="3" stroke-dasharray="${(rr*4).toFixed(0)} ${(rr*.8).toFixed(0)}" transform="rotate(${(a*60).toFixed(0)} 100 120)"/>`}return s},
 swamp:(p,r,u)=>`<circle cx="70" cy="80" r="30" fill="${p[2]}" opacity=".5"/>`+Array.from({length:18},(_,k)=>{const x=k*12+r()*6,h=60+r()*110;return `<path d="M${x} 300 Q${x+4} ${260-h/2} ${x+2+r()*10} ${250-h}" ${LINE(p,2)} opacity=".6"/>`}).join('')+`<path d="M0 250 Q50 240 100 250 T200 250 V300 H0Z" fill="${p[3]}"/>`,
 feather:(p,r,u)=>glow(u+'a',100,120,95,p[2],.4)+`<path d="M60 200 Q90 100 150 50 Q130 130 60 200Z" fill="${p[2]}" opacity=".85"/><path d="M60 200 L140 62" stroke="${p[3]}" stroke-width="2"/>`+skyline(r,p,260,60),
 globe:(p,r,u)=>glow(u+'a',100,115,95,p[2],.4)+`<g ${LINE(p,2)}><circle cx="100" cy="115" r="60"/><ellipse cx="100" cy="115" rx="26" ry="60"/><path d="M40 115 H160 M48 85 H152 M48 145 H152"/></g><circle cx="100" cy="115" r="60" fill="${p[2]}" opacity=".1"/>`,
 searchlight:(p,r,u)=>`<path d="M60 260 L10 0 H50Z M140 260 L190 0 H150Z" fill="${p[2]}" opacity=".2"/>`+skyline(r,p,250,120)+fig(100,236,.7,p[3]),
 split:(p,r,u)=>`<path d="M0 0 H100 V300 H0Z" fill="#1d3b8a" opacity=".55"/><path d="M100 0 H200 V300 H100Z" fill="#8a1d1d" opacity=".55"/><path d="M100 0 V300" stroke="${p[2]}" stroke-width="3"/>`+fig(68,200,.9,p[3])+`<g transform="translate(132 200) scale(-.9 .9)"><path d="${FIG}" fill="${p[3]}"/></g>`,
 robot:(p,r,u)=>skyline(r,p,250,110)+glow(u+'a',100,100,90,'#ff3030',.35)+Array.from({length:12},(_,k)=>`<circle cx="${(25+r()*150).toFixed(0)}" cy="${(40+r()*120).toFixed(0)}" r="2.5" fill="#ff4040"/>`).join(''),
 rain:(p,r,u)=>Array.from({length:40},()=>{const x=r()*200,y=r()*260;return `<path d="M${x.toFixed(0)} ${y.toFixed(0)} l-4 12" stroke="${p[2]}" stroke-width="1" opacity=".5"/>`}).join('')+skyline(r,p,250,130)+`<rect x="60" y="120" width="14" height="10" fill="#ffd36a" opacity=".8"/><rect x="140" y="150" width="10" height="8" fill="#ff5ad1" opacity=".8"/>`,
 chain:(p,r,u)=>glow(u+'a',100,120,100,'#ffd36a',.45)+Array.from({length:6},(_,k)=>`<ellipse cx="${40+k*24}" cy="120" rx="13" ry="8" fill="none" stroke="${p[2]}" stroke-width="4" transform="rotate(${k%2?0:90} ${40+k*24} 120)"/>`).join('').replace(/cx="88"/,'cx="84"')+`<path d="M0 240 H200 V300 H0Z" fill="${p[3]}"/>`,
 fist:(p,r,u)=>glow(u+'a',100,120,100,'#ffd36a',.7)+glow(u+'b',100,120,40,'#fff',.9)+Array.from({length:14},(_,k)=>{const a=k*Math.PI/7;return `<path d="M${(100+Math.cos(a)*40).toFixed(0)} ${(120+Math.sin(a)*40).toFixed(0)} L${(100+Math.cos(a)*(70+r()*20)).toFixed(0)} ${(120+Math.sin(a)*(70+r()*20)).toFixed(0)}" stroke="#ffd36a" stroke-width="2" opacity=".7"/>`}).join(''),
 tree2:(p,r,u)=>M.tree(p,r,u),
 skull:(p,r,u)=>M.zombie(p,r,u),
 street:(p,r,u)=>glow(u+'a',100,60,100,p[2],.35)+skyline(r,p,240,130)+fig(100,214,.8,p[3])
};
/* which artwork and colours each title gets: [regex on id, motif, palette] */
const MAP=[
 [/^thor-love/,'thunder','violet'],[/^thor/,'hammer','steel'],
 [/^(spider-man-into|spider-man-across)/,'web','magenta'],[/spider-noir/,'web','noir'],[/^venom/,'web','noir'],[/madame-web/,'web','crimson'],
 [/^(spider|the-amazing-spider|the-spectacular|your-friendly)/,'web','red'],
 [/x-men-origins|^the-wolverine/,'sun','red'],[/^logan/,'claws','sand'],
 [/deadpool/,'swords','red'],[/^blade/,'blade','noir'],[/elektra/,'swords','crimson'],
 [/iron-man|ironheart/,'core','gold'],
 [/brave-new-world|falcon/,'wings','steel'],[/captain-america/,'shield','steel'],
 [/guardians-of-the-galaxy-holiday/,'planets','emerald'],[/guardians/,'cassette','violet'],
 [/captain-marvel|the-marvels/,'star','night'],[/eternals/,'sun','gold'],[/quantumania|^ant-man/,'ant','crimson'],
 [/doctor-strange/,'portal','violet'],[/agatha|wandavision/,'tv','magenta'],[/^loki/,'hourglass','emerald'],
 [/werewolf/,'moon','noir'],[/moon-knight/,'crescent','ice'],[/wakanda-forever/,'waves','ocean'],[/eyes-of-wakanda/,'spear','gold'],[/black-panther/,'crystal','violet'],
 [/hulk/,'smash','emerald'],[/ghost-rider/,'flames','orange'],[/punisher|hit-monkey/,'crosshair','noir'],
 [/she-hulk/,'scales','emerald'],[/daredevil/,'scales','crimson'],[/hawkeye/,'arrow','violet'],
 [/dark-phoenix/,'phoenix','orange'],[/apocalypse/,'pyramid','sand'],[/x-men|x2-|mutants|gifted|days-of-future/,'dna','gold'],
 [/shang-chi/,'rings','crimson'],[/black-widow/,'crosshair','crimson'],
 [/infinity-war/,'gems','violet'],[/endgame/,'timeline','night'],[/age-of-ultron/,'robot','steel'],[/civil-war/,'split','noir'],
 [/fantastic-four/,'rocket','ocean'],[/thunderbolts/,'thunder','noir'],[/doomsday/,'team','emerald'],
 [/avengers|defenders/,'team','red'],[/morbius/,'bat','crimson'],[/kraven/,'spear','sand'],
 [/i-am-groot/,'tree','emerald'],[/what-if/,'eye','violet'],[/secret-invasion/,'eye','emerald'],[/zombies/,'zombie','toxic'],
 [/wonder-man/,'spotlight','gold'],[/visionquest/,'crystal','sand'],[/inhumans/,'crystal','ocean'],[/legion/,'maze','magenta'],
 [/helstrom/,'flames','crimson'],[/man-thing/,'swamp','toxic'],[/howard/,'feather','orange'],[/agents-of-s-h/,'globe','steel'],
 [/agent-carter/,'searchlight','crimson'],[/jessica-jones/,'rain','violet'],[/luke-cage/,'chain','gold'],[/iron-fist/,'fist','emerald'],
 [/echo/,'street','crimson'],[/cloak/,'split','night'],[/runaways/,'planets','magenta'],[/m-o-d-o-k/,'robot','gold'],[/big-hero/,'street','orange'],
 [/first-class/,'globe','sand'],[/the-last-stand/,'dna','ocean'],[/echo/,'street','teal']
];
const FALL=['team','street','planets','thunder','eye'],PK=Object.keys(P);
function lines(s,max){const w=s.split(/\s+/),out=[];let l='';for(const x of w){if((l+' '+x).trim().length>max&&l){out.push(l);l=x}else l=(l+' '+x).trim()}if(l)out.push(l);return out}
window.ART=function(i,G){
  const h=hash(i.id),r=rng(h),m=MAP.find(([re])=>re.test(i.id));
  const motif=m?m[1]:FALL[h%FALL.length],p=P[m?m[2]:PK[h%PK.length]],u='a'+h.toString(36);
  const gc=(G&&G[i.g]&&G[i.g].c)||'#888',gn=(G&&G[i.g]&&G[i.g].n)||'';
  let[main,sub]=i.t.split(/:\s*/);if(!sub&&/\s(Vol\.\s\d|\d)$/.test(main)&&main.length>12){}main=main.replace(/^The\s+/i,'').toUpperCase();
  const L=lines(main,11).slice(0,3),len=Math.max(...L.map(x=>x.length));
  const fs=Math.min(42,Math.floor(176/(len*.56+.6)));
  const bottom=sub?270:284,y0=bottom-(L.length-1)*fs*.92;
  let grain='';for(let k=0;k<60;k++)grain+=`<circle cx="${(r()*200).toFixed(0)}" cy="${(r()*300).toFixed(0)}" r=".6" fill="#fff" opacity=".12"/>`;
  return `<svg viewBox="0 0 200 300" aria-hidden="true"><defs><linearGradient id="${u}g" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient>
  <linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient></defs>
  <rect width="200" height="300" fill="url(#${u}g)"/>${M[motif](p,r,u)}${grain}<rect width="200" height="300" fill="url(#${u}f)"/>
  <rect width="200" height="4" fill="${gc}"/>
  <text x="100" y="18" text-anchor="middle" font-family="Oswald,Impact,sans-serif" font-size="8.5" letter-spacing="2.2" fill="#fff" opacity=".75">${esc((gn+' · '+i.d.slice(0,4)).toUpperCase())}</text>
  <g font-family="Oswald,Impact,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">
  ${L.map((l,k)=>`<text x="100" y="${(y0+k*fs*.92).toFixed(0)}" font-size="${fs}"${l.length*fs*.6>180?' textLength="180" lengthAdjust="spacingAndGlyphs"':''}>${esc(l)}</text>`).join('')}
  ${sub?`<text x="100" y="288" font-size="${Math.min(13,Math.floor(330/sub.length))}" letter-spacing="1.5" fill="${p[2]}"${sub.length*Math.min(13,Math.floor(330/sub.length))*.7>180?' textLength="180" lengthAdjust="spacingAndGlyphs"':''}>${esc(sub.toUpperCase())}</text>`:''}</g></svg>`;
};
})();
