const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({
 testDir:'./tests/browser',timeout:120000,expect:{timeout:12000},fullyParallel:false,workers:1,retries:0,
 outputDir:'test-results/browser-artifacts',
 reporter:[['list'],['json',{outputFile:'test-results/browser-results.json'}],['html',{outputFolder:'playwright-report',open:'never'}]],
 use:{baseURL:'http://127.0.0.1:4173',browserName:'chromium',headless:true,launchOptions:{args:['--enable-unsafe-swiftshader']},trace:'off',screenshot:'only-on-failure'},
 projects:[{name:'desktop',use:{viewport:{width:1440,height:900}}}],
 webServer:{command:'node tools/serve.cjs --host 127.0.0.1 --port 4173 --strictPort',url:'http://127.0.0.1:4173',reuseExistingServer:false,timeout:15000}
});
