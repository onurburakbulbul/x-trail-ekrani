// Üç katlı ev: içinde yürünen 3B model. Ölçüler metre, x doğuya, z güneye (giriş cephesine) artar.
{
'use strict';
const $=i=>document.getElementById(i),T=window.THREE;
const W=13,D=10,FH=3,WH=2.7,CUT=1.25,BASE=.45,RISE=2.5; // metre
const num=(n,d=1)=>n.toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d});

/* ---- Ev verisi: odalar [ad, x0, z0, x1, z1, zemin] (iç yüzeyler) ---- */
const L0=.25,L1=5.14,C0=5.26,C1=7.74,R0=7.86,R1=12.75,B0=.25,B1=4.84,M0=4.96,M1=6.84,N0=6.96,F1=9.75,S1=3.65,P=10.04,Q=10.16;
const core=(a)=>[[a,C0,S1,C1,F1,'tile'],['Merdiven',C0,B0,C1,S1,'']];
const floors=[
 {ad:'Zemin kat',kisa:'Zemin',oz:'Salon, mutfak, misafir süiti',rooms:[['Salon',L0,M0,L1,F1,'wood'],['Mutfak',L0,B0,L1,B1,'tile'],['Misafir odası',R0,B0,R1,B1,'wood'],['WC',R0,M0,P,M1,'wet'],['Banyo',Q,M0,R1,M1,'wet'],['Çalışma odası',R0,N0,R1,F1,'wood'],...core('Antre')]},
 {ad:'1. kat',kisa:'1. kat',oz:'Üç yatak odası, oturma odası',rooms:[['Çocuk odası',L0,M0,L1,F1,'wood'],['Oturma odası',L0,B0,L1,B1,'wood'],['Ebeveyn odası',R0,B0,R1,B1,'wood'],['Banyo',R0,M0,P,M1,'wet'],['E. banyo',Q,M0,R1,M1,'wet'],['Genç odası',R0,N0,R1,F1,'wood'],...core('Hol')]},
 {ad:'2. kat',kisa:'2. kat',oz:'Geniş stüdyo, yatak odası, hobi odası',rooms:[['Stüdyo',L0,B0,L1,F1,'wood'],['Yatak odası',R0,B0,R1,B1,'wood'],['Çamaşır',R0,M0,P,M1,'wet'],['Banyo',Q,M0,R1,M1,'wet'],['Hobi odası',R0,N0,R1,F1,'wood'],...core('Hol')]}];
const area=r=>(r[3]-r[1])*(r[4]-r[2]);
const uzunAd=n=>n==='E. banyo'?'Ebeveyn banyosu':n;
const CR=[['Beyaz','#f4f1ea'],['Kum','#dcc7a1'],['Gri','#a7adb0'],['Kiremit','#c27a5c'],['Adaçayı','#a9b79a'],['Lacivert','#3c4f68']],AK=[['Petrol','#0f6973'],['Turuncu','#c2410c'],['Kırmızı','#b0122c'],['Mavi','#1f56a0'],['Mor','#6b3f94'],['Koyu','#1d2529']];
const MD=[['gunduz','Gündüz',14.5],['aksam','Gün batımı',19],['gece','Gece',21]],HZ=[['Yavaş',1.5],['Normal',2.4],['Hızlı',4]];
let A={saat:14.5,hz:1,es:true,cr:0,ak:0};
try{const o=JSON.parse(localStorage.getItem('evim-gezinti'));if(o&&o.saat>=7&&o.saat<=21&&HZ[o.hz]&&CR[o.cr]&&AK[o.ak])A={...A,...o}}catch(e){}
const sakla=()=>{try{localStorage.setItem('evim-gezinti',JSON.stringify(A))}catch(e){}};
try{basla()}catch(e){console.error(e);$('im').textContent='Bu tarayıcı 3B görüntüyü açamadı (WebGL gerekli).';$('i1').textContent='Açılamadı'}

function basla(){
const box=$('v'),rn=new T.WebGLRenderer({antialias:true});
rn.setPixelRatio(Math.min(devicePixelRatio||1,2));rn.outputEncoding=T.sRGBEncoding;
rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;rn.shadowMap.autoUpdate=false;
box.prepend(rn.domElement);const cv=rn.domElement;cv.setAttribute('aria-label','Evin 3B görünümü');
const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.5,250),ctl=new T.OrbitControls(cam,cv);cam.rotation.order='YXZ';
ctl.maxPolarAngle=1.53;ctl.minDistance=5;ctl.maxDistance=95;ctl.enableDamping=false;

/* ---- Malzemeler ---- */
const tex=(s,m,draw)=>{const c=document.createElement('canvas');c.width=c.height=s;draw(c.getContext('2d'),s);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/m,1/m);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const mix=(h,s,l,v)=>`hsl(${h},${s}%,${l+(rnd()-.5)*v}%)`;
const tStone=tex(512,2.4,(g,s)=>{g.fillStyle='#a3978a';g.fillRect(0,0,s,s);const r=8,h=s/r;for(let i=0;i<r;i++){let x=-(i%2)*36;const x0=x;while(x<s+x0){let w=60+rnd()*70;if(s+x0-x-w<50)w=s+x0-x;g.fillStyle=mix(34,20,71,13);for(const o of[0,s])g.fillRect(x+o+2,i*h+2,w-4,h-4);x+=w}}});
const tWood=tex(512,2,(g,s)=>{for(let i=0;i<10;i++){const h=s/10,o=rnd()*s;for(const k of[0,1]){g.fillStyle=mix(30,38,61,9);const x=k*s/2+o;g.fillRect(x%s,i*h,s/2,h);g.fillRect(x%s-s,i*h,s/2,h)}g.fillStyle='#0002';g.fillRect(0,i*h,s,2)}});
const grid=(c,l)=>(g,s)=>{g.fillStyle=l;g.fillRect(0,0,s,s);g.fillStyle=c;g.fillRect(2,2,s/2-4,s/2-4);g.fillRect(s/2+2,2,s/2-4,s/2-4);g.fillRect(2,s/2+2,s/2-4,s/2-4);g.fillRect(s/2+2,s/2+2,s/2-4,s/2-4)};
const tTile=tex(256,1.2,grid('#e4e1db','#c3bfb7')),tWet=tex(256,.6,grid('#b9d3d6','#93b0b4')),tPave=tex(256,1.6,grid('#cfcac1','#aaa59b'));
const tRoof=tex(512,2.4,(g,s)=>{const r=8,c=12,h=s/r,w=s/c;for(let i=0;i<r;i++)for(let j=0;j<c;j++){const l=43+(rnd()-.5)*9,q=g.createLinearGradient(j*w,0,(j+1)*w,0);q.addColorStop(0,`hsl(12,55%,${l-15}%)`);q.addColorStop(.45,`hsl(14,60%,${l+7}%)`);q.addColorStop(1,`hsl(12,55%,${l-13}%)`);g.fillStyle=q;g.fillRect(j*w,i*h,w+1,h);g.fillStyle='#0004';g.fillRect(j*w,(i+1)*h-5,w+1,5)}});
const tGrass=tex(256,4,(g,s)=>{g.fillStyle='#7fa356';g.fillRect(0,0,s,s);for(let i=0;i<2600;i++){g.fillStyle=mix(88,34,49,16);g.fillRect(rnd()*s,rnd()*s,2,3)}});
const m=(c,o={})=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.85,...o});
const M={skin:m(0xf4f1ea),stone:m(0xffffff,{map:tStone}),wall:m(0xf6f3ee),trim:m(0xffffff),cap:m(0x343a3e),wood:m(0xffffff,{map:tWood}),tile:m(0xffffff,{map:tTile}),wet:m(0xffffff,{map:tWet}),pave:m(0xffffff,{map:tPave}),roof:m(0xffffff,{map:tRoof}),grass:m(0xffffff,{map:tGrass}),soil:m(0x7a5c45),frame:m(0x30363a,{roughness:.5}),
 glass:m(0x8fc0d4,{transparent:true,opacity:.42,roughness:.1,metalness:.1,depthWrite:false}),pane:m(0xb9dbe6,{transparent:true,opacity:.35,roughness:.1,depthWrite:false}),door:m(0x7d4c2c),oak:m(0xb98a5a),dark:m(0x4a3a30),white:m(0xfbfbf9,{roughness:.4}),fab:m(0x5b7f8c),sand:m(0xd6c3a5),red:m(0xb84a35),metal:m(0xa9b0b4,{metalness:.5,roughness:.35}),black:m(0x23272a,{roughness:.4}),leaf:m(0x4f7f45,{flatShading:true}),leaf2:m(0x3d6a45,{flatShading:true}),rug:m(0xcf8f5a),rug2:m(0x8fa9a4),yel:m(0xe0b04a),lamp:m(0xfff6e6,{emissive:0xffe2b0,emissiveIntensity:.55}),ayna:m(0xb9ccd2,{roughness:.08,metalness:.35}),perde:m(0xe9e2d6,{side:2})};

