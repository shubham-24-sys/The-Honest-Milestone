const $=id=>document.getElementById(id),R={Slower:{r:.06,c:'#79ffc6',d:'fixed and debt'},Middle:{r:.10,c:'#ffffff',d:'index funds'},Faster:{r:.13,c:'#ff8a5b',d:'broad equity'}};
let G=1e6;
const fmt=n=>n>=1e7?'₹'+(n/1e7).toFixed(1)+' Cr':n>=1e5?'₹'+(n/1e5).toFixed(1)+' L':'₹'+Math.round(n).toLocaleString('en-IN');
const fv=(p,r,m)=>{const i=r/12;return p*((Math.pow(1+i,m)-1)/i)*(1+i)},yrs=(p,r)=>{let m=0;while(fv(p,r,m)<G&&m<1200)m++;return m>=1200?null:m/12};
const W=700,H=340,L=58,B=34,T=14,RT=14;let mx=1;const X=y=>L+y/20*(W-L-RT),Y=v=>H-B-v/mx*(H-B-T);
function calc(){const p=+$('sip').value;$('cb').textContent='₹'+p.toLocaleString('en-IN');mx=Math.max(fv(p,.13,240),G*1.15);
$('sc').innerHTML=Object.entries(R).map(([k,o],i)=>{const y=yrs(p,o.r);return `<div class="s" style="background:${['#79ffc6','#fff','#ff8a5b'][i]}"><span class="m">${k} · about ${o.r*100}% · ${o.d}</span><b>${y?y.toFixed(1):'40+'}<small> yrs</small></b><span class="m">to ${fmt(G)}</span></div>`}).join('');
let s='';for(let i=0;i<=4;i++){const v=mx*i/4;s+=`<line x1="${L}" x2="${W-RT}" y1="${Y(v)}" y2="${Y(v)}" stroke="#fff3"/><text x="${L-8}" y="${Y(v)+4}" fill="#fffa" font-size="11" font-family="JetBrains Mono" text-anchor="end">${fmt(v)}</text>`}
for(let y=0;y<=20;y+=5)s+=`<text x="${X(y)}" y="${H-10}" fill="#fffa" font-size="11" font-family="JetBrains Mono" text-anchor="middle">${y} yrs</text>`;
s+=`<line x1="${L}" x2="${W-RT}" y1="${Y(G)}" y2="${Y(G)}" stroke="#fff" stroke-dasharray="3 6" stroke-width="1.5"/><text x="${L+8}" y="${Y(G)-8}" fill="#fff" font-size="12" font-weight="700">Goal ${fmt(G)}</text>`;
for(const o of Object.values(R)){let d='';for(let y=0;y<=20;y+=.5)d+=(y?'L':'M')+X(y).toFixed(1)+' '+Y(fv(p,o.r,y*12)).toFixed(1);s+=`<path d="${d}" fill="none" stroke="${o.c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`}
s+=`<g id="hv" opacity="0"><line id="hl" y1="${T}" y2="${H-B}" stroke="#fff" opacity=".5"/>${Object.values(R).map((o,i)=>`<circle id="hc${i}" r="5.5" fill="${o.c}" stroke="#080c24" stroke-width="2"/>`).join('')}</g><rect id="hit" x="${L}" width="${W-L-RT}" height="${H-B}" fill="transparent"/>`;
$('ch').innerHTML=s;const hv=$('hv'),tip=$('tip');
const mv=e=>{const b=$('ch').getBoundingClientRect();let y=Math.round(((e.clientX-b.left)/b.width*W-L)/(W-L-RT)*40)/2;y=Math.max(0,Math.min(20,y));
$('hl').setAttribute('x1',X(y));$('hl').setAttribute('x2',X(y));Object.values(R).forEach((o,i)=>{const c=$('hc'+i);c.setAttribute('cx',X(y));c.setAttribute('cy',Y(fv(p,o.r,y*12)))});
hv.setAttribute('opacity',1);tip.style.opacity=1;tip.style.left=Math.min(Math.max(10,X(y)/W*b.width+14),b.width-180)+'px';
tip.innerHTML=`<b>After ${y} years</b>`+Object.entries(R).map(([k,o])=>`<div><span>${k}</span><span>${fmt(fv(p,o.r,y*12))}</span></div>`).join('')};
$('hit').onpointermove=mv;$('hit').onpointerdown=mv;$('hit').onpointerleave=()=>{hv.setAttribute('opacity',0);tip.style.opacity=0};dip()}
function dip(){const d=+$('drop').value,n=100-d,p=+$('sip').value;$('dv').textContent='−'+d+'%';$('nv').textContent='₹'+n;$('u1').textContent=(p/100).toFixed(1);$('u2').textContent=(p/n).toFixed(1);
const y=v=>200-(v-40)/70*180;
$('dc').innerHTML=`<line x1="20" x2="580" y1="${y(100)}" y2="${y(100)}" stroke="#e9eefb44" stroke-dasharray="4 6"/><path d="M20 ${y(100)}L150 ${y(100)}C200 ${y(100)} 210 ${y(n)} 250 ${y(n)}L330 ${y(n)}C420 ${y(n)} 450 ${y(100)} 560 ${y(100)}" fill="none" stroke="#ff5a1f" stroke-width="4" stroke-linecap="round"/><circle cx="290" cy="${y(n)}" r="8" fill="#ff5a1f"/><text x="290" y="${y(n)+30}" fill="#e9eefb" font-size="15" font-weight="700" text-anchor="middle">NAV ₹${n}</text><text x="20" y="${y(100)-10}" fill="#9aa6d1" font-size="12" font-family="JetBrains Mono">₹100</text><text x="580" y="214" fill="#9aa6d1" font-size="12" font-family="JetBrains Mono" text-anchor="end">Recovery modelled</text>`}
$('sip').oninput=calc;$('drop').oninput=dip;
$('gl').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;G=+b.dataset.g;[...$('gl').children].forEach(c=>c.setAttribute('aria-pressed',c===b));calc()};
calc();$('tp').innerHTML=$('tp').innerHTML.repeat(8);
const mf=$('mf'),ws=mf.textContent.split(' ');mf.innerHTML=ws.map(w=>`<span>${w}</span>`).join(' ');const sp=[...mf.children];
function rv(){const b=mf.getBoundingClientRect(),pr=Math.min(1,Math.max(0,(innerHeight*.85-b.top)/(b.height+innerHeight*.25)));sp.forEach((s,i)=>s.classList.toggle('on',i<pr*sp.length*1.05))}
addEventListener('scroll',rv,{passive:true});rv();
const cv=$('cv'),x=cv.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;let w,h,px=0,py=0,tx=0,ty=0;
const rs=()=>{const d=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;x.setTransform(d,0,0,d,0,0)};rs();addEventListener('resize',rs);
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});
const base=Math.pow(1+.13/12,240)-1,cols=['#79ffc6','#7a8cff','#ff5a1f'];
function fr(t){px+=(tx-px)*.05;py+=(ty-py)*.05;x.clearRect(0,0,w,h);
Object.values(R).forEach((o,i)=>{x.fillStyle=cols[i];for(let s=0;s<16;s++){const f=(s-8)/8,z=1+f*.5;for(let j=0;j<110;j++){const u=j/109,g=(Math.pow(1+o.r/12,u*240)-1)/base,
X0=w*(-.04+u*1.08)+px*70*f*z,Y0=h*.86-g*h*.62+f*34*(.4+u)+py*40*f-Math.sin(u*9+f*3+t*.0009)*6*u;
const a=.25+.75*Math.pow((Math.sin(u*26-t*.0016+s*.5+i)+1)/2,3);x.globalAlpha=a*(.35+u*.65);const r=1+u*2.2*(1-Math.abs(f)*.5);x.fillRect(X0,Y0,r,r)}}});x.globalAlpha=1;if(!RM)requestAnimationFrame(fr)}
requestAnimationFrame(fr);
