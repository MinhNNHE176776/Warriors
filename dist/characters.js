/* Original vector character art and articulated motion, inspired by the supplied character chart. */
(function(){
'use strict';
const INK='#24252c', TAU=Math.PI*2;
const models={
 Firepaw:{name:'Firepaw',title:'Ngọn lửa mới của ThunderClan',trait:'Bốc đồng · Dũng cảm · Chân thành',description:'Bộ lông cam vằn như ngọn lửa, đôi mắt xanh luôn mở rộng và đuôi dài. Firepaw không giấu được sự háo hức trong từng bước chân.',fur:'#f09532',shadow:'#ba5429',light:'#ffd58c',hair:'#f28a21',hairShadow:'#c8571d',eyes:'#91c952',cloth:'#637851',clothShade:'#3e5142',accent:'#d9b86d',scarf:'#9eb17b',build:.92,height:1,tempo:1.15,style:'flame'},
 Graypaw:{name:'Graypaw',title:'Người bạn không bao giờ lùi bước',trait:'Tinh nghịch · Trung thành · Cởi mở',description:'Vai rộng, mái lông than đổ sang một bên, vằn đậm và nụ cười nhếch. Lông ngực bạc và chiếc đuôi xù đi cùng nhịp bước nặng mà vui vẻ.',fur:'#92979e',shadow:'#666c77',light:'#d4d6cf',hair:'#424951',hairShadow:'#2d343e',eyes:'#e3d56b',cloth:'#626e70',clothShade:'#3c4b50',accent:'#b9aaa0',scarf:'#ac655c',build:1.16,height:.95,tempo:.9,style:'sweep'},
 Bluestar:{name:'Bluestar',title:'Sự bình tĩnh giữa giông bão',trait:'Điềm tĩnh · Uy nghiêm · Từng trải',description:'Đôi mắt băng xanh, mái lông dài bất đối xứng và lớp lông ngực bạc. Bluestar luôn đứng thẳng, ngay cả khi khu rừng nổi gió.',fur:'#789cc3',shadow:'#4d6d9d',light:'#c1dbec',hair:'#45638d',hairShadow:'#344760',eyes:'#6de1ef',cloth:'#43658b',clothShade:'#2a3b60',accent:'#e0ca8f',scarf:'#9bb3d3',build:.96,height:1.1,tempo:.7,style:'long',cloak:true},
 Yellowfang:{name:'Yellowfang',title:'Dược thảo, móng vuốt và lòng tốt',trait:'Cộc cằn · Tinh tường · Bao dung',description:'Lông xù, một tai sứt, ánh nhìn nghi ngờ và lớp lông ngực rối. Dáng hơi khom giấu một người bảo vệ tận tâm.',fur:'#969581',shadow:'#666e64',light:'#d2cab0',hair:'#696e61',hairShadow:'#434d45',eyes:'#ded06c',cloth:'#6c7450',clothShade:'#424e3d',accent:'#c7b784',scarf:'#ada17b',build:1.08,height:.96,tempo:.7,style:'shag',satchel:true},
 Sandstorm:{name:'Sandstorm',title:'Nhanh như gió, sắc như cát',trait:'Kiêu hãnh · Nhanh nhẹn · Quyết đoán',description:'Lông vàng nhạt, tóc vuốt cao, tàn nhang trên má và bộ lông vàng cát. Dáng đứng tự tin và ánh mắt sắc cho thấy cô luôn sẵn sàng vượt lên.',fur:'#e7c970',shadow:'#bf9550',light:'#fff0b1',hair:'#edce74',hairShadow:'#c69c50',eyes:'#65bc78',cloth:'#7e8060',clothShade:'#515c4a',accent:'#e7be7d',scarf:'#bb6850',build:.88,height:1.02,tempo:1.2,style:'quiff'},
 Tigerclaw:{name:'Tigerclaw',title:'Quyền lực ẩn sau những vết vằn',trait:'Tham vọng · Áp đảo · Khó lường',description:'Thân hình lớn, mái lông nâu dựng, vằn sâu trên trán và đôi mắt hổ phách nheo lại. Bờm lông dày, vằn đen đậm và thế đứng chúi tới tạo cảm giác đe doạ.',fur:'#ab7952',shadow:'#754a37',light:'#d3aa76',hair:'#563d35',hairShadow:'#352d2b',eyes:'#e6af3f',cloth:'#59463c',clothShade:'#342e2d',accent:'#ad845d',scarf:'#7a4937',build:1.25,height:1.08,tempo:.85,style:'crest',cloak:true}
};
Object.assign(models,{
 Smudge:{...models.Graypaw,name:'Smudge',title:'Người bạn bên hàng rào',trait:'Ấm áp · Thận trọng',description:'Mèo nhà đen trắng có vòng cổ đỏ, thân tròn và ánh mắt lo lắng cho người bạn Rusty.',tempo:.8,fur:'#373936',light:'#eee7d7',eyes:'#d7a341'},
 Lionheart:{...models.Firepaw,name:'Lionheart',title:'Chiến binh dẫn đường',trait:'Điềm đạm · Bảo vệ',description:'Lông vàng, bờm dày, vai rộng và mắt xanh bình tĩnh. Dẫn người mới vào bộ tộc.',tempo:.85,build:1.2,fur:'#b78a38',light:'#f0d39a'},
 Longtail:{...models.Tigerclaw,name:'Longtail',title:'Niềm kiêu hãnh của bộ tộc',trait:'Kiêu hãnh · Hoài nghi',description:'Tabby sáng màu, vằn đậm, dáng cao mảnh và chiếc đuôi rất dài. Cử chỉ sắc và tiết chế.',tempo:1.05,build:.86,fur:'#b6a78c',light:'#e9dfc8'},
 Ravenpaw:{...models.Graypaw,name:'Ravenpaw',title:'Người giữ những điều chưa kể',trait:'Nhút nhát · Tinh mắt',description:'Lông đen với mảng ngực trắng, mắt xanh lớn và đôi tai hơi cụp. Hay dừng lại quan sát dấu mùi.',tempo:.9,build:.82,fur:'#282b2a',light:'#ddd8cb'},
 Dustpaw:{...models.Tigerclaw,name:'Dustpaw',title:'Tập sự cứng đầu',trait:'Bướng bỉnh · Chăm chỉ',description:'Tabby nâu bụi, dáng chắc và đôi mắt hổ phách. Luôn tập lại một thế đánh cho đến khi đúng.',tempo:1.1,build:1.03,fur:'#82664c',light:'#c2a682'},
 Spottedleaf:{...models.Sandstorm,name:'Spottedleaf',title:'Mùi lá thuốc dịu dàng',trait:'Dịu dàng · Tinh tế',description:'Mèo tam thể đen, cam, kem; nét mặt hiền và dáng bước nhẹ. Mèo chữa bệnh ở đầu hành trình.',tempo:.75,build:.88,fur:'#a36b40',light:'#eee3c6'}
});
const states={idle:{label:'Đứng nghỉ',duration:3},walk:{label:'Di chuyển',duration:1.1},run:{label:'Chạy',duration:.65},jump:{label:'Nhảy',duration:.8},stalk:{label:'Rình săn',duration:1.8},pounce:{label:'Vồ mồi',duration:.72},attack:{label:'Đánh phải · trái',duration:.85},hurt:{label:'Trúng đòn',duration:.38}};
const mix=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function poly(ctx,points,fill,stroke=INK,lw=2.5){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}}
function oval(ctx,x,y,rx,ry,fill,stroke=null,lw=2){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}}
function line(ctx,pts,color=INK,width=2){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
function bone(ctx,a,b,w1,w2,fill){let dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;poly(ctx,[[a[0]+nx*w1,a[1]+ny*w1],[b[0]+nx*w2,b[1]+ny*w2],[b[0]-nx*w2,b[1]-ny*w2],[a[0]-nx*w1,a[1]-ny*w1]],fill,INK,2.2);oval(ctx,...a,w1,w1,fill);}
function joint(a,angle,len){return[a[0]+Math.sin(angle)*len,a[1]+Math.cos(angle)*len]}
function sample(state,time,phase,tempo=1){let p=phase===undefined?(time*tempo/(states[state]?.duration||1))%1:clamp(phase),wave=Math.sin(p*TAU),s={p,bob:Math.sin(time*2.6*tempo)*1.5,lean:0,lift:0,hip:0,legL:0,legR:0,kneeL:.08,kneeR:.08,armL:-.12,armR:.12,elbowL:.15,elbowR:-.15,head:0,tail:Math.sin(time*1.8*tempo)*.2,impact:0};
 if(state==='walk'){s.bob=-Math.abs(wave)*3;s.legL=wave*.55;s.legR=-wave*.55;s.kneeL=.12+Math.max(0,-wave)*.5;s.kneeR=.12+Math.max(0,wave)*.5;s.armL=-wave*.55;s.armR=wave*.55;s.lean=.05;}
 if(state==='run'){const stride=Math.sin(p*TAU),plant=Math.abs(stride);s.bob=-plant*10;s.legL=stride*1.18;s.legR=-stride*1.18;s.kneeL=.28+Math.max(0,-stride)*1.5;s.kneeR=.28+Math.max(0,stride)*1.5;s.armL=-stride*1.3;s.armR=stride*1.3;s.elbowL=-1;s.elbowR=-1;s.lean=.62+plant*.07;s.head=-.12;s.tail=-.75;}
 if(state==='stalk'){s.hip=18;s.head=.12;s.lean=.22;s.bob=Math.sin(p*TAU)*1.5;s.legL=-.35+wave*.22;s.legR=-.35-wave*.22;s.kneeL=.9;s.kneeR=.9;s.armL=.55;s.armR=.3;s.elbowL=-1.4;s.elbowR=-1.2;s.tail=-.45;}
 if(state==='jump'){let arc=Math.sin(clamp((p-.1)/.78)*Math.PI);s.lift=arc*66;s.hip=p<.1?12*(p/.1):p>.88?Math.sin((p-.88)/.12*Math.PI)*12:0;s.lean=arc*.12;s.legL=-arc*.6;s.legR=arc*.45;s.kneeL=arc*1.6;s.kneeR=arc*1.25;s.armL=-arc*1.8;s.armR=arc*1.8;s.elbowL=.4;s.elbowR=-.4;s.tail=arc*.7;}
 if(state==='pounce'){let wind=clamp(p/.22),air=Math.sin(clamp((p-.22)/.58)*Math.PI);s.hip=p<.22?wind*23:mix(17,0,clamp((p-.75)/.25));s.lift=air*34;s.lean=p<.22?-.12:air*.85;s.armL=p<.22?-.6:1.5;s.armR=p<.22?.5:1.8;s.elbowL=-.4;s.elbowR=-.5;s.legL=-air*.85;s.legR=-air*.35;s.kneeL=air*.65;s.kneeR=air*1.4;s.head=-air*.18;s.tail=-air*.8;}
 if(state==='attack'){
  const ease=(a,b)=>{let t=clamp((p-a)/(b-a));return t*t*(3-2*t)},right=ease(.18,.31),left=ease(.51,.64),recover=ease(.73,1);
  s.armR=p<.18?mix(.1,2.1,ease(0,.18)):mix(mix(2.1,-3.2,right),.05,ease(.38,.73));
  s.armL=p<.34?-.6:p<.51?mix(-.6,2.5,ease(.34,.51)):mix(mix(2.5,-3.4,left),-.1,recover);
  s.elbowR=p<.26?-1.2:.25;s.elbowL=p<.58?.8:-.5;s.lean=p<.34?mix(-.24,.42,right):mix(-.35,.3,left)*(1-recover);s.head=-s.lean*.4;s.hip=9*(1-recover);s.legL=-.35;s.legR=.4;
  s.swipeHand=p>=.18&&p<=.38?'right':p>=.51&&p<=.73?'left':null;s.impact=s.swipeHand==='right'?Math.sin(clamp((p-.18)/.2)*Math.PI):s.swipeHand==='left'?Math.sin(clamp((p-.51)/.22)*Math.PI):0;
 }
 if(state==='hurt'){let recoil=Math.sin(p*Math.PI);s.lean=-recoil*.38;s.armL=-recoil*1.2;s.armR=recoil*1.1;s.head=recoil*.25;s.hip=recoil*7;}
 return s;}
function drawHead(ctx,q,time=0,state='idle',phase=0){ctx.save();let blink=(time*q.tempo%4.7)>4.53,angry=q.style==='crest'||state==='attack',sly=q.style==='shag',smile=q.style==='sweep'||q.style==='flame';
 // Ears and outer cheek tufts.
 poly(ctx,[[-30,-16],[-37,-57],[-12,-39],[10,-40],[37,-58],[32,-15],[39,-1],[31,-2],[35,9],[25,8],[19,23],[3,29],[-16,24],[-27,13],[-38,15],[-32,5],[-40,2]],q.fur);
 poly(ctx,[[-32,-48],[-16,-34],[-28,-22]],'#d7a7a0',null);poly(ctx,[[31,-48],[19,-33],[29,-23]],'#d7a7a0',null);
 if(q.style==='shag')poly(ctx,[[-37,-56],[-28,-49],[-34,-46],[-30,-42],[-35,-40]],'#c9d1af',INK,1.5);
 // Broad cel shadow on the far side of the head.
 poly(ctx,[[-29,-20],[-17,-28],[-15,-4],[-21,12],[-13,24],[-26,13],[-36,14],[-30,3],[-39,2]],q.shadow,null);
 poly(ctx,[[-15,8],[-5,5],[4,12],[15,5],[27,6],[20,19],[6,24],[-7,20]],q.light,null);
 // Eyes are inked almond forms with colored irises and slit pupils.
 for(let side of [-1,1]){let xx=side<0?-15:16,yy=-6,ww=side<0?10:9;ctx.save();ctx.translate(xx,yy);ctx.rotate(angry?side*.2:side*-.08);if(blink&&state==='idle'){line(ctx,[[-ww,0],[0,2],[ww,-1]],INK,2.5)}else{ctx.beginPath();ctx.moveTo(-ww,-3);ctx.quadraticCurveTo(0,-11,ww,-3);ctx.quadraticCurveTo(ww-2,9,0,9);ctx.quadraticCurveTo(-ww,8,-ww,-3);ctx.fillStyle='#f4edd4';ctx.fill();ctx.save();ctx.clip();oval(ctx,1,0,6.2,8,q.eyes);oval(ctx,2,0,1.6,7.5,INK);oval(ctx,-1,-3,1.6,2.4,'#ffffff');ctx.restore();ctx.strokeStyle=INK;ctx.lineWidth=2.1;ctx.stroke();if(sly||angry)line(ctx,[[-ww,-3],[0,angry?-1:-4],[ww,-5]],q.shadow,3)}line(ctx,[[-ww-1,-13],[1,angry?-9:-14],[ww,-13]],INK,2.1);ctx.restore()}
 // Short feline muzzle, nose and mouth, not a human nose.
 poly(ctx,[[2,8],[12,7],[8,12]],'#8e5d58',INK,1.2);line(ctx,[[8,12],[7,17]],INK,1.1);ctx.beginPath();ctx.moveTo(-1,18);ctx.quadraticCurveTo(7,smile?23:19,15,smile?16:18);ctx.strokeStyle=INK;ctx.lineWidth=1.4;ctx.stroke();if(q.style==='sweep'){poly(ctx,[[3,19],[12,17],[9,22]],'#f7e9cd',INK,1)}
 for(let side of [-1,1])for(let k=0;k<2;k++)line(ctx,[[side*20,10+k*4],[side*(40+k*2),8+k*9]],INK,1);
 // Character-specific fur markings.
 if(['sweep','crest'].includes(q.style)){for(let side of [-1,1]){poly(ctx,[[side*28,0],[side*17,3],[side*29,6]],q.hairShadow,null);poly(ctx,[[side*29,8],[side*18,9],[side*24,13]],q.hairShadow,null)}}
 if(q.style==='quiff'){for(let x of [-22,-17,-12])oval(ctx,x,8,1.1,1.1,q.shadow)}
 // Strong asymmetric hair silhouettes; all models have independent paths.
 const hair={
 flame:[[-31,-17],[-27,-35],[-18,-48],[-26,-47],[-7,-58],[7,-62],[3,-53],[25,-52],[17,-45],[36,-40],[25,-37],[36,-27],[17,-31],[9,-15],[7,-31],[-4,-22],[-10,-35],[-21,-17],[-21,-32]],
 sweep:[[-33,-12],[-31,-36],[-23,-45],[-30,-48],[-8,-50],[4,-46],[26,-43],[35,-32],[26,-33],[35,-18],[18,-22],[12,-9],[1,-17],[-10,-28],[-12,-16],[-23,-27]],
 long:[[-33,5],[-36,-27],[-26,-42],[-9,-48],[15,-45],[29,-35],[22,-36],[33,-19],[15,-23],[9,-7],[4,6],[-2,22],[-10,29],[-13,15],[-16,-6],[-22,-19],[-24,6],[-27,20],[-34,30]],
 shag:[[-36,-2],[-39,-26],[-30,-40],[-33,-48],[-18,-43],[-10,-55],[-2,-46],[8,-54],[16,-43],[30,-41],[27,-28],[39,-21],[25,-20],[32,-8],[15,-14],[9,-26],[-2,-20],[-8,-33],[-18,-18],[-25,-25],[-27,-7]],
 quiff:[[-33,-14],[-28,-35],[-10,-43],[-8,-56],[9,-61],[6,-52],[26,-50],[17,-42],[33,-35],[17,-32],[8,-20],[1,-31],[-10,-24],[-17,-34],[-25,-14]],
 crest:[[-34,-14],[-37,-32],[-24,-45],[-29,-52],[-13,-48],[-6,-61],[3,-50],[13,-58],[21,-45],[35,-37],[28,-31],[36,-22],[23,-23],[20,-14],[9,-25],[1,-19],[-9,-29],[-20,-18]]};
 poly(ctx,hair[q.style],q.hair);line(ctx,q.style==='long'?[[-22,-35],[-15,-26],[-12,-4],[-9,18]]:[[-21,-35],[-14,-37],[-4,-41],[8,-39]],q.hairShadow,3);
 if(q.style==='crest'){line(ctx,[[-15,-23],[-13,-14],[-10,-19]],q.hairShadow,3);line(ctx,[[3,-27],[5,-16],[9,-20]],q.hairShadow,3)}
 if(q.style==='long'){poly(ctx,[[24,12],[27,17],[32,18],[28,22],[29,27],[24,24],[20,27],[21,21],[17,18],[22,17]],'#f3dc83',INK,1)}
 ctx.restore();}
function draw(ctx,x,y,scale,name='Firepaw',state='idle',time=0,options={}){let q=models[name]||models.Firepaw,p=sample(state,time,options.phase,q.tempo),f=options.face??1;ctx.save();ctx.translate(x,y);oval(ctx,0,3,28*scale*(1-p.lift/180),8*scale,'#10201b44');ctx.scale(scale*f*q.build,scale*q.height);ctx.translate(0,-p.lift);if(q.style==='shag'){p.hip+=5;p.lean+=.08;p.head+=.05}let base=p.hip+p.bob;ctx.translate(0,base);if(q.style==='crest')p.lean+=.06;if(q.style==='sweep'){p.bob*=1.3;p.armL-=.08;p.armR+=.08}ctx.lineCap='round';ctx.lineJoin='round';
 // Tail trails behind both the torso and action, with secondary motion.
 ctx.save();ctx.translate(-8,-57);ctx.rotate(p.tail);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-45,7,-62,-13,-47,-45);ctx.strokeStyle=INK;ctx.lineWidth=13;ctx.stroke();ctx.strokeStyle=q.fur;ctx.lineWidth=9;ctx.stroke();if(q.style==='sweep'||q.style==='crest'){ctx.strokeStyle=q.shadow;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-49,-18);ctx.lineTo(-51,-28);ctx.stroke()}ctx.restore();
 const hip=[0,-55],left=[-10,-55],right=[11,-55];
 function leg(a,angle,knee,bg){let kn=joint(a,angle,27),ank=joint(kn,angle+knee,27);bone(ctx,a,kn,8,6,bg?q.shadow:q.fur);bone(ctx,kn,ank,6,4,bg?q.shadow:q.fur);poly(ctx,[[ank[0]-6,ank[1]-3],[ank[0]+7,ank[1]-3],[ank[0]+13,ank[1]+2],[ank[0]+12,ank[1]+7],[ank[0]-7,ank[1]+7]],q.light);for(let i=0;i<2;i++)line(ctx,[[ank[0]+5+i*4,ank[1]+2],[ank[0]+5+i*4,ank[1]+5]],q.shadow,1);}
 leg(left,p.legL,p.kneeL,true);leg(right,p.legR,p.kneeR,false);
 ctx.save();ctx.translate(0,-78);ctx.rotate(p.lean);ctx.translate(0,78);
 function arm(side,angle,elbow,bg){let shoulder=[side*21,-102],el=joint(shoulder,angle,25),paw=joint(el,angle+elbow,22);bone(ctx,shoulder,el,7,5,bg?q.shadow:q.fur);bone(ctx,el,paw,5,4,bg?q.shadow:q.fur);oval(ctx,...paw,7,8,q.fur,INK,2);if(state==='attack'&&side===1&&p.p>.22&&p.p<.65){for(let k=0;k<3;k++)line(ctx,[[paw[0]+1+k*3,paw[1]],[paw[0]+4+k*3,paw[1]-10]],'#f9e9cd',1.8)}}
 arm(-1,p.armL,p.elbowL,true);
 if(q.cloak){poly(ctx,[[-25,-111],[-37,-60],[-26,-63],[-21,-49],[-10,-57],[4,-48],[17,-58],[29,-51],[32,-91],[21,-112]],q.clothShade);line(ctx,[[-24,-100],[-27,-69]],q.cloth,3)}
 poly(ctx,[[-18,-109],[18,-109],[24,-90],[17,-57],[23,-47],[0,-52],[-22,-47],[-17,-71],[-24,-93]],q.cloth);poly(ctx,[[7,-105],[18,-109],[24,-90],[17,-57],[6,-53]],q.clothShade,null);poly(ctx,[[-12,-104],[1,-101],[13,-106],[7,-91],[-2,-87]],q.light,INK,1.5);line(ctx,[[-15,-82],[-8,-70]],q.clothShade,2);
 poly(ctx,[[-21,-62],[19,-63],[20,-56],[-21,-55]],'#624936',INK,1.5);poly(ctx,[[1,-63],[10,-63],[10,-54],[1,-54]],q.accent,INK,1.2);
 if(q.satchel){line(ctx,[[-17,-104],[24,-63]],'#b5a16e',5);poly(ctx,[[17,-73],[35,-68],[33,-46],[15,-48]],'#95734c');poly(ctx,[[14,-72],[36,-69],[29,-59],[17,-61]],'#b79559');line(ctx,[[23,-76],[18,-86]],'#7d9c54',3);line(ctx,[[25,-75],[29,-88]],'#7d9c54',3)}
 // Scarf's loose end has inertia and personality-specific length.
 let flutter=Math.sin(time*5)*3+(state==='run'?13:0);poly(ctx,[[-10,-115],[-24,-112],[-31-flutter,-97],[-46-flutter,-96],[-37-flutter,-105],[-40-flutter,-111],[-25,-119]],q.scarf);
 poly(ctx,[[-21,-114],[-4,-120],[20,-112],[15,-100],[-2,-97],[-18,-102]],q.scarf);poly(ctx,[[-12,-109],[-1,-106],[13,-110],[6,-100],[-2,-97]],q.clothShade,null);oval(ctx,11,-108,4,4,q.accent,INK,1);
 arm(1,p.armR,p.elbowR,false);
 ctx.save();ctx.translate(0,-143);ctx.rotate(p.head+(q.style==='shag'?.08:0));drawHead(ctx,q,time,state,p.p);ctx.restore();ctx.restore();
 // Render a visible slash only during contact, not throughout the whole clip.
 if(state==='attack'&&p.p>.28&&p.p<.62){ctx.save();ctx.globalAlpha=Math.sin((p.p-.28)/.34*Math.PI);ctx.strokeStyle=q.accent;ctx.lineWidth=4;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(28,-100,35+i*7,-1.1,.9);ctx.stroke()}ctx.restore()}
 ctx.restore();return p;}
function portrait(ctx,w,h,name,time=0){let q=models[name]||models.Firepaw;ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w/2,h*.58);let s=Math.min(w/100,h/102);ctx.scale(s,s);oval(ctx,0,-8,44,44,q.clothShade);drawHead(ctx,q,time);ctx.restore()}
window.WarriorArt={models,states,draw,portrait,sample};
})();
