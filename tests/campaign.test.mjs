import {LEVELS,REGIONS,makeState,tick,rideRect,actionTarget,solidRects,predatorPose,podPose,thornPhase} from '../engine.mjs';
import {campaignSave,canPlay,completeStage} from '../campaign.mjs';
function assert(ok,msg){if(!ok)throw Error(msg)}
assert(LEVELS.length===130&&REGIONS.length===13,'campaign size');
assert(new Set(REGIONS.flatMap(r=>r.stages)).size===130,'unique levels');
assert(REGIONS.every(r=>r.stages.length===10&&LEVELS[r.stages[7]].theme===r.theme),'ten per region and original identity');
const save=campaignSave(null,LEVELS,REGIONS);assert(canPlay(save,LEVELS,REGIONS,REGIONS[0].stages[0]),'start');assert(!canPlay(save,LEVELS,REGIONS,REGIONS[1].stages[0]),'region lock');assert(!canPlay(save,LEVELS,REGIONS,REGIONS[0].stages[1]),'stage lock');
for(const id of REGIONS[0].stages){assert(canPlay(save,LEVELS,REGIONS,id),'sequence');completeStage(save,LEVELS,REGIONS,id,1)}
assert(save.relics[0]&&save.unlocked===1,'relic and region unlock');
const old=campaignSave({next:4,best:[1,2,3,4,0],completed:[true,true,true,true,false]},LEVELS,REGIONS);assert(old.unlocked===4&&old.completed[3]&&old.best[3]===4&&!old.completed[REGIONS[3].stages[0]],'legacy records');
assert(campaignSave(JSON.parse(JSON.stringify(save)),LEVELS,REGIONS).next===save.next,'save roundtrip');
for(const r of REGIONS){const l=LEVELS[r.stages[2]],s=makeState(r.stages[2]);s.x=l.relicPickup[0];s.y=310;tick(s,{});assert(s.relicFound&&s.power===r.power,'pickup '+r.name);const fin=LEVELS[r.stages[9]];assert(fin.guardian&&fin.finale,'finale');for(const id of r.stages){const q=LEVELS[id];for(const x of q.checks)assert(q.solids.some(([a,y,w,h])=>x>=a&&x<=a+w&&y===350&&h>=50),'ground checkpoint '+id)}}
function route(id){const l=LEVELS[id],s=makeState(id);let beat=0,phase=0;for(let n=0;n<36000&&!s.finished;n++){let dir=1,jump=false,act=!!actionTarget(l,s);
const b=l.beats[beat];if(b){const x=s.x,k=b.kind;
if(k==='G'||k==='J'){if(s.grounded&&x>b.jumpAt&&x<b.start+8)jump=true;if(x>b.end+50&&s.grounded){beat++;phase=0}}
else if(k==='M'||k==='E'){const p=l.switches[b.switch];if(!s.activated.includes(b.switch)&&p.y<350&&s.grounded&&x>p.x-92&&x<p.x-35)jump=true;if(!s.activated.includes(b.switch)&&x>p.x+16){dir=-1;if(s.grounded)jump=true}if(x>b.end+35&&s.grounded){beat++;phase=0}}
else if(['R','W','V'].includes(k)){const p=l.rides[b.ride],r=rideRect(p,s.time),cx=r[0]+r[2]/2,approach=p.kind==='lift'?p.x+22:p.kind==='rail'?p.left+45:p.anchorX-Math.sin(p.angle)*p.length+22;
if(phase===0&&x>=approach-12)phase=1;
if(phase===1){dir=0;if(s.grounded&&Math.abs(s.vx)<1&&Math.abs(x-cx)<r[2]/2-7&&r[1]>=285){if(p.kind==='lift'&&Math.abs(s.y+40-r[1])<2)phase=2;else {jump=true;phase=2}}}
if(phase===2){dir=0;if(s.grounded&&Math.abs(s.y+40-r[1])<2&&Math.abs(x-cx)<r[2]/2+8)phase=3}
if(phase===3){dir=0;const ready=p.kind==='lift'?r[1]<200:p.kind==='rail'?r[0]>p.right-18:cx>p.anchorX+Math.sin(p.angle)*p.length-16;if(ready&&s.grounded){jump=true;dir=1;phase=4}}
if(phase===4){dir=1;if(p.kind==='lift'){const ledge=l.solids.find(([a,y])=>y===190&&a>p.x&&a<p.x+250);if(ledge&&s.grounded&&x>ledge[0]+ledge[2]-32&&x<ledge[0]+ledge[2]+5)jump=true}if(x>b.end+65&&s.grounded&&s.y>300){beat++;phase=0}}}
else if(k==='S'){const shelf=l.solids.find(([x,y])=>x>b.start&&x<b.start+150&&y===252);if(shelf&&s.grounded&&s.x>shelf[0]+shelf[2]-30&&s.x<shelf[0]+shelf[2]+5)jump=true;if(x>b.end+30&&s.grounded){beat++;phase=0}}
else{for(const p of l.thorns)if(s.grounded&&p.x-x>20&&p.x-x<85)jump=true;for(const p of l.predators){const e=predatorPose(p,s.time);if(p.kind==='bramble'&&s.grounded&&e.x-x>10&&e.x-x<100)jump=true}for(const p of l.pods){const e=podPose(p,s.time);if(p.x-x>35&&p.x-x<85&&(e.state==='warn'||e.state==='fall'))dir=0}if(x>b.end-20&&s.grounded){beat++;phase=0}}
}
tick(s,{dir,jump,act});if(s.falls>0)throw Error('fall '+id+' '+l.title+' beat '+beat+' phase '+phase+' x '+s.x+' t '+s.time);
}
assert(s.finished,'stuck '+id+' '+l.title+' beat '+beat+' phase '+phase+' x '+s.x+' y '+s.y+' t '+s.time);return s}
for(let id=13;id<LEVELS.length;id++)route(id);
console.log('PASS 117 new playable routes, campaign, relics, map locks and migration');