/* ---- Geometri birleştirici: malzeme başına tek parça ---- */
class Batch{constructor(){this.b={};this.g=new T.Group()}
 geo(g,k,mt){g=g.index?g.toNonIndexed():g;if(mt)g.applyMatrix4(mt);const p=g.attributes.position.array,n=g.attributes.normal.array,b=this.b[k]??={p:[],n:[],u:[]};
  for(let i=0;i<p.length;i+=3){const[x,y,z,a,c,e]=[p[i],p[i+1],p[i+2],n[i],n[i+1],n[i+2]];b.p.push(x,y,z);b.n.push(a,c,e);if(Math.abs(c)>.95)b.u.push(x,-z);else b.u.push(Math.abs(e)>=Math.abs(a)?x:z,y/Math.sqrt(1-c*c))}}
 box(k,x0,y0,z0,x1,y1,z1,mt){if(x1-x0<1e-4||y1-y0<1e-4||z1-z0<1e-4)return;const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);this.geo(g,k,mt)}
 done(){for(const k in this.b){const b=this.b[k],g=new T.BufferGeometry();for(const[a,d,s]of[['position',b.p,3],['normal',b.n,3],['uv',b.u,2]])g.setAttribute(a,new T.Float32BufferAttribute(d,s));const o=new T.Mesh(g,M[k]);o.castShadow=o.receiveShadow=!M[k].transparent;this.g.add(o)}this.b={};return this.g}}

/* ---- Duvar: ax 'x' ya da 'z' boyunca, boşluklar [başı, sonu, alt, üst, tür] ---- */
let kt=0;const engel=[[],[],[]],esyaE=[[],[],[]],kapilar=[]; // katlara göre engeller [x0,z0,x1,z1]
const ekle=(l,ax,s,t,g0,g1)=>engel[l].push(ax==='x'?[s,g0,t,g1]:[g0,s,g1,t]);
function wall(b,ax,f0,f1,a,e,ops,mat,y0,cut){
 const put=(k,s,t,lo,hi,g0=f0,g1=f1)=>ax==='x'?b.box(k,s,lo,g0,t,hi,g1):b.box(k,g0,lo,s,g1,hi,t);
 const seg=(s,t,lo,hi)=>{const h=cut?Math.min(hi,CUT):hi;if(h<=lo)return;put(mat,s,t,lo,h);if(cut&&hi>CUT)put('cap',s,t,h,h+.02);
  if(!cut&&mat==='wall'&&lo<.1&&hi>.1){ekle(kt,ax,s,t,f0,f1);put('trim',s,t,.02,.1,f0-.012,f1+.012)}};
 let c=a;for(const[s,t,lo,hi]of[...ops].sort((p,q)=>p[0]-q[0])){seg(c,s,y0,WH);seg(s,t,y0,lo);seg(s,t,hi,WH);c=t}seg(c,e,y0,WH)}
function fill(b,ax,f,ops,cut){for(const[s,t0,lo,hi0,k]of ops){if(!k)continue;let t=t0;
 if(!cut&&lo<.1){kapi(b,ax,f,s,t,hi0,k);if(k==='kapi'){const w=.085,p=(a,e,y,Y)=>ax==='x'?b.box('trim',a,y,f-w,e,Y,f+w):b.box('trim',f-w,y,a,f+w,Y,e);p(s-.03,s+.05,0,hi0);p(t-.05,t+.03,0,hi0);p(s-.03,t+.03,hi0-.05,hi0+.04);continue}t=(s+t)/2;ekle(kt,ax,s,t,f-.05,f+.05)}const hi=cut?Math.min(hi0,CUT):hi0;if(hi<=lo)continue;
 const put=(q,a,e,y,Y,w)=>ax==='x'?b.box(q,a,y,f-w,e,Y,f+w):b.box(q,f-w,y,a,f+w,Y,e),r=.06;
 if(k==='kapi'){put('door',s+r,t-r,lo,hi-(cut?0:r),.03);put('metal',t-.2,t-.16,lo+1,lo+1.12,.07)}
 else{put('glass',s,t,lo,hi,.012);const n=Math.max(1,Math.round((t-s)/1.15));for(let i=1;i<n;i++){const x=s+(t-s)*i/n;put('frame',x-.03,x+.03,lo,hi,.04)}}
 const F=k==='kapi'?'trim':'frame';put(F,s,s+r,lo,hi,.06);put(F,t-r,t,lo,hi,.06);if(k!=='kapi')put(F,s,t,lo,lo+r,.055);if(!cut)put(F,s,t,hi-r,hi,.055)}}

/* ---- Açılan kapılar: ahşap kanat döner, cam kanat kayar ---- */
function kapi(b,ax,f,s,t,hi,k){const g=new T.Group(),q=new Batch(),cam=k==='cam',w=cam?(t-s)/2:t-s-.1;
 if(cam){q.box('glass',.05,.05,-.012,w-.05,hi-.05,.012);for(const[a,c]of[[0,.06],[w-.06,w]])q.box('frame',a,.02,-.03,c,hi,.03);q.box('frame',0,.02,-.03,w,.08,.03);q.box('frame',0,hi-.07,-.03,w,hi,.03);q.box('metal',w-.05,.95,-.05,w-.02,1.2,.05)}
 else{q.box('door',0,.025,-.022,w,hi-.05,.022);for(const[a,c]of[[.2,.95],[1.08,hi-.25]])for(const z of[-.03,.022])q.box('oak',.14,a,z,w-.14,c,z+.008);for(const z of[-.075,.055])q.box('metal',w-.17,1,z,w-.04,1.025,z+.02);q.box('metal',w-.08,.97,-.06,w-.05,1.055,.06)}
 const ic=q.done();g.add(ic);const o=cam?(s+t)/2:s+.05;g.position.set(ax==='x'?o:f+(cam?.06:0),0,ax==='x'?f+(cam?.06:0):o);if(ax==='z')g.rotation.y=-Math.PI/2;b.g.add(g);
 kapilar.push({ic,cam,w,ax,f,kt,x:ax==='x'?(s+t)/2:f,z:ax==='x'?f:(s+t)/2,a:0,yon:1})}
function perde(b,ax,f,ic,s,t){for(const[a,e]of[[s-.3,s+.12],[t-.12,t+.3]])for(let x=a;x<=e;x+=.07){const g=new T.CylinderGeometry(.045,.05,2.48,7,1,true),p=f+ic*(.09+((Math.round(x*100)>>2)%2)*.03);g.translate(ax==='x'?x:p,1.32,ax==='x'?p:x);b.geo(g,'perde')}
 ax==='x'?b.box('frame',s-.4,2.56,f+ic*.1-.015,t+.4,2.59,f+ic*.1+.015):b.box('frame',f+ic*.1-.015,2.56,s-.4,f+ic*.1+.015,2.59,t+.4)}

