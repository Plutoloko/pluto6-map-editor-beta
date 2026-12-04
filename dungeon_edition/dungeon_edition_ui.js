(function (global) {
  'use strict';

  const STORAGE_LIBRARY_KEY = 'pluto6_custom_dungeons_v1';
  const STORAGE_QUICKSAVE_KEY = 'pluto6_dungeon_edition_quicksave_v1';

  const SHEET_CATALOG = [
  {
    "key": "_evadungeona",
    "label": "[Piso/Par] $EvaDungeonA",
    "path": "../assets/tilesets/$EvaDungeonA.webp",
    "kind": "main"
  },
  {
    "key": "_evadungeonb",
    "label": "[Piso/Par] $EvaDungeonB",
    "path": "../assets/tilesets/$EvaDungeonB.webp",
    "kind": "main"
  },
  {
    "key": "_in_tun6",
    "label": "[Piso/Par] $In_Tun6",
    "path": "../assets/tilesets/$In_Tun6.webp",
    "kind": "main"
  },
  {
    "key": "arena_d",
    "label": "[Prop] Arena_D",
    "path": "../assets/tilesets/Arena_D.webp",
    "kind": "props"
  },
  {
    "key": "arena_e",
    "label": "[Prop] Arena_E",
    "path": "../assets/tilesets/Arena_E.webp",
    "kind": "props"
  },
  {
    "key": "arena1",
    "label": "[Piso/Par] Arena1",
    "path": "../assets/tilesets/Arena1.webp",
    "kind": "main"
  },
  {
    "key": "arena2",
    "label": "[Piso/Par] Arena2",
    "path": "../assets/tilesets/Arena2.webp",
    "kind": "main"
  },
  {
    "key": "arena3",
    "label": "[Piso/Par] Arena3",
    "path": "../assets/tilesets/Arena3.webp",
    "kind": "main"
  },
  {
    "key": "arena4",
    "label": "[Piso/Par] Arena4",
    "path": "../assets/tilesets/Arena4.webp",
    "kind": "main"
  },
  {
    "key": "bandoa",
    "label": "[Piso/Par] BandoA",
    "path": "../assets/tilesets/BandoA.webp",
    "kind": "main"
  },
  {
    "key": "bandob",
    "label": "[Piso/Par] BandoB",
    "path": "../assets/tilesets/BandoB.webp",
    "kind": "main"
  },
  {
    "key": "bannon",
    "label": "[Piso/Par] Bannon",
    "path": "../assets/tilesets/Bannon.webp",
    "kind": "main"
  },
  {
    "key": "bannon2",
    "label": "[Piso/Par] Bannon2",
    "path": "../assets/tilesets/Bannon2.webp",
    "kind": "main"
  },
  {
    "key": "bannon3",
    "label": "[Piso/Par] Bannon3",
    "path": "../assets/tilesets/Bannon3.webp",
    "kind": "main"
  },
  {
    "key": "bannone",
    "label": "[Piso/Par] BannonE",
    "path": "../assets/tilesets/BannonE.webp",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_arad",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Arad",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Arad.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_auracave",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-AuraCave",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-AuraCave.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_auria",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Auria",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Auria.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_bleak",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Bleak",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Bleak.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_camlon_after_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Camlon_After_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Camlon_After_.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_carmen",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Carmen",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Carmen.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_cleansingwatercave",
    "label": "[Agua] bof1_color / bof1_BreathOfFire-CleansingWaterCave",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-CleansingWaterCave.png",
    "kind": "water"
  },
  {
    "key": "bof1_color_bof1_breathoffire_cortslab",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-CortsLab",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-CortsLab.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_darkdragonfortress",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DarkDragonFortress",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DarkDragonFortress.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_darkdragonport",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DarkDragonPort",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DarkDragonPort.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_desertcave",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DesertCave",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DesertCave.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_dragoncave1",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DragonCave1",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DragonCave1.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_dragoncave2",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DragonCave2",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DragonCave2.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_dragoncave3",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DragonCave3",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DragonCave3.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_dragonpalace1",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DragonPalace1",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DragonPalace1.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_dragonpalace2",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DragonPalace2",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DragonPalace2.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_dragonpalace3",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-DragonPalace3",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-DragonPalace3.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_drogen",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Drogen",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Drogen.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_fairywoods",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-FairyWoods",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-FairyWoods.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_flowerring",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-FlowerRing",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-FlowerRing.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_frogcave",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-FrogCave",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-FrogCave.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_gant",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Gant",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Gant.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_gramor",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Gramor",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Gramor.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_grimfowlforest",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-GrimFowlForest",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-GrimFowlForest.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_gust",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Gust",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Gust.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_island",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Island",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Island.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_karmatower",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-KarmaTower",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-KarmaTower.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_lightanddarkcave",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-LightAndDarkCave",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-LightAndDarkCave.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_mogu_shole1",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Mogu_sHole1",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Mogu_sHole1.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_mogu_shole2",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Mogu_sHole2",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Mogu_sHole2.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_mogu_shole3",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Mogu_sHole3",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Mogu_sHole3.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_mogu_shole4",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Mogu_sHole4",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Mogu_sHole4.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_mogu_shole5",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Mogu_sHole5",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Mogu_sHole5.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_nabal",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Nabal",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Nabal.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_nanai",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Nanai",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Nanai.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_northcave",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-NorthCave",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-NorthCave.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_oldwoman_shome",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-OldWoman_sHome",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-OldWoman_sHome.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_pagoda",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Pagoda",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Pagoda.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_prima",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Prima",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Prima.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_romero_after_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Romero_After_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Romero_After_.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_romero_before_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Romero_Before_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Romero_Before_.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_southcastle",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-SouthCastle",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-SouthCastle.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_southcave",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-SouthCave",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-SouthCave.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_spring_before_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Spring_Before_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Spring_Before_.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_stonerobot",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-StoneRobot",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-StoneRobot.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_tantar_tuntar_after_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Tantar-Tuntar_After_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Tantar-Tuntar_After_.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_tantar_tuntar_before_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Tantar-Tuntar_Before_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Tantar-Tuntar_Before_.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_tunlan",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Tunlan",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Tunlan.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_winlan",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-Winlan",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-Winlan.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_wiseman_shome",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-WiseMan_sHome",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-WiseMan_sHome.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_world_in_gamemap_unmarked_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-World_In-GameMap__Unmarked_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-World_In-GameMap__Unmarked_.png",
    "kind": "main"
  },
  {
    "key": "bof1_color_bof1_breathoffire_world_in_gamemap_",
    "label": "[Piso/Par] bof1_color / bof1_BreathOfFire-World_In-GameMap_",
    "path": "../assets/tilesets/bof1_color/bof1_BreathOfFire-World_In-GameMap_.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_capitan",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-Capitan",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-Capitan.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_cotland",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-CotLand",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-CotLand.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_coursair",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-Coursair",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-Coursair.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_dologany",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-Dologany",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-Dologany.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_dreamworld",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-DreamWorld",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-DreamWorld.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_farmtown",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-FarmTown",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-FarmTown.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_guntz",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-Guntz",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-Guntz.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_hometown",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-Hometown",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-Hometown.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_mtfubi",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-MtFubi",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-MtFubi.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_mtrocko",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-MtRocko",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-MtRocko.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_namanda",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-Namanda",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-Namanda.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_shamanunisons",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-ShamanUnisons",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-ShamanUnisons.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_showcave",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-ShowCave",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-ShowCave.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_tagwoods",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-TagWoods",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-TagWoods.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_thievestomb",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-ThievesTomb",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-ThievesTomb.png",
    "kind": "main"
  },
  {
    "key": "bof2_color_bof2_breathoffireii_uparupacave",
    "label": "[Piso/Par] bof2_color / bof2_BreathOfFireII-UparupaCave",
    "path": "../assets/tilesets/bof2_color/bof2_BreathOfFireII-UparupaCave.png",
    "kind": "main"
  },
  {
    "key": "broken_d",
    "label": "[Prop] Broken_D",
    "path": "../assets/tilesets/Broken_D.webp",
    "kind": "props"
  },
  {
    "key": "captain_c",
    "label": "[Prop] Captain_C",
    "path": "../assets/tilesets/Captain_C.webp",
    "kind": "props"
  },
  {
    "key": "captain_d",
    "label": "[Prop] Captain_D",
    "path": "../assets/tilesets/Captain_D.webp",
    "kind": "props"
  },
  {
    "key": "castle_1",
    "label": "[Piso/Par] Castle_1",
    "path": "../assets/tilesets/Castle_1.webp",
    "kind": "main"
  },
  {
    "key": "cave_b",
    "label": "[Prop] Cave_B",
    "path": "../assets/tilesets/Cave_B.webp",
    "kind": "props"
  },
  {
    "key": "caves_a2",
    "label": "[Piso/Par] Caves_A2",
    "path": "../assets/tilesets/Caves_A2.webp",
    "kind": "main"
  },
  {
    "key": "churchb1",
    "label": "[Piso/Par] ChurchB1",
    "path": "../assets/tilesets/ChurchB1.webp",
    "kind": "main"
  },
  {
    "key": "churchc1",
    "label": "[Piso/Par] ChurchC1",
    "path": "../assets/tilesets/ChurchC1.webp",
    "kind": "main"
  },
  {
    "key": "churchd1",
    "label": "[Piso/Par] ChurchD1",
    "path": "../assets/tilesets/ChurchD1.webp",
    "kind": "main"
  },
  {
    "key": "churche1",
    "label": "[Piso/Par] ChurchE1",
    "path": "../assets/tilesets/ChurchE1.webp",
    "kind": "main"
  },
  {
    "key": "circus_a",
    "label": "[Piso/Par] Circus_A",
    "path": "../assets/tilesets/Circus_A.webp",
    "kind": "main"
  },
  {
    "key": "circus_b",
    "label": "[Prop] Circus_B",
    "path": "../assets/tilesets/Circus_B.webp",
    "kind": "props"
  },
  {
    "key": "circus_c",
    "label": "[Prop] Circus_C",
    "path": "../assets/tilesets/Circus_C.webp",
    "kind": "props"
  },
  {
    "key": "circus_d",
    "label": "[Prop] Circus_D",
    "path": "../assets/tilesets/Circus_D.webp",
    "kind": "props"
  },
  {
    "key": "city_a2",
    "label": "[Piso/Par] City_A2",
    "path": "../assets/tilesets/City_A2.webp",
    "kind": "main"
  },
  {
    "key": "col1_a",
    "label": "[Piso/Par] Col1_A",
    "path": "../assets/tilesets/Col1_A.webp",
    "kind": "main"
  },
  {
    "key": "col1_b",
    "label": "[Prop] Col1_B",
    "path": "../assets/tilesets/Col1_B.webp",
    "kind": "props"
  },
  {
    "key": "cookery",
    "label": "[Piso/Par] Cookery",
    "path": "../assets/tilesets/Cookery.webp",
    "kind": "main"
  },
  {
    "key": "corsair_d",
    "label": "[Prop] Corsair_D",
    "path": "../assets/tilesets/Corsair_D.webp",
    "kind": "props"
  },
  {
    "key": "corsair_e",
    "label": "[Prop] Corsair_E",
    "path": "../assets/tilesets/Corsair_E.webp",
    "kind": "props"
  },
  {
    "key": "darka",
    "label": "[Piso/Par] DarkA",
    "path": "../assets/tilesets/DarkA.webp",
    "kind": "main"
  },
  {
    "key": "darkb",
    "label": "[Piso/Par] DarkB",
    "path": "../assets/tilesets/DarkB.webp",
    "kind": "main"
  },
  {
    "key": "darkc",
    "label": "[Piso/Par] DarkC",
    "path": "../assets/tilesets/DarkC.webp",
    "kind": "main"
  },
  {
    "key": "darkd",
    "label": "[Piso/Par] DarkD",
    "path": "../assets/tilesets/DarkD.webp",
    "kind": "main"
  },
  {
    "key": "darktower",
    "label": "[Piso/Par] DarkTower",
    "path": "../assets/tilesets/DarkTower.webp",
    "kind": "main"
  },
  {
    "key": "darktower2",
    "label": "[Piso/Par] DarkTower2",
    "path": "../assets/tilesets/DarkTower2.webp",
    "kind": "main"
  },
  {
    "key": "deepa2",
    "label": "[Piso/Par] DeepA2",
    "path": "../assets/tilesets/DeepA2.webp",
    "kind": "main"
  },
  {
    "key": "deepa4",
    "label": "[Piso/Par] DeepA4",
    "path": "../assets/tilesets/DeepA4.webp",
    "kind": "main"
  },
  {
    "key": "dungeons_a2",
    "label": "[Piso/Par] Dungeons_A2",
    "path": "../assets/tilesets/Dungeons_A2.webp",
    "kind": "main"
  },
  {
    "key": "evaa",
    "label": "[Piso/Par] EVAA",
    "path": "../assets/tilesets/EVAA.webp",
    "kind": "main"
  },
  {
    "key": "evab",
    "label": "[Piso/Par] EVAB",
    "path": "../assets/tilesets/EVAB.webp",
    "kind": "main"
  },
  {
    "key": "evac",
    "label": "[Piso/Par] EVAC",
    "path": "../assets/tilesets/EVAC.webp",
    "kind": "main"
  },
  {
    "key": "evachurcha",
    "label": "[Piso/Par] EvaCHurchA",
    "path": "../assets/tilesets/EvaCHurchA.webp",
    "kind": "main"
  },
  {
    "key": "evachurchb",
    "label": "[Piso/Par] EVAChurchB",
    "path": "../assets/tilesets/EVAChurchB.webp",
    "kind": "main"
  },
  {
    "key": "evad",
    "label": "[Piso/Par] EVAD",
    "path": "../assets/tilesets/EVAD.webp",
    "kind": "main"
  },
  {
    "key": "extra_a4",
    "label": "[Piso/Par] Extra_A4",
    "path": "../assets/tilesets/Extra_A4.webp",
    "kind": "main"
  },
  {
    "key": "extra_floors",
    "label": "[Piso/Par] Extra_Floors",
    "path": "../assets/tilesets/Extra_Floors.webp",
    "kind": "main"
  },
  {
    "key": "fancye",
    "label": "[Piso/Par] FancyE",
    "path": "../assets/tilesets/FancyE.webp",
    "kind": "main"
  },
  {
    "key": "gateshead_c",
    "label": "[Prop] GatesHead_C",
    "path": "../assets/tilesets/GatesHead_C.webp",
    "kind": "props"
  },
  {
    "key": "gateshead_e",
    "label": "[Prop] GatesHead_E",
    "path": "../assets/tilesets/GatesHead_E.webp",
    "kind": "props"
  },
  {
    "key": "grassa",
    "label": "[Piso/Par] GrassA",
    "path": "../assets/tilesets/GrassA.webp",
    "kind": "main"
  },
  {
    "key": "grassb",
    "label": "[Piso/Par] GrassB",
    "path": "../assets/tilesets/GrassB.webp",
    "kind": "main"
  },
  {
    "key": "grassc",
    "label": "[Piso/Par] GrassC",
    "path": "../assets/tilesets/GrassC.webp",
    "kind": "main"
  },
  {
    "key": "grasse",
    "label": "[Piso/Par] GrassE",
    "path": "../assets/tilesets/GrassE.webp",
    "kind": "main"
  },
  {
    "key": "havenshire_a2",
    "label": "[Piso/Par] Havenshire_A2",
    "path": "../assets/tilesets/Havenshire_A2.webp",
    "kind": "main"
  },
  {
    "key": "havenshire_b",
    "label": "[Prop] Havenshire_B",
    "path": "../assets/tilesets/Havenshire_B.webp",
    "kind": "props"
  },
  {
    "key": "havenshire_c",
    "label": "[Prop] Havenshire_C",
    "path": "../assets/tilesets/Havenshire_C.webp",
    "kind": "props"
  },
  {
    "key": "havenshire_d",
    "label": "[Prop] Havenshire_D",
    "path": "../assets/tilesets/Havenshire_D.webp",
    "kind": "props"
  },
  {
    "key": "havenshire_e",
    "label": "[Prop] Havenshire_E",
    "path": "../assets/tilesets/Havenshire_E.webp",
    "kind": "props"
  },
  {
    "key": "havenshire_e2",
    "label": "[Piso/Par] Havenshire_E2",
    "path": "../assets/tilesets/Havenshire_E2.webp",
    "kind": "main"
  },
  {
    "key": "house_e",
    "label": "[Prop] House_E",
    "path": "../assets/tilesets/House_E.webp",
    "kind": "props"
  },
  {
    "key": "housebottoma",
    "label": "[Piso/Par] HousebottomA",
    "path": "../assets/tilesets/HousebottomA.webp",
    "kind": "main"
  },
  {
    "key": "housetopa",
    "label": "[Piso/Par] HousetopA",
    "path": "../assets/tilesets/HousetopA.webp",
    "kind": "main"
  },
  {
    "key": "housetopb",
    "label": "[Piso/Par] HousetopB",
    "path": "../assets/tilesets/HousetopB.webp",
    "kind": "main"
  },
  {
    "key": "in_tun1",
    "label": "[Piso/Par] In_Tun1",
    "path": "../assets/tilesets/In_Tun1.webp",
    "kind": "main"
  },
  {
    "key": "in_tun2",
    "label": "[Piso/Par] In_Tun2",
    "path": "../assets/tilesets/In_Tun2.webp",
    "kind": "main"
  },
  {
    "key": "in_tun3",
    "label": "[Piso/Par] In_Tun3",
    "path": "../assets/tilesets/In_Tun3.webp",
    "kind": "main"
  },
  {
    "key": "in_tun4",
    "label": "[Piso/Par] In_Tun4",
    "path": "../assets/tilesets/In_Tun4.webp",
    "kind": "main"
  },
  {
    "key": "in_tun5",
    "label": "[Piso/Par] In_Tun5",
    "path": "../assets/tilesets/In_Tun5.webp",
    "kind": "main"
  },
  {
    "key": "in_tun6",
    "label": "[Piso/Par] In_Tun6",
    "path": "../assets/tilesets/In_Tun6.webp",
    "kind": "main"
  },
  {
    "key": "infia",
    "label": "[Piso/Par] InfiA",
    "path": "../assets/tilesets/InfiA.webp",
    "kind": "main"
  },
  {
    "key": "infiaa",
    "label": "[Piso/Par] InfiAA",
    "path": "../assets/tilesets/InfiAA.webp",
    "kind": "main"
  },
  {
    "key": "infib",
    "label": "[Piso/Par] InfiB",
    "path": "../assets/tilesets/InfiB.webp",
    "kind": "main"
  },
  {
    "key": "infibb",
    "label": "[Piso/Par] InfiBB",
    "path": "../assets/tilesets/InfiBB.webp",
    "kind": "main"
  },
  {
    "key": "infic",
    "label": "[Piso/Par] InfiC",
    "path": "../assets/tilesets/InfiC.webp",
    "kind": "main"
  },
  {
    "key": "infid",
    "label": "[Piso/Par] InfiD",
    "path": "../assets/tilesets/InfiD.webp",
    "kind": "main"
  },
  {
    "key": "inmountain_e",
    "label": "[Prop] InMountain_E",
    "path": "../assets/tilesets/InMountain_E.webp",
    "kind": "props"
  },
  {
    "key": "inmountaine",
    "label": "[Piso/Par] InMountainE",
    "path": "../assets/tilesets/InMountainE.webp",
    "kind": "main"
  },
  {
    "key": "inside_bannon",
    "label": "[Piso/Par] Inside_Bannon",
    "path": "../assets/tilesets/Inside_Bannon.webp",
    "kind": "main"
  },
  {
    "key": "mass_a2",
    "label": "[Piso/Par] Mass_A2",
    "path": "../assets/tilesets/Mass_A2.webp",
    "kind": "main"
  },
  {
    "key": "mass_a4_2",
    "label": "[Piso/Par] Mass_A4_2",
    "path": "../assets/tilesets/Mass_A4_2.webp",
    "kind": "main"
  },
  {
    "key": "mass_a4",
    "label": "[Piso/Par] Mass_A4",
    "path": "../assets/tilesets/Mass_A4.webp",
    "kind": "main"
  },
  {
    "key": "mega1",
    "label": "[Piso/Par] Mega1",
    "path": "../assets/tilesets/Mega1.webp",
    "kind": "main"
  },
  {
    "key": "mega2",
    "label": "[Piso/Par] Mega2",
    "path": "../assets/tilesets/Mega2.webp",
    "kind": "main"
  },
  {
    "key": "mountain_e",
    "label": "[Prop] Mountain_E",
    "path": "../assets/tilesets/Mountain_E.webp",
    "kind": "props"
  },
  {
    "key": "mountaina",
    "label": "[Piso/Par] MountainA",
    "path": "../assets/tilesets/MountainA.webp",
    "kind": "main"
  },
  {
    "key": "mountainb",
    "label": "[Piso/Par] MountainB",
    "path": "../assets/tilesets/MountainB.webp",
    "kind": "main"
  },
  {
    "key": "namanda",
    "label": "[Piso/Par] Namanda",
    "path": "../assets/tilesets/Namanda.webp",
    "kind": "main"
  },
  {
    "key": "new_world",
    "label": "[Piso/Par] New_World",
    "path": "../assets/tilesets/New_World.webp",
    "kind": "main"
  },
  {
    "key": "outside_a3",
    "label": "[Piso/Par] Outside_A3",
    "path": "../assets/tilesets/Outside_A3.webp",
    "kind": "main"
  },
  {
    "key": "overworld_a",
    "label": "[Piso/Par] Overworld_A",
    "path": "../assets/tilesets/Overworld_A.webp",
    "kind": "main"
  },
  {
    "key": "overworld_b",
    "label": "[Prop] Overworld_B",
    "path": "../assets/tilesets/Overworld_B.webp",
    "kind": "props"
  },
  {
    "key": "overworld_c",
    "label": "[Prop] Overworld_C",
    "path": "../assets/tilesets/Overworld_C.webp",
    "kind": "props"
  },
  {
    "key": "overworld_d",
    "label": "[Prop] Overworld_D",
    "path": "../assets/tilesets/Overworld_D.webp",
    "kind": "props"
  },
  {
    "key": "water",
    "label": "[Agua] ruins_aquatic / tf_A1_ruins",
    "path": "../assets/tilesets/ruins_aquatic/tf_A1_ruins.png",
    "kind": "water"
  },
  {
    "key": "ruins_aquatic_tf_a2_ruins",
    "label": "[Piso/Par] ruins_aquatic / tf_A2_ruins",
    "path": "../assets/tilesets/ruins_aquatic/tf_A2_ruins.png",
    "kind": "main"
  },
  {
    "key": "ruins_aquatic_tf_a4_ruins",
    "label": "[Piso/Par] ruins_aquatic / tf_A4_ruins",
    "path": "../assets/tilesets/ruins_aquatic/tf_A4_ruins.png",
    "kind": "main"
  },
  {
    "key": "main",
    "label": "[Piso/Par] ruins_aquatic / tf_A5_ruins1",
    "path": "../assets/tilesets/ruins_aquatic/tf_A5_ruins1.png",
    "kind": "main"
  },
  {
    "key": "ruins_aquatic_tf_a5_ruins2",
    "label": "[Piso/Par] ruins_aquatic / tf_A5_ruins2",
    "path": "../assets/tilesets/ruins_aquatic/tf_A5_ruins2.png",
    "kind": "main"
  },
  {
    "key": "ruins_aquatic_tf_a5_ruins3",
    "label": "[Piso/Par] ruins_aquatic / tf_A5_ruins3",
    "path": "../assets/tilesets/ruins_aquatic/tf_A5_ruins3.png",
    "kind": "main"
  },
  {
    "key": "props",
    "label": "[Prop] ruins_aquatic / tf_B_ruins1",
    "path": "../assets/tilesets/ruins_aquatic/tf_B_ruins1.png",
    "kind": "props"
  },
  {
    "key": "ruins_aquatic_tf_b_ruins2",
    "label": "[Prop] ruins_aquatic / tf_B_ruins2",
    "path": "../assets/tilesets/ruins_aquatic/tf_B_ruins2.png",
    "kind": "props"
  },
  {
    "key": "ruins_aquatic_tf_b_ruins3",
    "label": "[Prop] ruins_aquatic / tf_B_ruins3",
    "path": "../assets/tilesets/ruins_aquatic/tf_B_ruins3.png",
    "kind": "props"
  },
  {
    "key": "ryu_tree",
    "label": "[Piso/Par] Ryu_Tree",
    "path": "../assets/tilesets/Ryu_Tree.webp",
    "kind": "main"
  },
  {
    "key": "schoolb",
    "label": "[Piso/Par] SchoolB",
    "path": "../assets/tilesets/SchoolB.webp",
    "kind": "main"
  },
  {
    "key": "schoolc",
    "label": "[Piso/Par] SchoolC",
    "path": "../assets/tilesets/SchoolC.webp",
    "kind": "main"
  },
  {
    "key": "schoold",
    "label": "[Piso/Par] SchoolD",
    "path": "../assets/tilesets/SchoolD.webp",
    "kind": "main"
  },
  {
    "key": "schoold1",
    "label": "[Piso/Par] SchoolD1",
    "path": "../assets/tilesets/SchoolD1.webp",
    "kind": "main"
  },
  {
    "key": "schoole",
    "label": "[Piso/Par] SchoolE",
    "path": "../assets/tilesets/SchoolE.webp",
    "kind": "main"
  },
  {
    "key": "shaman_tower_copy",
    "label": "[Piso/Par] Shaman_Tower - Copy",
    "path": "../assets/tilesets/Shaman_Tower - Copy.webp",
    "kind": "main"
  },
  {
    "key": "shaman_tower",
    "label": "[Piso/Par] Shaman_Tower",
    "path": "../assets/tilesets/Shaman_Tower.webp",
    "kind": "main"
  },
  {
    "key": "shamantower2",
    "label": "[Piso/Par] Shamantower2",
    "path": "../assets/tilesets/Shamantower2.webp",
    "kind": "main"
  },
  {
    "key": "shop1",
    "label": "[Piso/Par] Shop1",
    "path": "../assets/tilesets/Shop1.webp",
    "kind": "main"
  },
  {
    "key": "shop2",
    "label": "[Piso/Par] Shop2",
    "path": "../assets/tilesets/Shop2.webp",
    "kind": "main"
  },
  {
    "key": "shop3",
    "label": "[Piso/Par] Shop3",
    "path": "../assets/tilesets/Shop3.webp",
    "kind": "main"
  },
  {
    "key": "shop4",
    "label": "[Piso/Par] Shop4",
    "path": "../assets/tilesets/Shop4.webp",
    "kind": "main"
  },
  {
    "key": "shop5",
    "label": "[Piso/Par] Shop5",
    "path": "../assets/tilesets/Shop5.webp",
    "kind": "main"
  },
  {
    "key": "sima_a",
    "label": "[Piso/Par] Sima_A",
    "path": "../assets/tilesets/Sima_A.webp",
    "kind": "main"
  },
  {
    "key": "sima_aa",
    "label": "[Piso/Par] Sima_AA",
    "path": "../assets/tilesets/Sima_AA.webp",
    "kind": "main"
  },
  {
    "key": "sima_b",
    "label": "[Prop] Sima_B",
    "path": "../assets/tilesets/Sima_B.webp",
    "kind": "props"
  },
  {
    "key": "sima_bb",
    "label": "[Piso/Par] Sima_BB",
    "path": "../assets/tilesets/Sima_BB.webp",
    "kind": "main"
  },
  {
    "key": "sima_c",
    "label": "[Prop] Sima_C",
    "path": "../assets/tilesets/Sima_C.webp",
    "kind": "props"
  },
  {
    "key": "sima_d",
    "label": "[Prop] Sima_D",
    "path": "../assets/tilesets/Sima_D.webp",
    "kind": "props"
  },
  {
    "key": "sima_dd",
    "label": "[Piso/Par] Sima_DD",
    "path": "../assets/tilesets/Sima_DD.webp",
    "kind": "main"
  },
  {
    "key": "simaff",
    "label": "[Piso/Par] Simaff",
    "path": "../assets/tilesets/Simaff.webp",
    "kind": "main"
  },
  {
    "key": "tag_a",
    "label": "[Piso/Par] Tag_A",
    "path": "../assets/tilesets/Tag_A.webp",
    "kind": "main"
  },
  {
    "key": "tag_b",
    "label": "[Prop] Tag_B",
    "path": "../assets/tilesets/Tag_B.webp",
    "kind": "props"
  },
  {
    "key": "title",
    "label": "[Piso/Par] Title",
    "path": "../assets/tilesets/Title.webp",
    "kind": "main"
  },
  {
    "key": "tomb_in_a",
    "label": "[Piso/Par] Tomb_In_A",
    "path": "../assets/tilesets/Tomb_In_A.webp",
    "kind": "main"
  },
  {
    "key": "tomb_out_a",
    "label": "[Piso/Par] Tomb_Out_A",
    "path": "../assets/tilesets/Tomb_Out_A.webp",
    "kind": "main"
  },
  {
    "key": "tomb_out_b",
    "label": "[Prop] Tomb_Out_B",
    "path": "../assets/tilesets/Tomb_Out_B.webp",
    "kind": "props"
  },
  {
    "key": "top1",
    "label": "[Piso/Par] Top1",
    "path": "../assets/tilesets/Top1.webp",
    "kind": "main"
  },
  {
    "key": "top2",
    "label": "[Piso/Par] Top2",
    "path": "../assets/tilesets/Top2.webp",
    "kind": "main"
  },
  {
    "key": "tree_1",
    "label": "[Piso/Par] Tree_1",
    "path": "../assets/tilesets/Tree_1.webp",
    "kind": "main"
  },
  {
    "key": "tree_2",
    "label": "[Piso/Par] Tree_2",
    "path": "../assets/tilesets/Tree_2.webp",
    "kind": "main"
  },
  {
    "key": "tunlan_a",
    "label": "[Piso/Par] Tunlan_A",
    "path": "../assets/tilesets/Tunlan_A.webp",
    "kind": "main"
  },
  {
    "key": "tunlan_b",
    "label": "[Prop] Tunlan_B",
    "path": "../assets/tilesets/Tunlan_B.webp",
    "kind": "props"
  },
  {
    "key": "tunlan_c",
    "label": "[Prop] Tunlan_C",
    "path": "../assets/tilesets/Tunlan_C.webp",
    "kind": "props"
  },
  {
    "key": "tunlan_d",
    "label": "[Prop] Tunlan_D",
    "path": "../assets/tilesets/Tunlan_D.webp",
    "kind": "props"
  },
  {
    "key": "upgrade",
    "label": "[Piso/Par] Upgrade",
    "path": "../assets/tilesets/Upgrade.webp",
    "kind": "main"
  },
  {
    "key": "vire_l1",
    "label": "[Piso/Par] Vire_L1",
    "path": "../assets/tilesets/Vire_L1.webp",
    "kind": "main"
  },
  {
    "key": "vire_l11",
    "label": "[Piso/Par] Vire_L11",
    "path": "../assets/tilesets/Vire_L11.webp",
    "kind": "main"
  },
  {
    "key": "vire_l111",
    "label": "[Piso/Par] Vire_L111",
    "path": "../assets/tilesets/Vire_L111.webp",
    "kind": "main"
  },
  {
    "key": "vire_l1111",
    "label": "[Piso/Par] Vire_L1111",
    "path": "../assets/tilesets/Vire_L1111.webp",
    "kind": "main"
  },
  {
    "key": "vire_l11111",
    "label": "[Piso/Par] Vire_L11111",
    "path": "../assets/tilesets/Vire_L11111.webp",
    "kind": "main"
  },
  {
    "key": "viree_b",
    "label": "[Prop] Viree_B",
    "path": "../assets/tilesets/Viree_B.webp",
    "kind": "props"
  },
  {
    "key": "viree_base1",
    "label": "[Piso/Par] Viree_Base1",
    "path": "../assets/tilesets/Viree_Base1.webp",
    "kind": "main"
  },
  {
    "key": "viree_c",
    "label": "[Prop] Viree_C",
    "path": "../assets/tilesets/Viree_C.webp",
    "kind": "props"
  },
  {
    "key": "viree_carp",
    "label": "[Piso/Par] Viree_Carp",
    "path": "../assets/tilesets/Viree_Carp.webp",
    "kind": "main"
  },
  {
    "key": "viree_e",
    "label": "[Prop] Viree_E",
    "path": "../assets/tilesets/Viree_E.webp",
    "kind": "props"
  },
  {
    "key": "viree_ll1",
    "label": "[Piso/Par] Viree_LL1",
    "path": "../assets/tilesets/Viree_LL1.webp",
    "kind": "main"
  },
  {
    "key": "viree_ll2",
    "label": "[Piso/Par] Viree_LL2",
    "path": "../assets/tilesets/Viree_LL2.webp",
    "kind": "main"
  },
  {
    "key": "viree_m1_inside1",
    "label": "[Piso/Par] Viree_M1_Inside1",
    "path": "../assets/tilesets/Viree_M1_Inside1.webp",
    "kind": "main"
  },
  {
    "key": "viree_m1_inside2",
    "label": "[Piso/Par] Viree_M1_Inside2",
    "path": "../assets/tilesets/Viree_M1_Inside2.webp",
    "kind": "main"
  },
  {
    "key": "viree_m1",
    "label": "[Piso/Par] Viree_M1",
    "path": "../assets/tilesets/Viree_M1.webp",
    "kind": "main"
  },
  {
    "key": "viree_m11",
    "label": "[Piso/Par] Viree_M11",
    "path": "../assets/tilesets/Viree_M11.webp",
    "kind": "main"
  },
  {
    "key": "viree_m111",
    "label": "[Piso/Par] Viree_M111",
    "path": "../assets/tilesets/Viree_M111.webp",
    "kind": "main"
  },
  {
    "key": "viree_m1111",
    "label": "[Piso/Par] Viree_M1111",
    "path": "../assets/tilesets/Viree_M1111.webp",
    "kind": "main"
  },
  {
    "key": "viree_m11111",
    "label": "[Piso/Par] Viree_M11111",
    "path": "../assets/tilesets/Viree_M11111.webp",
    "kind": "main"
  },
  {
    "key": "viree_machine1",
    "label": "[Piso/Par] Viree_Machine1",
    "path": "../assets/tilesets/Viree_Machine1.webp",
    "kind": "main"
  },
  {
    "key": "viree_machine2",
    "label": "[Piso/Par] Viree_Machine2",
    "path": "../assets/tilesets/Viree_Machine2.webp",
    "kind": "main"
  },
  {
    "key": "viree_nero",
    "label": "[Piso/Par] Viree_Nero",
    "path": "../assets/tilesets/Viree_Nero.webp",
    "kind": "main"
  },
  {
    "key": "viree_r1",
    "label": "[Piso/Par] Viree_R1",
    "path": "../assets/tilesets/Viree_R1.webp",
    "kind": "main"
  },
  {
    "key": "viree_r11",
    "label": "[Piso/Par] Viree_R11",
    "path": "../assets/tilesets/Viree_R11.webp",
    "kind": "main"
  },
  {
    "key": "viree_r111",
    "label": "[Piso/Par] Viree_R111",
    "path": "../assets/tilesets/Viree_R111.webp",
    "kind": "main"
  },
  {
    "key": "viree_r1111",
    "label": "[Piso/Par] Viree_R1111",
    "path": "../assets/tilesets/Viree_R1111.webp",
    "kind": "main"
  },
  {
    "key": "viree_r11111",
    "label": "[Piso/Par] Viree_R11111",
    "path": "../assets/tilesets/Viree_R11111.webp",
    "kind": "main"
  },
  {
    "key": "water_2",
    "label": "[Agua] Water",
    "path": "../assets/tilesets/Water.webp",
    "kind": "water"
  },
  {
    "key": "water2",
    "label": "[Agua] Water2",
    "path": "../assets/tilesets/Water2.webp",
    "kind": "water"
  },
  {
    "key": "witch_hut",
    "label": "[Piso/Par] Witch_Hut",
    "path": "../assets/tilesets/Witch_Hut.webp",
    "kind": "main"
  },
  {
    "key": "witch_tower",
    "label": "[Piso/Par] Witch_Tower",
    "path": "../assets/tilesets/Witch_Tower.webp",
    "kind": "main"
  },
  {
    "key": "world_a2",
    "label": "[Piso/Par] World_A2",
    "path": "../assets/tilesets/World_A2.webp",
    "kind": "main"
  },
  {
    "key": "world_water",
    "label": "[Agua] World_Water",
    "path": "../assets/tilesets/World_Water.webp",
    "kind": "water"
  },
  {
    "key": "wyndia_abc",
    "label": "[Piso/Par] Wyndia_ABC",
    "path": "../assets/tilesets/Wyndia_ABC.webp",
    "kind": "main"
  },
  {
    "key": "wyndia_ad",
    "label": "[Piso/Par] Wyndia_AD",
    "path": "../assets/tilesets/Wyndia_AD.webp",
    "kind": "main"
  },
  {
    "key": "wyndia_dd",
    "label": "[Piso/Par] Wyndia_DD",
    "path": "../assets/tilesets/Wyndia_DD.webp",
    "kind": "main"
  },
  {
    "key": "wyndia_houses",
    "label": "[Piso/Par] Wyndia_Houses",
    "path": "../assets/tilesets/Wyndia_Houses.webp",
    "kind": "main"
  },
  {
    "key": "wyndiacastlea",
    "label": "[Piso/Par] WyndiaCastleA",
    "path": "../assets/tilesets/WyndiaCastleA.webp",
    "kind": "main"
  },
  {
    "key": "wyndiacastleb",
    "label": "[Piso/Par] WyndiaCastleB",
    "path": "../assets/tilesets/WyndiaCastleB.webp",
    "kind": "main"
  },
  {
    "key": "wyndiacastlec",
    "label": "[Piso/Par] WyndiaCastleC",
    "path": "../assets/tilesets/WyndiaCastleC.webp",
    "kind": "main"
  },
  {
    "key": "wyndiacastled",
    "label": "[Piso/Par] WyndiaCastleD",
    "path": "../assets/tilesets/WyndiaCastleD.webp",
    "kind": "main"
  },
  {
    "key": "wyndiagr",
    "label": "[Piso/Par] WyndiaGr",
    "path": "../assets/tilesets/WyndiaGr.webp",
    "kind": "main"
  }
];

  const DEFAULT_SHEETS = {};
  const SHEET_KINDS = {};
  for (const item of SHEET_CATALOG) {
    DEFAULT_SHEETS[item.key] = item.path;
    SHEET_KINDS[item.key] = item.kind || 'main';
  }

  function getSheetKind(key) {
    return SHEET_KINDS[key] || (key === 'props' ? 'props' : (key === 'water' ? 'water' : 'main'));
  }

  function loadImg(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  function rulesForTerrain(terrain) {
    if (terrain === 'wall') {
      return { blocksMove: true, blocksVision: true, moveCost: null, submergedPct: 0, stealthMod: 0, coverType: 'high', coverFacingMode: 'attacker_side' };
    }
    if (terrain === 'pillar') {
      return { blocksMove: true, blocksVision: true, moveCost: null, submergedPct: 0, stealthMod: 0, coverType: 'half', coverFacingMode: 'attacker_side' };
    }
    if (terrain === 'water_shallow') {
      return { blocksMove: false, blocksVision: false, moveCost: 2, submergedPct: 30, stealthMod: -1, coverType: 'none', coverFacingMode: 'attacker_side' };
    }
    if (terrain === 'water_deep') {
      return { blocksMove: false, blocksVision: false, moveCost: 3, submergedPct: 60, stealthMod: 1, coverType: 'none', coverFacingMode: 'attacker_side' };
    }
    return { blocksMove: false, blocksVision: false, moveCost: 1, submergedPct: 0, stealthMod: 0, coverType: 'none', coverFacingMode: 'attacker_side' };
  }

  const LIGHT_EXP_RADII = [0, 1, 2, 4, 8, 12];

  function expRadiusFromLevel(lvl) {
    const idx = Math.max(0, Math.min(LIGHT_EXP_RADII.length - 1, Math.round(Number(lvl) || 0)));
    return LIGHT_EXP_RADII[idx];
  }

  function normalizeLight(rawLight) {
    if (!rawLight || rawLight.enabled === false) return null;
    const rawInt = typeof rawLight.intensity === 'number' ? rawLight.intensity : 50;
    const brightLevel = typeof rawLight.brightLevel === 'number'
      ? Math.max(0, Math.min(5, Math.round(rawLight.brightLevel)))
      : 0;
    const dimLevel = typeof rawLight.dimLevel === 'number'
      ? Math.max(0, Math.min(5, Math.round(rawLight.dimLevel)))
      : 3;
    return {
      enabled: true,
      brightLevel,
      dimLevel,
      brightRadius: expRadiusFromLevel(brightLevel),
      dimRadius: expRadiusFromLevel(dimLevel),
      intensity: Math.max(10, Math.min(100, rawInt)),
      color: rawLight.color || '#fde047',
      interruptedBy: ['wall', 'pillar']
    };
  }

  let uidCounter = 1;
  function makePropId() {
    return 'p_' + Date.now().toString(36) + '_' + (uidCounter++);
  }

  function normalizePropItem(raw) {
    if (!raw) return null;
    return {
      id: raw.id || makePropId(),
      sheet: raw.sheet || DEFAULT_SHEETS[raw.sheetKey] || DEFAULT_SHEETS.props || '',
      sheetKey: raw.sheetKey || 'props',
      sx: Number(raw.sx) || 0,
      sy: Number(raw.sy) || 0,
      w: Math.max(1, Number(raw.w) || 1),
      h: Math.max(1, Number(raw.h) || 1),
      rot: Number(raw.rot) || 0,
      flipX: Boolean(raw.flipX),
      flipY: Boolean(raw.flipY),
      zIndex: typeof raw.zIndex === 'number' ? raw.zIndex : 0,
      locked: Boolean(raw.locked),
      coverType: raw.coverType,
      blocksMove: raw.blocksMove,
      blocksVision: raw.blocksVision,
      sprite: raw.sprite || null
    };
  }

  function syncLegacyPropField(cell) {
    if (!Array.isArray(cell.props)) cell.props = [];
    if (cell.props.length > 0) {
      let top = cell.props[0];
      for (const p of cell.props) {
        if ((p.zIndex || 0) >= (top.zIndex || 0)) top = p;
      }
      cell.prop = top;
    } else {
      cell.prop = null;
    }
  }

  function makeCellObject(gx, gy, overrides) {
    const o = overrides || {};
    const terrain = o.terrain || 'wall';
    const base = rulesForTerrain(terrain);
    let propsArr = [];
    if (Array.isArray(o.props)) {
      propsArr = o.props.map(normalizePropItem).filter(Boolean);
    } else if (o.prop) {
      propsArr = [normalizePropItem(o.prop)].filter(Boolean);
    }
    const cell = {
      gx,
      gy,
      terrain,
      blocksMove: typeof o.blocksMove === 'boolean' ? o.blocksMove : base.blocksMove,
      blocksVision: typeof o.blocksVision === 'boolean' ? o.blocksVision : base.blocksVision,
      moveCost: typeof o.moveCost === 'number' || o.moveCost === null ? o.moveCost : base.moveCost,
      submergedPct: typeof o.submergedPct === 'number' ? o.submergedPct : base.submergedPct,
      stealthMod: typeof o.stealthMod === 'number' ? o.stealthMod : base.stealthMod,
      coverType: o.coverType || base.coverType,
      coverFacingMode: o.coverFacingMode || base.coverFacingMode,
      stealthCoverBonus: typeof o.stealthCoverBonus === 'number' ? o.stealthCoverBonus : 2,
      stealthDarkBonus: typeof o.stealthDarkBonus === 'number' ? o.stealthDarkBonus : 2,
      tile: o.tile || null,
      props: propsArr,
      prop: null,
      sprite: o.sprite || null,
      trap: o.trap || null,
      light: normalizeLight(o.light),
      note: typeof o.note === 'string' ? o.note : '',
      interactionMessage: typeof o.interactionMessage === 'string' ? o.interactionMessage : ''
    };
    syncLegacyPropField(cell);
    return cell;
  }

  function cloneDoc(doc) {
    return JSON.parse(JSON.stringify(doc));
  }

  function createEmptyDoc(cols, rows, theme, name) {
    const c = cols || 16;
    const r = rows || 23;
    const cells = Array.from({ length: r }, (_, y) =>
      Array.from({ length: c }, (_, x) => makeCellObject(x, y, { terrain: 'wall' }))
    );
    return {
      id: 'custom_' + Date.now(),
      name: name || 'Cenario de Mesa',
      theme: theme || 'aquatic_ruins',
      cols: c,
      rows: r,
      tilePx: 70,
      srcTilePx: 48,
      rulesTable: {
        wall_and_pillar: 'Bloqueiam passagem e visao. Cobertura alta (parede) ou meia (pilastra), contando so o lado voltado para o atacante',
        stealth: '+2 junto a cobertura, +2 no escuro',
        shallow_water: 'Movimento custa 2, 30% do corpo submerso, -1 de furtividade pelo barulho',
        deep_water: 'Movimento custa 3, 60% submerso, +1 de furtividade',
        light: 'Luz forte exponencial (min 1 quad) + luz fraca exponencial (40% -> 30% -> 20%), interrompida por paredes e pilastras',
        trap: 'Dispara ao entrar, fica revelada e, por padrao, nao rearma',
        props: 'Empilhamento de multiplos props por quadrado com ordem Z (camadas)'
      },
      cells
    };
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || '#fde047').replace('#', '');
    if (clean.length !== 6) return 'rgba(253, 224, 71, ' + alpha + ')';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
  }

  function hasLineOfSight(doc, sx, sy, tx, ty) {
    const dx = tx - sx;
    const dy = ty - sy;
    const steps = Math.max(Math.abs(dx), Math.abs(dy));
    for (let s = 1; s < steps; s++) {
      const ix = Math.round(sx + (dx * s) / steps);
      const iy = Math.round(sy + (dy * s) / steps);
      const mid = doc.cells[iy]?.[ix];
      if (mid && (mid.terrain === 'wall' || mid.terrain === 'pillar' || mid.blocksVision)) {
        return false;
      }
    }
    return true;
  }

  function computeLightingMap(doc) {
    const cols = doc.cols;
    const rows = doc.rows;
    const levelGrid = Array.from({ length: rows }, () => Array(cols).fill('dark'));
    const colorGrid = Array.from({ length: rows }, () => Array(cols).fill(null));
    const intensityGrid = Array.from({ length: rows }, () => Array(cols).fill(0));

    for (let sy = 0; sy < rows; sy++) {
      for (let sx = 0; sx < cols; sx++) {
        const srcCell = doc.cells[sy]?.[sx];
        const l = srcCell?.light;
        if (!l || l.enabled === false) continue;

        const brightR = typeof l.brightRadius === 'number' ? l.brightRadius : expRadiusFromLevel(l.brightLevel ?? 0);
        const dimR = typeof l.dimRadius === 'number' ? l.dimRadius : expRadiusFromLevel(l.dimLevel ?? 3);
        const totalR = brightR + dimR;
        const maxD = Math.ceil(totalR);
        const srcInt = (typeof l.intensity === 'number' ? l.intensity : 50) / 100;

        for (let ty = Math.max(0, sy - maxD); ty <= Math.min(rows - 1, sy + maxD); ty++) {
          for (let tx = Math.max(0, sx - maxD); tx <= Math.min(cols - 1, sx + maxD); tx++) {
            const dx = tx - sx;
            const dy = ty - sy;
            const dist = Math.hypot(dx, dy);
            if (dist > totalR + 0.001) continue;
            if (!hasLineOfSight(doc, sx, sy, tx, ty)) continue;

            const isBright = (tx === sx && ty === sy) || dist <= brightR + 0.001;
            const cur = levelGrid[ty][tx];
            if (isBright) {
              levelGrid[ty][tx] = 'bright';
              colorGrid[ty][tx] = l.color || '#fde047';
              intensityGrid[ty][tx] = Math.max(intensityGrid[ty][tx], srcInt);
            } else if (cur !== 'bright' && dimR > 0) {
              const frac = Math.min(1, Math.max(0, (dist - brightR) / dimR));
              const falloff = frac <= 0.34 ? 0.40 : (frac <= 0.67 ? 0.30 : 0.20);
              const effInt = falloff * srcInt;
              levelGrid[ty][tx] = 'dim';
              if (!colorGrid[ty][tx]) colorGrid[ty][tx] = l.color || '#fde047';
              intensityGrid[ty][tx] = Math.max(intensityGrid[ty][tx], effInt);
            }
          }
        }
      }
    }
    return { levelGrid, colorGrid, intensityGrid };
  }

  function hasAdjacentCover(doc, x, y) {
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [ox, oy] of dirs) {
      const nb = doc.cells[y + oy]?.[x + ox];
      if (!nb) continue;
      if (nb.terrain === 'wall' || nb.terrain === 'pillar' || nb.coverType !== 'none' || nb.prop?.coverType) return true;
    }
    return false;
  }

  function computeStealthModifier(doc, cell, litLevel) {
    let mod = typeof cell.stealthMod === 'number' ? cell.stealthMod : 0;
    const nearCover = cell.coverType !== 'none' || Boolean(cell.prop?.coverType) || hasAdjacentCover(doc, cell.gx, cell.gy);
    if (nearCover) mod += (cell.stealthCoverBonus ?? 2);
    if (litLevel === 'dark') mod += (cell.stealthDarkBonus ?? 2);
    return mod;
  }

  function getPropertyTintColor(propsSpec) {
    const cov = propsSpec.coverType || 'none';
    const blocksVis = Boolean(propsSpec.blocksVision);
    const blocksMove = Boolean(propsSpec.blocksMove);
    const terrain = propsSpec.terrain || 'floor';
    if (cov === 'high' && blocksVis) return 'rgba(245, 158, 11, 0.34)';
    if (cov === 'high') return 'rgba(250, 204, 21, 0.28)';
    if (cov === 'half') return 'rgba(74, 222, 128, 0.28)';
    if (terrain === 'water_deep') return 'rgba(2, 132, 199, 0.32)';
    if (terrain === 'water_shallow') return 'rgba(56, 189, 248, 0.26)';
    if (blocksVis || blocksMove) return 'rgba(239, 68, 68, 0.25)';
    return 'rgba(56, 189, 248, 0.22)';
  }

  function computeWallSegments(doc) {
    const segs = [];
    const isBlocker = (x, y) => {
      if (x < 0 || y < 0 || x >= doc.cols || y >= doc.rows) return true;
      const c = doc.cells[y][x];
      const effVis = typeof c.prop?.blocksVision === 'boolean' ? c.prop.blocksVision : Boolean(c.blocksVision);
      return c.terrain === 'wall' || c.terrain === 'pillar' || effVis;
    };
    for (let y = 0; y < doc.rows; y++) {
      for (let x = 0; x < doc.cols; x++) {
        if (!isBlocker(x, y)) continue;
        if (y > 0 && !isBlocker(x, y - 1)) segs.push({ x1: x, y1: y, x2: x + 1, y2: y });
        if (y < doc.rows - 1 && !isBlocker(x, y + 1)) segs.push({ x1: x, y1: y + 1, x2: x + 1, y2: y + 1 });
        if (x > 0 && !isBlocker(x - 1, y)) segs.push({ x1: x, y1: y, x2: x, y2: y + 1 });
        if (x < doc.cols - 1 && !isBlocker(x + 1, y)) segs.push({ x1: x + 1, y1: y, x2: x + 1, y2: y + 1 });
      }
    }
    return segs;
  }

  function docToExportPayload(doc) {
    const { levelGrid, colorGrid } = computeLightingMap(doc);
    const tacticalGrid = [];
    const props = [];
    const traps = [];
    const lights = [];
    const notes = [];
    const interactions = [];

    for (let y = 0; y < doc.rows; y++) {
      const rowArr = [];
      for (let x = 0; x < doc.cols; x++) {
        const c = doc.cells[y][x];
        syncLegacyPropField(c);
        const litLevel = levelGrid[y]?.[x] || 'dark';
        const effectiveStealth = computeStealthModifier(doc, c, litLevel);
        const effCover = c.prop?.coverType || c.coverType || 'none';
        const effBlocksMove = typeof c.prop?.blocksMove === 'boolean' ? c.prop.blocksMove : Boolean(c.blocksMove);
        const effBlocksVision = typeof c.prop?.blocksVision === 'boolean' ? c.prop.blocksVision : Boolean(c.blocksVision);

        const cellExport = {
          gx: x,
          gy: y,
          terrain: c.terrain,
          blocksMove: effBlocksMove,
          blocksVision: effBlocksVision,
          moveCost: c.moveCost,
          submergedPct: c.submergedPct,
          coverType: effCover,
          coverFacingMode: 'attacker_side',
          litLevel,
          lit: litLevel !== 'dark',
          lightColor: colorGrid[y]?.[x] || null,
          stealthModifier: effectiveStealth,
          tile: c.tile || null,
          prop: c.prop || null,
          props: c.props || [],
          sprite: c.sprite || c.prop?.sprite || c.tile?.sprite || null,
          trap: c.trap ? { kind: c.trap.kind, triggered: Boolean(c.trap.triggered), revealed: Boolean(c.trap.revealed), rearm: false } : null,
          light: c.light ? normalizeLight(c.light) : null,
          note: c.note || '',
          interactionMessage: c.interactionMessage || ''
        };
        rowArr.push(cellExport);

        for (const p of (c.props || [])) {
          props.push({
            gx: x,
            gy: y,
            prop: p,
            sprite: p.sprite || p,
            zIndex: p.zIndex || 0,
            coverType: p.coverType || effCover,
            blocksMove: typeof p.blocksMove === 'boolean' ? p.blocksMove : effBlocksMove,
            blocksVision: typeof p.blocksVision === 'boolean' ? p.blocksVision : effBlocksVision
          });
        }
        if (c.trap) traps.push({ gx: x, gy: y, ...cellExport.trap });
        if (c.light && c.light.enabled !== false) lights.push({ gx: x, gy: y, ...cellExport.light });
        if (c.note && c.note.trim()) notes.push({ gx: x, gy: y, text: c.note.trim() });
        if (c.interactionMessage && c.interactionMessage.trim()) interactions.push({ gx: x, gy: y, message: c.interactionMessage.trim() });
      }
      tacticalGrid.push(rowArr);
    }

    return {
      id: doc.id,
      name: doc.name,
      theme: doc.theme,
      cols: doc.cols,
      rows: doc.rows,
      tilePx: doc.tilePx || 70,
      srcTilePx: doc.srcTilePx || 48,
      rulesTable: doc.rulesTable,
      tacticalGrid,
      props,
      traps,
      lights,
      notes,
      interactions,
      wallSegments: computeWallSegments(doc),
      cells: doc.cells
    };
  }

  function normalizeDoc(raw) {
    const d = raw?.doc || raw || {};
    const cols = d.cols || 16;
    const rows = d.rows || 23;
    const cells = Array.from({ length: rows }, (_, y) =>
      Array.from({ length: cols }, (_, x) => {
        const src = d.cells?.[y]?.[x] || d.tacticalGrid?.[y]?.[x];
        return src ? makeCellObject(x, y, src) : makeCellObject(x, y, { terrain: 'wall' });
      })
    );
    return {
      id: d.id || ('custom_' + Date.now()),
      name: d.name || 'Cenario de Mesa',
      theme: d.theme || 'aquatic_ruins',
      cols,
      rows,
      tilePx: d.tilePx || 70,
      srcTilePx: d.srcTilePx || 48,
      rulesTable: d.rulesTable || createEmptyDoc(cols, rows).rulesTable,
      cells
    };
  }

  function readLibrary() {
    try {
      const raw = localStorage.getItem(STORAGE_LIBRARY_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) { return []; }
  }

  function writeLibrary(list) {
    try { localStorage.setItem(STORAGE_LIBRARY_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function saveQuicksave(doc) {
    try { localStorage.setItem(STORAGE_QUICKSAVE_KEY, JSON.stringify(doc)); } catch (_) {}
  }

  function loadQuicksave() {
    try {
      const raw = localStorage.getItem(STORAGE_QUICKSAVE_KEY);
      return raw ? normalizeDoc(JSON.parse(raw)) : null;
    } catch (_) { return null; }
  }

  function downloadDataUrl(filename, dataUrl) {
    try {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (_) {}
  }

  function downloadJsonFile(filename, payload) {
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (_) {}
  }

  function drawTransformed(ctx, img, sx, sy, sw, sh, dx, dy, dw, dh, rotDeg, flipX, flipY) {
    const rot = (((rotDeg || 0) % 360) + 360) % 360;
    if (!rot && !flipX && !flipY) {
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
      return;
    }
    ctx.save();
    ctx.translate(dx + dw * 0.5, dy + dh * 0.5);
    if (rot) ctx.rotate((rot * Math.PI) / 180);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
    ctx.drawImage(img, sx, sy, sw, sh, -dw * 0.5, -dh * 0.5, dw, dh);
    ctx.restore();
  }

  async function openDungeonEdition(opts) {
    const cfg = opts || {};
    document.getElementById('dungeonEditionOverlay')?.remove();
    document.getElementById('deContextMenu')?.remove();
    document.getElementById('deContextSubmenu')?.remove();

    let doc = loadQuicksave() || createEmptyDoc(cfg.cols || 16, cfg.rows || 23, cfg.theme || 'aquatic_ruins', 'Cenario de Mesa');
    const undoStack = [];
    const redoStack = [];
    const MAX_HIST = 50;

    let selectedCoord = { x: 0, y: 0 };
    let selectedPropId = null;
    let mode = 'paint';
    let playerDarkMode = false;
    let cleanArtMode = false;
    const layers = { floor: true, structure: true, notes: true };

    let sheetKey = DEFAULT_SHEETS.main ? 'main' : (SHEET_CATALOG[0]?.key || 'main');
    let picked = { sx: 0, sy: 0, w: 1, h: 1 };
    let rotDeg = 0;
    let flipX = false;
    let flipY = false;
    let sheetZoom = 1.5;
    let mapScale = 0.72;
    let camX = 24;
    let camY = 24;

    let painting = false;
    let panning = false;
    let panViaShift = false;
    let selectingSheet = false;
    let sheetDragStart = null;
    let lastMouse = { x: 0, y: 0 };
    let strokeSaved = false;
    let lastPaintedCellKey = null;

    let areaDragStart = null;
    let areaDragEnd = null;

    let ctrlHolding = false;
    let ctrlBatchSet = new Set();
    let copiedPropsTemplate = null;
    let copiedElement = null;

    const sheets = {};

    const overlay = document.createElement('div');
    overlay.id = 'dungeonEditionOverlay';

    const topbar = document.createElement('div');
    topbar.className = 'de-topbar';

    const titleEl = document.createElement('span');
    titleEl.className = 'de-title';
    titleEl.textContent = 'PLUTO 6 — Mesa Tatica';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'de-input wide';
    nameInput.value = doc.name;

    const colsInput = document.createElement('input');
    colsInput.type = 'number';
    colsInput.min = '6';
    colsInput.max = '64';
    colsInput.value = String(doc.cols);
    colsInput.className = 'de-input';

    const rowsInput = document.createElement('input');
    rowsInput.type = 'number';
    rowsInput.min = '6';
    rowsInput.max = '64';
    rowsInput.value = String(doc.rows);
    rowsInput.className = 'de-input';

    const resizeBtn = document.createElement('button');
    resizeBtn.className = 'de-btn';
    resizeBtn.textContent = 'Grade';

    const paintBtn = document.createElement('button');
    paintBtn.className = 'de-btn active';
    paintBtn.textContent = 'Pintar';

    const roomBtn = document.createElement('button');
    roomBtn.className = 'de-btn';
    roomBtn.textContent = 'Sala (Ret)';

    const fillBtn = document.createElement('button');
    fillBtn.className = 'de-btn';
    fillBtn.textContent = 'Balde';

    const eraseAreaBtn = document.createElement('button');
    eraseAreaBtn.className = 'de-btn';
    eraseAreaBtn.textContent = 'Borracha Area';

    const removePrevBtn = document.createElement('button');
    removePrevBtn.className = 'de-btn';
    removePrevBtn.textContent = 'Remover 1x1';

    const inspectBtn = document.createElement('button');
    inspectBtn.className = 'de-btn';
    inspectBtn.textContent = 'Selecionar (+Ctrl)';

    const darkModeBtn = document.createElement('button');
    darkModeBtn.className = 'de-btn';
    darkModeBtn.textContent = 'Modo Escuro: OFF';

    const cleanArtBtn = document.createElement('button');
    cleanArtBtn.className = 'de-btn';
    cleanArtBtn.textContent = 'Arte Limpa: OFF';

    const rotBtn = document.createElement('button');
    rotBtn.className = 'de-btn';
    rotBtn.textContent = 'Girar (0°)';

    const flipHBtn = document.createElement('button');
    flipHBtn.className = 'de-btn';
    flipHBtn.textContent = 'Esp. H';

    const flipVBtn = document.createElement('button');
    flipVBtn.className = 'de-btn';
    flipVBtn.textContent = 'Esp. V';

    const undoBtn = document.createElement('button');
    undoBtn.className = 'de-btn';
    undoBtn.textContent = 'Desfazer';

    const redoBtn = document.createElement('button');
    redoBtn.className = 'de-btn';
    redoBtn.textContent = 'Refazer';

    const saveBtn = document.createElement('button');
    saveBtn.className = 'de-btn green';
    saveBtn.textContent = 'Salvar';

    const jsonBtn = document.createElement('button');
    jsonBtn.className = 'de-btn gold';
    jsonBtn.textContent = 'JSON';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'de-btn danger';
    closeBtn.style.marginLeft = 'auto';
    closeBtn.textContent = 'Fechar';

    topbar.append(
      titleEl, nameInput, colsInput, rowsInput, resizeBtn,
      paintBtn, roomBtn, fillBtn, eraseAreaBtn, removePrevBtn, inspectBtn,
      darkModeBtn, cleanArtBtn,
      rotBtn, flipHBtn, flipVBtn,
      undoBtn, redoBtn, saveBtn, jsonBtn, closeBtn
    );

    const main = document.createElement('div');
    main.className = 'de-main';

    // Paleta esquerda (187 tilesets + busca)
    const palette = document.createElement('aside');
    palette.className = 'de-palette';

    const pHead = document.createElement('div');
    pHead.className = 'de-palette-head';

    const sheetSearch = document.createElement('input');
    sheetSearch.type = 'text';
    sheetSearch.className = 'de-input';
    sheetSearch.placeholder = 'Filtrar tileset (' + SHEET_CATALOG.length + ')...';
    sheetSearch.style.width = '100%';

    const sheetSel = document.createElement('select');
    sheetSel.className = 'de-select';

    const zoomBtn = document.createElement('button');
    zoomBtn.className = 'de-btn';
    zoomBtn.textContent = 'Zoom Folha';

    const pickInfo = document.createElement('div');
    pickInfo.style.color = '#93c5fd';

    pHead.append(sheetSearch, sheetSel, zoomBtn, pickInfo);

    const sheetWrap = document.createElement('div');
    sheetWrap.className = 'de-sheet-wrap';
    const sheetCv = document.createElement('canvas');
    sheetCv.className = 'de-sheet-canvas';
    sheetWrap.appendChild(sheetCv);
    palette.append(pHead, sheetWrap);

    // Palco central
    const canvasArea = document.createElement('div');
    canvasArea.className = 'de-canvas-area';
    canvasArea.style.position = 'relative';
    const stageCv = document.createElement('canvas');
    stageCv.className = 'de-stage-canvas';
    canvasArea.appendChild(stageCv);

    // Plutinho
    const helperWrap = document.createElement('div');
    helperWrap.style.cssText =
      'position:absolute;right:14px;bottom:14px;z-index:30;width:275px;' +
      'background:rgba(15,23,42,0.95);border:2px solid #facc15;border-radius:12px;' +
      'box-shadow:0 10px 26px rgba(0,0,0,0.55);color:#e2e8f0;font-family:sans-serif;font-size:12px;overflow:hidden;';

    const helperHead = document.createElement('div');
    helperHead.style.cssText =
      'display:flex;align-items:center;justify-content:space-between;padding:6px 10px;' +
      'background:#1e293b;border-bottom:1px solid #334155;font-weight:bold;color:#fde047;';
    const helperTitle = document.createElement('span');
    helperTitle.textContent = '📎 Plutinho — Assistente';
    const helperMinBtn = document.createElement('button');
    helperMinBtn.className = 'de-btn';
    helperMinBtn.style.cssText = 'padding:1px 6px;font-size:11px;';
    helperMinBtn.textContent = '–';
    helperHead.append(helperTitle, helperMinBtn);

    const helperBody = document.createElement('div');
    helperBody.style.cssText = 'padding:8px 10px;line-height:1.4;';
    const helperSpeech = document.createElement('div');
    helperSpeech.style.cssText =
      'background:#0f172a;border:1px solid #334155;border-radius:8px;padding:7px 8px;' +
      'color:#fef08a;margin-bottom:7px;min-height:34px;';
    helperSpeech.textContent = 'Botao direito no mapa abre o menu estilo Canva! Arraste props nas Camadas.';
    const helperTips = document.createElement('div');
    helperTips.style.cssText = 'font-size:11px;color:#cbd5e1;line-height:1.45;';
    helperTips.innerHTML =
      '<b>Botao Direito</b>: Menu estilo Canva<br>' +
      '<b>Ctrl + C / V / D</b>: Copiar / Colar / Duplicar<br>' +
      '<b>PgUp / PgDn</b>: Prop p/ Frente / Tras<br>' +
      '<b>Ctrl + Setas / I / K</b>: Girar / Espelhar<br>' +
      '<b>Shift + Arrastar</b>: Mover camera (solta ao largar Shift)<br>' +
      '<b>Ctrl + Scroll</b>: Zoom no cursor | <b>Del</b>: Apagar camada';

    helperBody.append(helperSpeech, helperTips);
    helperWrap.append(helperHead, helperBody);
    canvasArea.appendChild(helperWrap);

    let helperMinimized = false;
    helperMinBtn.onclick = () => {
      helperMinimized = !helperMinimized;
      helperBody.style.display = helperMinimized ? 'none' : 'block';
      helperMinBtn.textContent = helperMinimized ? '+' : '–';
    };
    function narrate(msg) { helperSpeech.textContent = msg; }

    // Barra lateral direita
    const side = document.createElement('aside');
    side.className = 'de-side';

    // Painel Camadas estilo Canva
    const layersBox = document.createElement('div');
    layersBox.className = 'de-box';
    const layersTitle = document.createElement('div');
    layersTitle.className = 'de-box-title';
    layersTitle.style.color = '#38bdf8';
    layersTitle.textContent = 'Camadas (Estilo Canva)';

    const layersRow = document.createElement('div');
    layersRow.className = 'de-row';
    layersRow.style.flexWrap = 'wrap';
    layersRow.style.gap = '8px';

    function makeLayerChk(labelText, key) {
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = true;
      chk.onchange = () => { layers[key] = chk.checked; renderStage(); };
      const lbl = document.createElement('label');
      lbl.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:11.5px;cursor:pointer;';
      lbl.append(chk, document.createTextNode(labelText));
      return lbl;
    }
    layersRow.append(
      makeLayerChk('Chao', 'floor'),
      makeLayerChk('Props/Estr.', 'structure'),
      makeLayerChk('Notas', 'notes')
    );

    let layerFilterMode = 'all';
    let dragLayerPropId = null;

    const layerTabs = document.createElement('div');
    layerTabs.className = 'de-row';
    layerTabs.style.marginTop = '8px';
    const tabAllBtn = document.createElement('button');
    tabAllBtn.className = 'de-btn active';
    tabAllBtn.style.flex = '1';
    tabAllBtn.textContent = 'Tudo';
    const tabOverlapBtn = document.createElement('button');
    tabOverlapBtn.className = 'de-btn';
    tabOverlapBtn.style.flex = '1';
    tabOverlapBtn.textContent = 'Em sobreposicao';
    layerTabs.append(tabAllBtn, tabOverlapBtn);

    const layerListEl = document.createElement('div');
    layerListEl.style.cssText =
      'margin-top:6px;max-height:220px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;' +
      'padding:4px;background:#0b1120;border:1px solid #1e293b;border-radius:6px;';

    tabAllBtn.onclick = () => {
      layerFilterMode = 'all';
      tabAllBtn.classList.add('active');
      tabOverlapBtn.classList.remove('active');
      renderCanvaLayersPanel();
    };
    tabOverlapBtn.onclick = () => {
      layerFilterMode = 'overlap';
      tabOverlapBtn.classList.add('active');
      tabAllBtn.classList.remove('active');
      renderCanvaLayersPanel();
    };
    layersBox.append(layersTitle, layersRow, layerTabs, layerListEl);

    // Inspetor
    const inspBox = document.createElement('div');
    inspBox.className = 'de-box';
    const inspTitle = document.createElement('div');
    inspTitle.className = 'de-box-title';
    inspTitle.style.color = '#fde68a';
    inspTitle.textContent = 'Quadrado — Regras, Luz & Interacao';

    const coordLabel = document.createElement('div');
    coordLabel.style.cssText = 'font-weight:bold;color:#fff;margin-bottom:6px;';

    const terrainSel = document.createElement('select');
    terrainSel.className = 'de-select';
    terrainSel.style.marginBottom = '6px';
    terrainSel.innerHTML =
      '<option value="floor">Piso (custo 1, 0% submerso)</option>' +
      '<option value="wall">Parede (bloqueia pass/visao, cobertura alta)</option>' +
      '<option value="pillar">Pilastra (bloqueia pass/visao, cobertura meia)</option>' +
      '<option value="water_shallow">Agua Rasa (custo 2, 30% submerso, -1 furtividade)</option>' +
      '<option value="water_deep">Agua Funda (custo 3, 60% submerso, +1 furtividade)</option>';

    const propCoverSel = document.createElement('select');
    propCoverSel.className = 'de-select';
    propCoverSel.style.marginBottom = '6px';
    propCoverSel.innerHTML =
      '<option value="">Prop / Quadrado: Cobertura Padrao</option>' +
      '<option value="none">Prop / Quadrado: Sem Cobertura</option>' +
      '<option value="half">Prop / Quadrado: Cobertura Meia</option>' +
      '<option value="high">Prop / Quadrado: Cobertura Alta</option>';

    const flagsRow = document.createElement('div');
    flagsRow.className = 'de-row';
    const blockMoveChk = document.createElement('input');
    blockMoveChk.type = 'checkbox';
    const blockMoveLbl = document.createElement('label');
    blockMoveLbl.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:11.5px;';
    blockMoveLbl.append(blockMoveChk, document.createTextNode('Bloq. Passagem'));
    const blockVisChk = document.createElement('input');
    blockVisChk.type = 'checkbox';
    const blockVisLbl = document.createElement('label');
    blockVisLbl.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:11.5px;';
    blockVisLbl.append(blockVisChk, document.createTextNode('Bloq. Visao'));
    flagsRow.append(blockMoveLbl, blockVisLbl);

    const lightHeaderRow = document.createElement('div');
    lightHeaderRow.className = 'de-row';
    lightHeaderRow.style.marginTop = '4px';
    const lightEnabledChk = document.createElement('input');
    lightEnabledChk.type = 'checkbox';
    const lightEnabledLbl = document.createElement('label');
    lightEnabledLbl.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:11.5px;font-weight:bold;color:#fde047;';
    lightEnabledLbl.append(lightEnabledChk, document.createTextNode('Luz Dinamica'));
    const lightColorInput = document.createElement('input');
    lightColorInput.type = 'color';
    lightColorInput.value = '#fde047';
    lightColorInput.style.cssText = 'width:28px;height:22px;padding:0;border:none;background:transparent;cursor:pointer;';
    lightHeaderRow.append(lightEnabledLbl, lightColorInput);

    const lightBrightRow = document.createElement('div');
    lightBrightRow.className = 'de-row';
    lightBrightRow.style.alignItems = 'center';
    const lightBrightInput = document.createElement('input');
    lightBrightInput.type = 'range';
    lightBrightInput.min = '0'; lightBrightInput.max = '5'; lightBrightInput.step = '1'; lightBrightInput.value = '0';
    lightBrightInput.style.flex = '1';
    const lightBrightVal = document.createElement('span');
    lightBrightVal.style.cssText = 'font-size:11px;color:#fde047;min-width:48px;text-align:right;font-family:monospace;';
    lightBrightVal.textContent = '1 quad';
    lightBrightRow.append(document.createTextNode('Forte:'), lightBrightInput, lightBrightVal);

    const lightDimRow = document.createElement('div');
    lightDimRow.className = 'de-row';
    lightDimRow.style.alignItems = 'center';
    const lightDimInput = document.createElement('input');
    lightDimInput.type = 'range';
    lightDimInput.min = '0'; lightDimInput.max = '5'; lightDimInput.step = '1'; lightDimInput.value = '3';
    lightDimInput.style.flex = '1';
    const lightDimVal = document.createElement('span');
    lightDimVal.style.cssText = 'font-size:11px;color:#cbd5e1;min-width:48px;text-align:right;font-family:monospace;';
    lightDimVal.textContent = '+4 quad';
    lightDimRow.append(document.createTextNode('Fraca:'), lightDimInput, lightDimVal);

    const lightIntensityRow = document.createElement('div');
    lightIntensityRow.className = 'de-row';
    lightIntensityRow.style.alignItems = 'center';
    const lightIntensityInput = document.createElement('input');
    lightIntensityInput.type = 'range';
    lightIntensityInput.min = '10'; lightIntensityInput.max = '100'; lightIntensityInput.step = '5'; lightIntensityInput.value = '50';
    lightIntensityInput.style.flex = '1';
    const lightIntensityVal = document.createElement('span');
    lightIntensityVal.style.cssText = 'font-size:11px;color:#fde047;min-width:36px;text-align:right;font-family:monospace;';
    lightIntensityVal.textContent = '50%';
    lightIntensityRow.append(document.createTextNode('Intensidade:'), lightIntensityInput, lightIntensityVal);

    const trapSel = document.createElement('select');
    trapSel.className = 'de-select';
    trapSel.style.marginBottom = '6px';
    trapSel.innerHTML =
      '<option value="">Sem Armadilha</option>' +
      '<option value="spikes">Armadilha: Espinhos</option>' +
      '<option value="dart">Armadilha: Dardo</option>' +
      '<option value="rune">Armadilha: Runa</option>' +
      '<option value="pit">Armadilha: Fosso</option>';

    const noteRow = document.createElement('div');
    noteRow.className = 'de-row';
    noteRow.style.marginBottom = '6px';
    const noteInput = document.createElement('input');
    noteInput.type = 'text';
    noteInput.className = 'de-input';
    noteInput.style.flex = '1';
    noteInput.placeholder = 'Nota do Mestre (ex: Sala 1)';
    noteRow.appendChild(noteInput);

    const interactRow = document.createElement('div');
    interactRow.className = 'de-row';
    interactRow.style.marginBottom = '6px';
    const interactInput = document.createElement('input');
    interactInput.type = 'text';
    interactInput.className = 'de-input';
    interactInput.style.flex = '1';
    interactInput.placeholder = 'Msg ao interagir (Player)';
    interactRow.appendChild(interactInput);

    const copyPasteRow = document.createElement('div');
    copyPasteRow.className = 'de-row';
    const copyPropsBtn = document.createElement('button');
    copyPropsBtn.className = 'de-btn';
    copyPropsBtn.style.flex = '1';
    copyPropsBtn.textContent = 'Copiar Regras';
    const pastePropsBtn = document.createElement('button');
    pastePropsBtn.className = 'de-btn';
    pastePropsBtn.style.flex = '1';
    pastePropsBtn.textContent = 'Colar Regras';
    copyPasteRow.append(copyPropsBtn, pastePropsBtn);

    const statusSummary = document.createElement('div');
    statusSummary.style.cssText = 'font-size:11px;color:#93c5fd;line-height:1.35;margin-top:4px;';

    inspBox.append(
      inspTitle, coordLabel, terrainSel, propCoverSel, flagsRow,
      lightHeaderRow, lightBrightRow, lightDimRow, lightIntensityRow,
      trapSel, noteRow, interactRow, copyPasteRow, statusSummary
    );

    // Exportacao VTT
    const vttBox = document.createElement('div');
    vttBox.className = 'de-box';
    const vttTitle = document.createElement('div');
    vttTitle.className = 'de-box-title';
    vttTitle.style.color = '#4ade80';
    vttTitle.textContent = 'Exportacao VTT (PNG / UVTT)';

    const vttOptRow = document.createElement('div');
    vttOptRow.className = 'de-row';
    vttOptRow.style.alignItems = 'center';
    const vttResSel = document.createElement('select');
    vttResSel.className = 'de-select';
    vttResSel.style.flex = '1';
    vttResSel.innerHTML =
      '<option value="70">70px / quad (Roll20)</option>' +
      '<option value="140">140px / quad (HD / Foundry)</option>';
    const vttGridChk = document.createElement('input');
    vttGridChk.type = 'checkbox';
    vttGridChk.checked = true;
    const vttGridLbl = document.createElement('label');
    vttGridLbl.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:11.5px;cursor:pointer;';
    vttGridLbl.append(vttGridChk, document.createTextNode('Grade'));
    vttOptRow.append(vttResSel, vttGridLbl);

    const vttBtnRow = document.createElement('div');
    vttBtnRow.className = 'de-row';
    const exportPngBtn = document.createElement('button');
    exportPngBtn.className = 'de-btn green';
    exportPngBtn.style.flex = '1';
    exportPngBtn.textContent = 'Exportar PNG';
    const exportUvttBtn = document.createElement('button');
    exportUvttBtn.className = 'de-btn gold';
    exportUvttBtn.style.flex = '1';
    exportUvttBtn.textContent = 'UVTT (.dd2vtt)';
    vttBtnRow.append(exportPngBtn, exportUvttBtn);
    vttBox.append(vttTitle, vttOptRow, vttBtnRow);

    // Biblioteca & JSON
    const libBox = document.createElement('div');
    libBox.className = 'de-box';
    const libTitle = document.createElement('div');
    libTitle.className = 'de-box-title';
    libTitle.textContent = 'Cenarios Salvos';
    const libRow = document.createElement('div');
    libRow.className = 'de-row';
    const libSel = document.createElement('select');
    libSel.className = 'de-select';
    libSel.style.flex = '1';
    const loadBtn = document.createElement('button');
    loadBtn.className = 'de-btn';
    loadBtn.textContent = 'Carregar';
    libRow.append(libSel, loadBtn);
    libBox.append(libTitle, libRow);

    const jsonBox = document.createElement('div');
    jsonBox.className = 'de-box';
    const jsonTitle = document.createElement('div');
    jsonTitle.className = 'de-box-title';
    jsonTitle.textContent = 'JSON do Cenario';
    const jsonArea = document.createElement('textarea');
    jsonArea.className = 'de-json';
    jsonBox.append(jsonTitle, jsonArea);

    side.append(layersBox, inspBox, vttBox, libBox, jsonBox);
    main.append(palette, canvasArea, side);
    overlay.append(topbar, main);
    document.body.appendChild(overlay);

    // Menu de Contexto estilo Canva + Submenu
    const ctxMenu = document.createElement('div');
    ctxMenu.id = 'deContextMenu';
    ctxMenu.style.cssText =
      'position:fixed;display:none;z-index:2147483646;min-width:255px;' +
      'background:#1e293b;border:1px solid #475569;border-radius:10px;' +
      'box-shadow:0 16px 38px rgba(0,0,0,0.62);padding:6px 0;color:#f1f5f9;font-family:sans-serif;font-size:12.5px;';

    const ctxSub = document.createElement('div');
    ctxSub.id = 'deContextSubmenu';
    ctxSub.style.cssText =
      'position:fixed;display:none;z-index:2147483647;min-width:210px;' +
      'background:#1e293b;border:1px solid #475569;border-radius:10px;' +
      'box-shadow:0 16px 38px rgba(0,0,0,0.62);padding:6px 0;color:#f1f5f9;font-family:sans-serif;font-size:12.5px;';

    document.body.append(ctxMenu, ctxSub);

    function closeContextMenu() {
      ctxMenu.style.display = 'none';
      ctxSub.style.display = 'none';
      ctxMenu.innerHTML = '';
      ctxSub.innerHTML = '';
    }

    function getCell(x, y) {
      const cx = Math.max(0, Math.min(doc.cols - 1, x));
      const cy = Math.max(0, Math.min(doc.rows - 1, y));
      return doc.cells[cy][cx];
    }

    function getAllPropsSorted(topFirst) {
      const list = [];
      let order = 0;
      for (let y = 0; y < doc.rows; y++) {
        for (let x = 0; x < doc.cols; x++) {
          const c = doc.cells[y][x];
          for (const p of (c.props || [])) {
            list.push({ x, y, cell: c, prop: p, z: typeof p.zIndex === 'number' ? p.zIndex : 0, order: order++ });
          }
        }
      }
      if (topFirst) list.sort((a, b) => (b.z - a.z) || (b.order - a.order));
      else list.sort((a, b) => (a.z - b.z) || (a.order - b.order));
      return list;
    }

    function getActivePropInCell(cell) {
      if (!cell || !cell.props || !cell.props.length) return null;
      if (selectedPropId) {
        const found = cell.props.find(p => p.id === selectedPropId);
        if (found) return found;
      }
      let top = cell.props[0];
      for (const p of cell.props) {
        if ((p.zIndex || 0) >= (top.zIndex || 0)) top = p;
      }
      return top;
    }

    function getMaxZ() {
      let maxZ = -1;
      for (let y = 0; y < doc.rows; y++) {
        for (let x = 0; x < doc.cols; x++) {
          for (const p of (doc.cells[y][x].props || [])) {
            if ((p.zIndex || 0) > maxZ) maxZ = p.zIndex || 0;
          }
        }
      }
      return maxZ;
    }

    function getMinZ() {
      let minZ = 1;
      for (let y = 0; y < doc.rows; y++) {
        for (let x = 0; x < doc.cols; x++) {
          for (const p of (doc.cells[y][x].props || [])) {
            if ((p.zIndex || 0) < minZ) minZ = p.zIndex || 0;
          }
        }
      }
      return minZ;
    }

    function pushUndo() {
      undoStack.push(cloneDoc(doc));
      if (undoStack.length > MAX_HIST) undoStack.shift();
      redoStack.length = 0;
    }

    function undo() {
      if (!undoStack.length) return;
      redoStack.push(cloneDoc(doc));
      doc = normalizeDoc(undoStack.pop());
      saveQuicksave(doc);
      syncAllUI();
      renderStage();
      narrate('Acao desfeita (Ctrl+Z).');
    }

    function redo() {
      if (!redoStack.length) return;
      undoStack.push(cloneDoc(doc));
      doc = normalizeDoc(redoStack.pop());
      saveQuicksave(doc);
      syncAllUI();
      renderStage();
      narrate('Acao refeita (Ctrl+Y).');
    }

    function changePropZOrder(delta) {
      const c = getCell(selectedCoord.x, selectedCoord.y);
      const p = getActivePropInCell(c);
      if (!p) {
        narrate('Selecione um quadrado com Prop para mudar a camada.');
        return;
      }
      pushUndo();
      p.zIndex = Math.max(-100, Math.min(100, (p.zIndex || 0) + delta));
      selectedPropId = p.id;
      syncLegacyPropField(c);
      saveQuicksave(doc);
      syncInspector();
      renderStage();
      narrate('Camada do prop ajustada para Z:' + p.zIndex + '.');
    }

    function sendPropToEdge(edge) {
      const c = getCell(selectedCoord.x, selectedCoord.y);
      const p = getActivePropInCell(c);
      if (!p) {
        narrate('Nenhum prop selecionado para mover na camada.');
        return;
      }
      pushUndo();
      p.zIndex = edge === 'top' ? Math.min(100, getMaxZ() + 1) : Math.max(-100, getMinZ() - 1);
      selectedPropId = p.id;
      syncLegacyPropField(c);
      saveQuicksave(doc);
      syncInspector();
      renderStage();
      narrate('Prop movido para o ' + (edge === 'top' ? 'TOPO' : 'FUNDO') + ' (Z:' + p.zIndex + ').');
    }

    function eraseTopLayer(cell, specificPropId) {
      if (cell.props && cell.props.length > 0) {
        let targetIdx = -1;
        if (specificPropId) {
          targetIdx = cell.props.findIndex(p => p.id === specificPropId);
        } else {
          let bestZ = -99999;
          cell.props.forEach((p, idx) => {
            if ((p.zIndex || 0) >= bestZ) { bestZ = p.zIndex || 0; targetIdx = idx; }
          });
        }
        if (targetIdx >= 0) {
          if (cell.props[targetIdx].locked) return 'locked';
          cell.props.splice(targetIdx, 1);
          syncLegacyPropField(cell);
          cell.sprite = cell.prop ? (cell.prop.sprite || cell.prop) : (cell.tile?.sprite || null);
          if (!cell.props.length) {
            const r = rulesForTerrain(cell.terrain);
            cell.coverType = r.coverType;
            cell.blocksMove = r.blocksMove;
            cell.blocksVision = r.blocksVision;
          }
          return 'prop';
        }
      }
      if (cell.tile) {
        cell.tile = null;
        cell.sprite = null;
        return 'tile';
      }
      if (cell.note || cell.interactionMessage || cell.trap || cell.light) {
        cell.note = '';
        cell.interactionMessage = '';
        cell.trap = null;
        cell.light = null;
        return 'meta';
      }
      return null;
    }

    function eraseCellAt(gx, gy, specificPropId) {
      if (gx < 0 || gy < 0 || gx >= doc.cols || gy >= doc.rows) return;
      const cell = doc.cells[gy][gx];
      if (!cell.props.length && !cell.tile && !cell.note && !cell.interactionMessage && !cell.trap && !cell.light) {
        narrate('Quadrado (' + gx + ',' + gy + ') ja esta vazio.');
        return;
      }
      pushUndo();
      const removed = eraseTopLayer(cell, specificPropId);
      if (removed === 'locked') {
        undoStack.pop();
        narrate('Prop bloqueado! Desbloqueie pelo botao direito antes de excluir.');
        return;
      }
      selectedPropId = cell.prop?.id || null;
      saveQuicksave(doc);
      syncInspector();
      renderStage();
      if (removed === 'prop') narrate('Prop do topo removido! Camadas abaixo mantidas.');
      else if (removed === 'tile') narrate('Piso/Tile removido em (' + gx + ',' + gy + ').');
      else if (removed === 'meta') narrate('Marcadores limpos em (' + gx + ',' + gy + ').');
    }

    function rotateCurrent(deltaDeg) {
      rotDeg = (((rotDeg + deltaDeg) % 360) + 360) % 360;
      rotBtn.textContent = 'Girar (' + rotDeg + '°)';
      updatePickInfo();
      const c = getCell(selectedCoord.x, selectedCoord.y);
      const p = getActivePropInCell(c);
      if (p && !p.locked) {
        pushUndo();
        p.rot = (((p.rot || 0) + deltaDeg) % 360 + 360) % 360;
        if (p.sprite) p.sprite.rot = p.rot;
        saveQuicksave(doc);
        renderStage();
        renderCanvaLayersPanel();
      } else if (c && c.tile) {
        pushUndo();
        c.tile.rot = (((c.tile.rot || 0) + deltaDeg) % 360 + 360) % 360;
        if (c.tile.sprite) c.tile.sprite.rot = c.tile.rot;
        saveQuicksave(doc);
        renderStage();
      }
    }

    function flipCurrent(axis) {
      if (axis === 'x') { flipX = !flipX; flipHBtn.classList.toggle('active', flipX); }
      else { flipY = !flipY; flipVBtn.classList.toggle('active', flipY); }
      updatePickInfo();
      const c = getCell(selectedCoord.x, selectedCoord.y);
      const p = getActivePropInCell(c);
      if (p && !p.locked) {
        pushUndo();
        if (axis === 'x') p.flipX = !p.flipX;
        else p.flipY = !p.flipY;
        if (p.sprite) { p.sprite.flipX = p.flipX; p.sprite.flipY = p.flipY; }
        saveQuicksave(doc);
        renderStage();
        renderCanvaLayersPanel();
      } else if (c && c.tile) {
        pushUndo();
        if (axis === 'x') c.tile.flipX = !c.tile.flipX;
        else c.tile.flipY = !c.tile.flipY;
        if (c.tile.sprite) { c.tile.sprite.flipX = c.tile.flipX; c.tile.sprite.flipY = c.tile.flipY; }
        saveQuicksave(doc);
        renderStage();
      }
    }

    function copySelectedElement() {
      const c = getCell(selectedCoord.x, selectedCoord.y);
      const p = getActivePropInCell(c);
      if (p) {
        copiedElement = { kind: 'prop', data: cloneDoc(p) };
        narrate('Prop copiado! Clique em outro quadrado e use Ctrl+V.');
      } else if (c.tile) {
        copiedElement = {
          kind: 'tile',
          data: cloneDoc(c.tile),
          terrain: c.terrain,
          blocksMove: c.blocksMove,
          blocksVision: c.blocksVision,
          moveCost: c.moveCost,
          submergedPct: c.submergedPct,
          stealthMod: c.stealthMod,
          coverType: c.coverType
        };
        narrate('Tile copiado! Use Ctrl+V para colar.');
      } else {
        narrate('Quadrado vazio: nada para copiar.');
      }
    }

    function pasteCopiedElement(targetX, targetY) {
      if (!copiedElement) {
        narrate('Nada copiado ainda (use Ctrl+C primeiro).');
        return;
      }
      const c = getCell(targetX ?? selectedCoord.x, targetY ?? selectedCoord.y);
      pushUndo();
      if (copiedElement.kind === 'prop') {
        const clone = normalizePropItem(cloneDoc(copiedElement.data));
        clone.id = makePropId();
        clone.locked = false;
        clone.zIndex = Math.min(100, getMaxZ() + 1);
        c.props.push(clone);
        syncLegacyPropField(c);
        c.sprite = clone.sprite || clone;
        selectedPropId = clone.id;
        if (c.terrain === 'wall') {
          c.terrain = 'floor';
          const r = rulesForTerrain('floor');
          c.moveCost = r.moveCost; c.submergedPct = r.submergedPct; c.stealthMod = r.stealthMod;
        }
        narrate('Prop colado em (' + c.gx + ',' + c.gy + ') na camada Z:' + clone.zIndex + '!');
      } else if (copiedElement.kind === 'tile') {
        const clone = cloneDoc(copiedElement.data);
        c.tile = clone;
        c.terrain = copiedElement.terrain;
        c.blocksMove = copiedElement.blocksMove;
        c.blocksVision = copiedElement.blocksVision;
        c.moveCost = copiedElement.moveCost;
        c.submergedPct = copiedElement.submergedPct;
        c.stealthMod = copiedElement.stealthMod;
        c.coverType = copiedElement.coverType;
        narrate('Tile colado em (' + c.gx + ',' + c.gy + ').');
      }
      saveQuicksave(doc);
      syncInspector();
      renderStage();
    }

    function duplicateSelectedElement() {
      copySelectedElement();
      if (!copiedElement) return;
      const nx = Math.min(doc.cols - 1, selectedCoord.x + 1);
      selectedCoord = { x: nx, y: selectedCoord.y };
      pasteCopiedElement(nx, selectedCoord.y);
    }

    function eyedropperFromCell(c) {
      const p = getActivePropInCell(c);
      const src = p || c?.tile;
      if (!src) { narrate('Nada para puxar no conta-gotas.'); return; }
      const targetKey = src.sheetKey || (p ? 'props' : 'main');
      if (DEFAULT_SHEETS[targetKey]) {
        sheetKey = targetKey;
        sheetSearch.value = '';
        populateSheetSelect('');
        sheetSel.value = sheetKey;
      }
      picked = { sx: src.sx || 0, sy: src.sy || 0, w: src.w || 1, h: src.h || 1 };
      rotDeg = src.rot || 0;
      flipX = Boolean(src.flipX);
      flipY = Boolean(src.flipY);
      rotBtn.textContent = 'Girar (' + rotDeg + '°)';
      flipHBtn.classList.toggle('active', flipX);
      flipVBtn.classList.toggle('active', flipY);
      setMode('paint');
      updatePickInfo();
      ensureSheetLoaded(sheetKey);
      narrate('Conta-gotas carregou para o pincel!');
    }

    function readLightForm() {
      if (!lightEnabledChk.checked) return null;
      return normalizeLight({
        enabled: true,
        brightLevel: Number(lightBrightInput.value) || 0,
        dimLevel: Number(lightDimInput.value) || 0,
        intensity: Number(lightIntensityInput.value) || 50,
        color: lightColorInput.value || '#fde047'
      });
    }

    function getActiveInspectorSpec() {
      const c = getCell(selectedCoord.x, selectedCoord.y);
      const terrain = terrainSel.value || c.terrain || 'floor';
      const base = rulesForTerrain(terrain);
      return {
        terrain,
        blocksMove: Boolean(blockMoveChk.checked),
        blocksVision: Boolean(blockVisChk.checked),
        moveCost: base.moveCost,
        submergedPct: base.submergedPct,
        stealthMod: base.stealthMod,
        coverType: propCoverSel.value || base.coverType || 'none',
        propCoverOverride: propCoverSel.value || '',
        trap: trapSel.value ? { kind: trapSel.value, triggered: false, revealed: false, rearm: false } : null,
        light: readLightForm()
      };
    }

    function applySpecToCell(cell, spec) {
      cell.terrain = spec.terrain;
      cell.moveCost = spec.moveCost;
      cell.submergedPct = spec.submergedPct;
      cell.stealthMod = spec.stealthMod;
      cell.coverType = spec.coverType;
      cell.blocksMove = spec.blocksMove;
      cell.blocksVision = spec.blocksVision;
      const p = getActivePropInCell(cell);
      if (p) {
        if (spec.propCoverOverride) p.coverType = spec.propCoverOverride;
        p.blocksMove = spec.blocksMove;
        p.blocksVision = spec.blocksVision;
      }
      cell.trap = spec.trap ? cloneDoc(spec.trap) : null;
      cell.light = spec.light ? normalizeLight(spec.light) : null;
    }

    function updateCellFromInspector(mutatorFn) {
      pushUndo();
      const c = getCell(selectedCoord.x, selectedCoord.y);
      mutatorFn(c);
      syncLegacyPropField(c);
      saveQuicksave(doc);
      syncInspector();
      renderStage();
    }

    // Menu de contexto estilo Canva (com icones, badges de atalho e submenus >)
    function makeMenuRow(icon, label, shortcut, onClick, optsRow) {
      const o = optsRow || {};
      const row = document.createElement('div');
      row.style.cssText =
        'display:flex;align-items:center;gap:10px;padding:7px 12px;cursor:pointer;user-select:none;' +
        'transition:background 0.1s;' + (o.disabled ? 'opacity:0.4;pointer-events:none;' : '');

      const ic = document.createElement('span');
      ic.textContent = icon;
      ic.style.cssText = 'width:18px;text-align:center;font-size:14px;flex-shrink:0;';

      const txt = document.createElement('span');
      txt.textContent = label;
      txt.style.cssText = 'flex:1;white-space:nowrap;' + (o.active ? 'color:#fde047;font-weight:bold;' : '');

      row.append(ic, txt);

      if (shortcut) {
        const badge = document.createElement('span');
        badge.textContent = shortcut;
        badge.style.cssText =
          'font-size:10.5px;color:#cbd5e1;background:#0f172a;border:1px solid #334155;' +
          'border-radius:4px;padding:1px 6px;font-family:monospace;';
        row.appendChild(badge);
      }
      if (o.hasSubmenu) {
        const arr = document.createElement('span');
        arr.textContent = '›';
        arr.style.cssText = 'font-size:16px;color:#94a3b8;line-height:1;';
        row.appendChild(arr);
      }

      row.onmouseenter = () => {
        row.style.background = '#334155';
        if (o.onHoverSubmenu) o.onHoverSubmenu(row);
        else if (!o.isSubmenuItem) ctxSub.style.display = 'none';
      };
      row.onmouseleave = () => { row.style.background = 'transparent'; };
      if (onClick) {
        row.onclick = (ev) => {
          ev.stopPropagation();
          closeContextMenu();
          onClick();
        };
      }
      return row;
    }

    function addMenuDivider(container) {
      const d = document.createElement('div');
      d.style.cssText = 'height:1px;background:#334155;margin:5px 0;';
      container.appendChild(d);
    }

    function showSubmenu(anchorRow, items) {
      ctxSub.innerHTML = '';
      for (const it of items) {
        if (it.divider) { addMenuDivider(ctxSub); continue; }
        ctxSub.appendChild(makeMenuRow(it.icon, it.label, it.shortcut, it.fn, {
          active: it.active, disabled: it.disabled, isSubmenuItem: true
        }));
      }
      ctxSub.style.display = 'block';
      const r = anchorRow.getBoundingClientRect();
      const sw = ctxSub.offsetWidth || 215;
      const sh = ctxSub.offsetHeight || 200;
      let left = r.right + 2;
      if (left + sw > window.innerWidth - 8) left = r.left - sw - 2;
      let top = r.top - 4;
      if (top + sh > window.innerHeight - 8) top = window.innerHeight - sh - 8;
      ctxSub.style.left = Math.max(8, left) + 'px';
      ctxSub.style.top = Math.max(8, top) + 'px';
    }

    function openContextMenu(clientX, clientY, cPos) {
      if (!cPos) { closeContextMenu(); return; }
      const c = getCell(cPos.gx, cPos.gy);
      const p = getActivePropInCell(c);
      ctxMenu.innerHTML = '';
      ctxSub.style.display = 'none';

      // Bloco 1: Acoes rapidas (igual topo do Canva)
      ctxMenu.appendChild(makeMenuRow('🎯', 'Puxar p/ Pincel (Conta-gotas)', '', () => eyedropperFromCell(c), { disabled: !p && !c.tile }));
      ctxMenu.appendChild(makeMenuRow('📋', 'Copiar', 'Ctrl+C', () => copySelectedElement(), { disabled: !p && !c.tile }));
      ctxMenu.appendChild(makeMenuRow('📌', 'Colar', 'Ctrl+V', () => pasteCopiedElement(c.gx, c.gy), { disabled: !copiedElement }));
      ctxMenu.appendChild(makeMenuRow('📑', 'Duplicar', 'Ctrl+D', () => duplicateSelectedElement(), { disabled: !p && !c.tile }));
      ctxMenu.appendChild(makeMenuRow('🗑', 'Excluir camada de cima', 'DELETE', () => eraseCellAt(c.gx, c.gy)));

      addMenuDivider(ctxMenu);

      // Bloco 2: Camada > e Transformar >
      ctxMenu.appendChild(makeMenuRow('📚', 'Camada', '', null, {
        hasSubmenu: true,
        disabled: !p,
        onHoverSubmenu: (row) => showSubmenu(row, [
          { icon: '⤒', label: 'Trazer para a frente (Topo)', fn: () => sendPropToEdge('top') },
          { icon: '↑', label: 'Avancar 1 camada', shortcut: 'PgUp', fn: () => changePropZOrder(1) },
          { icon: '↓', label: 'Recuar 1 camada', shortcut: 'PgDn', fn: () => changePropZOrder(-1) },
          { icon: '⤓', label: 'Enviar para tras (Fundo)', fn: () => sendPropToEdge('bottom') }
        ])
      }));

      ctxMenu.appendChild(makeMenuRow('🔄', 'Transformar', '', null, {
        hasSubmenu: true,
        disabled: !p && !c.tile,
        onHoverSubmenu: (row) => showSubmenu(row, [
          { icon: '↻', label: 'Girar 90°', shortcut: 'Ctrl+→', fn: () => rotateCurrent(90) },
          { icon: '↺', label: 'Girar -90°', shortcut: 'Ctrl+←', fn: () => rotateCurrent(-90) },
          { icon: '⇄', label: 'Espelhar Horizontal', shortcut: 'Ctrl+I', fn: () => flipCurrent('x') },
          { icon: '⇅', label: 'Espelhar Vertical', shortcut: 'Ctrl+K', fn: () => flipCurrent('y') }
        ])
      }));

      if (p) {
        ctxMenu.appendChild(makeMenuRow(p.locked ? '🔓' : '🔒', p.locked ? 'Desbloquear prop' : 'Bloquear prop', '', () => {
          pushUndo();
          p.locked = !p.locked;
          saveQuicksave(doc);
          renderCanvaLayersPanel();
          narrate(p.locked ? 'Prop bloqueado contra exclusao acidental.' : 'Prop desbloqueado.');
        }));
      }

      addMenuDivider(ctxMenu);

      // Bloco 3: Sistema Tatico PLUTO 6 (Terreno/Submerso, Armadilha, Mensagem, Luz)
      const setTerr = (t) => updateCellFromInspector((cell) => {
        cell.terrain = t;
        const r = rulesForTerrain(t);
        cell.blocksMove = r.blocksMove; cell.blocksVision = r.blocksVision;
        cell.moveCost = r.moveCost; cell.submergedPct = r.submergedPct;
        cell.stealthMod = r.stealthMod; cell.coverType = r.coverType;
        narrate('Terreno alterado para: ' + t + '.');
      });

      ctxMenu.appendChild(makeMenuRow('🌊', 'Terreno / Submerso', '', null, {
        hasSubmenu: true,
        onHoverSubmenu: (row) => showSubmenu(row, [
          { icon: '⬜', label: 'Piso (Custo 1)', active: c.terrain === 'floor', fn: () => setTerr('floor') },
          { icon: '🧱', label: 'Parede (Cob. Alta)', active: c.terrain === 'wall', fn: () => setTerr('wall') },
          { icon: '🏛', label: 'Pilastra (Cob. Meia)', active: c.terrain === 'pillar', fn: () => setTerr('pillar') },
          { divider: true },
          { icon: '💧', label: 'Agua Rasa (30% subm, -1 furt)', active: c.terrain === 'water_shallow', fn: () => setTerr('water_shallow') },
          { icon: '🌊', label: 'Agua Funda (60% subm, +1 furt)', active: c.terrain === 'water_deep', fn: () => setTerr('water_deep') }
        ])
      }));

      const setTrap = (kind) => updateCellFromInspector((cell) => {
        cell.trap = kind ? { kind, triggered: false, revealed: false, rearm: false } : null;
        narrate(kind ? 'Armadilha "' + kind + '" definida.' : 'Armadilha removida.');
      });

      ctxMenu.appendChild(makeMenuRow('⚠️', 'Armadilha', '', null, {
        hasSubmenu: true,
        onHoverSubmenu: (row) => showSubmenu(row, [
          { icon: '✖', label: 'Nenhuma', active: !c.trap, fn: () => setTrap('') },
          { icon: '🔺', label: 'Espinhos', active: c.trap?.kind === 'spikes', fn: () => setTrap('spikes') },
          { icon: '🏹', label: 'Dardo', active: c.trap?.kind === 'dart', fn: () => setTrap('dart') },
          { icon: '✨', label: 'Runa', active: c.trap?.kind === 'rune', fn: () => setTrap('rune') },
          { icon: '🕳', label: 'Fosso', active: c.trap?.kind === 'pit', fn: () => setTrap('pit') }
        ])
      }));

      const curMsg = c.interactionMessage || '';
      ctxMenu.appendChild(makeMenuRow(
        '💬',
        curMsg ? 'Editar Msg ao Interagir...' : 'Adicionar Msg ao Interagir...',
        '',
        () => {
          const next = window.prompt('Mensagem exibida ao jogador ao interagir com (' + c.gx + ',' + c.gy + '):', curMsg);
          if (next === null) return;
          updateCellFromInspector((cell) => {
            cell.interactionMessage = next.trim();
            narrate(cell.interactionMessage ? 'Mensagem de interacao salva!' : 'Mensagem removida.');
          });
        }
      ));

      ctxMenu.appendChild(makeMenuRow(
        '💡',
        (c.light && c.light.enabled !== false) ? 'Desligar Luz' : 'Ligar Luz aqui',
        '',
        () => updateCellFromInspector((cell) => {
          cell.light = (cell.light && cell.light.enabled !== false)
            ? null
            : normalizeLight({ enabled: true, brightLevel: 0, dimLevel: 3, intensity: 50, color: '#fde047' });
          narrate(cell.light ? 'Luz ligada em (' + cell.gx + ',' + cell.gy + ')!' : 'Luz desligada.');
        })
      ));

      addMenuDivider(ctxMenu);

      ctxMenu.appendChild(makeMenuRow('🎨', 'Copiar estilo / regras', '', () => {
        copiedPropsTemplate = getActiveInspectorSpec();
        narrate('Regras taticas copiadas!');
      }));
      ctxMenu.appendChild(makeMenuRow('🖌', 'Colar regras aqui', '', () => {
        if (!copiedPropsTemplate) return;
        updateCellFromInspector((cell) => applySpecToCell(cell, copiedPropsTemplate));
        narrate('Regras coladas em (' + c.gx + ',' + c.gy + ').');
      }, { disabled: !copiedPropsTemplate }));

      ctxMenu.style.display = 'block';
      const mw = ctxMenu.offsetWidth || 260;
      const mh = ctxMenu.offsetHeight || 420;
      ctxMenu.style.left = Math.max(8, Math.min(clientX, window.innerWidth - mw - 8)) + 'px';
      ctxMenu.style.top = Math.max(8, Math.min(clientY, window.innerHeight - mh - 8)) + 'px';
    }

    // Painel de Camadas estilo Canva
    function getPropBounds(x, y, prop) {
      const w = prop?.w || 1;
      const h = prop?.h || 1;
      return { x0: x, x1: x + w - 1, y0: y - h + 1, y1: y };
    }

    function renderCanvaLayersPanel() {
      layerListEl.innerHTML = '';
      let items = getAllPropsSorted(true);

      if (layerFilterMode === 'overlap') {
        const selCell = getCell(selectedCoord.x, selectedCoord.y);
        const selProp = getActivePropInCell(selCell);
        const sb = selProp
          ? getPropBounds(selCell.gx, selCell.gy, selProp)
          : { x0: selectedCoord.x, x1: selectedCoord.x, y0: selectedCoord.y, y1: selectedCoord.y };
        items = items.filter((it) => {
          const b = getPropBounds(it.x, it.y, it.prop);
          return !(b.x1 < sb.x0 || b.x0 > sb.x1 || b.y1 < sb.y0 || b.y0 > sb.y1);
        });
      }

      if (!items.length) {
        const empty = document.createElement('div');
        empty.style.cssText = 'font-size:11px;color:#64748b;text-align:center;padding:10px 4px;';
        empty.textContent = layerFilterMode === 'overlap'
          ? 'Nenhum prop em sobreposicao aqui.'
          : 'Nenhum prop no mapa ainda.';
        layerListEl.appendChild(empty);
        return;
      }

      const basePx = doc.srcTilePx || 48;
      for (const item of items) {
        const isSel = item.x === selectedCoord.x && item.y === selectedCoord.y && (!selectedPropId || item.prop.id === selectedPropId);
        const card = document.createElement('div');
        card.draggable = true;
        card.style.cssText =
          'display:flex;align-items:center;gap:6px;padding:4px 6px;border-radius:6px;cursor:grab;' +
          'background:' + (isSel ? '#1e3a5f' : '#1e293b') + ';' +
          'border:1px solid ' + (isSel ? '#38bdf8' : '#334155') + ';';

        const handle = document.createElement('span');
        handle.textContent = '⋮⋮';
        handle.style.cssText = 'color:#94a3b8;font-weight:bold;user-select:none;font-size:13px;';

        const thumb = document.createElement('canvas');
        thumb.width = 30; thumb.height = 30;
        thumb.style.cssText = 'width:30px;height:30px;background:#0f172a;border-radius:4px;flex-shrink:0;image-rendering:pixelated;';
        const tctx = thumb.getContext('2d');
        tctx.imageSmoothingEnabled = false;
        const pImg = sheets[item.prop.sheetKey] || sheets.props || sheets.main;
        if (pImg) {
          const sw = (item.prop.w || 1) * basePx;
          const sh = (item.prop.h || 1) * basePx;
          const scale = Math.min(28 / sw, 28 / sh);
          const dw = sw * scale; const dh = sh * scale;
          drawTransformed(tctx, pImg, item.prop.sx * basePx, item.prop.sy * basePx, sw, sh, (30 - dw) / 2, (30 - dh) / 2, dw, dh, item.prop.rot, item.prop.flipX, item.prop.flipY);
        }

        const info = document.createElement('div');
        info.style.cssText = 'flex:1;min-width:0;font-size:11px;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
        info.textContent = (item.prop.locked ? '🔒 ' : '') + '(' + item.x + ',' + item.y + ') Z:' + item.z;

        const upBtn = document.createElement('button');
        upBtn.className = 'de-btn';
        upBtn.style.cssText = 'padding:1px 5px;font-size:10px;';
        upBtn.textContent = '↑';
        upBtn.onclick = (ev) => { ev.stopPropagation(); selectedCoord = { x: item.x, y: item.y }; selectedPropId = item.prop.id; changePropZOrder(1); };

        const dnBtn = document.createElement('button');
        dnBtn.className = 'de-btn';
        dnBtn.style.cssText = 'padding:1px 5px;font-size:10px;';
        dnBtn.textContent = '↓';
        dnBtn.onclick = (ev) => { ev.stopPropagation(); selectedCoord = { x: item.x, y: item.y }; selectedPropId = item.prop.id; changePropZOrder(-1); };

        const rmBtn = document.createElement('button');
        rmBtn.className = 'de-btn danger';
        rmBtn.style.cssText = 'padding:1px 5px;font-size:10px;';
        rmBtn.textContent = '✕';
        rmBtn.onclick = (ev) => { ev.stopPropagation(); selectedCoord = { x: item.x, y: item.y }; eraseCellAt(item.x, item.y, item.prop.id); };

        card.onclick = () => {
          selectedCoord = { x: item.x, y: item.y };
          selectedPropId = item.prop.id;
          setMode('inspect');
          syncInspector();
          renderStage();
        };

        card.ondragstart = (ev) => {
          dragLayerPropId = item.prop.id;
          card.style.opacity = '0.45';
          if (ev.dataTransfer) ev.dataTransfer.effectAllowed = 'move';
        };
        card.ondragend = () => { dragLayerPropId = null; card.style.opacity = '1'; };
        card.ondragover = (ev) => { ev.preventDefault(); card.style.borderColor = '#facc15'; };
        card.ondragleave = () => { card.style.borderColor = isSel ? '#38bdf8' : '#334155'; };
        card.ondrop = (ev) => {
          ev.preventDefault();
          if (!dragLayerPropId || dragLayerPropId === item.prop.id) return;
          const full = getAllPropsSorted(true);
          const fromIdx = full.findIndex(p => p.prop.id === dragLayerPropId);
          const toIdx = full.findIndex(p => p.prop.id === item.prop.id);
          if (fromIdx < 0 || toIdx < 0) return;

          pushUndo();
          const [moved] = full.splice(fromIdx, 1);
          full.splice(toIdx, 0, moved);
          const total = full.length;
          full.forEach((entry, idx) => {
            entry.prop.zIndex = total - 1 - idx;
            syncLegacyPropField(entry.cell);
          });
          selectedCoord = { x: moved.x, y: moved.y };
          selectedPropId = moved.prop.id;
          saveQuicksave(doc);
          syncInspector();
          renderStage();
          narrate('Camada reordenada! Prop (' + moved.x + ',' + moved.y + ') -> Z:' + moved.prop.zIndex);
        };

        card.append(handle, thumb, info, upBtn, dnBtn, rmBtn);
        layerListEl.appendChild(card);
      }
    }

    function populateSheetSelect(filterText) {
      const q = (filterText || '').trim().toLowerCase();
      sheetSel.innerHTML = '';
      for (const item of SHEET_CATALOG) {
        if (q && !item.label.toLowerCase().includes(q) && !item.key.toLowerCase().includes(q)) continue;
        const opt = document.createElement('option');
        opt.value = item.key;
        opt.textContent = item.label;
        sheetSel.appendChild(opt);
      }
      if (sheetSel.options.length > 0) {
        const hasCur = Array.from(sheetSel.options).some(o => o.value === sheetKey);
        if (hasCur) sheetSel.value = sheetKey;
        else { sheetKey = sheetSel.options[0].value; sheetSel.value = sheetKey; }
      }
    }
    populateSheetSelect('');
    sheetSearch.oninput = () => { populateSheetSelect(sheetSearch.value); ensureSheetLoaded(sheetKey); };

    async function ensureSheetLoaded(key) {
      if (!key || !DEFAULT_SHEETS[key]) return null;
      if (sheets[key]) { renderSheet(); return sheets[key]; }
      const img = await loadImg(DEFAULT_SHEETS[key]);
      sheets[key] = img;
      renderSheet();
      renderStage();
      renderCanvaLayersPanel();
      return img;
    }

    async function loadSheets() {
      const needed = new Set(['main', 'props', 'water', sheetKey]);
      for (let y = 0; y < doc.rows; y++) {
        for (let x = 0; x < doc.cols; x++) {
          const c = doc.cells[y]?.[x];
          if (c?.tile?.sheetKey) needed.add(c.tile.sheetKey);
          for (const p of (c?.props || [])) {
            if (p?.sheetKey) needed.add(p.sheetKey);
          }
        }
      }
      const keys = Array.from(needed).filter(k => DEFAULT_SHEETS[k]);
      const loaded = await Promise.all(keys.map(k => loadImg(DEFAULT_SHEETS[k])));
      keys.forEach((k, i) => { sheets[k] = loaded[i]; });
      renderSheet();
      renderStage();
      renderCanvaLayersPanel();
      narrate(SHEET_CATALOG.length + ' tilesets prontos! Botao direito abre o menu Canva.');
    }

    function stampTileOnCell(target, tileOffsetX, tileOffsetY, forcedTerrain) {
      const kind = getSheetKind(sheetKey);
      const useWater = kind === 'water';
      const nextTerrain = forcedTerrain || (useWater ? 'water_shallow' : 'floor');
      const r = rulesForTerrain(nextTerrain);
      const useSheetKey = kind === 'props' ? (DEFAULT_SHEETS.main ? 'main' : sheetKey) : sheetKey;
      const sx = picked.sx + (tileOffsetX % Math.max(1, picked.w));
      const sy = picked.sy + (tileOffsetY % Math.max(1, picked.h));
      const spriteRef = { sheet: DEFAULT_SHEETS[useSheetKey] || DEFAULT_SHEETS.main, sx, sy, w: 1, h: 1, rot: rotDeg, flipX, flipY };
      target.terrain = nextTerrain;
      target.blocksMove = r.blocksMove; target.blocksVision = r.blocksVision;
      target.moveCost = r.moveCost; target.submergedPct = r.submergedPct;
      target.stealthMod = r.stealthMod; target.coverType = r.coverType;
      target.sprite = spriteRef;
      target.tile = { sx, sy, rot: rotDeg, flipX, flipY, sheetKey: useSheetKey, sprite: spriteRef };
    }

    function applyRoomRect(start, end) {
      const x0 = Math.min(start.gx, end.gx), x1 = Math.max(start.gx, end.gx);
      const y0 = Math.min(start.gy, end.gy), y1 = Math.max(start.gy, end.gy);
      const w = x1 - x0 + 1, h = y1 - y0 + 1;
      const hasPerimeterWalls = w >= 3 && h >= 3;
      pushUndo();
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const cell = doc.cells[y][x];
          const isEdge = hasPerimeterWalls && (x === x0 || x === x1 || y === y0 || y === y1);
          if (isEdge) {
            const rw = rulesForTerrain('wall');
            cell.terrain = 'wall';
            cell.blocksMove = rw.blocksMove; cell.blocksVision = rw.blocksVision;
            cell.moveCost = rw.moveCost; cell.submergedPct = rw.submergedPct;
            cell.stealthMod = rw.stealthMod; cell.coverType = rw.coverType;
            cell.tile = null; cell.props = []; cell.prop = null; cell.sprite = null;
          } else {
            stampTileOnCell(cell, x - x0, y - y0);
          }
        }
      }
      saveQuicksave(doc); syncInspector(); renderStage();
      narrate(hasPerimeterWalls ? 'Sala ' + w + 'x' + h + ' criada!' : 'Corredor ' + w + 'x' + h + ' preenchido!');
    }

    function applyEraseRect(start, end) {
      const x0 = Math.min(start.gx, end.gx), x1 = Math.max(start.gx, end.gx);
      const y0 = Math.min(start.gy, end.gy), y1 = Math.max(start.gy, end.gy);
      pushUndo();
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const cell = doc.cells[y][x];
          cell.tile = null; cell.props = cell.props.filter(p => p.locked); syncLegacyPropField(cell); cell.sprite = null;
        }
      }
      saveQuicksave(doc); syncInspector(); renderStage();
    }

    function applyFloodFill(startX, startY) {
      const origin = doc.cells[startY]?.[startX];
      if (!origin) return;
      const matchTerrain = origin.terrain;
      const visited = new Set([startX + ',' + startY]);
      const queue = [[startX, startY]];
      pushUndo();
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      while (queue.length) {
        const [cx, cy] = queue.shift();
        stampTileOnCell(doc.cells[cy][cx], Math.abs(cx - startX), Math.abs(cy - startY));
        for (const [ox, oy] of dirs) {
          const nx = cx + ox, ny = cy + oy;
          if (nx < 0 || ny < 0 || nx >= doc.cols || ny >= doc.rows) continue;
          const k = nx + ',' + ny;
          if (!visited.has(k) && doc.cells[ny][nx].terrain === matchTerrain) {
            visited.add(k); queue.push([nx, ny]);
          }
        }
      }
      saveQuicksave(doc); syncInspector(); renderStage();
    }

    function commitCtrlBatch() {
      if (!ctrlBatchSet.size) return;
      const spec = getActiveInspectorSpec();
      pushUndo();
      for (const key of ctrlBatchSet) {
        const [xs, ys] = key.split(',');
        applySpecToCell(getCell(Number(xs), Number(ys)), spec);
      }
      ctrlBatchSet.clear();
      saveQuicksave(doc); syncInspector(); renderStage();
    }

    function refreshLibrary(selectId) {
      const list = readLibrary();
      libSel.innerHTML = '';
      if (!list.length) {
        const o = document.createElement('option');
        o.value = ''; o.textContent = '(Nenhum cenario salvo)';
        libSel.appendChild(o);
        return;
      }
      for (const item of list) {
        const o = document.createElement('option');
        o.value = item.id;
        o.textContent = (item.name || item.id) + ' (' + item.cols + 'x' + item.rows + ')';
        if (selectId && item.id === selectId) o.selected = true;
        libSel.appendChild(o);
      }
    }

    function syncInspector() {
      const c = getCell(selectedCoord.x, selectedCoord.y);
      const p = getActivePropInCell(c);
      const { levelGrid } = computeLightingMap(doc);
      const litLevel = levelGrid[c.gy]?.[c.gx] || 'dark';
      const stealth = computeStealthModifier(doc, c, litLevel);
      const cov = p?.coverType || c.coverType || 'none';
      const l = c.light;

      coordLabel.textContent = 'Quadrado (' + c.gx + ', ' + c.gy + ')' + (c.props.length ? ' · ' + c.props.length + ' prop(s)' : '');
      terrainSel.value = c.terrain;
      propCoverSel.value = p?.coverType || '';
      blockMoveChk.checked = typeof p?.blocksMove === 'boolean' ? p.blocksMove : Boolean(c.blocksMove);
      blockVisChk.checked = typeof p?.blocksVision === 'boolean' ? p.blocksVision : Boolean(c.blocksVision);

      const curInt = l && typeof l.intensity === 'number' ? l.intensity : 50;
      const curBrightLvl = l && typeof l.brightLevel === 'number' ? l.brightLevel : 0;
      const curDimLvl = l && typeof l.dimLevel === 'number' ? l.dimLevel : 3;
      const bR = expRadiusFromLevel(curBrightLvl);
      const dR = expRadiusFromLevel(curDimLvl);

      lightEnabledChk.checked = Boolean(l && l.enabled !== false);
      lightColorInput.value = l?.color || '#fde047';
      lightBrightInput.value = String(curBrightLvl);
      lightBrightVal.textContent = bR === 0 ? '1 quad' : ('r ' + bR + 'q');
      lightDimInput.value = String(curDimLvl);
      lightDimVal.textContent = dR === 0 ? 'Off' : ('+' + dR + 'q');
      lightIntensityInput.value = String(curInt);
      lightIntensityVal.textContent = curInt + '%';

      trapSel.value = c.trap?.kind || '';
      noteInput.value = c.note || '';
      interactInput.value = c.interactionMessage || '';

      statusSummary.textContent =
        'Luz: ' + litLevel.toUpperCase() +
        ' | Mov: ' + (c.moveCost == null ? 'Bloq' : c.moveCost) +
        ' | Subm: ' + c.submergedPct + '%' +
        ' | Cob: ' + cov +
        ' | Furtiv: ' + (stealth >= 0 ? '+' + stealth : stealth) +
        (p ? ' | Prop Z:' + (p.zIndex || 0) : '');

      renderCanvaLayersPanel();
    }

    function syncAllUI() {
      nameInput.value = doc.name;
      colsInput.value = String(doc.cols);
      rowsInput.value = String(doc.rows);
      refreshLibrary(doc.id);
      syncInspector();
    }

    function updatePickInfo() {
      pickInfo.textContent =
        'Bloco (' + picked.sx + ',' + picked.sy + ') ' + picked.w + 'x' + picked.h +
        ' | Rot ' + rotDeg + '°' + (flipX ? ' H' : '') + (flipY ? ' V' : '');
    }

    function setMode(nextMode) {
      if (mode === 'inspect' && nextMode !== 'inspect' && ctrlBatchSet.size) commitCtrlBatch();
      areaDragStart = null; areaDragEnd = null;
      mode = nextMode;
      paintBtn.classList.toggle('active', mode === 'paint');
      roomBtn.classList.toggle('active', mode === 'room');
      fillBtn.classList.toggle('active', mode === 'fill');
      eraseAreaBtn.classList.toggle('active', mode === 'erase_area');
      removePrevBtn.classList.toggle('active', mode === 'remove_prev');
      inspectBtn.classList.toggle('active', mode === 'inspect');
    }

    function getSheetCellAt(clientX, clientY) {
      const img = sheets[sheetKey] || sheets.main;
      if (!img) return null;
      const basePx = doc.srcTilePx || 48;
      const px = Math.round(basePx * sheetZoom);
      const rect = sheetCv.getBoundingClientRect();
      const maxCols = Math.max(1, Math.floor(img.naturalWidth / basePx));
      const maxRows = Math.max(1, Math.floor(img.naturalHeight / basePx));
      return {
        sx: Math.max(0, Math.min(maxCols - 1, Math.floor((clientX - rect.left) / px))),
        sy: Math.max(0, Math.min(maxRows - 1, Math.floor((clientY - rect.top) / px)))
      };
    }

    function getStageCellAt(clientX, clientY) {
      const rect = stageCv.getBoundingClientRect();
      const T = doc.tilePx || 70;
      const gx = Math.floor(((clientX - rect.left - camX) / mapScale) / T);
      const gy = Math.floor(((clientY - rect.top - camY) / mapScale) / T);
      if (gx < 0 || gy < 0 || gx >= doc.cols || gy >= doc.rows) return null;
      return { gx, gy };
    }

    function renderSheet(dragRect) {
      const img = sheets[sheetKey] || sheets.main;
      const basePx = doc.srcTilePx || 48;
      if (!img) { sheetCv.width = 240; sheetCv.height = 120; return; }
      const cols = Math.max(1, Math.floor(img.naturalWidth / basePx));
      const rows = Math.max(1, Math.floor(img.naturalHeight / basePx));
      const px = Math.round(basePx * sheetZoom);
      sheetCv.width = cols * px; sheetCv.height = rows * px;

      const sctx = sheetCv.getContext('2d');
      sctx.imageSmoothingEnabled = false;
      sctx.drawImage(img, 0, 0, sheetCv.width, sheetCv.height);

      sctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      sctx.lineWidth = 1;
      for (let x = 0; x <= cols; x++) { sctx.beginPath(); sctx.moveTo(x * px + 0.5, 0); sctx.lineTo(x * px + 0.5, sheetCv.height); sctx.stroke(); }
      for (let y = 0; y <= rows; y++) { sctx.beginPath(); sctx.moveTo(0, y * px + 0.5); sctx.lineTo(sheetCv.width, y * px + 0.5); sctx.stroke(); }

      sctx.strokeStyle = '#facc15';
      sctx.lineWidth = 2;
      sctx.strokeRect(picked.sx * px + 1, picked.sy * px + 1, picked.w * px - 2, picked.h * px - 2);

      if (dragRect) {
        sctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        sctx.strokeStyle = '#38bdf8';
        sctx.lineWidth = 2;
        sctx.fillRect(dragRect.sx * px, dragRect.sy * px, dragRect.w * px, dragRect.h * px);
        sctx.strokeRect(dragRect.sx * px + 1, dragRect.sy * px + 1, dragRect.w * px - 2, dragRect.h * px - 2);
      }
    }

    function renderMapToContext(ctx, gridPx, optsRender) {
      const o = optsRender || {};
      const basePx = doc.srcTilePx || 48;
      const { levelGrid, colorGrid, intensityGrid } = computeLightingMap(doc);

      // 1) Camada Base: Chao + Paredes/Pilastras
      for (let y = 0; y < doc.rows; y++) {
        for (let x = 0; x < doc.cols; x++) {
          const cell = doc.cells[y][x];
          const px = x * gridPx;
          const py = y * gridPx;
          const isStructTerrain = cell.terrain === 'wall' || cell.terrain === 'pillar';

          if (layers.floor && !isStructTerrain) {
            let bg = '#233040';
            if (cell.terrain === 'water_shallow') bg = '#0e4a63';
            else if (cell.terrain === 'water_deep') bg = '#082638';
            ctx.fillStyle = bg;
            ctx.fillRect(px, py, gridPx, gridPx);
            if (cell.tile) {
              const tImg = sheets[cell.tile.sheetKey] || sheets.main;
              if (tImg) drawTransformed(ctx, tImg, cell.tile.sx * basePx, cell.tile.sy * basePx, basePx, basePx, px, py, gridPx, gridPx, cell.tile.rot, cell.tile.flipX, cell.tile.flipY);
            }
          } else {
            ctx.fillStyle = '#0b101a';
            ctx.fillRect(px, py, gridPx, gridPx);
          }

          if (layers.structure && isStructTerrain) {
            ctx.fillStyle = cell.terrain === 'pillar' ? '#2b2538' : '#111620';
            ctx.fillRect(px, py, gridPx, gridPx);
            if (cell.tile) {
              const tImg = sheets[cell.tile.sheetKey] || sheets.main;
              if (tImg) drawTransformed(ctx, tImg, cell.tile.sx * basePx, cell.tile.sy * basePx, basePx, basePx, px, py, gridPx, gridPx, cell.tile.rot, cell.tile.flipX, cell.tile.flipY);
            }
          }
        }
      }

      // 2) Camada Props (ordenados por zIndex ANTES da iluminacao)
      if (layers.structure) {
        const propList = getAllPropsSorted(false);
        for (const item of propList) {
          const p = item.prop;
          const pImg = sheets[p.sheetKey] || sheets.props || sheets.main;
          if (!pImg) continue;
          const pw = (p.w || 1) * gridPx;
          const ph = (p.h || 1) * gridPx;
          const dx = item.x * gridPx;
          const dy = item.y * gridPx + gridPx - ph;
          drawTransformed(ctx, pImg, p.sx * basePx, p.sy * basePx, (p.w || 1) * basePx, (p.h || 1) * basePx, dx, dy, pw, ph, p.rot, p.flipX, p.flipY);
        }
      }

      // 3) Iluminacao + Overlays + Notas + Grade
      const batchTint = o.isExport ? null : getPropertyTintColor(getActiveInspectorSpec());
      for (let y = 0; y < doc.rows; y++) {
        for (let x = 0; x < doc.cols; x++) {
          const cell = doc.cells[y][x];
          const px = x * gridPx;
          const py = y * gridPx;
          const litLevel = levelGrid[y]?.[x] || 'dark';
          const lColor = colorGrid[y]?.[x];
          const cellInt = intensityGrid[y]?.[x] || 0.5;

          if (litLevel === 'bright') {
            ctx.fillStyle = hexToRgba(lColor || '#fde047', 0.05 + 0.30 * cellInt);
            ctx.fillRect(px, py, gridPx, gridPx);
          } else if (litLevel === 'dim') {
            if (playerDarkMode) {
              const darkAlpha = Math.max(0.25, Math.min(0.90, 0.94 - cellInt * 1.35));
              ctx.fillStyle = 'rgba(2, 6, 23, ' + darkAlpha.toFixed(2) + ')';
              ctx.fillRect(px, py, gridPx, gridPx);
            }
            ctx.fillStyle = hexToRgba(lColor || '#fde047', 0.02 + 0.32 * cellInt);
            ctx.fillRect(px, py, gridPx, gridPx);
          } else {
            if (playerDarkMode) {
              ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
              ctx.fillRect(px, py, gridPx, gridPx);
            } else if (!o.isExport && !cleanArtMode && cell.terrain !== 'wall') {
              ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
              ctx.fillRect(px, py, gridPx, gridPx);
            }
          }

          if (!o.isExport && !cleanArtMode) {
            const cov = cell.prop?.coverType || cell.coverType;
            if (cov === 'half') { ctx.strokeStyle = 'rgba(74, 222, 128, 0.75)'; ctx.lineWidth = 2; ctx.strokeRect(px + 3, py + 3, gridPx - 6, gridPx - 6); }
            else if (cov === 'high') { ctx.strokeStyle = 'rgba(250, 204, 21, 0.85)'; ctx.lineWidth = 2; ctx.strokeRect(px + 3, py + 3, gridPx - 6, gridPx - 6); }

            if (cell.trap) { ctx.fillStyle = 'rgba(249, 115, 22, 0.36)'; ctx.fillRect(px + 9, py + 9, gridPx - 18, gridPx - 18); }

            if (cell.interactionMessage && cell.interactionMessage.trim()) {
              ctx.save();
              ctx.fillStyle = 'rgba(14, 165, 233, 0.92)';
              ctx.fillRect(px + gridPx - 22, py + gridPx - 20, 19, 17);
              ctx.fillStyle = '#ffffff';
              ctx.font = 'bold 11px sans-serif';
              ctx.fillText('💬', px + gridPx - 20, py + gridPx - 7);
              ctx.restore();
            }

            if (cell.light && cell.light.enabled !== false) {
              ctx.save();
              ctx.beginPath();
              ctx.arc(px + gridPx * 0.5, py + gridPx * 0.5, gridPx * 0.22, 0, Math.PI * 2);
              ctx.fillStyle = cell.light.color || '#fde047';
              ctx.fill();
              ctx.restore();
            }
          }

          if (!o.isExport && layers.notes && cell.note && cell.note.trim()) {
            const txt = cell.note.trim().slice(0, 12);
            ctx.save();
            ctx.font = 'bold 11px monospace';
            const tw = Math.min(gridPx - 6, ctx.measureText(txt).width + 8);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
            ctx.fillRect(px + 3, py + 3, tw, 17);
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 3, py + 3, tw, 17);
            ctx.fillStyle = '#e0f2fe';
            ctx.fillText(txt, px + 7, py + 15, gridPx - 12);
            ctx.restore();
          }

          if (!o.isExport && ctrlBatchSet.has(x + ',' + y)) {
            ctx.fillStyle = batchTint;
            ctx.fillRect(px, py, gridPx, gridPx);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.strokeRect(px + 2, py + 2, gridPx - 4, gridPx - 4);
          }

          if (o.withGrid !== false) {
            ctx.strokeStyle = o.isExport
              ? 'rgba(148, 163, 184, 0.28)'
              : (cleanArtMode ? 'rgba(148, 163, 184, 0.10)' : 'rgba(148, 163, 184, 0.22)');
            ctx.lineWidth = 1;
            ctx.strokeRect(px + 0.5, py + 0.5, gridPx - 1, gridPx - 1);
          }
        }
      }
    }

    function renderStage() {
      stageCv.width = stageCv.clientWidth || 800;
      stageCv.height = stageCv.clientHeight || 600;
      const ctx = stageCv.getContext('2d');
      const T = doc.tilePx || 70;

      ctx.fillStyle = '#070b12';
      ctx.fillRect(0, 0, stageCv.width, stageCv.height);

      ctx.save();
      ctx.translate(camX, camY);
      ctx.scale(mapScale, mapScale);
      ctx.imageSmoothingEnabled = false;

      renderMapToContext(ctx, T, { isExport: false, withGrid: true });

      if (areaDragStart && areaDragEnd && (mode === 'room' || mode === 'erase_area')) {
        const x0 = Math.min(areaDragStart.gx, areaDragEnd.gx), x1 = Math.max(areaDragStart.gx, areaDragEnd.gx);
        const y0 = Math.min(areaDragStart.gy, areaDragEnd.gy), y1 = Math.max(areaDragStart.gy, areaDragEnd.gy);
        const w = x1 - x0 + 1, h = y1 - y0 + 1;
        const rx = x0 * T, ry = y0 * T, rw = w * T, rh = h * T;
        ctx.fillStyle = mode === 'room' ? 'rgba(56, 189, 248, 0.20)' : 'rgba(239, 68, 68, 0.28)';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = mode === 'room' ? '#facc15' : '#f87171';
        ctx.lineWidth = 3;
        ctx.strokeRect(rx + 1.5, ry + 1.5, rw - 3, rh - 3);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(rx + 4, ry + 4, 62, 22);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 13px monospace'; ctx.fillText(w + 'x' + h, rx + 10, ry + 20);
      }

      const sel = getCell(selectedCoord.x, selectedCoord.y);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(sel.gx * T + 1.5, sel.gy * T + 1.5, T - 3, T - 3);

      ctx.restore();
    }

    function renderExportCanvas(gridPx, withGrid) {
      const off = document.createElement('canvas');
      off.width = doc.cols * gridPx;
      off.height = doc.rows * gridPx;
      const octx = off.getContext('2d');
      octx.imageSmoothingEnabled = false;
      octx.fillStyle = '#070b12';
      octx.fillRect(0, 0, off.width, off.height);
      renderMapToContext(octx, gridPx, { isExport: true, withGrid });
      return off;
    }

    function applyStageAction(gx, gy, isLeftClick) {
      if (gx < 0 || gy < 0 || gx >= doc.cols || gy >= doc.rows) return;
      const cellKey = gx + ',' + gy;

      if (mode === 'inspect') {
        if (isLeftClick && ctrlHolding) {
          ctrlBatchSet.add(cellKey);
          selectedCoord = { x: gx, y: gy };
          syncInspector(); renderStage();
          return;
        }
        selectedCoord = { x: gx, y: gy };
        selectedPropId = getCell(gx, gy).prop?.id || null;
        syncInspector(); renderStage();
        return;
      }

      if (mode === 'remove_prev') {
        if (!isLeftClick || lastPaintedCellKey === cellKey) return;
        lastPaintedCellKey = cellKey;
        selectedCoord = { x: gx, y: gy };
        eraseCellAt(gx, gy);
        return;
      }

      if (!isLeftClick || lastPaintedCellKey === cellKey) return;
      lastPaintedCellKey = cellKey;
      selectedCoord = { x: gx, y: gy };

      if (!strokeSaved) { pushUndo(); strokeSaved = true; }
      const baseCell = doc.cells[gy][gx];

      if (getSheetKind(sheetKey) === 'props') {
        const spriteRef = {
          sheet: DEFAULT_SHEETS[sheetKey] || DEFAULT_SHEETS.props,
          sx: picked.sx, sy: picked.sy, w: picked.w, h: picked.h,
          rot: rotDeg, flipX, flipY
        };
        if (baseCell.terrain === 'wall') {
          baseCell.terrain = 'floor';
          const r = rulesForTerrain('floor');
          baseCell.blocksMove = r.blocksMove; baseCell.blocksVision = r.blocksVision;
          baseCell.moveCost = r.moveCost; baseCell.submergedPct = r.submergedPct;
          baseCell.stealthMod = r.stealthMod; baseCell.coverType = r.coverType;
        }
        const newProp = normalizePropItem({
          ...spriteRef,
          sheetKey,
          zIndex: Math.min(100, getMaxZ() + 1),
          coverType: propCoverSel.value || 'half',
          blocksMove: blockMoveChk.checked,
          blocksVision: blockVisChk.checked,
          sprite: spriteRef
        });
        baseCell.props.push(newProp);
        syncLegacyPropField(baseCell);
        baseCell.sprite = spriteRef;
        selectedPropId = newProp.id;
      } else {
        for (let dy = 0; dy < picked.h; dy++) {
          for (let dx = 0; dx < picked.w; dx++) {
            const tx = gx + dx, ty = gy + dy;
            if (tx >= 0 && ty >= 0 && tx < doc.cols && ty < doc.rows) {
              stampTileOnCell(doc.cells[ty][tx], dx, dy);
            }
          }
        }
      }

      saveQuicksave(doc);
      syncInspector();
      renderStage();
    }

    // Eventos UI
    terrainSel.onchange = () => updateCellFromInspector((c) => {
      c.terrain = terrainSel.value;
      const r = rulesForTerrain(c.terrain);
      c.blocksMove = r.blocksMove; c.blocksVision = r.blocksVision;
      c.moveCost = r.moveCost; c.submergedPct = r.submergedPct;
      c.stealthMod = r.stealthMod; c.coverType = r.coverType;
    });
    propCoverSel.onchange = () => updateCellFromInspector((c) => {
      const p = getActivePropInCell(c);
      if (p) p.coverType = propCoverSel.value || undefined;
      c.coverType = propCoverSel.value || rulesForTerrain(c.terrain).coverType;
    });
    blockMoveChk.onchange = () => updateCellFromInspector((c) => {
      c.blocksMove = blockMoveChk.checked;
      const p = getActivePropInCell(c); if (p) p.blocksMove = blockMoveChk.checked;
    });
    blockVisChk.onchange = () => updateCellFromInspector((c) => {
      c.blocksVision = blockVisChk.checked;
      const p = getActivePropInCell(c); if (p) p.blocksVision = blockVisChk.checked;
    });

    const syncLightInputs = () => updateCellFromInspector((c) => { c.light = readLightForm(); });
    lightEnabledChk.onchange = syncLightInputs;
    lightColorInput.onchange = syncLightInputs;
    const onLightRangeLive = () => {
      const bR = expRadiusFromLevel(lightBrightInput.value);
      const dR = expRadiusFromLevel(lightDimInput.value);
      lightBrightVal.textContent = bR === 0 ? '1 quad' : ('r ' + bR + 'q');
      lightDimVal.textContent = dR === 0 ? 'Off' : ('+' + dR + 'q');
      lightIntensityVal.textContent = (Number(lightIntensityInput.value) || 50) + '%';
      if (!lightEnabledChk.checked) lightEnabledChk.checked = true;
      getCell(selectedCoord.x, selectedCoord.y).light = readLightForm();
      renderStage();
    };
    lightBrightInput.oninput = onLightRangeLive; lightBrightInput.onchange = syncLightInputs;
    lightDimInput.oninput = onLightRangeLive; lightDimInput.onchange = syncLightInputs;
    lightIntensityInput.oninput = onLightRangeLive; lightIntensityInput.onchange = syncLightInputs;

    trapSel.onchange = () => updateCellFromInspector((c) => {
      c.trap = trapSel.value ? { kind: trapSel.value, triggered: false, revealed: false, rearm: false } : null;
    });
    noteInput.onchange = () => updateCellFromInspector((c) => { c.note = noteInput.value.trim(); });
    interactInput.onchange = () => updateCellFromInspector((c) => { c.interactionMessage = interactInput.value.trim(); });

    copyPropsBtn.onclick = () => {
      copiedPropsTemplate = getActiveInspectorSpec();
      copyPropsBtn.textContent = 'Copiado!';
      setTimeout(() => { copyPropsBtn.textContent = 'Copiar Regras'; }, 800);
    };
    pastePropsBtn.onclick = () => {
      const spec = copiedPropsTemplate || getActiveInspectorSpec();
      updateCellFromInspector((c) => applySpecToCell(c, spec));
    };

    darkModeBtn.onclick = () => {
      playerDarkMode = !playerDarkMode;
      darkModeBtn.classList.toggle('active', playerDarkMode);
      darkModeBtn.textContent = playerDarkMode ? 'Modo Escuro: ON' : 'Modo Escuro: OFF';
      renderStage();
    };
    cleanArtBtn.onclick = () => {
      cleanArtMode = !cleanArtMode;
      cleanArtBtn.classList.toggle('active', cleanArtMode);
      cleanArtBtn.textContent = cleanArtMode ? 'Arte Limpa: ON' : 'Arte Limpa: OFF';
      renderStage();
    };

    sheetSel.onchange = () => {
      sheetKey = sheetSel.value;
      picked = { sx: 0, sy: 0, w: 1, h: 1 };
      selectingSheet = false; sheetDragStart = null;
      sheetSel.blur();
      updatePickInfo();
      ensureSheetLoaded(sheetKey);
    };
    sheetCv.onmousedown = (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const pos = getSheetCellAt(e.clientX, e.clientY);
      if (!pos) return;
      selectingSheet = true;
      sheetDragStart = pos;
      picked = { sx: pos.sx, sy: pos.sy, w: 1, h: 1 };
      if (mode !== 'room' && mode !== 'fill') setMode('paint');
      updatePickInfo();
      renderSheet({ sx: pos.sx, sy: pos.sy, w: 1, h: 1 });
    };
    zoomBtn.onclick = () => { sheetZoom = sheetZoom === 1 ? 1.5 : (sheetZoom === 1.5 ? 2 : 1); renderSheet(); };

    paintBtn.onclick = () => setMode('paint');
    roomBtn.onclick = () => setMode('room');
    fillBtn.onclick = () => setMode('fill');
    eraseAreaBtn.onclick = () => setMode('erase_area');
    removePrevBtn.onclick = () => setMode('remove_prev');
    inspectBtn.onclick = () => setMode('inspect');
    rotBtn.onclick = () => rotateCurrent(90);
    flipHBtn.onclick = () => flipCurrent('x');
    flipVBtn.onclick = () => flipCurrent('y');
    undoBtn.onclick = undo;
    redoBtn.onclick = redo;

    resizeBtn.onclick = () => {
      const nc = Math.max(6, Math.min(64, Number(colsInput.value) || 16));
      const nr = Math.max(6, Math.min(64, Number(rowsInput.value) || 23));
      pushUndo();
      doc.cells = Array.from({ length: nr }, (_, y) =>
        Array.from({ length: nc }, (_, x) => doc.cells[y]?.[x] ? makeCellObject(x, y, doc.cells[y][x]) : makeCellObject(x, y, { terrain: 'wall' }))
      );
      doc.cols = nc; doc.rows = nr;
      selectedCoord = { x: Math.min(selectedCoord.x, nc - 1), y: Math.min(selectedCoord.y, nr - 1) };
      saveQuicksave(doc); syncInspector(); renderStage();
    };
    nameInput.onchange = () => { doc.name = nameInput.value.trim() || 'Cenario de Mesa'; saveQuicksave(doc); };

    saveBtn.onclick = () => {
      doc.name = nameInput.value.trim() || 'Cenario de Mesa';
      const payload = docToExportPayload(doc);
      const list = readLibrary();
      const idx = list.findIndex(x => x.id === doc.id);
      if (idx >= 0) list[idx] = payload; else list.push(payload);
      writeLibrary(list); saveQuicksave(doc); refreshLibrary(doc.id);
      saveBtn.textContent = 'Salvo!';
      setTimeout(() => { saveBtn.textContent = 'Salvar'; }, 800);
    };
    loadBtn.onclick = () => {
      const found = readLibrary().find(x => x.id === libSel.value);
      if (!found) return;
      pushUndo(); doc = normalizeDoc(found);
      selectedCoord = { x: 0, y: 0 }; selectedPropId = null; ctrlBatchSet.clear();
      saveQuicksave(doc); syncAllUI(); loadSheets();
    };
    jsonBtn.onclick = () => {
      doc.name = nameInput.value.trim() || 'Cenario de Mesa';
      const payload = docToExportPayload(doc);
      jsonArea.value = JSON.stringify(payload, null, 2);
      const fname = (doc.name || 'cenario_mesa').toLowerCase().replace(/[^a-z0-9_-]+/g, '_') + '.json';
      downloadJsonFile(fname, payload);
    };
    exportPngBtn.onclick = () => {
      const gridPx = Number(vttResSel.value) || 70;
      const withGrid = Boolean(vttGridChk.checked);
      const off = renderExportCanvas(gridPx, withGrid);
      const safeName = (doc.name || 'cenario_mesa').toLowerCase().replace(/[^a-z0-9_-]+/g, '_');
      downloadDataUrl(safeName + '_' + gridPx + 'px' + (withGrid ? '_grid' : '_nogrid') + '.png', off.toDataURL('image/png'));
    };
    exportUvttBtn.onclick = () => {
      const gridPx = Number(vttResSel.value) || 70;
      const withGrid = Boolean(vttGridChk.checked);
      const off = renderExportCanvas(gridPx, withGrid);
      const base64 = off.toDataURL('image/png').replace(/^data:image\/png;base64,/, '');
      const segs = computeWallSegments(doc);
      const uvttLights = [];
      for (let y = 0; y < doc.rows; y++) {
        for (let x = 0; x < doc.cols; x++) {
          const l = doc.cells[y][x].light;
          if (l && l.enabled !== false) {
            uvttLights.push({
              position: { x: x + 0.5, y: y + 0.5 },
              range: (l.brightRadius || 0) + (l.dimRadius || 0) + 0.5,
              intensity: (typeof l.intensity === 'number' ? l.intensity : 50) / 100,
              color: (l.color || '#fde047').replace('#', 'ff'),
              shadows: true
            });
          }
        }
      }
      const uvtt = {
        format: 0.3,
        resolution: { map_origin: { x: 0, y: 0 }, map_size: { x: doc.cols, y: doc.rows }, pixels_per_grid: gridPx },
        line_of_sight: segs.map(s => [{ x: s.x1, y: s.y1 }, { x: s.x2, y: s.y2 }]),
        objects_line_of_sight: [],
        portals: [],
        environment: { baked_lighting: false, ambient_light: playerDarkMode ? 'ff0a0f1c' : 'ffffffff' },
        lights: uvttLights,
        image: base64
      };
      const safeName = (doc.name || 'cenario_mesa').toLowerCase().replace(/[^a-z0-9_-]+/g, '_');
      downloadJsonFile(safeName + '_' + gridPx + 'px.dd2vtt', uvtt);
    };

    // Eventos do Palco + Menu de Contexto + Panning sem travar
    stageCv.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      selectingSheet = false; sheetDragStart = null;
      areaDragStart = null; areaDragEnd = null;
      painting = false; panning = false; panViaShift = false;
      const cPos = getStageCellAt(e.clientX, e.clientY);
      setMode('inspect');
      if (cPos) {
        selectedCoord = { x: cPos.gx, y: cPos.gy };
        selectedPropId = getCell(cPos.gx, cPos.gy).prop?.id || null;
        syncInspector();
        renderStage();
        openContextMenu(e.clientX, e.clientY, cPos);
        narrate('Menu estilo Canva aberto em (' + cPos.gx + ',' + cPos.gy + ')! Passe o mouse nas setas (›) para abrir submenus.');
      } else {
        closeContextMenu();
        narrate('Clique com o botao direito em cima de um quadrado do mapa para abrir o menu.');
      }
    });

    stageCv.onmousedown = (e) => {
      if (e.button === 2) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      closeContextMenu();
      if (e.button === 1 || (e.button === 0 && e.shiftKey)) {
        e.preventDefault();
        panning = true;
        panViaShift = e.button === 0 && e.shiftKey;
        lastMouse = { x: e.clientX, y: e.clientY };
        stageCv.style.cursor = 'grabbing';
        return;
      }
      const cellPos = getStageCellAt(e.clientX, e.clientY);
      if (!cellPos) return;

      if (e.button === 0 && (mode === 'room' || mode === 'erase_area')) {
        areaDragStart = cellPos; areaDragEnd = cellPos;
        selectedCoord = { x: cellPos.gx, y: cellPos.gy };
        renderStage();
        return;
      }
      if (e.button === 0 && mode === 'fill') {
        selectedCoord = { x: cellPos.gx, y: cellPos.gy };
        applyFloodFill(cellPos.gx, cellPos.gy);
        return;
      }
      painting = true;
      strokeSaved = false;
      lastPaintedCellKey = null;
      applyStageAction(cellPos.gx, cellPos.gy, e.button === 0);
    };

    function stopPanning() {
      panning = false;
      panViaShift = false;
      stageCv.style.cursor = '';
    }

    const onWinMouseDown = (e) => {
      if (e.button === 2) return;
      if (!ctxMenu.contains(e.target) && !ctxSub.contains(e.target)) closeContextMenu();
    };
    const onWinMouseMove = (e) => {
      if (!document.getElementById('dungeonEditionOverlay')) return;
      if (selectingSheet && sheetDragStart) {
        if ((e.buttons & 1) === 0) { selectingSheet = false; sheetDragStart = null; renderSheet(); return; }
        const cur = getSheetCellAt(e.clientX, e.clientY);
        if (cur) {
          renderSheet({
            sx: Math.min(sheetDragStart.sx, cur.sx),
            sy: Math.min(sheetDragStart.sy, cur.sy),
            w: Math.abs(cur.sx - sheetDragStart.sx) + 1,
            h: Math.abs(cur.sy - sheetDragStart.sy) + 1
          });
        }
        return;
      }
      if (panning) {
        const noButton = (e.buttons & 1) === 0 && (e.buttons & 4) === 0;
        if (noButton || (panViaShift && !e.shiftKey)) {
          stopPanning();
          return;
        }
        camX += e.clientX - lastMouse.x;
        camY += e.clientY - lastMouse.y;
        lastMouse = { x: e.clientX, y: e.clientY };
        renderStage();
        return;
      }
      if (areaDragStart && (mode === 'room' || mode === 'erase_area')) {
        const cur = getStageCellAt(e.clientX, e.clientY);
        if (cur) { areaDragEnd = cur; renderStage(); }
        return;
      }
      if (painting && (e.buttons & 1) === 1) {
        const cellPos = getStageCellAt(e.clientX, e.clientY);
        if (cellPos) applyStageAction(cellPos.gx, cellPos.gy, true);
      }
    };
    const onWinMouseUp = (e) => {
      if (selectingSheet && sheetDragStart) {
        const cur = getSheetCellAt(e.clientX, e.clientY) || sheetDragStart;
        picked = {
          sx: Math.min(sheetDragStart.sx, cur.sx),
          sy: Math.min(sheetDragStart.sy, cur.sy),
          w: Math.abs(cur.sx - sheetDragStart.sx) + 1,
          h: Math.abs(cur.sy - sheetDragStart.sy) + 1
        };
        updatePickInfo(); renderSheet();
      }
      if (areaDragStart && areaDragEnd && (mode === 'room' || mode === 'erase_area')) {
        if (mode === 'room') applyRoomRect(areaDragStart, areaDragEnd);
        else applyEraseRect(areaDragStart, areaDragEnd);
        areaDragStart = null; areaDragEnd = null;
      }
      selectingSheet = false; sheetDragStart = null;
      painting = false; strokeSaved = false; lastPaintedCellKey = null;
      stopPanning();
    };
    const onWinBlur = () => {
      selectingSheet = false; sheetDragStart = null;
      painting = false; areaDragStart = null; areaDragEnd = null;
      strokeSaved = false; lastPaintedCellKey = null;
      stopPanning();
      closeContextMenu();
    };
    const onWinKeyDown = (e) => {
      if (!document.getElementById('dungeonEditionOverlay')) return;
      if (e.key === 'Control') ctrlHolding = true;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeContextMenu();
        selectingSheet = false; sheetDragStart = null;
        areaDragStart = null; areaDragEnd = null;
        painting = false; stopPanning();
        setMode('inspect');
        renderSheet(); renderStage();
        return;
      }
      if (e.key === 'PageUp') { e.preventDefault(); changePropZOrder(1); return; }
      if (e.key === 'PageDown') { e.preventDefault(); changePropZOrder(-1); return; }
      if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); eraseCellAt(selectedCoord.x, selectedCoord.y); return; }

      if (e.ctrlKey || e.metaKey) {
        const k = e.key.toLowerCase();
        if (k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
        else if (k === 'y') { e.preventDefault(); redo(); }
        else if (k === 'c') { e.preventDefault(); copySelectedElement(); }
        else if (k === 'v') { e.preventDefault(); pasteCopiedElement(); }
        else if (k === 'd') { e.preventDefault(); duplicateSelectedElement(); }
        else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); rotateCurrent(90); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); rotateCurrent(-90); }
        else if (k === 'i') { e.preventDefault(); flipCurrent('x'); }
        else if (k === 'k') { e.preventDefault(); flipCurrent('y'); }
      }
    };
    const onWinKeyUp = (e) => {
      if (e.key === 'Shift' && panViaShift) stopPanning();
      if (e.key === 'Control') {
        ctrlHolding = false;
        if (mode === 'inspect' && ctrlBatchSet.size) commitCtrlBatch();
      }
    };

    window.addEventListener('mousedown', onWinMouseDown);
    window.addEventListener('mousemove', onWinMouseMove);
    window.addEventListener('mouseup', onWinMouseUp);
    window.addEventListener('blur', onWinBlur);
    window.addEventListener('keydown', onWinKeyDown);
    window.addEventListener('keyup', onWinKeyUp);

    stageCv.addEventListener('wheel', (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const rect = stageCv.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const oldScale = mapScale;
      const nextScale = Math.max(0.25, Math.min(2.5, +(oldScale + (e.deltaY < 0 ? 0.1 : -0.1)).toFixed(2)));
      if (nextScale === oldScale) return;
      const worldX = (mx - camX) / oldScale;
      const worldY = (my - camY) / oldScale;
      mapScale = nextScale;
      camX = mx - worldX * mapScale;
      camY = my - worldY * mapScale;
      renderStage();
      narrate('Zoom do mapa: ' + Math.round(mapScale * 100) + '% (Ctrl + Scroll).');
    }, { passive: false });

    closeBtn.onclick = () => {
      window.removeEventListener('mousedown', onWinMouseDown);
      window.removeEventListener('mousemove', onWinMouseMove);
      window.removeEventListener('mouseup', onWinMouseUp);
      window.removeEventListener('blur', onWinBlur);
      window.removeEventListener('keydown', onWinKeyDown);
      window.removeEventListener('keyup', onWinKeyUp);
      closeContextMenu();
      ctxMenu.remove();
      ctxSub.remove();
      if (ctrlBatchSet.size) commitCtrlBatch();
      saveQuicksave(doc);
      overlay.remove();
    };

    function teachPlutinho(el, msg) {
      if (!el) return;
      el.addEventListener('mouseenter', () => narrate(msg));
      el.addEventListener('focus', () => narrate(msg));
    }

    teachPlutinho(nameInput, 'Nome do cenario: usado ao salvar na biblioteca e nos arquivos PNG, UVTT e JSON.');
    teachPlutinho(colsInput, 'Largura da grade em quadrados (6 a 64). Clique em "Grade" para aplicar.');
    teachPlutinho(rowsInput, 'Altura da grade em quadrados (6 a 64). Clique em "Grade" para aplicar.');
    teachPlutinho(resizeBtn, 'Grade: redimensiona o mapa mantendo o que ja foi desenhado.');
    teachPlutinho(paintBtn, 'Pintar: carimba pisos, agua ou empilha props no mapa com o clique esquerdo.');
    teachPlutinho(roomBtn, 'Sala (Ret): arraste no mapa para criar uma sala ja com paredes automaticas nas bordas.');
    teachPlutinho(fillBtn, 'Balde: preenche de uma vez toda uma area continua com o tile escolhido.');
    teachPlutinho(eraseAreaBtn, 'Borracha Area: arraste um retangulo para limpar varios quadrados de uma vez.');
    teachPlutinho(removePrevBtn, 'Remover 1x1: apaga em camadas (1º Prop do topo -> 2º Piso -> 3º Marcadores).');
    teachPlutinho(inspectBtn, 'Selecionar (+Ctrl): clique para editar um quadrado, ou segure Ctrl e arraste para aplicar regras em lote.');
    teachPlutinho(darkModeBtn, 'Modo Escuro: alterna entre a visao do Mestre e a visao dos jogadores com luz dinamica.');
    teachPlutinho(cleanArtBtn, 'Arte Limpa: oculta bordas de cobertura, armadilhas e icones para ver so a arte do mapa.');
    teachPlutinho(rotBtn, 'Girar: rotaciona o prop/tile selecionado e o pincel em 90° (atalho: Ctrl + Setas).');
    teachPlutinho(flipHBtn, 'Espelhar H: inverte na horizontal o prop/tile selecionado (atalho: Ctrl + I).');
    teachPlutinho(flipVBtn, 'Espelhar V: inverte na vertical o prop/tile selecionado (atalho: Ctrl + K).');
    teachPlutinho(undoBtn, 'Desfazer: volta a ultima alteracao feita no mapa (atalho: Ctrl + Z).');
    teachPlutinho(redoBtn, 'Refazer: reaplica uma alteracao desfeita (atalho: Ctrl + Y).');
    teachPlutinho(saveBtn, 'Salvar: grava este mapa na sua biblioteca de Cenarios Salvos.');
    teachPlutinho(jsonBtn, 'JSON: baixa o arquivo tatico completo (grade, paredes, luzes, armadilhas e interacoes).');
    teachPlutinho(closeBtn, 'Fechar: salva o rascunho automatico e sai do editor.');

    teachPlutinho(sheetSearch, 'Filtrar tileset: digite parte do nome (ex: ruins, cave, B_, water) para achar rapido entre as ' + SHEET_CATALOG.length + ' folhas.');
    teachPlutinho(sheetSel, 'Seletor de Folhas: troque entre Pisos/Paredes, Props e Agua.');
    teachPlutinho(zoomBtn, 'Zoom Folha: alterna o tamanho dos tiles na paleta esquerda (1x, 1.5x ou 2x).');

    teachPlutinho(tabAllBtn, 'Camadas (Tudo): lista todos os props do mapa. Arraste os cartoes para mudar quem fica na frente!');
    teachPlutinho(tabOverlapBtn, 'Em sobreposicao: mostra apenas os props empilhados ou encostando no quadrado selecionado.');
    teachPlutinho(terrainSel, 'Terreno: define Piso, Parede, Pilastra, Agua Rasa (30% subm.) ou Agua Funda (60% subm.).');
    teachPlutinho(propCoverSel, 'Cobertura: sobrescreve a cobertura do prop/quadrado (Nenhuma, Meia ou Alta).');
    teachPlutinho(blockMoveLbl, 'Bloq. Passagem: impede tokens de entrarem neste quadrado.');
    teachPlutinho(blockVisLbl, 'Bloq. Visao: interrompe a luz dinamica e cria parede de linha de visao no UVTT.');
    teachPlutinho(lightEnabledLbl, 'Luz Dinamica: liga ou desliga uma fonte de luz neste quadrado.');
    teachPlutinho(lightColorInput, 'Cor da Luz: escolha a tonalidade da tocha, runa ou lanterna.');
    teachPlutinho(lightBrightInput, 'Luz Forte: comeca em 1 quadrado (centro) e aumenta o raio exponencialmente.');
    teachPlutinho(lightDimInput, 'Luz Fraca: aumenta exponencialmente com queda automatica de 40% -> 30% -> 20%.');
    teachPlutinho(lightIntensityInput, 'Intensidade: ajusta o brilho e a visibilidade no Modo Escuro (10% a 100%).');
    teachPlutinho(trapSel, 'Armadilha: espinhos, dardo, runa ou fosso (dispara ao entrar e nao rearma).');
    teachPlutinho(noteInput, 'Nota do Mestre: escreve uma etiqueta visivel no mapa (ex: Sala 1, Bau, Chefe).');
    teachPlutinho(interactInput, 'Msg ao Interagir: texto salvo no JSON para aparecer quando o jogador interagir com este quadrado.');
    teachPlutinho(copyPropsBtn, 'Copiar Regras: copia terreno, cobertura, bloqueio, luz e armadilha do quadrado atual.');
    teachPlutinho(pastePropsBtn, 'Colar Regras: aplica as regras copiadas no quadrado selecionado.');

    teachPlutinho(vttResSel, 'Resolucao VTT: escolha 70px (Roll20) ou 140px (HD / Foundry) por quadrado.');
    teachPlutinho(vttGridLbl, 'Grade VTT: marca se o PNG/UVTT exportado deve incluir as linhas da grade.');
    teachPlutinho(exportPngBtn, 'Exportar PNG: gera a imagem pronta do mapa com camadas e iluminacao.');
    teachPlutinho(exportUvttBtn, 'UVTT (.dd2vtt): exporta imagem + paredes de visao + luzes prontas para importar em VTTs.');
    teachPlutinho(libSel, 'Cenarios Salvos: escolha um mapa salvo anteriormente na biblioteca.');
    teachPlutinho(loadBtn, 'Carregar: abre o cenario selecionado na lista.');

    updatePickInfo();
    syncAllUI();
    loadSheets();
  }

  global.PLUTO6_OPEN_DUNGEON_EDITION = openDungeonEdition;
})(window);