const sharp=require('C:/Projetos/fisio-jessica-redesign/node_modules/sharp');
(async()=>{
 const [w,out,...specs]=process.argv.slice(2);
 const scale=+w===1440?0.5:1;
 const tiles=[];
 for(const s of specs){const [slug,top,h]=s.split(':');const f=`_audit/qa/${slug}-${w}.png`;const m=await sharp(f).metadata();
  const t=Math.min(+top,m.height-10),hh=Math.min(+h,m.height-t);
  tiles.push(await sharp(f).extract({left:0,top:t,width:m.width,height:hh}).resize({width:Math.round(m.width*scale)}).toBuffer());}
 const metas=await Promise.all(tiles.map(t=>sharp(t).metadata()));
 const W=metas.reduce((a,m)=>a+m.width,0)+10*(tiles.length-1),H=Math.max(...metas.map(m=>m.height));
 let x=0;await sharp({create:{width:W,height:H,channels:3,background:'#888'}}).composite(tiles.map((t,i)=>{const o={input:t,left:x,top:0};x+=metas[i].width+10;return o})).png().toFile(out)
})()
