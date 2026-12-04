const {test,expect}=require('@playwright/test');
const failures=new WeakMap();
test.beforeEach(async({page},info)=>{
 const errors=[];failures.set(page,errors);page.on('pageerror',error=>errors.push(error.message));
 page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:4173/')&&r.status()>=400)errors.push(r.status()+' '+r.url())});
 await page.goto('/');await expect(page.locator('#start')).toBeEnabled();await page.locator('#start').click();await expect(page.locator('#portrait')).toBeVisible();
 if(!info.title.startsWith('boot'))await page.evaluate(()=>{player.origin.q=8;player.stage=1;Origin.reset();Object.assign(player,SPAWN);cam={x:player.x,y:player.y-125};updateHUD()});
});
test.afterEach(async({page})=>{expect(failures.get(page),'No JS exceptions or missing local assets').toEqual([])});
async function snap(page,info,name){await page.screenshot({path:info.outputPath(name+'.png'),fullPage:true})}
async function place(page,id){await page.evaluate(id=>{const s=WarriorWorld.find(id);Object.assign(player,s.entry);keys={};target=null;navPath=[];action=null;cam={x:player.x,y:player.y-200};},id)}

test('boot, dialogue and world art load',async({page},info)=>{
 await expect.poll(()=>page.evaluate(()=>WarriorPaint.ready()&&WarriorWorld.ready()&&WarriorWorld.failures().length===0)).toBe(true);
 await snap(page,info,'camp-start');
 await page.evaluate(()=>{const n=npcs.find(n=>n.name==='Smudge');player.x=n.x;player.y=n.y;cam={x:player.x,y:player.y-140}});
 await page.keyboard.press('e');
 await expect(page.locator('#dialog')).toBeVisible();await expect(page.locator('#speakername')).toHaveText('Smudge');
 await page.locator('#nextdialog').click();await page.locator('#nextdialog').click();
 await expect(page.locator('#questtitle')).toHaveText('Mùi hương xa lạ');
});

test('walk through seven intact entrances and use interior services',async({page},info)=>{
 for(const id of ['highrock','medicine','nursery','warriors','apprentices','elders','entrance'])await test.step(id,async()=>{
  await place(page,id);await snap(page,info,id+'-outside');
  await page.evaluate(()=>{window.walkProbe={active:true,x:player.x,y:player.y,time:gameTime,maxSpeed:0,samples:0};const sample=()=>{const p=window.walkProbe;if(!p.active)return;const dt=gameTime-p.time,d=Math.hypot(player.x-p.x,player.y-p.y);if(d>0)p.maxSpeed=Math.max(p.maxSpeed,d/Math.max(dt,.000001));p.x=player.x;p.y=player.y;p.time=gameTime;p.samples++;requestAnimationFrame(sample)};requestAnimationFrame(sample)});
  await page.keyboard.down('w');await expect.poll(()=>page.evaluate(()=>WarriorWorld.inside(player.x,player.y)?.id||null)).toBe(id);await page.keyboard.up('w');
  await expect.poll(()=>page.evaluate(()=>Math.abs(cam.x-WarriorWorld.inside(player.x,player.y).room.x))).toBeLessThan(8);
  expect(await page.evaluate(()=>playing&&!paused)).toBe(true);
  const movement=await page.evaluate(()=>{window.walkProbe.active=false;return{maxSpeed:window.walkProbe.maxSpeed,samples:window.walkProbe.samples}});
  // Measure world distance against elapsed simulation time, including catch-up steps.
  expect(movement.samples).toBeGreaterThan(3);expect(movement.maxSpeed,'Continuous walking through the doorway, no teleport').toBeLessThanOrEqual(175.01);
  await snap(page,info,id+'-inside');
  await page.keyboard.press('e');await expect(page.locator('#modal')).toBeVisible();await expect(page.locator('#modalcontent h2')).toHaveText(await page.evaluate(id=>WarriorWorld.find(id).name,id));
  if(id==='medicine'){await page.locator('#placeTalk').click();await expect(page.locator('#speakername')).toHaveText('Spottedleaf');await page.locator('#nextdialog').click();await page.locator('#nextdialog').click()}else await page.locator('#closemodal').click();
  await page.keyboard.down('s');await expect.poll(()=>page.evaluate(()=>WarriorWorld.inside(player.x,player.y)?.id||null)).toBe(null);await page.keyboard.up('s');
  expect(await page.evaluate(()=>playing&&!paused)).toBe(true);
 });
});

