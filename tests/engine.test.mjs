import {LEVELS,TUNE,makeState,tick} from '../engine.mjs';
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
test("three levels traversable",()=>{for(let k=0;k<LEVELS.length;k++){let s=makeState(k);for(let n=0;n<2500&&!s.finished;n++){let jump=false,act=false;if(k===0&&s.grounded&&((s.x>370&&s.x<415)||(s.x>825&&s.x<875)))jump=true;if(k===1&&s.x>490&&s.x<565)act=true;if(k===2&&s.grounded&&s.x>875&&s.x<930)jump=true;tick(s,{dir:1,jump,act});assert(!s.falls,"fall level "+k)}assert(s.finished,"not finished "+k+" x "+s.x)}});
return out}
for(const n of qa()) console.log('PASS '+n);
