;(async()=>{
// Artwork export only. This is not a browser/DOM verification tool.
const fs=require('fs'),vm=require('vm'),path=require('path'),{createCanvas,loadImage}=require('@napi-rs/canvas');
const elements=new Map();function el(id){if(!elements.has(id)){const cv=createCanvas(id==='world'?1440:200,id==='world'?900:200);Object.assign(cv,{id,hidden:true,style:{},textContent:'',innerHTML:'',firstChild:{textContent:''},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},getBoundingClientRect(){return{width:700,height:350}},focus(){},setAttribute(){},addEventListener(){}});elements.set(id,cv)}return elements.get(id)}
const env={document:{getElementById:el,querySelectorAll:()=>[],querySelector:()=>el('modal-card'),body:el('body')},innerWidth:1440,innerHeight:900,devicePixelRatio:1,addEventListener(){},requestAnimationFrame(){},setTimeout:()=>0,clearTimeout(){},localStorage:{setItem(){},getItem(){return null}},console};env.window=env;vm.createContext(env);for(const file of ['characters.js','game.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist',file),'utf8'),env);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/painted-art.js'),'utf8'),env);env.window.WarriorPaint.setAssets(await loadImage(path.join(__dirname,'../dist/assets/fire-evolution.png')),await loadImage(path.join(__dirname,'../dist/assets/forest-cast.png')));vm.runInContext("clock=2;render();",env);fs.writeFileSync(path.join(__dirname,'../production/qa/evidence/title-artwork.png'),el('world').toBuffer('image/png'));
vm.runInContext("startGame();step(.04);render();",env);fs.writeFileSync(path.join(__dirname,'../production/qa/evidence/game-world-artwork.png'),el('world').toBuffer('image/png'));
console.log('PASS: actual Canvas renderer executed for title and game world; artwork exports written (DOM/UI not assessed)');

})().catch(e=>{console.error(e);process.exitCode=1});
