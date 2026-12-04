'use strict';
const sharp=require('sharp'),path=require('node:path');
(async()=>{
 const base=path.resolve(__dirname,'../assets/environment-sources'),out=path.resolve(__dirname,'../dist/assets');
 for(const [name,left]of [['ground-moss',0],['ground-earth',887]])await sharp(path.join(base,'glade-ground-materials.png')).extract({left,top:0,width:887,height:887}).resize(512,512).webp({quality:92}).toFile(path.join(out,name+'.webp'));
 await sharp(path.join(base,'forest-ground.png')).extract({left:220,top:270,width:40,height:130}).resize(80,260).webp({quality:92}).toFile(path.join(out,'ground-water.webp'));
 await sharp(path.join(base,'forest-outcrop.png')).webp({quality:92,alphaQuality:100,effort:6}).toFile(path.join(out,'forest-outcrop.webp'));
 await sharp(path.join(base,'glade-flora.png')).webp({quality:94,alphaQuality:100,effort:6}).toFile(path.join(out,'forest-flora.webp'));
 console.log('Prepared fixed-scale ground materials and intact outcrop');
})().catch(e=>{console.error(e);process.exitCode=1});
