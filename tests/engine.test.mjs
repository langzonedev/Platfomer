import {LEVELS,TUNE,makeState,tick,ferryRect,shadowSurface,normaliseSave,predatorPose,thornPhase,podPose,actionTarget,damage,retreatPose,rideRect,movingRects} from '../engine.mjs';
function assert(b,m){if(!b)throw Error(m)}
function qa(){const out=[];const test=(name,f)=>{f();out.push(name)};const step=(s,n,i={})=>{for(let j=0;j<n;j++)tick(s,j===0?i:{dir:i.dir})};
test("idle and floor",()=>{let s=makeState();step(s,60);assert(s.grounded&&s.y===310&&s.x===55,"floor")});
test("speed and braking",()=>{let s=makeState();step(s,30,{dir:1});assert(s.vx===242,"speed");step(s,30);assert(s.vx===0,"brake")});
test("variable jump",()=>{let a=makeState(),b=makeState();step(a,20);step(b,20);step(a,1,{jump:true});step(b,1,{jump:true});step(a,10);step(b,10);step(b,1,{release:true});step(a,18);step(b,17);assert(a.y<b.y-15,"height")});
test("coyote time",()=>{let s=makeState();s.x=420;s.y=310;s.grounded=true;step(s,8,{dir:1});assert(!s.grounded&&s.coyote>0,"ledge");step(s,1,{jump:true,dir:1});assert(s.vy<0,"coyote")});
test("jump buffer",()=>{let s=makeState();s.y=298;s.vy=200;step(s,1,{jump:true});step(s,12);assert(s.vy<0,"buffer")});
test("lever and bridge persist",()=>{let s=makeState(1);step(s,1,{act:true});assert(!s.lever,"remote");s.x=535;step(s,1,{act:true});assert(s.lever,"lever");s.y=600;step(s,1);assert(s.lever&&s.falls===1,"persist")});
test("spring",()=>{let s=makeState(2);s.x=550;step(s,2);assert(s.vy<-700,"spring")});
test("checkpoint and seed retention",()=>{let s=makeState();s.x=570;step(s,2);assert(s.checkpoint===570,"checkpoint");s.collected=[1];s.y=600;step(s,1);assert(s.x===570&&s.collected.length===1,"restore")});
function traversal(k){const l=LEVELS[k],s=makeState(k);let stage=0;for(let n=0;n<8000&&!s.finished;n++){let jump=false,act=!!actionTarget(l,s),dir=1;
const x=s.x,g=s.grounded;
if(k===0&&g&&((x>370&&x<415)||(x>815&&x<855)))jump=true;
if(k===1&&g&&x>1150&&x<1190)jump=true;
if(k===2&&g&&((x>875&&x<930)||(x>1225&&x<1270)))jump=true;
if(k===3&&g&&((x>345&&x<390)||(x>520&&x<560)||(x>725&&x<770)||(x>900&&x<940)||(x>1340&&x<1380)))jump=true;
if(k===4){const p=ferryRect(l,s.time);if(stage===0&&x>=465){stage=1;dir=0}if(stage===1){dir=0;if(g&&Math.abs(s.vx)<1&&p[0]<450){jump=true;stage=2}}if(stage===2){dir=0;if(g&&Math.abs(s.y+40-p[1])<1)stage=3}if(stage===3){dir=0;if(x>748&&g){jump=true;dir=1;stage=4}}if(stage===4&&g&&x>1280&&x<1320)jump=true}
if(k===5&&g&&((x>370&&x<410)||(x>1550&&x<1600)))jump=true;
tick(s,{dir,jump,act});if(s.falls)throw Error("fall "+k+" x "+x+" y "+s.y+" stage "+stage+" t "+s.time)}
assert(s.finished,"not finished "+k+" x "+s.x);return s}
test("first six revised levels traversable",()=>{for(let k=0;k<6;k++)traversal(k)});
test("shadow respects terrain and bridge state",()=>{let s=makeState(1);s.x=740;s.y=220;assert(shadowSurface(LEVELS[1],s)===null,"void");s.lever=true;assert(shadowSurface(LEVELS[1],s)?.y===350,"bridge");s.x=440;s.y=175;assert(shadowSurface(LEVELS[1],s)?.y===248,"nearest raised platform");s.y=370;assert(shadowSurface(LEVELS[1],s)===null,"below ground");let b=makeState(4);b.x=480;b.y=210;assert(shadowSurface(LEVELS[4],b)?.y===300,"raft shadow")});
test("raft carries stationary rider",()=>{let s=makeState(4);s.x=480;s.y=260;s.grounded=true;let off=s.x-ferryRect(LEVELS[4],s.time)[0];step(s,100);assert(s.grounded&&Math.abs(s.x-ferryRect(LEVELS[4],s.time)[0]-off)<.01,"ride")});
test("save migration and bounds",()=>{let s=normaliseSave({next:2,best:[2,3,1]});assert(s.next===3&&s.best.length===LEVELS.length&&s.best[2]===1,"migration");assert(normaliseSave({next:2,best:[2,3,0]}).next===2,"unfinished old save");assert(normaliseSave({next:99,best:[99]}).next===LEVELS.length-1,"bound")});

// Real mechanics tested with the same tick function used by the game.
test("heartlight required for exit",()=>{const l=LEVELS[6],s=makeState(6);s.x=l.exit;s.y=310;step(s,3);assert(!s.finished,"locked");s.x=l.core[0];s.y=l.core[1]-20;step(s,1);assert(s.core,"collect");s.x=l.exit;s.y=310;s.vy=0;step(s,3);assert(s.finished,"unlocked")});
test("two local switches and bridge state",()=>{const l=LEVELS[8],s=makeState(8);assert(!actionTarget(l,s),"remote");for(let k=0;k<2;k++){s.x=l.switches[k].x;s.y=l.switches[k].y-40;step(s,1,{act:true});assert(s.activated.includes(k),"switch "+k)}s.y=600;step(s,1);assert(s.activated.length===2,"persistent")});
test("thorn and pod warning phases",()=>{const p={period:4,offset:0};assert(thornPhase(p,0)==="safe"&&thornPhase(p,2)==="warn"&&thornPhase(p,3)==="active","thorn");assert(podPose(p,2.4).state==="warn"&&podPose(p,3.3).state==="fall","pod")});
test("shield absorbs one hit; next hit returns to checkpoint",()=>{let s=makeState(6);s.shield=true;assert(!damage(s)&&!s.shield&&s.falls===0,"shield");assert(!damage(s),"grace");s.grace=0;assert(damage(s)&&s.falls===1&&s.x===s.checkpoint,"respawn")});
test("brush conceals stationary Tavi",()=>{let s=makeState(6);s.x=480;step(s,4);assert(s.hidden,"hidden");step(s,25,{dir:1});assert(!s.hidden,"moving visible")});
test("brambleback can be stunned from above",()=>{let s=makeState(6);const p=LEVELS[6].predators[0];s.x=predatorPose(p,0).x;s.y=275;s.vy=300;step(s,6);assert(s.stunned.includes(0)&&s.vy<0,"stomp")});
test("old six-level progress migrates",()=>{const o=normaliseSave({next:5,best:[1,1,1,1,1,1]});assert(o.next===6&&o.completed[5],"six migration")});
function advancedRoute(k){const l=LEVELS[k],s=makeState(k);let lastX=s.x,stuck=0;for(let n=0;n<16000&&!s.finished;n++){let dir=1,jump=false,act=!!actionTarget(l,s);
 const edge=l.solids.find(([x,y,w,h])=>y===350&&h>45&&s.x>=x&&s.x<x+w);
 if(edge&&s.grounded&&edge[0]+edge[2]-s.x<38&&edge[0]+edge[2]<l.width-5){const bridge=(l.switches||[]).some((p,j)=>p.bridge[0]===edge[0]+edge[2]&&s.activated.includes(j));if(!bridge)jump=true}
 for(let j=0;j<(l.switches||[]).length;j++){const p=l.switches[j];if(!s.activated.includes(j)&&p.y<350&&s.grounded&&s.x>p.x-100&&s.x<p.x-35)jump=true;if(!s.activated.includes(j)&&s.x>p.x+12&&p.y<350){dir=-1;if(s.grounded)jump=true}}
 if(s.grounded&&!s.core&&l.core[1]<290&&s.x>l.core[0]-100&&s.x<l.core[0]-40)jump=true;
 if(!s.core&&s.x>l.core[0]+15){dir=-1;if(s.grounded)jump=true}
 for(const p of l.thorns||[]){if(s.grounded&&p.x-s.x>20&&p.x-s.x<85)jump=true}
 for(const p of l.predators||[]){const e=predatorPose(p,s.time);if(p.kind==='bramble'&&s.grounded&&e.x-s.x>10&&e.x-s.x<100)jump=true}
 // Wait outside the falling-pod column during its telegraphed descent.
 for(const p of l.pods||[]){const q=podPose(p,s.time);if(p.x-s.x>35&&p.x-s.x<85&&(q.state==='warn'||q.state==='fall'))dir=0}
 tick(s,{dir,jump,act});if(Math.abs(s.x-lastX)<.001)stuck++;else stuck=0;lastX=s.x;
 if(stuck>1000||s.falls>14)throw Error("route stuck "+k+" x="+s.x+" falls="+s.falls+" core="+s.core+" t="+s.time)}
 assert(s.finished,"advanced route "+k+" x="+s.x+" falls="+s.falls+" core="+s.core);return s}
test("all four new worlds can be completed",()=>{for(let k=6;k<10;k++){const s=advancedRoute(k);console.log("route "+(k+1)+" retries "+s.falls+" time "+s.time.toFixed(2))}});

test("defeated grazer retreats at fixed impact location",()=>{let s=makeState(6);const p=LEVELS[6].predators[0];s.x=predatorPose(p,0).x;s.y=275;s.vy=300;step(s,6);const first=retreatPose(s,0);assert(first?.visible,"retreat");step(s,20);const mid=retreatPose(s,0);assert(mid.x===first.x&&mid.progress>first.progress,"fixed");step(s,100);assert(!retreatPose(s,0).visible&&s.stunned.includes(0),"gone")});
test("fruit comes from rooted host and lands at terrain",()=>{for(const l of LEVELS)for(const p of l.pods||[]){assert(l.solids.some(([x,y,w,h])=>p.rootX>=x&&p.rootX<=x+w&&y===p.floorY&&h>=50),"root");assert(l.solids.some(([x,y,w,h])=>p.x>=x&&p.x<=x+w&&y===p.floorY&&h>=50),"landing");assert(podPose(p,-p.offset).attached,"attached");const e=podPose(p,p.period*.8-p.offset);assert(e.state==="fall"&&!e.attached&&e.y>p.anchorY&&e.y<p.floorY,"fall");assert(podPose(p,p.period*.95-p.offset).y===p.floorY-6,"landed")}});
test("raised dependent control needs sequence and elevation",()=>{const l=LEVELS[8],s=makeState(8),p=l.switches[1];s.x=p.x;s.y=p.y-40;assert(!actionTarget(l,s),"dependency");s.activated.push(0);s.y=310;assert(!actionTarget(l,s),"height");s.y=p.y-40;assert(actionTarget(l,s)?.index===1,"local");step(s,1,{act:true});assert(s.activated.includes(1),"activated")});
test("progression metadata and checkpoints are grounded",()=>{for(let k=0;k<LEVELS.length;k++){const l=LEVELS[k];assert(l.difficulty.tier===k+1,"tier");for(const c of l.checks)assert(l.solids.some(([x,y,w,h])=>c>=x+10&&c<=x+w-10&&y===350&&h>=50),"checkpoint "+k+" "+c);for(const p of l.switches||[])assert(l.solids.some(([x,y,w])=>p.x>=x&&p.x<=x+w&&y===p.y),"switch surface "+k)}});

// Route controller uses only directional input and jump, waits for each machine at its dock.
function transportRoute(k){const l=LEVELS[k],s=makeState(k);let ride=0,stage=0;
for(let n=0;n<18000&&!s.finished;n++){let dir=1,jump=false;
 const p=l.rides[ride];if(p){const r=rideRect(p,s.time),cx=r[0]+r[2]/2;const approach=p.kind==='lift'?p.x+22:p.kind==='rail'?p.left+45:p.anchorX-Math.sin(p.angle)*p.length+22;
 if(stage===0&&s.x>=approach-12)stage=1;
 if(stage===1){dir=0;if(s.grounded&&Math.abs(s.vx)<1&&Math.abs(s.x-cx)<r[2]/2-7&&r[1]>=285){if(p.kind==='lift'&&Math.abs(s.y+40-r[1])<2){stage=2}else{jump=true;stage=2}}}
 if(stage===2){dir=0;if(s.grounded&&Math.abs(s.y+40-r[1])<2&&Math.abs(s.x-cx)<r[2]/2+8){stage=3}}
 if(stage===3){dir=0;const ready=p.kind==='lift'?r[1]<200:p.kind==='rail'?r[0]>p.right-18:cx>p.anchorX+Math.sin(p.angle)*p.length-16;if(ready&&s.grounded){jump=true;dir=1;stage=4}}
 if(stage===4){dir=1;if(p.kind==='lift'){const ledge=l.solids.find(([x,y,w])=>y===190&&x>p.x&&x<p.x+250);if(ledge&&s.grounded&&s.x>ledge[0]+ledge[2]-32&&s.x<ledge[0]+ledge[2]+5)jump=true}
 const end=p.kind==='lift'?p.x+420:p.kind==='rail'?p.right+115:p.anchorX+Math.sin(p.angle)*p.length+80;if(s.x>end&&s.grounded&&s.y>300){ride++;stage=0}}
 }
 if(!p&&s.grounded&&!s.core&&s.x>l.core[0]-100&&s.x<l.core[0]-40)jump=true;
 if(!p&&!s.core&&s.x>l.core[0]+15){dir=-1;if(s.grounded)jump=true}
 tick(s,{dir,jump,act:!!actionTarget(l,s)});if(s.falls>0)throw Error("transport fall "+k+" stage "+stage+" ride "+ride+" x "+s.x+" t "+s.time);
}
assert(s.finished,"transport stuck "+k+" stage "+stage+" ride "+ride+" x "+s.x+" y "+s.y+" t "+s.time);return s}
test("three reopened transport routes traversable",()=>{for(let k=10;k<LEVELS.length;k++){const s=transportRoute(k);console.log("transport "+(k+1)+" "+s.time.toFixed(2)+" sec")}});
test("vertical hoist carries grounded rider and shadow",()=>{let s=makeState(10),l=LEVELS[10],p=l.rides[0];s.x=p.x+60;s.y=310;s.grounded=true;step(s,120);const r=rideRect(p,s.time);assert(s.grounded&&Math.abs(s.y+40-r[1])<.01,"vertical carry");assert(shadowSurface(l,s)?.y===r[1],"shadow");step(s,1,{jump:true});assert(!s.grounded&&s.vy<0,"jump off")});
test("swing carries on both axes",()=>{let s=makeState(11),p=LEVELS[11].rides[0],r=rideRect(p,0);s.x=r[0]+p.w/2;s.y=r[1]-40;s.grounded=true;step(s,100);r=rideRect(p,s.time);assert(s.grounded&&Math.abs(s.x-r[0]-p.w/2)<.01&&Math.abs(s.y+40-r[1])<.01,"swing carry")});
test("completed chapter ten unlocks epilogue",()=>{let s=normaliseSave({next:9,best:Array(10).fill(0),completed:Array(10).fill(true)});assert(s.next===10&&s.completed[9],"unlock")});

return out}
for(const n of qa()) console.log('PASS '+n);
