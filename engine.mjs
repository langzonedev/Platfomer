export const LEVELS=[
  {
    "title": "Windwhistle Meadow",
    "desc": "Light the far waystone",
    "width": 1500,
    "theme": 0,
    "start": 55,
    "exit": 1400,
    "solids": [
      [
        0,
        350,
        410,
        100
      ],
      [
        490,
        350,
        380,
        100
      ],
      [
        950,
        350,
        550,
        100
      ],
      [
        290,
        288,
        100,
        18
      ],
      [
        640,
        285,
        105,
        18
      ],
      [
        1060,
        278,
        115,
        18
      ]
    ],
    "seeds": [
      [
        180,
        306
      ],
      [
        335,
        255
      ],
      [
        535,
        306
      ],
      [
        690,
        252
      ],
      [
        1010,
        306
      ],
      [
        1115,
        245
      ]
    ],
    "checks": [
      570,
      1010
    ],
    "signs": [
      [
        130,
        "Tap to hop. Hold to soar."
      ],
      [
        350,
        "A little leap goes a long way."
      ]
    ]
  },
  {
    "title": "The Sleeping Mill",
    "desc": "Wake the waterwheel",
    "width": 1550,
    "theme": 1,
    "start": 55,
    "exit": 1450,
    "solids": [
      [
        0,
        350,
        625,
        100
      ],
      [
        860,
        350,
        690,
        100
      ],
      [
        220,
        289,
        115,
        18
      ],
      [
        390,
        248,
        125,
        18
      ],
      [
        1000,
        284,
        120,
        18
      ]
    ],
    "seeds": [
      [
        160,
        306
      ],
      [
        272,
        257
      ],
      [
        450,
        216
      ],
      [
        540,
        306
      ],
      [
        1050,
        250
      ],
      [
        1280,
        306
      ]
    ],
    "checks": [
      400,
      920
    ],
    "lever": [
      535,
      350
    ],
    "bridge": [
      625,
      350,
      235,
      22
    ],
    "signs": [
      [
        130,
        "The mill has fallen quiet."
      ],
      [
        490,
        "That handle looks useful."
      ]
    ]
  },
  {
    "title": "Cloudbell Grove",
    "desc": "Let the grove lift you",
    "width": 1650,
    "theme": 2,
    "start": 55,
    "exit": 1540,
    "solids": [
      [
        0,
        350,
        610,
        100
      ],
      [
        705,
        252,
        225,
        22
      ],
      [
        1000,
        350,
        650,
        100
      ],
      [
        1130,
        285,
        105,
        18
      ],
      [
        1330,
        255,
        115,
        18
      ]
    ],
    "seeds": [
      [
        200,
        306
      ],
      [
        470,
        306
      ],
      [
        815,
        218
      ],
      [
        1080,
        306
      ],
      [
        1180,
        251
      ],
      [
        1380,
        221
      ]
    ],
    "checks": [
      440,
      1090
    ],
    "spring": [
      550,
      350
    ],
    "signs": [
      [
        130,
        "The flowers here are rather bouncy."
      ],
      [
        470,
        "Run onto the cloudbell."
      ]
    ]
  }
];
export const TUNE={"speed":242,"accel":1950,"brake":2450,"airAccel":1400,"gravity":1480,"jump":545,"cut":0.48,"coyote":0.105,"buffer":0.12,"step":0.008333333333333333};
function makeState(index=0){const l=LEVELS[index];return {index,x:l.start,y:310,vx:0,vy:0,grounded:false,coyote:0,buffer:0,face:1,checkpoint:l.start,collected:[],lever:false,finished:false,falls:0,time:0,squash:0,wasGrounded:false,notice:"",noticeTime:0};}
function near(a,b,c){return Math.abs(a-b)<c}
function respawn(s){Object.assign(s,{x:s.checkpoint,y:310,vx:0,vy:0,buffer:0,coyote:0,grounded:false,wasGrounded:false,notice:"Try again — you've got this.",noticeTime:1.4});s.falls++;}
function tick(s,i,dt=TUNE.step){
 if(s.finished)return;
 const l=LEVELS[s.index],w=27,h=40;s.time+=dt;s.noticeTime=Math.max(0,s.noticeTime-dt);s.squash=Math.max(0,s.squash-dt*4);
 const d=Math.max(-1,Math.min(1,i.dir||0));if(Math.abs(d)>.05)s.face=d>0?1:-1;
 const target=d*TUNE.speed,a=s.grounded?(Math.abs(d)>.05?TUNE.accel:TUNE.brake):TUNE.airAccel;
 s.vx+=Math.max(-a*dt,Math.min(a*dt,target-s.vx));
 if(s.grounded)s.coyote=TUNE.coyote;else s.coyote=Math.max(0,s.coyote-dt);
 s.buffer=i.jump?TUNE.buffer:Math.max(0,s.buffer-dt);
 if(s.buffer>0&&s.coyote>0){s.vy=-TUNE.jump;s.grounded=false;s.coyote=0;s.buffer=0;s.squash=0}
 if(i.release&&s.vy<0)s.vy*=TUNE.cut;
 if(i.act&&l.lever&&near(s.x,l.lever[0],75)&&near(s.y+h,l.lever[1],75)&&!s.lever){s.lever=true;s.notice="The mill is awake!";s.noticeTime=2}
 const solids=s.lever&&l.bridge?[...l.solids,l.bridge]:l.solids;let nx=s.x+s.vx*dt;
 for(const [x,y,sw,sh] of solids){if(sh<50||s.y+h<=y+2||s.y>=y+sh)continue;if(s.x+w/2<=x&&nx+w/2>x){nx=x-w/2;s.vx=0}if(s.x-w/2>=x+sw&&nx-w/2<x+sw){nx=x+sw+w/2;s.vx=0}}
 s.x=Math.max(w/2,Math.min(l.width-w/2,nx));
 const old=s.y+h;s.vy=Math.min(900,s.vy+TUNE.gravity*dt);let ny=s.y+s.vy*dt;s.grounded=false;
 if(s.vy>=0){let floor=Infinity;for(const [x,y,sw] of solids){if(s.x+w/2>x+2&&s.x-w/2<x+sw-2&&old<=y+1&&ny+h>=y)floor=Math.min(floor,y)}if(floor<Infinity){ny=floor-h;s.grounded=true;if(!s.wasGrounded&&s.vy>120)s.squash=.8;s.vy=0}}
 s.y=ny;
 if(l.spring&&s.grounded&&near(s.x,l.spring[0],28)&&near(s.y+h,l.spring[1],5)){s.vy=-805;s.grounded=false;s.coyote=0;s.notice="Boing!";s.noticeTime=.75}
 s.wasGrounded=s.grounded;
 for(let k=0;k<l.seeds.length;k++){const [x,y]=l.seeds[k];if(!s.collected.includes(k)&&near(s.x,x,28)&&near(s.y+20,y,32))s.collected.push(k)}
 for(const x of l.checks){if(s.grounded&&near(s.x,x,28)&&x>s.checkpoint){s.checkpoint=x;s.notice="Waystone lit";s.noticeTime=1.2}}
 if(s.y>505){respawn(s);return}
 if(s.grounded&&s.x>l.exit-28&&(!l.lever||s.lever))s.finished=true;
}
export {makeState,tick,respawn};
