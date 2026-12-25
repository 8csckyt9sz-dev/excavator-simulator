export const companyRoles790={
 electric790:{label:'電気工事会社',icon:'電',kind:'electric',note:'信号、街灯、電柱と電線を整備。',wall:0xc5cbd0,color:0xc49a42},
 civil790:{label:'土木会社',icon:'土',kind:'civil',note:'道路の測量・造成・路盤を施工。舗装会社へ引き渡す。',wall:0xc9bba3,color:0x94703c},
 paving790:{label:'舗装会社',icon:'舗',kind:'paving',note:'土木会社が完成させた路盤だけを舗装。',wall:0x9da6aa,color:0x334b58},
 paint790:{label:'塗装会社',icon:'塗',kind:'paint',note:'建物の外装仕上げと新設道路の区画線を担当。',wall:0xd4d4ca,color:0x3f778d},
 demolition790:{label:'解体会社',icon:'解',kind:'demolition',note:'プレイヤーが指定した撤去だけを担当。',wall:0xbab1a5,color:0x785644},
 waterworks790:{label:'水道会社',icon:'水',kind:'water',note:'接続された道路の上水道管を整備。',wall:0xd1dce3,color:0x327a9d},
 sewerworks790:{label:'下水道会社',icon:'下',kind:'sewer',note:'接続された道路の下水道管を整備。',wall:0xbebeb6,color:0x756f59},
 exterior790:{label:'外構会社',icon:'庭',kind:'exterior',note:'駐車場、アプローチ、植栽、フェンスの仕上げを担当。',wall:0xc5c9b4,color:0x4a8058}
};
export const newPlaces790={
 supermarket790:{label:'スーパーマーケット',icon:'食',level:2,price:5800000,w:34,d:38,floors:1,kind:'supermarket',wall:0xd6d8d0,color:0x386d49,area:38,visit:7.8,sign:'桜川フレッシュ'},
 salon790:{label:'理美容店',icon:'髪',level:1,price:1100000,w:12,d:17,floors:1,kind:'salon',wall:0xe5dcc7,color:0x774c52,area:30,visit:4.2,sign:'Hair Salon SAKURA'},
 laundry790:{label:'コインランドリー',icon:'洗',level:1,price:1250000,w:14,d:18,floors:1,kind:'laundry',wall:0xe4e0d4,color:0x2d8297,area:85,visit:7,sign:'コインランドリー'},
 hotel790:{label:'ビジネスホテル',icon:'宿',level:3,price:9200000,w:26,d:32,floors:7,kind:'hotel',wall:0xc4bcad,color:0x4a536b,area:100,visit:1.7,sign:'HOTEL SAKURAGAWA'},
 homeCenter790:{label:'ホームセンター',icon:'工',level:3,price:8500000,w:42,d:40,floors:1,kind:'homecenter',wall:0xbbc2c2,color:0xb97137,area:65,visit:6.5,sign:'くらしのホームセンター'},
 clinic790:{label:'診療所',icon:'医',level:2,price:3400000,w:20,d:24,floors:2,kind:'clinic',wall:0xe5e6db,color:0x50958d,area:48,visit:4.0,sign:'桜川クリニック'},
 repair790:{label:'自動車整備工場',icon:'車',level:2,price:3000000,w:26,d:29,floors:1,kind:'repair',wall:0xbac0c4,color:0x546d82,area:45,visit:2.5,sign:'桜川オートサービス'},
 familyRestaurant790:{label:'ファミリーレストラン',icon:'餐',level:2,price:3500000,w:26,d:26,floors:1,kind:'familyrestaurant',wall:0xd9c4a3,color:0xa04436,area:36,visit:6.1,sign:'ファミリーダイニング'}
};
export const newRetail790=new Set(['supermarket790','salon790','laundry790','homeCenter790','clinic790','familyRestaurant790']);
export const ROAD_PHASE790={earth:'造成・路盤工事',base:'路盤完成・舗装待ち',pipes:'上下水道管の埋設',pave:'舗装工事',paint:'区画線・仕上げ工事'};
export const roadJobStep790=(job,now,paver)=>job.phase==='earth'&&now>=job.due?'base':job.phase==='base'&&paver?'pave':job.phase==='pipes'&&now>=job.due?'base':job.phase==='pave'&&now>=job.due?(job.paintId?'paint':'complete'):job.phase==='paint'&&now>=job.due?'complete':job.phase;
