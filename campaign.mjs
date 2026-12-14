// Authored regional stage recipes. Each beat is built from a reusable physical encounter,
// not a random seed. Original 13 routes remain stage 8, preserving their level identity.
const DEFS=[[0,"Windwhistle Meadows","Relight the meadow shrine","Breeze Seed","glide","The Windkeeper's Trial",["Brook Path","Grassway","Breeze Nursery","Hilltop Steps","Old Shepherd Trail","Windmill Lane","The Long Meadow","","Gale Approach",""],["G","GG","GJ","GJ G","GJG","GJRG","GGJG","","GJGRG","GJRGGJ"]],[1,"Millwater Valley","Restart the valley waterworks","Rootlight","reach","The Great Sluice",["Mill Lane","Brook Gates","Rootlight Chamber","Waterwheel Path","Sluice Walk","Twin Channels","Floodplain","","The Upper Mill",""],["M","GM","MG","MGM","MGJ","MGMG","MRMG","","MGMRG","MGMJMG"]],[2,"Cloudbell Grove","Reawaken the fungal canopy","Cloudbell Spore","bounce","The Crown of Bells",["Spore Path","Soft Caps","Cloudbell Nursery","Cap Steps","Tall Mushrooms","Spore Crossing","The High Grove","","Bell Canopy",""],["G","SG","SGJ","SJS","SGSG","SJSG","SGJSG","","SJSRG","SGSJSG"]],[3,"Ripple Coast","Reopen the tidal waystones","Tideleaf","glide","The Tideglass Beacon",["Sandbar","Rockpools","Tideleaf Cove","Salt Steps","Sea Arch","Island Chain","The Outer Shoals","","Beacon Approach",""],["G","JG","JGJ","GJG","JRJG","JGJG","GJRJG","","JGJRJG","JGRJGJG"]],[4,"Copperpeak Range","Restore the mountain freight route","Copper Sigil","reach","The Summit Crossing",["Quarry Track","Freight Dock","Copper Shrine","Cable Span","High Quarry","Twin Cables","Ore Walk","","Summit Railway",""],["G","R","RG","RGJ","RGR","JRG","RGRG","","RGRJG","RGRMRG"]],[5,"Lantern Reach","Light the settlement lanterns","Lantern Seed","reach","The Lantern Engine",["Lamp Lane","The First Relay","Lantern Shrine","Gate Street","Raised Lamps","Twin Relays","Darkened Market","","The Last Relay",""],["M","MG","MJ","MJM","MGSM","MRMG","MGMJ","","MGRMJM","MJMGMJM"]],[6,"Bramble Hollow","Restore the grazing grounds","Shellfruit Crest","ward","The Thornheart",["Green Verge","Bramble Track","Shellfruit Patch","Thorn Garden","Grazing Grounds","Tangled Path","Hollow Crossing","","Thornheart Approach",""],["G","BG","BGJ","TG","BTG","BGTG","TBGJG","","BTGBTG","BTMGBTG"]],[7,"Shivering Canopy","Rekindle the canopy refuge","Kite Feather","glide","The Canopy Watch",["Forest Floor","Podwood Walk","Feather Grove","High Branches","Kitewing Path","Falling Orchard","Shelter Trail","","The Watcher's Perch",""],["G","PG","PGJ","KPG","PGPG","KPGJ","PGKPG","","KPGKPG","PGKPGJG"]],[8,"Rootworks","Reconnect the buried channels","Root Sigil","reach","The Buried Engine",["Root Door","First Conduit","Root Shrine","Upper Relay","Buried Channels","Twin Switches","Old Rootbridge","","Engine Approach",""],["M","MG","MJ","E G","M E G","E M G","M E J G","","M E M G","M E M E G"]],[10,"Windlass Heights","Restore the quarry lifts","Windlass Crest","bounce","The Sky Quarry",["Stone Track","Lower Hoist","Crest Landing","Quarry Ledge","High Hoist","Supply Terrace","Twin Hoists","","Upper Windlass",""],["G","V","VG","VJ","VRG","VGV","VJVG","","VGRVG","VGVJVG"]],[11,"Swaying Orchard","Reconnect the fruit terraces","Orchard Leaf","glide","The Orchard Crown",["Fruit Lane","Carrier Dock","Leaf Nursery","Swaying Branch","Twin Baskets","Fruit Terrace","Orchard Span","","Crown Approach",""],["G","W","WG","WJ","WGW","WJG","WGWG","","WGWJG","WGWMWG"]],[12,"Tideglass Works","Restore the water-channel network","Tideglass Sigil","reach","The Great Waterworks",["Channel Walk","Trolley Dock","Glass Shrine","Canal Lift","Twin Channels","Service Ledge","Waterway Span","","The Upper Channel",""],["G","R","RG","V G","R V","R M G","R V G","","R V R G","R V M R G"]],[9,"Heart of the Reach","Return living light to the mother tree","Heartseed","ward","The Mother Tree",["Rootward Path","Living Bridge","Heartseed Grove","The Last Grazers","Canopy Passage","Ancient Carriers","Heartlight Trail","","The Final Roots",""],["G","MG","BGJ","BTG","PKG","RVG","M E G","","BTPMG","M E P R G"]]];
// Physical bridge forms express each region's ecology and engineering.
export const BRIDGE_STYLES=['draw','lift','caps','pontoon','slide','fold','vine','rope','root','draw','rope','lift','root'];
const REGIONAL_POWERS=['glide','reach','bounce','grip','grip','lantern','ward','glide','reach','lift','call','call','ward'];
const WEATHER=['clear','rain','mist','rain','snow','night','mist','rain','dusk','snow','dusk','rain','night'];
export const POWER_NAMES={glide:'Leaf glide',reach:'Root resonance',bounce:'Air hop',ward:'Shellfruit protection',grip:'Surefoot',lantern:'Lantern glow',lift:'Wind sail',call:'Waykeeper whistle'};
export const POWER_HELP={glide:'Hold jump while descending to glide.',reach:'Awaken amber root relays with the interaction symbol.',bounce:'Tap jump again while descending for an air hop; hold to glide afterward.',ward:'Collect a shellfruit for temporary protection against one hit.',grip:'Keep your footing on wet stone and ice.',lantern:'Awaken lantern relays with the interaction symbol.',lift:'Hold jump within a rising air current to float higher.',call:'Use the interaction symbol at a transport dock to call its carrier.'};
// A relic grants its ability permanently; prior region access also preserves migrated progress.
export function earnedPowers(save,regions){return [...new Set(regions.filter(r=>save.relics?.[r.id]||r.id<save.unlocked).map(r=>r.power).filter(p=>p!=='ward'))]}
export function stagePowers(l,regions){return [...new Set(regions.filter(r=>r.id<l.region||(r.id===l.region&&l.stage>=4)).map(r=>r.power).filter(p=>p!=='ward'))]}
export function buildCampaign(original){
 const levels=original.slice(),regions=[];
 for(let region=0;region<DEFS.length;region++){
  const [legacy,name,goal,relic,oldPower,finale,names,recipes]=DEFS[region],power=REGIONAL_POWERS[region],ids=[];
  for(let stage=1;stage<=10;stage++){
   const weather=stage===1?'clear':WEATHER[region],meta={region,stage,power,relic,finale:stage===10,regionName:name,weather,night:weather==='night',challenge:region/12*.65+(stage-1)/9*.35};
   if(stage===8){ids.push(legacy);Object.assign(levels[legacy],meta,{bridgeStyle:BRIDGE_STYLES[region]});continue}
   const l={...meta,title:stage===10?finale:names[stage-1],desc:goal,theme:legacy,bridgeStyle:BRIDGE_STYLES[region],width:0,start:55,exit:0,solids:[],checks:[],seeds:[],core:null,signs:[],switches:[],rides:[],predators:[],brush:[],pods:[],thorns:[],shells:[],beats:[],slick:[],updrafts:[],difficulty:{tier:0,focus:goal,required:[]}};
   let x=0;const ground=(a,b)=>l.solids.push([a,350,b-a,100]);ground(0,340);l.seeds.push([190,306]);x=340;
   if(stage===3)l.relicPickup=[190,310];
   const seq=recipes[stage-1].replaceAll(' ','').split('');
   // Late regional trials combine the mechanisms instead of simply repeating them.
   if(stage===9&&region===4)seq.splice(2,0,'W');
   if(stage===9&&region===7)seq.splice(2,0,'W');
   if(stage===9&&region===9)seq.splice(2,0,'W');
   if(stage===9&&region===10)seq.splice(2,0,'V');
   if(stage===9&&region===11)seq.splice(2,0,'W');
   if(stage===10&&region===8)seq.splice(2,0,'T');
   if(stage===10&&region===10)seq.splice(2,0,'P');
   if(stage===10&&region===11)seq.splice(2,0,'P');
   // Restore a crossing early in every biome, and recur at a steady cadence.
   // Keep original movement encounters; add the bridge beat rather than replacing them.
   if([1,2,4,5,7,9,10].includes(stage)&&!seq.some(k=>k==='M'||k==='E'))seq.push('M');
   for(let j=0;j<seq.length;j++){
    const k=seq[j],start=x,hard=Math.min(3,Math.floor((stage-1)/3)),beat={kind:k,start};
    // Every encounter begins at a stable bank; a checkpoint follows every two encounters.
    if(k==='G'||k==='J'){const trained=region>0||stage>=4,hop=region>2||(region===2&&stage>=4);const gap=trained?(hop?232+Math.min(28,Math.round(region*2)+hard*5):184+hard*7)+(k==='J'?6:0):68+hard*14+(k==='J'?8:0);const a=x+gap;ground(a,a+310);if(k==='J'){l.solids.push([a+25,292-hard*4,115-hard*8,18]);l.seeds.push([a+75,258-hard*4])}else l.seeds.push([a+95,306]);if((weather==='snow'||weather==='rain')&&stage>=2)l.slick.push([a+85,100]);x=a+310;beat.end=a;beat.jumpAt=start-33}
    else if(k==='M'||k==='E'){const elevated=k==='E';const sy=elevated?285:350,sw=x-(elevated?105:150); if(elevated)l.solids.push([sw-55,sy,110,18]); const bridge=[x,350,220,22];const idx=l.switches.length;l.switches.push({x:sw,y:sy,bridge,style:l.bridgeStyle,duration:.68, ...(idx>0&&elevated?{requires:idx-1}:{}), ...(elevated?{reachY:27,reachX:48}:{}), ...(stage>=4&&power==='reach'&&!elevated?{resonant:true}:{}), ...(stage>=4&&power==='lantern'?{lantern:true}:{})});ground(x+220,x+530);l.seeds.push([x+305,306]);x+=530;Object.assign(beat,{switch:idx,end:start+220})}
    else if(k==='R'||k==='W'||k==='V'){
     if(k==='V'){const p={kind:'lift',x:x-50,yLow:350,yHigh:190,w:125,h:20,period:5.8-hard*.2,offset:0,anchorX:x+10,anchorY:65};l.rides.push(p);l.solids.push([x+90,190,130,22]);ground(x+305,x+645);l.seeds.push([x+155,156]);x+=645;Object.assign(beat,{ride:l.rides.length-1,end:start+305})}
     else if(k==='W'){const gap=305+hard*3,p={kind:'swing',anchorX:x+gap/2,anchorY:45,length:295,angle:.68,w:124-hard*4,h:20,period:5.6+hard*.15,offset:j%2*.8};l.rides.push(p);ground(x+gap,x+gap+340);l.seeds.push([x+gap+65,306]);x+=gap+340;Object.assign(beat,{ride:l.rides.length-1,end:start+gap})}
     else {const gap=320+hard*5,p={kind:'rail',left:x-70,right:x+gap-55,y:300,w:130-hard*5,h:20,period:5.6-hard*.1,offset:j%2*.7,anchorY:155};l.rides.push(p);ground(x+gap,x+gap+340);l.seeds.push([x+gap+65,306]);x+=gap+340;Object.assign(beat,{ride:l.rides.length-1,end:start+gap})}}
    else if(k==='S'){// Cloudbell species launch from one bank onto an elevated fungal shelf.
      const spring=[x-58,350];(l.springs??=[]).push(spring);l.solids.push([x+95,252,225-hard*10,22]);ground(x+385,x+725);l.seeds.push([x+185,218]);x+=725;Object.assign(beat,{spring,end:start+385})}
    else {const a=x;ground(a,a+370);if(k==='T')l.thorns.push({x:a+140,w:55+hard*6,period:4.2-hard*.15,offset:j*.3});if(k==='P')l.pods.push({x:a+175,rootX:a+110,anchorY:130,floorY:350,period:4.8-hard*.15,offset:j*.6,fruitCount:3});if(k==='B'){l.predators.push({kind:'bramble',left:a+120,right:a+235,y:350,period:4-.55*meta.challenge,offset:j*.4});l.brush.push([a+20,75])}if(k==='K'){l.predators.push({kind:'kite',left:a+110,right:a+270,y:265,period:4.7-.65*meta.challenge,offset:j*.5});l.brush.push([a+25,80])}if(k==='J')l.solids.push([a+150,285,100,18]);if((k==='B'||k==='K')&&(stage<=4||j%3===0))l.shells.push(a+45);l.seeds.push([a+300,306]);x=a+370;beat.end=x}
    if(k==='V'&&power==='lift'&&stage>=4)l.updrafts.push([start-35,75]);if(['R','W','V'].includes(k)&&power==='call'&&stage>=4)l.rides[beat.ride].callable=true;
    l.beats.push(beat);if(j%2===0||stage===10)l.checks.push(x-95);
   }
   // A final sanctuary provides a breath after the challenge. The guardian is a trial, not a damage sponge.
   ground(x,x+420);l.exit=x+310;l.width=x+420;l.core=[x+210,310];l.seeds.push([x+120,306]);if(stage===10)l.guardian={x:x+310,y:350,kind:power,nodes:[x+65,x+145,x+230],period:3.4-region*.055,window:power==='reach'?.86:power==='ward'?.82:.80};l.difficulty.required=seq;l.difficulty.tier=region*10+stage;l.difficulty.focus=goal;
   ids.push(levels.length);levels.push(l);
  }
  regions.push({id:region,name,goal,relic,power,finale,theme:legacy,bridgeStyle:BRIDGE_STYLES[region],stages:ids});
 }
 return {levels,regions};
}
export function campaignSave(raw,levels,regions){
 const best=Array(levels.length).fill(0),completed=Array(levels.length).fill(false),relics=Array(regions.length).fill(false);
 const o=raw&&typeof raw==='object'?raw:{};const legacy=o.campaign!==1;
 for(let k=0;k<levels.length;k++){if(Number.isFinite(o.best?.[k]))best[k]=Math.max(0,Math.min(levels[k].seeds.length,Math.floor(o.best[k])));if(o.completed?.[k]===true)completed[k]=true}
 let unlocked=0;
 if(legacy){const n=Number.isInteger(o.next)?Math.max(0,Math.min(12,o.next)):0;for(let k=0;k<n;k++)completed[k]=true;if([3,6].includes(o.best?.length)&&n===o.best.length-1&&best[n]>0)completed[n]=true;unlocked=regions.findIndex(r=>r.theme===n);if(unlocked<0)unlocked=0;for(let r=0;r<regions.length;r++)if(completed[regions[r].theme])unlocked=Math.max(unlocked,r);if(completed[n])unlocked=Math.min(regions.length-1,unlocked+1)}
 else {unlocked=Number.isInteger(o.unlocked)?Math.max(0,Math.min(regions.length-1,o.unlocked)):0;for(let r=0;r<regions.length;r++)relics[r]=o.relics?.[r]===true}
 for(const r of regions){if(completed[r.stages[2]])relics[r.id]=true;if(completed[r.stages[9]])unlocked=Math.max(unlocked,Math.min(regions.length-1,r.id+1))}
 const restored=regions.every(r=>completed[r.stages[9]]);
 const echoes=regions.map((r,i)=>restored&&o.echoes?.[i]===true);
 const out={campaign:1,best,completed,relics,unlocked,restored,echoes,next:regions[unlocked].stages[0]};
 if(!legacy&&Number.isInteger(o.next)&&canPlay(out,levels,regions,o.next))out.next=o.next;else out.next=regions[unlocked].stages.find(id=>!completed[id])??regions[unlocked].stages[9];
 return out;
}
export function canPlay(save,levels,regions,id){const l=levels[id];if(!l||l.region>save.unlocked)return false;const r=regions[l.region];return l.stage===1||save.completed[id]||r.stages.slice(0,l.stage-1).every(k=>save.completed[k])}
export function completeStage(save,levels,regions,id,count){const l=levels[id],r=regions[l.region];save.completed[id]=true;save.best[id]=Math.max(save.best[id]||0,count);if(l.stage===3)save.relics[l.region]=true;if(l.stage===10)save.unlocked=Math.max(save.unlocked,Math.min(regions.length-1,l.region+1));save.restored=regions.every(q=>save.completed[q.stages[9]]);const next=l.stage<10?r.stages[l.stage]:regions[l.region+1]?.stages[0];const candidate=next!==undefined&&!canPlay(save,levels,regions,next)?r.stages.find(k=>!save.completed[k]&&canPlay(save,levels,regions,k)):next;save.next=candidate??id;return candidate}

