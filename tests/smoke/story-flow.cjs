const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const elements=new Map();const draw=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})});function el(id){if(!elements.has(id))elements.set(id,{id,hidden:true,style:{},textContent:'',innerHTML:'',firstChild:{textContent:''},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},getBoundingClientRect(){return {width:650,height:350}},getContext:()=>draw,focus(){},setAttribute(){},addEventListener(){},width:160,height:160});return elements.get(id)}
let storage={};const context={document:{getElementById:el,querySelectorAll:()=>[],querySelector:()=>el('modal-card'),body:el('body')},innerWidth:1440,innerHeight:900,devicePixelRatio:1,addEventListener(){},requestAnimationFrame(){},setTimeout:()=>0,clearTimeout(){},localStorage:{setItem:(k,v)=>storage[k]=v,getItem:k=>storage[k]},console,draw};context.window=context;vm.createContext(context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/characters.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/painted-art.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/game.js'),'utf8'),context);
vm.runInContext(`
function check(ok,msg){if(!ok)throw Error(msg)}
function advance(n=30){for(let k=0;k<n;k++)step(.04)}
save();check(!localStorage.getItem(SAVE),'Intro must not overwrite a saved game');
startGame();check(player.stage===0,'Start');
player.x=1120;player.y=700;interact();check(paused,'Dialog pauses play');nextDialog();nextDialog();check(player.stage===1&&!paused,'Bluestar starts hunt');
for(let i=0;i<3;i++){player.x=prey[i].x;player.y=prey[i].y;clock+=1;attack();advance()}
check(player.prey===3,'Hunt count');nextDialog();nextDialog();check(player.stage===2,'Herb quest');
for(let i=0;i<3;i++){player.x=herbs[i].x;player.y=herbs[i].y;interact()}
check(player.plants===3,'Herb count');nextDialog();nextDialog();check(player.stage===3,'Border quest');
player.x=enemy.x;player.y=enemy.y;player.energy=100;enemy.cool=100;for(let i=0;i<4;i++){clock+=1;attack();advance()}
check(enemy.hp===0&&player.stage===4,'Combat victory');player.hp=50;heal();check(player.hp===85&&player.herbs===2,'Healing');
player.x=1120;player.y=700;interact();nextDialog();nextDialog();check(player.stage===5,'Story complete');closeModal();save();const saved=localStorage.getItem(SAVE);startGame(true);check(player.stage===5&&player.hp===85,'Resume progress');
render();mapModal();closeModal();journal();closeModal();credits();closeModal();check(!!saved,'Persisted');
player.energy=100;jump();check(action.kind==='jump','Jump begins');advance(8);check(WarriorArt.sample('jump',0,action.time/action.duration).lift>30,'Jump lift');advance();check(!action,'Jump lands');
keys.c=true;check(playerMotion()==='stalk','Stalk input');keys.c=false;keys.d=true;keys.Shift=true;advance(2);check(playerMotion()==='run','Run input');keys={};advance();check(playerMotion()==='idle','Idle after release');
attack();let frozen=action.time;paused=true;advance();check(action.time===frozen,'Pause freezes action');paused=false;advance();
startGame();player.stage=1;player.x=prey[0].x-45;player.y=prey[0].y;attack();check(action.kind==='pounce','Hunting uses pounce clip');check(prey[0].alive,'No catch before contact');let first=action;attack();check(action===first,'Actions cannot stack');advance(4);check(prey[0].alive,'Wind-up preserves prey');advance(15);check(!prey[0].alive,'Catch at contact');advance();
startGame();player.stage=3;player.x=enemy.x;player.y=enemy.y;enemy.cool=0;advance(14);check(player.hp===88,'Enemy contact deals damage');check(playerMotion()==='hurt','Hit has recoil state');
startGame();player.stage=3;player.x=enemy.x;player.y=enemy.y;enemy.cool=0;jump();advance(14);check(player.hp===100,'Airborne jump avoids low swipe');advance();
WarriorPaint.setAssets({width:2172,height:724},{width:2172,height:724});for(let stage=0;stage<4;stage++)for(const state of Object.keys(WarriorArt.states))for(const phase of [0,.2,.5,.8,1])WarriorArt.draw(draw,200,300,1,'Firepaw',state,2,{phase,stage});
check(WarriorPaint.stages.length===4,'Four hero stages');workshop();gallery.stage=3;gallery.state='jump';syncGallery();renderGallery();check($('gallery-name').textContent==='Firestar','Workshop life-stage label');closeModal();
for(const name of Object.keys(WarriorArt.models))for(const state of Object.keys(WarriorArt.states))for(const phase of [0,.2,.5,.8,1])WarriorArt.draw(draw,200,300,1,name,state,2,{phase});
`,context);console.log('PASS: story completion, save/resume, jump/landing, run/stalk, pause freeze, action locking, timed hunting contact, combat, recoil, jump evasion and all painted cast models and 4 hero life stages × 8 states × 5 phases.');
