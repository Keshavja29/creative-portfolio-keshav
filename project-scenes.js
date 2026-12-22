(() => {
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, fine=matchMedia('(pointer: fine)').matches;
const COLORS={sand:'#d99862',pale:'#efbd88',dark:'#9c5439',trim:'#f9dba1',teal:'#347e7c',jade:'#63b49a',bronze:'#aa6241',gold:'#f4c553',indigo:'#514465',paper:'#fff0cf',ink:'#312845'};
const cfg=[
{bg:['#d2ecdc','#e7bf84'],label:'Data observatory',kind:'streamlit'},
{bg:['#f6c383','#d88c67'],label:'Freelancer workspace',kind:'freelanceflow'},
{bg:['#f4d889','#c47552'],label:'Bazaar ledger stall',kind:'sales'},
{bg:['#c3dddb','#768eb5'],label:'Palace AI station',kind:'nexus'},
{bg:['#dfc5d9','#ae7797'],label:'Headphone exhibit',kind:'zenith'}
];
function make(kind){const boxes=[];const add=(x,y,z,w,h,d,c)=>boxes.push({x,y,z,w,h,d,c});const C=COLORS;
add(-3.7,-.65,-2.7,7.4,.45,5.4,C.dark);add(-3.55,-.2,-2.55,7.1,.22,5.1,C.pale);
for(let x=-3.4;x<3.2;x+=.56){add(x,-.48,2.69,.24,.26,.065,C.trim);add(x,.025,2.44,.26,.10,.10,C.trim)}
for(let z=-2.45;z<2.38;z+=.52)add(3.65,-.47,z,.065,.25,.23,C.sand);
for(let x=-3.25;x<3.1;x+=.62)for(let z=-2.22;z<2.2;z+=.62)if(Math.round((x+z)*1.7)%2===0)add(x,.025,z,.45,.035,.45,'#d88e59');
const arch=(cx,cz,width=2.4,h=2.3)=>{const p=.22;for(const x of [cx-width/2,cx+width/2]){add(x-.2,0,cz-.18,.4,.18,.43,C.dark);add(x-.11,.14,cz-.13,.22,h-.3,.26,C.sand);add(x-.18,h-.19,cz-.16,.36,.16,.32,C.trim)}
for(let i=0;i<=12;i++){const a=Math.PI*i/12;add(cx+Math.cos(a)*width/2-p/2,h-.2+Math.sin(a)*width*.35,cz-.12,p,.26,.28,i%2?C.pale:C.sand);}};
const screen=(x,y,z,w,h)=>{add(x,y,z,w,h,.16,C.ink);add(x+.10,y+.11,z+.17,w-.2,h-.22,.04,C.teal);};
const stack=(x,y,z,n)=>{for(let i=0;i<n;i++){add(x+i*.018,y+i*.045,z-i*.022,.78,.042,.56,i%2?C.paper:C.trim);add(x+.11+i*.018,y+.042+i*.045,z+.11-i*.022,.40,.012,.026,C.dark);}};
const coin=(x,y,z)=>{add(x,y,z,.19,.055,.2,C.gold);add(x+.03,y+.055,z+.032,.13,.018,.13,'#fff092');};
if(kind==='streamlit'){arch(-.3,-1.82,4.65,2.42);add(-2.35,.03,-1.53,4.15,.22,1.68,C.dark);screen(-2.32,.34,-1.59,4.12,1.92);for(let k=0;k<5;k++)add(-1.95+k*.39,.53,-1.36,.22,.23+k*.18,.08,k%2?C.jade:C.gold);
for(let k=0;k<3;k++)add(.32,1.56-k*.33,-1.35,1.04,.14,.08,k%2?C.paper:C.jade);
add(-2,.047,.16,3.3,.14,1.24,C.indigo);for(let i=0;i<5;i++)add(-1.78+i*.58,.19,.38,.31,[.49,.78,.61,1.0,1.26][i],.35,i%2?C.teal:C.jade);add(2.24,.03,-.4,.54,.32,.55,C.dark);add(2.35,.32,-.25,.19,.53,.22,C.jade);}
if(kind==='freelanceflow'){arch(-.45,-1.86,4.3,2.25);
for(const x of [-2.65,1.91])for(const z of [-.94,.66])add(x,.03,z,.19,1.04,.22,C.dark);
add(-2.78,1.03,-1.04,5.03,.18,2.05,C.bronze);add(-1.54,1.21,-.62,1.89,.10,1.43,C.ink);screen(-1.54,1.31,-.63,1.89,1.26);
for(let i=0;i<4;i++){add(-1.39,1.55+i*.2,-.43,1.17-i*.14,.055,.018,C.paper);for(let j=0;j<7;j++)add(-1.37+j*.19,1.31,.16+i*.13,.1,.017,.073,C.pale);}
stack(.87,1.22,-.05,7);add(-2.48,1.23,-.62,.21,.55,.21,C.teal);add(-2.64,1.77,-.77,.52,.12,.52,C.trim);add(-2.10,.035,1.06,1.24,.58,.78,C.sand);add(-2.10,.61,1.55,1.24,.36,.18,C.dark);}
if(kind==='sales'){for(const x of [-2.7,2.46])for(const z of [-1.51,.96]){add(x,0,z,.17,2.70,.17,C.dark);}
for(let i=0;i<11;i++)add(-2.81+i*.515,2.62,-1.68,.51,.14,3.02,i%2?C.pale:'#aa503d');add(-2.8,2.47,1.29,5.6,.11,.15,C.dark);
add(-2.56,.08,-.74,4.95,.88,1.64,C.bronze);add(-2.66,.94,-.87,5.15,.15,1.92,C.trim);stack(-.6,1.10,.05,5);stack(.21,1.10,.05,4);for(let i=0;i<8;i++)coin(1.12+(i%4)*.23,1.10,.04+Math.floor(i/4)*.26);
for(let i=0;i<3;i++){add(-2.29+i*.53,1.08,-.44,.38,.36,.40,[C.teal,C.gold,C.sand][i]);add(-2.21+i*.53,1.44,-.36,.21,.06,.22,C.trim);}
for(let x=-2.25;x<2.2;x+=.64)add(x,.30,.91,.27,.43,.06,'#ed9c64');}
if(kind==='nexus'){arch(0,-1.78,4.64,2.33);arch(-2.7,-1.5,1.1,1.33);arch(2.7,-1.5,1.1,1.33);
add(-1.39,.03,-.81,2.78,.19,1.72,C.indigo);add(-1.07,.22,-.60,2.14,.17,1.29,C.teal);
add(-.84,.38,-.40,1.68,1.17,1.02,C.teal);add(-.67,.61,.64,1.34,.68,.11,C.indigo);add(-.35,.81,.756,.7,.22,.04,C.jade);
add(-.87,1.55,-.43,1.74,.82,1.05,C.pale);add(-.75,1.66,.63,1.5,.59,.11,C.ink);for(const x of [-.42,.23])add(x,1.89,.75,.20,.15,.05,'#84ffdc');add(-.07,2.34,-.15,.14,.30,.14,C.bronze);add(-.17,2.61,-.23,.34,.19,.30,C.gold);
for(const x of [-1.24,1.02]){add(x,.64,-.24,.22,.70,.34,C.sand);add(x,.49,-.20,.23,.18,.36,C.gold);}for(const x of [-2.59,2.10]){add(x,.03,.36,.48,.69,.57,C.dark);add(x+.11,.34,.94,.25,.19,.05,C.jade);}}
if(kind==='zenith'){arch(0,-1.41,4.95,2.32);add(-2.25,.03,-.86,4.5,.23,2.58,C.dark);add(-1.94,.26,-.63,3.88,.18,2.16,C.pale);add(-1.61,.44,-.43,3.22,.20,1.79,C.indigo);
for(let i=0;i<=25;i++){const a=.12+(Math.PI-.24)*i/25,x=1.24*Math.cos(a),y=1.42+1.28*Math.sin(a);add(x-.10,y-.10,.02,.2,.22,.52,i%3?C.ink:C.indigo);add(x-.065,y+.10,.015,.13,.06,.53,C.gold);}
for(const x of [-1.48,1.00]){add(x,1.00,.005,.5,.80,.64,C.ink);add(x+.07,.87,.075,.38,.16,.49,C.indigo);add(x-.02,1.15,.648,.54,.43,.065,C.gold);add(x+.06,1.20,.711,.38,.34,.045,C.bronze);}
add(-.09,.64,.21,.18,.52,.28,C.dark);add(-.40,.64,.13,.8,.12,.52,C.gold);add(-.68,.65,1.08,1.36,.13,.22,C.dark);}
return boxes;}
const FACE=[
[[0,1,0],[[0,1,0],[0,1,1],[1,1,1],[1,1,0]],1.13],
[[1,0,0],[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],.78],
[[-1,0,0],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],.85],
[[0,0,1],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],.93],
[[0,0,-1],[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],.75]];
function shade(color,m){return 'rgb('+color.slice(1).match(/../g).map(n=>Math.min(255,Math.round(parseInt(n,16)*m))).join(',')+')';}
function clayFace(ctx,q,c){const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];ctx.beginPath();for(let j=0;j<q.length;j++){const p=q[j],a=mix(p,q[(j+q.length-1)%q.length],c),b=mix(p,q[(j+1)%q.length],c);j?ctx.lineTo(...a):ctx.moveTo(...a);ctx.quadraticCurveTo(...p,...b);}ctx.closePath();}function setup(canvas,i){const style=cfg[i],boxes=make(style.kind),ctx=canvas.getContext('2d'),plate=canvas.parentElement;if(!ctx)return;const faces=boxes.flatMap(b=>FACE.map(([n,v,l])=>{const q=v.map(([a,c,d])=>[b.x+a*b.w,b.y+c*b.h,b.z+d*b.d]);return {n,q,c:shade(b.c,l),x:q.reduce((s,p)=>s+p[0],0)/4,y:q.reduce((s,p)=>s+p[1],0)/4,z:q.reduce((s,p)=>s+p[2],0)/4};}));const base=.60;let a=base,b=.45,target=base,tilt=.45,raf=0;function draw(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const d=Math.min(2,devicePixelRatio||1);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);}ctx.setTransform(d,0,0,d,0,0);const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,style.bg[0]);bg.addColorStop(1,style.bg[1]);ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);const k=Math.min(w/10.9,h/8.55),cs=Math.cos(a),sn=Math.sin(a);const projection=(x,y,z)=>[w*.50+(x*cs-z*sn)*k,h*.60+((x*sn+z*cs)*b-y*.91)*k];const shadow=ctx.createRadialGradient(w*.50,h*.80,0,w*.50,h*.80,k*4);shadow.addColorStop(0,'#39243561');shadow.addColorStop(1,'#39243500');ctx.save();ctx.translate(w*.50,h*.80);ctx.scale(1,.32);ctx.translate(-w*.50,-h*.80);ctx.fillStyle=shadow;ctx.fillRect(w*.50-k*4,h*.8-k*4,k*8,k*8);ctx.restore();
for(const f of faces.filter(f=>f.n[1]||f.n[0]*sn+f.n[2]*cs>0).sort((u,v)=>(u.x-v.x)*sn+(u.z-v.z)*cs+(u.y-v.y)*b)){ctx.fillStyle=f.c;clayFace(ctx,f.q.map(p=>projection(...p)),.075);ctx.fill();ctx.strokeStyle='#73433425';ctx.lineWidth=.58;ctx.stroke();}}
function frame(){raf=0;a+=(target-a)*.22;b+=(tilt-b)*.22;draw();if(Math.abs(target-a)+Math.abs(tilt-b)>.003)raf=requestAnimationFrame(frame);}
if(fine&&!reduced){plate.addEventListener('pointermove',e=>{const r=plate.getBoundingClientRect();target=base+((e.clientX-r.left)/r.width-.5)*.70;tilt=.45+((e.clientY-r.top)/r.height-.5)*.17;if(!raf)raf=requestAnimationFrame(frame)},{passive:true});plate.addEventListener('pointerleave',()=>{target=base;tilt=.45;if(!raf)raf=requestAnimationFrame(frame)});}new ResizeObserver(draw).observe(canvas);draw();}
document.querySelectorAll('.project-model').forEach((canvas,i)=>setup(canvas,i));
})();
(() => {
const root=document.getElementById('cards');if(!root?.classList.contains('project-trail'))return;const stops=[...root.querySelectorAll('.trail-stop')];if(!stops.length)return;const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),route=document.createElementNS(NS,'path'),progress=document.createElementNS(NS,'path');svg.classList.add('trail-map');svg.setAttribute('aria-hidden','true');for(const p of [route,progress]){p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');p.setAttribute('vector-effect','non-scaling-stroke');svg.append(p);}route.setAttribute('stroke','#a75937');route.setAttribute('stroke-width','3');route.setAttribute('stroke-dasharray','6 9');progress.setAttribute('stroke','#e48a3c');progress.setAttribute('stroke-width','3');progress.setAttribute('pathLength','100');root.prepend(svg);let scheduled=false;const mobile=()=>matchMedia('(max-width: 720px)').matches;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const runner=document.createElement('div');runner.className='road-runner';runner.hidden=true;runner.setAttribute('aria-hidden','true');runner.innerHTML='<svg viewBox="0 0 32 42" shape-rendering="crispEdges"><g class="rr-body"><path fill="#57314d" d="M5 5H25V9H29V14H26V24H28V34H5V26H8V21H5V14H2V9H5Z"/><path fill="#c65362" d="M6 6H24V9H28V13H4V9H6Z"/><path fill="#ffd594" d="M9 14H25V23H9Z"/><path fill="#41263e" d="M12 16H15V19H12ZM21 16H24V19H21Z"/><path fill="#459c92" d="M8 23H25V34H8Z"/><path fill="#ffdd84" d="M9 23H24V26H16V30H13V26H9Z"/></g><path class="rr-leg" fill="#453354" d="M8 33H14V41H7V38H8Z"/><path class="rr-leg" fill="#453354" d="M18 33H24V39H26V42H18Z"/></svg>';if(!reduce)root.append(runner);
function layout(){const box=root.getBoundingClientRect();const coord=stops.map((s,i)=>{const r=s.querySelector('.plate').getBoundingClientRect();return {x:mobile()?(i%2?15:7):i%2===0?r.right-box.left+12:r.left-box.left-12,y:r.top-box.top+r.height*.54}});const first=coord[0],last=coord.at(-1);let d='M '+first.x+' 0 L '+first.x+' '+first.y;for(let i=1;i<coord.length;i++){const a=coord[i-1],b=coord[i],my=(a.y+b.y)/2;d+=' C '+a.x+' '+my+' '+b.x+' '+my+' '+b.x+' '+b.y;}d+=' L '+last.x+' '+(box.height-6);svg.setAttribute('viewBox','0 0 '+box.width+' '+box.height);route.setAttribute('d',d);progress.setAttribute('d',d);update();}
function update(){scheduled=false;const r=root.getBoundingClientRect(),pct=reduce?100:Math.min(100,Math.max(0,100*(innerHeight*.55-r.top)/Math.max(r.height-100,1)));progress.setAttribute('stroke-dasharray',pct+' 100');if(!reduce){const visible=pct>0&&pct<100;runner.hidden=!visible;if(visible){const q=route.getPointAtLength(route.getTotalLength()*pct/100);runner.style.transform='translate3d('+Math.round(q.x-(mobile()?15:21))+'px,'+Math.round(q.y-(mobile()?39:54))+'px,0)';}}}window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});new ResizeObserver(layout).observe(root);layout();
})();