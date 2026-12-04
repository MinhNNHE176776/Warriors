/* Painted character atlases + articulated cutout animation. Original generated game assets. */
(function(){
'use strict';
const art=window.WarriorArt,vectorDraw=art.draw,vectorPortrait=art.portrait;
const stages=[
 {id:'Rusty',label:'Rusty',period:'Mèo nhà trẻ',note:'Dáng nhỏ, mắt tò mò, lông ngực ngắn và chiếc đuôi còn mảnh.',scale:.79,cx:320,neck:232,shoulder:271,hip:457,knee:557,base:683},
 {id:'Firepaw',label:'Firepaw',period:'Tập sự',note:'Vóc dáng cao và thanh hơn, bộ lông cam sáng, vẻ háo hức khi bước vào ThunderClan.',scale:.91,cx:289,neck:221,shoulder:264,hip:456,knee:559,base:683},
 {id:'Fireheart',label:'Fireheart',period:'Chiến binh',note:'Vai vững, cơ thể nhanh nhẹn, vằn rõ và lớp lông ngực dày hơn.',scale:1,cx:270,neck:210,shoulder:258,hip:460,knee:562,base:683},
 {id:'Firestar',label:'Firestar',period:'Thủ lĩnh',note:'Ngực và vai rộng, bờm lông trưởng thành, đuôi dày, ánh nhìn bình tĩnh.',scale:1.07,cx:306,neck:199,shoulder:257,hip:467,knee:565,base:683}
];
const cast={Graypaw:{col:0,cx:285,neck:237,shoulder:282,hip:485,knee:593,base:712,scale:.99},Bluestar:{col:1,cx:270,neck:213,shoulder:270,hip:482,knee:588,base:712,scale:1.05},Yellowfang:{col:2,cx:250,neck:273,shoulder:325,hip:511,knee:602,base:712,scale:.95},Sandstorm:{col:3,cx:242,neck:219,shoulder:273,hip:482,knee:592,base:712,scale:.98},Tigerclaw:{col:4,cx:280,neck:211,shoulder:272,hip:490,knee:590,base:712,scale:1.12}};
const newcomers={Smudge:{col:0,scale:.95,cx:264,feet:[207,321]},Lionheart:{col:1,scale:1.1,cx:263,feet:[198,328]},Longtail:{col:2,scale:1.02,cx:312,feet:[249,375]},Ravenpaw:{col:3,scale:.88,cx:257,feet:[201,313]},Dustpaw:{col:4,scale:.95,cx:269,feet:[201,337]},Spottedleaf:{col:5,scale:.98,cx:257,feet:[202,312]}};
let extraImage=null,extraLoaded=false;
let heroImage=null,castImage=null,heroLoaded=false,castLoaded=false;
if(typeof Image!=='undefined'){extraImage=new Image();extraImage.onload=()=>{extraLoaded=true;if(window.dispatchEvent)window.dispatchEvent(new Event('warrior-art-ready'))};extraImage.onerror=()=>{if(window.dispatchEvent)window.dispatchEvent(new Event('warrior-art-failed'))};extraImage.src='assets/origin-cast-clean.png?v=origin6';heroImage=new Image();castImage=new Image();const notify=()=>{if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('warrior-art-ready'))};heroImage.onload=()=>{heroLoaded=true;notify()};castImage.onload=()=>{castLoaded=true;notify()};heroImage.onerror=castImage.onerror=()=>{if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('warrior-art-failed'))};heroImage.src='assets/fire-evolution-clean.png?v=skin2';castImage.src='assets/forest-cast-clean.png?v=skin2';}
function asset(name,options={}){if(name==='Firepaw'||stages.some(s=>s.id===name)){let index=options.stage??(name==='Firepaw'?1:stages.findIndex(s=>s.id===name));index=Math.max(0,Math.min(3,index));return{img:heroImage,ready:heroLoaded,cols:4,col:index,...stages[index]}}if(newcomers[name])return{img:extraImage,ready:extraLoaded&&!!extraImage,cols:6,cx:256,neck:217,shoulder:270,hip:482,knee:588,base:712,...newcomers[name]};let m=cast[name];return m?{img:castImage,ready:castLoaded,cols:5,...m}:null}

