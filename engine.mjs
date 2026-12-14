import {buildCampaign} from './campaign.mjs';
const ORIGINAL_LEVELS=[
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
        365,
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
    ],
    "core": [
      1342,
      310
    ],
    "switches": [],
    "difficulty": {
      "tier": 1,
      "focus": "Learn the jump",
      "required": [
        "two forgiving gaps",
        "heartlight on the path"
      ]
    }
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
        330,
        100
      ],
      [
        1280,
        350,
        270,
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
        1340,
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
    ],
    "core": [
      1392,
      310
    ],
    "switches": [],
    "difficulty": {
      "tier": 2,
      "focus": "Discover cause and effect",
      "required": [
        "mill lever",
        "bridge",
        "short return jump"
      ]
    }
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
        270,
        100
      ],
      [
        1360,
        350,
        290,
        100
      ],
      [
        1130,
        285,
        105,
        18
      ],
      [
        1370,
        270,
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
        1420,
        236
      ]
    ],
    "checks": [
      440,
      1090,
      1430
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
    ],
    "core": [
      1482,
      310
    ],
    "switches": [],
    "difficulty": {
      "tier": 3,
      "focus": "Use natural momentum",
      "required": [
        "cloudbell launch",
        "raised landing",
        "second crossing"
      ]
    }
  },
  {
    "title": "Ripple Coast",
    "desc": "Follow the stepping stones",
    "width": 1730,
    "theme": 3,
    "start": 55,
    "exit": 1620,
    "solids": [
      [
        0,
        350,
        390,
        100
      ],
      [
        475,
        315,
        85,
        24
      ],
      [
        645,
        350,
        125,
        100
      ],
      [
        855,
        310,
        85,
        24
      ],
      [
        1020,
        350,
        360,
        100
      ],
      [
        1470,
        350,
        260,
        100
      ],
      [
        1240,
        285,
        115,
        18
      ],
      [
        1430,
        251,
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
        515,
        281
      ],
      [
        710,
        306
      ],
      [
        895,
        277
      ],
      [
        1290,
        251
      ],
      [
        1655,
        306
      ]
    ],
    "checks": [
      690,
      1100,
      1660
    ],
    "signs": [],
    "core": [
      1515,
      231
    ],
    "switches": [],
    "difficulty": {
      "tier": 4,
      "focus": "Control landing precision",
      "required": [
        "four coastal jumps",
        "narrow stepping stones",
        "shore crossing",
        "heartlight on the raised coastal shelf"
      ]
    }
  },
  {
    "title": "Copperpeak Crossing",
    "desc": "Ride the old cable raft",
    "width": 1770,
    "theme": 4,
    "start": 55,
    "exit": 1670,
    "solids": [
      [
        0,
        350,
        530,
        100
      ],
      [
        820,
        350,
        500,
        100
      ],
      [
        1420,
        350,
        350,
        100
      ],
      [
        210,
        280,
        130,
        18
      ],
      [
        1000,
        280,
        115,
        18
      ],
      [
        1250,
        248,
        135,
        18
      ],
      [
        1480,
        286,
        100,
        18
      ]
    ],
    "ferry": {
      "left": 430,
      "right": 725,
      "y": 300,
      "w": 110,
      "h": 22,
      "period": 4.8
    },
    "seeds": [
      [
        175,
        306
      ],
      [
        275,
        246
      ],
      [
        490,
        266
      ],
      [
        870,
        306
      ],
      [
        1310,
        214
      ],
      [
        1530,
        252
      ]
    ],
    "checks": [
      400,
      870,
      1500
    ],
    "signs": [],
    "core": [
      1612,
      310
    ],
    "switches": [],
    "difficulty": {
      "tier": 5,
      "focus": "Time a moving crossing",
      "required": [
        "wait for cable raft",
        "ride and disembark",
        "jump on far bank"
      ]
    }
  },
  {
    "title": "The Lantern Reach",
    "desc": "Reconnect the lantern gate",
    "width": 2550,
    "theme": 5,
    "start": 55,
    "exit": 2440,
    "solids": [
      [
        0,
        350,
        410,
        100
      ],
      [
        485,
        350,
        320,
        100
      ],
      [
        1040,
        350,
        300,
        100
      ],
      [
        1430,
        275,
        170,
        24
      ],
      [
        1680,
        350,
        250,
        100
      ],
      [
        2140,
        350,
        410,
        100
      ],
      [
        190,
        285,
        110,
        18
      ],
      [
        580,
        280,
        100,
        18
      ],
      [
        1780,
        278,
        100,
        18
      ]
    ],
    "lever": [
      725,
      350
    ],
    "bridge": [
      805,
      350,
      235,
      22
    ],
    "spring": [
      1290,
      350
    ],
    "seeds": [
      [
        245,
        250
      ],
      [
        530,
        306
      ],
      [
        630,
        246
      ],
      [
        1150,
        306
      ],
      [
        1500,
        242
      ],
      [
        1830,
        244
      ],
      [
        2220,
        306
      ],
      [
        2320,
        306
      ]
    ],
    "checks": [
      540,
      1110,
      1750,
      2220
    ],
    "signs": [],
    "core": [
      2382,
      310
    ],
    "switches": [
      {
        "x": 1840,
        "y": 350,
        "bridge": [
          1930,
          350,
          210,
          22
        ]
      }
    ],
    "difficulty": {
      "tier": 6,
      "focus": "Combine mechanisms",
      "required": [
        "mill lever",
        "spring landing",
        "second bridge switch"
      ]
    }
  },
  {
    "signs": [],
    "title": "Bramble Hollow",
    "desc": "Carry the heartlight",
    "width": 3200,
    "theme": 6,
    "start": 55,
    "exit": 3090,
    "solids": [
      [
        0,
        350,
        930,
        100
      ],
      [
        1030,
        350,
        1020,
        100
      ],
      [
        2130,
        350,
        1070,
        100
      ],
      [
        280,
        286,
        100,
        18
      ],
      [
        1320,
        285,
        110,
        18
      ],
      [
        2660,
        280,
        140,
        18
      ]
    ],
    "seeds": [
      [
        180,
        306
      ],
      [
        330,
        253
      ],
      [
        790,
        306
      ],
      [
        1180,
        306
      ],
      [
        1370,
        251
      ],
      [
        2250,
        306
      ],
      [
        2710,
        247
      ],
      [
        2940,
        306
      ]
    ],
    "checks": [
      420,
      1100,
      1700,
      2200,
      2850
    ],
    "core": [
      2730,
      240
    ],
    "predators": [
      {
        "kind": "bramble",
        "left": 550,
        "right": 720,
        "y": 350,
        "period": 3.6,
        "offset": 0
      },
      {
        "kind": "bramble",
        "left": 1450,
        "right": 1600,
        "y": 350,
        "period": 3.8,
        "offset": 1
      }
    ],
    "brush": [
      [
        440,
        95
      ],
      [
        1400,
        75
      ]
    ],
    "thorns": [
      {
        "x": 1840,
        "w": 64,
        "period": 3.4,
        "offset": 0
      },
      {
        "x": 2500,
        "w": 62,
        "period": 3.8,
        "offset": 1
      }
    ],
    "shells": [
      1230
    ],
    "difficulty": {
      "tier": 7,
      "focus": "Read living hazards",
      "required": [
        "ground grazers",
        "concealment or jump",
        "two thorn patches",
        "elevated heartlight"
      ]
    }
  },
  {
    "signs": [],
    "title": "The Shivering Canopy",
    "desc": "Find shelter beneath the canopy",
    "width": 3400,
    "theme": 7,
    "start": 55,
    "exit": 3290,
    "solids": [
      [
        0,
        350,
        1000,
        100
      ],
      [
        1080,
        350,
        1180,
        100
      ],
      [
        2360,
        350,
        1040,
        100
      ],
      [
        350,
        285,
        100,
        18
      ],
      [
        1190,
        282,
        125,
        18
      ],
      [
        2990,
        280,
        150,
        18
      ]
    ],
    "seeds": [
      [
        180,
        306
      ],
      [
        405,
        250
      ],
      [
        850,
        306
      ],
      [
        1245,
        250
      ],
      [
        1770,
        306
      ],
      [
        2190,
        306
      ],
      [
        2630,
        306
      ],
      [
        3060,
        246
      ]
    ],
    "checks": [
      420,
      1120,
      1690,
      2400,
      3150
    ],
    "core": [
      3070,
      240
    ],
    "predators": [
      {
        "kind": "kite",
        "left": 1840,
        "right": 2110,
        "y": 265,
        "period": 4.4,
        "offset": 0
      }
    ],
    "brush": [
      [
        1750,
        100
      ],
      [
        2010,
        85
      ],
      [
        2140,
        90
      ]
    ],
    "pods": [
      {
        "x": 620,
        "period": 4.2,
        "offset": 0,
        "rootX": 555,
        "anchorY": 130,
        "floorY": 350,
        "fruitCount": 3
      },
      {
        "x": 1530,
        "period": 4.8,
        "offset": 1,
        "rootX": 1465,
        "anchorY": 130,
        "floorY": 350,
        "fruitCount": 3
      },
      {
        "x": 2680,
        "period": 4.4,
        "offset": 2,
        "rootX": 2615,
        "anchorY": 130,
        "floorY": 350,
        "fruitCount": 3
      },
      {
        "x": 2860,
        "period": 4.6,
        "offset": 1.4,
        "rootX": 2795,
        "anchorY": 130,
        "floorY": 350,
        "fruitCount": 3
      }
    ],
    "shells": [
      1170,
      2500
    ],
    "difficulty": {
      "tier": 8,
      "focus": "Observe and time",
      "required": [
        "four falling pod trees",
        "aerial predator",
        "wider crossing",
        "elevated heartlight"
      ]
    }
  },
  {
    "signs": [],
    "title": "The Rootworks",
    "desc": "Reconnect the buried channels",
    "width": 3500,
    "theme": 8,
    "start": 55,
    "exit": 3390,
    "solids": [
      [
        0,
        350,
        1000,
        100
      ],
      [
        1220,
        350,
        1000,
        100
      ],
      [
        2440,
        350,
        1060,
        100
      ],
      [
        590,
        285,
        105,
        18
      ],
      [
        1300,
        285,
        100,
        18
      ],
      [
        3100,
        280,
        145,
        18
      ],
      [
        1980,
        285,
        125,
        18
      ]
    ],
    "seeds": [
      [
        200,
        306
      ],
      [
        640,
        251
      ],
      [
        850,
        306
      ],
      [
        1350,
        251
      ],
      [
        1900,
        306
      ],
      [
        2050,
        251
      ],
      [
        2600,
        306
      ],
      [
        3160,
        245
      ]
    ],
    "checks": [
      680,
      1280,
      1950,
      2500,
      3260
    ],
    "core": [
      3170,
      240
    ],
    "switches": [
      {
        "x": 845,
        "y": 350,
        "bridge": [
          1000,
          350,
          220,
          22
        ]
      },
      {
        "x": 2050,
        "y": 285,
        "bridge": [
          2220,
          350,
          220,
          22
        ],
        "requires": 0,
        "reachY": 28,
        "reachX": 48
      }
    ],
    "predators": [
      {
        "kind": "bramble",
        "left": 1700,
        "right": 1840,
        "y": 350,
        "period": 4,
        "offset": 0
      }
    ],
    "brush": [
      [
        1610,
        80
      ]
    ],
    "thorns": [
      {
        "x": 1510,
        "w": 62,
        "period": 3.7,
        "offset": 0
      },
      {
        "x": 2760,
        "w": 65,
        "period": 3.8,
        "offset": 1
      }
    ],
    "shells": [
      1400,
      2550
    ],
    "difficulty": {
      "tier": 9,
      "focus": "Work out the sequence",
      "required": [
        "first root switch",
        "elevated second switch",
        "dependent bridge",
        "two thorn patches",
        "elevated heartlight"
      ]
    }
  },
  {
    "signs": [],
    "title": "Heart of the Reach",
    "desc": "Return the light to the mother tree",
    "width": 4060,
    "theme": 9,
    "start": 55,
    "exit": 3940,
    "solids": [
      [
        0,
        350,
        1000,
        100
      ],
      [
        1080,
        350,
        900,
        100
      ],
      [
        2200,
        350,
        1000,
        100
      ],
      [
        3420,
        350,
        640,
        100
      ],
      [
        350,
        285,
        100,
        18
      ],
      [
        1400,
        285,
        110,
        18
      ],
      [
        3590,
        280,
        150,
        18
      ],
      [
        3110,
        285,
        80,
        18
      ]
    ],
    "seeds": [
      [
        180,
        306
      ],
      [
        400,
        251
      ],
      [
        830,
        306
      ],
      [
        1455,
        250
      ],
      [
        1830,
        306
      ],
      [
        2500,
        306
      ],
      [
        3050,
        306
      ],
      [
        3650,
        246
      ]
    ],
    "checks": [
      420,
      1150,
      1750,
      2290,
      2900,
      3470,
      3780
    ],
    "core": [
      3670,
      240
    ],
    "switches": [
      {
        "x": 1850,
        "y": 350,
        "bridge": [
          1980,
          350,
          220,
          22
        ]
      },
      {
        "x": 3150,
        "y": 285,
        "bridge": [
          3200,
          350,
          220,
          22
        ],
        "requires": 0,
        "reachY": 28,
        "reachX": 48
      }
    ],
    "predators": [
      {
        "kind": "bramble",
        "left": 550,
        "right": 730,
        "y": 350,
        "period": 3.8,
        "offset": 0
      },
      {
        "kind": "kite",
        "left": 2470,
        "right": 2750,
        "y": 265,
        "period": 4.7,
        "offset": 1
      }
    ],
    "brush": [
      [
        455,
        80
      ],
      [
        2370,
        100
      ]
    ],
    "pods": [
      {
        "x": 1590,
        "period": 4.3,
        "offset": 0,
        "rootX": 1525,
        "anchorY": 130,
        "floorY": 350,
        "fruitCount": 3
      },
      {
        "x": 3090,
        "period": 4.5,
        "offset": 1,
        "rootX": 3025,
        "anchorY": 130,
        "floorY": 350,
        "fruitCount": 3
      }
    ],
    "thorns": [
      {
        "x": 1300,
        "w": 62,
        "period": 3.5,
        "offset": 0
      },
      {
        "x": 2880,
        "w": 65,
        "period": 3.8,
        "offset": 1
      }
    ],
    "shells": [
      1200,
      2310,
      3480
    ],
    "difficulty": {
      "tier": 10,
      "focus": "Bring everything together",
      "required": [
        "ground and aerial wildlife",
        "falling fruit",
        "two linked bridge controls",
        "thorn timing",
        "elevated final heartlight"
      ]
    }
  },
  {
    "title": "The Windlass Heights",
    "desc": "Ride the old quarry hoist",
    "theme": 10,
    "width": 2180,
    "start": 55,
    "exit": 2070,
    "solids": [
      [
        0,
        350,
        525,
        100
      ],
      [
        615,
        190,
        130,
        22
      ],
      [
        830,
        350,
        1350,
        100
      ],
      [
        1250,
        285,
        110,
        18
      ],
      [
        1660,
        280,
        130,
        18
      ]
    ],
    "checks": [
      410,
      920,
      1510,
      1940
    ],
    "seeds": [
      [
        200,
        306
      ],
      [
        480,
        306
      ],
      [
        670,
        156
      ],
      [
        920,
        306
      ],
      [
        1305,
        251
      ],
      [
        1715,
        246
      ],
      [
        1960,
        306
      ]
    ],
    "core": [
      1715,
      240
    ],
    "signs": [],
    "switches": [],
    "rides": [
      {
        "kind": "lift",
        "x": 475,
        "yLow": 350,
        "yHigh": 190,
        "w": 125,
        "h": 20,
        "period": 5.8,
        "offset": 0,
        "anchorX": 536,
        "anchorY": 65
      }
    ],
    "difficulty": {
      "tier": 11,
      "focus": "Vertical travel and high landings",
      "required": [
        "ride quarry hoist",
        "cross raised ledge",
        "retrieve elevated heartlight"
      ]
    }
  },
  {
    "title": "The Swaying Orchard",
    "desc": "Cross the old fruit-carriers",
    "theme": 11,
    "width": 2570,
    "start": 55,
    "exit": 2460,
    "solids": [
      [
        0,
        350,
        530,
        100
      ],
      [
        835,
        350,
        610,
        100
      ],
      [
        1755,
        350,
        815,
        100
      ],
      [
        1050,
        285,
        115,
        18
      ],
      [
        1990,
        280,
        140,
        18
      ]
    ],
    "checks": [
      425,
      930,
      1330,
      1840,
      2320
    ],
    "seeds": [
      [
        210,
        306
      ],
      [
        485,
        306
      ],
      [
        940,
        306
      ],
      [
        1105,
        251
      ],
      [
        1380,
        306
      ],
      [
        1850,
        306
      ],
      [
        2050,
        245
      ],
      [
        2360,
        306
      ]
    ],
    "core": [
      2050,
      240
    ],
    "signs": [],
    "switches": [],
    "rides": [
      {
        "kind": "swing",
        "anchorX": 682,
        "anchorY": 45,
        "length": 295,
        "angle": 0.68,
        "w": 124,
        "h": 20,
        "period": 5.6,
        "offset": 0
      },
      {
        "kind": "swing",
        "anchorX": 1600,
        "anchorY": 45,
        "length": 295,
        "angle": 0.68,
        "w": 124,
        "h": 20,
        "period": 6,
        "offset": 1.1
      }
    ],
    "difficulty": {
      "tier": 12,
      "focus": "Swinging crossings",
      "required": [
        "board two suspended carriers",
        "wait for the arc",
        "jump onto opposite bank"
      ]
    }
  },
  {
    "title": "The Tideglass Works",
    "desc": "Restore the channel's ferry and lift",
    "theme": 12,
    "width": 3180,
    "start": 55,
    "exit": 3070,
    "solids": [
      [
        0,
        350,
        520,
        100
      ],
      [
        840,
        350,
        590,
        100
      ],
      [
        1520,
        190,
        140,
        22
      ],
      [
        1770,
        350,
        1410,
        100
      ],
      [
        2080,
        280,
        120,
        18
      ],
      [
        2700,
        280,
        130,
        18
      ]
    ],
    "checks": [
      405,
      930,
      1310,
      1860,
      2450,
      2940
    ],
    "seeds": [
      [
        185,
        306
      ],
      [
        465,
        306
      ],
      [
        940,
        306
      ],
      [
        1300,
        306
      ],
      [
        1580,
        155
      ],
      [
        1870,
        306
      ],
      [
        2140,
        246
      ],
      [
        2760,
        246
      ],
      [
        2970,
        306
      ]
    ],
    "core": [
      2760,
      240
    ],
    "signs": [],
    "switches": [],
    "rides": [
      {
        "kind": "rail",
        "left": 450,
        "right": 785,
        "y": 300,
        "w": 130,
        "h": 20,
        "period": 5.6,
        "offset": 0,
        "anchorY": 155
      },
      {
        "kind": "lift",
        "x": 1380,
        "yLow": 350,
        "yHigh": 190,
        "w": 125,
        "h": 20,
        "period": 5.4,
        "offset": 0.8,
        "anchorX": 1440,
        "anchorY": 65
      }
    ],
    "difficulty": {
      "tier": 13,
      "focus": "Link different machines",
      "required": [
        "ride water-channel trolley",
        "ride hoist",
        "cross high ledge",
        "return heartlight"
      ]
    }
  }
];
export const {levels:LEVELS,regions:REGIONS}=buildCampaign(ORIGINAL_LEVELS);
export const TUNE={"speed":242,"accel":1950,"brake":2450,"airAccel":1400,"gravity":1480,"jump":545,"cut":0.48,"coyote":0.105,"buffer":0.12,"step":0.008333333333333333};
function hasPower(s,p){return s.abilities?s.abilities.includes(p):s.power===p}
function makeState(index=0,variant=null,abilities=null){const l=variant||LEVELS[index];return {index,variant,echo:!!l.echo,x:l.start,y:310,vx:0,vy:0,grounded:false,coyote:0,buffer:0,face:1,checkpoint:l.start,collected:[],lever:false,finished:false,falls:0,time:0,squash:0,wasGrounded:false,notice:"",noticeTime:0,core:false,activated:l.echo?Array.from({length:l.echoGate},(_,k)=>k):[],bridgeStarted:[],stunned:[],retreats:[],shield:abilities?.includes('ward')||false,shellsTaken:[],grace:0,hidden:false,hitFlash:0,relicFound:false,guardianLit:0,guardianQueued:-1,power:l.stage>=4&&l.stage!==8?l.power:null,abilities:abilities===null?null:[...new Set(abilities)],airUsed:false,rideCalls:[],wardUsed:false};}
function near(a,b,c){return Math.abs(a-b)<c}
function ferryRect(l,time){if(!l.ferry)return null;const p=l.ferry;const x=p.left+(p.right-p.left)*(.5-.5*Math.cos(time*Math.PI*2/p.period));return [x,p.y,p.w,p.h]}
function rideRect(p,time){const q=.5-.5*Math.cos((time+(p.offset||0))*Math.PI*2/p.period);if(p.kind==='lift')return [p.x,p.yLow+(p.yHigh-p.yLow)*q,p.w,p.h];if(p.kind==='swing'){const a=-p.angle+2*p.angle*q;return [p.anchorX+Math.sin(a)*p.length-p.w/2,p.anchorY+Math.cos(a)*p.length,p.w,p.h]}return [p.left+(p.right-p.left)*q,p.y,p.w,p.h]}
function rideTime(s,k){const c=s.rideCalls?.[k];if(!c)return s.time;const elapsed=Math.max(0,s.time-c.start),travel=(c.dock-c.start)/2;return elapsed<travel?c.start+elapsed*2:elapsed<travel+1?c.dock:c.dock+elapsed-travel-1}
function movingRects(l,time,s=null){const a=(l.rides||[]).map((p,k)=>rideRect(p,s?rideTime(s,k):time));const ferry=ferryRect(l,time);if(ferry)a.push(ferry);return a}
function bridgeProgress(l,s,k){if(k<0)return s.lever?1:0;const p=l.switches?.[k];if(!p||!s.activated?.includes(k))return 0;const start=s.bridgeStarted?.[k];if(!p.duration||!Number.isFinite(start))return 1;return Math.max(0,Math.min(1,(s.time-start)/p.duration))}
// The renderer and physics use the same deployment pose. dy is the vertical
// difference along a hinged deck's upper edge; horizontal surfaces have dy=0.
function bridgeGeometry(rect,kind,q){
 const [x,y,w,h]=rect,e=q*q*(3-2*q),end=x+w;
 let parts=[],caps=[],angle=0;
 const part=(a,b,c,d=0,slot=0)=>{if(c>.1)parts.push({rect:[a,b,c,h],dy:d,slot})};
 if(kind==='draw'){angle=-(1-e)*Math.PI*.49;part(x,y,Math.cos(angle)*w,Math.sin(angle)*w)}
 else if(kind==='fold'){angle=-(1-e)*Math.PI*.48;const dx=Math.cos(angle)*w/2,dy=Math.sin(angle)*w/2;part(x,y,dx,dy,0);part(end-dx,y+dy,dx,-dy,1)}
 else if(kind==='lift')part(x,y-(1-e)*110,w);
 else if(kind==='pontoon')part(x,y+(1-e)*65,w);
 else if(kind==='caps'){const step=w/6;for(let j=0;j<6;j++){const cx=x+(j+.5)*step,v=Math.max(0,Math.min(1,e*1.45-j*.09));if(v<=0)continue;const yy=y+(1-v)*43,half=step*.56*v,top=q>=1?y:yy+2-5*v;caps.push({cx,yy,v,half,top});part(Math.max(x,cx-half),top,Math.min(end,cx+half)-Math.max(x,cx-half),0,j)}}
 else part(x,y,w*e);
 if(q>=1)parts=[{rect,dy:0,slot:0}];
 return {e,angle,parts,caps};
}
function bridgeSurfaces(l,s){
 const out=[];
 if(l.bridge&&s.lever)out.push({rect:l.bridge,dy:0,key:'lever'});
 for(let k=0;k<(l.switches||[]).length;k++){const p=l.switches[k],q=bridgeProgress(l,s,k);if(q<=0)continue;const pose=bridgeGeometry(p.bridge,p.style||l.bridgeStyle||'draw',q);for(const part of pose.parts)out.push({...part,key:k+':'+part.slot})}
 return out;
}
function deckHeight(deck,x){const [a,y,w]=deck.rect;return y+deck.dy*Math.max(0,Math.min(1,(x-a)/w))}
function deckOverlap(deck,x,half=13.5){const [a,,w]=deck.rect;return x+half>a+2&&x-half<a+w-2}
function solidRects(l,s,includeBridges=true){const out=[...l.solids];if(includeBridges)for(const p of bridgeSurfaces(l,s))if(!p.dy)out.push(p.rect);out.push(...movingRects(l,s.time,s));return out}
function shadowSurface(l,s){
 const feet=s.y+40;let best=null;const consider=(x,y,w,h,dy=0)=>{if(s.x<x||s.x>x+w)return;const yy=y+dy*(s.x-x)/w;if(yy<feet-1||yy-feet>165)return;if(!best||yy<best.y)best={x,y:yy,w,h,distance:Math.max(0,yy-feet),...(dy?{slope:[x,y,w,h,dy]}:{})}};
 for(const rect of solidRects(l,s,false))consider(...rect);
 for(const p of bridgeSurfaces(l,s))consider(...p.rect,p.dy);
 return best;
}
function phase(time,period,offset=0){return ((time+offset)%period+period)%period/period}
function predatorPose(p,time){const q=phase(time,p.period,p.offset),x=p.left+(p.right-p.left)*(.5-.5*Math.cos(q*Math.PI*2));const y=p.kind==='kite'?p.y+55*Math.pow(Math.max(0,Math.sin(q*Math.PI*2)),4):p.y-15;return {x,y,face:q<.5?1:-1}}
// A startled grazer folds into its shell, then burrows at the contact point.
function retreatPose(s,k){const r=s.retreats?.[k];if(!r)return null;const elapsed=Math.max(0,s.time-r.time);return {x:r.x,y:r.y,face:r.face,progress:Math.min(1,elapsed/.65),visible:elapsed<.65}}
function thornPhase(p,time){const q=phase(time,p.period,p.offset);return q<.42?'safe':q<.65?'warn':q<.91?'active':'safe'}
function podPose(p,time){const q=phase(time,p.period,p.offset),anchor=p.anchorY??130,floor=p.floorY??350;const drop=Math.max(0,floor-15-anchor);if(q<.47)return {state:'idle',y:anchor,attached:true};if(q<.70)return {state:'warn',y:anchor,attached:true};if(q<.91)return {state:'fall',y:anchor+drop*Math.pow((q-.70)/.21,2),attached:false};return {state:'spent',y:floor-6,attached:false}}
function guardianReady(l,s){if(!l.guardian||s.guardianLit>=l.guardian.nodes.length)return false;const q=phase(s.time,l.guardian.period,s.guardianLit*.55);return q<l.guardian.window}
function guardianInRange(l,s){return Boolean(l.guardian&&s.guardianLit<l.guardian.nodes.length&&near(s.x,l.guardian.nodes[s.guardianLit],66)&&near(s.y+40,350,55))}
function actionTarget(l,s){if(guardianInRange(l,s))return {kind:'guardian',index:s.guardianLit};if(l.lever&&!s.lever&&near(s.x,l.lever[0],75)&&near(s.y+40,l.lever[1],75))return {kind:'lever',index:-1};for(let k=0;k<(l.switches||[]).length;k++){const p=l.switches[k];if(!s.activated?.includes(k)&&(!p.echo||s.echo)&&(!p.lantern||hasPower(s,'lantern'))&&(!p.resonant||hasPower(s,'reach'))&&(p.requires===undefined||s.activated?.includes(p.requires))&&near(s.x,p.x,p.reachX??75)&&near(s.y+40,p.y,p.reachY??75))return {kind:'switch',index:k}}if(hasPower(s,'call'))for(let k=0;k<(l.rides||[]).length;k++){const p=l.rides[k],dock=p.kind==='swing'?p.anchorX-Math.sin(p.angle)*p.length:p.kind==='lift'?p.x+30:p.left+45;if(p.callable&&s.rideCalls[k]===undefined&&near(s.x,dock-50,75)&&near(s.y+40,350,55))return {kind:'call',index:k}}return null}
function damage(s){if(s.grace>0)return false;if(s.shield){s.shield=false;s.wardUsed=true;s.grace=((s.variant||LEVELS[s.index]).challenge>.7)?.55:1.05;s.hitFlash=.4;if((s.variant||LEVELS[s.index]).challenge>.65)s.vx*=.25;return false}respawn(s);return true}
function normaliseSave(o){const best=Array(LEVELS.length).fill(0);if(Array.isArray(o?.best))for(let k=0;k<best.length;k++)if(Number.isFinite(o.best[k]))best[k]=Math.max(0,Math.min(LEVELS[k].seeds.length,Math.floor(o.best[k])));let next=Number.isInteger(o?.next)?Math.max(0,Math.min(LEVELS.length-1,o.next)):0;const completed=Array(LEVELS.length).fill(false);for(let k=0;k<completed.length;k++)completed[k]=Boolean(o?.completed?.[k]||k<next);if([3,6].includes(o?.best?.length)&&next===o.best.length-1&&best[next]>0){completed[next]=true;next++}if(completed[next]&&next<LEVELS.length-1)next++;return {next,best,completed}}
function respawn(s){Object.assign(s,{x:s.checkpoint,y:310,vx:0,vy:0,buffer:0,coyote:0,grounded:false,wasGrounded:false,notice:"Try again — you've got this.",noticeTime:1.4,shield:hasPower(s,'ward')&&!s.wardUsed,shellsTaken:((s.variant||LEVELS[s.index]).challenge>.7?s.shellsTaken:[]),guardianQueued:-1,airUsed:false,grace:1,hidden:false,hitFlash:.35});s.falls++;}
function tick(s,i,dt=TUNE.step){
 if(s.finished)return;
 const l=s.variant||LEVELS[s.index],w=27,h=40;
 const oldRides=movingRects(l,s.time,s),oldDecks=bridgeSurfaces(l,s);s.time+=dt;const newRides=movingRects(l,s.time,s),newDecks=bridgeSurfaces(l,s);
 if(s.grounded){const k=oldRides.findIndex(r=>Math.abs(s.y+h-r[1])<=1&&s.x+w/2>r[0]+2&&s.x-w/2<r[0]+r[2]-2);if(k>=0){s.x+=newRides[k][0]-oldRides[k][0];s.y+=newRides[k][1]-oldRides[k][1]}else{const deck=oldDecks.find(p=>deckOverlap(p,s.x)&&Math.abs(s.y+h-deckHeight(p,s.x))<=1);if(deck){const next=newDecks.find(p=>p.key===deck.key&&deckOverlap(p,s.x))||newDecks.find(p=>p.key.split(':')[0]===deck.key.split(':')[0]&&deckOverlap(p,s.x));if(next)s.y+=deckHeight(next,s.x)-deckHeight(deck,s.x)}}}s.grace=Math.max(0,s.grace-dt);s.hitFlash=Math.max(0,s.hitFlash-dt);s.noticeTime=Math.max(0,s.noticeTime-dt);s.squash=Math.max(0,s.squash-dt*4);
 const d=Math.max(-1,Math.min(1,i.dir||0));if(Math.abs(d)>.05)s.face=d>0?1:-1;
 const slippery=s.grounded&&!hasPower(s,'grip')&&(l.slick||[]).some(([x,w])=>s.x>=x&&s.x<=x+w);const target=d*TUNE.speed,a=(s.grounded?(Math.abs(d)>.05?TUNE.accel:TUNE.brake):TUNE.airAccel)*(slippery?.60:1);
 s.vx+=Math.max(-a*dt,Math.min(a*dt,target-s.vx));
 if(s.grounded)s.coyote=TUNE.coyote;else s.coyote=Math.max(0,s.coyote-dt);
 s.buffer=i.jump?TUNE.buffer:Math.max(0,s.buffer-dt);if(s.grounded)s.airUsed=false;
 if(s.buffer>0&&s.coyote>0){s.vy=-TUNE.jump;s.grounded=false;s.coyote=0;s.buffer=0;s.squash=0}
 else if(i.jump&&hasPower(s,'bounce')&&!s.grounded&&!s.airUsed&&s.vy>0){s.vy=-395;s.airUsed=true;s.buffer=0}
 if(i.release&&s.vy<0)s.vy*=TUNE.cut;
 if(i.act){const a=actionTarget(l,s);if(a?.kind==='lever')s.lever=true;if(a?.kind==='switch'){s.activated.push(a.index);s.bridgeStarted[a.index]=s.time}if(a?.kind==='guardian')s.guardianQueued=a.index;if(a?.kind==='call'){const p=l.rides[a.index],offset=p.offset||0;const dock=Math.ceil((s.time+offset)/p.period)*p.period-offset;s.rideCalls[a.index]={start:s.time,dock}}}
 if(s.guardianQueued>=0){if(!guardianInRange(l,s)||s.guardianQueued!==s.guardianLit)s.guardianQueued=-1;else if(guardianReady(l,s)){s.guardianLit++;s.guardianQueued=-1}}
 const solids=solidRects(l,s,false),decks=bridgeSurfaces(l,s),previousX=s.x,walking=s.grounded;let nx=s.x+s.vx*dt;
 for(const [x,y,sw,sh] of solids){if(sh<50||s.y+h<=y+2||s.y>=y+sh)continue;if(s.x+w/2<=x&&nx+w/2>x){nx=x-w/2;s.vx=0}if(s.x-w/2>=x+sw&&nx-w/2<x+sw){nx=x+sw+w/2;s.vx=0}}
 s.x=Math.max(w/2,Math.min(l.width-w/2,nx));
 const old=s.y+h;const inWind=hasPower(s,'lift')&&i.held&&(l.updrafts||[]).some(([x,w])=>s.x>=x&&s.x<=x+w)&&s.y>70;s.vy=Math.min(hasPower(s,'glide')&&i.held&&s.vy>0?155:900,s.vy+TUNE.gravity*dt);if(inWind)s.vy=Math.max(-210,s.vy-dt*1950);let ny=s.y+s.vy*dt;s.grounded=false;
 if(s.vy>=0){let floor=Infinity;for(const [x,y,sw] of solids){if(s.x+w/2>x+2&&s.x-w/2<x+sw-2&&old<=y+1&&ny+h>=y)floor=Math.min(floor,y)}for(const p of decks){if(!deckOverlap(p,s.x))continue;const y=deckHeight(p,s.x),prev=deckHeight(p,previousX),prior=oldDecks.find(q=>q.key===p.key),before=prior?deckHeight(prior,previousX):prev;const follows=walking&&Math.abs(old-prev)<=1.5&&Math.abs(y-prev)<=8;const lands=(old<=y+1&&ny+h>=y)||(prior&&!walking&&old<=before+1&&ny+h>=y);if(follows||lands)floor=Math.min(floor,y)}if(floor<Infinity){ny=floor-h;s.grounded=true;if(!s.wasGrounded&&s.vy>120)s.squash=.8;s.vy=0}}
 s.y=ny;
 if(s.grounded&&[...(l.springs||[]),...(l.spring?[l.spring]:[])].some(p=>near(s.x,p[0],28)&&near(s.y+h,p[1],5))){s.vy=-805;s.grounded=false;s.coyote=0;s.notice="Boing!";s.noticeTime=.75}
 s.wasGrounded=s.grounded;
 s.hidden=Boolean(s.grounded&&Math.abs(s.vx)<28&&(l.brush||[]).some(([x,w])=>s.x>=x&&s.x<=x+w));
 for(let k=0;k<(l.shells||[]).length;k++){if(!s.shellsTaken.includes(k)&&near(s.x,l.shells[k],24)&&near(s.y+20,315,28)){s.shellsTaken.push(k);s.shield=true}}
 if(l.relicPickup&&!s.relicFound&&near(s.x,l.relicPickup[0],28)&&near(s.y+20,l.relicPickup[1],34)){s.relicFound=true;s.power=l.power;if(s.abilities&&!s.abilities.includes(l.power))s.abilities.push(l.power);if(l.power==='ward')s.shield=true}
 if(l.core&&!s.core&&near(s.x,l.core[0],30)&&near(s.y+20,l.core[1],34))s.core=true;
 for(let k=0;k<(l.predators||[]).length;k++){if(s.stunned.includes(k))continue;const p=l.predators[k],e=predatorPose(p,s.time),top=e.y-(p.kind==='kite'?15:13);if(p.kind==='bramble'&&s.vy>0&&old<=top+8&&s.y+h>=top&&near(s.x,e.x,25)){s.y=top-h;s.vy=-410;s.grounded=false;s.stunned.push(k);s.retreats[k]={x:e.x,y:e.y,face:e.face,time:s.time};continue}if(!s.hidden&&near(s.x,e.x,25)&&near(s.y+20,e.y,24)&&damage(s))return}
 for(const p of l.thorns||[]){if(thornPhase(p,s.time)==='active'&&s.x+10>p.x&&s.x-10<p.x+p.w&&s.y+h>323&&s.y<350&&damage(s))return}
 for(const p of l.pods||[]){const e=podPose(p,s.time);if(e.state==='fall'&&near(s.x,p.x,25)&&near(s.y+20,e.y,32)&&damage(s))return}

 for(let k=0;k<l.seeds.length;k++){const [x,y]=l.seeds[k];if(!s.collected.includes(k)&&near(s.x,x,28)&&near(s.y+20,y,32))s.collected.push(k)}
 for(const x of l.checks){if(s.grounded&&near(s.x,x,28)&&x>s.checkpoint){s.checkpoint=x;if(hasPower(s,'ward')){s.shield=true;s.wardUsed=false}s.notice="Waystone lit";s.noticeTime=1.2}}
 if(s.y>505){respawn(s);return}
 if(s.grounded&&s.x>l.exit-28&&(!l.lever||s.lever)&&(!l.core||s.core)&&(!l.relicPickup||s.relicFound)&&(!l.guardian||s.guardianLit===l.guardian.nodes.length)&&(l.switches||[]).every((_,k)=>s.activated.includes(k)))s.finished=true;
}
export {makeState,tick,respawn,ferryRect,solidRects,shadowSurface,normaliseSave,predatorPose,thornPhase,podPose,actionTarget,damage,retreatPose,rideRect,movingRects,guardianReady,guardianInRange,bridgeProgress,rideTime,bridgeGeometry,bridgeSurfaces,deckHeight};
