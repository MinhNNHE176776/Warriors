'use strict';
const esbuild=require('esbuild'),fs=require('fs'),path=require('path');
esbuild.buildSync({entryPoints:[path.resolve(__dirname,'../src/character-renderer.mjs')],bundle:true,minify:true,format:'iife',target:'es2020',outfile:path.resolve(__dirname,'../dist/characters-3d.js'),legalComments:'eof'});
fs.copyFileSync(path.resolve(__dirname,'../node_modules/three/LICENSE'),path.resolve(__dirname,'../dist/assets/THREE-LICENSE.txt'));console.log('Built local Three.js character renderer (no CDN dependency)');
