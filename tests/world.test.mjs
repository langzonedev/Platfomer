import assert from 'node:assert/strict';
import {LEVELS,podPose} from '../engine.mjs';
import {BIOMES,terrainDecor,createWorldArt,ridgePoints,nightLanterns} from '../world.mjs';
assert.equal(BIOMES.length,13);assert.equal(new Set(BIOMES.map(b=>b.land)).size,13);
const kinds=new Set();for(const l of LEVELS){const a=terrainDecor(l);assert.deepEqual(a,terrainDecor(l));for(const o of a){assert(l.solids.some(([x,y,w,h])=>o.x>=x&&o.x<=x+w&&o.y===y&&h>=50));kinds.add(o.kind)}}assert(kinds.size>=7);
const calls=[];const g=new Proxy({}, {get:(o,k)=>(k==='createLinearGradient'||k==='createRadialGradient')?()=>({addColorStop(){}}):()=>calls.push(k),set:()=>true});const draw=()=>{};const art=createWorldArt(g,draw,draw,draw,draw);
for(const l of LEVELS){art.background(l,900,300,1,false);for(const o of terrainDecor(l))art.plant(o,BIOMES[l.theme],1,false);for(const p of l.pods||[])art.host(p,BIOMES[l.theme],1,false,podPose(p,0))}
assert(calls.includes('fill'));console.log('PASS distinct biomes, grounded deterministic scenery and art execution smoke');

// Coastal surface should not contain separate short animated horizontal strokes.
const lines=[];const coastalArt=createWorldArt(g,draw,draw,draw,(...args)=>lines.push(args));coastalArt.background(LEVELS[3],900,100,1,false);assert(!lines.some(([x,y,x2,y2])=>y>=318&&y===y2&&x2-x<=45));console.log('PASS continuous coastal water');

const before=ridgePoints(4,1,100,900),after=ridgePoints(4,1,137,900);for(const [x,y] of before.filter(([x])=>x>0&&x<850))assert(after.some(([a,b])=>Math.abs(a-(x-37*.19))<1e-8&&b===y));console.log('PASS fixed world-space mountain peaks');

for(const l of LEVELS)art.atmosphere(l,900,300,1,false,{x:400,y:310,power:l.power,checkpoint:100,activated:[]});console.log('PASS all regional atmospheres render');

import * as engineExports from '../engine.mjs';
import * as campaignExports from '../campaign.mjs';
import * as worldExports from '../world.mjs';
import {readFileSync} from 'node:fs';
const gameSource=readFileSync(new URL('../game.mjs',import.meta.url),'utf8').replace(/^import[^\n]*\n/gm,'');

const nodes=new Map(),gradient={addColorStop(){}};
const canvasContext=new Proxy({}, {get:(o,k)=>k==='createLinearGradient'||k==='createRadialGradient'?()=>gradient:k==='globalAlpha'?1:()=>{},set:()=>true});
function node(){return {hidden:false,textContent:'',clientWidth:900,clientHeight:450,classList:{toggle(){},add(){}},setAttribute(){},replaceChildren(...children){this.children=children},getContext(){return canvasContext},hasPointerCapture(){return false},releasePointerCapture(){}}}
const document={getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},createElement(){return node()},addEventListener(){},activeElement:null};
const storage=new Map(),localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)};
localStorage.setItem('tavi-v1',JSON.stringify({campaign:1,completed:engineExports.LEVELS.map(()=>true),best:engineExports.LEVELS.map(()=>0),relics:engineExports.REGIONS.map(()=>true),unlocked:12,next:engineExports.REGIONS[12].stages[9]}));
const gameContext={...engineExports,...campaignExports,...worldExports,document,localStorage,navigator:{},isSecureContext:false,matchMedia:()=>({matches:false}),devicePixelRatio:1,addEventListener(){},requestAnimationFrame(){}};
const run=new Function(...Object.keys(gameContext),gameSource+"\nreturn {drawAll(){for(const r of REGIONS){for(const id of r.stages){start(id);draw(1);updateHUD()}start(r.stages[8],true);draw(1);updateHUD()}},echoFlow(){start(REGIONS[0].stages[8],true);s.core=true;s.finished=true;finish();showMap();return {saved:JSON.parse(localStorage.getItem('tavi-v1')).echoes[0],label:$('echoButton').textContent}},finaleFlow(){start(REGIONS[12].stages[9]);s.x=LEVELS[s.index].exit;s.core=true;s.guardianLit=LEVELS[s.index].guardian.nodes.length;s.activated=LEVELS[s.index].switches.map((_,k)=>k);s.finished=true;finish();draw(1);const entering=mode;for(let i=0;i<100;i++)frame(1000+i*50);return {entering,mode,title:$('title').textContent}}};")(...Object.values(gameContext));
run.drawAll();const echo=run.echoFlow();if(!echo.saved||!echo.label.includes('Revisit'))throw Error('echo UI persistence');const final=run.finaleFlow();if(final.entering!=='ceremony'||final.mode!=='end'||!final.title.includes('mother tree'))throw Error('finale UI sequence');
console.log('PASS complete game draw smoke, echo map and finale ceremony');

// Night lighting is anchored to scenery, independent of player movement and power.
const night={night:true,solids:[[0,350,600,100],[700,350,200,100]],checks:[120],switches:[{x:500,y:340}]};
const radii=[];const lightContext={fillRect(){},createRadialGradient(...args){radii.push(args);return {addColorStop(){}}}};
const lightArt=createWorldArt(lightContext,draw,draw,draw,draw);
const state={x:150,y:310,power:'lantern',checkpoint:120,activated:[0]};
lightArt.atmosphere(night,900,0,1,false,state);const fixed=radii.splice(0);assert(fixed.length>=4);
lightArt.atmosphere(night,900,0,1,false,{...state,x:440,y:180,power:'shield'});assert.deepEqual(radii.splice(0),fixed);
lightArt.atmosphere({...night,night:false},900,0,1,false,state);assert.equal(radii.length,0);assert.deepEqual(nightLanterns({...night,night:false}),[]);
assert(nightLanterns(night).every(([x])=>night.solids.some(([a,y,w,h])=>y===350&&h>=50&&x>=a&&x<=a+w)));
console.log('PASS stationary night lanterns, player-independent lighting and unchanged day atmosphere');
