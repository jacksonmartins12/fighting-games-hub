// Where the hub's data comes from and how far it is verified. Read by the frame tables (flags) and by tools/validate.py.
// status: official = Capcom; tool = FAT; community = wiki/guides; tested = checked in training mode; unverified.
// flags[fighter][move].status: check = the source contradicts itself; conflict = two sources disagree; derived = filled in by the hub.
(window.HUB_DATA = window.HUB_DATA || {}).sources = {
 "checked": "2026-11-11",
 "frameData": {
  "name": "FAT – Frame Assistant Tool",
  "url": "https://github.com/D4RKONION/FAT",
  "file": "src/js/constants/framedata/SF6FrameData.json",
  "commit": "a8101eb",
  "commitDate": "2026-10-22",
  "status": "tool",
  "note": "Every move of the 32 fighters matches this FAT commit in startup, active, recovery, on hit, on block, damage and cancels (checked with tools/fat_sync.py on 2026-11-11). FAT updated existing fighters on 2026-08-10, a week after the 2026-08-03 balance patch, and again on 2026-10-22. On 2026-11-11, 65 values in 55 moves where Capcom's official pages differed from FAT were changed to Capcom's values: 46 values in 41 moves found by the first pass of tools/capcom_compare.py and 19 values in 14 other moves found by its second pass (the first two entries of data/patches.js; each is marked in the tables). The balance patch of 2026-12-17 changed 75 more values in 61 moves, taken from Capcom's change list on 2026-12-23 (third entry); those moves no longer match this FAT commit, which predates the patch."
 },
 "otherSources": [
  {
   "name": "Capcom – official frame data pages",
   "url": "https://www.streetfighter.com/6/",
   "used": "compared move by move with tools/capcom_compare.py: 1994 of the 2133 moves from FAT matched, 6848 values compared; the 65 that differed now follow Capcom. The 366 rows only Capcom lists were added by tools/capcom_add.py and are named in capcomRows",
   "saved": "2026-11-11",
   "controls": "Classic",
   "status": "official"
  },
  {
   "name": "Capcom – Battle Change List (2026-12-17)",
   "url": "https://www.streetfighter.com/6/buckler/battle_change",
   "used": "the balance patch of 2026-12-17: 75 values in 61 moves of 25 fighters (third entry of data/patches.js), the patch box in every guide and the new Drive Impact parry rule in the Drive System chapter",
   "saved": "2026-12-23",
   "status": "official"
  },
  {
   "name": "Capcom – frame data pages, second reading",
   "url": "https://www.streetfighter.com/6/",
   "used": "read on 2026-12-23, after the patch, for most of the changed moves of 16 fighters only (Ryu, Ken, Chun-Li, Blanka, Yasmine, Mai, Zangief, E. Honda, Dee Jay, Terry, Dhalsim, Sagat, Arjun, Ingrid, Manon, Lily); the full tables were not compared again",
   "saved": "2026-12-23",
   "controls": "Classic",
   "status": "official"
  },
  {
   "name": "EventHubs – Street Fighter 6 patch notes (2026-12-16)",
   "url": "https://www.eventhubs.com/news/2026/dec/16/street-fighter-6-patch-notes/",
   "used": "the copy of Capcom's change list that was read in full",
   "saved": "2026-12-23",
   "status": "community"
  },
  {
   "name": "SuperCombo Wiki – Game Data",
   "url": "https://wiki.supercombo.gg/w/Street_Fighter_6/Game_Data",
   "used": "jump frames, dashes, health, damage scaling, input buffer, throw/strike priority",
   "status": "community"
  },
  {
   "name": "SF6 Lab (Iori)",
   "url": "https://sf6-lab.net/en/",
   "used": "character overviews (2026-08-27) and Combos & Okizeme guides (2026-08-31, balance update of 2026-08-03) shown in the character guides, the general guides in the SF6 Lab chapter, and combo notes in seven guides; credits in the SF6 Lab chapter",
   "status": "community"
  },
  {
   "name": "Training Mode Drill Share (higorae, Nexus Mods)",
   "url": "https://www.nexusmods.com/streetfighter6/mods/3966",
   "used": "description, installation steps and the author's Training Mode-only statement for the mod and drillcodes.com (version v0.6, 2026-10-25), in the Resources and Lab Exercises chapters",
   "status": "community"
  },
  {
   "name": "Nikotarou, \"【スト6】豪鬼の立ち回り考察\" (note.com, 2026-01-06)",
   "url": "https://note.com/nikotarosun/n/nc6f36642e2d8",
   "used": "a player's view on how Akuma's neutral differs from Ryu's, labeled as opinion in Akuma's tips; its fireball and corner claims were checked against Capcom frame data before use",
   "status": "community"
  },
  {
   "name": "dood.gg",
   "url": "https://dood.gg/",
   "used": "safe meaty rule, fuzzy guard, option selects; spot check of Ryu's on-block values",
   "status": "community"
  },
  {
   "name": "Destructoid, \"Players have discovered a neat Drive Rush shortcut in Street Fighter 6\"",
   "url": "https://www.destructoid.com/players-have-discovered-a-neat-drive-rush-shortcut-in-street-fighter-6/",
   "used": "the faster Parry Drive Rush input (forward, then forward + MP+MK), in the Drive chapter",
   "status": "community"
  },
  {
   "name": "Sportskeeda, \"Street Fighter 6 guide - Tips on how to master Instant Drive Rush\"",
   "url": "https://sportskeeda.com/esports/street-fighter-6-guide-tips-master",
   "used": "second source for the faster Parry Drive Rush input, in the Drive chapter",
   "status": "community"
  },
  {
   "name": "Gameranx, Drive Rush guide",
   "url": "https://gameranx.com/?p=469530",
   "used": "third source: holding the parry stance before the dash drains more gauge and delays the Drive Rush, in the Drive chapter",
   "status": "community"
  },
  {
   "name": "Zangief_bolado, SF6 neutral lesson with Akuma (YouTube, 2026-12-01)",
   "url": "https://www.youtube.com/watch?v=N27B0EPYo0I",
   "used": "a player's view on spacing, whiff punishing, button choice by distance and holding ground, labeled as opinion in the Footsies chapter and in Akuma's tips; every number quoted comes from the hub's tables, and the claims the tables don't show or contradict were tested in Training Mode by the hub's author on 2026-12-01 (see tested)",
   "status": "community"
  },
  {
   "name": "Red Bull, Street Fighter 6 Ken character guide",
   "url": "https://www.redbull.com/int-en/street-fighter-6-ken-character-guide",
   "used": "Ken's 2MK as the typical shoto crouching medium kick and a Drive Rush buffer, in the Footsies chapter",
   "status": "community"
  },
  {
   "name": "Red Bull, Ryu character guide (Street Fighter 6)",
   "url": "https://www.redbull.com/us-en/ryu-character-guide-street-fighter-6",
   "used": "the typical shoto 2MK is a low-hitting poke, in the Footsies chapter",
   "status": "community"
  },
  {
   "name": "Red Bull, Street Fighter 6 Drive tips",
   "url": "https://www.redbull.com/us-en/street-fighter-6-drive-tips",
   "used": "Drive Rush can be canceled from a normal that is cancelable into a special, on hit or on block, in the Footsies chapter",
   "status": "community"
  }
 ],
 "statuses": [
  "official",
  "tool",
  "community",
  "tested",
  "unverified"
 ],
 "tested": [
  {
   "date": "2026-11-10",
   "what": "Standard jump (4+38+3): at KD +42 a jump-in with an attack blocks Ryu's 5-frame Light Shoryuken and 6-frame OD Shoryuken and level 1 Supers.",
   "where": "adv-oki"
  },
  {
   "date": "2026-11-11",
   "what": "At KD +41 a jump-in with an attack loses to a 5-frame reversal (Ryu's Light Shoryuken) but blocks 6-frame ones; an empty jump at +41 blocks the 5-frame reversal.",
   "where": "adv-oki"
  },
  {
   "date": "2026-11-11",
   "what": "Drive Reversal does not KO, even against an opponent with less than 500 health left.",
   "where": "drive"
  },
  {
   "date": "2026-11-11",
   "what": "Meaty count: Akuma forward throw (KD +28), forward dash (19 frames), Crouch MK buffered one frame before the dash ended came out with no idle frame and was −4 on block, so it hit on its third active frame (frame 29 = N + 1). The opponent can be hit from frame N + 1 and not before.",
   "where": "adv-oki"
  },
  {
   "date": "2026-12-01",
   "what": "Zangief_bolado lesson: a jab canceled into Drive Rush still gives the Drive Rush when the jab whiffs, spending 3 bars; with 5MP the Drive Rush cancel only comes out if the move connects. Tested by the hub's author.",
   "where": "footsies"
  },
  {
   "date": "2026-12-01",
   "what": "Zangief_bolado lesson: walking forward under a crossing jump and inputting the Hadoken motion backward gives a side-corrected Shoryuken anti-air. Tested by the hub's author.",
   "where": "footsies"
  },
  {
   "date": "2026-12-01",
   "what": "Zangief_bolado lesson: Akuma's 5MK reaches farther than his 2MK (FAT's range column says the opposite; flagged on Akuma's 5MK). Tested by the hub's author.",
   "where": "footsies"
  },
  {
   "date": "2026-12-01",
   "what": "Zangief_bolado lesson: Akuma walks fast enough to walk into the opponent's space once they stop pressing buttons. Tested by the hub's author.",
   "where": "footsies"
  },
  {
   "date": "2026-12-01",
   "what": "Zangief_bolado lesson: even with the faster Parry Drive Rush input there is a small twitch before the dash that trained players can react to. Tested by the hub's author.",
   "where": "footsies"
  },
  {
   "date": "2026-12-01",
   "what": "Zangief_bolado lesson: M. Bison's 5MK has much more reach than Ken's moves (FAT's range column shows about the same reach as Ken's 5MK; flagged on Bison's 5MK). Tested by the hub's author.",
   "where": "footsies"
  }
 ],
 "flags": {
  "dee-jay": {
   "Threebeat Combo 2": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −8, on hit +3). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −8, no hit +3). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "OD Jus Cool > Waning Moon": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11, as \"OD Waning Moon\") confirms the values shown (on block −2, on hit +7). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026, como \"OD Waning Moon\") confirma os valores mostrados (no block −2, no hit +7). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Jus Cool > Waning Moon": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block +1 → +2.",
     "pt": "Patch de 17/12/2026 (Capcom): no block +1 → +2."
    }
   }
  },
  "guile": {
   "Crouch MK": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −5, on hit +4). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −5, no hit +4). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Knee Bazooka": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 4 (FAT had 5).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 4 (o FAT tinha 5)."
    }
   },
   "LP Sonic Blade": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): active 45 → 65.",
     "pt": "Patch de 17/12/2026 (Capcom): active 45 → 65."
    }
   }
  },
  "ingrid": {
   "Sun Veil": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −3). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −3). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "OD Sun Veil": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −3). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −3). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Crouch MK": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit +1 → +2.",
     "pt": "Patch de 17/12/2026 (Capcom): no hit +1 → +2."
    }
   },
   "MP Sun Flare": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): active 6 → 8; recovery 21 → 19.",
     "pt": "Patch de 17/12/2026 (Capcom): active 6 → 8; recovery 21 → 19."
    }
   },
   "Sun Flare (lvl 1)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): active 6 → 8; recovery 21 → 19.",
     "pt": "Patch de 17/12/2026 (Capcom): active 6 → 8; recovery 21 → 19."
    }
   },
   "OD Sun Rise": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer knockdown and more pushback, so the real advantage is above +40.",
     "pt": "Patch de 17/12/2026 (Capcom): knockdown mais longo e mais distância, então a vantagem real passa de +40."
    }
   },
   "Glowing Touch 2": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer blowback, so the real advantage is above +44.",
     "pt": "Patch de 17/12/2026 (Capcom): voo mais longo, então a vantagem real passa de +44."
    }
   }
  },
  "jamie": {
   "LK Arrow Kick": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −45 (FAT had −44).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −45 (o FAT tinha −44)."
    }
   },
   "OD Arrow Kick": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 53 (FAT had 51).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 53 (o FAT tinha 51)."
    }
   },
   "OD Freeflow Kicks 2": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 14 (FAT had 16).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 14 (o FAT tinha 16)."
    }
   },
   "OD Freeflow Kicks 3": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 18 (FAT had 19).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 18 (o FAT tinha 19)."
    }
   },
   "Jump HK": {
    "status": "derived",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): active 3(5)4 → 4(4)4. Capcom says the first hit went from 3 to 4 active frames; the gap to the second hit (5 to 4) is the hub's reading.",
     "pt": "Patch de 17/12/2026 (Capcom): active 3(5)4 → 4(4)4. A Capcom diz que o primeiro hit passou de 3 para 4 frames ativos; o intervalo até o segundo hit (de 5 para 4) é leitura do hub."
    }
   },
   "Intoxicated Assault 2": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block −11 → −10.",
     "pt": "Patch de 17/12/2026 (Capcom): no block −11 → −10."
    }
   }
  },
  "juri": {
   "Stand LK": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −3, on hit +2). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −3, no hit +2). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Kaisen Dankai Raku": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −31 (FAT had −36).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −31 (o FAT tinha −36)."
    }
   },
   "Death Crest 1": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 12 (FAT had 16); recovery 19 (FAT had 20).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 12 (o FAT tinha 16); recovery 19 (o FAT tinha 20)."
    }
   },
   "Kaisen Dankai Raku (Critical Art)": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −31 (was −36). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −31 (era −36). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "Go Ohsatsu": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer knockdown, so the real advantage is above +27.",
     "pt": "Patch de 17/12/2026 (Capcom): knockdown mais longo, então a vantagem real passa de +27."
    }
   },
   "Go Ohsatsu (stock)": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer knockdown, so the real advantage is above +37.",
     "pt": "Patch de 17/12/2026 (Capcom): knockdown mais longo, então a vantagem real passa de +37."
    }
   },
   "OD Go Ohsatsu": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer knockdown, so the real advantage is above +32.",
     "pt": "Patch de 17/12/2026 (Capcom): knockdown mais longo, então a vantagem real passa de +32."
    }
   }
  },
  "ken": {
   "Chin Buster 2nd": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11, as \"Chin Buster\") confirms the values shown (on block −14). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026, como \"Chin Buster\") confirma os valores mostrados (no block −14). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Stand HK": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block −5 → −4.",
     "pt": "Patch de 17/12/2026 (Capcom): no block −5 → −4."
    }
   },
   "Forward Step Kick": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit +1 → +2.",
     "pt": "Patch de 17/12/2026 (Capcom): no hit +1 → +2."
    }
   },
   "OD Tatsumaki Senpukyaku": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): cancels none → su2 su3; scaling none → 30% Start / Combo (2 hits). Also: longer ground bound, so the real advantage is above +28.",
     "pt": "Patch de 17/12/2026 (Capcom): cancels nenhum → su2 su3; scaling nenhum → 30% Start / Combo (2 hits). Além disso: ground bound mais longo, então a vantagem real passa de +28."
    }
   }
  },
  "kimberly": {
   "MP Vagabond Edge": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −12). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −12). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "HP Vagabond Edge": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −12). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −12). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "OD Vagabond Edge": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −12). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −12). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Arc Step > Bushin Hojin Kick": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11, as \"Bushin Hojin Kick\") confirms the values shown (on block −8). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026, como \"Bushin Hojin Kick\") confirma os valores mostrados (no block −8). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "OD Arc Step > Bushin Hojin Kick": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11, as \"OD Bushin Hojin Kick\") confirms the values shown (on block −8). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026, como \"OD Bushin Hojin Kick\") confirma os valores mostrados (no block −8). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Bushin Beats (0 stock)": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11, as \"SA1 Bushin Beats\") confirms the values shown (on block −25). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026, como \"SA1 Bushin Beats\") confirma os valores mostrados (no block −25). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Bushin Beats (1 stock)": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11, as \"Bushin Thunderous Beats\", input 236236 hold K) confirms the values shown (startup 10, recovery 40, on block −25, damage 2200). FAT's blockstun figure gives −39 by the formula; the hub doesn't display blockstun.",
     "pt": "A página da Capcom (salva em 11/11/2026, como \"Bushin Thunderous Beats\", comando 236236 segurando K) confirma os valores mostrados (startup 10, recovery 40, no block −25, dano 2200). O blockstun do FAT dá −39 pela conta; o hub não mostra o blockstun."
    }
   },
   "Bushin Hellchain 2": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 10 (FAT had 15); active frames 2 (FAT had 3); recovery 25 (FAT had 24); on block −10 (FAT had −12).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 10 (o FAT tinha 15); frames ativos 2 (o FAT tinha 3); recovery 25 (o FAT tinha 24); no block −10 (o FAT tinha −12)."
    }
   },
   "Aerial Bushin Senpukyaku": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on hit 5(8) / KD +38(42) (was 4(8) / KD +38(42)); on block 1(4) (was −1(4)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no hit 5(8) / KD +38(42) (era 4(8) / KD +38(42)); no block 1(4) (era −1(4)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "OD Aerial Bushin Senpukyaku": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on hit 5(8) / KD +46(51) (was 4(8) / KD +46(51)); on block 1(4) (was −1(4)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no hit 5(8) / KD +46(51) (era 4(8) / KD +46(51)); no block 1(4) (era −1(4)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "Bushin Scramble": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −25(−20) (was −26(−20)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −25(−20) (era −26(−20)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "Sprint > Arc Step": {
    "status": "check",
    "detail": {
     "en": "Capcom counts this startup differently (from the follow-up itself, or as several separate hits), so the numbers were not compared one to one and the table keeps FAT's value.",
     "pt": "A Capcom conta esse startup de outro jeito (a partir da própria continuação, ou como vários hits separados), então os números não foram comparados um a um e a tabela mantém o valor do FAT."
    }
   },
   "OD Sprint > Arc Step": {
    "status": "check",
    "detail": {
     "en": "Capcom counts this startup differently (from the follow-up itself, or as several separate hits), so the numbers were not compared one to one and the table keeps FAT's value.",
     "pt": "A Capcom conta esse startup de outro jeito (a partir da própria continuação, ou como vários hits separados), então os números não foram comparados um a um e a tabela mantém o valor do FAT."
    }
   },
   "Stand HK": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block +2 → +3.",
     "pt": "Patch de 17/12/2026 (Capcom): no block +2 → +3."
    }
   },
   "Hisen Kick": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block −3 → −2; invincibility none → Feet are projectile invincible on frames 18-29.",
     "pt": "Patch de 17/12/2026 (Capcom): no block −3 → −2; invencibilidade nenhum → Feet are projectile invincible on frames 18-29."
    }
   }
  },
  "lily": {
   "Desert Storm Final": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11, as \"Desert Storm (3)\") confirms the values shown (startup 20, recovery 39, on block −23, damage 800). FAT's blockstun figure gives −25 by the formula; the hub doesn't display blockstun.",
     "pt": "A página da Capcom (salva em 11/11/2026, como \"Desert Storm (3)\") confirma os valores mostrados (startup 20, recovery 39, no block −23, dano 800). O blockstun do FAT dá −25 pela conta; o hub não mostra o blockstun."
    }
   },
   "Stand LK": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown: startup 4, on hit +5, on block −1. The official page read on 2026-10-02 had disagreed with FAT on the on-hit value.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados: startup 4, no hit +5, no block −1. A página oficial lida em 02/10/2026 tinha divergido do FAT no valor no hit."
    }
   },
   "Crouch MP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): startup 8 → 7; on block −3 → −2.",
     "pt": "Patch de 17/12/2026 (Capcom): startup 8 → 7; no block −3 → −2."
    }
   },
   "Horn Breaker": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 18 → 18(20).",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 18 → 18(20)."
    }
   }
  },
  "luke": {
   "Stand LK": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −2, on hit +3). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −2, no hit +3). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Rawhide": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −3, on hit +2). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −3, no hit +2). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Outlaw Kick": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −3, on hit +4). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −3, no hit +4). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "LP Sand Blast": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 5 (FAT had 6).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 5 (o FAT tinha 6)."
    }
   },
   "OD Flash Knuckle": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 1 (FAT had 3).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 1 (o FAT tinha 3)."
    }
   },
   "Avenger > Impaler": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 1 (was 8). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 1 (era 8). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "OD Avenger > Impaler": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 1 (was 8). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 1 (era 8). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "OD Rising Uppercut": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): the second hit now sends an airborne opponent farther and for a different time.",
     "pt": "Patch de 17/12/2026 (Capcom): o segundo hit agora joga o oponente aéreo mais longe e por outro tempo."
    }
   },
   "Slam Dunk": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): now a hard knockdown, farther away.",
     "pt": "Patch de 17/12/2026 (Capcom): agora é hard knockdown, mais longe."
    }
   }
  },
  "ryu": {
   "Stand HK": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block +1 → +3. Before that: Capcom's page (saved 2026-11-11) confirms the values shown (on block +1, on hit +9). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "Patch de 17/12/2026 (Capcom): no block +1 → +3. Antes disso: A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block +1, no hit +9). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "Crouch HP": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 22 (FAT had 21).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 22 (o FAT tinha 21)."
    }
   },
   "LK High Blade Kick": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block −11). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block −11). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "OD High Blade Kick": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) lists −18 on block, the same as FAT; dood.gg's −11 is the outlier.",
     "pt": "A página da Capcom (salva em 11/11/2026) lista −18 no block, igual ao FAT; o −11 do dood.gg é o valor fora."
    }
   },
   "Short Uppercut": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 26 (FAT had 25).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 26 (o FAT tinha 25)."
    }
   },
   "HP Shoryuken": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −36 (FAT had −39).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −36 (o FAT tinha −39)."
    }
   },
   "OD Hashogeki": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling Combo (2 hits) → 30% Start / Combo (2 hits). Before that: Value from Capcom's official page (saved 2026-11-11): active frames 5 (FAT had 6).",
     "pt": "Patch de 17/12/2026 (Capcom): scaling Combo (2 hits) → 30% Start / Combo (2 hits). Antes disso: Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 5 (o FAT tinha 6)."
    }
   },
   "Shin Shoryuken": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −52(−54) (was −50(−54)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −52(−54) (era −50(−54)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "Shin Shoryuken (Critical Art)": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −52(−54) (was −50(−54)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −52(−54) (era −50(−54)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "Stand HP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 18 → 18(19); on block −2 → −3.",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 18 → 18(19); no block −2 → −3."
    }
   },
   "High Double Strike": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block -8(-18) → +3.",
     "pt": "Patch de 17/12/2026 (Capcom): no block -8(-18) → +3."
    }
   },
   "LP Hashogeki": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → 30% Start.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → 30% Start."
    }
   },
   "OD Denjin Charge Hashogeki": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → 30% Start.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → 30% Start."
    }
   },
   "OD Hashogeki (Denjin Charge)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → Starter scaling 30%.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → Starter scaling 30%."
    }
   }
  },
  "sagat": {
   "High Step Kick": {
    "status": "official",
    "detail": {
     "en": "Capcom's page (saved 2026-11-11) confirms the values shown (on block +4, on hit +7). The inconsistency was only in FAT's stun value, which the hub doesn't display.",
     "pt": "A página da Capcom (salva em 11/11/2026) confirma os valores mostrados (no block +4, no hit +7). A inconsistência estava só no valor de stun do FAT, que o hub não mostra."
    }
   },
   "OD Tiger Knee Crush": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): up close it is now a hard knockdown.",
     "pt": "Patch de 17/12/2026 (Capcom): de perto agora é hard knockdown."
    }
   }
  },
  "arjun": {
   "(best reversal)": {
    "status": "official",
    "detail": {
     "en": "FAT has no best reversal for Arjun; the hub lists Howling Destruction (SA1). Capcom's page (saved 2026-11-11) confirms it: startup 8, invincible to strikes and throws on frames 1–8. Instant Oblivion (SA2, startup 9) is fully invincible on frames 1–12; none of his special moves, OD included, is fully invincible.",
     "pt": "O FAT não traz melhor reversal para o Arjun; o hub lista o Howling Destruction (SA1). A página da Capcom (salva em 11/11/2026) confirma: startup 8, invencível a golpes e agarrões nos frames 1–8. O Instant Oblivion (SA2, startup 9) é totalmente invencível nos frames 1–12; nenhum especial dele, nem os OD, tem invencibilidade completa."
    }
   },
   "Justice Beyond": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 11 (FAT had 15).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 11 (o FAT tinha 15)."
    }
   },
   "LP Arm of Justice": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → 20% Start.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → 20% Start."
    }
   },
   "MP Arm of Justice": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → 20% Start.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → 20% Start."
    }
   },
   "Breathing Ring": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): active 37 → 42.",
     "pt": "Patch de 17/12/2026 (Capcom): active 37 → 42."
    }
   },
   "OD Breathing Ring": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): startup 17 → 15. Also: active frames went up by 5 per the notes, but the table's 74 adds up two hits, so the new total isn't filled in.",
     "pt": "Patch de 17/12/2026 (Capcom): startup 17 → 15. Além disso: os frames ativos subiram 5 segundo as notas, mas o 74 da tabela soma dois hits, então o novo total não foi preenchido."
    }
   },
   "Indomitable Defense": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): damage 1500 rec → 1000 rec.",
     "pt": "Patch de 17/12/2026 (Capcom): dano 1500 rec → 1000 rec."
    }
   }
  },
  "akuma": {
   "OD Gou Shoryuken": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −39 (FAT had −41).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −39 (o FAT tinha −41)."
    }
   },
   "Shun Goku Satsu": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 22 (FAT had 21).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 22 (o FAT tinha 21)."
    }
   },
   "Demon Raid > Demon Low Slash": {
    "status": "check",
    "detail": {
     "en": "Capcom counts this startup differently (from the follow-up itself, or as several separate hits), so the numbers were not compared one to one and the table keeps FAT's value.",
     "pt": "A Capcom conta esse startup de outro jeito (a partir da própria continuação, ou como vários hits separados), então os números não foram comparados um a um e a tabela mantém o valor do FAT."
    }
   },
   "Stand MK": {
    "status": "conflict",
    "detail": {
     "en": "Range: tested in Training Mode by the hub's author (2026-12-01), 5MK reaches farther than 2MK, as Zangief_bolado's lesson says. FAT's range column says the opposite (5MK 1.23, 2MK 1.473). The table keeps FAT's numbers.",
     "pt": "Alcance: no teste do autor do hub no Modo Treino (01/12/2026), o 5MK alcança mais que o 2MK, como diz a aula do Zangief_bolado. A coluna de alcance do FAT diz o contrário (5MK 1,23, 2MK 1,473). A tabela mantém os números do FAT."
    }
   }
  },
  "alex": {
   "Sweep Combination 1": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 43 (FAT had 30).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 43 (o FAT tinha 30)."
    }
   },
   "Sweep Combination 2": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 46 (FAT had 33).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 46 (o FAT tinha 33)."
    }
   },
   "Stand HK (hold)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block +2 → +3.",
     "pt": "Patch de 17/12/2026 (Capcom): no block +2 → +3."
    }
   }
  },
  "blanka": {
   "Jump HP": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 1 (FAT had 4).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 1 (o FAT tinha 4)."
    }
   },
   "LK Vertical Rolling Attack": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 20 (FAT had 19).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 20 (o FAT tinha 19)."
    }
   },
   "MK Vertical Rolling Attack": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 20 (FAT had 19).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 20 (o FAT tinha 19)."
    }
   },
   "HK Vertical Rolling Attack": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 20 (FAT had 19).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 20 (o FAT tinha 19)."
    }
   },
   "HP Rolling Attack": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 26 (was 2+23). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 26 (era 2+23). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "LK Backstep Rolling Attack": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on hit 9(14) (was 8(14)); on block 3(8) (was 2(8)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no hit 9(14) (era 8(14)); no block 3(8) (era 2(8)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "MK Backstep Rolling Attack": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on hit 8(14) (was 7(14)); on block 2(8) (was 1(8)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no hit 8(14) (era 7(14)); no block 2(8) (era 1(8)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "HK Backstep Rolling Attack": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on hit 8(13) (was 7(13)); on block 4(9) (was 3(9)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no hit 8(13) (era 7(13)); no block 4(9) (era 3(9)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "OD Electric Thunder": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → 30% Start / Combo (2 hits).",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → 30% Start / Combo (2 hits)."
    }
   },
   "OD Electric Thunder (Lightning Beast)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → Starter scaling 30% Combo scaling 20%.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → Starter scaling 30% Combo scaling 20%."
    }
   },
   "Aerial Rolling Attack (air)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → 20% Start.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → 20% Start."
    }
   },
   "LP Aerial Rolling Attack (Lightning Beast)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling Starter scaling 10% Immediate scaling 10% → Starter scaling 20% Immediate scaling 10%.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling Starter scaling 10% Immediate scaling 10% → Starter scaling 20% Immediate scaling 10%."
    }
   },
   "MP Aerial Rolling Attack (Lightning Beast)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling Starter scaling 10% Immediate scaling 10% → Starter scaling 20% Immediate scaling 10%.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling Starter scaling 10% Immediate scaling 10% → Starter scaling 20% Immediate scaling 10%."
    }
   },
   "HP Aerial Rolling Attack (Lightning Beast)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling Starter scaling 10% Immediate scaling 10% → Starter scaling 20% Immediate scaling 10%.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling Starter scaling 10% Immediate scaling 10% → Starter scaling 20% Immediate scaling 10%."
    }
   },
   "OD Aerial Rolling Attack (air)": {
    "status": "derived",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 15 → 15(19); on block -3(3) → -7(-1). On block is the old value minus the 4 frames of recovery Capcom added; its page doesn't list that number.",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 15 → 15(19); no block -3(3) → -7(-1). O valor no block é o antigo menos os 4 frames de recovery que a Capcom acrescentou; a página dela não traz esse número."
    }
   }
  },
  "chun-li": {
   "Jump HK": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 7 (FAT had 5).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 7 (o FAT tinha 5)."
    }
   },
   "Neutral Jump HK": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 5 (FAT had 7).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 5 (o FAT tinha 7)."
    }
   },
   "Soaring Eagle Punches": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 6 (FAT had 16).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 6 (o FAT tinha 16)."
    }
   },
   "Lightning Kick Barrage": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 11 (FAT had 10).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 11 (o FAT tinha 10)."
    }
   },
   "Hakkei": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block −1 → +1.",
     "pt": "Patch de 17/12/2026 (Capcom): no block −1 → +1."
    }
   },
   "Aerial Kikosho": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling 30% Minimum → 30% Start / Combo (2 hits) / 30% Minimum. Also: 2 frames were added on block after the last hit, and the new number isn't published.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling 30% Minimum → 30% Start / Combo (2 hits) / 30% Minimum. Além disso: 2 frames foram acrescentados no block depois do último hit, e o novo número não foi publicado."
    }
   }
  },
  "dhalsim": {
   "MP Yoga Flame": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 16 (FAT had 15).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 16 (o FAT tinha 15)."
    }
   },
   "HK Yoga Blast": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer knockdown, so the real advantage is above +47. Before that: Value from Capcom's official page (saved 2026-11-11): on block −3 (FAT had −1).",
     "pt": "Patch de 17/12/2026 (Capcom): knockdown mais longo, então a vantagem real passa de +47. Antes disso: Valor da página oficial da Capcom (salva em 11/11/2026): no block −3 (o FAT tinha −1)."
    }
   },
   "Drive Reversal: Yoga Illusion": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit KD +24 → KD +23.",
     "pt": "Patch de 17/12/2026 (Capcom): no hit KD +24 → KD +23."
    }
   }
  },
  "jp": {
   "LK Torbalan": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 22 (FAT had 14).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 22 (o FAT tinha 14)."
    }
   },
   "MK Torbalan": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 26 (FAT had 14).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 26 (o FAT tinha 14)."
    }
   },
   "HK Torbalan": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 26 (FAT had 14).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 26 (o FAT tinha 14)."
    }
   },
   "OD Torbalan": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 22 (FAT had 14).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 22 (o FAT tinha 14)."
    }
   },
   "Lovushka": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 29 (FAT had 1).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 29 (o FAT tinha 1)."
    }
   },
   "Jump LK": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling none → 20% Start.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling nenhum → 20% Start."
    }
   },
   "OD Embrace": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit HKD +18 → HKD +46.",
     "pt": "Patch de 17/12/2026 (Capcom): no hit HKD +18 → HKD +46."
    }
   }
  },
  "marisa": {
   "MP Dimachaerus": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 5 (FAT had 4).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 5 (o FAT tinha 4)."
    }
   },
   "Crouch HK (hold)": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): now a hard knockdown on a grounded opponent.",
     "pt": "Patch de 17/12/2026 (Capcom): agora é hard knockdown em oponente no chão."
    }
   }
  },
  "mai": {
   "Kagerou no Mai": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 51 (FAT had 59).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 51 (o FAT tinha 59)."
    }
   },
   "Midare Kachousen": {
    "status": "check",
    "detail": {
     "en": "Capcom counts this startup differently (from the follow-up itself, or as several separate hits), so the numbers were not compared one to one and the table keeps FAT's value.",
     "pt": "A Capcom conta esse startup de outro jeito (a partir da própria continuação, ou como vários hits separados), então os números não foram comparados um a um e a tabela mantém o valor do FAT."
    }
   },
   "Crouch MP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 15(17) → 16(17); on hit +5 → +4.",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 15(17) → 16(17); no hit +5 → +4."
    }
   },
   "Yume Zakura": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit KD +20 → KD +22.",
     "pt": "Patch de 17/12/2026 (Capcom): no hit KD +20 → KD +22."
    }
   }
  },
  "rashid": {
   "OD Spinning Mixer": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −42 (FAT had −53).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −42 (o FAT tinha −53)."
    }
   },
   "HP Spinning Mixer": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): invincibility Invincible to airborne strikes on frames 6-12 Throw invincible on frames 8-10 → Invincible to airborne strikes on frames 5-12 Throw invincible on frames 8-10.",
     "pt": "Patch de 17/12/2026 (Capcom): invencibilidade Invincible to airborne strikes on frames 6-12 Throw invincible on frames 8-10 → Invincible to airborne strikes on frames 5-12 Throw invincible on frames 8-10."
    }
   }
  },
  "terry": {
   "Jump MP": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 6 (FAT had 4).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 6 (o FAT tinha 4)."
    }
   },
   "Jump MK": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): active frames 4 (FAT had 6).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): frames ativos 4 (o FAT tinha 6)."
    }
   },
   "LP Rising Tackle": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −25 (FAT had −23).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −25 (o FAT tinha −23)."
    }
   },
   "Twin Geyser": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 43 → 42.",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 43 → 42."
    }
   }
  },
  "zangief": {
   "Tundra Storm": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): startup 5 (FAT had 6); active frames 51 (FAT had 50).",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): startup 5 (o FAT tinha 6); frames ativos 51 (o FAT tinha 50)."
    }
   },
   "German Suplex": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): startup 5 → 8. Also: throw range went up, and the new range isn't published.",
     "pt": "Patch de 17/12/2026 (Capcom): startup 5 → 8. Além disso: o alcance do throw aumentou, e o novo alcance não foi publicado."
    }
   },
   "Brain Buster": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): startup 5 → 8. Also: throw range went up, and the new range isn't published.",
     "pt": "Patch de 17/12/2026 (Capcom): startup 5 → 8. Além disso: o alcance do throw aumentou, e o novo alcance não foi publicado."
    }
   },
   "Siberian Express (near)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 41 → 55.",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 41 → 55."
    }
   },
   "OD Siberian Express (near)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 44 → 55.",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 44 → 55."
    }
   },
   "Siberian Express (far)": {
    "status": "conflict",
    "detail": {
     "en": "Recovery: Capcom's change list of 2026-12-17 gives 55 on a miss for the close and far versions, but its frame data page, read on 2026-12-23, still shows 40 for the far one. The table keeps 40.",
     "pt": "Recovery: a lista de mudanças da Capcom de 17/12/2026 dá 55 quando erra, nas versões de perto e de longe, mas a página de frame data dela, lida em 23/12/2026, ainda mostra 40 na de longe. A tabela mantém 40."
    }
   },
   "OD Siberian Express (far)": {
    "status": "conflict",
    "detail": {
     "en": "Recovery: Capcom's change list of 2026-12-17 gives 55 on a miss for the close and far versions, but its frame data page, read on 2026-12-23, still shows 40 for the far one. The table keeps 40.",
     "pt": "Recovery: a lista de mudanças da Capcom de 17/12/2026 dá 55 quando erra, nas versões de perto e de longe, mas a página de frame data dela, lida em 23/12/2026, ainda mostra 40 na de longe. A tabela mantém 40."
    }
   }
  },
  "e-honda": {
   "OD Sumo Headbutt": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): recovery 20(37) (was 30(37)). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): recovery 20(37) (era 30(37)). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "Crouch MP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit +3 → +5; recovery 16 → 16(14).",
     "pt": "Patch de 17/12/2026 (Capcom): no hit +3 → +5; recovery 16 → 16(14)."
    }
   },
   "Crouch HP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): startup 11 → 10; active 4 → 5; recovery 17(19) → 16(18).",
     "pt": "Patch de 17/12/2026 (Capcom): startup 11 → 10; active 4 → 5; recovery 17(19) → 16(18)."
    }
   },
   "LP Hundred Hand Slap": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling Combo (2 hits) → 20% Start / Combo (2 hits).",
     "pt": "Patch de 17/12/2026 (Capcom): scaling Combo (2 hits) → 20% Start / Combo (2 hits)."
    }
   },
   "LP Hundred Hand Slap (Sumo Spirit)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): scaling Combo scaling 20% → Starter scaling 20% Combo scaling 20%.",
     "pt": "Patch de 17/12/2026 (Capcom): scaling Combo scaling 20% → Starter scaling 20% Combo scaling 20%."
    }
   }
  },
  "yasmine": {
   "Pamumukadkad ng Sampaguita (Critical Art)": {
    "status": "official",
    "detail": {
     "en": "Value from Capcom's official page (saved 2026-11-11): on block −45 (was −48). Where the cell lists versions, the alternates in parentheses are still FAT's.",
     "pt": "Valor da página oficial da Capcom (salva em 11/11/2026): no block −45 (era −48). Onde a célula lista versões, as alternativas entre parênteses continuam sendo do FAT."
    }
   },
   "Stand HP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): damage 800 (200x2*400) → 900 (300x3).",
     "pt": "Patch de 17/12/2026 (Capcom): dano 800 (200x2*400) → 900 (300x3)."
    }
   },
   "Kumbinasyong Pampabagsak": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): cancels none → sp su; scaling none → Combo (2 hits). Also: knockdown changed (farther, shorter flight).",
     "pt": "Patch de 17/12/2026 (Capcom): cancels nenhum → sp su; scaling nenhum → Combo (2 hits). Além disso: knockdown mudou (mais longe, voo mais curto)."
    }
   },
   "OD Alon (Bayani Mode)": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block −1 → +1.",
     "pt": "Patch de 17/12/2026 (Capcom): no block −1 → +1."
    }
   },
   "OD Talim ng Hangin": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): startup 20 → 17.",
     "pt": "Patch de 17/12/2026 (Capcom): startup 20 → 17."
    }
   },
   "Linya ng Liwanag": {
    "status": "derived",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): startup 22(30) → 20(28). Tapped version; holding the kicks keeps the old 22(30). The second hit's frame (28) is counted by the hub. Capcom gives +2 on block for the second hit.",
     "pt": "Patch de 17/12/2026 (Capcom): startup 22(30) → 20(28). Versão com toque; segurar os chutes mantém o antigo 22(30). O frame do segundo hit (28) é conta do hub. A Capcom dá +2 no block para o segundo hit."
    }
   },
   "Tatlong Hiwa": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer blowback, so the real advantage is above +25.",
     "pt": "Patch de 17/12/2026 (Capcom): voo mais longo, então a vantagem real passa de +25."
    }
   },
   "LP Alon (Bayani Mode)": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): knockdown changed (longer flight, shorter time on the ground).",
     "pt": "Patch de 17/12/2026 (Capcom): knockdown mudou (voo mais longo, menos tempo no chão)."
    }
   },
   "MP Alon (Bayani Mode)": {
    "status": "check",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): longer ground bound, so the real advantage is above +42.",
     "pt": "Patch de 17/12/2026 (Capcom): ground bound mais longo, então a vantagem real passa de +42."
    }
   }
  },
  "m-bison": {
   "Somersault Skull Diver": {
    "status": "check",
    "detail": {
     "en": "Capcom lists 29 frames of recovery; FAT lists 10 frames of landing recovery. They measure different things, so the table keeps FAT's value.",
     "pt": "A Capcom lista 29 frames de recovery; o FAT lista 10 frames de recovery na aterrissagem. Eles medem coisas diferentes, então a tabela mantém o valor do FAT."
    }
   },
   "Stand MK": {
    "status": "conflict",
    "detail": {
     "en": "Range: tested in Training Mode by the hub's author (2026-12-01), this 5MK has much more reach than Ken's moves, as Zangief_bolado's lesson says. FAT's range column shows almost the same reach as Ken's 5MK (1.729 against 1.73). The table keeps FAT's numbers.",
     "pt": "Alcance: no teste do autor do hub no Modo Treino (01/12/2026), este 5MK tem muito mais alcance que os golpes do Ken, como diz a aula do Zangief_bolado. A coluna de alcance do FAT mostra quase o mesmo alcance do 5MK do Ken (1,729 contra 1,73). A tabela mantém os números do FAT."
    }
   },
   "Crouch HP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block −9 → −4.",
     "pt": "Patch de 17/12/2026 (Capcom): no block −9 → −4."
    }
   }
  },
  "manon": {
   "Grand Fouetté": {
    "status": "check",
    "detail": {
     "en": "Capcom counts this startup differently (from the follow-up itself, or as several separate hits), so the numbers were not compared one to one and the table keeps FAT's value.",
     "pt": "A Capcom conta esse startup de outro jeito (a partir da própria continuação, ou como vários hits separados), então os números não foram comparados um a um e a tabela mantém o valor do FAT."
    }
   },
   "HK Dégagé": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit +3 → 3(4); on block −9 → −10.",
     "pt": "Patch de 17/12/2026 (Capcom): no hit +3 → 3(4); no block −9 → −10."
    }
   }
  },
  "c-viper": {
   "Crouch MK": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): recovery 17 → 17(19).",
     "pt": "Patch de 17/12/2026 (Capcom): recovery 17 → 17(19)."
    }
   }
  },
  "ed": {
   "Crouch LP": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on hit +3 → +4.",
     "pt": "Patch de 17/12/2026 (Capcom): no hit +3 → +4."
    }
   }
  },
  "elena": {
   "Trunk Slap 2": {
    "status": "official",
    "detail": {
     "en": "Balance patch of 2026-12-17 (Capcom): on block −11 → −17; recovery 26 → 26(32).",
     "pt": "Patch de 17/12/2026 (Capcom): no block −11 → −17; recovery 26 → 26(32)."
    }
   }
  }
 },
 "capcomRows": {
  "a-k-i": [
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "akuma": [
   "Demon Gou Zanku",
   "Demon Gou Rasen",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "alex": [
   "Heavy Lariat (hold)",
   "Hyper Bomb",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "arjun": [
   "Breathing Shockwave(projectile)",
   "OD Breathing Shockwave(projectile)",
   "Divine Pillar(projectile)",
   "OD Divine Pillar(projectile)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "blanka": [
   "Electric Thunder (Lightning Beast)",
   "OD Electric Thunder (Lightning Beast)",
   "LP Rolling Attack (Lightning Beast)",
   "MP Rolling Attack (Lightning Beast)",
   "HP Rolling Attack (Lightning Beast)",
   "OD Rolling Attack (Lightning Beast)",
   "LK Vertical Rolling Attack (Lightning Beast)",
   "MK Vertical Rolling Attack (Lightning Beast)",
   "HK Vertical Rolling Attack (Lightning Beast)",
   "OD Vertical Rolling Attack (Lightning Beast)",
   "LK Backstep Rolling Attack (Lightning Beast)",
   "MK Backstep Rolling Attack (Lightning Beast)",
   "HK Backstep Rolling Attack (Lightning Beast)",
   "OD Backstep Rolling Attack (Lightning Beast)",
   "LP Aerial Rolling Attack (Lightning Beast)",
   "MP Aerial Rolling Attack (Lightning Beast)",
   "HP Aerial Rolling Attack (Lightning Beast)",
   "OD Aerial Rolling Attack (Lightning Beast)",
   "Blanka-chan Bomb (Activated)",
   "OD Blanka-chan Bomb (Activated)",
   "Rolling Cannon",
   "Shout of Earth (Lightning Beast)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "c-viper": [
   "High Jump (Forward)",
   "High Jump (Neutral)",
   "Feint (Thunder Dash)",
   "Feint (Seismic Hammer)",
   "Forward Dash (Focus Force)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "cammy": [
   "Razor's Edge Slicer",
   "Razor's Edge Slicer (hold)",
   "OD Razor's Edge Slicer",
   "Cannon Strike (hold)",
   "Reverse Edge (hold)",
   "Fatal Leg Twister (hold)",
   "Silent Step (hold)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "chun-li": [
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "dee-jay": [
   "OD Air Slasher (projectile)",
   "Climactic Strike (Marvelous)",
   "Climactic Strike (Headliner)",
   "Encore Beat (Marvelous)",
   "Encore Beat (Headliner)",
   "Sunrise Festival 2 (failed version)",
   "Sunrise Festival 3 (failed version)",
   "Sunrise Festival 4 (failed version)",
   "Sunrise Festival 5 (failed version)",
   "Sunrise Festival 6 (failed version)",
   "Sunrise Festival 7 (failed version)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "dhalsim": [
   "LP Yoga Comet",
   "MP Yoga Comet",
   "HP Yoga Comet",
   "Yoga Float(immediately)",
   "Yoga Float(Forward)",
   "P Yoga Teleport (Forward)",
   "K Yoga Teleport (Forward)",
   "P Aerial Yoga Teleport (Forward)",
   "K Aerial Yoga Teleport (Forward)",
   "Yoga Teleport (Backward)",
   "P Aerial Yoga Teleport (Backward)",
   "K Aerial Yoga Teleport (Backward)",
   "MP Yoga Inferno",
   "HP Yoga Inferno",
   "Yoga Sunburst (lvl 2)",
   "Yoga Sunburst (lvl 3)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "e-honda": [
   "LP Hundred Hand Slap (Sumo Spirit)",
   "MP Hundred Hand Slap (Sumo Spirit)",
   "HP Hundred Hand Slap (Sumo Spirit)",
   "OD Hundred Hand Slap (Sumo Spirit)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "ed": [
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "elena": [
   "Leopard Snap (Boosted)",
   "Harvest Circle (Boosted)",
   "Mallet Smash (Boosted)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "guile": [
   "LP Sonic Cross (perfect timing)",
   "MP Sonic Cross (perfect timing)",
   "HP Sonic Cross (perfect timing)",
   "OD Sonic Cross1",
   "OD Sonic Cross2",
   "Sonic Break(Single shot)",
   "Sonic Break(Variation)",
   "OD Sonic Break",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "ingrid": [
   "Sun Flare (lvl 1)",
   "Solar Burst (lvl 1)",
   "Shining Sun (lvl 2)",
   "Shining Sun (lvl 3)",
   "Order of the Sun (lvl 2)",
   "Order of the Sun (lvl 3)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "jamie": [
   "Bitter Strikes 1",
   "Bitter Strikes 2",
   "Bitter Strikes 3",
   "Full Moon Kick 2",
   "Full Moon Kick 3",
   "Intoxicated Assault 1",
   "Intoxicated Assault 2",
   "Intoxicated Assault 3",
   "Ransui Haze 1",
   "Ransui Haze 2",
   "Ransui Haze(3rd hit / immediate)",
   "Ransui Haze(3rd hit / delayed)",
   "Ransui Haze(3rd hit / longest possible delay)",
   "LP Freeflow Strikes 1 (Drink level 4)",
   "MP Freeflow Strikes 1 (Drink level 4)",
   "HP Freeflow Strikes 1 (Drink level 4)",
   "OD Freeflow Strikes 1 (Drink level 4)",
   "Freeflow Strikes 2 (Drink level 4)",
   "Freeflow Strikes 3 (Drink level 4)",
   "OD Freeflow Strikes 3 (Drink level 4)",
   "LK Luminous Dive Kick",
   "MK Luminous Dive Kick",
   "HK Luminous Dive Kick",
   "OD Luminous Dive Kick",
   "LK Bakkai",
   "MK Bakkai",
   "HK Bakkai",
   "OD Bakkai",
   "Tenshin",
   "OD Tenshin",
   "Swagger Hermit Punch",
   "OD Swagger Hermit Punch",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "jp": [
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "juri": [
   "Stand LP (Chain combo)",
   "Stand LK (Chain combo)",
   "Stand MP (Chain combo)",
   "Stand MK (Chain combo)",
   "Stand HP (Chain combo)",
   "Stand HK (Chain combo)",
   "Crouch LP (Chain combo)",
   "Crouch LK (Chain combo)",
   "Crouch MP (Chain combo)",
   "Crouch MK (Chain combo)",
   "Crouch HP (Chain combo)",
   "Crouch HK (Chain combo)",
   "Jump LP (Chain combo)",
   "Jump LK (Chain combo)",
   "Jump MP (Chain combo)",
   "Jump MK (Chain combo)",
   "Neutral Jump HK (Chain combo)",
   "Jump HK (Chain combo)",
   "Kyosesho (Chain combo)",
   "Senkai Kick (Chain combo)",
   "Renko Kicks (Chain combo)",
   "Korenzan (Chain combo)",
   "Saihasho (Boosted)",
   "Ankensatsu (Boosted)",
   "Go Ohsatsu (Boosted)",
   "OD Shiren-sen",
   "Feng Shui Engine(Rush)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "ken": [
   "Shoryuken (Quick Dash)",
   "Tatsumaki Senpu-kyaku (Quick Dash)",
   "Dragonlash Kick (Quick Dash)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "kimberly": [
   "Step Up",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "lily": [
   "LK Condor Spire (Windclad)",
   "MK Condor Spire (Windclad)",
   "HK Condor Spire (Windclad)",
   "OD L Condor Spire (Windclad)",
   "OD H Condor Spire (Windclad)",
   "LP Tomahawk Buster (Windclad)",
   "MP Tomahawk Buster (Windclad)",
   "HP Tomahawk Buster (Windclad)",
   "OD Tomahawk Buster (Windclad)",
   "Condor Dive (Windclad)",
   "OD Condor Dive (Windclad)",
   "Thunderbird (Windclad)",
   "Soaring Thunderbird (Windclad)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "luke": [
   "OD Chaser",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "m-bison": [
   "LP Psycho Crusher Attack (when Psycho Mine is embedded)",
   "MP Psycho Crusher Attack (when Psycho Mine is embedded)",
   "HP Psycho Crusher Attack (when Psycho Mine is embedded)",
   "OD Psycho Crusher Attack (when Psycho Mine is embedded)",
   "LP Backfist Combo (when Psycho Mine is embedded)",
   "MP Backfist Combo (when Psycho Mine is embedded)",
   "HP Backfist Combo (when Psycho Mine is embedded)",
   "OD Backfist Combo (when Psycho Mine is embedded)",
   "Devil Reverse (when Psycho Mine is embedded)",
   "OD Devil Reverse (when Psycho Mine is embedded)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "manon": [
   "OD Manège Doré(Attack changes according to Medal level)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "marisa": [
   "Scutum(Physical counter version)",
   "OD Scutum(Physical counter version)",
   "Javelin of Marisa(Physical counter version)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "mai": [
   "LP Kachousen (Boosted)",
   "LP Kachousen (hold) (Boosted)",
   "MP Kachousen (Boosted)",
   "MP Kachousen (hold) (Boosted)",
   "HP Kachousen (Boosted)",
   "HP Kachousen (hold) (Boosted)",
   "OD Kachousen (Boosted)",
   "OD Kachousen (hold) (Boosted)",
   "Midare Kachousen (Boosted)",
   "LK Hishou Ryuuenjin (Boosted)",
   "MK Hishou Ryuuenjin (Boosted)",
   "HK Hishou Ryuuenjin (Boosted)",
   "OD Hishou Ryuuenjin (Boosted)",
   "LP Ryuuenbu (Boosted)",
   "MP Ryuuenbu (Boosted)",
   "HP Ryuuenbu (Boosted)",
   "OD Ryuuenbu (Boosted)",
   "LK Hissatsu Shinobi Bachi (Boosted)",
   "MK Hissatsu Shinobi Bachi (Boosted)",
   "HK Hissatsu Shinobi Bachi (Boosted)",
   "OD Hissatsu Shinobi Bachi (Boosted)",
   "Musasabi no Mai (Boosted)",
   "OD Musasabi no Mai (Boosted)",
   "Kagerou no Mai (Boosted)",
   "Chou Hissatsu Shinobi Bachi (Boosted)",
   "Air Chou Hissatsu Shinobi Bachi (Boosted)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "rashid": [
   "Tempest Moon (Air Current Boosted)",
   "LP Spinning Mixer (Air Current Boosted)",
   "MP Spinning Mixer (Air Current Boosted)",
   "HP Spinning Mixer (Air Current Boosted)",
   "OD Spinning Mixer (Air Current Boosted)",
   "LK Eagle Spike (Air Current Boosted)",
   "MK Eagle Spike (Air Current Boosted)",
   "HK Eagle Spike (Air Current Boosted)",
   "OD Eagle Spike (Air Current Boosted)",
   "LK Whirlwind Shot (hold)",
   "LK Whirlwind Shot(Longest possible button hold)",
   "MK Whirlwind Shot (hold)",
   "MK Whirlwind Shot(Longest possible button hold)",
   "HK Whirlwind Shot (hold)",
   "HK Whirlwind Shot(Longest possible button hold)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "ryu": [
   "Hadoken (Denjin Charge)",
   "OD Hadoken (Denjin Charge)",
   "Hashogeki (Denjin Charge)",
   "OD Hashogeki (Denjin Charge)",
   "Shinku Hadoken (Denjin Charge)",
   "Shin Hashogeki (lvl 2)",
   "Shin Hashogeki (lvl 3)",
   "Shin Hashogeki (lvl 1) (Denjin Charge)",
   "Shin Hashogeki (lvl 2) (Denjin Charge)",
   "Shin Hashogeki (lvl 3) (Denjin Charge)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "sagat": [
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "terry": [
   "Triple Geyser (Dud)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "yasmine": [
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ],
  "zangief": [
   "Stand LP (rapid cancel version)",
   "Crouch LP (rapid cancel version)",
   "Crouch LK (rapid cancel version)",
   "Cyclone Lariat(immediately)",
   "Cyclone Lariat(Movement)",
   "Perfect Parry (strike)",
   "Perfect Parry (projectile)",
   "Parry Drive Rush",
   "Cancel Drive Rush"
  ]
 }
};
