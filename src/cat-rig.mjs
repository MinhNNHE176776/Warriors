import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),TAU=Math.PI*2,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t;
export const names=['Rusty','Firepaw','Fireheart','Firestar','Graypaw','Bluestar','Yellowfang','Sandstorm','Tigerclaw','Smudge','Lionheart','Longtail','Ravenpaw','Dustpaw','Spottedleaf'];
export const durations={idle:3,walk:1.1,run:.65,jump:.8,stalk:1.8,pounce:.72,attack:.85,hurt:.38};
const profiles={
 Rusty:{base:'#c97530',dark:'#744127',cream:'#f2d5a3',eye:'#80b83e',size:.8,build:.9,ruff:.65,head:1.12,collar:true},
 Firepaw:{base:'#c8752d',dark:'#6d3e24',cream:'#f5d9a8',eye:'#74b744',size:.92,build:.92,ruff:.8},
 Fireheart:{base:'#b86a2b',dark:'#653822',cream:'#e8c895',eye:'#6da937',size:1,build:1,ruff:1.1},
 Firestar:{base:'#b86a2b',dark:'#60331e',cream:'#ecd2a6',eye:'#6da937',size:1.08,build:1.12,ruff:1.5},
 Graypaw:{base:'#7f8587',dark:'#42484c',cream:'#d5d4c9',eye:'#c8bb53',size:.99,build:1.15,ruff:1.05},
 Bluestar:{base:'#7b8f9e',dark:'#485e71',cream:'#c7d2d4',eye:'#66bbd4',size:1.06,build:.98,ruff:1.2},
 Yellowfang:{base:'#6e7066',dark:'#474a40',cream:'#a8a18a',eye:'#c5b548',size:.96,build:1.15,ruff:1.45,hunch:.14,ear:.82},
 Sandstorm:{base:'#cbb273',dark:'#99804a',cream:'#f3e2ba',eye:'#69a76a',size:.98,build:.88,ruff:.8},
 Tigerclaw:{base:'#896145',dark:'#3c3026',cream:'#c9ae88',eye:'#c99c37',size:1.12,build:1.26,ruff:1.3,brow:.12},
 Smudge:{base:'#343b3d',dark:'#252a2c',cream:'#eee4cc',eye:'#c5a44c',size:.96,build:1.12,ruff:.9,collar:true,tux:true},
 Lionheart:{base:'#b48b3e',dark:'#7b542c',cream:'#ead09a',eye:'#7eae61',size:1.1,build:1.22,ruff:1.6},
 Longtail:{base:'#b0a28a',dark:'#665e51',cream:'#e5dcc5',eye:'#c8b96b',size:1.04,build:.83,ruff:.75,tail:1.35,brow:.08},
 Ravenpaw:{base:'#303839',dark:'#252c30',cream:'#cbc7b5',eye:'#99bb61',size:.9,build:.82,ruff:.7,ear:1.1,shy:true,tux:true},
 Dustpaw:{base:'#8d7257',dark:'#4d4034',cream:'#c9b593',eye:'#cbb55b',size:.96,build:1.05,ruff:.8,brow:.07},
 Spottedleaf:{base:'#865c3e',dark:'#343837',cream:'#e5d5b6',eye:'#ac9856',size:.98,build:.9,ruff:1.05,calico:true}
};
const geometryCache=new Map();
function sphere(){if(!geometryCache.has('sphere'))geometryCache.set('sphere',new T.SphereGeometry(1,18,12));return geometryCache.get('sphere')}
function lathe(rings){return new T.LatheGeometry(rings.map(([y,r])=>new T.Vector2(r,y)),20)}
function colorize(g,color){g=g.clone();const c=new T.Color(color),a=new Float32Array(g.attributes.position.count*3);for(let i=0;i<a.length;i+=3){a[i]=c.r;a[i+1]=c.g;a[i+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));return g}
function add(parent,g,mat,color,pos=[0,0,0],scale=[1,1,1],rotation=[0,0,0]){const mesh=new T.Mesh(colorize(g,color),mat);mesh.position.set(...pos);mesh.scale.set(...scale);mesh.rotation.set(...rotation);parent.add(mesh);return mesh}
function ell(parent,mat,color,pos,scale,rotation){return add(parent,sphere(),mat,color,pos,scale,rotation)}
function bone(parent,name,pos){const b=new T.Bone();b.name=name;b.position.set(...pos);parent.add(b);return b}
// Rounded, curved fur locks are closed volumes, not floating image cards.
function tuft(parent,mat,color,pos,scale,rotation=[0,0,0]){const g=lathe([[0,.5],[.18,.54],[.5,.4],[.82,.2],[1,0]]);g.translate(0,-.4,0);return add(parent,g,mat,color,pos,scale,rotation)}
function curve(parent,mat,color,points,r=.008){const g=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),12,r,4,false);return add(parent,g,mat,color)}
function earGeometry(){const s=new T.Shape();s.moveTo(-.19,0);s.quadraticCurveTo(-.2,.24,-.16,.53);s.quadraticCurveTo(.03,.45,.2,.06);s.quadraticCurveTo(0,-.07,-.19,0);const g=new T.ExtrudeGeometry(s,{depth:.085,bevelEnabled:true,bevelSize:.045,bevelThickness:.03,bevelSegments:2,steps:1,curveSegments:5});g.translate(0,0,-.04);return g}
function furTexture(p){if(typeof document==='undefined')return null;const c=document.createElement('canvas');c.width=256;c.height=256;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);let seed=812;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<5200;i++){const x=random()*256,y=random()*256;g.strokeStyle=`rgba(60,43,25,${.035+random()*.10})`;g.lineWidth=.4+random()*.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+2,y+3,x+(random()-.5)*4,y+5+random()*8);g.stroke()}
 if(!p.tux){g.fillStyle=p.calico?'#77746b':'#b2a28e';for(let i=0;i<6;i++){const y=20+i*43;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(65,y-18,72,y+18,110,y+3);g.bezierCurveTo(65,y+26,30,y+9,0,y+16);g.fill();g.beginPath();g.moveTo(256,y+16);g.bezierCurveTo(196,y-8,182,y+13,153,y+8);g.bezierCurveTo(187,y+34,224,y+27,256,y+32);g.fill()}}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex}
