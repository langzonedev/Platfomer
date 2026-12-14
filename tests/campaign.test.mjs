import {LEVELS,REGIONS,makeState,tick,rideRect,actionTarget,solidRects,predatorPose,podPose,thornPhase,guardianReady,bridgeProgress,shadowSurface,rideTime,damage,respawn,bridgeGeometry,bridgeSurfaces,deckHeight} from '../engine.mjs';
import {campaignSave,canPlay,completeStage,BRIDGE_STYLES,echoLevel,finishEcho,earnedPowers,stagePowers} from '../campaign.mjs';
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
function route(id,variant=null){const l=variant||LEVELS[id],s=makeState(id,variant,stagePowers(l,REGIONS));let beat=l.echoStartBeat||0,phase=0,launched=-1;for(let n=0;n<36000&&!s.finished;n++){let dir=1,jump=false,act=!!actionTarget(l,s)&&actionTarget(l,s)?.kind!=='call';
const b=l.beats[beat];if(b){const x=s.x,k=b.kind;
if(k==='G'||k==='J'){if(s.grounded&&x>(b.end-b.start>150?b.start-12:b.jumpAt)&&x<b.start+8)jump=true;if(!s.grounded&&s.vy>0&&!s.airUsed&&b.end-b.start>230&&x<b.end-30)jump=true;if(x>b.end+50&&s.grounded){beat++;phase=0}}
else if(k==='M'||k==='E'){const p=l.switches[b.switch];if(!s.activated.includes(b.switch)&&p.y<350&&s.grounded&&x>p.x-92&&x<p.x-35)jump=true;if(!s.activated.includes(b.switch)&&x>p.x+16){dir=-1;if(s.grounded)jump=true}if(s.activated.includes(b.switch)&&bridgeProgress(l,s,b.switch)<1&&x>b.start-55)dir=0;if(x>b.end+35&&s.grounded){beat++;phase=0}}
else if(['R','W','V'].includes(k)){const p=l.rides[b.ride],r=rideRect(p,rideTime(s,b.ride)),cx=r[0]+r[2]/2,approach=p.kind==='lift'?p.x+22:p.kind==='rail'?p.left+45:p.anchorX-Math.sin(p.angle)*p.length+22;
if(phase===0&&x>=approach-12)phase=1;
if(phase===1){dir=0;if(s.grounded&&Math.abs(s.vx)<1&&Math.abs(x-cx)<r[2]/2-7&&r[1]>=285){if(p.kind==='lift'&&Math.abs(s.y+40-r[1])<2)phase=2;else {jump=true;phase=2;launched=s.time}}}
if(phase===2){dir=0;if(s.grounded&&Math.abs(s.y+40-r[1])<2&&Math.abs(x-cx)<r[2]/2+8)phase=3;else if(s.grounded&&s.y>300&&s.vy===0&&s.time-launched>.25)phase=1}
if(phase===3){dir=0;const ready=p.kind==='lift'?r[1]<200:p.kind==='rail'?r[0]>p.right-18:cx>p.anchorX+Math.sin(p.angle)*p.length-16;if(ready&&s.grounded){jump=true;dir=1;phase=4}}
if(phase===4){dir=1;if(p.kind==='lift'){const ledge=l.solids.find(([a,y])=>y===190&&a>p.x&&a<p.x+250);if(ledge&&s.grounded&&x>ledge[0]+ledge[2]-32&&x<ledge[0]+ledge[2]+5)jump=true}if(x>b.end+65&&s.grounded&&s.y>300){beat++;phase=0}}}
else if(k==='S'){const shelf=l.solids.find(([x,y])=>x>b.start&&x<b.start+150&&y===252);if(shelf&&s.grounded&&s.x>shelf[0]+shelf[2]-30&&s.x<shelf[0]+shelf[2]+5)jump=true;if(x>b.end+30&&s.grounded){beat++;phase=0}}
else{for(const p of l.thorns)if(s.grounded&&p.x-x>20&&p.x-x<85)jump=true;for(const p of l.predators){const e=predatorPose(p,s.time);if(p.kind==='bramble'&&s.grounded&&e.x-x>10&&e.x-x<100)jump=true}for(const p of l.pods){const e=podPose(p,s.time);if(p.x-x>35&&p.x-x<85&&(e.state==='warn'||e.state==='fall'))dir=0}if(x>b.end-20&&s.grounded){beat++;phase=0}}
}
if(!b&&l.guardian&&s.guardianLit<l.guardian.nodes.length){const target=l.guardian.nodes[s.guardianLit];dir=s.x<target-18?1:s.x>target+18?-1:0;act=!!actionTarget(l,s)}
tick(s,{dir,jump,act,held:!!b&&['G','J'].includes(b.kind)&&b.end-b.start>150});if(s.falls>0)throw Error('fall '+id+' '+l.title+' beat '+beat+' phase '+phase+' x '+s.x+' t '+s.time);
}
assert(s.finished,'stuck '+id+' '+l.title+' beat '+beat+' phase '+phase+' x '+s.x+' y '+s.y+' t '+s.time);return s}
for(let id=13;id<LEVELS.length;id++)route(id);
// Check each real power and guardian gate independently of route scripts.
const glide=makeState(REGIONS[0].stages[3]);glide.y=100;glide.vy=400;tick(glide,{held:true});assert(glide.vy<=155,'glide slows descent');
const hop=makeState(REGIONS[2].stages[3]);hop.y=200;hop.vy=150;tick(hop,{jump:true});assert(hop.vy<0&&hop.airUsed,'air hop');
const ward=makeState(REGIONS[6].stages[3]);ward.x=LEVELS[ward.index].checks[0];ward.y=310;tick(ward,{});assert(!ward.shield,'checkpoint grants no shield');
const reach=makeState(REGIONS[1].stages[3]),rl=LEVELS[reach.index],sw=rl.switches.find(p=>p.resonant);reach.x=sw.x;reach.y=sw.y-40;assert(actionTarget(rl,reach),'resonant relay');reach.power=null;assert(!actionTarget(rl,reach),'no resonance without power');
const gId=REGIONS[0].stages[9],gL=LEVELS[gId],gs=makeState(gId);gs.core=true;gs.x=gL.exit;tick(gs,{});assert(!gs.finished,'guardian gates exit');gs.x=gL.guardian.nodes[0];gs.y=310;gs.time=0;assert(guardianReady(gL,gs),'window');tick(gs,{act:true});assert(gs.guardianLit===1,'first relay');gs.x=gL.guardian.nodes[2];tick(gs,{act:true});assert(gs.guardianLit===1,'ordered relays');
const migrated=campaignSave({next:4,best:[1,2,3,4,0],completed:[true,true,true,true,false]},LEVELS,REGIONS);const oldId=REGIONS[3].stages[7];assert(completeStage(migrated,LEVELS,REGIONS,oldId,2)===REGIONS[3].stages[0],'legacy replay returns to available stage');
console.log('PASS regional powers and guardian timing');
console.log('PASS 117 new playable routes, campaign, relics, map locks and migration');

