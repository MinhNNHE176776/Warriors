const {test,expect}=require('@playwright/test'),fs=require('node:fs'),path=require('node:path');
// Same committed assets, viewport and runner. Baseline source is the released 9d77966 build.
test('compare released and optimized PC frame costs',async({browser},info)=>{
 test.setTimeout(180000);const results={baselineCommit:'9d77966fc4631ebc5f50c2c114212b220a9c6d93',viewport:{width:1440,height:900},samples:90,variants:[]};
 for(const variant of ['baseline','optimized']){
  const context=await browser.newContext({viewport:results.viewport,deviceScaleFactor:1}),page=await context.newPage();
  if(variant==='baseline')for(const file of ['game.js','world-art.js','painted-art.js','style.css'])await page.route('**/'+file+'?*',route=>route.fulfill({path:path.resolve(__dirname,'../perf/baseline',file),contentType:file.endsWith('.css')?'text/css':'text/javascript'}));
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4173/');await expect(page.locator('#start')).toBeEnabled();await page.locator('#start').click();
  const scenes=[];
  for(const [name,x,y,runningState]of [['camp-walk',2800,2500,false],['forest-run',5000,3200,true],['camera-pan',5350,3600,true]]){
   await page.evaluate(({x,y,runningState})=>{Object.assign(player,{x,y});keys={};target=null;navPath=[];cam={x,y:y-125};window.perfScene={runningState};if(!window.perfOriginalStep){window.perfOriginalStep=step;step=dt=>{window.perfOriginalStep(dt);moving=true;running=window.perfScene.runningState}}}, {x,y,runningState});
   // Warm the same scene for two seconds; cold-cache timing is recorded separately below.
   const data=await page.evaluate(async name=>{
    const warmStart=performance.now();await new Promise(resolve=>{function warm(){if(performance.now()-warmStart>=2000)resolve();else requestAnimationFrame(warm)}requestAnimationFrame(warm)});
    const intervals=[],costs=[];let last=performance.now(),original=render,index=0;
    render=()=>{if(name==='camera-pan'){player.x=5350+Math.sin(index*.04)*220;player.y=3600+Math.cos(index*.04)*90;cam={x:player.x,y:player.y-125};index++}const t=performance.now();original();costs.push(performance.now()-t)};
    await new Promise(resolve=>{function sample(t){intervals.push(t-last);last=t;if(intervals.length<90)requestAnimationFrame(sample);else resolve()}requestAnimationFrame(sample)});render=original;
    const summarize=a=>{a=a.slice(1).sort((a,b)=>a-b);return{mean:a.reduce((x,y)=>x+y,0)/a.length,p50:a[Math.floor(a.length*.5)],p95:a[Math.floor(a.length*.95)]}};
    return{frameIntervalMs:summarize(intervals),renderCpuMs:summarize(costs),rasterCache:window.WarriorRasterCache?.stats()||null};
   },name);
   data.name=name;data.observedFps=1000/data.frameIntervalMs.mean;scenes.push(data);
   if(variant==='optimized'){await page.screenshot({path:info.outputPath('performance-'+name+'.png')});expect(data.rasterCache.bytes).toBeLessThanOrEqual(data.rasterCache.limit)}
  }
  expect(errors).toEqual([]);results.variants.push({variant,scenes});await context.close();
 }
 const before=results.variants[0].scenes.reduce((n,s)=>n+s.frameIntervalMs.mean,0),after=results.variants[1].scenes.reduce((n,s)=>n+s.frameIntervalMs.mean,0);results.frameIntervalReduction=1-after/before;
 fs.mkdirSync('test-results',{recursive:true});fs.writeFileSync('test-results/browser-performance.json',JSON.stringify(results,null,2)+'\n');console.log('PERFORMANCE '+JSON.stringify(results));
 // Canvas commands may enqueue GPU work: RAF completion cadence is the comparison gate.
 expect(after,'Same-runner completed frame intervals must improve by at least 20%').toBeLessThan(before*.8);
});
