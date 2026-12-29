// Native pixel sheets for the Family Farm kitchen and coop.
import { draw } from './river.mjs';
import { sheets } from './p04.mjs';
import { ramps } from '../../src/content/palettes.ts';
export { sheets };
export const production = new Set();
function add(id,w,h,count,paint){
 production.add(id);
 draw(id,id.startsWith('animal.')||id.startsWith('pen.')?'map.home':'content.crops',w,h,count,paint);
}
const {animal:cream,warm_timber:wood,barn_roof:roof,forest,emerald,crop_leaves:leaf,water,apple,wheat,ivory}=ramps;
const sun=[wood[0],...wheat],red=[wood[0],...apple],shell=[...cream,ivory[0]];
function egg(b,x,y){
 b.stamp(x,y,['...000...','..04430..','.0455430.','.0544430.','045444330','054444330','044444320','044443320','033333220','.0322220.','..00000..'],shell);
}
function berry(b,x,y){
 b.stamp(x,y,['.000.000.','044303330','043333320','033432420','034332220','.0322420.','.0242210.','..02210..','...010...','....0....'],red);
 b.stamp(x,y-2,['..0.20.0.','032132210','.0121210.','...010...'],leaf);
}
function ear(b,x,y){
 b.stamp(x,y,['..40.','.0430','30420','43020','24030','03420','30230','24020','02410','.020.','..2..'],sun);
}
for(const fruit of ['wheat','strawberry']){
 add('crop.'+fruit+'.growth',16,24,5,(b,k)=>{
 b.oval(8,21,6,2,forest[0],135);
 b.stamp(4,19,['..21.3..','03211230','.012210.'],leaf);
 if(!k)return;
 for(const x of [1,7])b.stamp(x,16,['03.....20','032...320','.032.320.','..02120..','...010...'],leaf);
 if(k<2)return;
 if(fruit==='wheat'){
 for(const x of [3,8,12]){
 const y=16-3*k+(x===8?-3:0);
 b.box(x,y,1,20-y,k<4?leaf[3]:wheat[2]);
 if(k>=3)ear(b,x-2,y);
 }
 }else{
 for(const x of [0,4,8])b.stamp(x,x===4?8:12,['.00000.','0323230','0323210','0232210','.01210.','..010..'],leaf);
 if(k===3){for(const x of [3,10]){b.oval(x,13,2,2,ivory[0]);b.dot(x,13,wheat[1]);}}
 if(k===4){berry(b,1,10);berry(b,7,13);}
 }
 });
}
for(const id of ['wheat','strawberry','egg','milk','bread','cheese','honey']){
 add('product.'+id+'.icon',24,24,1,b=>{
 b.oval(12,20,10,2,forest[0],100);
 if(id==='egg'){
 egg(b,8,3);egg(b,3,8);egg(b,12,9);
 b.stamp(2,15,['00..000......000..00','03443323444332334430','.012333222223333210.','..0222123332122220..','...01122222222110...','.....0000000000.....'],sun);
 }else if(id==='strawberry'){berry(b,8,4);berry(b,3,10);berry(b,13,11)}
 else if(id==='wheat'){
 for(const x of [4,9,14]){b.box(x+1,8,2,14,wheat[1]);ear(b,x,x===9?1:4)}
 b.box(4,14,14,4,apple[0]);b.box(5,14,12,2,apple[2]);b.box(10,15,3,3,apple[3]);
 }else if(id==='bread'){
 for(let j=0;j<3;j++){b.oval(12,13,10-j,7-j,sun[j]);b.oval(12,12,8,5,sun[3]);}
 for(let x=7;x<20;x+=5)b.stamp(x,8,['..4','.41','41.','1..'],sun);
 }else if(id==='cheese'){
 for(let i=0;i<15;i++)b.box(3+i,12-Math.floor(i/2),1,8+Math.floor(i/2),i===0||i===14?sun[0]:sun[4]);
 b.box(3,12,15,8,sun[0]);b.box(4,13,13,6,sun[3]);b.oval(7,16,2,2,sun[1]);b.oval(13,14,1,1,sun[1]);b.oval(13,9,1,1,sun[2]);
 }else{
 const honey=id==='honey';
 b.box(7,3,10,17,wood[0]);b.box(5,8,14,12,wood[0]);b.box(8,4,8,17,ivory[0]);b.box(6,9,12,10,honey?wheat[1]:cream[4]);b.box(7,10,2,7,ivory[0]);b.box(6,2,12,3,honey?wood[2]:water[1]);b.box(6,3,12,1,honey?wood[4]:water[3]);b.oval(13,14,3,3,honey?apple[0]:water[2]);b.oval(13,14,1,2,honey?wheat[3]:ivory[0]);
 }
 });
}
add('animal.chicken.body',24,24,20,(b,t)=>{
 const k=t%4,walking=t>=4&&t<8,peck=t>=8&&t<12,sleep=t>=12&&t<16;
 const dy=sleep?2:walking?k%2:0;
 b.oval(11,21,9,2,forest[0],100);
 for(const x of [7,13]){const y=walking&&k%2===(x===7?1:0)?17:19;b.box(x,16,2,y-14,wheat[0]);b.box(x,y+1,4,1,wheat[2]);}
 b.stamp(0,6+dy,['00..00..','0400440.','04404430','04434430','.0333430','..03320.','...000..'],shell);
 b.oval(10,13+dy,8,6,shell[0]);b.oval(10,13+dy,7,5,shell[3]);b.oval(11,12+dy,6,4,shell[4]);
 b.stamp(4,11+dy,['..3333..','.3455432','34444332','.233322.','..2222..'],shell);
 const head=peck?[6,9,12,8][k]:sleep?8:3+dy+(k===1?1:0);
 b.stamp(12,head-2,['..010..','.013210','0123320','.01110.'],red);
 b.stamp(12,head+1,['..0000..','.054440.','05444430','04444430','04444430','04444320','0444320.','344320..'],shell);
 b.box(17,head+4,sleep?2:1,sleep?1:2,forest[0]);
 b.stamp(19,head+5,['320.','4430','210.'],sun);
 b.box(17,head+8,2,2,apple[1]);
 if(t>=16)b.stamp(2+(k%2),1,['..4..','..4..','44344','..4..','..4..'],sun);
});
add('pen.chicken.building',96,96,5,(b,k)=>{
 for(const [x,y] of [[12,72],[69,28],[79,70],[63,42],[24,58],[54,67]]){
 b.stamp(x,y,['.3...4..','..3.43.3','..33332.','...221..'],emerald);
 b.dot(x+2,y-2,wheat[3]);
 }
 b.oval(34,45,27,7,forest[0],120);
 b.box(10,13,46,32,wood[0]);b.box(12,15,42,28,wood[2]);
 for(let x=13;x<54;x+=5){b.box(x,16,3,26,wood[3]);b.box(x,28,1,12,wood[4]);}
 b.box(12,24,42,4,wood[1]);
 b.box(32,29,15,16,wood[0]);b.box(34,31,11,12,forest[0]);
 b.box(16,29,12,10,wood[1]);b.box(17,30,10,8,water[0]);b.box(18,31,8,2,water[2]);b.box(21,30,2,8,wood[4]);b.box(17,33,10,1,wood[4]);
 for(let i=0;i<19;i++){
 b.box(15-Math.floor(i/2),5+i,36+Math.floor(i/2)*2,3,roof[0]);
 b.box(16-Math.floor(i/2),5+i,34+Math.floor(i/2)*2,1,roof[[3,2,2,1,0][i%5]]);
 for(let x=18+i%2;x<52;x+=7)b.dot(x,5+i,roof[1]);
 }
 b.box(13,3,40,3,roof[0]);b.box(14,3,38,1,roof[3]);
 for(let y=0;y<6;y++)b.box(33-y,43+y*2,13+y*2,2,wood[y%2?1:3]);
 b.oval(71,18,11,5,forest[0],120);b.oval(71,15,10,5,wood[0]);b.oval(71,14,9,4,wood[3]);b.oval(71,14,8,3,k===2?wood[1]:wheat[2]);
 if(k===3||k===4){egg(b,64,6);egg(b,71,7);}
 if(k===2||k===3){b.oval(77,34,6,6,roof[0]);b.oval(77,33,5,5,apple[1]);b.box(76,29,2,5,ivory[0]);b.box(76,35,2,2,ivory[0]);}
});
