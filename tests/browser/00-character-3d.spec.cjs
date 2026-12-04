const {test,expect}=require('@playwright/test');
test('real 3D cast has volume, fixed bones and deliberate two-hand poses',async({page},info)=>{
 test.setTimeout(120000);const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await expect(page.locator('#start')).toBeEnabled();await page.locator('#start').click();expect(await page.evaluate(()=>Warrior3D.ready()),'WebGL renderer must be active, not 2D fallback').toBe(true);await page.locator('#workshop').click();
 await page.locator('#galleryPlay').click();
 for(const name of ['Firepaw','Graypaw','Bluestar','Yellowfang','Sandstorm','Tigerclaw','Smudge','Lionheart','Longtail','Ravenpaw','Dustpaw','Spottedleaf']){await page.locator('[data-character="'+name+'"]').click();expect(await page.evaluate(n=>Warrior3D.inspect(n).bones,name)).toBeGreaterThanOrEqual(30)}
 await page.locator('[data-character="Firepaw"]').click();await page.locator('[data-life-stage="1"]').click();
 for(const yaw of [30,100,180,-30]){await page.locator('#galleryYaw').fill(String(yaw));await page.locator('#galleryYaw').dispatchEvent('input');await page.waitForTimeout(150);await page.screenshot({path:info.outputPath('rig-3d-view-'+yaw+'.png')})}
 await page.locator('#galleryYaw').fill('30');await page.locator('#galleryYaw').dispatchEvent('input');
 for(const [state,phase]of [['run',250],['attack',170],['attack',280],['attack',620],['jump',500],['stalk',400],['pounce',500]]){await page.locator('[data-animation="'+state+'"]').click();await page.locator('#galleryScrub').fill(String(phase));await page.locator('#galleryScrub').dispatchEvent('input');await page.waitForTimeout(100);await page.screenshot({path:info.outputPath('rig-3d-'+state+'-'+phase+'.png')})}
 const contact=await page.evaluate(()=>[Warrior3D.inspect('Firepaw','attack',.28),Warrior3D.inspect('Firepaw','attack',.62)]);expect(contact[0].joints[1].wrist[2]).toBeGreaterThan(contact[0].joints[0].wrist[2]);expect(contact[1].joints[0].wrist[2]).toBeGreaterThan(contact[1].joints[1].wrist[2]);
 await page.locator('#closemodal').click();await page.screenshot({path:info.outputPath('rig-3d-ingame.png')});expect(errors).toEqual([]);
});