for(const r of REGIONS){const l=LEVELS[r.stages[9]],s=makeState(r.stages[9]);s.core=true;s.x=l.guardian.nodes[0]-60;s.y=310;s.time=l.guardian.period*.91;assert(!guardianReady(l,s),'closed');assert(actionTarget(l,s)?.kind==='guardian','wider reach while closed');tick(s,{act:true});assert(s.guardianLit===0&&s.guardianQueued===0,'queued');for(let i=0;i<180&&s.guardianLit===0;i++)tick(s,{});assert(s.guardianLit===1&&s.guardianQueued===-1,'queued activation');for(let i=0;i<180;i++)tick(s,{});assert(s.guardianLit===1,'no repeated activation');
const q=makeState(r.stages[9]);q.x=l.guardian.nodes[0];q.y=310;q.time=l.guardian.period*.91;tick(q,{act:true});q.x=l.guardian.nodes[0]-100;tick(q,{});assert(q.guardianQueued===-1&&q.guardianLit===0,'cancel on leave');q.x=l.guardian.nodes[2];q.y=310;assert(actionTarget(l,q)?.kind!=='guardian','no skipping relays')}
console.log('PASS forgiving guardian reach, early tap buffering, cancellation and order in all 13 regions');

const styles=new Set();let bridgeStages=0,bridgeCount=0;
for(const r of REGIONS){const first=LEVELS[r.stages[0]];assert(first.switches.length>0,'early bridge '+r.name);let n=0;for(const id of r.stages){const l=LEVELS[id];if(l.switches?.length||l.bridge){n++;bridgeStages++;bridgeCount+=(l.switches?.length||0)+(l.bridge?1:0)}for(let k=0;k<(l.switches||[]).length;k++){const p=l.switches[k];if(!p.duration)continue;styles.add(p.style);const s=makeState(id);s.x=p.x;s.y=p.y-40;if(p.requires!==undefined)s.activated.push(p.requires);s.power=l.power;assert(bridgeProgress(l,s,k)===0&&!solidRects(l,s).includes(p.bridge),'closed');tick(s,{act:true});assert(s.activated.includes(k)&&bridgeProgress(l,s,k)<1&&!solidRects(l,s).includes(p.bridge),'deploying');s.x=p.bridge[0]+p.bridge[2]/2;s.y=220;assert(shadowSurface(l,s)===null,'no floating shadow');s.x=p.x;s.y=p.y-40;for(let i=0;i<100;i++)tick(s,{});assert(bridgeProgress(l,s,k)===1&&solidRects(l,s).includes(p.bridge),'open');s.y=600;tick(s,{});assert(bridgeProgress(l,s,k)===1&&s.activated.includes(k),'retained')}}
assert(n>=7,'recurring bridges '+r.name)}
assert(styles.size===new Set(BRIDGE_STYLES).size,'all styles');
console.log('PASS '+bridgeStages+' stages with '+bridgeCount+' bridges, '+styles.size+' forms, deployment collision and retention');

