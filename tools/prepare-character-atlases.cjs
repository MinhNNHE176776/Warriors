'use strict';
// Deterministic sprite-atlas cleanup: remove disconnected neighboring-cell bleed.
// Originals stay unchanged. No colors, proportions or character features are repainted.
const sharp=require('sharp'),path=require('node:path');
(async()=>{for(const [name,cols]of [['fire-evolution',4],['forest-cast',5]]){
 const input=path.resolve(__dirname,'../dist/assets/'+name+'.png');
 const {data,info}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const output=Buffer.from(data);
 for(let col=0;col<cols;col++){
  const left=Math.round(col*info.width/cols),right=Math.round((col+1)*info.width/cols),w=right-left,h=info.height,seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let largest=[];
  for(let i=0;i<w*h;i++){
   if(seen[i]||data[(Math.floor(i/w)*info.width+left+i%w)*4+3]<24)continue;
   let head=0,tail=1;queue[0]=i;seen[i]=1;
   while(head<tail){const at=queue[head++],x=at%w,y=Math.floor(at/w);for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,n=ny*w+nx;if(nx<0||nx>=w||ny<0||ny>=h||seen[n]||data[(ny*info.width+left+nx)*4+3]<24)continue;seen[n]=1;queue[tail++]=n}}
   if(tail>largest.length)largest=Array.from(queue.subarray(0,tail));
  }
  const keep=new Uint8Array(w*h);for(const at of largest){const x=at%w,y=Math.floor(at/w);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const nx=x+dx,ny=y+dy;if(nx>=0&&nx<w&&ny>=0&&ny<h)keep[ny*w+nx]=1}}
  for(let i=0;i<w*h;i++)if(!keep[i])output[(Math.floor(i/w)*info.width+left+i%w)*4+3]=0;
 }
 await sharp(output,{raw:info}).png().toFile(path.resolve(__dirname,'../dist/assets/'+name+'-clean.png'));console.log('Prepared',name+'-clean.png');
}})().catch(e=>{console.error(e);process.exitCode=1});
