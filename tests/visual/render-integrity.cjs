'use strict';
// Pixel assertions against the real runtime Canvas renderer. Not browser/DOM tests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),{createCanvas,loadImage}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'../..'),started=Date.now();
const counts={poses:0,exteriors:0,proximity:0,layoutPairs:0};
function components(data,w,h){
 const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let total=0,largest=0,bottom=0;
 for(let i=0;i<w*h;i++){
  if(seen[i]||data[i*4+3]<160)continue;
  let head=0,tail=1;queue[0]=i;seen[i]=1;
  while(head<tail){const at=queue[head++],x=at%w,y=(at/w)|0;bottom=Math.max(bottom,y);for(const n of [at-1,at+1,at-w,at+w]){if(n<0||n>=w*h||Math.abs(n%w-x)>1||seen[n]||data[n*4+3]<160)continue;seen[n]=1;queue[tail++]=n}}
  largest=Math.max(largest,tail);total+=tail;
 }return{total,ratio:largest/total,bottom};
}
(async()=>{
 const env={window:{}};vm.createContext(env);for(const f of ['characters.js','painted-art.js','world-art.js'])vm.runInContext(fs.readFileSync(path.join(root,'dist',f),'utf8'),env);
 const A=env.window.WarriorArt,P=env.window.WarriorPaint,W=env.window.WarriorWorld;
 const load=name=>loadImage(path.join(root,'dist/assets',name));
 P.setAssets(await load('fire-evolution-clean.png'),await load('forest-cast-clean.png'),await load('origin-cast-clean.png'));
 const images=await Promise.all(['forest-ground.webp','camp-structures.webp','forest-flora.webp','den-interiors.webp','forest-outcrop.webp','ground-moss.webp','ground-earth.webp','ground-water.webp'].map(load));W.setAssets(...images);
 const canvas=createCanvas(300,340),ctx=canvas.getContext('2d');let worst=1,worstPose='';
 for(const name of ['Rusty','Firepaw','Fireheart','Firestar','Graypaw','Bluestar','Yellowfang','Sandstorm','Tigerclaw','Smudge','Lionheart','Longtail','Ravenpaw','Dustpaw','Spottedleaf'])for(const state of Object.keys(A.states))for(const phase of [.15,.35,.5,.7,.9]){
  ctx.clearRect(0,0,300,340);A.draw(ctx,145,300,.9,name,state,0,{phase});const result=components(ctx.getImageData(0,0,300,340).data,300,340);
  assert(result.total>1500,`Missing painted body: ${name}/${state}/${phase}`);
  if(result.ratio<worst){worst=result.ratio;worstPose=`${name}/${state}/${phase}`}
  assert(result.ratio>.975,`Detached sprite fragment: ${name}/${state}/${phase}, connected fraction ${result.ratio}`);
  if(['idle','walk','run','stalk','attack','hurt'].includes(state))assert(Math.abs(result.bottom-300)<12,`Visible foot not planted: ${name}/${state}/${phase}, bottom=${result.bottom}`);
  counts.poses++;
 }
 const cv=createCanvas(1100,1100),actual=cv.getContext('2d'),ref=createCanvas(1100,1100),expected=ref.getContext('2d');
 const view={W:1100,H:1100,zoom:1,screen:(x,y,z=0)=>({x:550+x,y:1000+y*.62-z})};
 for(const s of W.structures){
  const local={...s,x:0,y:0,entry:{x:s.entry.x-s.x,y:s.entry.y-s.y}},b=W.anchors.camp[s.tile],im=images[1],cw=im.width/4,ch=im.height/2;
  actual.clearRect(0,0,1100,1100);expected.clearRect(0,0,1100,1100);
  W.prop(actual,local,view,0,[],0);
  expected.drawImage(im,s.tile%4*cw+b[0],Math.floor(s.tile/4)*ch+b[1],b[2]-b[0]+1,b[3]-b[1]+1,550-s.w/2,1000-s.h,s.w,s.h);
  const a=actual.getImageData(0,0,1100,1100).data,e=expected.getImageData(0,0,1100,1100).data;let core=0,missing=0;
  for(let i=0;i<a.length;i+=4)if(e[i+3]>180){core++;if(a[i+3]<170)missing++}
  assert(core>1000&&missing/core<.001,`Exterior cut apart: ${s.id}, missing ${missing}/${core}`);counts.exteriors++;
  const before=Buffer.from(a);actual.clearRect(0,0,1100,1100);W.prop(actual,local,view,1,[{x:0,y:-100}],0);const after=actual.getImageData(0,0,1100,1100).data;
  assert(Buffer.from(after).equals(before),`Touch/proximity changed exterior silhouette: ${s.id}`);counts.proximity++;
 }
 const boxes=W.structures.map(s=>({id:s.id,l:s.x-s.w/2,r:s.x+s.w/2,t:s.y*.62-s.h,b:s.y*.62}));
 for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j],overlap=Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));assert(overlap===0,`Structures overlap in projection: ${a.id}/${b.id}`);counts.layoutPairs++}
 const result={status:'PASS',kind:'runtime Canvas pixel tests; not a browser playtest',counts,worstConnectedFraction:worst,worstPose,elapsedMs:Date.now()-started};
 fs.mkdirSync(path.join(root,'test-results'),{recursive:true});fs.writeFileSync(path.join(root,'test-results/render-integrity.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
})().catch(error=>{console.error(error);process.exitCode=1});