test('climb both painted rocks, jump and resume on the summit',async({page},info)=>{
 for(const id of ['highrock','forest-ridge'])await test.step(id,async()=>{
  await page.evaluate(id=>{const t=WarriorWorld.surfaces.find(t=>t.id===id),p=t.path[0];player.x=p.x-15;player.y=p.y+18;keys={};target=null;navPath=[];cam={x:player.x,y:player.y-125};},id);
  await page.locator('#map').click();await page.locator(id==='highrock'?'#climbHighrock':'#climbRidge').click();
  await expect.poll(()=>page.evaluate(id=>{const t=WarriorWorld.surfaces.find(t=>t.id===id);return Math.abs(WarriorWorld.heightAt(player.x,player.y)-t.level)<.01&&navPath.length===0},id),{timeout:25000}).toBe(true);
  await page.keyboard.press('Space');await expect.poll(()=>page.evaluate(()=>action?.kind||null)).toBe('jump');await expect.poll(()=>page.evaluate(()=>action===null)).toBe(true);
  await snap(page,info,id+'-summit');const position=await page.evaluate(()=>{save();return{x:player.x,y:player.y,z:WarriorWorld.heightAt(player.x,player.y)}});
  await page.reload();await expect(page.locator('#continue')).toBeVisible();await page.locator('#continue').click();
  expect(await page.evaluate(()=>({x:player.x,y:player.y,z:WarriorWorld.heightAt(player.x,player.y)}))).toEqual(position);
 });
});

test('workshop shows all cast, hero ages and eight animations',async({page},info)=>{
 await page.locator('#workshop').click();
 for(const name of ['Firepaw','Graypaw','Bluestar','Yellowfang','Sandstorm','Tigerclaw','Smudge','Lionheart','Longtail','Ravenpaw','Dustpaw','Spottedleaf']){await page.locator('[data-character="'+name+'"]').click();await expect(page.locator('#gallery-name')).toHaveText(name)}
 await page.locator('[data-character="Firepaw"]').click();
 for(const [index,name]of ['Rusty','Firepaw','Fireheart','Firestar'].entries()){await page.locator('[data-life-stage="'+index+'"]').click();await expect(page.locator('#gallery-name')).toHaveText(name)}
 for(const state of ['idle','walk','run','jump','stalk','pounce','attack','hurt']){await page.locator('[data-animation="'+state+'"]').click();expect(await page.evaluate(()=>gallery.state)).toBe(state)}
 for(const [name,state,phase] of [['Firepaw','attack',270],['Firepaw','attack',610],['Longtail','run',150],['Spottedleaf','attack',500]]){
  await page.locator('[data-character="'+name+'"]').click();if(name==='Firepaw')await page.locator('[data-life-stage="1"]').click();
  await page.locator('[data-animation="'+state+'"]').click();await page.locator('#galleryScrub').fill(String(phase));await page.locator('#galleryScrub').dispatchEvent('input');
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));const box=await page.locator('#rigCanvas').boundingBox();expect(box.y,'Selected cat remains fully visible while cast list scrolls').toBeGreaterThanOrEqual(0);expect(box.y+box.height).toBeLessThanOrEqual(900);await snap(page,info,'rig-'+name+'-'+state+'-'+phase);
 }
 await snap(page,info,'character-workshop');await page.locator('#closemodal').click();expect(await page.evaluate(()=>paused)).toBe(false);
});

test('PC keyboard, mouse, map and window resize',async({page},info)=>{
 const start=await page.evaluate(()=>player.x);
 await page.keyboard.down('Shift');await page.keyboard.down('d');await expect.poll(()=>page.evaluate(()=>player.x)).toBeGreaterThan(start+60);await page.keyboard.up('d');await page.keyboard.up('Shift');
 expect(await page.evaluate(()=>player.energy)).toBeLessThan(100);
 await page.keyboard.press('Space');await expect.poll(()=>page.evaluate(()=>action?.kind||null)).toBe('jump');await expect.poll(()=>page.evaluate(()=>action===null)).toBe(true);
 const target=await page.evaluate(()=>({x:player.x-100,y:player.y})),point=await page.evaluate(p=>screen(p.x,p.y),target);
 await page.mouse.click(point.x,point.y);await expect.poll(()=>page.evaluate(p=>Math.hypot(player.x-p.x,player.y-p.y),target)).toBeLessThan(15);
 await snap(page,info,'pc-controls');await page.keyboard.press('m');await expect(page.locator('#bigmap')).toBeVisible();await expect(page.locator('#toast')).toHaveCSS('visibility','hidden');
 await snap(page,info,'pc-map');await page.locator('#climbHighrock').click();await expect(page.locator('#modal')).toBeHidden();await expect.poll(()=>page.evaluate(()=>navPath.length)).toBeGreaterThan(0);
 await page.keyboard.press('a');
 await page.setViewportSize({width:1280,height:720});await expect.poll(()=>page.evaluate(()=>W)).toBe(1280);await expect(page.locator('#portrait')).toBeVisible();await expect(page.locator('#map')).toBeVisible();
 await snap(page,info,'pc-1280x720');
});