/* ---- Katlar ---- */
const house=new T.Group();house.position.set(-W/2,BASE,-D/2);sc.add(house);
const lv=floors.map((f,i)=>{
 const g=new T.Group(),top=i===2,o={g};kt=i;
 const front=[[1,4.4,i?.5:.25,2.4,'cam'],i?[5.7,7.3,0,2.35,'cam']:[5.9,7.1,0,2.25,'kapi'],[9,11.6,.9,2.4,'cam']];
 const back=[i?[1.3,4,.9,2.4,'cam']:[1.6,4.2,0,2.35,'cam'],[5.8,7.2,1.85,2.6,'cam'],[9,11.6,.9,2.4,'cam']];
 const left=[[1.4,3.2,1.05,2.4,'cam'],[6,8.6,i?.9:.5,2.4,'cam']],right=[[1.5,3.4,.9,2.4,'cam'],[5.6,6.3,1.6,2.4,'cam'],[7.6,9.1,.9,2.4,'cam']];
 const iL=top?[[5.6,7,0,2.2,'']]:[[3.8,4.7,0,2.1,'kapi'],[5.6,i?6.5:7,0,i?2.1:2.2,i?'kapi':'']];
 const iR=[[3.8,4.7,0,2.1,'kapi'],[5.5,6.3,0,2.1,'kapi'],[7.6,8.5,0,2.1,'kapi']];
 for(const cut of[false,true]){const b=new Batch(),sk=i?'skin':'stone',y=i?-.3:0;
  wall(b,'x',0,.06,0,W,back,sk,y,cut);wall(b,'x',D-.06,D,0,W,front,sk,y,cut);wall(b,'z',0,.06,.06,D-.06,left,sk,y,cut);wall(b,'z',W-.06,W,.06,D-.06,right,sk,y,cut);
  wall(b,'x',.06,.25,.06,W-.06,back,'wall',0,cut);wall(b,'x',D-.25,D-.06,.06,W-.06,front,'wall',0,cut);wall(b,'z',.06,.25,.25,D-.25,left,'wall',0,cut);wall(b,'z',W-.25,W-.06,.25,D-.25,right,'wall',0,cut);
  fill(b,'x',.14,back,cut);fill(b,'x',D-.14,front,cut);fill(b,'z',.14,left,cut);fill(b,'z',W-.14,right,cut);
  wall(b,'z',L1,C0,.25,D-.25,iL,'wall',0,cut);wall(b,'z',C1,R0,.25,D-.25,iR,'wall',0,cut);fill(b,'z',5.2,iL,cut);fill(b,'z',7.8,iR,cut);
  if(!top){const k=i?[]:[[1.2,3.6,0,2.2,'']];wall(b,'x',B1,M0,.25,L1,k,'wall',0,cut)}
  const en=[[11.1,11.9,0,2.1,'kapi']];wall(b,'x',B1,M0,R0,R1,en,'wall',0,cut);fill(b,'x',4.9,en,cut);wall(b,'x',M1,N0,R0,R1,[],'wall',0,cut);wall(b,'z',P,Q,M0,M1,[],'wall',0,cut);
  if(!cut)for(const[ops,ax,p]of[[front,'x',D],[back,'x',0],[left,'z',0],[right,'z',W]])for(const[s,t,lo]of ops)if(lo>.3)ax==='x'?b.box('trim',s-.08,lo-.06,p?p-.02:-.09,t+.08,lo,p?p+.09:.02):b.box('trim',p?p-.02:-.09,lo-.06,s-.08,p?p+.09:.02,lo,t+.08);
  if(!cut){for(const w of[front[0],front[2],back[2],...(i?[back[0]]:[])])perde(b,'x',front.includes(w)?D-.25:.25,front.includes(w)?-1:1,w[0],w[1]);
   for(const w of i?left:[left[1]])perde(b,'z',.25,1,w[0],w[1]);for(const w of[right[0],right[2]])perde(b,'z',W-.25,-1,w[0],w[1]);
    for(const[a,c,d,h]of[[R0,M0,P,M0+.012],[R0,M1-.012,P,M1],[P-.012,M0,P,M1],[Q,M0,Q+.012,M1],[Q,M1-.012,R1,M1],[R1-.012,M0,R1,M1]]){b.box('wet',a,.02,c,d,1.5,h);b.box('trim',a-.004,1.5,c-.004,d+.004,1.53,h+.004)}
   for(const r of f.rooms){if(!r[5])continue;const x=(r[1]+r[3])/2,z=(r[2]+r[4])/2,g=new T.CylinderGeometry(.24,.2,.09,24);g.translate(x,WH-.045,z);b.geo(g,'lamp')}
   if(!i){b.box('oak',6.5,0,S1-.1,C1,2.66,S1-.04);b.box('metal',6.6,1,S1-.04,6.63,1.2,S1-.01)}}
  const q=b.done();o[cut?'cut':'full']=q;g.add(q)}
 // döşeme, zemin kaplamaları, balkon
 const b=new Batch(),y=-.3,e=.06;
 if(!i)b.box('trim',e,y,e,W-e,0,D-e);else{b.box('trim',e,y,e,C0,0,D-e);b.box('trim',C1,y,e,W-e,0,D-e);b.box('trim',C0,y,S1,C1,0,D-e);b.box('trim',C0,y,e,C1,0,B0);
  for(const[a,c,d,h]of[[-.05,-.05,W+.05,0],[-.05,D,W+.05,D+.05],[-.05,0,0,D],[W,0,W+.05,D]])b.box('trim',a,-.32,c,d,-.12,h);
  b.box('trim',4.8,-.25,D,8.2,-.03,D+1.6);b.box('tile',4.85,-.03,D,8.15,0,D+1.55);
  const rail=(x0,z0,x1,z1)=>{b.box('pane',x0,.08,z0,x1,.95,z1);b.box('frame',x0-.02,.95,z0-.02,x1+.02,1.02,z1+.02)};
  rail(4.85,D+1.5,8.15,D+1.53);rail(4.85,D,4.88,D+1.5);rail(8.12,D,8.15,D+1.5);
  for(const x of[4.85,5.94,7.03,8.12])b.box('frame',x,0,D+1.5,x+.04,1,D+1.54)}
 for(const r of f.rooms)if(r[5])b.box(r[5],r[1],0,r[2],r[3],.02,r[4]);
 if(!i)b.box('tile',C0,0,B0,C1,.02,S1);
 if(top){b.box('frame',C0,.95,S1-.04,6.46,1.02,S1+.02);for(let x=C0+.04;x<6.5;x+=.13)b.box('frame',x,0,S1-.02,x+.02,.95,S1)}
 g.add(b.done());
 // merdiven: 18 rıht
 if(!top){const s1=new Batch(),s2=new Batch(),h=FH/18,t=.28;
  for(let k=1;k<=8;k++){const z=S1-k*t;s1.box('oak',C0,k*h-.05,z,6.46,k*h,z+t+.02);s1.box('trim',C0,Math.max(0,k*h-.3),z,6.46,k*h-.05,z+t);s1.box('frame',6.44,k*h,z+.12,6.46,k*h+.9,z+.14);
   const y=1.5+k*h,Z=1.41+(k-1)*t;s2.box('oak',6.54,y-.05,Z-.02,C1,y,Z+t);s2.box('trim',6.54,y-.3,Z,C1,y-.05,Z+t);s2.box('frame',6.54,y,Z+.12,6.56,y+.9,Z+.14)}
  s1.box('oak',C0,1.45,B0,C1,1.5,1.41);s1.box('trim',C0,1.25,B0,C1,1.45,1.41);
  const hr=(s,x,y0,z0,y1,z1)=>{const d=new T.Vector3(0,y1-y0,z1-z0),q=new T.BoxGeometry(.05,.05,d.length()),mt=new T.Matrix4().makeRotationX(-Math.atan2(d.y,d.z));mt.setPosition(x,(y0+y1)/2,(z0+z1)/2);s.geo(q,'frame',mt)};
  hr(s1,6.45,h+.9,S1-.13,8*h+.9,S1-8*t+.13);hr(s2,6.55,1.5+h+.9,1.54,1.5+8*h+.9,1.41+8*t-.13);
  g.add(s1.done());o.st2=s2.done();g.add(o.st2)}
 o.furn=furnish(i);g.add(o.furn);house.add(g);return o});

