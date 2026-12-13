import assert from 'node:assert/strict';
import {LEVELS,podPose} from '../engine.mjs';
import {BIOMES,terrainDecor,createWorldArt,ridgePoints} from '../world.mjs';
assert.equal(BIOMES.length,13);assert.equal(new Set(BIOMES.map(b=>b.land)).size,13);
const kinds=new Set();for(const l of LEVELS){const a=terrainDecor(l);assert.deepEqual(a,terrainDecor(l));for(const o of a){assert(l.solids.some(([x,y,w,h])=>o.x>=x&&o.x<=x+w&&o.y===y&&h>=50));kinds.add(o.kind)}}assert(kinds.size>=7);
const calls=[];const g=new Proxy({}, {get:(o,k)=>(k==='createLinearGradient'||k==='createRadialGradient')?()=>({addColorStop(){}}):()=>calls.push(k),set:()=>true});const draw=()=>{};const art=createWorldArt(g,draw,draw,draw,draw);
for(const l of LEVELS){art.background(l,900,300,1,false);for(const o of terrainDecor(l))art.plant(o,BIOMES[l.theme],1,false);for(const p of l.pods||[])art.host(p,BIOMES[l.theme],1,false,podPose(p,0))}
assert(calls.includes('fill'));console.log('PASS distinct biomes, grounded deterministic scenery and art execution smoke');

// Coastal surface should not contain separate short animated horizontal strokes.
const lines=[];const coastalArt=createWorldArt(g,draw,draw,draw,(...args)=>lines.push(args));coastalArt.background(LEVELS[3],900,100,1,false);assert(!lines.some(([x,y,x2,y2])=>y>=318&&y===y2&&x2-x<=45));console.log('PASS continuous coastal water');

const before=ridgePoints(4,1,100,900),after=ridgePoints(4,1,137,900);for(const [x,y] of before.filter(([x])=>x>0&&x<850))assert(after.some(([a,b])=>Math.abs(a-(x-37*.19))<1e-8&&b===y));console.log('PASS fixed world-space mountain peaks');

for(const l of LEVELS)art.atmosphere(l,900,300,1,false,{x:400,y:310,power:l.power,checkpoint:100,activated:[]});console.log('PASS all regional atmospheres render');