const completedCampaign=campaignSave({campaign:1,completed:Array(130).fill(true),unlocked:12},LEVELS,REGIONS);assert(completedCampaign.restored&&completedCampaign.echoes.every(v=>!v),'old complete saves unlock return');
assert(!finishEcho(campaignSave(null,LEVELS,REGIONS),0),'locked echo');
for(const r of REGIONS){const id=r.stages[8],normal=LEVELS[id],echo=echoLevel(normal);assert(echo.width>normal.width&&echo.echo&&echo.switches[echo.echoGate].echo&&echo.start>=normal.exit,'new sealed path without full replay');const s=route(id,echo);assert(s.finished&&s.activated.includes(echo.echoGate),'echo route '+r.name);finishEcho(completedCampaign,r.id)}
assert(completedCampaign.echoes.every(Boolean),'keeper reward');assert(campaignSave(JSON.parse(JSON.stringify(completedCampaign)),LEVELS,REGIONS).echoes.every(Boolean),'echo persistence');
console.log('PASS 13 return routes and post-game save migration');
const gripId=REGIONS[3].stages[3],gripLevel=LEVELS[gripId],grip=makeState(gripId),slip=makeState(gripId);assert(gripLevel.slick.length,'wet patches');grip.x=slip.x=gripLevel.slick[0][0]+10;grip.grounded=slip.grounded=true;grip.vx=slip.vx=200;slip.power=null;tick(grip,{});tick(slip,{});assert(grip.vx<slip.vx,'surefoot');
const lightId=REGIONS[5].stages[3],light=makeState(lightId),lp=LEVELS[lightId].switches.find(p=>p.lantern);light.x=lp.x;light.y=lp.y-40;assert(actionTarget(LEVELS[lightId],light)?.kind==='switch','lantern relay');light.power=null;assert(!actionTarget(LEVELS[lightId],light),'dark relay');
const windId=REGIONS[9].stages[3],wind=makeState(windId),draft=LEVELS[windId].updrafts[0];wind.x=draft[0]+20;wind.y=200;wind.vy=0;for(let i=0;i<30;i++)tick(wind,{held:true});assert(wind.vy<0,'wind sail');
const callId=REGIONS[10].stages[3],call=makeState(callId),cl=LEVELS[callId],k=cl.rides.findIndex(p=>p.callable),p=cl.rides[k];call.x=p.anchorX-Math.sin(p.angle)*p.length-50;call.y=310;call.time=1.4;const prev=rideRect(p,rideTime(call,k));assert(actionTarget(cl,call)?.kind==='call','call dock');tick(call,{act:true});const next=rideRect(p,rideTime(call,k));assert(Math.abs(next[0]-prev[0])<5,'no teleport');assert(call.rideCalls[k],'call booked');for(let i=0;i<720;i++)tick(call,{});assert(Number.isFinite(rideTime(call,k)),'carrier resumes');
console.log('PASS four new regional powers and smooth carrier recall');