function margins(m){if(m.cols===6)return{left:0,right:0};return{left:m.cols===5&&m.col===1?22:0,right:m.cols===4?[0,35,65,0][m.col]:[0,30,25,45,0][m.col]}}
function rotate(point,pivot,a){const x=point[0]-pivot[0],y=point[1]-pivot[1];return[pivot[0]+x*Math.cos(a)-y*Math.sin(a),pivot[1]+x*Math.sin(a)+y*Math.cos(a)]}
function smooth(a,b,x){const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function mix(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function segmentDistance(pt,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((pt[0]-a[0])*dx+(pt[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(pt[0]-a[0]-dx*t,pt[1]-a[1]-dy*t)}
// One continuous skinned mesh: shared vertices keep the full painted silhouette.
// Old independently clipped capsules discarded torso pixels and duplicated limbs.
function skinPoint(m,p,point){
 const [x,y]=point,cx=m.cx,hip=[cx,m.hip];let result=rotate(point,hip,p.lean*.36);
 if(y>m.hip-20){
  const left=x<cx,knee=left?[cx-66,m.knee]:[cx+49,m.knee],joint=left?[cx-25,m.hip]:[cx+34,m.hip],angle=(left?p.legL:p.legR)*.30,bend=((left?p.kneeL:p.kneeR)-.08)*.25;
  const leg=rotate(rotate(point,knee,bend*smooth(m.hip+35,m.knee,y)),joint,angle);
  // Soft central split instead of two detached half sprites.
  const opposite=rotate(rotate(point,left?[cx+49,m.knee]:[cx-66,m.knee],((left?p.kneeR:p.kneeL)-.08)*.25*smooth(m.hip+35,m.knee,y)),left?[cx+34,m.hip]:[cx-25,m.hip],(left?p.legR:p.legL)*.30);
  const split=smooth(0,35,Math.abs(x-cx));result=mix(result,mix(opposite,leg,.5+.5*split),smooth(m.hip-20,m.hip+55,y));
 }
 const tailGate=m.cols===6&&m.col===2?(1-smooth(cx-85,cx-48,x))*smooth(m.hip-35,m.hip+25,y):(1-smooth(cx-140,cx-85,x))*smooth(290,350,y)*(1-smooth(m.hip+130,m.hip+175,y));
 result=mix(result,rotate(point,[cx-65,m.hip+25],p.tail*.2),tailGate);
 const head=rotate(rotate(point,[cx,m.neck],p.head*.55),hip,p.lean*.36);
 const out=mix(result,head,1-smooth(m.neck-20,m.neck+30,y));out[1]+=p.hip*(1-smooth(m.hip-40,m.base,y));return out;
}
// Rigid arm layers are partitioned once from the original texels. The body keeps
// the complement; no arm weight can deform chest, face, tail or leg vertices.
let armDefinitions=new WeakMap();
function partCanvas(ctx,w,h){const cache=window.WarriorRasterCache;if(cache)return cache.canvas(ctx,w,h);if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);if(ctx.canvas?.constructor?.name==='CanvasElement')return new ctx.canvas.constructor(w,h);if(typeof document!=='undefined'&&document.createElement){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}return null}
function runs(data,w,h,y){y=Math.max(0,Math.min(h-1,Math.round(y)));const out=[];let start=-1,gap=0;for(let x=0;x<w;x++){const a=data[(y*w+x)*4+3];if(a>36){if(start<0)start=x;gap=0}else if(start>=0&&++gap>2){out.push({l:start,r:x-gap,c:(start+x-gap)/2,w:x-gap-start+1});start=-1;gap=0}}if(start>=0)out.push({l:start,r:w-1,c:(start+w-1)/2,w:w-start});return out}
function armDefinition(m,ctx){
 if(!m?.img||!ctx)return null;let defs=armDefinitions.get(m.img);if(!defs){defs=new Map();armDefinitions.set(m.img,defs)}if(defs.has(m.col))return defs.get(m.col);
 const w=Math.ceil(m.img.width/m.cols),h=m.img.height,cv=partCanvas(ctx,w,h);if(!cv)return null;const g=cv.getContext('2d');g.drawImage(m.img,m.col*m.img.width/m.cols,0,m.img.width/m.cols,h,0,0,m.img.width/m.cols,h);const pixels=g.getImageData(0,0,w,h);if(!pixels?.data)return null;
 const data=pixels.data,mask=new Uint8Array(w*h),arms=[];
 for(const side of [-1,1]){
  let elbowY=m.shoulder+105;const central=runs(data,w,h,m.shoulder+14).find(r=>r.l<=m.cx&&r.r>=m.cx),expected=m.cx+(side<0?-92:79);
  const choose=(y,x,max=140)=>runs(data,w,h,y).filter(r=>r.w>=5&&r.w<max&&Math.abs(r.c-x)<70&&(side<0?r.c<m.cx-35:r.c>m.cx+35)).sort((a,b)=>Math.abs(a.c-x)-Math.abs(b.c-x))[0];
  let seed=choose(elbowY,expected);for(let offset=8;!seed&&offset<=48;offset+=8){seed=choose(m.shoulder+105+offset,expected);if(seed)elbowY=m.shoulder+105+offset}const elbow=[seed?.c??expected,elbowY],radius=Math.max(22,Math.min(42,(seed?.w||52)*.65));
  const restX=m.cx+(side<0?-54:40),shoulder=[central?Math.max(restX-25,Math.min(restX+25,side<0?central.l+radius*.55:central.r-radius*.55)):restX,m.shoulder+8];
  const scan=new Map();let previous=elbow[0],lastY=elbowY,missing=0;
  for(let y=elbowY-5;y<=Math.min(h-1,m.shoulder+250,m.hip+65);y++){
   let run=choose(y,previous,Math.max(90,(seed?.w||55)*1.7));if(!run){const broad=runs(data,w,h,y).find(r=>r.l<previous+10&&r.r>previous-10);if(broad){const half=35+30*smooth(m.shoulder+100,m.hip,y),l=Math.max(broad.l,Math.floor(previous-radius*1.05),side>0?Math.ceil(m.cx+half):0),r=Math.min(broad.r,Math.ceil(previous+radius*1.05),side<0?Math.floor(m.cx-half):w-1);if(r-l>=5)run={l,r,c:(l+r)/2,w:r-l+1}}}
   if(run&&Math.abs(run.c-previous)<27){scan.set(y,{l:Math.max(0,run.l-3),r:Math.min(w-1,run.r+3),c:run.c});previous=run.c;lastY=y;missing=0}else if(y>elbowY&&++missing>3)break;
  }
  const endRows=Array.from(scan.entries()).filter(([y])=>y>lastY-18),paw=[endRows.length?endRows.reduce((v,[,r])=>v+r.c,0)/endRows.length:elbow[0],lastY-17];
  const base=side<0?1:4,upper=base,lower=base*2;
  const dx=elbow[0]-shoulder[0],dy=elbow[1]-shoulder[1],len2=dx*dx+dy*dy;
  for(let y=Math.max(0,Math.floor(shoulder[1]-15));y<=lastY+2&&y<h;y++)for(let x=0;x<w;x++){
   if(data[(y*w+x)*4+3]===0)continue;const along=Math.max(0,Math.min(1,((x-shoulder[0])*dx+(y-shoulder[1])*dy)/len2)),distance=Math.hypot(x-shoulder[0]-dx*along,y-shoulder[1]-dy*along),row=scan.get(y);
   const upperRegion=y<=elbowY+7&&distance<radius&&(side<0?x<m.cx-40:x>m.cx+40),lowerRegion=!!row&&x>=row.l&&x<=row.r;
   if(!upperRegion&&!lowerRegion)continue;const at=y*w+x;if(y<=elbowY+5)mask[at]|=upper;if(y>=elbowY-5)mask[at]|=lower;
   // Keep a small opaque shoulder overlap. It cannot affect torso vertices.
   if(y<shoulder[1]+7&&Math.hypot(x-shoulder[0],y-shoulder[1])<radius*.65&&data[at*4+3]>250)mask[at]|=16;
  }
  arms.push({side,shoulder,elbow,paw,upper,lower,cap:side<0?32:64,radius:Math.max(10,Math.min(20,(seed?.w||50)*.35))});
 }
 // Yellowfang's hunched silhouette has no alpha gap between left forearm and ruff.
 // Explicit anatomical contours prevent the tail from being inferred as an arm.
 if((m.cols===5&&m.col===2)||(m.cols===6&&(m.col===5||m.col===0||m.col===3))){mask.fill(0);const authored=m.cols===6&&m.col===0?[
  {shoulder:[194,278],elbow:[163,390],paw:[155,480],rows:[[260,172,220],[310,145,205],[360,125,190],[410,125,180],[460,120,190],[505,135,180]]},
  {shoulder:[365,278],elbow:[395,390],paw:[414,482],rows:[[262,350,380],[320,365,395],[370,375,420],[420,386,430],[470,386,440],[507,400,430]]}
 ]:m.cols===6&&m.col===3?[
  {shoulder:[222,278],elbow:[192,390],paw:[194,485],rows:[[262,200,236],[310,185,225],[360,164,214],[410,166,205],[460,164,214],[510,180,213]]},
  {shoulder:[326,278],elbow:[350,391],paw:[363,486],rows:[[262,322,343],[320,320,346],[360,326,360],[410,335,373],[460,342,384],[509,345,374]]}
 ]:m.cols===6?[
  {shoulder:[217,278],elbow:[196,382],paw:[187,486],rows:[[262,195,236],[310,181,225],[360,163,215],[410,166,207],[455,161,208],[505,173,205]]},
  {shoulder:[330,278],elbow:[351,391],paw:[375,485],rows:[[262,323,346],[310,325,347],[350,328,355],[390,340,374],[440,353,389],[490,356,395],[508,367,387]]}
 ]:[
  {shoulder:[184,331],elbow:[155,422],paw:[168,484],rows:[[308,145,215],[350,112,202],[400,104,186],[450,118,195],[490,133,204],[512,145,195]]},
  {shoulder:[334,334],elbow:[357,430],paw:[376,483],rows:[[310,325,357],[350,323,361],[400,320,381],[450,349,402],[490,351,407],[515,365,391]]}
 ];for(let i=0;i<2;i++){const a=arms[i],spec=authored[i];Object.assign(a,{shoulder:spec.shoulder,elbow:spec.elbow,paw:spec.paw,radius:18});for(let y=spec.rows[0][0];y<=spec.rows.at(-1)[0];y++){let k=1;while(k<spec.rows.length-1&&y>spec.rows[k][0])k++;const start=spec.rows[k-1],end=spec.rows[k],t=(y-start[0])/(end[0]-start[0]),l=Math.floor(start[1]+(end[1]-start[1])*t),r=Math.ceil(start[2]+(end[2]-start[2])*t);for(let x=l;x<=r;x++){const at=y*w+x;if(data[at*4+3]===0)continue;if(y<=a.elbow[1]+5)mask[at]|=a.upper;if(y>=a.elbow[1]-5)mask[at]|=a.lower;if(y<a.shoulder[1]+8&&Math.hypot(x-a.shoulder[0],y-a.shoulder[1])<13&&data[at*4+3]>250)mask[at]|=16}}}}
 const boxes={};for(const bit of [1,2,4,8]){let l=w,t=h,r=0,b=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(mask[y*w+x]&bit){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y)}boxes[bit]={l:Math.max(0,l-1),t:Math.max(0,t-1),w:Math.max(1,r-l+3),h:Math.max(1,b-t+3)}}
 for(const arm of arms){const r=arm.radius;boxes[arm.cap]={l:Math.floor(arm.elbow[0]-r),t:Math.floor(arm.elbow[1]-r),w:Math.ceil(r*2)+1,h:Math.ceil(r*2)+1}}
 const def={w,h,mask,arms,boxes,fallback:new Map(),source:m.img,col:m.col,cols:m.cols};defs.set(m.col,def);return def;
}
function rigPart(ctx,m,def,bit){
 const key='arm-layer:'+m.cols+':'+m.col+':'+bit,build=()=>{const box=bit?def.boxes[bit]:{l:0,t:0,w:def.w,h:def.h},cv=partCanvas(ctx,box.w,box.h);if(!cv)return null;const g=cv.getContext('2d');g.drawImage(def.source,def.col*def.source.width/def.cols+box.l,box.t,box.w,box.h,0,0,box.w,box.h);const image=g.getImageData(0,0,box.w,box.h);for(let y=0;y<box.h;y++)for(let x=0;x<box.w;x++){const mx=x+box.l,my=y+box.t,owner=mx<def.w&&my<def.h?def.mask[my*def.w+mx]:0,cap=bit>=32?def.arms.find(a=>a.cap===bit):null,keep=cap?Math.hypot(mx-cap.elbow[0],my-cap.elbow[1])<cap.radius:bit?!!(owner&bit):!(owner&15)||!!(owner&16);if(!keep)image.data[(y*box.w+x)*4+3]=0}g.putImageData(image,0,0);
 // Underpaint the occluded Longtail tail root with an untranslated-size strip
 // sampled from its own visible tail. This sits behind the separately moving paw.
 if(!bit&&m.cols===6&&m.col===2){g.save();g.beginPath();g.moveTo(266,470);g.lineTo(298,470);g.lineTo(255,545);g.lineTo(223,545);g.closePath();g.clip();g.drawImage(def.source,def.col*def.source.width/def.cols+178,535,81,75,218,470,81,75);g.restore()}
 return cv};
 if(window.WarriorRasterCache)return window.WarriorRasterCache.get(key,build);if(!def.fallback.has(bit))def.fallback.set(bit,build());return def.fallback.get(bit);
}
function armChain(m,p,arm){
 const side=arm.side,shoulder=skinPoint(m,p,arm.shoulder),upper=p.lean*.36+(side<0?p.armL:p.armR)*.36,lower=upper+(side<0?p.elbowL:p.elbowR)*.32;
 const e=rotate(arm.elbow,arm.shoulder,upper),elbow=[shoulder[0]+e[0]-arm.shoulder[0],shoulder[1]+e[1]-arm.shoulder[1]],pawVector=rotate(arm.paw,arm.elbow,lower),paw=[elbow[0]+pawVector[0]-arm.elbow[0],elbow[1]+pawVector[1]-arm.elbow[1]];
 return{shoulder,elbow,paw,upper,lower};
}
function drawArm(ctx,m,p,def,arm){const chain=armChain(m,p,arm),cap=rigPart(ctx,m,def,arm.cap),capBox=def.boxes[arm.cap];if(cap){ctx.save();ctx.translate(...chain.shoulder);ctx.rotate(chain.upper);ctx.drawImage(cap,capBox.l-arm.elbow[0],capBox.t-arm.elbow[1]);ctx.restore()}for(const [bit,origin,rest,angle]of [[arm.upper,chain.shoulder,arm.shoulder,chain.upper],[arm.lower,chain.elbow,arm.elbow,chain.lower]]){const im=rigPart(ctx,m,def,bit),box=def.boxes[bit];if(!im)continue;ctx.save();ctx.translate(...origin);ctx.rotate(angle);ctx.drawImage(im,box.l-rest[0],box.t-rest[1]);ctx.restore()}if(cap){ctx.save();ctx.translate(...chain.elbow);ctx.rotate((chain.upper+chain.lower)/2);ctx.drawImage(cap,capBox.l-arm.elbow[0],capBox.t-arm.elbow[1]);ctx.restore()}}
function supportOffset(m,p,state){if(state==='idle')return 0;const a=skinPoint(m,p,[m.feet?.[0]??m.cx-80,m.base]),b=skinPoint(m,p,[m.feet?.[1]??m.cx+69,m.base]);return m.base-Math.max(a[1],b[1])}
function triangle(ctx,m,src,dst){
 const [a,b,c]=src,[u,v,w]=dst,det=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(Math.abs(det)<.001)return;
 const aa=((v[0]-u[0])*(c[1]-a[1])-(w[0]-u[0])*(b[1]-a[1]))/det,bb=((v[1]-u[1])*(c[1]-a[1])-(w[1]-u[1])*(b[1]-a[1]))/det;
 const cc=((w[0]-u[0])*(b[0]-a[0])-(v[0]-u[0])*(c[0]-a[0]))/det,dd=((w[1]-u[1])*(b[0]-a[0])-(v[1]-u[1])*(c[0]-a[0]))/det;
 const tx=u[0]-aa*a[0]-cc*a[1],ty=u[1]-bb*a[0]-dd*a[1];
 const center=[(u[0]+v[0]+w[0])/3,(u[1]+v[1]+w[1])/3];ctx.save();ctx.beginPath();
 dst.forEach((pt,i)=>{const dx=pt[0]-center[0],dy=pt[1]-center[1],l=Math.hypot(dx,dy)||1,x=pt[0]+dx/l*.6,y=pt[1]+dy/l*.6;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();ctx.clip();ctx.transform(aa,bb,cc,dd,tx,ty);
 const x=Math.min(a[0],b[0],c[0]),y=Math.min(a[1],b[1],c[1]),sw=Math.max(a[0],b[0],c[0])-x,sh=Math.max(a[1],b[1],c[1])-y;
 ctx.drawImage(m.img,m.col*m.cell,0,m.cell,m.img.height,0,0,m.cell,m.img.height);ctx.restore();
}
function drawRaw(ctx,x,y,scale,name='Firepaw',state='idle',time=0,options={}){
 const m=asset(name,options);if(!m?.ready)return vectorDraw(ctx,x,y,scale,name,state,time,options);
 m.cell=m.img.width/m.cols;const q=art.models[name]||art.models.Firepaw,p=art.sample(state,time,options.phase,q.tempo),unit=200/(m.base-15),f=options.face??1,edge=margins(m);
 ctx.save();ctx.translate(x,y);ctx.fillStyle='#142b2440';ctx.beginPath();ctx.ellipse(0,2,28*scale*m.scale*(1-p.lift/220),7*scale,0,0,7);ctx.fill();ctx.scale(scale*unit*m.scale*f,scale*unit*m.scale);ctx.translate(-m.cx,-m.base);
 if(state==='idle'){
  // Root stays planted; tiny horizontal breathing avoids feet hovering on each bob.
  ctx.translate(m.cx,m.base);ctx.scale(1+Math.sin(time*2)*.002,1);ctx.translate(-m.cx,-m.base);
  ctx.drawImage(m.img,m.col*m.cell+edge.left,0,m.cell-edge.left-edge.right,m.img.height,edge.left,0,m.cell-edge.left-edge.right,m.img.height);
 }else{
  ctx.translate(0,supportOffset(m,p,state)-p.lift/unit);
  const def=armDefinition(m,ctx),body=def?rigPart(ctx,m,def,0):null,bodyModel=body?{...m,img:body,col:0}:m,farInFront=p.armL<-.55||(state==='attack'&&p.p>.43&&p.p<.8);if(def&&!farInFront)drawArm(ctx,m,p,def,def.arms[0]);
  const cols=10,rows=18,vertices=[],mapped=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const pt=[edge.left+(m.cell-edge.left-edge.right)*i/cols,(m.img.height-1)*j/rows];vertices.push(pt);mapped.push(skinPoint(m,p,pt))}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;triangle(ctx,bodyModel,[vertices[a],vertices[b],vertices[d]],[mapped[a],mapped[b],mapped[d]]);triangle(ctx,bodyModel,[vertices[a],vertices[d],vertices[c]],[mapped[a],mapped[d],mapped[c]])}
  if(def){drawArm(ctx,m,p,def,def.arms[1]);if(farInFront)drawArm(ctx,m,p,def,def.arms[0]);}
 }
 if(state==='attack'&&p.swipeHand){ctx.save();ctx.globalAlpha=p.impact;const side=p.swipeHand==='right'?1:-1;ctx.strokeStyle=side>0?'#f7d38d':'#fff0bc';ctx.lineWidth=6;for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(m.cx+(side>0?96:62),m.shoulder+(side>0?65:80),65+k*13,side>0?-1.1:-.65,side>0?.65:1.05);ctx.stroke()}ctx.restore()}
 ctx.restore();return p;
}
function draw(ctx,x,y,scale,name='Firepaw',state='idle',time=0,options={}){
 const m=asset(name,options),cache=window.WarriorRasterCache;
 if(!m?.ready||state==='idle'||options.debug||scale>1.3||!cache)return drawRaw(ctx,x,y,scale,name,state,time,options);
 const model=art.models[name]||art.models.Firepaw,p=art.sample(state,time,options.phase,model.tempo),frames=options.lod==='npc'?16:32,frame=Math.min(frames-1,Math.floor(p.p*frames)),key='pose:'+frames+':'+m.cols+':'+m.col+':'+state+':'+frame;
 const npc=options.lod==='npc',quality=npc?1.15:1.5,cw=npc?270:352,ch=npc?390:496,cx=npc?135:176,base=npc?360:456;
 const cv=cache.get(key,()=>{const cv=cache.canvas(ctx,cw,ch);if(!cv)return null;drawRaw(cv.getContext('2d'),cx,base,quality,name,state,(frame+.5)/frames*Math.PI*2/(1.8*model.tempo),{...options,face:1,phase:(frame+.5)/frames});return cv});
 if(!cv)return drawRaw(ctx,x,y,scale,name,state,time,options);
 ctx.save();ctx.translate(x,y);ctx.scale(scale/quality*(options.face??1),scale/quality);ctx.drawImage(cv,-cx,-base);ctx.restore();return p;
}

function portrait(ctx,w,h,name,time=0,options={}){let m=asset(name,options);if(!m?.ready)return vectorPortrait(ctx,w,h,name,time);ctx.clearRect(0,0,w,h);let cell=m.img.width/m.cols,sx=m.col*cell+Math.max(0,m.cx-145),sy=0,sw=Math.min(285,cell-(m.cx-145)),sh=m.neck+22;ctx.save();ctx.beginPath();ctx.arc(w/2,h/2,Math.min(w,h)*.49,0,Math.PI*2);ctx.clip();ctx.fillStyle='#315746';ctx.fillRect(0,0,w,h);let z=Math.min(w/sw,h/sh);ctx.drawImage(m.img,sx,sy,sw,sh,(w-sw*z)/2,(h-sh*z)/2,sw*z,sh*z);ctx.restore()}

function rigPoints(name,state,time,options={}){
 const m=asset(name,options);if(!m)return null;const p=art.sample(state,time,options.phase,(art.models[name]||art.models.Firepaw).tempo),cx=m.cx;
 const rest={root:[cx,m.base],hip:[cx,m.hip],neck:[cx,m.neck],head:[cx,m.neck-90],tail:[cx-120,m.hip+25],hipL:[cx-25,m.hip],hipR:[cx+34,m.hip],kneeL:[cx-66,m.knee],kneeR:[cx+49,m.knee],footL:[m.feet?.[0]??cx-80,m.base],footR:[m.feet?.[1]??cx+69,m.base],shoulderL:[cx-54,m.shoulder],shoulderR:[cx+40,m.shoulder],elbowL:[cx-92,m.shoulder+105],elbowR:[cx+79,m.shoulder+105],pawL:[cx-86,m.shoulder+192],pawR:[cx+113,m.shoulder+192]};
 const unit=200/(m.base-15)*m.scale,face=options.face??1,correction=state==='idle'?0:supportOffset(m,p,state),points={};
 for(const [id,restPoint]of Object.entries(rest)){const v=state==='idle'?restPoint:skinPoint(m,p,restPoint);points[id]=[(v[0]-cx)*unit*face,(v[1]-m.base+correction)*unit-(state==='idle'?0:p.lift*m.scale)]}const def=armDefinitions.get(m.img)?.get(m.col);if(def)for(const arm of def.arms){const chain=armChain(m,p,arm),side=arm.side<0?'L':'R';for(const [id,v]of [['shoulder',chain.shoulder],['elbow',chain.elbow],['paw',chain.paw]])points[id+side]=[(v[0]-cx)*unit*face,(v[1]-m.base+correction)*unit-(state==='idle'?0:p.lift*m.scale)]}points.root=[0,0];return points;
}
function rig(ctx,x,y,scale,name,state,time,options={}){const model=asset(name,options);if(model?.ready)armDefinition(model,ctx);let p=rigPoints(name,state,time,options);if(!p)return;ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.strokeStyle='#a4f1ec';ctx.lineWidth=1.4;for(const chain of [['hipL','kneeL','footL'],['hipR','kneeR','footR'],['shoulderL','elbowL','pawL'],['shoulderR','elbowR','pawR'],['hip','neck','head'],['hip','tail']]){ctx.beginPath();chain.forEach((id,i)=>i?ctx.lineTo(...p[id]):ctx.moveTo(...p[id]));ctx.stroke()}for(const [key,v]of Object.entries(p)){ctx.beginPath();ctx.arc(v[0],v[1],key==='root'?4:2.7,0,7);ctx.fillStyle=key==='root'?'#f7cd85':'#e1ffff';ctx.fill()}ctx.restore();}

art.draw=function(...args){const result=draw(...args);if(args[7]?.debug)rig(...args);return result};art.portrait=portrait;
window.WarriorPaint={stages,asset,rigPoints,rig,bodyPoint(name,pose,point){return skinPoint(asset(name),pose,point)},armAudit(ctx,name,state,phase){const m=asset(name);if(!m?.ready)return null;const def=armDefinition(m,ctx),p=art.sample(state,0,phase,(art.models[name]||art.models.Firepaw).tempo);return def?def.arms.map(a=>({rest:a,posed:armChain(m,p,a)})):null},armDebug(ctx,name){const m=asset(name);if(!m?.ready)return null;const def=armDefinition(m,ctx);return def?{def,body:rigPart(ctx,m,def,0),parts:def.arms.map(a=>({upper:rigPart(ctx,m,def,a.upper),lower:rigPart(ctx,m,def,a.lower)}))}:null},ready:()=>heroLoaded&&castLoaded&&extraLoaded,setAssets(hero,cast,extra){armDefinitions=new WeakMap();extraImage=extra||null;extraLoaded=!!extra||typeof Image==='undefined';heroImage=hero;castImage=cast;heroLoaded=!!hero;castLoaded=!!cast}};
})();