/* ---- Eşyalar. yer(x,z,yön): yön 0 güneye, 1 doğuya, 2 kuzeye, 3 batıya bakar ---- */
function furnish(i){const b=new Batch();let mt;
 const eng=(x,z,w,d,y,h)=>{if(y+h<.32||y>1.4||w*d<.045)return;const p=new T.Vector3(x,0,z).applyMatrix4(mt),q=new T.Vector3(w/2,0,d/2).transformDirection(mt),L=Math.hypot(w,d)/2,a=Math.abs(q.x)*L,c=Math.abs(q.z)*L;esyaE[i].push([p.x-a,p.z-c,p.x+a,p.z+c])};
 const resim=(x,y,z,r,w,h,k)=>{at(x,z,r);c('dark',0,0,w,.03,h,y);c('white',0,.012,w-.06,.02,h-.06,y+.03);c(k,0,.02,w-.24,.02,h-.24,y+.12)};
 const sark=(x,z,h=1.75)=>{at(x,z);cyl('dark',0,0,.008,WH-h-.2,h+.2);cyl('lamp',0,0,.2,.22,h,.1)};
 const at=(x,z,r=0)=>{mt=new T.Matrix4().makeRotationY(r*Math.PI/2);mt.setPosition(x,.02,z)};
 const c=(k,x,z,w,d,h,y=0)=>{eng(x,z,w,d,y,h);b.box(k,x-w/2,y,z-d/2,x+w/2,y+h,z+d/2,mt)};
 const cyl=(k,x,z,r,h,y=0,r2=r)=>{eng(x,z,r*2,r*2,y,h);const g=new T.CylinderGeometry(r2,r,h,20);g.translate(x,y+h/2,z);b.geo(g,k,mt)};
 const bed=(x,z,r,w,k)=>{at(x,z,r);c('oak',0,0,w+.1,2.1,.28);c('oak',0,-1.05,w+.1,.08,1);c('white',0,0,w,2,.22,.28);c(k,0,.3,w+.04,1.45,.06,.47);for(const s of w>1.2?[-1,1]:[0])c('white',s*w/4,-.7,.6,.4,.12,.5);if(w>1.2)for(const s of[-1,1]){c('oak',s*(w/2+.35),-.8,.45,.4,.45);cyl('yel',s*(w/2+.35),-.8,.1,.25,.45,.07)}};
 const sofa=(x,z,r,w,k)=>{at(x,z,r);c(k,0,0,w,.9,.4,.05);c(k,0,-.36,w,.2,.75,.05);for(const s of[-1,1])c(k,s*(w/2-.1),0,.2,.9,.58,.05);c('sand',-w/4,-.18,.42,.14,.35,.45);c('red',w/4,-.18,.42,.14,.35,.45)};
 const ward=(x,z,r,w)=>{at(x,z,r);c('white',0,0,w,.6,2.1);for(let q=-w/2+.6;q<w/2-.1;q+=.6)c('metal',q,.3,.015,.02,2,.05)};
 const chair=(x,z,r,k='oak')=>{at(x,z,r);c(k,0,0,.44,.44,.06,.42);c(k,0,-.2,.44,.04,.45,.48);for(const a of[-1,1])for(const e of[-1,1])c('dark',a*.18,e*.18,.04,.04,.42)};
 const table=(x,z,w,d)=>{at(x,z);c('oak',0,0,w,d,.05,.7);for(const a of[-1,1])for(const e of[-1,1])c('dark',a*(w/2-.1),e*(d/2-.1),.06,.06,.7)};
 const desk=(x,z,r)=>{at(x,z,r);c('oak',0,0,1.5,.65,.05,.7);for(const s of[-1,1])c('dark',s*.7,0,.05,.6,.7);c('black',0,-.15,.7,.04,.4,.85);c('black',0,-.15,.2,.15,.1,.75)};
 const tv=(x,z,r)=>{at(x,z,r);c('dark',0,0,1.9,.4,.45);c('black',0,0,1.4,.06,.78,.55)};
 const rug=(x,z,w,d,k)=>{at(x,z);c(k,0,0,w,d,.015)};
 const plant=(x,z)=>{at(x,z);cyl('sand',0,0,.16,.35,0,.2);const g=new T.IcosahedronGeometry(.36,1);g.scale(1,1.35,1);g.translate(0,.8,0);b.geo(g,'leaf',mt)};
 const wc=(x,z,r)=>{at(x,z,r);c('white',0,-.2,.38,.18,.8);c('white',0,.08,.36,.45,.4)};
 const basin=(x,z,r,w=.8)=>{at(x,z,r);c('oak',0,0,w,.45,.75);c('white',0,0,w,.47,.1,.75);c('metal',0,-.15,.04,.04,.18,.85);c('frame',0,-.215,w-.1,.02,.8,1.15);c('ayna',0,-.2,w-.16,.02,.74,1.18)};
 const shower=(x,z,s=.9)=>{at(x,z);c('white',0,0,s,s,.08);c('pane',0,s/2,s,.03,1.9,.08);c('metal',-s/2+.06,-s/2+.06,.03,.03,1.9,.08)};
 const tub=(x,z,r)=>{at(x,z,r);c('white',0,0,1.6,.7,.12);for(const s of[-1,1]){c('white',0,s*.32,1.6,.07,.55);c('white',s*.77,0,.07,.7,.55)}};
 const shelf=(x,z,r,w)=>{at(x,z,r);c('oak',0,-.14,w,.03,1.9);for(let q=0;q<5;q++){c('oak',0,0,w,.3,.03,.02+q*.46);if(q<4)for(let e=0;e<w/.16-1;e++)c(['red','fab','sand','yel','dark'][(e*3+q)%5],-w/2+.12+e*.16,0,.1,.2,.24+(e%3)*.05,.05+q*.46)}for(const s of[-1,1])c('oak',s*w/2,0,.03,.3,1.9)};
 if(i===0){
  rug(2.6,7.3,3,2.2,'rug2');sofa(.9,7.3,1,2.6,'fab');sofa(2.7,9.05,2,1.9,'fab');table(2.6,7.3,1.1,.6);tv(4.85,8.4,3);plant(.7,9.3);plant(4.7,5.4);
  at(.57,2.35);c('white',0,0,.62,4.1,.86);c('dark',.01,0,.66,4.14,.04,.86);c('metal',0,-.9,.42,.7,.02,.89);c('black',0,.75,.5,.6,.015,.9);at(.6,4.55);c('metal',0,0,.68,.7,1.85);
  table(3.1,2.4,1,1.9);for(const s of[-1,1])for(const q of[-.6,0,.6])chair(3.1+s*.72,2.4+q,s<0?1:3);
  bed(9.6,2.2,1,1.6,'fab');ward(9.7,4.5,2,2.2);plant(12.3,.7);
  wc(8.9,6.45,2);basin(9.6,5.25,0,.6);
  shower(12.25,6.35);wc(11.4,6.45,2);basin(10.45,5.8,1,.8);
  desk(12.35,8.3,3);chair(11.65,8.3,1,'fab');shelf(9.6,7.15,0,2.4);sofa(8.95,9.25,2,1.5,'sand');
  at(5.5,8.9);c('oak',0,0,.4,1.2,.9);rug(6.5,8.4,1,1.8,'rug')}
 if(i===1){
  bed(1.45,8.9,1,.95,'yel');bed(1.45,5.7,1,.95,'red');rug(2.9,7.3,1.8,1.6,'rug');desk(4.75,8.6,3);chair(4.1,8.6,1,'yel');ward(4,5.3,0,1.6);shelf(.45,7.3,1,1);
  sofa(2.6,4.3,2,2.4,'sand');tv(2.6,.55,0);rug(2.6,2.5,2.6,1.9,'rug2');shelf(.45,3.9,1,1.3);plant(.7,.7);table(2.6,2.6,.9,.5);
  bed(9.3,2.2,1,1.8,'rug2');ward(9.7,4.5,2,2.4);rug(10.9,2.2,1.2,2,'sand');at(12.4,1);c('oak',0,0,.45,1.1,.75);
  tub(9.55,5.9,1);wc(8.9,6.45,2);basin(8.75,5.25,0,.7);
  shower(12.25,6.35);wc(11.4,6.45,2);basin(10.45,5.8,1,1.1);
  bed(11.7,7.6,3,1.1,'fab');desk(10.5,9.35,2);chair(10.5,8.75,0,'red');ward(8.9,7.3,0,1.5);
  plant(5.6,9.3)}
 if(i===2){
  table(2.7,2.2,1,2.2);for(const s of[-1,1])for(const q of[-.7,0,.7])chair(2.7+s*.72,2.2+q,s<0?1:3);
  at(4.8,2);c('white',0,0,.62,3,.86);c('dark',0,0,.66,3.04,.04,.86);c('metal',0,.5,.42,.6,.02,.89);
  rug(2.6,7.3,3,2.4,'rug');sofa(.9,7.3,1,2.8,'sand');sofa(2.8,9.1,2,2,'sand');table(2.6,7.3,1.2,.7);tv(4.85,8.4,3);plant(.7,4.8);plant(.7,9.3);plant(4.7,5);
  bed(9.6,2.2,1,1.6,'red');ward(9.7,4.5,2,2.2);plant(12.3,.7);
  at(8.35,6.5);c('white',0,0,.6,.6,.85);at(9,6.5);c('white',0,0,.6,.6,.85);at(9.75,5.6);c('oak',0,0,.5,1.2,.9);
  shower(12.25,6.35);wc(11.4,6.45,2);basin(10.45,5.8,1,.8);
  table(10.3,8.4,2.2,.95);chair(9.7,7.75,0,'yel');chair(10.8,7.75,0,'yel');chair(10.3,9.1,2,'yel');shelf(12.5,8.4,3,2);
  at(5.55,7.2);c('oak',0,0,.5,1.4,.45)}
 if(i===0){resim(5.03,1.35,7.9,3,1.5,.9,'fab');resim(7.72,1.3,9.2,3,.6,.8,'yel');resim(10.3,1.45,.27,0,1.2,.6,'rug2');sark(3.1,1.9);sark(3.1,2.9)}
 if(i===1){resim(5.28,1.3,7.4,1,1.2,.8,'red');resim(7.72,1.3,7,3,.6,.8,'fab');resim(12.73,1.5,4.4,3,.6,.7,'yel')}
 if(i===2){resim(5.28,1.3,8.7,1,.9,.7,'rug2');resim(7.72,1.3,7,3,.6,.8,'red');sark(2.7,1.7);sark(2.7,2.7)}
 return b.done()}

