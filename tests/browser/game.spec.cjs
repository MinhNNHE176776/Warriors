const {test,expect}=require('@playwright/test');
const failures=new WeakMap();
test.beforeEach(async({page})=>{
 const errors=[];failures.set(page,errors);page.on('pageerror',error=>errors.push(error.message));
 page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:4173/')&&r.status()>=400)errors.push(r.status()+' '+r.url())});
 await page.goto('/');await expect(page.locator('#start')).toBeEnabled();await page.locator('#start').click();await expect(page.locator('#portrait')).toBeVisible();
});
test.afterEach(async({page})=>{expect(failures.get(page),'No JS exceptions or missing local assets').toEqual([])});
async function snap(page,info,name){await page.screenshot({path:info.outputPath(name+'.png'),fullPage:true})}
async function place(page,id){await page.evaluate(id=>{const s=WarriorWorld.find(id);Object.assign(player,s.entry);keys={};target=null;navPath=[];action=null;cam={x:player.x,y:player.y-200};},id)}

test('boot, dialogue and world art load',async({page},info)=>{
 await expect.poll(()=>page.evaluate(()=>WarriorPaint.ready()&&WarriorWorld.ready()&&WarriorWorld.failures().length===0)).toBe(true);
 await snap(page,info,'camp-start');
 await page.evaluate(()=>{const n=npcs.find(n=>n.name==='Bluestar');player.x=n.x;player.y=n.y;cam={x:player.x,y:player.y-140}});
 if(info.project.name==='phone')await page.locator('#touchAction').tap();else await page.keyboard.press('e');
 await expect(page.locator('#dialog')).toBeVisible();await expect(page.locator('#speakername')).toHaveText('Bluestar');
 await page.locator('#nextdialog').click();await page.locator('#nextdialog').click();
 await expect(page.locator('#questtitle')).toHaveText('Bài học săn đầu tiên');
});

test('walk through seven intact entrances and use interior services',async({page},info)=>{
 test.skip(info.project.name!=='desktop','Phone controls have a separate pointer test');
 for(const id of ['highrock','medicine','nursery','warriors','apprentices','elders','entrance'])await test.step(id,async()=>{
  await place(page,id);await snap(page,info,id+'-outside');
  const before=await page.evaluate(()=>({x:player.x,y:player.y}));
  await page.keyboard.down('w');await expect.poll(()=>page.evaluate(()=>WarriorWorld.inside(player.x,player.y)?.id||null)).toBe(id);await page.keyboard.up('w');
  await expect.poll(()=>page.evaluate(()=>Math.abs(cam.x-WarriorWorld.inside(player.x,player.y).room.x))).toBeLessThan(8);
  expect(await page.evaluate(()=>playing&&!paused)).toBe(true);
  const after=await page.evaluate(()=>({x:player.x,y:player.y}));expect(Math.hypot(after.x-before.x,after.y-before.y)).toBeLessThan(280);
  await snap(page,info,id+'-inside');
  await page.keyboard.press('e');await expect(page.locator('#modal')).toBeVisible();await expect(page.locator('#modalcontent h2')).toHaveText(await page.evaluate(id=>WarriorWorld.find(id).name,id));
  if(id==='medicine'){await page.locator('#placeTalk').click();await expect(page.locator('#speakername')).toHaveText('Yellowfang');await page.locator('#nextdialog').click();await page.locator('#nextdialog').click()}else await page.locator('#closemodal').click();
  await page.keyboard.down('s');await expect.poll(()=>page.evaluate(()=>WarriorWorld.inside(player.x,player.y)?.id||null)).toBe(null);await page.keyboard.up('s');
  expect(await page.evaluate(()=>playing&&!paused)).toBe(true);
 });
});

test('climb both painted rocks, jump and resume on the summit',async({page},info)=>{
 test.skip(info.project.name!=='desktop','Desktop route and keyboard path');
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
 test.skip(info.project.name!=='desktop','Full workshop inspection on desktop');
 await page.locator('#workshop').click();
 for(const name of ['Firepaw','Graypaw','Bluestar','Yellowfang','Sandstorm','Tigerclaw']){await page.locator('[data-character="'+name+'"]').click();await expect(page.locator('#gallery-name')).toHaveText(name)}
 await page.locator('[data-character="Firepaw"]').click();
 for(const [index,name]of ['Rusty','Firepaw','Fireheart','Firestar'].entries()){await page.locator('[data-life-stage="'+index+'"]').click();await expect(page.locator('#gallery-name')).toHaveText(name)}
 for(const state of ['idle','walk','run','jump','stalk','pounce','attack','hurt']){await page.locator('[data-animation="'+state+'"]').click();expect(await page.evaluate(()=>gallery.state)).toBe(state)}
 await snap(page,info,'character-workshop');await page.locator('#closemodal').click();expect(await page.evaluate(()=>paused)).toBe(false);
});

test('phone framing, pointer movement, touch jump and camp map',async({page},info)=>{
 test.skip(info.project.name!=='phone','Emulated phone only');
 const start=await page.evaluate(()=>player.x),box=await page.locator('[data-key="d"]').boundingBox();
 await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await expect.poll(()=>page.evaluate(()=>player.x)).toBeGreaterThan(start+25);await page.mouse.up();
 await page.locator('#touchJump').tap();await expect.poll(()=>page.evaluate(()=>action?.kind||null)).toBe('jump');await expect.poll(()=>page.evaluate(()=>action===null)).toBe(true);
 const playerBox=await page.locator('.player').boundingBox(),questBox=await page.locator('.quest').boundingBox();expect(questBox.y).toBeGreaterThan(playerBox.y+playerBox.height+5);await expect(page.locator('.bottom')).toBeHidden();
 await snap(page,info,'phone-world');await page.locator('#campMap').tap();await expect(page.locator('#toast')).not.toHaveClass(/show/);await expect(page.locator('#bigmap')).toBeVisible();
 const viewport=page.viewportSize(),modal=await page.locator('.modal-card').boundingBox();expect(modal.width).toBeLessThanOrEqual(viewport.width);
 await snap(page,info,'phone-map');await page.locator('#climbHighrock').tap();await expect(page.locator('#modal')).toBeHidden();await expect.poll(()=>page.evaluate(()=>navPath.length)).toBeGreaterThan(0);
});