const early=LEVELS[REGIONS[0].stages[3]],late=LEVELS[REGIONS[12].stages[3]];assert(late.challenge>early.challenge&&late.difficulty.tier>early.difficulty.tier,'region progression');const enemy=makeState(REGIONS[12].stages[5]);enemy.shield=true;enemy.vx=200;enemy.shellsTaken=[0];damage(enemy);assert(!enemy.shield&&enemy.vx===50&&enemy.grace<.6,'late shield contact cost');respawn(enemy);assert(enemy.shellsTaken.includes(0),'late shell cannot be farmed');
console.log('PASS later regions impose greater challenge without changing movement constants');

const span=[340,350,220,22],styleSet=new Set(BRIDGE_STYLES);
for(const style of styleSet){
 const l={...LEVELS[REGIONS[0].stages[0]],start:55,exit:800,width:900,solids:[[0,350,340,100],[560,350,340,100]],switches:[{x:190,y:350,bridge:span,style,duration:.68}],rides:[],checks:[],seeds:[],predators:[],thorns:[],pods:[],shells:[],brush:[],core:null,guardian:null,relicPickup:null};
 const s=makeState(REGIONS[0].stages[0],l);assert(!bridgeSurfaces(l,s).length,'closed '+style);s.activated=[0];s.bridgeStarted=[0];s.time=.34;
 const pose=bridgeGeometry(span,style,.5),surfaces=bridgeSurfaces(l,s);assert(surfaces.length===pose.parts.length&&surfaces.length>0,'physical partial '+style);
 for(const p of surfaces){const x=p.rect[0]+p.rect[2]/2,y=deckHeight(p,x);s.x=x;s.y=y-45;const receiver=shadowSurface(l,s);assert(receiver&&Math.abs(receiver.y-y)<1e-7,'partial shadow '+style)}
 s.time=.68;assert(solidRects(l,s).includes(span),'full bridge '+style);
}
for(const style of ['slide','rope','vine','root']){
 const l={...LEVELS[REGIONS[0].stages[0]],start:55,exit:800,width:900,solids:[[0,350,340,100],[560,350,340,100]],switches:[{x:190,y:350,bridge:span,style,duration:.68}],rides:[],checks:[],seeds:[],predators:[],thorns:[],pods:[],shells:[],brush:[],core:null,guardian:null,relicPickup:null};
 const s=makeState(REGIONS[0].stages[0],l);s.x=315;s.y=310;s.vx=242;s.grounded=true;s.activated=[0];s.bridgeStarted=[0];s.time=.20;let stood=false;
 for(let i=0;i<160;i++){tick(s,{dir:1});if(s.x>350&&s.x<550&&bridgeProgress(l,s,0)<1){assert(s.grounded&&s.y===310,'walk on deploying '+style);stood=true}}
 assert(stood&&s.falls===0&&s.x>560,'cross without waiting '+style);
 const gap=makeState(REGIONS[0].stages[0],l);gap.activated=[0];gap.bridgeStarted=[0];gap.time=.2;gap.x=520;gap.y=310;assert(shadowSurface(l,gap)===null,'undeployed gap '+style);tick(gap,{});assert(!gap.grounded,'no invisible floor '+style);
}
for(const style of ['lift','pontoon','draw','fold']){
 const l={...LEVELS[REGIONS[0].stages[0]],start:55,exit:800,width:900,solids:[[0,350,340,100],[560,350,340,100]],switches:[{x:190,y:350,bridge:span,style,duration:.68}],rides:[],checks:[],seeds:[],predators:[],thorns:[],pods:[],shells:[],brush:[],core:null,guardian:null,relicPickup:null};
 const s=makeState(REGIONS[0].stages[0],l);s.activated=[0];s.bridgeStarted=[0];s.time=.4;const d=bridgeSurfaces(l,s)[0];s.x=d.rect[0]+d.rect[2]*.4;s.y=deckHeight(d,s.x)-40;s.grounded=true;
 for(let i=0;i<45;i++){tick(s,{});assert(s.grounded,'ride deploying '+style);const surfaces=bridgeSurfaces(l,s);assert(surfaces.some(p=>s.x>=p.rect[0]&&s.x<=p.rect[0]+p.rect[2]&&Math.abs(s.y+40-deckHeight(p,s.x))<1e-6),'contact '+style)}
 assert(s.y===310,'settle '+style);
}
console.log('PASS all nine progressive bridge poses; walking, shadows, real gaps and moving deck support');

