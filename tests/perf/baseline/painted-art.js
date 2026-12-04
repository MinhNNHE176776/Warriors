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
let heroImage=null,castImage=null,heroLoaded=false,castLoaded=false;
if(typeof Image!=='undefined'){heroImage=new Image();castImage=new Image();const notify=()=>{if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('warrior-art-ready'))};heroImage.onload=()=>{heroLoaded=true;notify()};castImage.onload=()=>{castLoaded=true;notify()};heroImage.onerror=castImage.onerror=()=>{if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('warrior-art-failed'))};heroImage.src='assets/fire-evolution-clean.png?v=skin2';castImage.src='assets/forest-cast-clean.png?v=skin2';}
function asset(name,options={}){if(name==='Firepaw'||stages.some(s=>s.id===name)){let index=options.stage??(name==='Firepaw'?1:stages.findIndex(s=>s.id===name));index=Math.max(0,Math.min(3,index));return{img:heroImage,ready:heroLoaded,cols:4,col:index,...stages[index]}}let m=cast[name];return m?{img:castImage,ready:castLoaded,cols:5,...m}:null}

function margins(m){return{left:m.cols===5&&m.col===1?22:0,right:m.cols===4?[0,35,65,0][m.col]:[0,30,25,45,0][m.col]}}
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
 for(const side of [-1,1]){
  const sh=[cx+(side<0?-54:40),m.shoulder],el=[cx+(side<0?-92:79),m.shoulder+105],paw=[cx+(side<0?-86:113),m.shoulder+192];
  const d=Math.min(segmentDistance(point,sh,el),segmentDistance(point,el,paw));
  const gate=(1-smooth(22,52,d))*smooth(m.shoulder-18,m.shoulder+25,y)*(1-smooth(m.shoulder+195,m.shoulder+228,y))*smooth(44,83,Math.abs(x-cx));
  const arm=rotate(rotate(point,el,((side<0?p.elbowL:p.elbowR))*.25*smooth(m.shoulder+65,m.shoulder+125,y)),sh,(side<0?p.armL:p.armR)*.30);
  result=mix(result,rotate(arm,hip,p.lean*.36),gate);
 }
 const tailGate=(1-smooth(cx-140,cx-85,x))*smooth(290,350,y)*(1-smooth(m.hip+130,m.hip+175,y));
 result=mix(result,rotate(point,[cx-65,m.hip+25],p.tail*.2),tailGate);
 const head=rotate(rotate(point,[cx,m.neck],p.head*.55),hip,p.lean*.36);
 return mix(result,head,1-smooth(m.neck-20,m.neck+30,y));
}
function supportOffset(m,p,state){if(state==='idle')return 0;const a=skinPoint(m,p,[m.cx-80,m.base]),b=skinPoint(m,p,[m.cx+69,m.base]);return m.base-Math.max(a[1],b[1])}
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
  const cols=10,rows=18,vertices=[],mapped=[];
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const pt=[edge.left+(m.cell-edge.left-edge.right)*i/cols,(m.img.height-1)*j/rows];vertices.push(pt);mapped.push(skinPoint(m,p,pt))}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;triangle(ctx,m,[vertices[a],vertices[b],vertices[d]],[mapped[a],mapped[b],mapped[d]]);triangle(ctx,m,[vertices[a],vertices[d],vertices[c]],[mapped[a],mapped[d],mapped[c]])}
 }
 if(state==='attack'&&p.p>.28&&p.p<.62){ctx.save();ctx.globalAlpha=Math.sin((p.p-.28)/.34*Math.PI);ctx.strokeStyle='#f7d38d';ctx.lineWidth=5;for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(m.cx+100,m.shoulder+65,65+k*13,-1.1,.65);ctx.stroke()}ctx.restore()}
 ctx.restore();return p;
}
function draw(ctx,x,y,scale,name='Firepaw',state='idle',time=0,options={}){
 const m=asset(name,options),cache=window.WarriorRasterCache;
 if(!m?.ready||state==='idle'||options.debug||scale>1.3||!cache)return drawRaw(ctx,x,y,scale,name,state,time,options);
 const model=art.models[name]||art.models.Firepaw,p=art.sample(state,time,options.phase,model.tempo),frames=32,frame=Math.min(frames-1,Math.floor(p.p*frames)),key='pose:'+m.cols+':'+m.col+':'+state+':'+frame;
 const cv=cache.get(key,()=>{const cv=cache.canvas(ctx,352,496);if(!cv)return null;drawRaw(cv.getContext('2d'),176,456,1.5,name,state,(frame+.5)/frames*Math.PI*2/(1.8*model.tempo),{...options,face:1,phase:(frame+.5)/frames});return cv});
 if(!cv)return drawRaw(ctx,x,y,scale,name,state,time,options);
 ctx.save();ctx.translate(x,y);ctx.scale(scale/1.5*(options.face??1),scale/1.5);ctx.drawImage(cv,-176,-456);ctx.restore();return p;
}