/* ---- Çatı ---- */
const roof=new T.Group();{const b=new Batch(),e=.7,x0=-e,x1=W+e,z0=-e,z1=D+e,y=.12,h=RISE,zm=D/2,r0=x0+D/2+e,r1=x1-D/2-e;
 b.box('trim',x0,-.3,z0,x1,.1,z1);b.box('frame',x0-.08,.02,z0-.08,x1+.08,.12,z1+.08);
 const V=[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],[r0,h,zm],[r1,h,zm]],g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([3,2,5,3,5,4,1,0,4,1,4,5,0,3,4,2,1,5].flatMap(k=>V[k]),3));g.computeVertexNormals();b.geo(g,'roof');
 const ridge=(a,c)=>{const p=new T.Vector3(...a),q=new T.Vector3(...c),d=q.clone().sub(p),k=new T.CylinderGeometry(.11,.11,d.length(),8),mt=new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()));mt.setPosition(p.add(q).multiplyScalar(.5));b.geo(k,'red',mt)};
 for(const[p,q]of[[0,4],[3,4],[1,5],[2,5],[4,5]])ridge(V[p],V[q]);
 b.box('stone',9.6,.8,2.4,10.4,3,3.1);b.box('trim',9.5,3,2.3,10.5,3.12,3.2);roof.add(b.done())}
house.add(roof);

/* ---- Bahçe ---- */
const uzak=new T.Group();uzak.visible=false;sc.add(uzak);{const b=new Batch(),X=13.5,Z=12.5;
 b.box('soil',-X,-1.1,-Z,X,-.12,Z);b.box('grass',-X,-.12,-Z,X,0,Z);
 b.box('stone',-W/2-.05,0,-D/2-.05,W/2+.05,BASE-.3,D/2+.05);b.box('stone',-W/2+.02,.1,-D/2+.02,W/2-.02,BASE-.01,D/2-.02);
 for(let k=0;k<3;k++)b.box('pave',-1.7,0,D/2,1.7,BASE*(3-k)/3-.01,D/2+1.55+k*.32);
 b.box('pave',-1.1,0,D/2,1.1,.03,Z);
 b.box('pave',-W/2+.6,0,-D/2-3.6,-1.6,BASE-.1,-D/2);b.box('pave',-W/2+1.2,0,-D/2-4.1,-2.2,.18,-D/2-3.6);
 b.box('trim',-1.6,BASE,D/2+1.3,-1.42,BASE+2.75,D/2+1.48);b.box('trim',1.42,BASE,D/2+1.3,1.6,BASE+2.75,D/2+1.48);
 const hedge=(x0,z0,x1,z1)=>b.box('leaf2',x0,0,z0,x1,.9,z1);
 hedge(-X+.2,-Z+.2,X-.2,-Z+.8);hedge(-X+.2,-Z+.8,-X+.8,Z-.2);hedge(X-.8,-Z+.8,X-.2,Z-.2);hedge(-X+.8,Z-.8,-1.5,Z-.2);hedge(1.5,Z-.8,X-.8,Z-.2);
 const tree=(x,z,s,k)=>{const t=new T.CylinderGeometry(.1*s,.17*s,1.8*s,8);t.translate(x,.9*s,z);b.geo(t,'dark');for(const[a,y,c,r]of[[0,2.7,0,1.15],[.65,2.2,.3,.8],[-.6,2.3,-.35,.85],[.1,3.4,-.2,.75]]){const g=new T.IcosahedronGeometry(r*s,1);g.translate(x+a*s,y*s,z+c*s);b.geo(g,k)}};
 tree(-10,8.3,1.15,'leaf');tree(10.3,-7.8,1.3,'leaf');tree(-10.2,-8.4,1.05,'leaf2');tree(9.9,8.9,.8,'leaf');
 for(const[x,z]of[[11.6,3.4],[11.6,.9],[11.6,-1.6]]){const g=new T.ConeGeometry(.62,4.6,9);g.translate(x,2.6,z);b.geo(g,'leaf2')}
 for(let k=0;k<9;k++)for(const s of[-1,1]){const x=s*(2.3+k*.5),g=new T.IcosahedronGeometry(.27+(k%3)*.04,1);g.translate(x,.2,D/2+.55);b.geo(g,k%3?'leaf':'red')}
 sc.add(b.done());
 const u=new Batch();sd=99;for(let k=0;k<46;k++){const a=rnd()*6.283,R=24+rnd()*50,s=1+rnd()*1.1,g=new T.IcosahedronGeometry(1.5*s,1),t=new T.CylinderGeometry(.12*s,.2*s,2*s,7),x=Math.cos(a)*R,z=Math.sin(a)*R;g.scale(1,1.25,1);g.translate(x,3.2*s,z);t.translate(x,s,z);u.geo(g,k%3?'leaf':'leaf2');u.geo(t,'dark')}
 const d=new T.CircleGeometry(95,64);d.rotateX(-Math.PI/2);d.translate(0,-.13,0);u.geo(d,'grass');uzak.add(u.done())}