function mergeJointMeshes(node){const children=[...node.children];for(const child of children)if(child.isBone||child.isGroup)mergeJointMeshes(child);const groups=new Map();for(const child of [...node.children])if(child.isMesh){child.updateMatrix();const list=groups.get(child.material)||[];list.push(child);groups.set(child.material,list)}for(const [mat,meshes]of groups){if(meshes.length<2)continue;const geos=meshes.map(m=>(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrix)),g=mergeGeometries(geos);if(!g)continue;for(const m of meshes){node.remove(m);m.geometry.dispose()}geos.forEach(g=>g.dispose());const mesh=new T.Mesh(g,mat);mesh.name=node.name+'_surface';node.add(mesh)}}
export function createCat(name='Firepaw'){
 const p={head:1,ear:1,tail:1,brow:0,hunch:0,...profiles[name]},root=new T.Group();root.name=name;root.userData={kind:'original articulated anthropomorphic 3D feline',profile:p};
 const fur=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,map:furTexture(p)}),plain=new T.MeshStandardMaterial({vertexColors:true,roughness:.85}),eyeMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.25,metalness:.02});
 const hips=bone(root,'hips',[0,.91,0]),spine=bone(hips,'spine',[0,.18,0]),chest=bone(spine,'chest',[0,.35,0]),neck=bone(chest,'neck',[0,.34,0]),head=bone(neck,'head',[0,.12,.015]);
 const width=p.build;ell(hips,fur,p.base,[0,.04,0],[.24*width,.26,.18]);
 add(spine,lathe([[-.11,.2],[0,.22],[.18,.20],[.35,.29],[.47,.24],[.50,.13]]),fur,p.base,[0,0,0],[width,1,.73]);
 ell(chest,fur,p.cream,[0,.02,.151],[.19*width,.29,.078]);
 // A layered ruff gives age and personality without clothes or human hair.
 for(let i=0;i<9;i++){const angle=(i/8-.5)*2.4;tuft(chest,fur,i%3===0?p.base:p.cream,[Math.sin(angle)*.20*width,.14-Math.abs(angle)*.025,.10+Math.cos(angle)*.09],[.095*p.ruff,.23*p.ruff,.07], [0,0,Math.PI+angle*.5])}
 ell(neck,fur,p.base,[0,.04,0],[.14,.20,.13]);
 head.scale.setScalar(p.head);ell(head,fur,p.base,[0,.11,0],[.275,.285,.215]);ell(head,fur,p.cream,[0,-.07,.145],[.18,.13,.115]);
 // Two rounded muzzle pads, a feline chin and a distinct protruding nose.
 for(const s of [-1,1])ell(head,plain,p.cream,[s*.078,-.038,.214],[.093,.064,.075]);ell(head,plain,p.cream,[0,-.11,.18],[.1,.04,.065]);
 const nose=new T.ConeGeometry(.037,.042,3);add(head,nose,plain,'#80534d',[0,.009,.288],[1,1,.65],[0,0,Math.PI]);
 curve(head,plain,'#413b32',[[0,-.008,.286],[0,-.047,.28],[-.058,-.067,.267]],.005);curve(head,plain,'#413b32',[[0,-.047,.28],[.055,-.066,.267]],.005);
 const ears=[];for(const s of [-1,1]){const e=bone(head,s<0?'ear_L':'ear_R',[s*.188,.29,-.014]);e.rotation.z=-s*.22;add(e,earGeometry(),fur,p.base,[0,0,0],[.9,p.ear,.85]);add(e,earGeometry(),plain,'#b88c7d',[0,.045,.063],[.57,.65*p.ear,.2]);tuft(e,fur,p.cream,[0,.12,.08],[.05,.18,.025],[0,0,Math.PI]);ears.push(e);
 // Sculpted cheek tufts and brow lids surround actual 3D eyeballs.
 for(let j=0;j<3;j++)tuft(head,fur,j===2?p.cream:p.base,[s*(.24+j*.012),.02-j*.055,.015],[.095,.19,.075],[.2,0,-s*(1.0+j*.2)]);
 const eg=bone(head,s<0?'eye_L':'eye_R',[s*.127,.135,.181]);eg.rotation.y=s*.19;ell(eg,plain,'#42382a',[0,0,0],[.105,.083,.042]);ell(eg,eyeMat,p.eye,[0,-.003,.025],[.080,.059,.026]);ell(eg,plain,'#172726',[0,-.002,.047],[.022,.052,.008]);ell(eg,plain,'#fff8de',[-.025,.025,.052],[.017,.014,.005]);
 ell(head,fur,p.base,[s*.128,.205,.183],[.12,.034,.05],[0,0,s*(p.brow+(p.shy?-.12:.04))]);
 for(let j=0;j<3;j++)curve(head,plain,'#b9b7a3',[[s*.11,-.025-j*.014,.263],[s*.26,-.005-j*.028,.265],[s*(.39+j*.02),.015-j*.043,.22]],.0024);
 }
 for(let j=0;j<5;j++)tuft(head,fur,j%2?p.dark:p.base,[(j-2)*.062,.34+(.05-Math.abs(j-2)*.015),-.055],[.08,.20,.08],[.12,0,(j-2)*-.25]);
 // Forehead tabby marks and small muzzle freckles follow the head in all angles.
 for(const s of [-1,1]){tuft(head,plain,p.dark,[s*.055,.28,.167],[.026,.16,.012],[.2,0,s*.18]);for(let j=0;j<3;j++)ell(head,plain,p.dark,[s*(.1+j*.025),-.035+(j%2)*.018,.28-j*.012],[.005,.005,.003])}
 if(p.calico){ell(head,fur,p.dark,[-.15,.17,-.01],[.15,.22,.21]);for(const s of [-1,1])ell(hips,fur,s<0?p.dark:p.cream,[s*.15,0,.04],[.12,.23,.15])}
 if(p.collar){const collar=new T.Mesh(new T.TorusGeometry(.145,.025,6,24),new T.MeshStandardMaterial({color:'#9e3732',roughness:.8}));collar.rotation.x=Math.PI/2;collar.position.set(0,.11,0);neck.add(collar);ell(neck,plain,'#cfac51',[0,.06,.159],[.035,.038,.025])}
 const arms=[],legs=[];
 for(const s of [-1,1]){
  const shoulder=bone(chest,s<0?'shoulder_L':'shoulder_R',[s*.255*width,.18,0]),upperLength=.31,lowerLength=.30,elbow=bone(shoulder,s<0?'elbow_L':'elbow_R',[0,-upperLength,0]),wrist=bone(elbow,s<0?'wrist_L':'wrist_R',[0,-lowerLength,0]);
  ell(shoulder,fur,p.base,[0,-.13,0],[.085*width,.21,.087]);ell(elbow,fur,p.base,[0,-.13,0],[.065*width,.19,.072]);ell(elbow,fur,p.base,[0,.005,0],[.073,.079,.073]);
  ell(wrist,fur,p.tux?p.cream:p.base,[0,-.055,.015],[.075,.09,.055]);for(let j=0;j<3;j++)ell(wrist,fur,p.tux?p.cream:p.base,[(j-1)*.042,-.111,.033],[.029,.046,.039]);
  const claws=bone(wrist,'claws_'+s,[0,0,0]);for(let j=0;j<3;j++)tuft(claws,plain,'#e3dcc8',[(j-1)*.042,-.15,.046],[.013,.07,.014],[Math.PI+.4,0,0]);
  for(let j=0;j<2;j++)tuft(shoulder,fur,p.base,[s*.052,-.09-j*.07,-.02],[.06,.13,.06],[0,0,s*.65+Math.PI]);
  arms.push({side:s,shoulder,elbow,wrist,claws,upperLength,lowerLength});
  const hip=bone(hips,s<0?'hip_L':'hip_R',[s*.135*width,-.02,0]),thighLength=.38,shinLength=.31,knee=bone(hip,s<0?'knee_L':'knee_R',[0,-thighLength,0]),ankle=bone(knee,s<0?'ankle_L':'ankle_R',[0,-shinLength,0]);
  ell(hip,fur,p.base,[0,-.15,0],[.119*width,.235,.125]);ell(knee,fur,p.base,[0,-.135,-.012],[.069*width,.20,.075]);ell(knee,fur,p.base,[0,0,0],[.088,.10,.095]);
  ell(ankle,fur,p.tux?p.cream:p.base,[0,-.10,.065],[.09,.10,.15]);for(let j=0;j<3;j++)ell(ankle,fur,p.tux?p.cream:p.cream,[(j-1)*.052,-.125,.16],[.04,.055,.062]);
  legs.push({side:s,hip,knee,ankle,upperLength:thighLength,lowerLength:shinLength});
 }
 const tail=[];let parent=hips;for(let i=0;i<9;i++){const length=.135*p.tail,radius=(.085-i*.006)*Math.min(1.2,p.ruff+.2),b=bone(parent,'tail_'+i,i===0?[0,.02,-.15]:[0,length,0]);ell(b,fur,i>6?p.dark:p.base,[0,length*.45,0],[radius,length*.75,radius]);tail.push(b);parent=b}
 root.scale.setScalar(p.size);mergeJointMeshes(root);const rest=new Map();root.traverse(n=>{if(n.isBone)rest.set(n.name,{position:n.position.clone(),quaternion:n.quaternion.clone(),scale:n.scale.clone()})});
 const rig={name,root,profile:p,hips,spine,chest,neck,head,ears,arms,legs,tail,rest};poseCat(rig,'idle',0);return rig;
}
// Two-bone IK: fixed lengths, pole-selected elbow/knee, no animated scaling.
function solve(chain,target,pole){const a=chain.shoulder||chain.hip,b=chain.elbow||chain.knee,l1=chain.upperLength,l2=chain.lowerLength,delta=target.clone().sub(a.position),d=clamp(delta.length(),Math.abs(l1-l2)+.005,l1+l2-.006),axis=delta.normalize(),along=(d*d+l1*l1-l2*l2)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-along*along)),bend=pole.clone().addScaledVector(axis,-pole.dot(axis)).normalize(),elbow=a.position.clone().addScaledVector(axis,along).addScaledVector(bend,h),down=V(0,-1,0),q=new T.Quaternion().setFromUnitVectors(down,elbow.clone().sub(a.position).normalize());a.quaternion.copy(q);b.quaternion.copy(q.clone().invert().multiply(new T.Quaternion().setFromUnitVectors(down,target.clone().sub(elbow).normalize())))}
function keyed(p,keys){for(let i=1;i<keys.length;i++)if(p<=keys[i][0]){const a=keys[i-1],b=keys[i],t=ease((p-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>lerp(v,b[j+1],t))}return keys.at(-1).slice(1)}
export function poseCat(rig,state='idle',phase=0){const p=clamp(phase),{profile:q,hips,spine,chest,head,arms,legs,tail}=rig,w=Math.sin(p*TAU),stride=state==='run'?.40:state==='walk'?.24:.06;for(const [name,r]of rig.rest){const b=rig.root.getObjectByName(name);b.position.copy(r.position);b.quaternion.copy(r.quaternion);b.scale.copy(r.scale)}
 hips.position.y=.91;spine.rotation.x=q.hunch;let crouch=0,lift=0,twist=0,lean=q.hunch;
 if(state==='idle'){chest.rotation.x=Math.sin(p*TAU)*.015;head.rotation.y=Math.sin(p*TAU)*.045}
 if(state==='walk'||state==='run'){lean+=state==='run'?.32:.075;hips.position.y+=Math.abs(w)*(state==='run'?.035:.016);hips.rotation.y=-w*.045;chest.rotation.y=w*(state==='run'?.16:.08);head.rotation.x=-lean*.5}
 if(state==='stalk'){crouch=.19;lean+=.24;head.rotation.x=-.16}
 if(state==='jump'){crouch=p<.16?Math.sin(p/.16*Math.PI/2)*.18:p>.8?Math.sin((p-.8)/.2*Math.PI)*.17:0;lift=Math.sin(clamp((p-.16)/.66)*Math.PI)*.46;lean+=.06;head.rotation.x=-.08}
 if(state==='pounce'){crouch=p<.22?ease(p/.22)*.22:p>.8?Math.sin((p-.8)/.2*Math.PI)*.17:0;lift=Math.sin(clamp((p-.22)/.57)*Math.PI)*.25;lean+=p<.22?-.06:Math.sin(clamp((p-.22)/.6)*Math.PI)*.65}
 if(state==='attack'){const k=keyed(p,[[0,0,-.05,.03],[.17,-.34,-.12,.10],[.28,.32,.18,.09],[.40,.08,.08,.06],[.51,.33,-.08,.12],[.62,-.34,.20,.08],[.75,-.08,.07,.05],[1,0,0,0]]);twist=k[0];lean+=k[1];crouch=k[2];hips.rotation.y=twist*.40;chest.rotation.y=twist;head.rotation.y=-twist*.5;head.rotation.x=-lean*.4}
 if(state==='hurt'){lean-=Math.sin(p*Math.PI)*.22;twist=-Math.sin(p*Math.PI)*.15;chest.rotation.y=twist}
 hips.position.y-=crouch;hips.position.y+=lift;spine.rotation.x=lean;
 for(const arm of arms){const s=arm.side,x=s*.30*q.build;let target=V(x,-.40,.06),pole=V(s*.6,-.2,-1);
  if(state==='walk')target.z=-s*w*.22;
  if(state==='run'){target.set(x,-.16,-s*w*.32+.20);pole=V(s*.55,-.5,-1)}
  if(state==='stalk')target.set(s*.25,-.20,.30);
  if(state==='jump'){const a=Math.sin(clamp((p-.12)/.7)*Math.PI);target.set(s*(.29+a*.11),-.4+a*.32,.1+a*.12)}
  if(state==='pounce'){const a=ease((p-.22)/.13)*(1-ease((p-.76)/.24));target.set(s*.23,-.35+a*.47,.08+a*.5)}
  if(state==='attack'){const right=s>0,offset=right?0:.34,k=right?keyed(p,[[0,x,-.33,.13],[.17,s*.38,-.03,-.18],[.28,-s*.06,.01,.59],[.38,-s*.12,-.12,.40],[.49,x,-.22,.22],[.73,x,-.3,.14],[1,x,-.40,.06]]):keyed(p,[[0,x,-.35,.12],[.34,x,-.25,.14],[.51,s*.38,0,-.18],[.62,-s*.08,.04,.59],[.74,-s*.13,-.10,.39],[1,x,-.40,.06]]);target.set(...k);pole=V(s*.8,-.3,-1)}
  if(state==='hurt')target.set(x,-.24,.25);
  solve(arm,target,pole);arm.wrist.rotation.set(state==='attack'?-.32:-.08,0,s*(state==='attack'?-.3:.12));arm.claws.visible=['attack','pounce'].includes(state);
 }
 for(const leg of legs){const s=leg.side;let z=0,y=-.70,x=s*.14*q.build;
  if(state==='walk'||state==='run'){const phase=(p+(s>0?.5:0))%1,flight=Math.sin(clamp((phase-.5)*2)*Math.PI);z=phase<.5?lerp(stride,-stride,ease(phase*2)):lerp(-stride,stride,ease((phase-.5)*2));y+=Math.max(0,flight)*(state==='run'?.22:.10);y-=Math.abs(w)*(state==='run'?.035:.016)}
  if(state==='stalk'){y+=.19;z=s*w*.09+.06}
  if(state==='jump'){const a=Math.sin(clamp((p-.16)/.66)*Math.PI);y+=crouch+a*.18;z=s*a*.13}
  if(state==='pounce'){const a=Math.sin(clamp((p-.22)/.57)*Math.PI);y+=crouch+a*.15;z=-a*.18+s*.03}
  if(state==='attack'){z=s*.14;y+=crouch;x+=s*.025}
  solve(leg,V(x,y,z),V(0,.1,1));leg.ankle.rotation.x=-leg.hip.rotation.x-leg.knee.rotation.x;
 }
 for(let i=0;i<tail.length;i++){tail[i].rotation.x=i===0?-1.7:(state==='run'?-.07:.14);tail[i].rotation.z=(i===0?.35:0)+Math.sin(p*TAU-i*.35)*.055;tail[i].rotation.y=twist*.2}
 rig.root.updateMatrixWorld(true);return {state,phase:p,lift,twist};
}
export function auditCat(rig){let triangles=0,bones=0,meshes=0;rig.root.traverse(o=>{if(o.isBone)bones++;if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3}});return{bones,meshes,triangles}}
