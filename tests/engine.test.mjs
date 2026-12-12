import {LEVELS,TUNE,makeState,tick,ferryRect,shadowSurface,normaliseSave} from '../engine.mjs';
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
function traversal(k){let s=makeState(k),stage=0;for(let n=0;n<6000&&!s.finished;n++){let jump=false,act=false,dir=1;
if(k===0&&s.grounded&&((s.x>370&&s.x<415)||(s.x>825&&s.x<875)))jump=true;
if(k===1&&s.x>490&&s.x<565)act=true;
if(k===2&&s.grounded&&s.x>875&&s.x<930)jump=true;
if(k===3&&s.grounded&&((s.x>345&&s.x<390)||(s.x>525&&s.x<565)||(s.x>725&&s.x<770)||(s.x>905&&s.x<945)))jump=true;
if(k===4){const p=ferryRect(LEVELS[k],s.time);if(stage===0&&s.x>=465){stage=1;dir=0}if(stage===1){dir=0;if(s.grounded&&Math.abs(s.vx)<1&&p[0]<450){jump=true;stage=2}}if(stage===2){dir=0;if(s.grounded&&Math.abs(s.y+40-p[1])<1)stage=3}if(stage===3){dir=0;if(s.x>748&&s.grounded){jump=true;dir=1;stage=4}}}
if(k===5){if(s.grounded&&((s.x>370&&s.x<410)||(s.x>1550&&s.x<1600)))jump=true;if(s.x>680&&s.x<755)act=true}
tick(s,{dir,jump,act});assert(!s.falls,"fall level "+k)}
assert(s.finished,"not finished "+k+" x "+s.x);return s}
test("all six levels traversable",()=>{for(let k=0;k<LEVELS.length;k++)traversal(k)});
test("shadow respects terrain and bridge state",()=>{let s=makeState(1);s.x=740;s.y=220;assert(shadowSurface(LEVELS[1],s)===null,"void");s.lever=true;assert(shadowSurface(LEVELS[1],s)?.y===350,"bridge");s.x=440;s.y=175;assert(shadowSurface(LEVELS[1],s)?.y===248,"nearest raised platform");s.y=370;assert(shadowSurface(LEVELS[1],s)===null,"below ground");let b=makeState(4);b.x=480;b.y=210;assert(shadowSurface(LEVELS[4],b)?.y===300,"raft shadow")});
test("raft carries stationary rider",()=>{let s=makeState(4);s.x=480;s.y=260;s.grounded=true;let off=s.x-ferryRect(LEVELS[4],s.time)[0];step(s,100);assert(s.grounded&&Math.abs(s.x-ferryRect(LEVELS[4],s.time)[0]-off)<.01,"ride")});
test("save migration and bounds",()=>{let s=normaliseSave({next:2,best:[2,3,1]});assert(s.next===3&&s.best.length===6&&s.best[2]===1,"migration");assert(normaliseSave({next:2,best:[2,3,0]}).next===2,"unfinished old save");assert(normaliseSave({next:99,best:[99]}).next===5,"bound")});
return out}
for(const n of qa()) console.log('PASS '+n);
