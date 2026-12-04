const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const elements=new Map();const draw=new Proxy({createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]||(()=>{})});function el(id){if(!elements.has(id))elements.set(id,{id,hidden:true,style:{},textContent:'',innerHTML:'',firstChild:{textContent:''},classList:{add(){},remove(){},toggle(){}},querySelector(){return null},getBoundingClientRect(){return {width:650,height:350}},getContext:()=>draw,focus(){},setAttribute(){},addEventListener(){},width:160,height:160});return elements.get(id)}
let storage={};const context={document:{getElementById:el,querySelectorAll:()=>[],querySelector:()=>el('modal-card'),body:el('body')},innerWidth:1440,innerHeight:900,devicePixelRatio:1,addEventListener(){},requestAnimationFrame(){},setTimeout:()=>0,clearTimeout(){},localStorage:{setItem:(k,v)=>storage[k]=v,getItem:k=>storage[k]},console,draw};context.window=context;vm.createContext(context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/characters.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/painted-art.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/world-art.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/origin-story.js'),'utf8'),context);vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../../dist/game.js'),'utf8'),context);
vm.runInContext(`
let checkedAssertions=0;function check(ok,msg){checkedAssertions++;if(!ok)throw Error(msg)}
function startLegacy(resume=false){startGame(resume);player.origin=null;if(!resume)Object.assign(player,SPAWN)}
function advance(n=30){for(let k=0;k<n;k++)step(.04)}
save();check(!localStorage.getItem(SAVE),'Intro must not overwrite a saved game');
startLegacy();check(player.stage===0,'Start');
player.x=npcs.find(n=>n.name==='Bluestar').x;player.y=npcs.find(n=>n.name==='Bluestar').y;interact();check(paused,'Dialog pauses play');nextDialog();nextDialog();check(player.stage===1&&!paused,'Bluestar starts hunt');
for(let i=0;i<3;i++){player.x=prey[i].x;player.y=prey[i].y;clock+=1;attack();advance()}
check(player.prey===3,'Hunt count');nextDialog();nextDialog();check(player.stage===2,'Herb quest');
for(let i=0;i<3;i++){player.x=herbs[i].x;player.y=herbs[i].y;interact()}
check(player.plants===3,'Herb count');nextDialog();nextDialog();check(player.stage===3,'Border quest');
player.x=enemy.x;player.y=enemy.y;player.energy=100;enemy.cool=100;for(let i=0;i<4;i++){clock+=1;attack();advance()}
check(enemy.hp===0&&player.stage===4,'Combat victory');player.hp=50;heal();check(player.hp===85&&player.herbs===2,'Healing');
player.x=npcs.find(n=>n.name==='Bluestar').x;player.y=npcs.find(n=>n.name==='Bluestar').y;interact();nextDialog();nextDialog();check(player.stage===5,'Story complete');closeModal();save();const saved=localStorage.getItem(SAVE);startLegacy(true);check(player.stage===5&&player.hp===85,'Resume progress');
render();mapModal();closeModal();journal();closeModal();credits();closeModal();check(!!saved,'Persisted');
player.energy=100;jump();check(action.kind==='jump','Jump begins');advance(8);check(WarriorArt.sample('jump',0,action.time/action.duration).lift>30,'Jump lift');advance();check(!action,'Jump lands');
keys.c=true;check(playerMotion()==='stalk','Stalk input');keys.c=false;keys.d=true;keys.Shift=true;advance(2);check(playerMotion()==='run','Run input');keys={};advance();check(playerMotion()==='idle','Idle after release');
attack();let frozen=action.time;paused=true;advance();check(action.time===frozen,'Pause freezes action');paused=false;advance();
startLegacy();player.stage=1;player.x=prey[0].x-45;player.y=prey[0].y;attack();check(action.kind==='pounce','Hunting uses pounce clip');check(prey[0].alive,'No catch before contact');let first=action;attack();check(action===first,'Actions cannot stack');advance(4);check(prey[0].alive,'Wind-up preserves prey');advance(15);check(!prey[0].alive,'Catch at contact');advance();
startLegacy();player.stage=3;player.x=enemy.x;player.y=enemy.y;enemy.cool=0;advance(14);check(player.hp===88,'Enemy contact deals damage');check(playerMotion()==='hurt','Hit has recoil state');
startLegacy();player.stage=3;player.x=enemy.x;player.y=enemy.y;enemy.cool=0;jump();advance(14);check(player.hp===100,'Airborne jump avoids low swipe');advance();
WarriorPaint.setAssets({width:2172,height:724},{width:2172,height:724});for(let stage=0;stage<4;stage++)for(const state of Object.keys(WarriorArt.states))for(const phase of [0,.2,.5,.8,1])WarriorArt.draw(draw,200,300,1,'Firepaw',state,2,{phase,stage});
check(WarriorPaint.stages.length===4,'Four hero stages');workshop();gallery.stage=3;gallery.state='jump';syncGallery();renderGallery();check($('gallery-name').textContent==='Firestar','Workshop life-stage label');closeModal();

startLegacy();player.stage=1;
for(const place of WarriorWorld.structures){check(canMove(place.entry.x,place.entry.y),'Entry walkable: '+place.id);const path=WarriorWorld.route(SPAWN,place.entry,canMove);check(path.length>0,'Route exists: '+place.id);check(path.every(p=>canMove(p.x,p.y)),'Route avoids obstacles: '+place.id)}
let med=WarriorWorld.find('medicine');player.x=med.entry.x;player.y=med.entry.y;player.hp=30;check(campAction('medicine','heal'),'Medicine heals');check(player.hp===100&&campState.herbs===2,'Medicine consumes shared stock');player.herbs=2;campAction('medicine','herb');check(player.herbs===1&&campState.herbs===3,'Herb donation');
Object.assign(player,SPAWN);player.hp=50;check(!campAction('medicine','heal')&&player.hp===50,'Remote heal refused');
let nest=WarriorWorld.find('apprentices');player.x=nest.entry.x;player.y=nest.entry.y;player.energy=5;campAction('apprentices','rest');check(player.energy===100&&player.hp===60,'Nest recovery');
let pile=WarriorWorld.find('prey');player.x=pile.entry.x;player.y=pile.entry.y;player.prey=3;campAction('prey','deposit');check(campState.food===3&&campState.deposited===3,'Deposit prey');check(!campAction('prey','deposit')&&campState.food===3,'No double deposit');player.energy=10;campAction('prey','eat');check(campState.food===2&&player.energy===50,'Eat stock');
let nursery=WarriorWorld.find('nursery');player.x=nursery.entry.x;player.y=nursery.entry.y;let xp=player.xp;campAction('nursery','nursery');check(player.xp===xp+10,'Care reward');check(!campAction('nursery','nursery')&&player.xp===xp+10,'No duplicate care XP');
let warriors=WarriorWorld.find('warriors');player.x=warriors.entry.x;player.y=warriors.entry.y;campAction('warriors','train');check(campState.guard===3,'Train guard');player.stage=3;player.x=enemy.x;player.y=enemy.y;player.hp=100;enemy.cool=0;advance(14);check(player.hp===92&&campState.guard===2,'Guard charges reduce real hit');
save();let expectedFood=campState.food;startLegacy(true);check(campState.food===expectedFood&&campState.guard===2&&campState.visits.includes('nursery'),'Camp state round-trip');
Object.assign(player,SPAWN);openCampMap();openPlaceCard('medicine');activePlace.rig=true;uiClock+=.1;renderPlacePreview();closeModal();
routeToPlace('elders');let destination=WarriorWorld.find('elders').entry;for(let k=0;k<650&&navPath.length;k++)step(.04);check(Math.hypot(player.x-destination.x,player.y-destination.y)<22,'Physical auto-route reaches entrance');
for(const state of Object.keys(WarriorArt.states)){const pts=WarriorPaint.rigPoints('Firepaw',state,1,{phase:.5});check(Object.values(pts).every(v=>v.every(Number.isFinite)),'Finite real rig points: '+state);check(pts.root[0]===0&&pts.root[1]===0,'Ground root anchored: '+state)}
for(const name of Object.keys(WarriorArt.models))for(const state of Object.keys(WarriorArt.states))for(const phase of [0,.2,.5,.8,1])WarriorArt.draw(draw,200,300,1,name,state,2,{phase});
// Physical entrances: walk through the threshold, traverse the room and walk back out.
startLegacy();player.stage=1;
for(const s of WarriorWorld.structures.filter(s=>s.door)){
 player.x=s.entry.x;player.y=s.entry.y;keys={w:true};advance(35);keys={};
 check(WarriorWorld.inside(player.x,player.y)?.id===s.id,'Walk inside '+s.id);
 check(!paused&&playing,'Entering never opens a modal '+s.id);
 check(WarriorWorld.canUse(s,player),'Interior actions available '+s.id);
 const before={x:player.x,y:player.y};movePlayer(s.room.x+s.room.rx+10,s.room.y);
 check(player.x<s.room.x+s.room.rx,'Cannot cross side wall '+s.id);
 player.x=before.x;player.y=before.y;keys={s:true};advance(35);keys={};
 check(!WarriorWorld.inside(player.x,player.y),'Walk outside '+s.id);
}
let gate=WarriorWorld.find('entrance');player.x=gate.entry.x;player.y=gate.entry.y;keys={w:true};advance(70);keys={};check(player.y<gate.room.y-gate.room.ry,'Walk through both ends of gorse tunnel');
// Traverse each painted path, reach its exact summit and return to ground.
for(const t of WarriorWorld.surfaces){
 const start=t.path[0],goal=t.summit;
 player.x=start.x-15;player.y=start.y+18;
 routeTo(goal,t.id);check(navPath.length>0,'Climb route '+t.id);
 for(let i=0;i<2000&&navPath.length;i++)step(.04);
 check(Math.hypot(player.x-goal.x,player.y-goal.y)<12,'Reach summit '+t.id);
 check(Math.abs(WarriorWorld.heightAt(player.x,player.y)-t.level)<.001,'Summit height '+t.id);
 const z=WarriorWorld.heightAt(player.x,player.y);jump();advance(10);check(WarriorWorld.heightAt(player.x,player.y)===z,'Jump preserves support '+t.id);advance();
 check(!action,'Land on summit '+t.id);save();startLegacy(true);check(WarriorWorld.heightAt(player.x,player.y)===t.level,'Resume at summit '+t.id);
 const exit={x:start.x-15,y:start.y+18};routeTo(exit,t.id+' descent');check(navPath.length>0,'Descent route '+t.id);for(let i=0;i<2000&&navPath.length;i++)step(.04);
 check(Math.hypot(player.x-exit.x,player.y-exit.y)<12,'Descend '+t.id);
 check(WarriorWorld.heightAt(player.x,player.y)<5,'Return to ground '+t.id);
 check(!WarriorWorld.canTraverse(goal,{x:goal.x+200,y:goal.y}),'Cannot step off cliff '+t.id);
}
for(const name of ['Rusty','Firepaw','Fireheart','Firestar','Graypaw','Bluestar','Yellowfang','Sandstorm','Tigerclaw'])for(const state of ['idle','walk','run','stalk','attack','hurt'])for(const phase of [0,.2,.5,.8,1]){
 const q=WarriorPaint.rigPoints(name,state,0,{phase});check(Math.abs(Math.max(q.footL[1],q.footR[1]))<.001,'Support foot touches floor '+name+' '+state);
}
// Old saves in newly enlarged walls are moved to the closest safe ground.
player.x=WarriorWorld.find('medicine').room.x+WarriorWorld.find('medicine').room.rx;player.y=WarriorWorld.find('medicine').room.y;save();startLegacy(true);check(canMove(player.x,player.y),'Repair old blocked save');
// Full camp-to-summit approaches must reach the ground apron, not start inside a collider.
for(const t of WarriorWorld.surfaces){
 Object.assign(player,SPAWN);routeTo(t.summit,t.id);check(navPath.length>0,'Connected approach from camp '+t.id);
 for(let i=0;i<2400&&navPath.length;i++)step(.04);
 check(Math.hypot(player.x-t.summit.x,player.y-t.summit.y)<12,'Physical approach reaches '+t.id);
}
// Legacy layout migration preserves progress and inventory while relocating safely.
player.stage=3;player.herbs=2;campState.food=4;save();let legacy=JSON.parse(localStorage.getItem(SAVE));delete legacy.worldRevision;legacy.player.x=1110;legacy.player.y=890;localStorage.setItem(SAVE,JSON.stringify(legacy));startLegacy(true);
check(player.x===SPAWN.x&&player.y===SPAWN.y,'Legacy save relocated to expanded camp');check(player.stage===3&&player.herbs===2&&campState.food===4,'Legacy inventory and chapter preserved');
`,context);console.log('Assertions: '+vm.runInContext('checkedAssertions',context));console.log('PASS: story completion, save/resume, jump/landing, run/stalk, pause freeze, action locking, timed hunting contact, combat, recoil, jump evasion and painted cast/life stages, camp collisions/routes/actions/persistence, no repeated stock/XP, guard damage rig inspection, walk-in interiors, two-ended tunnel, stair/ramp ascent and descent, cliff guards, elevated jump/save/resume, planted feet and old-save migration.');
