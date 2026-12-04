;(async()=>{
// Repeatable native CPU profile. This is not browser FPS measurement.
const fs=require('fs'),vm=require('vm'),path=require('path'),{createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
if(fs.existsSync('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))GlobalFonts.registerFromPath('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','Be Vietnam Pro');if(fs.existsSync('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))GlobalFonts.registerFromPath('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','Be Vietnam Pro');
const elements=new Map();function el(id){if(!elements.has(id)){const cv=createCanvas(id==='world'?1440:200,id==='world'?900:200);Object.assign(cv,{id,hidden:true,style:{},textContent:'',innerHTML:'',firstChild:{textContent:''},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},getBoundingClientRect(){return{width:700,height:350}},focus(){},setAttribute(){},addEventListener(){}});elements.set(id,cv)}return elements.get(id)}
const env={document:{getElementById:el,querySelectorAll:()=>[],querySelector:()=>el('modal-card'),body:el('body')},innerWidth:1440,innerHeight:900,devicePixelRatio:1,addEventListener(){},requestAnimationFrame(){},setTimeout:()=>0,clearTimeout(){},localStorage:{setItem(){},getItem(){return null}},console};env.window=env;vm.createContext(env);for(const file of ['characters.js','painted-art.js','world-art.js','origin-story.js','game.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,process.argv.includes('--baseline')&&file!=='characters.js'&&file!=='origin-story.js'?'../tests/perf/baseline':'../dist',file),'utf8'),env);
env.window.WarriorPaint.setAssets(await loadImage(path.join(__dirname,'../dist/assets/fire-evolution-clean.png')),await loadImage(path.join(__dirname,'../dist/assets/forest-cast-clean.png')),await loadImage(path.join(__dirname,'../dist/assets/origin-cast-clean.png')));env.window.WarriorWorld.setAssets(await loadImage(path.join(__dirname,'../dist/assets/forest-ground.webp')),await loadImage(path.join(__dirname,'../dist/assets/camp-structures.webp')),await loadImage(path.join(__dirname,'../dist/assets/forest-flora.webp')),await loadImage(path.join(__dirname,'../dist/assets/den-interiors.webp')),await loadImage(path.join(__dirname,'../dist/assets/forest-outcrop.webp')),await loadImage(path.join(__dirname,'../dist/assets/ground-moss.webp')),await loadImage(path.join(__dirname,'../dist/assets/ground-earth.webp')),await loadImage(path.join(__dirname,'../dist/assets/ground-water.webp')));

const {performance}=require('node:perf_hooks');env.performance=performance;
const totals={},calls={};for(const key of ['terrain','tree','grass','prop','atmosphere','map','meadow','interior']){const fn=env.WarriorWorld[key];env.WarriorWorld[key]=(...args)=>{const t=performance.now(),r=fn(...args);totals[key]=(totals[key]||0)+performance.now()-t;calls[key]=(calls[key]||0)+1;return r}}
const draw=env.WarriorArt.draw;env.WarriorArt.draw=(...args)=>{const t=performance.now(),r=draw(...args);totals.characters=(totals.characters||0)+performance.now()-t;calls.characters=(calls.characters||0)+1;return r};
const result={kind:'native Canvas CPU including readback; not browser FPS',warmupFrames:8,samples:12,scenes:[]};
vm.runInContext('startGame();step(.04);',env);
for(const [name,setup]of [
 ['camp-idle','moving=false;cam={x:2800,y:2375}'],
 ['camp-walk','moving=true;cam={x:2800,y:2375}'],
 ['forest-run','player.x=5000;player.y=3200;moving=true;running=true;cam={x:5000,y:3075}']]){
 vm.runInContext(setup,env);const coldStart=performance.now();vm.runInContext('render();c.getImageData(0,0,1,1)',env);const firstFrameMs=performance.now()-coldStart;for(let i=0;i<8;i++)vm.runInContext('gameTime+=.016;clock+=.016;render();c.getImageData(0,0,1,1)',env);
 for(const k of Object.keys(totals)){totals[k]=0;calls[k]=0}const samples=[];
 for(let i=0;i<12;i++){const t=performance.now();vm.runInContext('gameTime+=.016;clock+=.016;render();c.getImageData(0,0,1,1)',env);samples.push(performance.now()-t)}
 samples.sort((a,b)=>a-b);result.scenes.push({name,firstFrameMs,cache:env.WarriorRasterCache?.stats()||null,meanMs:samples.reduce((a,b)=>a+b,0)/samples.length,p50Ms:samples[6],p95Ms:samples[11],perFrameMs:Object.fromEntries(Object.entries(totals).map(([k,v])=>[k,v/12])),callsPerFrame:Object.fromEntries(Object.entries(calls).map(([k,v])=>[k,v/12]))});
}
const output=process.argv[2];if(output)fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
})().catch(e=>{console.error(e);process.exitCode=1});
