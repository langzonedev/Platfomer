import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {actionTarget} from '../engine.mjs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const css=readFileSync(new URL('../style.css',import.meta.url),'utf8');
const source=readFileSync(new URL('../game.mjs',import.meta.url),'utf8');
assert.match(html,/<div id="move"><\/div><div id="jump"><\/div>/);
assert.match(css,/\.controls>div\{[^}]*background:transparent/);
const makeEl=()=>({capture:new Set(),setPointerCapture(id){this.capture.add(id)},hasPointerCapture(id){return this.capture.has(id)},releasePointerCapture(id){this.capture.delete(id);this.onlostpointercapture?.({pointerId:id})}});
const elements=Object.fromEntries(['move','jump'].map(id=>[id,makeEl()]));
const code=source.slice(source.indexOf('function clear()'),source.indexOf("$('act').onpointerdown"));
const ctx=vm.createContext({$:id=>elements[id],canvas:{clientHeight:400},keys:new Set(),mode:'play',dir:0,moveOrigin:0,moveId:null,jumpId:null,jumpHeld:false,queuedJump:false,queuedRelease:false,queuedAct:false});
vm.runInContext(code,ctx);
const ev=(id,x=0)=>({pointerId:id,clientX:x,button:0,preventDefault(){}});
const m=elements.move,j=elements.jump;
m.onpointerdown(ev(1,130));assert.equal(ctx.dir,0);m.onpointermove(ev(1,172));assert.equal(ctx.dir,1);
j.onpointerdown(ev(2,600));assert.equal(ctx.queuedJump,true);assert.equal(ctx.dir,1);assert.equal(ctx.jumpHeld,true);
j.onpointerup(ev(2));assert.equal(ctx.queuedRelease,true);assert.equal(ctx.dir,1);
m.onpointermove(ev(1,88));assert.equal(ctx.dir,-1);m.onpointercancel(ev(1));assert.equal(ctx.dir,0);
m.onpointerdown(ev(3,200));m.onpointermove(ev(3,240));j.onpointerdown(ev(4));vm.runInContext('clear()',ctx);assert.equal(ctx.dir,0);assert.equal(ctx.jumpHeld,false);assert.equal(ctx.moveId,null);assert.equal(ctx.jumpId,null);assert.equal(m.hasPointerCapture(3),false);assert.equal(j.hasPointerCapture(4),false);
ctx.mode='menu';m.onpointerdown(ev(5));j.onpointerdown(ev(6));assert.equal(ctx.moveId,null);assert.equal(ctx.jumpId,null);
console.log('PASS invisible zones, floating drag, simultaneous touch, cancellation, capture release and menu guard');

// Immersion regression: no gameplay hint renderer or overlay; context action remains gated.
assert.doesNotMatch(html,/id="hint"/);assert.doesNotMatch(css,/#hint/);assert.doesNotMatch(source,/\$\('hint'\)/);
const hudSource=source.slice(source.indexOf('function updateHUD()'),source.indexOf('function frame('));
const hudEls={chapter:{},seeds:{},act:{classList:{toggle(){}},setAttribute(){}}};
const hud=vm.createContext({actionTarget,guardianReady:()=>false,$:id=>hudEls[id],LEVELS:[{title:'Test',region:0,stage:1,lever:[100,350],seeds:[]}],s:{index:0,x:100,y:310,lever:false,collected:[]},mode:'play'});
vm.runInContext(hudSource+';updateHUD()',hud);assert.equal(hudEls.act.hidden,false);hud.s.x=0;vm.runInContext('updateHUD()',hud);assert.equal(hudEls.act.hidden,true);hud.s.x=100;hud.mode='pause';vm.runInContext('updateHUD()',hud);assert.equal(hudEls.act.hidden,true);
console.log('PASS no floating text; context action available only during play in range');

const listeners=new Map();const target={addEventListener(name,fn,options){listeners.set(name,{fn,options})}};
let playing=true;const guard=source.slice(source.indexOf('function installGameplayGestureGuard'),source.indexOf('installGameplayGestureGuard(document'));
vm.runInNewContext(guard+';installGameplayGestureGuard(target,()=>isPlaying())',{target,isPlaying:()=>playing});
function dispatch(name,props={}){let prevented=false;const {fn,options}=listeners.get(name);assert.equal(options.passive,false);assert.equal(options.capture,true);fn({cancelable:true,preventDefault(){prevented=true},...props});return prevented}
assert.match(css,/#game\.playing[^{}]*\{touch-action:none/);assert.equal(dispatch('touchstart',{touches:[{},{}]}),true);assert.equal(dispatch('touchmove',{touches:[{},{}]}),true);assert.equal(dispatch('touchstart',{touches:[{}]}),false);assert.equal(dispatch('gesturestart'),true);assert.equal(dispatch('gesturechange'),true);assert.equal(dispatch('dblclick'),true);assert.equal(dispatch('wheel',{ctrlKey:true}),true);assert.equal(dispatch('wheel',{ctrlKey:false}),false);
playing=false;assert.equal(dispatch('touchmove',{touches:[{},{}]}),false);assert.equal(dispatch('gesturestart'),false);assert.equal(dispatch('dblclick'),false);
assert.match(source,/mode='play';syncPlayGestures\(\)/);assert.match(source,/hidden=true;syncPlayGestures\(\);clear\(\)/);
console.log('PASS gameplay-only pinch and gesture guards; map/menu gestures preserved');