// Persistent abilities across region boundaries and revisits, including old save migration.
const mastery=campaignSave({campaign:1,unlocked:3,relics:[true,true,true]},LEVELS,REGIONS);
const learned=earnedPowers(mastery,REGIONS);assert(learned.includes('glide')&&learned.includes('reach')&&learned.includes('bounce'),'cumulative unlocks');
const revisit=makeState(REGIONS[0].stages[0],null,learned);revisit.y=100;revisit.vy=400;tick(revisit,{held:true});assert(revisit.vy<=155,'revisit glide');tick(revisit,{jump:true,held:true});assert(revisit.airUsed&&revisit.vy<0,'combined double jump');revisit.vy=400;tick(revisit,{held:true});assert(revisit.vy<=155,'glide after double jump');respawn(revisit);assert(revisit.abilities.includes('bounce')&&!revisit.airUsed,'retention after fall');
const newPlayer=makeState(REGIONS[0].stages[0],null,earnedPowers(campaignSave(null,LEVELS,REGIONS),REGIONS));newPlayer.y=100;newPlayer.vy=400;tick(newPlayer,{held:true});assert(newPlayer.vy>155,'no unearned glide');
assert(earnedPowers(campaignSave(JSON.parse(JSON.stringify(mastery)),LEVELS,REGIONS),REGIONS).join()===learned.join(),'save reload');
console.log('PASS cumulative mastery, revisit, combined input, respawn and migration');

const fullMastery=earnedPowers(completedCampaign,REGIONS);assert(!fullMastery.includes('ward'),'shield not permanent');
const shellLevel={...LEVELS[REGIONS[0].stages[0]],shells:[100],checks:[200],relicPickup:[300,310],power:'ward'};const shell=makeState(REGIONS[0].stages[0],shellLevel,[...fullMastery,'ward']);assert(!shell.shield&&!shell.abilities.includes('ward'),'no shield on entry');shell.x=100;tick(shell,{});assert(shell.shield,'shell pickup');damage(shell);assert(!shell.shield,'one hit consumes shell');shell.x=200;shell.y=310;tick(shell,{});assert(!shell.shield,'checkpoint does not replenish');shell.x=300;shell.y=310;tick(shell,{});assert(shell.relicFound&&!shell.shield&&!shell.abilities.includes('ward'),'relic does not grant shield');respawn(shell);assert(!shell.shield,'no shield on respawn');console.log('PASS collectible-only shield lifecycle');
