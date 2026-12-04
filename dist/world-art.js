/* Painted terrain, physical camp landmarks and independently articulated environment layers. */
(function(){
'use strict';
const structures=[
 {id:'highrock',name:'Mỏm Đá Cao',en:'Highrock',tile:0,x:2700,y:2000,w:850,h:797,rx:275,ry:180,entry:{x:2785,y:2080},kind:'stone',subtitle:'Nơi thủ lĩnh triệu tập bộ tộc',desc:'Mỏm đá phủ rêu nhìn xuống sân trại. Hang thủ lĩnh nằm ngay dưới chân đá, sau một rèm địa y.'},
 {id:'medicine',name:'Hang quân y',en:'Medicine den',tile:1,x:1200,y:2600,w:650,h:536,rx:220,ry:175,entry:{x:1245,y:2680},kind:'stone',subtitle:'Dược thảo và những vết thương',desc:'Lối dương xỉ dẫn vào khe đá rợp bóng. Yellowfang giữ ổ rêu, lá thuốc và những bó thảo dược ở đây.'},
 {id:'nursery',name:'Nhà trẻ',en:'Nursery',tile:2,x:4100,y:2150,w:650,h:495,rx:220,ry:175,entry:{x:4145,y:2230},kind:'bush',subtitle:'Một mái ấm dưới bụi mâm xôi',desc:'Những nhánh mâm xôi đan dày bảo vệ mèo con. Lớp rêu mềm và những câu chuyện nhỏ giữ ấm căn ổ.'},
 {id:'warriors',name:'Ổ chiến binh',en:'Warriors’ den',tile:3,x:4200,y:3400,w:680,h:532,rx:230,ry:175,entry:{x:4215,y:3480},kind:'bush',subtitle:'Nghỉ ngơi sau những cuộc tuần tra',desc:'Một bụi gai lớn với những hốc ngủ kín gió. Những chiến binh trao đổi dấu mùi và ôn lại thế phòng thủ.'},
 {id:'apprentices',name:'Ổ tập sự',en:'Apprentices’ den',tile:4,x:2900,y:4400,w:600,h:508,rx:210,ry:175,entry:{x:2970,y:4480},kind:'fern',subtitle:'Dương xỉ, gốc cây và bài học đầu tiên',desc:'Một gốc cây phủ rêu che cho những ổ ngủ dưới dương xỉ. Đây là nơi Firepaw hồi sức giữa các bài học.'},
 {id:'elders',name:'Ổ trưởng lão',en:'Elders’ den',tile:5,x:1300,y:4150,w:650,h:475,rx:220,ry:175,entry:{x:1355,y:4230},kind:'log',subtitle:'Những ký ức của khu rừng',desc:'Thân cây đổ tạo một hốc trú ấm, lót rêu dày. Công việc nhỏ của tập sự là thay rêu và lắng nghe.'},
 {id:'prey',name:'Kho mồi',en:'Fresh-kill pile',tile:6,x:2800,y:3200,w:180,h:74,rx:55,ry:35,entry:{x:2800,y:3280},kind:'pile',subtitle:'Không chiến binh nào ăn trước bộ tộc',desc:'Con mồi được gom trên nền lá khô ở giữa trại. Mang thành quả săn bắt về để chia sẻ với cả bộ tộc.'},
 {id:'entrance',name:'Cổng kim tước',en:'Gorse tunnel',tile:7,x:4700,y:4600,w:600,h:528,rx:210,ry:175,entry:{x:4700,y:4680},kind:'bush',subtitle:'Ranh giới giữa mái nhà và rừng sâu',desc:'Một đường hầm dưới bụi kim tước có hoa vàng. Mùi bộ tộc ở đây dẫn đường cho những cuộc tuần tra trở về.'}
];

const WIDTH=6400,HEIGHT=5200;
const files={camp:'camp-structures.webp',flora:'forest-flora.webp',interiors:'den-interiors.webp',outcrop:'forest-outcrop.webp',moss:'ground-moss.webp',earth:'ground-earth.webp',water:'ground-water.webp'};
let assets={},loaded={},failed={};
// Shared bounded raster LRU. Rebuildable visual data never enters game saves.
const raster=window.WarriorRasterCache={limit:128*1024*1024,bytes:0,hits:0,misses:0,evictions:0,entries:new Map(),
 dispose(cv){if(typeof cv.close==='function')cv.close();else{cv.width=1;cv.height=1}},
 canvas(ctx,w,h){if(typeof OffscreenCanvas!=='undefined')return new OffscreenCanvas(w,h);if(ctx.canvas?.constructor?.name==='CanvasElement')return new ctx.canvas.constructor(w,h);if(typeof document!=='undefined'&&document.createElement){const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv}return null},
 get(key,build){let v=this.entries.get(key);if(v){this.hits++;this.entries.delete(key);this.entries.set(key,v);return v.canvas}this.misses++;const surface=build();if(!surface)return null;const cv=typeof surface.transferToImageBitmap==='function'?surface.transferToImageBitmap():surface;const bytes=cv.width*cv.height*4;if(bytes>this.limit)return cv;while(this.bytes+bytes>this.limit&&this.entries.size){const [k,v]=this.entries.entries().next().value;this.entries.delete(k);this.dispose(v.canvas);this.bytes-=v.bytes;this.evictions++}this.entries.set(key,{canvas:cv,bytes});this.bytes+=bytes;return cv},
 clear(){for(const v of this.entries.values())this.dispose(v.canvas);this.entries.clear();this.bytes=0},stats(){return{bytes:this.bytes,limit:this.limit,entries:this.entries.size,hits:this.hits,misses:this.misses,evictions:this.evictions}}};
const api={structures,width:WIDTH,height:HEIGHT,revision:2,debug:false,
 ready:()=>Object.keys(files).every(k=>loaded[k]||failed[k]),
 failures:()=>Object.keys(files).filter(k=>failed[k]),
 setAssets(g,c,f,i,o,m,e,w){raster.clear();assets={ground:g,camp:c,flora:f,interiors:i,outcrop:o,moss:m,earth:e,water:w};for(const k of Object.keys(files))loaded[k]=!!assets[k]},
 find:id=>structures.find(s=>s.id===id)};
if(typeof Image!=='undefined')for(const [key,file]of Object.entries(files)){
 const im=new Image();assets[key]=im;im.onload=()=>{loaded[key]=true;notify()};im.onerror=()=>{failed[key]=true;notify()};im.src='assets/'+file+'?v=perf4';
}
function notify(){raster.clear();if(window.dispatchEvent&&typeof Event!=='undefined')window.dispatchEvent(new Event('world-art-ready'))}
function oval(ctx,x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
// Content crops, not arbitrary pieces. Every exterior is drawn intact at native aspect.
const bounds={camp:[[8,21,434,420],[7,59,433,410],[10,83,429,402],[6,70,431,403],[8,31,436,393],[7,87,433,397],[8,206,430,379],[8,25,429,395]],flora:[[16,13,494,494],[68,14,428,494],[16,89,489,495],[28,102,481,438],[8,51,499,448],[69,97,460,436]],outcrop:[[13,106,1436,903]]};
api.anchors=bounds;
function tile(ctx,key,index,cols,rows,x,y,w,h){
 const im=assets[key];if(!loaded[key]||!im)return;
 const cw=im.width/cols,ch=im.height/rows,b=bounds[key]?.[index]||[0,0,cw-1,ch-1];
 ctx.drawImage(im,(index%cols)*cw+b[0],Math.floor(index/cols)*ch+b[1],b[2]-b[0]+1,b[3]-b[1]+1,x,y,w,h);
}
for(const s of structures){
 const b=bounds.camp[s.tile];s.h=s.w*(b[3]-b[1]+1)/(b[2]-b[0]+1);
 s.door=s.id==='prey'?0:160;s.doorX=s.entry.x;
 s.room={x:s.doorX,y:s.y-140,rx:s.w*.29,ry:160};
}

const patternCache=new WeakMap();
function materials(ctx){if(patternCache.has(ctx))return patternCache.get(ctx);const m={moss:loaded.moss?ctx.createPattern(assets.moss,'repeat'):'#6a7c42',earth:loaded.earth?ctx.createPattern(assets.earth,'repeat'):'#baa06c',water:loaded.water?ctx.createPattern(assets.water,'repeat'):'#87a99e'};if(loaded.moss&&loaded.earth)patternCache.set(ctx,m);return m}
function riverX(y){return 700+Math.sin(y*.0012)*100}
function groundPlan(ctx,time=0){
 const mat=materials(ctx);const clearing=(x,y,rx,ry)=>{ctx.fillStyle=mat.earth;for(let i=6;i>=0;i--){ctx.globalAlpha=i===0?.78:.09;ctx.beginPath();for(let j=0;j<=64;j++){const a=j/64*Math.PI*2,r=1+Math.sin(a*5+x*.01)*.055+Math.cos(a*7+y*.01)*.035,px=x+Math.cos(a)*(rx+i*12)*r,py=y+Math.sin(a)*(ry+i*12)*r;j?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fill()}ctx.globalAlpha=1};ctx.fillStyle=mat.moss;ctx.fillRect(0,0,WIDTH,HEIGHT);
 const road=(x,y,tx,ty,width)=>{
  ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+(tx-x)*.35,y+(ty-y)*.1,x+(tx-x)*.7,ty,tx,ty);
  ctx.lineCap='round';for(const [extra,alpha]of [[90,.06],[70,.1],[50,.15],[30,.25],[15,.5]]){ctx.globalAlpha=alpha;ctx.strokeStyle=mat.earth;ctx.lineWidth=width+extra;ctx.stroke()}ctx.globalAlpha=1;ctx.strokeStyle=mat.earth;ctx.lineWidth=width;ctx.stroke();
 };
 // Painted, fixed-scale materials: world size never magnifies a whole illustration.
 for(const s of structures){if(s.id==='prey')continue;road(2800,3000,s.entry.x,s.entry.y,155);clearing(s.x,s.y,s.w*.64,310)}
 road(4700,4680,5350,3600,140);road(4100,2230,5250,1150,120);road(1245,2680,1070,3860,105);
 clearing(2800,3000,480,420);
 ctx.beginPath();for(let y=0;y<=HEIGHT;y+=80){const x=riverX(y);y?ctx.lineTo(x,y):ctx.moveTo(x,y)}
 for(const [width,color]of [[240,'#536c3c55'],[205,'#726e49'],[170,'#416d66'],[132,'#719f8b']]){ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()}
 for(let i=0;i<100;i++){const y=i*53+15,x=riverX(y)+(i%2?1:-1)*(92+(i%5)*5);oval(ctx,x,y,10+i%11,7+i%7,i%3?'#8c9871':'#c2bb8c')}
 ctx.strokeStyle='#e4ebc788';ctx.lineWidth=2;for(let i=0;i<45;i++){const y=(i*119+time*16)%HEIGHT,x=riverX(y);ctx.beginPath();ctx.moveTo(x-22,y);ctx.quadraticCurveTo(x,y-6,x+23,y);ctx.stroke()}
}
api.terrain=function(ctx,view,time){
 const p=view.screen(0,0),z=view.zoom,size=512,sh=size*.62;ctx.fillStyle='#3c593c';ctx.fillRect(0,0,view.W,view.H);
 const x0=Math.max(0,Math.floor(-p.x/z/size)),x1=Math.min(Math.ceil(WIDTH/size)-1,Math.floor((view.W-p.x)/z/size));
 const y0=Math.max(0,Math.floor(-p.y/(z*.62)/size)),y1=Math.min(Math.ceil(HEIGHT/size)-1,Math.floor((view.H-p.y)/(z*.62)/size));
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
  const cv=raster.get('terrain:'+x+':'+y,()=>{const cv=raster.canvas(ctx,size,Math.ceil(sh));if(!cv)return null;const g=cv.getContext('2d');g.translate(-x*size,-y*sh);g.scale(1,.62);groundPlan(g,0);return cv});
  if(!cv){ctx.save();ctx.translate(p.x,p.y);ctx.scale(z,z*.62);groundPlan(ctx,time);ctx.restore();return}
  ctx.drawImage(cv,0,0,size,sh,p.x+x*size*z,p.y+y*sh*z,size*z,sh*z);
 }
};
api.tree=function(ctx,t,view,time,actors=[]){
 if(!loaded.flora)return;const p=view.screen(t.x,t.y),z=view.zoom,h=t.h,b=bounds.flora[t.seed%2],w=h*(b[2]-b[0]+1)/(b[3]-b[1]+1);
 if(p.x<-w*z||p.x>view.W+w*z||p.y<0||p.y>view.H+h*z)return;
 const obscures=actors.some(a=>{const q=view.screen(a.x,a.y,api.heightAt(a.x,a.y));return t.y>a.y&&Math.abs(p.x-q.x)<w*.35*z&&q.y>p.y-h*z&&q.y<p.y});
 ctx.save();ctx.translate(p.x,p.y);ctx.scale(z,z);oval(ctx,0,0,w*.22,12,'#203c2638');
 ctx.globalAlpha=obscures?.35:1;ctx.rotate(Math.sin(time*.55+t.seed)*.0015);tile(ctx,'flora',t.seed%2,3,2,-w/2,-h,w,h);
 ctx.globalAlpha=1;if(api.debug){oval(ctx,0,0,4,4,'#f1d692');ctx.strokeStyle='#7bd7c8';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-h*.65);ctx.stroke()}ctx.restore();
};
api.fern=function(ctx,x,y,scale,view,time,flowers=false){
 if(!loaded.flora)return;const p=view.screen(x,y,api.heightAt(x,y));if(p.x<-100||p.x>view.W+100||p.y<0||p.y>view.H+100)return;
 ctx.save();ctx.translate(p.x,p.y);ctx.scale(view.zoom*scale,view.zoom*scale);ctx.rotate(Math.sin(time*.8+x)*.018);tile(ctx,'flora',flowers?5:2,3,2,-35,-58,70,58);ctx.restore();
};
// Deterministic decorative meadow; no collision or save data is attached to grass.
const noise=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const trails=structures.filter(s=>s.id!=='prey').map(s=>[2800,3000,s.entry.x,s.entry.y,155]);
trails.push([4700,4680,5350,3600,140],[4100,2230,5250,1150,120],[1245,2680,1070,3860,105]);
const trailSegments=[];for(const [a,b,c,d,w]of trails){let px=a,py=b;for(let k=1;k<=8;k++){const t=k/8,u=1-t,nx=u*u*u*a+3*u*u*t*(a+(c-a)*.35)+3*u*t*t*(a+(c-a)*.7)+t*t*t*c,ny=u*u*u*b+3*u*u*t*(b+(d-b)*.1)+3*u*t*t*d+t*t*t*d;const radius=w*.52;trailSegments.push({x:px,y:py,dx:nx-px,dy:(ny-py)*.62,len:(nx-px)**2+((ny-py)*.62)**2,r2:radius**2,l:Math.min(px,nx)-radius,r:Math.max(px,nx)+radius,t:Math.min(py,ny)-radius/.62,b:Math.max(py,ny)+radius/.62});px=nx;py=ny}}

function segmentDistance(x,y,a,b,c,d){const dx=c-a,dy=d-b,k=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a-dx*k,(y-b-dy*k)*.62)}
function meadowAt(x,y){
 if(Math.abs(x-riverX(y))<140||api.surfaceAt(x,y)||structures.some(s=>Math.abs(x-s.x)<s.w*.57&&y>s.y-390&&y<s.y+105))return 0;
 for(const seg of trailSegments){if(x<seg.l||x>seg.r||y<seg.t||y>seg.b)continue;const dx=x-seg.x,dy=(y-seg.y)*.62,k=Math.max(0,Math.min(1,(dx*seg.dx+dy*seg.dy)/seg.len));if((dx-seg.dx*k)**2+(dy-seg.dy*k)**2<seg.r2)return 0}

 return Math.hypot(x-2800,(y-3000)*.8)<390?.35:1;
}
let meadowBands;
function buildMeadow(){
 meadowBands=new Map();for(let y=100;y<HEIGHT-80;y+=58)for(let x=100;x<WIDTH-80;x+=62){const n=x+y*13,px=x+noise(n)*51,py=y+noise(n+1)*45,d=meadowAt(px,py);if(noise(n+2)>=d*.92)continue;
  const t={x:px,y:py,s:.58+noise(n+3)*.55,t:noise(n+4)<.15?3:noise(n+5)<.5?4:2},gx=Math.floor(px/384),gy=Math.floor(py/96),key=gx+':'+gy;
  if(!meadowBands.has(key))meadowBands.set(key,{band:true,key,x:gx*384,y:(gy+1)*96,items:[]});meadowBands.get(key).items.push(t);
 }
 for(const band of meadowBands.values()){let l=Infinity,r=-Infinity,top=Infinity,bottom=-Infinity;for(const card of band.items){const b=bounds.flora[card.t],h=(card.t===3?73:78)*card.s,w=h*(b[2]-b[0]+1)/(b[3]-b[1]+1),x=card.x-band.x,y=(card.y-band.y)*.62;l=Math.min(l,x-w*.75-3);r=Math.max(r,x+w*.75+3);top=Math.min(top,y-h-3);bottom=Math.max(bottom,y+10)}band.crop={l:Math.floor(l),top:Math.floor(top),w:Math.ceil(r)-Math.floor(l),h:Math.ceil(bottom)-Math.floor(top)}}
}
api.meadow=function(view,actors=[]){
 if(!meadowBands)buildMeadow();const origin=view.screen(0,0),z=view.zoom,out=[];
 const x0=Math.floor((-origin.x/z-100)/384),x1=Math.floor(((view.W-origin.x)/z+100)/384),y0=Math.floor(-origin.y/(z*.62)/96)-1,y1=Math.floor(((view.H+100-origin.y)/(z*.62))/96);
 for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const band=meadowBands.get(x+':'+y);if(!band)continue;
  // Split only bands sharing an actor's ground-depth interval: exact ordering at feet.
  if(actors.some(a=>a.y>band.y-96&&a.y<=band.y&&a.x>band.x-130&&a.x<band.x+514))out.push(...band.items);else out.push(band);
 }return out;
};
function grassCard(ctx,t,view,time,actors=[]){
 const p=view.screen(t.x,t.y),b=bounds.flora[t.t],h=(t.t===3?73:78)*t.s,w=h*(b[2]-b[0]+1)/(b[3]-b[1]+1),z=view.zoom;
 const near=actors.some(a=>Math.hypot(a.x-t.x,(a.y-t.y)*.62)<65);
 ctx.save();ctx.translate(p.x,p.y);ctx.scale(z,z);ctx.globalAlpha=near?.42:.94;ctx.transform(1,0,Math.sin(time*.85+t.x*.02)*.035,1,0,0);ctx.strokeStyle='#9aad6688';ctx.lineWidth=1;ctx.beginPath();for(let j=0;j<7;j++){const bx=(noise(t.x+j*7)-.5)*w*1.35,by=noise(t.y+j)*8;ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+3,by-7,bx+(j%2?5:-3),by-11-noise(j+t.x)*10)}ctx.stroke();tile(ctx,'flora',t.t,3,2,-w/2,-h,w,h);ctx.restore();
}
api.grass=function(ctx,t,view,time,actors=[]){
 if(!loaded.flora)return;if(!t.band){grassCard(ctx,t,view,time,actors);return}
 const cv=raster.get('meadow:'+t.key,()=>{const cv=raster.canvas(ctx,t.crop.w,t.crop.h);if(!cv)return null;const local={zoom:1,screen:(x,y)=>({x:x-t.x-t.crop.l,y:(y-t.y)*.62-t.crop.top})},g=cv.getContext('2d');for(const card of t.items)grassCard(g,card,local,0,[]);return cv});
 if(!cv){for(const card of t.items)grassCard(ctx,card,view,time,actors);return}
 const p=view.screen(t.x,t.y),z=view.zoom;ctx.drawImage(cv,p.x+t.crop.l*z,p.y+t.crop.top*z,t.crop.w*z,t.crop.h*z);
};
api.atmosphere=function(ctx,view,time,indoors=false){
 const {W,H}=view;ctx.save();
 // Feathered ellipses remove the old hard-edged screen-space beam polygons.
 if(!indoors){
 ctx.globalCompositeOperation='multiply';let shade=ctx.createRadialGradient(W*.52,H*.38,W*.15,W*.5,H*.5,W*.72);shade.addColorStop(0,'#ffffff');shade.addColorStop(.65,'#d5e2d7');shade.addColorStop(1,'#667f78');ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
 ctx.globalCompositeOperation='screen';
 for(let i=0;i<7;i++){const p=view.screen(i<2?[2800,1200][i]:1500+(i-2)*830,i<2?[2550,2800][i]:1350+i%2*690);ctx.save();ctx.translate(p.x,p.y);ctx.rotate(.38);ctx.scale(1,3.6);const g=ctx.createRadialGradient(0,0,0,0,0,150*view.zoom);g.addColorStop(0,'#f8dd8145');g.addColorStop(.45,'#e5d88824');g.addColorStop(1,'#d4dc9b00');ctx.fillStyle=g;ctx.fillRect(-160*view.zoom,-160*view.zoom,320*view.zoom,320*view.zoom);ctx.restore()}
 // Low, very transparent moving mist stays behind HUD and does not hide doors.
 for(let i=0;i<3;i++){const x=W*(.2+i*.34)+Math.sin(time*.035+i)*40,y=H*(.45+i*.2);ctx.save();ctx.translate(x,y);ctx.scale(3.5,1);const g=ctx.createRadialGradient(0,0,0,0,0,105);g.addColorStop(0,'#c8dfcd09');g.addColorStop(1,'#c8dfcd00');ctx.fillStyle=g;ctx.fillRect(-110,-110,220,220);ctx.restore()}
 for(let i=0;i<70;i++){const x=300+noise(i+90)*(WIDTH-600),y=200+noise(i+190)*(HEIGHT-400),p=view.screen(x+Math.sin(time*.3+i)*19,y+Math.cos(time*.22+i)*18,15+noise(i+300)*70);if(p.x<0||p.x>W||p.y<0||p.y>H)continue;const a=.35+.3*Math.sin(time*1.3+i),g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,12);g.addColorStop(0,`rgba(255,239,148,${a})`);g.addColorStop(.2,`rgba(255,236,137,${a*.5})`);g.addColorStop(1,'#dbe99000');ctx.fillStyle=g;ctx.fillRect(p.x-12,p.y-12,24,24)}
 }
 ctx.restore();
};
function corridor(s,x,y,pad=0){return Math.abs(x-s.doorX)<s.door/2-pad&&y>s.y-(s.id==='entrance'?360:160)&&y<s.y+90}
api.inside=function(x,y){return structures.find(s=>s.door&&y<s.y-30&&((x-s.room.x)/(s.room.rx-18))**2+((y-s.room.y)/(s.room.ry-18))**2<1)||null};
api.collides=function(x,y){
 if(supportOn(ridge,x,y)===null&&((x-ridge.x)/(ridge.w*.43))**2+((y-(ridge.y-100))/190)**2<1)return true;
 return structures.some(s=>{
  if(s.id==='highrock'&&supportOn(rock,x,y)!==null)return false;
  if(!s.door)return ((x-s.x)/s.rx)**2+((y-s.y)/s.ry)**2<1;
  const r=s.room,inner=((x-r.x)/(r.rx-18))**2+((y-r.y)/(r.ry-18))**2<1;
  if(inner||corridor(s,x,y,12))return false;
  if(s.id==='highrock'&&((x-s.x)/(s.w*.46))**2+((y-(s.y-150))/240)**2<1)return true;
  return ((x-r.x)/(r.rx+25))**2+((y-r.y)/(r.ry+25))**2<1;
 });
};
api.nearest=function(x,y,max=110){const s=api.inside(x,y);if(s)return{s,d:0};return structures.map(s=>({s,d:Math.hypot(x-s.entry.x,y-s.entry.y)})).filter(v=>v.d<max).sort((a,b)=>a.d-b.d)[0]||null};
api.canUse=(s,p)=>api.inside(p.x,p.y)?.id===s.id||Math.hypot(p.x-s.entry.x,p.y-s.entry.y)<145;
api.floors=function(){}; // Exteriors retain their original painted doorway and floor.
api.prop=function(ctx,s,view,time,actors=[],active=0){
 const p=view.screen(s.x,s.y),z=view.zoom;if(p.x<-s.w*z||p.x>view.W+s.w*z||p.y<0||p.y>view.H+s.h*z)return;
 ctx.save();ctx.translate(p.x,p.y);ctx.scale(z,z);oval(ctx,0,0,s.w*.36,12,'#213a2738');
 tile(ctx,'camp',s.tile,4,2,-s.w/2,-s.h,s.w,s.h);ctx.restore();
 if(active){const e=view.screen(s.entry.x,s.entry.y);ctx.save();ctx.strokeStyle='#edce89';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(e.x,e.y,25*z,8*z,0,0,7);ctx.stroke();ctx.restore()}
};
api.interior=function(ctx,s,view){
 const {W,H,zoom:z}=view;ctx.fillStyle='#182b23';ctx.fillRect(0,0,W,H);
 const size=Math.max(W,H),left=(W-size)/2,top=(H-size)/2;
 const tileIndex=s.id==='entrance'?3:s.tile;
 if(loaded.interiors)tile(ctx,'interiors',tileIndex,3,2,left,top,size,size);
 else{ctx.fillStyle='#6a7750';ctx.fillRect(0,0,W,H)}
 const e=view.screen(s.doorX,s.y-10);ctx.save();ctx.strokeStyle='#e9d19a';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(e.x,e.y,30*z,9*z,0,0,7);ctx.stroke();ctx.fillStyle='#e9d19a';ctx.font="13px 'Be Vietnam Pro',sans-serif";ctx.textAlign='center';ctx.fillText('LỐI RA · ĐI XUỐNG',e.x,e.y+25*z);ctx.restore();
};
// Walkable paths are annotated ON the intact painted rock, in local image UVs.
// Each knot maps its painted pixel to an exact world position and support height.
function surface(id,asset,x,y,w,h,knots,level){
 const path=knots.map(([u,v,z])=>({x:x+(u-.5)*w,y:y+(z-(1-v)*h)/.62,z}));
 const end=path[path.length-1],bounds={l:Math.min(...path.map(p=>p.x))-85,r:Math.max(...path.map(p=>p.x))+85,t:Math.min(...path.map(p=>p.y))-85,b:Math.max(...path.map(p=>p.y))+85};return{id,asset,x,y,w,h,path,level,bounds,summit:{x:end.x,y:end.y,z:end.z,rx:85,ry:48},lane:52};
}
const highrock=structures[0];
const rock=surface('highrock','camp',highrock.x,highrock.y,highrock.w,highrock.h,[[.03,.98,0],[.12,.91,0],[.20,.71,65],[.31,.53,140],[.42,.35,220],[.63,.115,300]],300);
const ridge=surface('forest-ridge','outcrop',5300,2150,850,850*798/1424,[[.02,.99,0],[.12,.90,0],[.25,.71,55],[.42,.50,115],[.68,.20,185]],185);
api.surfaces=[rock,ridge];api.summit=id=>api.surfaces.find(t=>t.id===id)?.summit;
function supportOn(t,x,y){
 if(x<t.bounds.l||x>t.bounds.r||y<t.bounds.t||y>t.bounds.b)return null;
 const top=t.summit;if(((x-top.x)/top.rx)**2+((y-top.y)/top.ry)**2<=1)return top.z;
 let best=null;
 for(let i=0;i<t.path.length-1;i++){
  const a=t.path[i],b=t.path[i+1],dx=b.x-a.x,dy=b.y-a.y,len=dx*dx+dy*dy;
  const k=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/len)),px=a.x+dx*k,py=a.y+dy*k,d=Math.hypot(x-px,y-py);
  if(d<=t.lane&&(!best||d<best.d))best={d,z:a.z+(b.z-a.z)*k};
 }return best?.z??null;
}
api.surfaceAt=function(x,y){return api.surfaces.find(t=>supportOn(t,x,y)!==null)||null};
api.heightAt=function(x,y){const t=api.surfaceAt(x,y);return t?supportOn(t,x,y):0};
api.canTraverse=function(from,to){
 const n=Math.max(1,Math.ceil(Math.hypot(to.x-from.x,to.y-from.y)/6));let z=api.heightAt(from.x,from.y);
 for(let i=1;i<=n;i++){const x=from.x+(to.x-from.x)*i/n,y=from.y+(to.y-from.y)*i/n,nz=api.heightAt(x,y);if(api.collides(x,y)||Math.abs(nz-z)>22)return false;z=nz}return true;
};
// The outcrop is one original painted sprite. No atlas fragments stretched over boxes.
api.rocks=function(ctx,view){const t=ridge,p=view.screen(t.x,t.y);ctx.save();ctx.translate(p.x,p.y);ctx.scale(view.zoom,view.zoom);tile(ctx,'outcrop',0,1,1,-t.w/2,-t.h,t.w,t.h);ctx.restore()};
api.depth=function(a){const t=api.surfaceAt(a.x,a.y);return t&&api.heightAt(a.x,a.y)>0?t.y+1:a.y};
api.rig=function(ctx,view,list=structures){
 ctx.save();ctx.lineWidth=1.3;
 for(const s of list){const r=view.screen(s.room.x,s.room.y),p=view.screen(s.x,s.y),e=view.screen(s.doorX,s.y-30);ctx.strokeStyle='#78d8c9';ctx.beginPath();ctx.ellipse(r.x,r.y,s.room.rx*view.zoom,s.room.ry*.62*view.zoom,0,0,7);ctx.stroke();ctx.strokeStyle='#efcf86';ctx.beginPath();ctx.moveTo(e.x-s.door/2*view.zoom,e.y);ctx.lineTo(e.x+s.door/2*view.zoom,e.y);ctx.stroke();oval(ctx,p.x,p.y,4,4,'#efcf86');}
 for(const t of api.surfaces){ctx.strokeStyle='#f4d58d';ctx.beginPath();t.path.forEach((k,i)=>{const p=view.screen(k.x,k.y,k.z);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});ctx.stroke();for(const k of t.path){const p=view.screen(k.x,k.y,k.z);oval(ctx,p.x,p.y,4,4,'#81daca');}}
 ctx.restore();
};
api.map=function(ctx,w,h,player,time,large=false,debug=false){
 ctx.clearRect(0,0,w,h);const base=raster.get('map:'+w+':'+h,()=>{const cv=raster.canvas(ctx,w,h);if(!cv)return null;const g=cv.getContext('2d');g.scale(w/WIDTH,h/HEIGHT);groundPlan(g,0);return cv});if(base)ctx.drawImage(base,0,0);else{ctx.save();ctx.scale(w/WIDTH,h/HEIGHT);groundPlan(ctx,0);ctx.restore()}
 ctx.fillStyle='#102b2228';ctx.fillRect(0,0,w,h);const point=(x,y)=>({x:x/WIDTH*w,y:y/HEIGHT*h});
 for(let i=0;i<structures.length;i++){const s=structures[i],p=point(s.entry.x,s.entry.y);oval(ctx,p.x,p.y,large?10:3,large?10:3,'#243e2e');if(large){ctx.fillStyle='#f4d49b';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText(String(i+1),p.x,p.y+4)}if(debug){const r=point(s.room.x,s.room.y);ctx.strokeStyle='#6eede0';ctx.beginPath();ctx.ellipse(r.x,r.y,s.room.rx/WIDTH*w,s.room.ry/HEIGHT*h,0,0,7);ctx.stroke()}}
 for(const t of api.surfaces){ctx.strokeStyle='#efd59a';ctx.lineWidth=large?3:1;ctx.beginPath();t.path.forEach((k,i)=>{const p=point(k.x,k.y);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});ctx.stroke()}
 const p=point(player.x,player.y);oval(ctx,p.x,p.y,large?6:3,large?6:3,'#fff2bf');ctx.strokeStyle='#2c5137';ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,large?9:5,0,7);ctx.stroke();
 if(large)for(const a of [{x:5400,y:3550,n:'Bãi Dương Xỉ'},{x:5250,y:1100,n:'Bãi tập biên giới'},{x:900,y:3400,n:'Bờ suối Rêu'}]){const p=point(a.x,a.y);ctx.font="13px 'Be Vietnam Pro',sans-serif";ctx.textAlign='center';ctx.fillStyle='#233e2b';ctx.fillText(a.n,p.x,p.y)}
};
// Binary-heap A*: bounded by world dimensions, with sampled wall/cliff edges.
api.route=function(from,to,walkable){
 const edge=(a,b)=>{const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/6));for(let i=1;i<=n;i++)if(!walkable(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return api.canTraverse(a,b)};
 const size=24,cols=Math.ceil(WIDTH/size)+1,rows=Math.ceil(HEIGHT/size)+1,key=(x,y)=>y*cols+x;
 if(!walkable(to.x,to.y))return[];
 const heap=[],push=n=>{heap.push(n);let i=heap.length-1;while(i){const p=(i-1)>>1;if(heap[p].f<=n.f)break;heap[i]=heap[p];i=p}heap[i]=n},pop=()=>{const n=heap[0],end=heap.pop();if(heap.length){let i=0;while(true){let c=i*2+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1].f<heap[c].f)c++;if(heap[c].f>=end.f)break;heap[i]=heap[c];i=c}heap[i]=end}return n};
 let start={x:Math.round(from.x/size),y:Math.round(from.y/size)},goal={x:to.x/size,y:to.y/size};
 if(!walkable(start.x*size,start.y*size)||!edge(from,{x:start.x*size,y:start.y*size})){let found=null;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const p={x:start.x+dx,y:start.y+dy},q={x:p.x*size,y:p.y*size};if(walkable(q.x,q.y)&&edge(from,q)&&(!found||Math.hypot(q.x-from.x,q.y-from.y)<found.d))found={...p,d:Math.hypot(q.x-from.x,q.y-from.y)}}if(!found)return[];start=found}
 const sk=key(start.x,start.y),best=new Map([[sk,0]]),came=new Map(),seen=new Set();let final=null;push({...start,g:0,f:0});
 const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 for(let i=0;heap.length&&i<20000;i++){
  const n=pop(),k=key(n.x,n.y);if(seen.has(k))continue;seen.add(k);const a={x:n.x*size,y:n.y*size};
  if(Math.hypot(a.x-to.x,a.y-to.y)<size*1.4&&edge(a,to)){final=k;break}
  for(const [dx,dy]of dirs){const x=n.x+dx,y=n.y+dy,nk=key(x,y),b={x:x*size,y:y*size};if(x<0||x>=cols||y<0||y>=rows||seen.has(nk)||!walkable(b.x,b.y)||!edge(a,b))continue;if(dx&&dy&&(!walkable(a.x+dx*size,a.y)||!walkable(a.x,a.y+dy*size)))continue;
   const g=n.g+Math.hypot(dx,dy);if(g>=(best.get(nk)??Infinity))continue;best.set(nk,g);came.set(nk,k);push({x,y,g,f:g+Math.hypot(x-goal.x,y-goal.y)});
  }
 }
 if(final===null)return[];const keys=[final];while(came.has(final)){final=came.get(final);keys.push(final)}keys.reverse();const path=keys.map(k=>({x:k%cols*size,y:Math.floor(k/cols)*size}));path.push({x:to.x,y:to.y});return path;
};
window.WarriorWorld=api;
})();
