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
if(typeof Image!=='undefined'){heroImage=new Image();castImage=new Image();const notify=()=>{if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('warrior-art-ready'))};heroImage.onload=()=>{heroLoaded=true;notify()};castImage.onload=()=>{castLoaded=true;notify()};heroImage.onerror=castImage.onerror=()=>{if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('warrior-art-failed'))};heroImage.src='assets/fire-evolution.png';castImage.src='assets/forest-cast.png';}
function asset(name,options={}){if(name==='Firepaw'||stages.some(s=>s.id===name)){let index=options.stage??(name==='Firepaw'?1:stages.findIndex(s=>s.id===name));index=Math.max(0,Math.min(3,index));return{img:heroImage,ready:heroLoaded,cols:4,col:index,...stages[index]}}let m=cast[name];return m?{img:castImage,ready:castLoaded,cols:5,...m}:null}
function clipPoly(ctx,pts){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.clip()}
function margins(m){return{left:m.cols===5&&m.col===1?22:0,right:m.cols===4?[0,35,65,0][m.col]:[0,30,25,45,0][m.col]}}
function renderPiece(ctx,m,pts,transform){ctx.save();if(transform)transform();clipPoly(ctx,pts);ctx.beginPath();let edge=margins(m);ctx.rect(edge.left,0,m.cell-edge.left-edge.right,m.img.height);ctx.clip();ctx.drawImage(m.img,m.col*m.cell,0,m.cell,m.img.height,0,0,m.cell,m.img.height);ctx.restore()}
function capsule(a,b,r1,r2){let dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,tx=dx/l,ty=dy/l;return[[a[0]+nx*r1-tx*15,a[1]+ny*r1-ty*15],[b[0]+nx*r2+tx*15,b[1]+ny*r2+ty*15],[b[0]-nx*r2+tx*15,b[1]-ny*r2+ty*15],[a[0]-nx*r1-tx*15,a[1]-ny*r1-ty*15]]}
function rotated(ctx,pivot,angle,draw){ctx.save();ctx.translate(...pivot);ctx.rotate(angle);ctx.translate(-pivot[0],-pivot[1]);draw();ctx.restore()}
function supportOffset(m,p,state){
 if(state==='idle')return -(p.hip+p.bob)/(200/(m.base-15));
 const turn=(pt,pivot,a)=>{let x=pt[0]-pivot[0],y=pt[1]-pivot[1];return[pivot[0]+x*Math.cos(a)-y*Math.sin(a),pivot[1]+x*Math.sin(a)+y*Math.cos(a)]};
 let feet=[];for(const [hip,knee,foot,angle,bend]of [[[m.cx-25,m.hip],[m.cx-66,m.knee],[m.cx-80,m.base],p.legL,p.kneeL-.08],[[m.cx+34,m.hip],[m.cx+49,m.knee],[m.cx+69,m.base],p.legR,p.kneeR-.08]])feet.push(turn(turn(foot,knee,bend*.66),hip,angle*.68)[1]);
 return m.base-Math.max(...feet)-(p.hip+p.bob)/(200/(m.base-15));
}
function draw(ctx,x,y,scale,name='Firepaw',state='idle',time=0,options={}){
 let m=asset(name,options);if(!m?.ready)return vectorDraw(ctx,x,y,scale,name,state,time,options);
 m.cell=m.img.width/m.cols;let q=art.models[name]||art.models.Firepaw,p=art.sample(state,time,options.phase,q.tempo),unit=200/(m.base-15),f=options.face??1,cx=m.cx;
 ctx.save();ctx.translate(x,y);ctx.fillStyle='#142b2450';ctx.beginPath();ctx.ellipse(0,3,31*scale*m.scale*(1-p.lift/190),9*scale,0,0,7);ctx.fill();ctx.scale(scale*unit*m.scale*f,scale*unit*m.scale);ctx.translate(-cx,-m.base);ctx.translate(0,(p.hip+p.bob-p.lift)/unit+supportOffset(m,p,state));
 if(state==='idle'){let edge=margins(m);ctx.drawImage(m.img,m.col*m.cell+edge.left,0,m.cell-edge.left-edge.right,m.img.height,edge.left,0,m.cell-edge.left-edge.right,m.img.height);ctx.restore();return p;}
 const hipL=[cx-25,m.hip],hipR=[cx+34,m.hip],knL=[cx-66,m.knee],knR=[cx+49,m.knee],footL=[cx-80,m.base],footR=[cx+69,m.base];
 const shL=[cx-54,m.shoulder],elL=[cx-92,m.shoulder+106],pawL=[cx-86,m.shoulder+192],shR=[cx+40,m.shoulder],elR=[cx+79,m.shoulder+104],pawR=[cx+113,m.shoulder+192];
 // Tail, then far leg: the tails stay behind the body at every action pose.
 let tail=[[0,310],[cx-113,310],[cx-111,m.hip-8],[cx-27,m.hip-12],[cx-20,m.hip+88],[cx-92,m.hip+142],[0,m.hip+142]];
 renderPiece(ctx,m,tail,()=>{ctx.translate(cx-38,m.hip+24);ctx.rotate(p.tail*.38);ctx.translate(-(cx-38),-(m.hip+24));});
 function leg(hip,knee,foot,angle,bend){rotated(ctx,hip,angle*.68,()=>{renderPiece(ctx,m,capsule(hip,knee,45,34));rotated(ctx,knee,bend*.66,()=>{renderPiece(ctx,m,capsule(knee,[foot[0],m.base+8],34,40))})})}
 leg(hipL,knL,footL,p.legL,p.kneeL-.08);leg(hipR,knR,footR,p.legR,p.kneeR-.08);
 rotated(ctx,[cx,m.hip],p.lean,()=>{
 function arm(sh,el,paw,angle,bend){rotated(ctx,sh,angle*.72,()=>{renderPiece(ctx,m,capsule(sh,el,37,30));rotated(ctx,el,bend*.6,()=>{renderPiece(ctx,m,capsule(el,paw,30,32))})})}
 arm(shR,elR,pawR,p.armR-.12,p.elbowR+.15);
 // Chest/ruff and pelvis cover the segment roots and keep the organic fur silhouette.
 const broad=name==='Tigerclaw'||name==='Yellowfang'||options.stage===3;
 let width=broad?87:66;
 renderPiece(ctx,m,[[cx-width,m.neck-10],[cx+width,m.neck-5],[cx+width+6,m.shoulder+58],[cx+53,m.hip-44],[cx+65,m.hip+23],[cx+22,m.hip+40],[cx-47,m.hip+24],[cx-57,m.hip-15],[cx-43,m.shoulder+115],[cx-width-3,m.shoulder+34]]);
 arm(shL,elL,pawL,p.armL+.12,p.elbowL-.15);
 renderPiece(ctx,m,[[cx-134,0],[Math.min(m.cell,cx+146),0],[Math.min(m.cell,cx+146),m.neck-3],[cx+73,m.neck+17],[cx-39,m.neck+18],[cx-134,m.neck-15]],()=>{ctx.translate(cx,m.neck);ctx.rotate(p.head);ctx.translate(-cx,-m.neck)});
 });
 if(state==='attack'&&p.p>.28&&p.p<.62){ctx.save();ctx.globalAlpha=Math.sin((p.p-.28)/.34*Math.PI);ctx.strokeStyle='#f7d38d';ctx.lineWidth=8;for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(cx+95,m.shoulder+70,95+k*16,-1.2,.7);ctx.stroke()}ctx.restore()}
 ctx.restore();return p;
}
function portrait(ctx,w,h,name,time=0,options={}){let m=asset(name,options);if(!m?.ready)return vectorPortrait(ctx,w,h,name,time);ctx.clearRect(0,0,w,h);let cell=m.img.width/m.cols,sx=m.col*cell+Math.max(0,m.cx-145),sy=0,sw=Math.min(285,cell-(m.cx-145)),sh=m.neck+22;ctx.save();ctx.beginPath();ctx.arc(w/2,h/2,Math.min(w,h)*.49,0,Math.PI*2);ctx.clip();ctx.fillStyle='#315746';ctx.fillRect(0,0,w,h);let z=Math.min(w/sw,h/sh);ctx.drawImage(m.img,sx,sy,sw,sh,(w-sw*z)/2,(h-sh*z)/2,sw*z,sh*z);ctx.restore()}
function rigPoints(name,state,time,options={}){const m=asset(name,options);if(!m)return null;const p=art.sample(state,time,options.phase,(art.models[name]||art.models.Firepaw).tempo),cx=m.cx;const rotate=(point,pivot,a)=>{let dx=point[0]-pivot[0],dy=point[1]-pivot[1];return[pivot[0]+dx*Math.cos(a)-dy*Math.sin(a),pivot[1]+dx*Math.sin(a)+dy*Math.cos(a)]};const torso=point=>rotate(point,[cx,m.hip],p.lean);let points={root:[cx,m.base],hip:[cx,m.hip],neck:torso([cx,m.neck]),head:torso(rotate([cx,m.neck-90],[cx,m.neck],p.head)),tail:[cx-38,m.hip+24]};
for(const [side,hip,knee,foot,angle,bend]of [['L',[cx-25,m.hip],[cx-66,m.knee],[cx-80,m.base],p.legL,p.kneeL-.08],['R',[cx+34,m.hip],[cx+49,m.knee],[cx+69,m.base],p.legR,p.kneeR-.08]]){points['hip'+side]=hip;points['knee'+side]=rotate(knee,hip,angle*.68);points['foot'+side]=rotate(rotate(foot,knee,bend*.66),hip,angle*.68)}
for(const [side,sh,el,paw,angle,bend]of [['L',[cx-54,m.shoulder],[cx-92,m.shoulder+106],[cx-86,m.shoulder+192],p.armL+.12,p.elbowL-.15],['R',[cx+40,m.shoulder],[cx+79,m.shoulder+104],[cx+113,m.shoulder+192],p.armR-.12,p.elbowR+.15]]){points['shoulder'+side]=torso(sh);points['elbow'+side]=torso(rotate(el,sh,angle*.72));points['paw'+side]=torso(rotate(rotate(paw,el,bend*.6),sh,angle*.72))}
const unit=200/(m.base-15)*m.scale,face=options.face??1;for(const k of Object.keys(points)){let v=points[k];points[k]=[(v[0]-cx)*unit*face,(v[1]-m.base)*unit+(p.hip+p.bob-p.lift)*m.scale+supportOffset(m,p,state)*unit]}points.root=[0,0];return points;}
function rig(ctx,x,y,scale,name,state,time,options={}){let p=rigPoints(name,state,time,options);if(!p)return;ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.strokeStyle='#a4f1ec';ctx.lineWidth=1.4;for(const chain of [['hipL','kneeL','footL'],['hipR','kneeR','footR'],['shoulderL','elbowL','pawL'],['shoulderR','elbowR','pawR'],['hip','neck','head'],['hip','tail']]){ctx.beginPath();chain.forEach((id,i)=>i?ctx.lineTo(...p[id]):ctx.moveTo(...p[id]));ctx.stroke()}for(const [key,v]of Object.entries(p)){ctx.beginPath();ctx.arc(v[0],v[1],key==='root'?4:2.7,0,7);ctx.fillStyle=key==='root'?'#f7cd85':'#e1ffff';ctx.fill()}ctx.restore();}

art.draw=function(...args){const result=draw(...args);if(args[7]?.debug)rig(...args);return result};art.portrait=portrait;
window.WarriorPaint={stages,asset,rigPoints,rig,ready:()=>heroLoaded&&castLoaded,setAssets(hero,cast){heroImage=hero;castImage=cast;heroLoaded=!!hero;castLoaded=!!cast}};
})();