/* ---- Manzara: X-Trail ekranındaki Aladağlar, evin çevresinde altı kez aynalanır ---- */
const GOK={gunduz:'#2b78e4',aksam:'#4a3f6b',gece:'#14234a'};let manz='';
const pan=new T.Mesh((()=>{const g=new T.CylinderGeometry(92,92,35.5,100,1,true),u=g.attributes.uv;for(let i=0;i<u.count;i++){const v=(u.getX(i)*10+.35)%2;u.setX(i,v>1?2-v:v)}return g})(),new T.MeshBasicMaterial({side:T.BackSide}));
pan.position.y=12.6;uzak.add(pan);const panT={};
function manzara(k){if(manz===k)return;manz=k;const koy=()=>{if(manz===k&&panT[k]){pan.material.map=panT[k];pan.material.needsUpdate=true;pan.visible=true;ciz()}};if(panT[k])return koy();pan.visible=!!pan.material.map;
 const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);const q=g.createLinearGradient(0,0,0,c.height*.13);q.addColorStop(0,GOK[k]);q.addColorStop(1,GOK[k]+'00');g.fillStyle=q;g.fillRect(0,0,c.width,c.height*.13);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.minFilter=T.LinearFilter;t.generateMipmaps=false;panT[k]=t;koy()};i.src='img/'+k+'.webp'}

/* ---- Işık ---- */
const hemi=new T.HemisphereLight(0xffffff,0x9c9484,.6),sun=new T.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-22,right:22,top:24,bottom:-20,near:1,far:110});sc.add(hemi,sun,sun.target);
const col=(st,h)=>{let i=0;while(i<st.length-2&&h>st[i+1][0])i++;const[a,c]=st[i],[d,e]=st[i+1];return new T.Color(c).lerp(new T.Color(e),Math.min(1,Math.max(0,(h-a)/(d-a))))};
const lamba=new T.PointLight(0xffdcae,0,11,1.6);sc.add(lamba);
const zaman=()=>A.saat<17.5?0:A.saat<20?1:2;
function isik(){const h=A.saat,t=(h-6)/14*Math.PI,el=Math.max(0,Math.sin(t)),nt=Math.min(1,Math.max(0,(h-18.6)/1.6)),gez=mod==='gez',ic=gez&&ben.ic,k=MD[zaman()][0];
 sun.position.set(Math.cos(t)*40,6+el*38,22);sun.color=col([[7,'#ffc58f'],[10,'#fff3e0'],[16,'#fff0da'],[19,'#ff9d5c'],[20,'#8fa6e0'],[21,'#8fa6e0']],h);
 sun.intensity=(1-nt)*(.45+el*.5)+nt*.2;hemi.intensity=ic?.78-nt*.55:.62-nt*.3;lamba.intensity=ic?.26+nt*.7:0;M.lamp.emissiveIntensity=.45+nt*.5;
 if(gez){manzara(k);sc.background=new T.Color(GOK[k])}else sc.background=col([[7,'#f3cfae'],[9.5,'#a9cfe0'],[16.5,'#a9cfe0'],[18.8,'#eda477'],[20.2,'#1d2c47'],[21,'#17233a']],h);
 M.glass.emissive.set('#ffc56b').multiplyScalar(ic?0:nt*.85);M.glass.opacity=ic?.14:.42+nt*.35;ciz()}
const golge=()=>{rn.shadowMap.needsUpdate=true;ciz()};

/* ---- Yürüyüş: engeller, yükseklik ---- */
const ben={x:6.5,z:15.4,y:-BASE,g:-BASE,yaw:0,pit:0,ic:false,oda:null,kat:0},YR=.21;
const dis=[[4.88,11.28,5.1,11.5],[7.9,11.28,8.12,11.5],[-.2,10.2,4.5,10.9],[8.5,10.2,13.2,10.9]];
for(const[x,z,r]of[[-10,8.3,.25],[10.3,-7.8,.25],[-10.2,-8.4,.25],[9.9,8.9,.2],[11.6,3.4,.6],[11.6,.9,.6],[11.6,-1.6,.6]])dis.push([x+W/2-r,z+D/2-r,x+W/2+r,z+D/2+r]);
engel[0].push(...dis);
const katY=y=>Math.min(2,Math.max(0,Math.floor((y+.7)/FH)));
function bos(x,z,y){const l=katY(y);for(const L of A.es?[engel[l],esyaE[l]]:[engel[l]])for(const[a,b,c,d]of L){const dx=x-Math.min(c,Math.max(a,x)),dz=z-Math.min(d,Math.max(b,z));if(dx*dx+dz*dz<YR*YR)return false}return true}
function zemin(x,z,y){let e=null;const q=h=>{if(Math.abs(h-y)<=.5&&(e===null||h>e))e=h};
 if(x>=0&&x<=W&&z>=0&&z<=D){if(x>C0&&x<C1&&z<S1){for(const i of[0,FH])q(i+(z<1.41?1.5:x<6.5?1.5*(S1-z)/2.24:1.5+1.5*(z-1.41)/2.24))}else for(let i=0;i<3;i++)q(i*FH)}
 else{if(x>4.85+YR&&x<8.15-YR&&z>D&&z<D+1.5-YR){q(FH);q(2*FH)}
  if(x>4.8&&x<8.2&&z>=D&&z<=D+1.55)q(0);if(x>.6&&x<4.9&&z>=-3.6&&z<0)q(-.1);
  if(x>-5.8&&x<W+5.8&&z>-6.3&&z<D+6.3)q(-BASE)}return e}
function git(dx,dz){const n=Math.ceil(Math.hypot(dx,dz)/.06)||1;for(let i=0;i<n;i++)for(const[a,b]of[[dx/n,0],[0,dz/n]]){const x=ben.x+a,z=ben.z+b,h=zemin(x,z,ben.g);if(h===null||(!bos(x,z,h)&&bos(ben.x,ben.z,ben.g)))continue;ben.x=x;ben.z=z;ben.g=h}}
const icinde=(r,x,z,p=0)=>x>r[1]-p&&x<r[3]+p&&z>r[2]-p&&z<r[4]+p;
function nerede(){const l=katY(ben.g),f=floors[l],ev=ben.x>=0&&ben.x<=W&&ben.z>=0&&ben.z<=D;ben.kat=l;let o=ev?f.rooms.find(r=>icinde(r,ben.x,ben.z))||(ben.oda&&ben.kat===ben.odaKat&&f.rooms.includes(ben.oda)?ben.oda:f.rooms.find(r=>icinde(r,ben.x,ben.z,.4))):ben.g>1?'Balkon':ben.g>-.2?(ben.z>0?'Giriş':'Teras'):'Bahçe';
 if(ev!==ben.ic){ben.ic=ev;isik()}
 if(o!==ben.oda||l!==ben.odaKat){ben.oda=o;ben.odaKat=l;plan();const s=typeof o==='string';$('ad').textContent=s?o:uzunAd(o[0]);$('alt').textContent=s?(o==='Balkon'?f.ad:'Dışarısı'):f.ad+', '+num(area(o))+' m²'}}
// kapıdan girilip ulaşılabilen boş noktalar; odaya ışınlanınca buradan seçilir
const ulas=[];function ulasilan(l){if(ulas[l+(A.es?0:3)])return ulas[l+(A.es?0:3)];const s=.12,y=l*FH,g=new Map(),q=[[54,55]],an=(a,b)=>a*1000+b;g.set(an(54,55),q[0]);for(let i=0;i<q.length;i++){const[a,b]=q[i];for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const e=a+c,f=b+d,k=an(e,f),x=e*s,z=f*s;if(g.has(k)||x<.3||x>W-.3||z<.3||z>D-.3||(x>C0&&x<C1&&z<S1)||!bos(x,z,y))continue;g.set(k,[e,f]);q.push([e,f])}}return ulas[l+(A.es?0:3)]=q.map(p=>[p[0]*s,p[1]*s])}
function gitOda(l,r){let x=6,z=S1+.35,cx=6.9,cz=D;if(r[5]){cx=(r[1]+r[3])/2;cz=(r[2]+r[4])/2;let e=-1;for(const p of ulasilan(l))if(icinde(r,p[0],p[1],-.25)){const d=Math.hypot(p[0]-cx,p[1]-cz);if(d>e){e=d;[x,z]=p}}if(e<0)return}else{cx=l<2?5.9:6.5;cz=0}
 Object.assign(ben,{x,z,g:l*FH,y:l*FH,yaw:Math.atan2(-(cx-x),-(cz-z)),pit:r[5]==='wet'?-.38:-.12,oda:null});soyle('');if(mod==='gez'){nerede();isik()}else gez()}

