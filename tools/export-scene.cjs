;(async()=>{
// Artwork export only. This is not a browser/DOM verification tool.
const fs=require('fs'),vm=require('vm'),path=require('path'),{createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
if(fs.existsSync('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))GlobalFonts.registerFromPath('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','Be Vietnam Pro');if(fs.existsSync('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))GlobalFonts.registerFromPath('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','Be Vietnam Pro');
const elements=new Map();function el(id){if(!elements.has(id)){const cv=createCanvas(id==='world'?1440:200,id==='world'?900:200);Object.assign(cv,{id,hidden:true,style:{},textContent:'',innerHTML:'',firstChild:{textContent:''},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},getBoundingClientRect(){return{width:700,height:350}},focus(){},setAttribute(){},addEventListener(){}});elements.set(id,cv)}return elements.get(id)}
const env={document:{getElementById:el,querySelectorAll:()=>[],querySelector:()=>el('modal-card'),body:el('body')},innerWidth:1440,innerHeight:900,devicePixelRatio:1,addEventListener(){},requestAnimationFrame(){},setTimeout:()=>0,clearTimeout(){},localStorage:{setItem(){},getItem(){return null}},console};env.window=env;vm.createContext(env);for(const file of ['characters.js','painted-art.js','world-art.js','origin-story.js','game.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist',file),'utf8'),env);
env.window.WarriorPaint.setAssets(await loadImage(path.join(__dirname,'../dist/assets/fire-evolution-clean.png')),await loadImage(path.join(__dirname,'../dist/assets/forest-cast-clean.png')),await loadImage(path.join(__dirname,'../dist/assets/origin-cast-clean.png')));env.window.WarriorWorld.setAssets(await loadImage(path.join(__dirname,'../dist/assets/forest-ground.webp')),await loadImage(path.join(__dirname,'../dist/assets/camp-structures.webp')),await loadImage(path.join(__dirname,'../dist/assets/forest-flora.webp')),await loadImage(path.join(__dirname,'../dist/assets/den-interiors.webp')),await loadImage(path.join(__dirname,'../dist/assets/forest-outcrop.webp')),await loadImage(path.join(__dirname,'../dist/assets/ground-moss.webp')),await loadImage(path.join(__dirname,'../dist/assets/ground-earth.webp')),await loadImage(path.join(__dirname,'../dist/assets/ground-water.webp')));
function shot(name,code){vm.runInContext(code,env);fs.writeFileSync(path.join(__dirname,'../production/qa/evidence/'+name+'.png'),el('world').toBuffer('image/png'))}
shot('title-artwork',"cam={x:2700,y:2600};clock=2;render();");
shot('game-world-artwork',"startGame();step(.04);render();");
shot('camp-overview-artwork',"W=2000;H=1400;canvas.width=W;canvas.height=H;zoom=.29;cam={x:3200,y:2600};clock=2;render();");
shot('camp-world-rig',"WarriorWorld.debug=true;render();");
vm.runInContext("WarriorWorld.debug=false;W=1200;H=850;canvas.width=W;canvas.height=H;zoom=1;",env);
for(const id of ['highrock','medicine','nursery','warriors','apprentices','elders','entrance']){
 shot(id+'-arrival-artwork',`{let s=WarriorWorld.find('${id}');player.x=s.entry.x;player.y=s.entry.y;cam={x:player.x,y:player.y-200};render();}`);
 shot(id+'-interior-artwork',`{let s=WarriorWorld.find('${id}');player.x=s.room.x;player.y=s.room.y;cam={x:player.x,y:player.y-140};render();}`);
}
for(const id of ['highrock','forest-ridge']){
 shot(id==='highrock'?'highrock-summit-artwork':'ridge-artwork',`{let t=WarriorWorld.surfaces.find(t=>t.id==='${id}'),p=t.summit;player.x=p.x;player.y=p.y;cam={x:player.x,y:player.y-125-p.z/.62};render();}`);
 shot(id+'-climbing-artwork',`{let t=WarriorWorld.surfaces.find(t=>t.id==='${id}'),p=t.path[2];player.x=p.x;player.y=p.y;cam={x:player.x,y:player.y-125-p.z/.62};render();}`);
}
shot('mobile-arrival-artwork',"W=390;H=844;canvas.width=W;canvas.height=H;zoom=.55;player.x=WarriorWorld.find('medicine').entry.x;player.y=WarriorWorld.find('medicine').entry.y;cam={x:player.x,y:player.y-150};render();");
console.log('PASS: runtime Canvas artwork exported for all seven arrivals/interiors, both climb paths/summits and mobile framing. These are artwork exports, not browser UI screenshots.');
})().catch(e=>{console.error(e);process.exitCode=1});
