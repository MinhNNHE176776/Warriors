const {test,expect}=require('@playwright/test');
async function finish(page){for(let i=0;i<6&&await page.locator('#dialog').isVisible();i++)await page.locator('#nextdialog').click()}
async function nearNPC(page,name){await page.evaluate(name=>{const n=Origin.npc(name);player.x=n.x-40;player.y=n.y+20;keys={};target=null;navPath=[];cam={x:player.x,y:player.y-125}},name)}
async function talk(page,name){await nearNPC(page,name);await page.keyboard.press('e');await expect(page.locator('#speakername')).toHaveText( name==='Sandstorm'?'Sandpaw':name);await finish(page)}
async function quest(page,n){await expect.poll(()=>page.evaluate(()=>player.origin.q),{timeout:n===6?35000:12000}).toBe(n)}
test('Rusty opening, decisive two-hand combat, naming and independent jobs',async({page},info)=>{
 test.setTimeout(150000);const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await expect(page.locator('#start')).toBeEnabled();await page.locator('#start').click();await expect(page.locator('#playername')).toHaveText('Rỉ Sắt');expect(await page.evaluate(()=>heroName())).toBe('Rusty');await page.screenshot({path:info.outputPath('rusty-garden.png')});
 await talk(page,'Smudge');await quest(page,1);await page.locator('#questTrack').click();await quest(page,2);
 await talk(page,'Graypaw');await expect.poll(()=>page.evaluate(()=>!!player.origin.duel)).toBe(true);
 for(let i=0;i<8&&await page.evaluate(()=>player.origin.q===2);i++){await nearNPC(page,'Graypaw');await expect.poll(()=>page.evaluate(()=>!action&&gameTime>=hitUntil)).toBe(true);await page.keyboard.press('f');await expect.poll(()=>page.evaluate(()=>!action)).toBe(true)}
 await quest(page,3);await talk(page,'Bluestar');await quest(page,4);await talk(page,'Smudge');await quest(page,5);await talk(page,'Lionheart');
 // Use the actual objective route while Lionheart physically walks his separate path.
 await page.locator('#questTrack').click();await quest(page,6);
 await talk(page,'Longtail');for(let i=0;i<8&&await page.evaluate(()=>player.origin.q===6);i++){await nearNPC(page,'Longtail');await expect.poll(()=>page.evaluate(()=>!action&&gameTime>=hitUntil)).toBe(true);await page.keyboard.press('f');await expect.poll(()=>page.evaluate(()=>!action)).toBe(true)}await quest(page,7);
 await page.locator('#questTrack').click();await expect.poll(()=>page.evaluate(()=>Math.hypot(Origin.npc('Bluestar').x-2785,Origin.npc('Bluestar').y-2130)),{timeout:30000}).toBeLessThan(120);await talk(page,'Bluestar');await quest(page,8);await expect(page.locator('#playername')).toHaveText('Chân Lửa');expect(await page.evaluate(()=>heroName())).toBe('Firepaw');await page.screenshot({path:info.outputPath('firepaw-naming.png')});
 await page.keyboard.press('j');await expect(page.locator('#modalcontent')).toContainText('Nhịp sống của bộ tộc');await expect(page.locator('#modalcontent')).toContainText('Dustpaw');await page.locator('#closemodal').click();
 const jobs=await page.evaluate(()=>Origin.snapshot());await expect.poll(()=>page.evaluate(()=>Origin.npc('Dustpaw').job.completed),{timeout:15000}).toBeGreaterThan(jobs.find(n=>n.name==='Dustpaw').job.completed);await page.evaluate(()=>save());const progress=await page.evaluate(()=>player.origin.q);await page.reload();await page.locator('#continue').click();expect(await page.evaluate(()=>player.origin.q)).toBe(progress);await expect(page.locator('#playername')).toHaveText('Chân Lửa');expect(errors).toEqual([]);
});