/* ---- Çizim ---- */
let mod='ilk',mode='dis',labels=[],anim=0,kirli=true;
let not=0;const ciz=()=>{kirli=true},V=(x,y,z)=>new T.Vector3(x,y,z);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const tus=new Set(),kol={x:0,y:0,id:null},still=matchMedia('(prefers-reduced-motion:reduce)');let once=0;
function kapiAdim(dt){let h=false;for(const k of kapilar){const u=Math.hypot(ben.x-k.x,ben.z-k.z),yk=mod==='gez'&&katY(ben.g)===k.kt&&u<(k.a>.01?1.9:1.45),lz=k.ax==='x'?ben.z-k.f:k.f-ben.x;if(yk&&k.a<.01)k.yon=lz>0?1:-1;const e=Math.min(1,Math.max(0,k.a+(yk?1:-1)*dt*2.4));if(e===k.a)continue;h=true;k.a=e;const s=e*e*(3-2*e);if(k.cam)k.ic.position.x=-s*(k.w-.06);else k.ic.rotation.y=k.yon*s*1.5;if(e===0||e===1)golge();ciz()}return h}
function adim(n){requestAnimationFrame(adim);const dt=Math.min(.05,(n-once)/1000||0);once=n;
 if(mod==='gez'&&$('od').hidden&&$('ay').hidden){
  const t=k=>tus.has(k)?1:0;let f=t('KeyW')+t('ArrowUp')-t('KeyS')-t('ArrowDown')-kol.y,s=t('KeyD')-t('KeyA')+kol.x,d=t('ArrowLeft')-t('ArrowRight');const u=Math.hypot(f,s);if(u>1){f/=u;s/=u}
  if(d){ben.yaw+=d*dt*1.9;ciz()}
  if(u>.05){const v=HZ[A.hz][1]*dt,S=Math.sin(ben.yaw),C=Math.cos(ben.yaw);git((-S*f+C*s)*v,(-C*f-S*s)*v);nerede();ciz()}
  if(Math.abs(ben.g-ben.y)>.001){ben.y+=(ben.g-ben.y)*Math.min(1,dt*11);ciz()}}
 kapiAdim(dt);
 if(!kirli)return;kirli=false;
 if(mod==='gez'){cam.position.set(ben.x-W/2,BASE+ben.y+1.62,ben.z-D/2);cam.rotation.set(ben.pit,ben.yaw,0);const o=Array.isArray(ben.oda)&&ben.oda[5]?ben.oda:null;lamba.position.set((o?(o[1]+o[3])/2:ben.x)-W/2,BASE+ben.kat*FH+2.35,(o?(o[2]+o[4])/2:ben.z)-D/2);im()}
 rn.render(sc,cam);etiket()}
function etiket(){const w=box.clientWidth,h=box.clientHeight,v=V(0,0,0);for(const[s,p]of labels){v.copy(p).project(cam);const hw=s.offsetWidth/2;let x=(v.x+1)/2*w,off=v.z>1||x<-20||x>w+20;x=Math.min(w-hw-4,Math.max(hw+4,x));s.style.visibility=off?'hidden':'';s.style.transform=`translate(${x}px,${(1-v.y)/2*h}px) translate(-50%,-50%)`}}

/* ---- Küçük plan ---- */
let imlec=null;function plan(){const f=floors[ben.kat];$('plan').innerHTML=`<svg viewBox="-.8 -.8 14.6 11.6" aria-hidden="true"><rect width="13" height="10" fill="#d5e3e6"/>${f.rooms.map(r=>`<rect x="${r[1]}" y="${r[2]}" width="${r[3]-r[1]}" height="${r[4]-r[2]}" fill="${r===ben.oda?'#ff8a66':'#1d4a56'}"/>`).join('')}<g id="im2"><path d="M0-1.7L1.05 1.05 0 .5-1.05 1.05z" fill="#fff" stroke="#0d2a33" stroke-width=".3"/></g></svg>`;imlec=$('im2')}
const im=()=>{if(!imlec)plan();const c=(v,a,b)=>Math.min(b,Math.max(a,v));imlec.setAttribute('transform',`translate(${c(ben.x,-.2,13.2).toFixed(2)} ${c(ben.z,-.2,10.2).toFixed(2)}) rotate(${(-ben.yaw*180/Math.PI).toFixed(1)})`)};

