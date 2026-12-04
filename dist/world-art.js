/* Painted terrain, physical camp landmarks and independently articulated environment layers. */
(function(){
'use strict';
const structures=[
 {id:'highrock',name:'Mỏm Đá Cao',en:'Highrock',tile:0,x:1120,y:760,w:620,h:560,rx:225,ry:170,entry:{x:1120,y:815},kind:'stone',subtitle:'Nơi thủ lĩnh triệu tập bộ tộc',desc:'Mỏm đá phủ rêu nhìn xuống sân trại. Hang thủ lĩnh nằm ngay dưới chân đá, sau một rèm địa y.'},
 {id:'medicine',name:'Hang quân y',en:'Medicine den',tile:1,x:620,y:1050,w:560,h:470,rx:205,ry:165,entry:{x:620,y:1105},kind:'stone',subtitle:'Dược thảo và những vết thương',desc:'Lối dương xỉ dẫn vào khe đá rợp bóng. Yellowfang giữ ổ rêu, lá thuốc và những bó thảo dược ở đây.'},
 {id:'nursery',name:'Nhà trẻ',en:'Nursery',tile:2,x:1760,y:610,w:520,h:440,rx:190,ry:155,entry:{x:1760,y:665},kind:'bush',subtitle:'Một mái ấm dưới bụi mâm xôi',desc:'Những nhánh mâm xôi đan dày bảo vệ mèo con. Lớp rêu mềm và những câu chuyện nhỏ giữ ấm căn ổ.'},
 {id:'warriors',name:'Ổ chiến binh',en:'Warriors’ den',tile:3,x:1770,y:990,w:570,h:470,rx:210,ry:160,entry:{x:1770,y:1045},kind:'bush',subtitle:'Nghỉ ngơi sau những cuộc tuần tra',desc:'Một bụi gai lớn với những hốc ngủ kín gió. Những chiến binh trao đổi dấu mùi và ôn lại thế phòng thủ.'},
 {id:'apprentices',name:'Ổ tập sự',en:'Apprentices’ den',tile:4,x:1360,y:1430,w:500,h:460,rx:182,ry:155,entry:{x:1360,y:1485},kind:'fern',subtitle:'Dương xỉ, gốc cây và bài học đầu tiên',desc:'Một gốc cây phủ rêu che cho những ổ ngủ dưới dương xỉ. Đây là nơi Firepaw hồi sức giữa các bài học.'},
 {id:'elders',name:'Ổ trưởng lão',en:'Elders’ den',tile:5,x:750,y:1440,w:520,h:440,rx:190,ry:155,entry:{x:750,y:1495},kind:'log',subtitle:'Những ký ức của khu rừng',desc:'Thân cây đổ tạo một hốc trú ấm, lót rêu dày. Công việc nhỏ của tập sự là thay rêu và lắng nghe.'},
 {id:'prey',name:'Kho mồi',en:'Fresh-kill pile',tile:6,x:1110,y:1070,w:180,h:100,rx:55,ry:35,entry:{x:1110,y:1140},kind:'pile',subtitle:'Không chiến binh nào ăn trước bộ tộc',desc:'Con mồi được gom trên nền lá khô ở giữa trại. Mang thành quả săn bắt về để chia sẻ với cả bộ tộc.'},
 {id:'entrance',name:'Cổng kim tước',en:'Gorse tunnel',tile:7,x:1920,y:1430,w:510,h:450,rx:185,ry:155,entry:{x:1920,y:1485},kind:'bush',subtitle:'Ranh giới giữa mái nhà và rừng sâu',desc:'Một đường hầm dưới bụi kim tước có hoa vàng. Mùi bộ tộc ở đây dẫn đường cho những cuộc tuần tra trở về.'}
];
let assets={ground:null,camp:null,flora:null,interiors:null},loaded={ground:false,camp:false,flora:false,interiors:false},failed={ground:false,camp:false,flora:false,interiors:false};
const api={structures,debug:false,ready:()=>Object.keys(loaded).every(k=>loaded[k]||failed[k]),setAssets(g,c,f,i){assets={ground:g,camp:c,flora:f,interiors:i};Object.keys(loaded).forEach(k=>loaded[k]=!!assets[k])},find:id=>structures.find(s=>s.id===id)};
if(typeof Image!=='undefined')for(const [key,file]of Object.entries({ground:'forest-ground.webp',camp:'camp-structures.webp',flora:'forest-flora.webp',interiors:'den-interiors.webp'})){const im=new Image();assets[key]=im;im.onload=()=>{loaded[key]=true;notify()};im.onerror=()=>{failed[key]=true;notify()};im.src='assets/'+file;}
function notify(){if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('world-art-ready'))}
function oval(ctx,x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
const bounds={camp:[[8,21,434,420],[7,59,433,410],[10,83,429,402],[6,70,431,403],[8,31,436,393],[7,87,433,397],[8,206,430,379],[8,25,429,395]],flora:[[9,7,508,501],[57,8,451,502],[12,95,506,498],[10,42,510,480],[22,18,489,490],[27,94,488,462]]};
api.anchors=bounds;
function tile(ctx,key,index,cols,rows,x,y,w,h,sourceY=0,sourceH=1){const im=assets[key];if(!loaded[key]||!im)return;let cw=im.width/cols,ch=im.height/rows,b=bounds[key]?.[index]||[2,2,cw-2,ch-2],sw=b[2]-b[0]+1,sh=b[3]-b[1]+1,sx=(index%cols)*cw+b[0],sy=Math.floor(index/cols)*ch+b[1]+sourceY*sh;ctx.drawImage(im,sx,sy,sw,sh*sourceH,x,y,w,h)}
api.terrain=function(ctx,view,time){const {screen,zoom,W,H}=view;ctx.fillStyle='#536d43';ctx.fillRect(0,0,W,H);let p=screen(0,0);if(loaded.ground){const im=assets.ground,tw=2400*zoom,th=1700*.62*zoom,iw=im.width,ih=im.height;// Mirror complete painted tiles outside the playable bounds; never stretch a
 // one-pixel edge into a striped sky when the camera follows an elevated actor.
 for(let ix=-1;ix<=1;ix++)for(let iy=-1;iy<=1;iy++){ctx.save();ctx.translate(p.x+ix*tw+(ix%2?tw:0),p.y+iy*th+(iy%2?th:0));ctx.scale(ix%2?-1:1,iy%2?-1:1);ctx.drawImage(im,0,0,tw,th);ctx.restore()}}else{let g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#446143');g.addColorStop(1,'#a29c60');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 // Small glints travel down the painted stream, not across the clearing.
 ctx.save();ctx.strokeStyle='#e5efd455';ctx.lineWidth=1.2*zoom;for(let i=0;i<28;i++){let wy=((i*72+time*17)%1700),wx=305+Math.sin(wy*.008)*39,p=screen(wx,wy);ctx.beginPath();ctx.moveTo(p.x-8*zoom,p.y);ctx.quadraticCurveTo(p.x,p.y-2*zoom,p.x+12*zoom,p.y);ctx.stroke()}ctx.restore();
};
api.tree=function(ctx,t,view,time,actors=[]){if(!loaded.flora)return;let p=view.screen(t.x,t.y),z=view.zoom,h=t.h*1.25,w=h*.88;if(p.x<-w||p.x>view.W+w||p.y<-20||p.y>view.H+h)return;let near=actors.some(a=>{let ap=view.screen(a.x,a.y,api.heightAt(a.x,a.y));return t.y>a.y&&Math.abs(p.x-ap.x)<w*.48&&p.y-h<ap.y&&p.y>ap.y-200*z});ctx.save();ctx.translate(p.x,p.y);ctx.scale(z,z);oval(ctx,5,3,w*.27,13,'#283d2440');
 // Roots remain planted; the crown has a separate wind pivot.
 tile(ctx,'flora',t.seed%2,3,2,-w/2,-h*.29,w,h*.29,.71,.29);ctx.save();ctx.globalAlpha=near?.24:1;ctx.translate(0,-h*.24);ctx.rotate(Math.sin(time*.65+t.seed)*.009);tile(ctx,'flora',t.seed%2,3,2,-w/2,-h*.76,w,h*.76,0,.76);ctx.restore();if(api.debug){oval(ctx,0,0,4,4,'#f3d18b');oval(ctx,0,-h*.24,4,4,'#84dfd4')}ctx.restore()};
api.fern=function(ctx,x,y,scale,view,time,flowers=false){if(!loaded.flora)return;let p=view.screen(x,y);ctx.save();ctx.translate(p.x,p.y);ctx.scale(view.zoom*scale,view.zoom*scale);ctx.rotate(Math.sin(time*.9+x)*.025);tile(ctx,'flora',flowers?5:2,3,2,-42,-60,84,60);if(api.debug)oval(ctx,0,0,3,3,'#f3d18b');ctx.restore()};
// Geometry is shared by rendering, collision, interaction and navigation.
// Coordinates stay in the same world while walking through a doorway: no teleport/modal.
for(const s of structures){s.door= s.id==='prey'?0:Math.max(130,s.w*.27);s.room={x:s.x,y:s.y-135,rx:s.w*.32,ry:145};}
api.inside=function(x,y){return structures.find(s=>s.door&&((x-s.room.x)/s.room.rx)**2+((y-s.room.y)/s.room.ry)**2<1)||null};
function corridor(s,x,y,pad=0){return Math.abs(x-s.x)<s.door/2-pad&&y>s.y-(s.id==='entrance'?335:145)&&y<s.y+55;}
api.collides=function(x,y){return structures.some(s=>{
 if(s.id==='prey')return ((x-s.x)/s.rx)**2+((y-s.y)/s.ry)**2<1;
 const room=s.room,inner=((x-room.x)/(room.rx-18))**2+((y-room.y)/(room.ry-18))**2<1;
 if(inner||corridor(s,x,y,14))return false;
 return ((x-room.x)/(room.rx+30))**2+((y-room.y)/(room.ry+30))**2<1;
})};
api.nearest=function(x,y,max=105){let room=api.inside(x,y);if(room)return{s:room,d:0};return structures.map(s=>({s,d:Math.hypot(x-s.entry.x,y-s.entry.y)})).filter(v=>v.d<max).sort((a,b)=>a.d-b.d)[0]||null};
api.canUse=function(s,p){return api.inside(p.x,p.y)?.id===s.id||Math.hypot(p.x-s.entry.x,p.y-s.entry.y)<145};
function polygon(ctx,points,fill,stroke){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function localFloor(ctx,s){
 const r=s.room,dy=(r.y-s.y)*.62,ry=r.ry*.62;
 ctx.save();ctx.beginPath();ctx.ellipse(0,dy,r.rx,ry,0,0,7);ctx.clip();
 const g=ctx.createRadialGradient(0,dy+25,10,0,dy,r.rx);g.addColorStop(0,'#a69c67');g.addColorStop(1,'#374737');ctx.fillStyle=g;ctx.fillRect(-r.rx,dy-ry,r.rx*2,ry*2);
 for(let i=0;i<90;i++){let x=Math.sin(i*42.8)*r.rx,y=dy+Math.cos(i*19.3)*ry;oval(ctx,x,y,5+(i%7),1.5,i%2?'#d3ba7d33':'#203c2c33')}
 // A clear central aisle; nests and supplies are along the walls.
 for(const side of [-1,1]){let x=side*r.rx*.59,y=dy-12;oval(ctx,x,y,45,22,'#34482e');oval(ctx,x,y,38,16,'#87935b');for(let j=0;j<14;j++){ctx.strokeStyle=j%2?'#b4b17a':'#556e43';ctx.beginPath();ctx.moveTo(x-34+j*5,y+Math.sin(j)*12);ctx.lineTo(x-25+j*4,y-10+Math.cos(j)*6);ctx.stroke()}}
 if(s.id==='medicine')for(let i=0;i<5;i++){let x=-r.rx*.6+i*22,y=dy-ry*.48;oval(ctx,x,y,8,5,['#bcc17c','#798a52','#ad9c5d'][i%3]);ctx.strokeStyle='#506d37';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+4,y-18);ctx.stroke()}
 ctx.restore();
 // Walkable doorstep is flush with the ground.
 ctx.fillStyle='#8c936460';ctx.fillRect(-s.door/2,-38,s.door,70);
}
function roomOpening(ctx,s,occupied){const half=occupied?s.room.rx-20:s.door/2,top=occupied?-s.h*.86:-235,bottom=28;ctx.moveTo(-half,bottom);ctx.lineTo(half,bottom);ctx.lineTo(half,top+65);ctx.quadraticCurveTo(0,top-50,-half,top+65);ctx.closePath();return{half,top,bottom};}
api.floors=function(ctx,view,actors=[],list=structures){for(const s of list){if(!s.door)continue;let p=view.screen(s.x,s.y);ctx.save();ctx.translate(p.x,p.y);ctx.scale(view.zoom,view.zoom);ctx.beginPath();let r=roomOpening(ctx,s,api.inside(actors[0]?.x,actors[0]?.y)?.id===s.id);ctx.clip();
 if(loaded.interiors){let index=s.tile===7?3:s.tile;tile(ctx,'interiors',index,3,2,-r.half,r.top-5,r.half*2,r.bottom-r.top+5)}else localFloor(ctx,s);ctx.restore()}};
api.prop=function(ctx,s,view,time,actors=[],active=0){
 let p=view.screen(s.x,s.y),z=view.zoom;if(p.x<-s.w*z||p.x>view.W+s.w*z||p.y<-10||p.y>view.H+s.h*z)return;
 ctx.save();ctx.translate(p.x,p.y);ctx.scale(z,z);oval(ctx,0,0,s.w*.40,16,'#293b2542');
 const occupant=api.inside(actors[0]?.x,actors[0]?.y)?.id===s.id;
 const viewer=actors[0];
 if(viewer&&viewer.y<s.y&&s.y-viewer.y<650&&!occupant){const q=view.screen(viewer.x,viewer.y,api.heightAt(viewer.x,viewer.y)),lx=(q.x-p.x)/z,ly=(q.y-p.y)/z;
  if(Math.abs(lx)<s.w*.5+45&&ly>-s.h-10&&ly<40){ctx.beginPath();ctx.rect(-s.w/2-5,-s.h-5,s.w+10,s.h+60);ctx.moveTo(lx+68,ly-95);ctx.ellipse(lx,ly-95,68,122,0,0,Math.PI*2,true);ctx.clip('evenodd')}
 }

 if(s.door){
   // Cut a genuine arch out of the facade. When occupied, expose the room, retaining
   // side walls and the rear roof rim. This is a section view, never whole-prop fading.
   ctx.beginPath();ctx.rect(-s.w/2-4,-s.h-4,s.w+8,s.h+50);roomOpening(ctx,s,occupant);ctx.clip('evenodd');
 }
 if(s.kind==='bush'||s.kind==='fern'){
   tile(ctx,'camp',s.tile,4,2,-s.w/2,-s.h*.45,s.w,s.h*.45,.55,.45);
   ctx.save();ctx.translate(0,-s.h*.42);ctx.rotate(Math.sin(time*.7+s.x)*.006);tile(ctx,'camp',s.tile,4,2,-s.w/2,-s.h*.58,s.w,s.h*.58,0,.58);ctx.restore();
 }else if(s.id==='highrock'){
  // The painted cave is the grounded base. Its old decorative upper stairs are
  // replaced by the real textured surface mesh, so visible steps are walkable.
  tile(ctx,'camp',s.tile,4,2,-s.w/2,-s.h*.45,s.w,s.h*.45,.55,.45);
 }else tile(ctx,'camp',s.tile,4,2,-s.w/2,-s.h,s.w,s.h);
 ctx.restore();
 if(active){let e=view.screen(s.entry.x,s.entry.y);ctx.save();ctx.strokeStyle='#e8d198';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(e.x,e.y,28*z,10*z,0,0,7);ctx.stroke();ctx.restore()}
};
// Climbable stone terraces. Top polygons and collision use these exact coordinates.
const terraces=[];
for(let i=0;i<10;i++)terraces.push({id:'highrock-step-'+i,x:740+i*26,y:330,w:26,d:130,z:(i+1)*28,kind:'step'});
terraces.push({id:'highrock-summit',x:1000,y:310,w:245,d:150,z:280,kind:'summit'});
// A broad forest ridge with a continuous southern approach and a level summit.
const ridge={id:'forest-ridge',x:1970,y:330,w:245,d:420,z:165,ramp:260,kind:'ridge'};
api.surfaces=terraces.concat(ridge);
api.heightAt=function(x,y){
 for(const t of terraces)if(x>=t.x&&x<=t.x+t.w&&y>=t.y&&y<=t.y+t.d)return t.z;
 if(x>=ridge.x&&x<=ridge.x+ridge.w&&y>=ridge.y&&y<=ridge.y+ridge.d){return ridge.z*Math.min(1,Math.max(0,(ridge.y+ridge.d-y)/ridge.ramp))}
 return 0;
};
api.canTraverse=function(from,to){
 const n=Math.max(1,Math.ceil(Math.hypot(to.x-from.x,to.y-from.y)/6));let z=api.heightAt(from.x,from.y);
 for(let i=1;i<=n;i++){let x=from.x+(to.x-from.x)*i/n,y=from.y+(to.y-from.y)*i/n,nz=api.heightAt(x,y);if(api.collides(x,y)||Math.abs(nz-z)>29)return false;z=nz}return true;
};
api.rocks=function(ctx,view){
 for(const t of terraces.concat([{...ridge,d:ridge.d-ridge.ramp,kind:'summit'},{...ridge,y:ridge.y+ridge.d-ridge.ramp,d:ridge.ramp}])){
  const zBack=t.z,zFront=t.kind==='ridge'?0:t.z;
  const top=[view.screen(t.x,t.y,zBack),view.screen(t.x+t.w,t.y,zBack),view.screen(t.x+t.w,t.y+t.d,zFront),view.screen(t.x,t.y+t.d,zFront)];
  const front=[top[3],top[2],view.screen(t.x+t.w,t.y+t.d),view.screen(t.x,t.y+t.d)];
  const side=[top[1],top[2],view.screen(t.x+t.w,t.y+t.d),view.screen(t.x+t.w,t.y)];
  for(const [pts,shade]of [[side,'#3c493a88'],[front,'#50534477'],[top,'#8f9c6b55']]){
    ctx.save();ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.clip();
    const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
    ctx.fillStyle=pts===top?'#899365':'#626956';ctx.fillRect(x,y,w,h);
    if(w>0&&h>0&&loaded.camp){const material=pts===top?[175,35,220,65]:pts===front?[355,100,55,230]:[320,145,45,225];ctx.drawImage(assets.camp,...material,x,y,w,h)}
    ctx.fillStyle=shade;ctx.fillRect(x,y,w,h);ctx.restore();
  }
  ctx.save();ctx.strokeStyle='#c3c79b99';ctx.lineWidth=2*view.zoom;ctx.beginPath();ctx.moveTo(top[3].x,top[3].y);ctx.lineTo(top[2].x,top[2].y);ctx.stroke();ctx.restore();
 }
};
api.rig=function(ctx,view,list=structures){
 for(const s of list){let p=view.screen(s.room.x,s.room.y),e=view.screen(s.entry.x,s.entry.y),root=view.screen(s.x,s.y);ctx.save();ctx.lineWidth=1.3;ctx.strokeStyle='#84dfd4';ctx.setLineDash([5,4]);ctx.beginPath();ctx.ellipse(p.x,p.y,s.room.rx*view.zoom,s.room.ry*.62*view.zoom,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.strokeStyle='#f3d18b';ctx.beginPath();ctx.moveTo(root.x-s.door/2*view.zoom,root.y);ctx.lineTo(root.x+s.door/2*view.zoom,root.y);ctx.moveTo(root.x,root.y);ctx.lineTo(e.x,e.y);ctx.stroke();oval(ctx,root.x,root.y,4,4,'#f3d18b');ctx.font="11px 'Be Vietnam Pro', sans-serif";ctx.textAlign='center';ctx.fillStyle='#f4e4b7';ctx.fillText('ROOT · '+s.name,root.x,root.y+19);ctx.restore()}
 for(const t of api.surfaces){const p=view.screen(t.x+t.w/2,t.y+t.d/2,api.heightAt(t.x+t.w/2,t.y+t.d/2));ctx.fillStyle='#f4d99d';ctx.font='11px sans-serif';ctx.fillText('z '+Math.round(api.heightAt(t.x+t.w/2,t.y+t.d/2)),p.x,p.y)}
};
api.map=function(ctx,w,h,player,time,large=false,debug=false){ctx.clearRect(0,0,w,h);if(loaded.ground)ctx.drawImage(assets.ground,0,0,w,h);else{ctx.fillStyle='#537046';ctx.fillRect(0,0,w,h)}ctx.fillStyle='#102b222b';ctx.fillRect(0,0,w,h);for(let i=0;i<structures.length;i++){let s=structures[i],x=s.entry.x/2400*w,y=s.entry.y/1700*h;ctx.save();if(debug){ctx.strokeStyle='#6eede0';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(s.room.x/2400*w,s.room.y/1700*h,s.room.rx/2400*w,s.room.ry/1700*h,0,0,7);ctx.stroke()}oval(ctx,x,y,large?9:2.7,large?9:2.7,'#243e2e');if(large){ctx.fillStyle='#f4d49b';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText(String(i+1),x,y+4)}ctx.restore()}for(const t of api.surfaces){ctx.fillStyle='#b5b39399';ctx.strokeStyle='#dfdbb2';ctx.lineWidth=.6;ctx.fillRect(t.x/2400*w,t.y/1700*h,t.w/2400*w,t.d/1700*h);ctx.strokeRect(t.x/2400*w,t.y/1700*h,t.w/2400*w,t.d/1700*h)}let x=player.x/2400*w,y=player.y/1700*h;oval(ctx,x,y,large?6:3.5,large?6:3.5,'#fff2bf');ctx.strokeStyle='#3b5c39';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,large?9:5,0,7);ctx.stroke();if(large){for(let p of [{x:1580,y:1300,n:'Bãi Dương Xỉ'},{x:1850,y:520,n:'Bãi tập biên giới'},{x:470,y:680,n:'Bờ suối Rêu'}]){ctx.font="12px 'Be Vietnam Pro', sans-serif";ctx.textAlign='center';ctx.fillStyle='#233e2b';ctx.fillText(p.n,p.x/2400*w,p.y/1700*h)}}};
// A* over the game's real walkability. Diagonal moves never cut a blocked corner.
api.route=function(from,to,walkable){let size=20,cols=121,rows=86,key=(x,y)=>y*cols+x,start={x:Math.round(from.x/size),y:Math.round(from.y/size)},goal={x:Math.round(to.x/size),y:Math.round(to.y/size)};let open=[{...start,g:0,f:0}],came=new Map(),best=new Map([[key(start.x,start.y),0]]),visited=new Set(),final=null;const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(let iterations=0;open.length&&iterations<12000;iterations++){open.sort((a,b)=>a.f-b.f);let n=open.shift(),k=key(n.x,n.y);if(visited.has(k))continue;visited.add(k);if(Math.hypot(n.x*size-to.x,n.y*size-to.y)<size*1.3&&walkable(to.x,to.y)&&api.canTraverse({x:n.x*size,y:n.y*size},to)){final=k;break}for(let [dx,dy]of dirs){let x=n.x+dx,y=n.y+dy,nk=key(x,y);if(x<0||x>=cols||y<0||y>=rows||visited.has(nk)||!walkable(x*size,y*size))continue;if(!api.canTraverse({x:n.x*size,y:n.y*size},{x:x*size,y:y*size}))continue;if(dx&&dy&&(!walkable((n.x+dx)*size,n.y*size)||!walkable(n.x*size,(n.y+dy)*size)))continue;let g=n.g+Math.hypot(dx,dy);if(g>=(best.get(nk)??Infinity))continue;best.set(nk,g);came.set(nk,k);open.push({x,y,g,f:g+Math.hypot(x-goal.x,y-goal.y)})}}
 if(final===null)return[];let keys=[final];while(came.has(final)){final=came.get(final);keys.push(final)}keys.reverse();let points=keys.slice(1).map(k=>({x:(k%cols)*size,y:Math.floor(k/cols)*size}));if(walkable(to.x,to.y)&&api.canTraverse(points[points.length-1]||from,to))points.push({x:to.x,y:to.y});return points;};
window.WarriorWorld=api;
})();
