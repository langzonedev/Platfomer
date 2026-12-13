import {LEVELS,REGIONS,TUNE,makeState,tick,ferryRect,solidRects,shadowSurface,normaliseSave,predatorPose,thornPhase,podPose,actionTarget,retreatPose,rideRect,guardianReady,bridgeProgress} from './engine.mjs';
import {BIOMES,terrainDecor,createWorldArt} from './world.mjs';
import {campaignSave,canPlay,completeStage,POWER_NAMES,POWER_HELP} from './campaign.mjs';
const $=id=>document.getElementById(id),canvas=$('scene'),g=canvas.getContext('2d'),keys=new Set();
let save=campaignSave(null,LEVELS,REGIONS);try{save=campaignSave(JSON.parse(localStorage.getItem('tavi-v1')),LEVELS,REGIONS)}catch{}
let nextStage=null;
let s=makeState(save.next),mode='menu',camera=0,W=800,scale=1,dpr=1,dir=0,moveId=null,jumpId=null,queuedJump=false,queuedRelease=false,queuedAct=false,jumpHeld=false,last=0,acc=0;
let moveOrigin=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(canvas.clientWidth*dpr);canvas.height=Math.round(canvas.clientHeight*dpr);scale=canvas.clientHeight/450||1;W=canvas.clientWidth/scale}
addEventListener('resize',resize);resize();
function installGameplayGestureGuard(target,isPlaying){
 const block=e=>{if(isPlaying()&&e.cancelable)e.preventDefault()};
 const multi=e=>{if(e.touches?.length>1)block(e)};
 for(const name of ['touchstart','touchmove'])target.addEventListener(name,multi,{passive:false,capture:true});
 for(const name of ['gesturestart','gesturechange','gestureend','dblclick'])target.addEventListener(name,block,{passive:false,capture:true});
 target.addEventListener('wheel',e=>{if(e.ctrlKey)block(e)},{passive:false,capture:true});
}
installGameplayGestureGuard(document,()=>mode==='play');
function syncPlayGestures(){$('game').classList.toggle('playing',mode==='play')}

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
$('act').onpointerdown=e=>{if(mode==='play'){e.preventDefault();queuedAct=true}};$('act').onclick=e=>{if(mode==='play'&&e.detail===0)queuedAct=true};
addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&(e.code==='Space'||e.code==='Enter'))return;if(['ArrowLeft','ArrowRight','ArrowUp','Space','KeyA','KeyD','KeyE'].includes(e.code)){e.preventDefault();keys.add(e.code);if(!e.repeat&&(e.code==='Space'||e.code==='ArrowUp'))pressJump();if(!e.repeat&&e.code==='KeyE')queuedAct=true}if(e.code==='Escape')togglePause()});
addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space'||e.code==='ArrowUp'){if(!keys.has('Space')&&!keys.has('ArrowUp')&&jumpId===null)releaseJump()}});
addEventListener('blur',()=>{clear();if(mode==='play')showPause()});document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();if(mode==='play')showPause()}});
$('portrait').onclick=()=> $('rotate').classList.add('dismissed');
function panel(title,subtitle,desc,primary,secondary){$('title').textContent=title;$('subtitle').textContent=subtitle;$('desc').textContent=desc;$('primary').textContent=primary;$('secondary').hidden=!secondary;$('panel').hidden=false;$('map').hidden=true;syncPlayGestures();clear()}
function start(index){if(!canPlay(save,LEVELS,REGIONS,index))return;s=makeState(index);if(LEVELS[index].stage===8&&save.relics[LEVELS[index].region])s.power=LEVELS[index].power;camera=0;mode='play';syncPlayGestures();$('panel').hidden=true;clear();acc=0;document.activeElement?.blur()}
function showPause(){mode='pause';panel('Rest a little',LEVELS[s.index].title,'Your journey is right where you left it.','Keep wandering',true);$('secondary').textContent='Restart level'}
function togglePause(){if(mode==='play')showPause();else if(mode==='pause'){mode='play';syncPlayGestures();$('panel').hidden=true;clear();document.activeElement?.blur()}}
$('pause').onclick=togglePause;
$('primary').onclick=()=>{if(mode==='menu')start(save.next);else if(mode==='pause')togglePause();else if(mode==='complete'&&nextStage!==undefined&&nextStage!==null)start(nextStage);else if(mode==='end')showMap()};
$('secondary').onclick=()=>mode==='pause'?start(s.index):showMap();
$('mapButton').onclick=showMap;
function showMap(){clear();if(mode==='play')showPause();$('panel').hidden=true;$('map').hidden=false;renderMap(LEVELS[s.index].region)}
$('mapBack').onclick=()=>{$('map').hidden=true;$('panel').hidden=false};
function renderMap(selected){const r=REGIONS[selected];$('regionSelect').replaceChildren(...REGIONS.map(q=>{const b=document.createElement('button');b.textContent=(q.id+1)+' · '+q.name;b.disabled=q.id>save.unlocked;b.className=q.id===selected?'chosen':'';b.onclick=()=>renderMap(q.id);return b}));$('regionTitle').textContent=r.name;$('regionGoal').textContent=r.goal+' · '+r.stages.filter(id=>save.completed[id]).length+'/10';$('relicLabel').textContent=(save.relics[r.id]?'◆ ':'◇ ')+r.relic+' · '+POWER_NAMES[r.power]+' — '+POWER_HELP[r.power];$('stageGrid').replaceChildren(...r.stages.map((id,i)=>{const b=document.createElement('button');b.disabled=!canPlay(save,LEVELS,REGIONS,id);b.textContent=(save.completed[id]?'✓ ':i===9?'◆ ':'')+(i+1)+' · '+LEVELS[id].title;b.onclick=()=>{$('map').hidden=true;start(id)};return b}));}
if(save.completed.some(Boolean))$('primary').textContent='Continue wandering';$('secondary').hidden=true;
function finish(){const l=LEVELS[s.index],r=REGIONS[l.region];nextStage=completeStage(save,LEVELS,REGIONS,s.index,s.collected.length);try{localStorage.setItem('tavi-v1',JSON.stringify(save))}catch{}mode=nextStage===undefined?'end':'complete';const reward=l.stage===3?r.relic+' recovered · '+POWER_NAMES[r.power]:l.stage===10?r.goal+' — complete!':s.collected.length+' of '+l.seeds.length+' waylights';panel(mode==='end'?'The Reach shines again!':l.stage===10?'Region restored!':l.stage===3?'A new power awakens':'Waystone rekindled',r.name+' · '+l.stage+'/10',reward,mode==='end'?'Explore the Reach':l.stage===10?'Next region':'Next little adventure',false)}
function ellipse(x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()}
function path(c,pts){g.fillStyle=c;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.closePath();g.fill()}
function round(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function line(x,y,x2,y2,c,w=2){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
const art=createWorldArt(g,ellipse,path,round,line);const decor=LEVELS.map(terrainDecor);
function diamond(x,y,r,c){path(c,[[x,y-r],[x+r*.7,y],[x,y+r],[x-r*.7,y]])}
// Each bridge has a visible bank attachment, physical deployment and distinct regional material.
// The full traversable deck is only enabled by the same progress value used for its animation.
function drawBridge(rect,kind,q,b){const [x,y,w,h]=rect,end=x+w,e=q*q*(3-2*q),stone='#827a66',wood='#92704f',gold='#d8b880',rope='#75644d';
 if(end<camera-100||x>camera+W+100)return;
 for(const a of [x-9,end+9]){round(a-9,y-12,18,29,4,stone);ellipse(a,y-4,5,5,'#d3b68a')}
 const deck=(a,yy,len,base=wood,top=gold)=>{if(len<=.1)return;round(a,yy,len,h,3,base);round(a,yy,len,5,2,top);for(let j=a+12;j<a+len-3;j+=19)line(j,yy+5,j,yy+h-3,base===wood?'#6f553e':'#596c65',1.5)};
 const rotateDeck=(a,angle,len)=>{g.save();g.translate(a,y);g.rotate(angle);deck(0,0,len);g.restore()};
 if(kind==='draw'){const a=-(1-e)*Math.PI*.49;line(x-15,y,x-15,y-122,rope,8);ellipse(x-15,y-122,9,9,gold);rotateDeck(x,a,w);const tip=[x+Math.cos(a)*w,y+Math.sin(a)*w];line(x-15,y-122,tip[0],tip[1],rope,2.5)}
 else if(kind==='fold'){const half=w/2,a=-(1-e)*Math.PI*.48;rotateDeck(x,a,half);g.save();g.translate(end,y);g.rotate(-a);g.scale(-1,1);deck(0,0,half);g.restore();ellipse(x,y,6,6,gold);ellipse(end,y,6,6,gold)}
 else if(kind==='lift'){const yy=y-(1-e)*110;for(const a of [x-10,end+10]){line(a,y+12,a,y-135,stone,10);line(a,y+12,a,y-135,'#b9a586',3);ellipse(a,y-135,9,9,gold)}line(x-10,y-135,end+10,y-135,rope,4);line(x-10,y-135,x+12,yy,rope,2.5);line(end+10,y-135,end-12,yy,rope,2.5);deck(x,yy,w,'#937b62','#cbb78a')}
 else if(kind==='pontoon'){const yy=y+(1-e)*65;for(let j=0;j<6;j++){const a=x+j*w/6;round(a+2,yy+7,w/6-4,Math.max(16,h+7),7,'#729ca3');line(a+9,yy+9,a+9,yy+h+9,'#476e77',2)}deck(x,yy,w,'#a58159','#d6c08c');line(x-9,y-4,x+5,yy+8,rope,2);line(end+9,y-4,end-5,yy+8,rope,2)}
 else if(kind==='slide'){const len=w*e;round(x-36,y-5,36,28,4,'#7e8179');line(x-29,y+9,x-2,y+9,'#c8b78d',3);deck(x,y,len,'#87918e','#d2c5a4');if(len>1){for(let j=x+9;j<x+len;j+=21){line(j,y+8,Math.min(j+11,x+len),y+h-3,'#596c65',3)}round(x+len-5,y,5,h,2,'#a88a64')}}
 else if(kind==='rope'){const len=w*e;for(const a of [x-10,end+10]){line(a,y+4,a,y-49,wood,7);ellipse(a,y-49,6,6,gold)}if(len>1){deck(x,y,len,'#947350','#e2c28e');line(x-10,y-38,x+len,y-38,rope,3);line(x-10,y-12,x+len,y-12,rope,3);for(let j=x+8;j<x+len;j+=28)line(j,y-38,j,y,rope,2)}else{ellipse(x-12,y-26,9,13,rope);ellipse(x-12,y-26,5,8,gold)}}
 else if(kind==='caps'){const count=6,step=w/count;for(let j=0;j<count;j++){const a=x+(j+.5)*step,v=Math.max(0,Math.min(1,e*1.45-j*.09));if(v<=0)continue;const yy=y+(1-v)*43;line(a,y+65,a,yy+10,'#d1bba6',Math.max(3,10*v));ellipse(a,yy+7,step*.57*v,11*v,'#a18ab6');ellipse(a,yy+2,step*.56*v,5*v,'#e0c2d8')}if(q>=1)round(x,y,w,5,2,'#d9bfdb');else ellipse(x-10,y+5,10,9,'#c8b2ce')}
 else {const len=w*e,root=kind==='root',base=root?'#887454':'#65866b',top=root?'#c4ae7d':'#a7c68b';if(len>1){deck(x,y,len,base,top);for(let j=x+10;j<x+len;j+=23){line(j,y+4,Math.min(j+15,x+len),y+h-3,root?'#665a43':'#47775a',3);if(!root&&j+5<x+len)ellipse(j+3,y-1,6,3,'#b8ce8b')}}line(x-20,y+11,x,y+6,base,8);line(end,y+6,end+20,y+11,base,8);if(q===0)ellipse(x-8,y-4,9,6,top)}
}
function drawBridgeControl(p,on,locked,kind,q){const x=p.x,y=p.y,plant=['caps','vine','root'].includes(kind),c=on?'#a8d59b':locked?'#92978e':'#f0bd68';
 if(plant){line(x,y,x,y-27,'#647d5c',6);ellipse(x-9,y-12,10,5,'#8aa879');ellipse(x+9,y-18,10,5,'#8aa879');ellipse(x,y-32,13,12,c);diamond(x,y-32,6,'#fff2c2')}
 else if(['lift','slide','pontoon'].includes(kind)){round(x-15,y-13,30,13,4,'#8d7a61');line(x,y-13,x,y-33,'#6f6555',6);g.save();g.translate(x,y-34);g.rotate(q*Math.PI*2);ellipse(0,0,13,13,'#ae895f');for(let j=0;j<4;j++){g.rotate(Math.PI/2);line(0,0,0,12,'#6e5a48',3)}ellipse(0,0,5,5,c);g.restore()}
 else{round(x-16,y-17,32,17,5,'#8d7a61');line(x,y-14,x+(on?16:-16),y-42,'#635d57',6);ellipse(x+(on?16:-16),y-42,10,10,c)}
 if(!on&&!locked){g.strokeStyle='#ffe2a16b';g.lineWidth=2;g.beginPath();g.arc(x,y-32,21,0,Math.PI*2);g.stroke()}
}
function drawLife(l,t){
 for(const [x,w] of l.brush||[]){for(let j=0;j<w;j+=13){ellipse(x+j+7,334,12,19,'#547b68');ellipse(x+j+4,323,8,13,'#7f9d73')}}
 for(const p of l.thorns||[]){const st=thornPhase(p,s.time);round(p.x,344,p.w,6,3,'#566853');for(let x=p.x+7;x<p.x+p.w;x+=12){const h=st==='active'?27:st==='warn'?12:4;path(st==='warn'?'#dfaa69':'#80586a',[[x-6,346],[x,346-h],[x+6,346]]);if(st==='warn')ellipse(x,339,3,3,'#ffdb91')}}
 for(const p of l.pods||[]){if(p.x<camera-150||p.x>camera+W+150)continue;const e=podPose(p,s.time);if(e.state==='warn'){ellipse(p.x,p.floorY-1,21,3,'#81564566');}if(e.state==='fall'){ellipse(p.x,e.y,14,18,'#a36e55');ellipse(p.x-4,e.y-5,6,9,'#e4bd83')}if(e.state==='spent'){ellipse(p.x,p.floorY-5,14,5,'#9c704f');for(let j=-1;j<=1;j++)ellipse(p.x+j*9,p.floorY-4,3,2,'#e2bd82')}}
 for(let k=0;k<(l.predators||[]).length;k++){const p=l.predators[k],e=predatorPose(p,s.time);if(s.stunned.includes(k)){const r=retreatPose(s,k);if(r?.visible){g.save();g.globalAlpha=1-r.progress;ellipse(r.x,p.y-9+r.progress*9,17*(1-r.progress*.35),Math.max(2,9*(1-r.progress)),'#765766');for(let j=-1;j<=1;j++)ellipse(r.x+j*8,p.y-2,3,2,'#a58c65');g.restore()}continue}g.save();g.translate(e.x,e.y);g.scale(e.face,1);if(p.kind==='bramble'){ellipse(0,0,19,13,'#765766');for(let j=-12;j<12;j+=8)path('#b89271',[[j-4,-7],[j,-20],[j+5,-8]]);ellipse(13,-3,9,9,'#bc8a76');ellipse(16,-5,2.5,3,'#3b3442');line(-9,9,-12+Math.sin(t*15)*4,14,'#59495a',4);line(8,9,9-Math.sin(t*15)*4,14,'#59495a',4)}else{const wing=reduce?0:Math.sin(t*9)*9;path('#737b9e',[[-26,-7-wing],[-5,-5],[0,12],[7,-5],[26,-7+wing],[11,6],[0,17],[-12,6]]);ellipse(0,0,10,9,'#9a9aba');ellipse(7,-2,3,3,'#f0cc82');path('#c59167',[[9,0],[16,3],[9,5]])}g.restore()}
 for(let k=0;k<(l.shells||[]).length;k++){const x=l.shells[k];line(x,350,x,325,'#547c6d',3);ellipse(x-7,334,8,4,'#91ad81');ellipse(x+7,339,8,4,'#91ad81');if(s.shellsTaken.includes(k))continue;ellipse(x,315,14,17,'#b6e1db77');g.strokeStyle='#effbdf';g.lineWidth=2;g.beginPath();g.arc(x,315,11,0,Math.PI*2);g.stroke();diamond(x,315,8,'#bdebdc')}
 for(let k=0;k<(l.switches||[]).length;k++){const p=l.switches[k],on=s.activated.includes(k),locked=p.requires!==undefined&&!s.activated.includes(p.requires),q=bridgeProgress(l,s,k),kind=p.style||l.bridgeStyle||'draw';if(p.resonant){ellipse(p.x,p.y-22,25,27,'#c7d3a344');diamond(p.x,p.y-52,7,'#c9edbf')}drawBridgeControl(p,on,locked,kind,q);line(p.x,p.y,p.x,348,'#8b8068',3);line(p.x,348,p.bridge[0],348,on?'#d2d99b':'#8b8068',2)}
 if(l.relicPickup&&!s.relicFound){const [x,y]=l.relicPickup;ellipse(x,y,20,22,'#a3d9c877');diamond(x,y,13,'#b0e9c9');diamond(x,y-2,6,'#fff5be')}
 if(l.core&&!s.core){const [x,y]=l.core;const bob=reduce?0:Math.sin(t*3)*4;ellipse(x,y+bob,25,25,'#ffe9a640');ellipse(x,y+bob,17,17,'#ffdf8277');diamond(x,y+bob,15,'#ffd56c');diamond(x,y+bob-3,7,'#fff9d6')}
}
// Draw machinery in the same coordinate system as its collision surface.
function drawRide(p,t){const [x,y,w,h]=rideRect(p,s.time),cx=x+w/2;
 if(p.kind==='lift'){const a=p.anchorX;for(const dx of [-46,46]){line(a+dx,350,a+dx,p.anchorY,'#796b59',9);line(a+dx,350,a+dx,p.anchorY,'#aa9473',3)}line(a-55,p.anchorY,a+55,p.anchorY,'#6e6053',12);ellipse(a,p.anchorY,15,15,'#ab8962');ellipse(a,p.anchorY,6,6,'#68594e');line(a,p.anchorY,cx,y,'#625a50',3);line(x+9,y,cx,y-28,'#76624f',3);line(x+w-9,y,cx,y-28,'#76624f',3);line(cx,y-28,cx,p.anchorY,'#78664d',2)}
 else if(p.kind==='swing'){const a=p.anchorX;const left=p.anchorX-Math.sin(p.angle)*p.length-30,right=p.anchorX+Math.sin(p.angle)*p.length+30;line(left-35,350,left-35,p.anchorY,'#735f4c',15);line(right+35,350,right+35,p.anchorY,'#735f4c',15);line(left-35,p.anchorY,right+35,p.anchorY,'#735f4c',15);line(left-35,p.anchorY+20,left+12,p.anchorY,'#9d805f',6);line(right+35,p.anchorY+20,right-12,p.anchorY,'#9d805f',6);ellipse(a,p.anchorY,12,12,'#c39d6e');line(a-5,p.anchorY,x+10,y,'#6f6050',3);line(a+5,p.anchorY,x+w-10,y,'#6f6050',3)}
 else {const a=p.left-25,b=p.right+p.w+25;for(const q of [a,b]){line(q,350,q,p.anchorY,'#77695c',11);ellipse(q,p.anchorY,10,10,'#c09e70')}line(a,p.anchorY,b,p.anchorY,'#6c6960',3);ellipse(cx,p.anchorY,9,9,'#ac9270');line(cx,p.anchorY,cx,y-24,'#6a6255',3);line(cx,y-24,x+10,y,'#776957',3);line(cx,y-24,x+w-10,y,'#776957',3)}
}
function drawRideDeck(p){const [x,y,w,h]=rideRect(p,s.time);round(x,y,w,h,4,'#8e6a4b');round(x,y,w,5,2,'#d6b884');for(let j=x+13;j<x+w-5;j+=16){line(j,y+5,j,y+h-3,'#71543f',1);ellipse(j,y+7,2,2,'#bfa477')}round(x+5,y+h-5,w-10,5,2,'#706052')}
function draw(t){const l=LEVELS[s.index],th=l.theme,b=BIOMES[th];g.setTransform(dpr*scale,0,0,dpr*scale,0,0);g.clearRect(0,0,W,450);art.background(l,W,camera,t,reduce);
g.save();g.translate(-camera,0);
for(const o of decor[s.index])if(o.x>camera-120&&o.x<camera+W+120)art.plant(o,b,t,reduce);
for(const p of l.pods||[])if(p.x>camera-150&&p.x<camera+W+150)art.host(p,b,t,reduce,podPose(p,s.time));
if(th===3){const sea=g.createLinearGradient(0,386,0,450);sea.addColorStop(0,'#8bcbd0');sea.addColorStop(.16,'#69b6c8');sea.addColorStop(1,'#4b93ad');g.fillStyle=sea;g.fillRect(camera,386,W,64)}
if(l.ferry){for(const x of [410,845]){round(x-8,210,16,140,5,'#82776a');ellipse(x,218,13,13,'#d3b180')}line(410,222,845,222,'#817568',3);const p=ferryRect(l,s.time);line(p[0]+p[2]/2,222,p[0]+p[2]/2,p[1],'#82776a',3);ellipse(p[0]+p[2]/2,222,8,8,'#c89d68')}
if(th===5){for(const x of [150,650,1120,1850,2270].filter(x=>l.solids.some(([a,y,w,h])=>y===350&&h>45&&x>=a&&x<=a+w))){line(x,350,x,245,'#695c76',5);line(x,246,x+18,246,'#695c76',4);ellipse(x+18,258,12,15,s.lever?'#ffdf91':'#a98ba4');round(x+12,250,12,16,4,s.lever?'#fff0b3':'#b8a0bd')}}
if(l.lever&&th===1){round(300,207,95,143,8,'#c59a70');path('#a65c50',[[282,215],[348,155],[413,215]]);round(337,280,25,70,10,'#775650');round(321,230,20,27,9,'#f9dc9a');g.save();g.translate(410,302);g.rotate(s.lever?t*1.5:0);ellipse(0,0,40,40,'#a37452');ellipse(0,0,32,32,'#e5bc82');for(let j=0;j<8;j++){g.rotate(Math.PI/4);line(0,0,0,37,'#855c48',6)}ellipse(0,0,8,8,'#77574b');g.restore()}
for(const p of l.rides||[])if(rideRect(p,s.time)[0]>camera-400&&rideRect(p,s.time)[0]<camera+W+400)drawRide(p,t);
for(const rect of solidRects(l,s)){if(rect===l.bridge||(l.switches||[]).some(p=>p.bridge===rect))continue;const [x,y,w,h]=rect;if(x+w<camera-30||x>camera+W+30)continue;round(x,y,w,h,7,h<30?'#b38d61':b.soil);round(x,y,w,Math.min(h,13),5,b.top);for(let j=x+14;j<x+w-8;j+=26){if(h>45){ellipse(j,y+32+Math.sin(j)*9,8,3,'#8b614957');ellipse(j+5,y+68,5,2,'#d8ac7c60')}if(h>30&&Math.sin(j*8)>.0){line(j,y-2,j+3,y-10,'#427a62',2);ellipse(j+4,y-11,3,3,'#f4d28a')}}}
for(const p of l.rides||[])drawRideDeck(p);
if(l.bridge)drawBridge(l.bridge,l.bridgeStyle||'draw',bridgeProgress(l,s,-1),b);for(let k=0;k<(l.switches||[]).length;k++){const p=l.switches[k];drawBridge(p.bridge,p.style||l.bridgeStyle||'draw',bridgeProgress(l,s,k),b)}
drawLife(l,t);
if(l.lever){const [x,y]=l.lever;drawBridgeControl({x,y},s.lever,false,l.bridgeStyle||'draw',s.lever?1:0)}
for(const [x,y] of [...(l.springs||[]),...(l.spring?[l.spring]:[])]){line(x,y,x,y-20,'#497961',7);ellipse(x,y-17,28,10,'#9c74bb');ellipse(x,y-22,24,9,'#d5a6db');ellipse(x,y-21,8,5,'#f9df91')}
for(const x of l.checks){round(x-8,317,16,33,7,'#788b8d');diamond(x,311,12,s.checkpoint>=x?'#fff2a5':'#a3bec0')}
for(let k=0;k<l.seeds.length;k++){if(s.collected.includes(k))continue;let [x,y]=l.seeds[k];y+=reduce?0:Math.sin(t*3+k)*3;ellipse(x,y,13,13,'#fbe4a145');diamond(x,y,10,'#ffe098');diamond(x,y-2,5,'#fff9d8')}
const ex=l.exit,lit=(!l.relicPickup||s.relicFound)&&(!l.guardian||s.guardianLit===l.guardian.nodes.length)&&s.core&&(!l.lever||s.lever)&&(l.switches||[]).every((_,k)=>s.activated.includes(k));
if(l.finale&&th===9){line(ex,350,ex,150,'#786d58',28);for(let j=-2;j<=2;j++){line(ex,200,ex+j*35,115+Math.abs(j)*22,'#786d58',13);ellipse(ex+j*39,110+Math.abs(j)*15,43,40,lit?'#a5bc83':'#777e83');if(lit)ellipse(ex+j*38,112+Math.abs(j)*15,9,9,'#ffe39a')}}
if(l.guardian){for(let k=0;k<l.guardian.nodes.length;k++){const x=l.guardian.nodes[k],done=k<s.guardianLit,ready=k===s.guardianLit&&guardianReady(l,s),queued=k===s.guardianQueued;round(x-10,317,20,33,5,b.bark);ellipse(x,312,15,15,done?'#f0d38c':ready?'#e6b967':queued?'#9abf94':'#85958e');diamond(x,312,8,done?'#fff6ba':ready?'#fff0a1':'#536c69');if(ready||queued){g.strokeStyle=queued?'#bde9b0':'#ffe6a0';g.lineWidth=2;g.beginPath();g.arc(x,312,19,0,Math.PI*2);g.stroke()}if(k<l.guardian.nodes.length-1)line(x,347,l.guardian.nodes[k+1],347,done?'#e1c675':'#887c65',3)}line(ex-75,350,ex-75,205,b.bark,15);line(ex+75,350,ex+75,205,b.bark,15);line(ex-75,205,ex+75,205,b.bark,16);ellipse(ex,205,35,30,lit?'#d8ca83':b.near);diamond(ex,205,19,lit?'#fff0a1':'#8a9f95');for(let j=-1;j<=1;j++)ellipse(ex+j*48,224,8,8,lit?'#ffe19a':'#6d8178')}
round(ex-25,275,50,75,22,lit?'#9ab889':'#758f87');round(ex-17,284,34,66,15,lit?'#e8be71':'#365b61');ellipse(ex,277,9,9,lit?'#fff4ad':'#9a9e93');for(let k=0;k<4;k++)diamond(ex-15+k*10,302+Math.sin(t*2+k)*5,3,lit?'#fff0b4':'#708589');
// Old trail markers share the waystone motif rather than looking like unreadable signs.
for(const [x] of l.signs){if(!l.solids.some(([a,y,w,h])=>y===350&&h>45&&x>=a&&x<=a+w))continue;round(x-7,329,14,21,5,'#849087');diamond(x,326,5,'#e3cd89')}
// Original character, expressive limbs, scarf and ears. Visual only; collider remains stable.
const stride=s.grounded&&!reduce?Math.sin(t*17)*Math.min(6,Math.abs(s.vx)/40):0;
const receiver=shadowSurface(l,s);if(receiver){g.save();g.beginPath();g.rect(receiver.x,receiver.y,receiver.w,receiver.h);g.clip();const fade=1-receiver.distance/165;g.globalAlpha=fade*.24;ellipse(s.x,receiver.y+2,13+receiver.distance*.035,3,'#29483a');g.restore()}g.save();g.translate(s.x,s.y+40);if(s.hidden)g.globalAlpha=.45;if(s.hitFlash>0)g.globalAlpha*=.65;g.scale(s.face*(1+s.squash*.16),1-s.squash*.13);line(-7,-9,-7+stride,0,'#534f55',7);line(7,-9,7-stride,0,'#534f55',7);ellipse(0,-15,12,13,'#d19a66');line(-10,-22,-15-Math.abs(s.vx)/35,-13,'#d19a66',6);ellipse(-8,-39,5,10,'#d4a06e');ellipse(8,-39,5,10,'#d4a06e');ellipse(0,-31,15,13,'#efc58a');ellipse(4,-32,2,3,'#293e44');ellipse(11,-32,2,3,'#293e44');path('#c96552',[[-12,-22],[11,-22],[4,-17],[-12,-16],[-20-Math.abs(s.vx)/20,-12],[-18,-19]]);g.restore();
if(s.shield){g.strokeStyle='#daf4d7';g.lineWidth=2;g.beginPath();g.ellipse(s.x,s.y+19,22,28,0,0,Math.PI*2);g.stroke()}if(s.core){ellipse(s.x-13*s.face,s.y+23,8,8,'#ffdb7c80');diamond(s.x-13*s.face,s.y+23,5,'#fff0a1')}
for(let j=0;j<8;j++){let x=(j*213+Math.sin(t*.7+j)*18)%l.width,y=190+Math.sin(t*1.7+j*2)*15;ellipse(x,y,2,2,'#fff2b9')}
g.restore()}
function updateHUD(){const l=LEVELS[s.index];$('chapter').textContent=(l.region+1)+'-'+l.stage+' · '+l.title;$('seeds').textContent=(s.core?'◆':'◇')+'  ✦ '+s.collected.length+' / '+l.seeds.length;const actionable=actionTarget(l,s),button=$('act'),guardian=actionable?.kind==='guardian';button.hidden=!(mode==='play'&&actionable);button.classList.toggle('guardian-action',!!guardian);button.classList.toggle('bridge-action',!!actionable&&!guardian);button.classList.toggle('ready',!!guardian&&guardianReady(l,s));button.classList.toggle('queued',!!guardian&&s.guardianQueued===s.guardianLit);button.setAttribute('aria-label',guardian?'Awaken guardian relay':actionable?'Activate crossing':'Interact')}
function frame(ms){let dt=Math.min(.05,(ms-(last||ms))/1000);last=ms;if(mode==='play'){acc+=dt;while(acc>=TUNE.step){const kd=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);tick(s,{dir:kd||dir,jump:queuedJump,release:queuedRelease,held:jumpHeld,act:queuedAct});queuedJump=queuedRelease=queuedAct=false;acc-=TUNE.step;if(s.finished){finish();break}}const target=Math.max(0,Math.min(LEVELS[s.index].width-W,s.x-W*.4));camera+= (target-camera)*(reduce?1:1-Math.exp(-dt*10));}draw(ms/1000);updateHUD();requestAnimationFrame(frame)}
requestAnimationFrame(frame);if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('./sw.js').catch(()=>{});