/* ---- Maket ---- */
const modes=[['dis','Dış'],...floors.map((f,i)=>[i,f.kisa]),['ayri','Ayrık']],kat=$('kat').firstElementChild;
for(const[k,n]of modes){const b=el('button','',n);b.type='button';b.onclick=()=>set(k);b.dataset.k=k;kat.append(b)}
function fly(p,t,now){cancelAnimationFrame(anim);const p0=cam.position.clone(),t0=ctl.target.clone();if(now||still.matches){cam.position.copy(p);ctl.target.copy(t);ctl.update();return ciz()}
 const s=performance.now(),step=n=>{let k=Math.min(1,Math.max(0,(n-s)/650));k=k<.5?4*k**3:1-(2-2*k)**3/2;cam.position.lerpVectors(p0,p,k);ctl.target.lerpVectors(t0,t,k);ctl.update();ciz();if(k<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)}
const gap=i=>mode==='ayri'?i*(FH+2.2):i*FH;
function fit(dir,c,hx,hy,hz,now){const d=dir.clone().normalize(),v=Math.tan(cam.fov*Math.PI/360),rt=V(0,1,0).cross(d).normalize(),up=d.clone().cross(rt);let k=0;
 for(const a of[-1,1])for(const b of[-1,1])for(const e of[-1,1]){const p=V(a*hx,b*hy,e*hz);k=Math.max(k,p.dot(d)+Math.abs(p.dot(rt))/(v*cam.aspect),p.dot(d)+Math.abs(p.dot(up))/(v*.74))}
 fly(c.clone().addScaledVector(d,k*1.04).addScaledVector(up,k*v*.07),c.clone().addScaledVector(up,k*v*.07),now)}
function view(now){if(mode==='dis')return fit(V(.62,.38,1),V(0,mod==='ilk'?1.5:4.6,.6),9,6,7.6,now);if(mode==='ayri')return fit(V(.55,.62,1),V(0,8.4,0),7.6,8.6,6.4,now);fit(V(.12,1.5,.7),V(0,BASE+gap(mode)+.2,.35),W/2+.7,.9,D/2+1.3,now)}
function set(k,now){mode=k;for(const b of kat.children)b.setAttribute('aria-pressed',b.dataset.k===String(k));
 lv.forEach((o,i)=>{const cut=k==='ayri'||k===i;o.g.visible=typeof k!=='number'||i<=k;o.full.visible=!cut;o.cut.visible=cut;if(o.st2)o.st2.visible=k!==i;o.g.position.y=gap(i);o.furn.visible=A.es&&(mod==='gez'||(k!=='dis'&&(typeof k!=='number'||k===i)))});
 roof.visible=typeof k!=='number';roof.position.y=k==='ayri'?gap(2)+FH+1.6:3*FH;uzak.visible=mod==='gez';
 mk();golge();if(mod==='gez')return;view(now);
 const f=floors[k];$('ad').textContent=f?f.ad:k==='ayri'?'Ayrık katlar':'Evin dışı';$('alt').textContent=f?'Net '+num(f.rooms.reduce((s,r)=>s+area(r),0))+' m², girmek için odaya dokun':'3 kat, toplam 390 m²'}
function mk(){const lab=$('lab');lab.textContent='';labels=[];if(mod!=='maket')return;const add=(p,a,b,c,fn)=>{const s=el(fn?'button':'span',c,a);if(b)s.append(el('b','',b));if(fn)s.onclick=fn;lab.append(s);labels.push([s,V(...p)])};
 if(typeof mode==='number'){const l=mode,y=BASE+gap(l)+.5;for(const r of floors[l].rooms)add([(r[1]+r[3])/2-W/2,y,(r[2]+r[4])/2-D/2],r[0],num(area(r))+' m²','',()=>gitOda(l,r));add([0,y,-D/2-.7],'13,00 m','','dim');add([-W/2-.75,y,-.05],'10,00 m','','dim')}
 if(mode==='ayri')floors.forEach((f,i)=>add([-W/2,BASE+gap(i)+1.6,D/2],f.ad,'130 m²','',()=>set(i)))}

/* ---- Kip değiştirme ---- */
const IK={oda:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',maket:'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',gir:'M13 4h6v16h-6M4 12h10M10 8l4 4-4 4',gunduz:'M12 8a4 4 0 1 0 .01 0zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19',aksam:'M7 16a5 5 0 0 1 10 0M3 16h18M7 20h10M12 5v3M4.500 9l2 1.500M19.500 9l-2 1.500',gece:'M20 14A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10z',ayar:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500a2.500 2.500 0 1 0 .01 0zM9 14.500a2.500 2.500 0 1 0 .01 0z'};
function karo(){const m=MD[zaman()],g=mod==='gez';$('kr').textContent='';for(const[k,ad,fn]of[['oda','Odalar',()=>ac('od')],g?['maket','Maket',maket]:['gir','Eve gir',kapidan],[m[0],m[1],()=>{A.saat=MD[(zaman()+1)%3][2];ayarla()}],['ayar','Ayarlar',()=>ac('ay')]]){const b=el('button');b.type='button';b.innerHTML=`<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[k]}"/></svg></i>`;b.append(el('span','',ad));b.onclick=fn;$('kr').append(b)}}
function kip(m){mod=m;$('hud').hidden=m==='ilk';$('ilk').hidden=m!=='ilk';$('kol').hidden=$('plan').hidden=m!=='gez';$('kat').hidden=m!=='maket';ctl.enabled=m!=='gez';if(m!=='gez')soyle('');karo();boy()}
function gez(){cancelAnimationFrame(anim);kip('gez');ben.oda=null;set('dis');nerede();isik()}
function soyle(t){clearTimeout(not);$('not').textContent=t;$('not').hidden=!t;if(t)not=setTimeout(()=>$('not').hidden=true,7000)}
function kapidan(){Object.assign(ben,{x:6.5,z:15.4,g:-BASE,y:-BASE,yaw:0,pit:.02});gez();soyle(matchMedia('(pointer:coarse)').matches?'Çubukla yürü, ekranı kaydırıp etrafa bak. Kapılar yaklaşınca açılır.':'W A S D ile yürü, fareyle sürükleyip etrafa bak. Kapılar yaklaşınca açılır.')}
function maket(){kip('maket');for(const k of kapilar){k.a=0;k.ic.position.x=0;k.ic.rotation.y=0}cam.rotation.set(0,0,0);set(ben.ic?ben.kat:'dis',true);isik()}
$('plan').onclick=()=>ac('od');
let odak=null;function ac(i){odak=document.activeElement;$(i).hidden=false;tus.clear();$(i).querySelector('.kp').focus()}
const kapat=()=>{$('od').hidden=$('ay').hidden=true;odak?.isConnected&&odak.focus()};for(const b of document.querySelectorAll('.kp'))b.onclick=kapat;

/* ---- Ayarlar ---- */
const sec=(id,L,ne,fn,renk)=>{$(id).textContent='';L.forEach((q,i)=>{const b=el('button','',renk?null:q[0]);b.type='button';if(renk){b.style.background=q[1];b.setAttribute('aria-label',q[0])}b.setAttribute('aria-pressed',ne(i));b.onclick=()=>{fn(i);ayarla();$(id).children[i].focus()};$(id).append(b)})};
function ayarla(ilk){document.documentElement.style.setProperty('--vr',AK[A.ak][1]);M.skin.color.set(CR[A.cr][1]).convertSRGBToLinear();
 $('saat').value=A.saat;const H=Math.floor(A.saat);$('so').textContent=String(H).padStart(2,'0')+'.'+String(Math.round((A.saat-H)*60)).padStart(2,'0');
 sec('md',MD.map(m=>[m[1]]),i=>zaman()===i,i=>A.saat=MD[i][2]);sec('hz',HZ,i=>A.hz===i,i=>A.hz=i);sec('es',[['Eşyalı'],['Boş']],i=>A.es===!i,i=>{A.es=!i;set(mode,true)});sec('cr',CR,i=>A.cr===i,i=>A.cr=i,1);sec('ak',AK,i=>A.ak===i,i=>A.ak=i,1);
 karo();isik();golge();if(!ilk)sakla()}
$('saat').oninput=e=>{A.saat=+e.target.value;ayarla()};
floors.forEach((f,l)=>{const s=el('section'),d=el('div','ls');s.append(el('h2','',f.ad),d);for(const r of f.rooms){const b=el('button','',uzunAd(r[0]));b.type='button';b.append(el('span','',num(area(r))+' m²'));b.onclick=()=>{kapat();gitOda(l,r)};d.append(b)}$('ol').append(s)});
if(matchMedia('(display-mode:standalone)').matches||navigator.standalone)$('ekle').hidden=true;

/* ---- Girdi ---- */
let bak=null;cv.addEventListener('pointerdown',e=>{if(mod!=='gez'||bak)return;bak=[e.pointerId,e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!bak||bak[0]!==e.pointerId)return;const k=e.pointerType==='touch'?.0052:.0038;ben.yaw+=(e.clientX-bak[1])*k;ben.pit=Math.min(1.2,Math.max(-1.2,ben.pit+(e.clientY-bak[2])*k));bak[1]=e.clientX;bak[2]=e.clientY;ciz()});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(bak&&bak[0]===e.pointerId)bak=null});
const kl=$('kol'),kt_=e=>{const r=kl.getBoundingClientRect(),m=r.width/2-18;let x=(e.clientX-r.left-r.width/2)/m,y=(e.clientY-r.top-r.height/2)/m;const u=Math.hypot(x,y);if(u>1){x/=u;y/=u}kol.x=x;kol.y=y;kl.firstElementChild.style.transform=`translate(${x*m}px,${y*m}px)`},bir=()=>{kol.id=null;kol.x=kol.y=0;kl.firstElementChild.style.transform=''};
kl.addEventListener('pointerdown',e=>{kol.id=e.pointerId;kl.setPointerCapture(e.pointerId);kt_(e)});kl.addEventListener('pointermove',e=>{if(kol.id===e.pointerId)kt_(e)});for(const n of['pointerup','pointercancel'])kl.addEventListener(n,bir);
addEventListener('keydown',e=>{if(e.key==='Escape')return kapat();if(mod!=='gez'||e.ctrlKey||e.metaKey||e.altKey||!$('od').hidden||!$('ay').hidden)return;if(/^(Arrow|Key[WASD]$)/.test(e.code)){tus.add(e.code);e.preventDefault()}});
addEventListener('keyup',e=>tus.delete(e.code));addEventListener('blur',()=>{tus.clear();bir();bak=null});
ctl.addEventListener('change',ciz);ctl.addEventListener('start',()=>cancelAnimationFrame(anim));

function boy(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;const g=mod==='gez';rn.setSize(w,h);cam.aspect=w/h;cam.fov=g?(w<h?76:62):35;cam.near=g?.06:.5;cam.updateProjectionMatrix();ciz()}
const ro=new ResizeObserver(()=>{boy();if(mod!=='gez')view(true)});ro.observe(box);
kip('ilk');set('dis',true);ayarla(true);requestAnimationFrame(adim);
$('i1').textContent='Eve gir';$('i1').disabled=$('i2').disabled=false;$('i1').onclick=kapidan;$('i2').onclick=()=>{kip('maket');set('dis')};
window.EV={P:ben,floors,gitOda,ulasilan,icinde}; // deneme için
}
if('serviceWorker'in navigator&&location.protocol==='https:'&&self===top&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
