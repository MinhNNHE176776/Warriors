'use strict';
const sharp=require('sharp'),fs=require('fs'),path=require('path');
(async()=>{const input=path.resolve(__dirname,'../assets/character-sources/origin-cast-source.png'),{data,info}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true}),tiles=[],names=['Smudge','Lionheart','Longtail','Ravenpaw','Dustpaw','Spottedleaf'],meta=[];
for(let i=0;i<6;i++){const ox=Math.floor(i%3*info.width/3),oy=Math.floor(Math.floor(i/3)*info.height/2),cw=Math.floor((i%3+1)*info.width/3)-ox,ch=info.height/2;let l=cw,t=ch,r=0,b=0;
for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(data[((oy+y)*info.width+ox+x)*4+3]>32){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
l=Math.max(0,l-2);r=Math.min(cw-1,r+2);t=Math.max(0,t-2);const width=r-l+1,height=b-t+1,scale=Math.min(668/height,480/width),w=Math.round(width*scale),h=Math.round(height*scale);let sum=0,weight=0;
for(let y=b-12;y<=b;y++)for(let x=l;x<=r;x++){const a=data[((oy+y)*info.width+ox+x)*4+3];if(a>64){sum+=(x-l)*a;weight+=a}}
const foot=sum/weight,left=Math.max(0,Math.min(512-w,Math.round(256-foot*scale))),top=712-h;
const tile=await sharp(input).extract({left:ox+l,top:oy+t,width,height}).resize(w,h).png().toBuffer();tiles.push({input:tile,left:i*512+left,top});meta.push({name:names[i],rig:{cx:[264,263,312,257,269,257][i],feet:[[207,321],[198,328],[249,375],[201,313],[201,337],[202,312]][i]},crop:[ox+l,oy+t,width,height],dest:[left,top,w,h],base:712});}
await sharp({create:{width:3072,height:768,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite(tiles).png().toFile(path.resolve(__dirname,'../dist/assets/origin-cast-clean.png'));fs.writeFileSync(path.resolve(__dirname,'../assets/character-sources/origin-cast-anchors.json'),JSON.stringify(meta,null,2)+'\n');console.log('Prepared six original transparent character cells with measured foot contact');})().catch(e=>{console.error(e);process.exitCode=1});
