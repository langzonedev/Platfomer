// Original environmental art. Deterministic world positions; no physics or external assets.
export const BIOMES=[
 {sky:['#92c9cf','#f5e6ba'],far:'#aac2ad',mid:'#7fae98',near:'#5c8979',soil:'#a77a57',top:'#7eaf79',bark:'#8b6550',leaf:['#50846e','#78ac7c','#b0c58a'],land:'meadow'},
 {sky:['#87b9cb','#ead6ac'],far:'#a6bdb5',mid:'#739d98',near:'#567e76',soil:'#a17858',top:'#7ba47b',bark:'#785e4b',leaf:['#527f6b','#84a77d','#c0bc81'],land:'mill'},
 {sky:['#b1b4dd','#f4d4cd'],far:'#b7b3cb',mid:'#9992b5',near:'#706e99',soil:'#937a8c',top:'#b0accb',bark:'#88718d',leaf:['#8b82b0','#b49abb','#dbc0cf'],land:'fungal'},
 {sky:['#79c4d8','#f9e4b0'],far:'#a4d1cd',mid:'#78b9b9',near:'#4f959d',soil:'#bc9c75',top:'#a6c9ab',bark:'#a18258',leaf:['#438e87','#7dbb9b','#c7d49a'],land:'coast'},
 {sky:['#a3b4c1','#edd3b1'],far:'#b2b9ba',mid:'#929da5',near:'#6f8086',soil:'#927e6f',top:'#b8a58c',bark:'#766757',leaf:['#66837b','#8fa197','#c0b38e'],land:'alpine'},
 {sky:['#a398bd','#f4cfa8'],far:'#b8a8c0',mid:'#937fa4',near:'#6d6a90',soil:'#9c7e81',top:'#a6a0c7',bark:'#796579',leaf:['#80749b','#a598bb','#d9b8b5'],land:'lantern'},
 {sky:['#9ab49e','#ebd5a0'],far:'#a4b5a1',mid:'#73967b',near:'#4b7667',soil:'#826e52',top:'#8b9d65',bark:'#665442',leaf:['#426b58','#64875e','#adad71'],land:'bramble'},
 {sky:['#91aec5','#d4dbbf'],far:'#a4b8c1',mid:'#748f9d',near:'#526e79',soil:'#827768',top:'#9aacc3',bark:'#605e53',leaf:['#496c70','#76928a','#abc4a6'],land:'canopy'},
 {sky:['#b19d98','#e4c8a3'],far:'#baa79d',mid:'#9e8b83',near:'#796c70',soil:'#8e725c',top:'#b99a72',bark:'#77604b',leaf:['#7b8066','#a79b72','#d2b387'],land:'roots'},
 {sky:['#819caf','#f4d4a6'],far:'#a5b1b0',mid:'#78968f',near:'#4f7875',soil:'#867562',top:'#8caa9a',bark:'#675b50',leaf:['#4e7c69','#87ac81','#c8cc8e'],land:'heart'}
];
BIOMES.push(
 {sky:['#a2b6cc','#f4d6a7'],far:'#b9b9b5',mid:'#9c9b99',near:'#747c80',soil:'#9f8572',top:'#c1b095',bark:'#73685c',leaf:['#58776f','#8aa08c','#d0c299'],land:'windlass'},
 {sky:['#9dc7b5','#f7d8ae'],far:'#b2c5a5',mid:'#82a78c',near:'#5f8678',soil:'#a08062',top:'#a8b487',bark:'#765949',leaf:['#5f8770','#9ab283','#edc294'],land:'orchard'},
 {sky:['#83b9cc','#e9d6ab'],far:'#a9c5c5',mid:'#7ca6ab',near:'#567f8a',soil:'#9b8a74',top:'#b0b8a1',bark:'#77695c',leaf:['#548b84','#87b5a0','#d3c99b'],land:'tideglass'}
);
const rnd=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453123;return v-Math.floor(v)};
export function ridgePoints(theme,layer,camera,width){const span=145+layer*31,shift=camera*[.09,.19,.32][layer],out=[];for(let j=Math.floor(shift/span)-2;j<=Math.ceil((shift+width)/span)+2;j++){const base=j*span,seed=theme*97+layer*131+j*7;out.push([base-shift,190+layer*58+18+rnd(seed)*16],[base+span*(.28+rnd(seed+1)*.34)-shift,190+layer*58-(55-layer*8)*( .7+rnd(seed+2)*.6)])}return out}
export function terrainDecor(l){const b=BIOMES[l.theme],out=[];for(const [x,y,w,h] of l.solids){if(y!==350||h<50)continue;for(let j=0;j<Math.floor(w/92);j++){const a=x+35+j*92+rnd(x+j+17)*38;if(a>x+w-30)continue;if((l.rides||[]).some(p=>Math.abs(a-(p.anchorX??p.left))<125))continue;if((l.pods||[]).some(p=>Math.abs(a-p.rootX)<100)||(l.predators||[]).some(p=>a>=p.left-20&&a<=p.right+20)||(l.thorns||[]).some(p=>a>p.x-28&&a<p.x+p.w+28)||(l.brush||[]).some(([q,v])=>a>q-20&&a<q+v+20)||(l.shells||[]).some(q=>Math.abs(q-a)<35))continue;const r=rnd(a+l.theme*39);const kind=b.land==='fungal'?(r<.65?'fungus':'stone'):b.land==='coast'?(r<.38?'palm':r<.72?'reeds':'stone'):b.land==='alpine'?(r<.42?'pine':'stone'):b.land==='roots'?(r<.5?'root':'stone'):r<.3?'tree':r<.55?'shrub':r<.76?'flowers':'stone';out.push({x:a,y,kind,size:.65+rnd(a+11)*.65,seed:a})}}return out}
export function nightLanterns(l){const out=[];if(!l.night)return out;for(const [x,y,w,h] of l.solids){if(y!==350||h<50||w<100)continue;for(let a=x+Math.min(65,w/2);a<=x+w-35;a+=260){if(!out.some(p=>Math.abs(p[0]-a)<100))out.push([a,302,92])}}return out}
export function createWorldArt(g,ellipse,path,round,line){
 function background(l,W,camera,t,reduce){const b=BIOMES[l.theme],q=reduce?0:t,land=b.land;let grad=g.createLinearGradient(0,0,0,450);grad.addColorStop(0,l.night?'#233b60':l.weather==='dusk'?'#776b9b':b.sky[0]);grad.addColorStop(1,l.night?'#8193ab':l.weather==='dusk'?'#e3b79d':b.sky[1]);g.fillStyle=grad;g.fillRect(0,0,W,450);ellipse(W*.78,70,l.night?23:34,l.night?23:34,l.night?'#e8edf5':'#fff1c5b0');if(l.night){for(let j=0;j<24;j++)ellipse(rnd(j+71)*W,18+rnd(j+92)*110,1.2,1.2,'#eff2e8b0')}const mountain=['alpine','roots','heart','windlass'].includes(land);const coast=['coast','tideglass'].includes(land);const forest=['bramble','canopy','fungal','heart','orchard'].includes(land);
 for(let j=-2;j<Math.ceil(W/220)+3;j++){const x=j*220-(camera*.08+q*.9)%220,y=54+rnd(j+19)*60;ellipse(x,y,42,10,'#fff7e14d');ellipse(x+15,y-7,23,15,'#fff7e14d')}
 for(let z=0;z<3;z++){const shift=camera*[.09,.19,.32][z],amp=mountain?75-z*10:forest?43:coast?17:32;g.fillStyle=[b.far,b.mid,b.near][z];g.beginPath();if(mountain){const points=ridgePoints(l.theme,z,camera,W);g.moveTo(points[0][0],450);for(const [x,y] of points)g.lineTo(x,y);g.lineTo(points.at(-1)[0],450)}else{g.moveTo(0,450);for(let x=0;x<=W+12;x+=10){const u=x+shift;const wave=Math.sin(u/145+z*2)*.7+Math.sin(u/56+z)*.3;g.lineTo(x,190+z*58+wave*amp)}g.lineTo(W,450)}g.closePath();g.fill()}
 if(forest){const span=145,shift=camera*.39;for(let j=Math.floor(shift/span)-1;j<Math.ceil((shift+W)/span)+1;j++){const x=j*span-shift+25+rnd(j+4)*42,h=70+rnd(j+11)*80;line(x,344,x-8,344-h,b.near,9);ellipse(x-15,344-h,29,30,b.mid);ellipse(x+13,329-h,25,32,b.mid)}}
 if(land==='mill'||land==='meadow'||land==='lantern'){const shift=camera*.22;for(let j=Math.floor(shift/510)-1;j<Math.ceil((shift+W)/510)+1;j++){const x=j*510-shift+100,y=263+rnd(j+2)*20;round(x,y-34,47,34,4,b.far);path(b.mid,[[x-5,y-33],[x+23,y-53],[x+52,y-33]]);round(x+18,y-22,9,14,2,'#e9cf95');if(land==='lantern')ellipse(x+23,y-17,4,4,'#ffe9a0')}}
 if(coast){const sea=g.createLinearGradient(0,318,0,450);sea.addColorStop(0,'#a8d9d4');sea.addColorStop(.25,'#7bbbc6');sea.addColorStop(1,'#5c9dad');g.fillStyle=sea;g.fillRect(0,318,W,132)}
 if(land==='roots'){for(let x=-(camera*.31)%260;x<W+260;x+=260){line(x,265,x+60,195,b.near,13);line(x+60,195,x+108,245,b.near,9);line(x+60,195,x+48,123,b.near,7)}}
 // Birds/motes at parallax depth, separate from interactive creatures.
 for(let j=0;j<4;j++){let x=((j*247+q*(forest?8:13)-camera*.12)%(W+100)+W+100)%(W+100)-50,y=113+j*13+Math.sin(q+j)*5;line(x-5,y+2,x,y,b.near,1.5);line(x,y,x+6,y+2,b.near,1.5)}
 }
 function plant(o,b,t,reduce){const {x,y,kind,size:k,seed}=o,sway=reduce?0:Math.sin(t*1.3+seed)*2;g.save();g.translate(x,y);g.scale(k,k);
 if(kind==='tree'){line(-5,0,0,-69,b.bark,12);line(0,-34,-21,-58,b.bark,6);line(0,-44,24,-66,b.bark,5);for(let i=0;i<5;i++){const a=(i-2)*15;ellipse(a+sway,-60-rnd(seed+i)*20,19+rnd(seed+i+9)*8,24,b.leaf[i%3])}}
 else if(kind==='pine'){line(0,0,0,-80,b.bark,8);for(let j=0;j<3;j++)path(b.leaf[j],[[0,-96+j*22],[-23-j*5,-55+j*22],[23+j*5,-55+j*22]])}
 else if(kind==='palm'){line(-6,0,4,-72,b.bark,9);for(let j=-2;j<=2;j++){const e=j*19;path(b.leaf[(j+3)%3],[[4,-74],[e+sway,-91+Math.abs(j)*9],[e*1.4+sway,-66],[5,-72]])}}
 else if(kind==='fungus'){round(-7,-47,14,47,6,'#d4c4b0');ellipse(0,-45,31,15,b.leaf[0]);ellipse(-8,-49,18,8,b.leaf[1]);for(let j=0;j<4;j++)ellipse(-19+j*12,-46-rnd(seed+j)*7,3,2,'#f0d9c9')}
 else if(kind==='root'){line(-28,0,-5,-48,b.bark,11);line(-5,-48,17,-83,b.bark,9);line(-4,-30,22,-3,b.bark,7);ellipse(17,-83,17,13,b.leaf[1])}
 else if(kind==='shrub'){for(let j=-1;j<=1;j++)ellipse(j*13,-12,15,16,b.leaf[j+1])}
 else if(kind==='reeds'||kind==='flowers'){for(let j=-2;j<=2;j++){const h=13+rnd(seed+j)*13;line(j*7,0,j*9+sway,-h,b.leaf[0],2);ellipse(j*9+sway,-h,kind==='flowers'?4:2,kind==='flowers'?4:7,b.leaf[2])}}
 else {path(b.far,[[-17,0],[-13,-12],[-2,-19],[12,-14],[19,0]]);path(b.near,[[-17,0],[-2,-19],[4,-4],[19,0]])}
 g.restore()}
 function host(p,b,t,reduce,pose){const x=p.rootX,y=p.floorY,a=p.anchorY;const sway=reduce?0:Math.sin(t*1.1+x)*2;
 // A load-bearing trunk and continuous branch; the hanging stem terminates at the fruit.
 path(b.bark,[[x-19,y],[x-12,y-95],[x-16,a-47],[x+2,a-78],[x+19,a-44],[x+13,y-80],[x+22,y]]);
 line(x,a-30,p.x,a-24,b.bark,13);line(x,a-46,x-36,a-66,b.bark,9);line(p.x-25,a-25,p.x+27,a-41,b.bark,7);
 for(let j=-2;j<=3;j++){ellipse(x+j*25+sway,a-68-(j%2)*8,33,27,b.leaf[(j+3)%3]);ellipse(x+j*25+sway,a-80,20,17,b.leaf[1])}
 line(p.x,a-24,p.x,a-14,b.leaf[0],3);
 if(pose.attached){const wobble=pose.state==='warn'&&!reduce?Math.sin(t*27)*2:0;line(p.x,a-14,p.x+wobble,a-8,b.leaf[0],2);ellipse(p.x+wobble,a,14,18,pose.state==='warn'?'#c18a59':'#a36e55');ellipse(p.x+wobble-4,a-5,5,8,'#e4bd83')}
 // Neighbouring immature pods identify this as a fruit-bearing species, not a machine.
 ellipse(p.x+25,a-29,6,8,b.leaf[2]);ellipse(x-23,a-43,7,8,b.leaf[1]);
 }
 function atmosphere(l,W,camera,t,reduce,s){
 if(l.night){g.fillStyle='#152c492e';g.fillRect(0,0,W,450);const lights=[...nightLanterns(l).map(([x,y,r])=>[x-camera,y,r]),...l.checks.filter(x=>x<=s.checkpoint).map(x=>[x-camera,311,72]),...(l.switches||[]).filter((p,k)=>s.activated.includes(k)).map(p=>[p.x-camera,p.y-30,105])];for(const [x,y,r] of lights){if(x<-r||x>W+r)continue;const glow=g.createRadialGradient(x,y,0,x,y,r);glow.addColorStop(0,'#ffe7a654');glow.addColorStop(1,'#ffe7a600');g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2)}}
 if(l.weather==='rain'||l.weather==='snow'||l.weather==='mist'){const q=reduce?0:t,kind=l.weather;for(let j=0;j<(kind==='mist'?8:45);j++){const x=((rnd(j+120)*W+q*(kind==='rain'?45:12))%W+W)%W,y=(rnd(j+250)*450+q*(kind==='rain'?300:kind==='snow'?34:7))%450;if(kind==='rain')line(x,y,x-5,y+15,'#d9e9ed50',1.2);else if(kind==='snow')ellipse(x,y,2,2,'#f1f4edb0');else ellipse(x,y,90,12,'#e5e7d51a')}}
 }
 function lanterns(l,W,camera){for(const [x,y] of nightLanterns(l)){if(x<camera-20||x>camera+W+20)continue;line(x,350,x,y+9,'#625951',4);round(x-6,y-8,12,17,3,'#4e4b4a');round(x-4,y-5,8,11,2,'#ffe3a0');line(x-7,y-8,x+7,y-8,'#75634c',3)}}
 return {background,plant,host,atmosphere,lanterns};
}