function portrait(ctx,w,h,name,time=0,options={}){let m=asset(name,options);if(!m?.ready)return vectorPortrait(ctx,w,h,name,time);ctx.clearRect(0,0,w,h);let cell=m.img.width/m.cols,sx=m.col*cell+Math.max(0,m.cx-145),sy=0,sw=Math.min(285,cell-(m.cx-145)),sh=m.neck+22;ctx.save();ctx.beginPath();ctx.arc(w/2,h/2,Math.min(w,h)*.49,0,Math.PI*2);ctx.clip();ctx.fillStyle='#315746';ctx.fillRect(0,0,w,h);let z=Math.min(w/sw,h/sh);ctx.drawImage(m.img,sx,sy,sw,sh,(w-sw*z)/2,(h-sh*z)/2,sw*z,sh*z);ctx.restore()}

function rigPoints(name,state,time,options={}){
 const m=asset(name,options);if(!m)return null;const p=art.sample(state,time,options.phase,(art.models[name]||art.models.Firepaw).tempo),cx=m.cx;
 const rest={root:[cx,m.base],hip:[cx,m.hip],neck:[cx,m.neck],head:[cx,m.neck-90],tail:[cx-120,m.hip+25],hipL:[cx-25,m.hip],hipR:[cx+34,m.hip],kneeL:[cx-66,m.knee],kneeR:[cx+49,m.knee],footL:[cx-80,m.base],footR:[cx+69,m.base],shoulderL:[cx-54,m.shoulder],shoulderR:[cx+40,m.shoulder],elbowL:[cx-92,m.shoulder+105],elbowR:[cx+79,m.shoulder+105],pawL:[cx-86,m.shoulder+192],pawR:[cx+113,m.shoulder+192]};
 const unit=200/(m.base-15)*m.scale,face=options.face??1,correction=state==='idle'?0:supportOffset(m,p,state),points={};
 for(const [id,restPoint]of Object.entries(rest)){const v=state==='idle'?restPoint:skinPoint(m,p,restPoint);points[id]=[(v[0]-cx)*unit*face,(v[1]-m.base+correction)*unit-(state==='idle'?0:p.lift*m.scale)]}points.root=[0,0];return points;
}
function rig(ctx,x,y,scale,name,state,time,options={}){let p=rigPoints(name,state,time,options);if(!p)return;ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.strokeStyle='#a4f1ec';ctx.lineWidth=1.4;for(const chain of [['hipL','kneeL','footL'],['hipR','kneeR','footR'],['shoulderL','elbowL','pawL'],['shoulderR','elbowR','pawR'],['hip','neck','head'],['hip','tail']]){ctx.beginPath();chain.forEach((id,i)=>i?ctx.lineTo(...p[id]):ctx.moveTo(...p[id]));ctx.stroke()}for(const [key,v]of Object.entries(p)){ctx.beginPath();ctx.arc(v[0],v[1],key==='root'?4:2.7,0,7);ctx.fillStyle=key==='root'?'#f7cd85':'#e1ffff';ctx.fill()}ctx.restore();}

art.draw=function(...args){const result=draw(...args);if(args[7]?.debug)rig(...args);return result};art.portrait=portrait;
window.WarriorPaint={stages,asset,rigPoints,rig,ready:()=>heroLoaded&&castLoaded,setAssets(hero,cast){heroImage=hero;castImage=cast;heroLoaded=!!hero;castLoaded=!!cast}};
})();
