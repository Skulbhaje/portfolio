export const themes = [
 {id:'system',name:'System',description:'Follow device',bg:'#f6f5fb',surface:'#fff',ink:'#1d2035',accent:'#6652d6'},
 {id:'lavender',name:'Lavender',description:'Soft violet',bg:'#f6f5fb',surface:'#fff',ink:'#1d2035',accent:'#6652d6'},
 {id:'rose',name:'Rose Quartz',description:'Blush and berry',bg:'#fff3f7',surface:'#fff',ink:'#3e1c31',accent:'#ad2c62'},
 {id:'mint',name:'Mint Fresh',description:'Quiet green',bg:'#eff9f4',surface:'#fff',ink:'#163b30',accent:'#087659'},
 {id:'sky',name:'Blue Horizon',description:'Cloud blue',bg:'#f0f7fc',surface:'#fff',ink:'#172e4c',accent:'#245cba'},
 {id:'coral',name:'Coral Sunrise',description:'Warm clay',bg:'#fff5ee',surface:'#fff',ink:'#3c241c',accent:'#a34428'},
 {id:'plum',name:'Plum Night',description:'Violet dark',bg:'#191624',surface:'#252135',ink:'#f3efff',accent:'#baaaff'},
 {id:'aurora',name:'Midnight Aurora',description:'Deep navy',bg:'#0d1729',surface:'#17263b',ink:'#e8f1ff',accent:'#85e6d4'},
 {id:'ocean',name:'Ocean Depths',description:'Dark teal',bg:'#0a2327',surface:'#133239',ink:'#f0fcfb',accent:'#80e2d0'},
 {id:'forest',name:'Evergreen',description:'Dark green',bg:'#10251d',surface:'#1c382c',ink:'#edfff1',accent:'#90d8a2'},
 {id:'ember',name:'Ember Glow',description:'Charcoal warm',bg:'#261a18',surface:'#382825',ink:'#fff1e8',accent:'#ffad85'},
 {id:'carbon',name:'Carbon',description:'True black',bg:'#101014',surface:'#1c1c23',ink:'#f5f5f9',accent:'#f5d87a'}
];
export const accents = [{name:'Violet',light:'#6652d6',dark:'#baaaff'},{name:'Lilac',light:'#8743bd',dark:'#d9adff'},{name:'Rose',light:'#b52869',dark:'#ffa1c7'},{name:'Ocean',light:'#195bbd',dark:'#8cbcff'},{name:'Mint',light:'#087659',dark:'#80e2d0'},{name:'Amber',light:'#9b4e0a',dark:'#ffcd85'}];
export type Prefs={theme:string; accent:string; size:string; contrast:string; motion:string; font:boolean; underline:boolean; spacing:boolean; cursor:boolean; sound:boolean};
export const defaults:Prefs={theme:'system',accent:'default',size:'normal',contrast:'normal',motion:'system',font:false,underline:false,spacing:false,cursor:false,sound:true};
