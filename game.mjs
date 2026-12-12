import {LEVELS,TUNE,makeState,tick,ferryRect,solidRects,shadowSurface,normaliseSave,predatorPose,thornPhase,podPose,actionTarget} from './engine.mjs';
const $=id=>document.getElementById(id),canvas=$('scene'),g=canvas.getContext('2d'),keys=new Set();
let save=normaliseSave(null);try{save=normaliseSave(JSON.parse(localStorage.getItem('tavi-v1')))}catch{}
let s=makeState(save.next),mode='menu',camera=0,W=800,scale=1,dpr=1,dir=0,moveId=null,jumpId=null,queuedJump=false,queuedRelease=false,queuedAct=false,jumpHeld=false,last=0,acc=0;
let moveOrigin=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);scale=canvas.clientHeight/450||1;W=canvas.clientWidth/scale}
addEventListener('resize',resize);resize();
function clear(){keys.clear();dir=0;const m=moveId,j=jumpId;moveId=null;jumpId=null;jumpHeld=false;queuedJump=queuedRelease=queuedAct=false;if(m!==null&&$('move').hasPointerCapture(m))$('move').releasePointerCapture(m);if(j!==null&&$('jump').hasPointerCapture(j))$('jump').releasePointerCapture(j)}
function pressJump(){if(!jumpHeld){jumpHeld=true;queuedJump=true}}
function releaseJump(){if(jumpHeld){jumpHeld=false;queuedRelease=true}}
function pad(e){const radius=Math.max(26,Math.min(46,canvas.clientHeight*.105)),x=(e.clientX-moveOrigin)/radius;dir=Math.abs(x)<.12?0:Math.max(-1,Math.min(1,x))}
$('move').onpointerdown=e=>{if(mode!=='play'||moveId!==null||e.button!==0)return;moveId=e.pointerId;moveOrigin=e.clientX;dir=0;$('move').setPointerCapture(e.pointerId);e.preventDefault()};
$('move').onpointermove=e=>{if(e.pointerId===moveId)pad(e)};
function padEnd(e){if(e.pointerId===moveId){moveId=null;dir=0}}
$('move').onpointerup=$('move').onpointercancel=$('move').onlostpointercapture=padEnd;
$('jump').onpointerdown=e=>{if(mode!=='play'||jumpId!==null||e.button!==0)return;jumpId=e.pointerId;$('jump').setPointerCapture(e.pointerId);pressJump();e.preventDefault()};
function jumpEnd(e){if(e.pointerId===jumpId){jumpId=null;if(!keys.has('Space')&&!keys.has('ArrowUp'))releaseJump()}}
$('jump').onpointerup=$('jump').onpointercancel=$('jump').onlostpointercapture=jumpEnd;
$('act').onpointerdown=()=>{queuedAct=true};$('act').onclick=e=>{if(e.detail===0)queuedAct=true};
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&(e.code==='Space'||e.code==='Enter'))return;if(['ArrowLeft','ArrowRight','ArrowUp','Space','KeyA','KeyD','KeyE'].includes(e.code)){e.preventDefault();keys.add(e.code);if(!e.repeat&&(e.code==='Space'||e.code==='ArrowUp'))pressJump();if(!e.repeat&&e.code==='KeyE')queuedAct=true}if(e.code==='Escape')togglePause()});
addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space'||e.code==='ArrowUp'){if(!keys.has('Space')&&!keys.has('ArrowUp')&&jumpId===null)releaseJump()}});
addEventListener('blur',()=>{clear();if(mode==='play')showPause()});document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();if(mode==='play')showPause()}});
$('portrait').onclick=()=> $('rotate').classList.add('dismissed');
function panel(title,subtitle,desc,primary,secondary){$('title').textContent=title;$('subtitle').textContent=subtitle;$('desc').textContent=desc;$('primary').textContent=primary;$('secondary').hidden=!secondary;$('panel').hidden=false;clear()}
function start(index){s=makeState(index);camera=0;mode='play';$('panel').hidden=true;clear();acc=0;document.activeElement?.blur()}
function showPause(){mode='pause';panel('Rest a little',LEVELS[s.index].title,'Your journey is right where you left it.','Keep wandering',true);$('secondary').textContent='Restart level'}
function togglePause(){if(mode==='play')showPause();else if(mode==='pause'){mode='play';$('panel').hidden=true;clear();document.activeElement?.blur()}}
$('pause').onclick=togglePause;
$('primary').onclick=()=>{if(mode==='menu')start(save.next);else if(mode==='pause')togglePause();else if(mode==='complete')start(s.index+1);else if(mode==='end')start(0)};
$('secondary').onclick=()=>start(mode==='pause'?s.index:0);
if(save.next>0){$('primary').textContent='Continue wandering';$('secondary').hidden=false}
function finish(){save.completed[s.index]=true;save.best[s.index]=Math.max(save.best[s.index]||0,s.collected.length);save.next=Math.min(LEVELS.length-1,Math.max(save.next,s.index+1));try{localStorage.setItem('tavi-v1',JSON.stringify(save))}catch{}mode=s.index===LEVELS.length-1?'end':'complete';panel(mode==='end'?'The heart is alive!':'Waystone rekindled',LEVELS[s.index].title,(mode==='end'?'The Reach shines again. ':'A little more of the world is alive. ')+s.collected.length+' of '+LEVELS[s.index].seeds.length+' waylights',mode==='end'?'Wander again':'Next little adventure',false)}
function ellipse(x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()}
function path(c,pts){g.fillStyle=c;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fill()}
function round(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function line(x,y,x2,y2,c,w=2){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
function tree(x,y,t,theme){const sway=reduce?0:Math.sin(t*1.3+x)*3;round(x-5,y-55,10,55,4,'#8e674f');ellipse(x-17+sway,y-63,24,31,theme===2?'#7e8cad':'#477f70');ellipse(x+12+sway,y-70,29,38,theme===2?'#b9a0bc':'#6da184');ellipse(x+2+sway,y-88,20,23,theme===2?'#d1b4c8':'#93bd8b');ellipse(x+7+sway,y-81,7,5,'#dce4a34a')}
function diamond(x,y,r,c){path(c,[[x,y-r],[x+r*.7,y],[x,y+r],[x-r*.7,y]])}
function drawLife(l,t){
 for(const [x,w] of l.brush||[]){for(let j=0;j<w;j+=13){ellipse(x+j+7,334,12,19,'#547b68');ellipse(x+j+4,323,8,13,'#7f9d73')}}
 for(const p of l.thorns||[]){const st=thornPhase(p,s.time);round(p.x,344,p.w,6,3,'#566853');for(let x=p.x+7;x<p.x+p.w;x+=12){const h=st==='active'?27:st==='warn'?12:4;path(st==='warn'?'#dfaa69':'#80586a',[[x-6,346],[x,346-h],[x+6,346]]);if(st==='warn')ellipse(x,339,3,3,'#ffdb91')}}
 for(const p of l.pods||[]){const e=podPose(p,s.time);line(p.x,0,p.x,123,'#65796b',4);if(e.state==='warn'){ellipse(p.x,350,23,3,'#a6635277');ellipse(p.x,130,18,20,'#f5cb87');}if(e.state!=='spent'){ellipse(p.x,e.y,14,18,'#a36e55');ellipse(p.x-4,e.y-5,6,9,'#e4bd83');if(e.state==='warn')ellipse(p.x,e.y,4,4,'#fff0aa')}}
 for(let k=0;k<(l.predators||[]).length;k++){const p=l.predators[k],e=predatorPose(p,s.time);if(s.stunned.includes(k)){ellipse(e.x,346,10,3,'#786f54');continue}g.save();g.translate(e.x,e.y);g.scale(e.face,1);if(p.kind==='bramble'){ellipse(0,0,19,13,'#765766');for(let j=-12;j<12;j+=8)path('#b89271',[[j-4,-7],[j,-20],[j+5,-8]]);ellipse(13,-3,9,9,'#bc8a76');ellipse(16,-5,2.5,3,'#3b3442');line(-9,9,-12+Math.sin(t*15)*4,14,'#59495a',4);line(8,9,9-Math.sin(t*15)*4,14,'#59495a',4)}else{const wing=reduce?0:Math.sin(t*9)*9;path('#737b9e',[[-26,-7-wing],[-5,-5],[0,12],[7,-5],[26,-7+wing],[11,6],[0,17],[-12,6]]);ellipse(0,0,10,9,'#9a9aba');ellipse(7,-2,3,3,'#f0cc82');path('#c59167',[[9,0],[16,3],[9,5]])}g.restore()}
 for(let k=0;k<(l.shells||[]).length;k++){if(s.shellsTaken.includes(k))continue;const x=l.shells[k];ellipse(x,315,14,17,'#b6e1db77');g.strokeStyle='#effbdf';g.lineWidth=2;g.beginPath();g.arc(x,315,11,0,Math.PI*2);g.stroke();diamond(x,315,8,'#bdebdc')}
 for(let k=0;k<(l.switches||[]).length;k++){const p=l.switches[k],on=s.activated.includes(k);round(p.x-16,p.y-17,32,17,5,'#8d7a61');line(p.x,p.y-14,p.x+(on?16:-16),p.y-42,'#635d57',6);ellipse(p.x+(on?16:-16),p.y-42,9,9,on?'#9eda9c':'#eab665');line(p.x,p.y-2,p.bridge[0],p.y-2,on?'#d2d99b':'#8b8068',2)}
 if(l.core&&!s.core){const [x,y]=l.core;const bob=reduce?0:Math.sin(t*3)*4;ellipse(x,y+bob,25,25,'#ffe9a640');ellipse(x,y+bob,17,17,'#ffdf8277');diamond(x,y+bob,15,'#ffd56c');diamond(x,y+bob-3,7,'#fff9d6')}
}
function draw(t){const l=LEVELS[s.index],th=l.theme,sky=['#a5d8ce','#91cbdc','#b8bbdf','#88d6de','#b7c1bf','#c0a6c8','#a6c5a2','#b5c6dc','#c3ab99','#8faec0'][th];g.setTransform(dpr*scale,0,0,dpr*scale,0,0);g.clearRect(0,0,W,450);let grad=g.createLinearGradient(0,0,0,450);grad.addColorStop(0,sky);grad.addColorStop(1,'#fff0c9');g.fillStyle=grad;g.fillRect(0,0,W,450);ellipse(W*.77,72,36,36,'#fff3c3');
for(let j=-1;j<Math.ceil(W/200)+3;j++){let x=j*200-(camera*.09)%200;ellipse(x+40,72+Math.sin(j*2)*20,38,10,'#f9f7e1bc');ellipse(x+28,66+Math.sin(j*2)*20,19,16,'#f9f7e1bc');ellipse(x+55,65+Math.sin(j*2)*20,23,18,'#f9f7e1bc')}
for(let z=0;z<2;z++){g.fillStyle=z?'#7ea99a':'#aec6bb';g.beginPath();g.moveTo(0,450);for(let x=0;x<=W+12;x+=12)g.lineTo(x,210+z*40+Math.sin((x+camera*(z?.22:.11))/115)*35+Math.sin((x+camera*.13)/45)*9);g.lineTo(W,450);g.fill()}
g.save();g.translate(-camera,0);
for(let x=100;x<l.width;x+=146)if(x>camera-80&&x<camera+W+80&&l.solids.some(([a,y,w,h])=>h>45&&y===350&&x>a+20&&x<a+w-20))tree(x,350,t,th);
if(th===3){g.fillStyle='#69b6c8';g.fillRect(camera,386,W,64);for(let x=Math.floor(camera/45)*45;x<camera+W;x+=45){line(x,399+Math.sin(t*2+x)*3,x+20,399+Math.sin(t*2+x)*3,'#dbf3d9',2)}}
if(th===4){for(const x of [410,845]){round(x-8,210,16,140,5,'#82776a');ellipse(x,218,13,13,'#d3b180')}line(410,222,845,222,'#817568',3);const p=ferryRect(l,s.time);line(p[0]+p[2]/2,222,p[0]+p[2]/2,p[1],'#82776a',3);ellipse(p[0]+p[2]/2,222,8,8,'#c89d68')}
if(th===5){for(const x of [150,650,1120,1850]){line(x,350,x,245,'#695c76',5);line(x,246,x+18,246,'#695c76',4);ellipse(x+18,258,12,15,s.lever?'#ffdf91':'#a98ba4');round(x+12,250,12,16,4,s.lever?'#fff0b3':'#b8a0bd')}}
if(th===1){round(300,207,95,143,8,'#c59a70');path('#a65c50',[[282,215],[348,155],[413,215]]);round(337,280,25,70,10,'#775650');round(321,230,20,27,9,'#f9dc9a');g.save();g.translate(410,302);g.rotate(s.lever?t*1.5:0);ellipse(0,0,40,40,'#a37452');ellipse(0,0,32,32,'#e5bc82');for(let j=0;j<8;j++){g.rotate(Math.PI/4);line(0,0,0,37,'#855c48',6)}ellipse(0,0,8,8,'#77574b');g.restore()}
for(const [x,y,w,h] of solidRects(l,s)){if(x+w<camera-30||x>camera+W+30)continue;round(x,y,w,h,7,h<30?'#b38d61':'#a77a57');round(x,y,w,Math.min(h,13),5,['#7eaf79','#7eaf79','#a8a8c5','#a8c9b0','#b6a186','#a7a1c8','#839f65','#9aacc3','#b99a72','#8caa9a'][th]);for(let j=x+14;j<x+w-8;j+=26){if(h>45){ellipse(j,y+32+Math.sin(j)*9,8,3,'#8b614957');ellipse(j+5,y+68,5,2,'#d8ac7c60')}if(h>30&&Math.sin(j*8)>.0){line(j,y-2,j+3,y-10,'#427a62',2);ellipse(j+4,y-11,3,3,'#f4d28a')}}}
drawLife(l,t);
if(l.lever){const [x,y]=l.lever;round(x-16,y-16,32,16,5,'#a47750');line(x,y-13,x+(s.lever?15:-15),y-43,'#674f45',6);ellipse(x+(s.lever?15:-15),y-43,8,8,s.lever?'#9eda9c':'#eab665')}
if(l.spring){const [x,y]=l.spring;line(x,y,x,y-20,'#497961',7);ellipse(x,y-17,28,10,'#9c74bb');ellipse(x,y-22,24,9,'#d5a6db');ellipse(x,y-21,8,5,'#f9df91')}
for(const x of l.checks){round(x-8,317,16,33,7,'#788b8d');diamond(x,311,12,s.checkpoint>=x?'#fff2a5':'#a3bec0')}
for(let k=0;k<l.seeds.length;k++){if(s.collected.includes(k))continue;let [x,y]=l.seeds[k];y+=reduce?0:Math.sin(t*3+k)*3;ellipse(x,y,13,13,'#fbe4a145');diamond(x,y,10,'#ffe098');diamond(x,y-2,5,'#fff9d8')}
const ex=l.exit,lit=s.core&&(!l.lever||s.lever)&&(l.switches||[]).every((_,k)=>s.activated.includes(k));
if(th===9){line(ex,350,ex,150,'#786d58',28);for(let j=-2;j<=2;j++){line(ex,200,ex+j*35,115+Math.abs(j)*22,'#786d58',13);ellipse(ex+j*39,110+Math.abs(j)*15,43,40,lit?'#a5bc83':'#777e83');if(lit)ellipse(ex+j*38,112+Math.abs(j)*15,9,9,'#ffe39a')}}
round(ex-25,275,50,75,22,lit?'#9ab889':'#758f87');round(ex-17,284,34,66,15,lit?'#e8be71':'#365b61');ellipse(ex,277,9,9,lit?'#fff4ad':'#9a9e93');for(let k=0;k<4;k++)diamond(ex-15+k*10,302+Math.sin(t*2+k)*5,3,lit?'#fff0b4':'#708589');
for(const [x] of l.signs){round(x-3,316,6,34,2,'#83604a');round(x-17,310,34,17,4,'#e3c38d');line(x-8,318,x+8,318,'#936f56',2)}
// Original character, expressive limbs, scarf and ears. Visual only; collider remains stable.
const stride=s.grounded&&!reduce?Math.sin(t*17)*Math.min(6,Math.abs(s.vx)/40):0;
const receiver=shadowSurface(l,s);if(receiver){g.save();g.beginPath();g.rect(receiver.x,receiver.y,receiver.w,receiver.h);g.clip();const fade=1-receiver.distance/165;g.globalAlpha=fade*.24;ellipse(s.x,receiver.y+2,13+receiver.distance*.035,3,'#29483a');g.restore()}g.save();g.translate(s.x,s.y+40);if(s.hidden)g.globalAlpha=.45;if(s.hitFlash>0)g.globalAlpha*=.65;g.scale(s.face*(1+s.squash*.16),1-s.squash*.13);line(-7,-9,-7+stride,0,'#534f55',7);line(7,-9,7-stride,0,'#534f55',7);ellipse(0,-15,12,13,'#d19a66');line(-10,-22,-15-Math.abs(s.vx)/35,-13,'#d19a66',6);ellipse(-8,-39,5,10,'#d4a06e');ellipse(8,-39,5,10,'#d4a06e');ellipse(0,-31,15,13,'#efc58a');ellipse(4,-32,2,3,'#293e44');ellipse(11,-32,2,3,'#293e44');path('#c96552',[[-12,-22],[11,-22],[4,-17],[-12,-16],[-20-Math.abs(s.vx)/20,-12],[-18,-19]]);g.restore();
if(s.shield){g.strokeStyle='#daf4d7';g.lineWidth=2;g.beginPath();g.ellipse(s.x,s.y+19,22,28,0,0,Math.PI*2);g.stroke()}if(s.core){ellipse(s.x-13*s.face,s.y+23,8,8,'#ffdb7c80');diamond(s.x-13*s.face,s.y+23,5,'#fff0a1')}
for(let j=0;j<8;j++){let x=(j*213+Math.sin(t*.7+j)*18)%l.width,y=190+Math.sin(t*1.7+j*2)*15;ellipse(x,y,2,2,'#fff2b9')}
g.restore()}
function updateHUD(){const l=LEVELS[s.index];$('chapter').textContent=(s.index+1)+' / '+LEVELS.length+' · '+l.title;$('seeds').textContent=(s.core?'◆':'◇')+'  ✦ '+s.collected.length+' / '+l.seeds.length;const actionable=actionTarget(l,s);$('act').hidden=!(mode==='play'&&actionable)}
function frame(ms){let dt=Math.min(.05,(ms-(last||ms))/1000);last=ms;if(mode==='play'){acc+=dt;while(acc>=TUNE.step){const kd=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);tick(s,{dir:kd||dir,jump:queuedJump,release:queuedRelease,act:queuedAct});queuedJump=queuedRelease=queuedAct=false;acc-=TUNE.step;if(s.finished){finish();break}}const target=Math.max(0,Math.min(LEVELS[s.index].width-W,s.x-W*.4));camera+= (target-camera)*(reduce?1:1-Math.exp(-dt*10));}draw(ms/1000);updateHUD();requestAnimationFrame(frame)}
requestAnimationFrame(frame);if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('./sw.js').catch(()=>{});
