// Original native-pixel layers. Coordinates are local to one untrimmed frame.
// Edit these stamps, never the compiled sheets. Run npm run art:export.
import { PNG } from 'pngjs';
import { ramps as p } from '../../src/content/palettes.ts';
const {forest:f,emerald:g,warm_timber:w,stone:s,water:b,soil:d,wheat:y,character:h,
  crop_leaves:l,carrot:c,ivory:i,navy:n,apple:a}=p;
const sheets = new Map();
export function draw(id, group, width, height, count, paint) {
  const sheet = new PNG({width:width*count,height});
  sheet.data.fill(0);
  for(let t=0;t<count;t++){
    function dot(x,z,color,alpha=255) {
      if(x<0||x>=width||z<0||z>=height)return;
      const offset=(z*sheet.width+x+t*width)*4;
      sheet.data.writeUInt32BE(parseInt(color.slice(1),16)*256+alpha,offset);
    }
    function box(x,z,u,v,color,alpha) {
      for(let j=z;j<z+v;j++)for(let k=x;k<x+u;k++)dot(k,j,color,alpha);
    }
    function oval(x,z,rx,ry,color,alpha){
      for(let j=-ry;j<=ry;j++)for(let k=-rx;k<=rx;k++)
        if(k*k/(rx*rx)+j*j/(ry*ry)<=1)dot(x+k,z+j,color,alpha);
    }
    function stamp(x,z,rows,ramp){
      rows.forEach((row,j)=>[...row].forEach((v,k)=>{if(v!=='.')dot(x+k,z+j,ramp[+v])}));
    }
    paint({box,dot,oval,stamp},t);
  }
  sheets.set(id,{sheet,group,count,width,height});
}
function tile(name,paint,group='shared.core',count=1){draw('terrain.'+name,group,16,16,count,paint)}
tile('grass_base',({box,stamp},t)=>{
  box(0,0,16,16,g[2]);
  if(t===0)return;
  stamp(t===1?1:7,3,['...3..3','3.34.3.','.3333..','..11...'],g);
  box(3,12,2,1,g[3]);box(8,10,2,1,g[1]);box(10,9,1,1,g[3]);
},'shared.core',3);
tile('soil_dry',({box,dot})=>{
  box(0,0,16,16,d[1]);
  for(const r of [0,8]){
    box(0,r,16,2,d[0]);box(1,r+2,13,1,d[2]);box(3,r+3,6,1,d[2]);
    dot(11,r+5,d[0]);box(1,r+6,3,1,d[0]);dot(14,r+3,d[3]);
  }
},'map.home');
tile('stone_path',({box,dot})=>{
  box(0,0,16,16,s[1]);
  for(let j=0;j<3;j++)for(let x=-8+(j%2)*4;x<16;x+=8){
    box(x,j*5,7,4,s[2]);box(x+1,j*5,5,1,s[3]);dot(x,j*5+1,s[3]);
  }
  box(0,14,16,1,s[2]);
});
tile('retail_floor',({box})=>{
  box(0,0,16,16,w[1]);
  for(let x=0;x<16;x+=4){box(x,0,3,16,w[3]);box(x,0,1,16,w[4]);box(x+2,x,1,3,w[2]);}
},'map.market');
tile('pasture_grass',({box,stamp})=>{
  box(0,0,16,16,g[2]);stamp(3,6,['..3.3.4.','3.4343.3','.333231.','..1111..'],g);
  stamp(10,1,['.4.','444','.1.'],g);
},'map.ranch');
tile('bridge_deck',({box,dot})=>{
  box(0,0,16,16,w[0]);
  for(let x=0;x<16;x+=8){
    box(x,0,7,15,w[2]);box(x+1,1,5,12,w[3]);box(x,0,2,14,w[4]);
    dot(x+4,2,w[1]);dot(x+4,12,w[1]);box(x+2,x+2,1,4,w[2]);
  }
  box(0,14,16,1,w[1]);
});
tile('bridge_rail',({box})=>{
  box(0,3,16,5,w[0]);box(0,3,16,1,w[4]);box(0,4,16,2,w[2]);
  box(1,0,6,16,w[0]);box(2,1,3,13,w[2]);box(2,1,4,3,w[4]);box(2,4,1,9,w[3]);
});
for(const [name,base] of [['water_deep',1],['water_shallow',2]]){
  tile(name,({box},t)=>{
    box(0,0,16,16,b[base]);
    for(const [x,z,len] of [[1,1,5],[9,9,5],[6,3,2],[2,8,3],[7,14,6]]){
      box(x,(z+t*4)%16,len,1,b[base+1]);box(x+1,(z+1+t*4)%16,len-1,1,b[base-1]);
    }
  },'fx.river',4);
}
for(const side of ['w','e'])tile('riverbank_'+side,({box,dot},t)=>{
  for(let j=0;j<16;j++){
    const edge=[4,5,7,6,6,8,7,5][j>>1];
    for(let x=0;x<=edge+3;x++){
      const dx=edge-x;
      dot(side==='w'?x:15-x,j,dx>2?g[2]:dx===2?g[3]:dx>=0?s[2]:dx===-1?s[0]:dx===-2?b[3]:b[4]);
    }
    if((j+t*2)%8<3)box(side==='w'?edge+4:10-edge,j,2,1,b[5]);
  }
},'fx.river',4);
draw('environment.flowers_white','shared.core',16,16,1,({stamp})=>{
  for(const [x,z] of [[1,5],[8,1],[9,9]])stamp(x,z,['..33..','3.33.3','333233','.3223.','1.03.1','.1011.'],[l[0],l[1],y[2],i[0]]);
});
draw('environment.tree_oak','shared.core',48,64,2,({box,oval,stamp,dot},t)=>{
  if(!t){
    box(19,26,10,35,w[0]);box(20,40,6,20,w[1]);box(21,47,2,12,w[2]);
    stamp(14,55,['.....0122111000....','....01121101000....','....01221101010....','...0122110010100...','..012211010011100..','.01211100000111000.','0011000011100011100','00...01100000....00','.....00...00.......'],w);
    return;
  }
  // Overlapping boughs. Triads of lit leaves break up the steps along each rim.
  for(const [x,z,r] of [[24,26,18],[12,28,11],[36,28,11],[25,35,11],[34,19,12],[15,17,13],[24,12,11]]){
    oval(x,z,r,r-1,f[0]);oval(x-1,z-2,r-1,r-2,f[1]);oval(x-2,z-3,r-2,r-3,f[2]);
    for(let q=0;q<37;q++){
      const u=(q*7+z*3)%19-9,v=(q*11+x)%21-10;
      if(u*u+v*v>(r-2)**2)continue;
      const k=Math.max(0,Math.min(5,2-Math.floor((u+v)/5)+(q%2)));
      const ramp=[f[0],f[1],f[2],f[3],g[2],g[3],g[4]];
      box(x+u-2,z+v-1,4,3,ramp[k]);box(x+u-1,z+v-2,2,2,ramp[k+1]);dot(x+u+2,z+v,ramp[k+1]);
    }
  }
});
draw('environment.lantern','shared.core',16,32,1,({box,stamp})=>{
  box(1,1,4,30,w[0]);box(2,1,1,29,w[3]);box(1,2,12,3,w[1]);box(1,2,12,1,w[4]);
  box(10,4,1,5,n[0]);stamp(6,7,['...000...','.0000000.','000000000','.0123210.','.0233320.','.0233320.','.0122210.','.0000000.','..00000..'],[w[0],c[1],y[3],i[0]]);
});
draw('crop.carrot.growth','content.crops',16,24,5,({stamp,oval},t)=>{
  oval(8,21,6,2,d[0]);
  if(!t){stamp(5,18,['.33..','3221.','.11.3'],w);return}
  const leaf=['.00......00.','0320.00.0230','023202202320','.0120330210.','..01022010..','...011110...','.....01.....'];
  if(t===1){stamp(4,15,['.2.....3','232..332','.220021.','..0110..','...00...'],l);return}
  stamp(2,[0,0,12,8,4][t],leaf,l);
  if(t===2){stamp(3,15,['.33.00..33','2222010222','.11011110.','...0000...'],l);return}
  stamp(3,t===3?14:10,t===3?['..00000..','.0322210.','.0222210.','..02110..','...010...']:['..000000..','.03222210.','0323222110','0322211110','022222210.','.02112110.','.0222210..','..022110..','..02110...','...0210...','...010....','....0.....'],c);
});
const poses=[];
for(const dir of ['down','left','right','up'])for(const pose of ['idle','walk','plant','water','harvest','carry']){
  const size=pose==='walk'?4:pose==='idle'?2:1;
  poses.push({name:pose+'_'+dir,frames:Array.from({length:size},(_,j)=>poses.reduce((s,a)=>s+a.frames.length,0)+j),fps:size===4?1000/120:2.5,loop:size>1});
}
draw('character.avatar','shared.core',16,24,40,({box,stamp},t)=>{
  const {name,frames}=poses.find(pose=>pose.frames.includes(t));
  const [pose,dir]=name.split('_'),stride=frames.indexOf(t);
  const bob=(pose==='walk'&&stride%2)||pose==='plant'?1:0;
  for(const x of [4,9]){
    const foot=pose==='walk'&&stride===(x===4?1:3)?-2:0;
    box(x,18,3,6+foot,n[0]);box(x,19,2,2+foot,s[0]);box(x,21+foot,2,1,w[2]);
  }
  stamp(2,12+bob,['...000000...','..03322330..','.0323223230.','032121121230','032111111230','043133331340','.0011111100.','..00000000..'],[n[0],b[1],b[3],i[0],h[3]]);
  stamp(2,4+bob,['.0000000000.','011111111110','012344443210','014444444410','014444444410','013444444310','.0133333310.','..00000000..'],h);
  if(dir==='up')stamp(2,8+bob,['011111111110','012112112110','011211211110','011111111110','001101101100','.0001001000.','..03333330..'],[h[0],h[1],h[2],i[0]]);
  else{
    const offset=dir==='left'?-2:dir==='right'?2:0;
    for(const x of [5,10])box(x+offset,10+bob,1,pose==='idle'&&stride?1:2,n[0]);
    box(7+offset,13+bob,2,1,h[1]);
    if(offset)box(offset<0?11:3,9+bob,2,5,h[1]);
  }
  stamp(0,bob,['.....000000.....','....03333220....','...0333222210...','...0322222210...','...0444444410...','.00333332222200.','0333332222222220','0112222222221110','.00000000000000.'],[w[0],y[1],y[2],y[3],a[1]]);
  if(pose==='carry')stamp(2,13,['.0000000000.','043333333320','021111111120','023333333320','021111111120','000000000000'],w);
  if(pose==='water')stamp(0,14,['...0000..','...0..0..','0..033330','20.032220','.22022220','..0111110'],p.metal);
  if(pose==='plant')stamp(0,16,['.3.3..','23232.','.212..','..1...','.000..'],g);
  if(pose==='harvest')stamp(10,13,['.4..4.','..44..','.3221.','.2211.','..21..','..1...'],[...c,l[3]]);
});
draw('ui.coin','shared.core',24,24,1,({oval,box})=>{
  oval(12,12,11,11,w[0]);oval(12,12,10,10,y[1]);oval(11,11,9,9,y[3]);oval(12,12,8,8,y[0]);oval(13,13,7,7,y[2]);
  box(11,7,3,10,y[3]);box(5,4,3,3,i[0]);box(4,5,5,1,i[0]);
});
draw('ui.lock','shared.core',24,24,1,({box,oval})=>{
  oval(12,9,7,8,n[0]);oval(12,9,5,6,s[2]);oval(12,9,3,4,n[1]);box(3,9,18,13,n[0]);box(4,10,16,10,y[1]);box(5,11,14,7,y[2]);oval(12,14,2,2,w[0]);box(11,14,3,4,w[0]);
});
draw('fx.contact_shadow','fx.river',16,8,1,({oval})=>oval(8,4,7,3,f[0],155));
draw('fx.glint','fx.river',8,8,1,({stamp})=>stamp(0,0,['...4...','...5...','...5...','4555554','...5...','...5...','...4...'],b));
draw('fx.ripple','fx.river',16,16,2,({box},t)=>{
  box(5,5-t,6,1,b[4]);box(6,10+t,5,1,b[4]);box(3-t,7,1,2,b[3]);box(12+t,7,1,2,b[4]);
});
draw('fx.light_radial','fx.river',64,64,1,({dot})=>{
  for(let z=0;z<64;z++)for(let x=0;x<64;x++){
    const falloff=Math.max(0,1-Math.hypot(x-32,z-32)/32);
    dot(x,z,c[2],Math.round(192*falloff**2));
  }
});
export {sheets,poses};