// The restored world's sealed paths only exist in the optional return journey.
// Keep all normal stage IDs and completions untouched.
export function echoLevel(base){
 const l=JSON.parse(JSON.stringify(base)),start=l.width,region=l.region,style=l.bridgeStyle;
 l.echo=true;l.title='Echo of '+l.regionName;l.desc='Recover the returning light';l.finale=false;l.guardian=null;l.relicPickup=null;l.weather=region===4||region===9?'snow':region===3||region===7||region===11?'rain':'night';l.night=l.weather==='night';l.challenge=1;
 l.checks.push(start-95);l.solids.push([start,350,250,100]);const a=start+250,gate=l.switches.length;
 l.switches.push({x:a-150,y:350,bridge:[a,350,240,22],style,duration:.68,echo:true});
 l.solids.push([a+240,350,250,100]);l.checks.push(a+390);const b=a+490;
 // Alternate three different return-route combinations, all require the new echo gate.
 if(region%3===0){l.rides.push({kind:'rail',left:b-70,right:b+265,y:300,w:120,h:20,period:5.6,offset:0,anchorY:155});l.solids.push([b+320,350,360,100]);l.echoRide=l.rides.length-1;l.echoBank=b+320}
 else if(region%3===1){l.rides.push({kind:'swing',anchorX:b+155,anchorY:45,length:295,angle:.68,w:120,h:20,period:5.6,offset:0});l.solids.push([b+310,350,370,100]);l.echoRide=l.rides.length-1;l.echoBank=b+310}
 else {l.rides.push({kind:'lift',x:b-50,yLow:350,yHigh:190,w:125,h:20,period:5.8,offset:0,anchorX:b+10,anchorY:65});l.solids.push([b+90,190,130,22],[b+305,350,375,100]);l.echoRide=l.rides.length-1;l.echoBank=b+305}
 l.checks.push(b+450);l.width=b+680;l.exit=b+600;l.core=[b+520,310];l.seeds=[[a+330,306],[b+520,306]];l.echoGate=gate;l.start=start-105;l.echoStartBeat=l.beats.length;l.beats.push({kind:'M',start:a,end:a+240,switch:gate},{kind:l.rides[l.echoRide].kind==='rail'?'R':l.rides[l.echoRide].kind==='swing'?'W':'V',start:b,end:l.echoBank,ride:l.echoRide});return l;
}
export function finishEcho(save,region){if(!save.restored||!Number.isInteger(region)||region<0||region>=save.echoes.length)return false;save.echoes[region]=true;return save.echoes.every(Boolean)}
