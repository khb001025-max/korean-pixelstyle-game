/* Pixel-art icons for the mission map. Each icon is drawn on a 16x16 canvas from small rectangles,
   then a 1px navy outline is added automatically. window.stationIcon(koName) returns a data URL (cached). */
(function(){
const N='#0b1e4a',W='#ffffff',CR='#fff3d9',RD='#e0503c',OR='#f28c28',YL='#ffd23f',BL='#3f7fd0',LB='#9ccaf0',GN='#3a9a5a',BR='#8a5a30',GY='#9aa4b8',TL='#2f7a8a',PK='#f4a6c0';
const ICONS={
 plane:f=>{f(6,0,2,13,W);f(0,6,14,2,W);f(1,5,12,1,W);f(3,4,8,1,W);f(4,11,6,2,W);f(6,0,2,2,BL);f(6,3,2,1,LB)},
 bowl:f=>{f(1,6,12,1,CR);f(2,7,10,3,RD);f(3,10,8,2,RD);f(4,12,6,1,BR);f(2,5,10,1,OR);f(9,0,1,5,BR);f(11,0,1,5,BR);f(4,3,1,2,W);f(6,2,1,3,W)},
 bag:f=>{f(2,5,10,8,RD);f(4,1,6,1,BR);f(4,2,1,3,BR);f(9,2,1,3,BR);f(5,8,4,2,CR)},
 gate:f=>{f(5,0,4,1,TL);f(2,1,10,2,TL);f(0,3,14,2,TL);f(0,2,1,1,TL);f(13,2,1,1,TL);f(2,5,10,2,RD);f(3,7,2,6,RD);f(9,7,2,6,RD);f(5,8,4,5,N);f(1,12,12,2,GY)},
 hanok:f=>{f(5,1,4,1,'#4a5a78');f(2,2,10,2,'#4a5a78');f(0,4,14,3,'#4a5a78');f(2,7,10,5,CR);f(5,8,4,4,BR);f(3,8,1,3,LB);f(10,8,1,3,LB);f(1,12,12,1,GY)},
 cup:f=>{f(2,4,8,8,W);f(10,5,3,1,W);f(12,5,1,4,W);f(10,8,3,1,W);f(2,4,8,2,BR);f(1,12,10,1,GY);f(4,0,1,3,W);f(7,1,1,2,W)},
 house:f=>{f(6,0,2,1,RD);f(5,1,4,1,RD);f(4,2,6,1,RD);f(3,3,8,1,RD);f(2,4,10,1,RD);f(1,5,12,1,RD);f(10,1,2,3,BR);f(2,6,10,6,CR);f(6,8,3,4,BR);f(3,7,2,2,LB);f(10,7,1,2,LB)},
 stall:f=>{for(let i=0;i<7;i++)f(i*2,2,2,4,i%2?W:RD);f(1,6,1,7,BR);f(12,6,1,7,BR);f(1,9,12,4,'#c8905a');f(3,7,2,2,OR);f(6,7,2,2,RD);f(9,7,2,2,GN)},
 shirt:f=>{f(0,2,3,4,BL);f(11,2,3,4,BL);f(3,2,8,11,BL);f(5,2,4,2,CR)},
 tower:f=>{f(0,11,14,3,GN);f(6,0,1,3,GY);f(4,3,6,3,CR);f(4,4,6,1,RD);f(6,6,2,6,GY);f(5,10,4,2,GY)},
 book:f=>{f(1,2,12,10,BL);f(2,3,10,8,CR);f(7,2,1,10,BL);f(3,5,3,1,GY);f(8,5,3,1,GY);f(3,7,3,1,GY);f(8,7,3,1,GY)},
 train:f=>{f(2,1,10,10,CR);f(3,2,8,4,LB);f(2,6,10,1,BL);f(3,8,2,2,YL);f(9,8,2,2,YL);f(3,11,3,2,GY);f(8,11,3,2,GY);f(0,13,14,1,BR)},
 boat:f=>{f(6,1,2,3,OR);f(4,4,6,4,CR);f(5,5,1,2,LB);f(8,5,1,2,LB);f(0,8,14,2,RD);f(1,10,12,1,RD);f(0,11,14,2,BL)},
 chicken:f=>{f(3,1,6,1,'#d9892b');f(2,2,8,1,'#d9892b');f(1,3,10,3,'#d9892b');f(2,6,8,1,'#d9892b');f(3,7,6,1,'#d9892b');f(7,7,2,2,CR);f(9,9,2,2,CR);f(11,11,2,2,CR);f(3,3,2,1,'#ffc36b')},
 sunrise:f=>{f(8,1,5,4,YL);f(5,4,4,1,GN);f(4,5,6,1,GN);f(3,6,8,1,GN);f(2,7,10,1,GN);f(1,8,12,1,GN);f(0,9,14,2,GN);f(0,11,14,3,BL)},
 waterfall:f=>{f(0,0,4,13,'#8a8f9c');f(10,0,4,13,'#8a8f9c');f(4,0,6,10,LB);f(5,1,1,7,W);f(8,2,1,7,W);f(2,10,10,3,BL)},
 columns:f=>{f(0,6,3,7,'#8a8f9c');f(3,3,3,10,'#a7acb8');f(6,5,3,8,'#8a8f9c');f(9,2,3,11,'#a7acb8');f(12,7,2,6,'#8a8f9c');f(0,6,3,1,'#c5c9d3');f(3,3,3,1,'#c5c9d3');f(6,5,3,1,'#c5c9d3');f(9,2,3,1,'#c5c9d3');f(0,12,14,2,BL)},
 umbrella:f=>{f(4,1,6,1,RD);f(2,2,10,1,RD);f(1,3,12,1,RD);f(5,1,1,3,W);f(8,1,1,3,W);f(6,4,2,8,BR);f(0,11,14,3,'#f2d28a')},
 fish:f=>{f(2,4,8,6,BL);f(1,5,10,4,BL);f(10,4,2,6,BL);f(12,3,1,8,BL);f(3,6,1,1,W);f(5,2,3,2,BL);f(3,8,6,1,LB)},
 orange:f=>{f(4,2,6,1,OR);f(2,3,10,1,OR);f(1,4,12,6,OR);f(2,10,10,1,OR);f(4,11,6,1,OR);f(6,0,3,2,GN);f(6,1,1,2,BR);f(3,4,2,2,'#ffc36b')}
};
const MAP={'인천공항':'plane','제주공항':'plane','홍대':'bowl','명동':'bag','경복궁':'gate','이태원':'cup','북촌 한옥마을':'hanok','주택가':'house','광장시장':'stall','동대문':'shirt','남산':'tower','코엑스':'book','강남역':'train','여의도 한강공원':'chicken','동문시장':'orange','성산일출봉':'sunrise','우도':'boat','성읍민속촌':'hanok','천지연폭포':'waterfall','중문주상절리':'columns','협재해수욕장':'umbrella','부산역':'train','자갈치시장':'fish','해운대':'umbrella'};
const cache={};
function make(key){
  const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const f=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x+1,y+1,w,h)};
  ICONS[key](f);
  const d=g.getImageData(0,0,16,16),a=d.data,out=g.createImageData(16,16),o=out.data;
  const op=(x,y)=>x>=0&&y>=0&&x<16&&y<16&&a[(y*16+x)*4+3]>0;
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){const i=(y*16+x)*4;
    if(a[i+3]>0){o[i]=a[i];o[i+1]=a[i+1];o[i+2]=a[i+2];o[i+3]=255}
    else if(op(x-1,y)||op(x+1,y)||op(x,y-1)||op(x,y+1)){o[i]=11;o[i+1]=30;o[i+2]=74;o[i+3]=255}}
  g.putImageData(out,0,0);return c.toDataURL();
}
const PNG={'인천공항':'incheon','홍대':'hongdae','명동':'myeongdong','경복궁':'gyeongbokgung','이태원':'itaewon','북촌 한옥마을':'bukchon','주택가':'residential','광장시장':'gwangjang','동대문':'dongdaemun','남산':'namsan','코엑스':'coex','강남역':'gangnam','여의도 한강공원':'hangang'};   // TRAVEL SEOUL map nodes: new PNG art (assets/icons-s)
window.stationIcon=function(name){if(PNG[name])return 'assets/icons-s/'+PNG[name]+'.png?v=1';const k=MAP[name]||'house';return cache[k]||(cache[k]=make(k))};
window.stationIconKeys=Object.keys(ICONS);
})();
