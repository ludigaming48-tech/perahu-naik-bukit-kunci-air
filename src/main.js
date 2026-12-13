// "Perahu Naik Bukit" — kunci air. Stickman 2,5D berartikulasi di dunia 3D,
// set kanal bertingkat baru (bukan set lebah). Timeline captions.json nyata.
import * as THREE from "three";
const W=1080,H=1920;
const data=await (await fetch("/public/captions.json")).json();
const DURATION=data.duration;
const renderer=new THREE.WebGLRenderer({antialias: true,preserveDrawingBuffer:true});
renderer.setSize(W,H); renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate=true;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.22;
renderer.outputColorSpace=THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene=new THREE.Scene(); scene.fog=new THREE.Fog(0xc7dbe4,48,150);
const camera=new THREE.PerspectiveCamera(46,W/H,.1,400);
scene.add(new THREE.HemisphereLight(0xd6eaff,0x9c8a66,.95));
const sun=new THREE.DirectionalLight(0xfff0d2,2.7); sun.position.set(-18,28,18);
sun.castShadow=true; sun.shadow.mapSize.set(1536,1536);
Object.assign(sun.shadow.camera,{left:-28,right:28,top:28,bottom:-20,near:2,far:90});
sun.shadow.bias=-.0004; sun.shadow.normalBias=.05; scene.add(sun,sun.target);
const cnv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const tex=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy = 4;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
let seed=137; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const lerp=(a,b,p)=>a+(b-a)*p, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=p=>{p=clamp(p,0,1);return p*p*(3-2*p)}, S=(p,a,b)=>ease((p-a)/(b-a));
const V=(x,y,z)=>new THREE.Vector3(x,y,z), A3=a=>V(a[0],a[1],a[2]);

function canvasTex(w,h,fn,rx=1,ry=1){const c=cnv(w,h);fn(c.getContext("2d"),w,h);const t=tex(c);t.repeat.set(rx,ry);return t}
const stoneT=canvasTex(512,512,(x)=>{x.fillStyle="#d8c39a";x.fillRect(0,0,512,512);
 for(let r=0;r<6;r++)for(let i=-1;i<4;i++){const px=i*150+(r%2)*72,py=r*86;
  x.fillStyle=["#e0cda6","#d3ba90","#e6d3ae","#cdb287"][(r+i+8)%4];x.fillRect(px+4,py+4,142,78);
  x.fillStyle="rgba(255,244,214,.35)";x.fillRect(px+4,py+4,142,7);
  x.fillStyle="rgba(110,88,58,.18)";x.fillRect(px+4,py+74,142,8);
  for(let k=0;k<22;k++){x.fillStyle=`rgba(120,96,64,${.05+rnd()*.08})`;x.beginPath();x.ellipse(px+rnd()*145,py+rnd()*82,2+rnd()*8,1+rnd()*3,0,0,7);x.fill()}}
 x.strokeStyle="rgba(112,90,62,.55)";x.lineWidth=5;
 for(let r=0;r<=6;r++){x.beginPath();x.moveTo(0,r*86);x.lineTo(512,r*86);x.stroke()}},3,1.4);
const woodT=canvasTex(512,512,(x)=>{x.fillStyle="#6d4a2d";x.fillRect(0,0,512,512);
 for(let i=0;i<7;i++){x.fillStyle=["#775233","#68452a","#7d5836","#5f3f27"][i%4];x.fillRect(i*74+3,0,68,512);
  for(let k=0;k<34;k++){x.strokeStyle=`rgba(43,27,16,${.12+rnd()*.2})`;x.lineWidth=1+rnd()*2;x.beginPath();
   const px=i*74+8+rnd()*58;x.moveTo(px,0);x.bezierCurveTo(px+7,150,px-7,330,px+3,512);x.stroke()}
  x.fillStyle="rgba(30,19,11,.8)";x.fillRect(i*74,0,5,512)}},1.4,1.4);
const grassT=canvasTex(512,512,(x)=>{x.fillStyle="#6f9a4e";x.fillRect(0,0,512,512);
 for(let i=0;i<2600;i++){x.strokeStyle=`rgba(${50+rnd()*70|0},${110+rnd()*70|0},55,.5)`;x.lineWidth=2;
  const px=rnd()*512,py=rnd()*512;x.beginPath();x.moveTo(px,py);x.lineTo(px+rnd()*8-4,py-5-rnd()*9);x.stroke()}
 for(let i=0;i<35;i++){x.fillStyle=i%2?"#f2d06b":"#f4ead0";x.beginPath();x.arc(rnd()*512,rnd()*512,3,0,7);x.fill()}},7,7);
const pathT=canvasTex(512,256,(x)=>{x.fillStyle="#c9b18a";x.fillRect(0,0,512,256);
 for(let i=0;i<900;i++){x.fillStyle=`rgba(120,96,66,${.08+rnd()*.18})`;x.beginPath();x.ellipse(rnd()*512,rnd()*256,2+rnd()*7,1+rnd()*3,rnd(),0,7);x.fill()}},8,2);
const waterT=canvasTex(512,256,(x)=>{const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,"#2e93c4");g.addColorStop(1,"#176b9d");
 x.fillStyle=g;x.fillRect(0,0,512,256);
 for(let i=0;i<95;i++){x.strokeStyle=`rgba(210,242,255,${.18+rnd()*.5})`;x.lineWidth=2+rnd()*3;x.beginPath();
  const y=rnd()*256,px=rnd()*480,l=18+rnd()*70;x.moveTo(px,y);x.bezierCurveTo(px+l*.3,y-5,px+l*.7,y+5,px+l,y);x.stroke()}},3,1);
const roofT=canvasTex(256,256,(x)=>{x.fillStyle="#a44a35";x.fillRect(0,0,256,256);
 for(let r=0;r<8;r++)for(let i=0;i<8;i++){x.fillStyle=(r+i)%2?"#b2543c":"#97422f";x.beginPath();x.arc(i*32+16,r*32+30,17,Math.PI,0);x.fill()}},3,2);
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.92,metalness:0,...o});
const M={stone:mat(0xffffff,{map:stoneT}),wood:mat(0xffffff,{map:woodT}),darkWood:mat(0x54371f),
 grass:mat(0xffffff,{map:grassT}),path:mat(0xffffff,{map:pathT}),red:mat(0xb93428),iron:mat(0x37414a,{roughness:.55,metalness:.35}),
 cream:mat(0xf0dfba),white:mat(0xf7f1e2),leaf:mat(0x4e7d3c),leaf2:mat(0x67914a),trunk:mat(0x65452c)};
function box(parent,sx,sy,sz,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);
 o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function cyl(parent,r1,r2,h,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,seg=14){const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),m);
 o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function sph(parent,r,m,x=0,y=0,z=0,sx=1,sy=1,sz=1){const o=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),m);
 o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function setCyl(o,a,b){const d=b.clone().sub(a),l=Math.max(.001,d.length());o.position.copy(a).addScaledVector(d,.5);
 o.scale.set(1,l,1);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
function sky(stops){const c=cnv(16,512),x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,512);
 stops.forEach(([p,col])=>g.addColorStop(p,col));x.fillStyle=g;x.fillRect(0,0,16,512);
 const o=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:tex(c),side:THREE.BackSide,fog:false}));
 o.position.y=5;scene.add(o);return o}
const skyDay=sky([[0,"#2d76bd"],[.42,"#5ea2d8"],[.68,"#a8d0e8"],[.86,"#e4e3c8"],[1,"#ead9b4"]]);
const skySet=sky([[0,"#354a7d"],[.38,"#8a6a92"],[.62,"#d97c5f"],[.8,"#f6ad67"],[1,"#f3d09a"]]); skySet.visible=false;
// awan lukisan
const cloudT=canvasTex(256,128,(x)=>{x.clearRect(0,0,256,128);
 for(const [px,py,r] of [[55,82,38],[105,62,48],[160,68,44],[205,86,32],[128,88,52]]){
  const g=x.createRadialGradient(px,py-10,4,px,py,r);g.addColorStop(0,"rgba(255,255,255,.98)");g.addColorStop(.72,"rgba(244,248,250,.9)");g.addColorStop(1,"rgba(230,238,244,0)");
  x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}});
const clouds=[];
for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudT,transparent:true,depthWrite:false,fog:false}));
 s.position.set(-48+i*12+rnd()*5,17+rnd()*10,-55-rnd()*18);s.scale.set(17+rnd()*10,6+rnd()*3,1);scene.add(s);clouds.push(s)}
// ---------- dunia: bukit, kanal bawah/atas, ruang kunci ----------
const world=new THREE.Group();scene.add(world);
// bukit jauh 3 lapis, bidang besar
for(const [x,y,z,r,c] of [[-38,-2,-52,24,0x7d9b78],[2,-1,-58,30,0x6d8f70],[42,2,-52,27,0x5f8264],[-22,-3,-38,17,0x6c945f],[27,0,-38,19,0x5d8756]])
 sph(world,r,mat(c),x,y,z,1.35,.48,.55).castShadow=false;
// tanah bertingkat: padang bawah kiri, bukit atas kanan, bank belakang kunci
box(world,34,1.4,16,M.grass,-20,.35,-11.5);              // meadow bawah (top 1.05)
box(world,36,4.4,16,M.grass,23,1.75,-11.5);              // bukit atas (top 3.95)
box(world,19.5,5.6,7.5,M.stone,0,1.8,-6.4);box(world,19.5,.25,7.5,M.grass,0,4.68,-6.4);
{const g=new THREE.Mesh(new THREE.PlaneGeometry(160,80),M.grass);g.rotation.x=-Math.PI/2;g.position.set(0,-2.02,6);g.receiveShadow=true;world.add(g)}              // bank kunci belakang top 4.6
box(world,19.9,.22,3.4,M.path,0,4.68,-4.1);            // towpath atas dinding
box(world,20,.18,2.6,M.path,-15,1.12,-4.2);
box(world,20,.18,2.6,M.path,15,4.02,-4.2);
// lereng rumput menyambung tingkat (bidang miring besar)
box(world,10,.5,9,M.grass,-9,2.2,-12,0,0,.38);
box(world,9,.5,9,M.grass,9.5,3.4,-12.5,0,0,.16);
// dinding belakang kunci + coping + menara gerbang batu
box(world,13.2,5.8,1.1,M.stone,0,1.75,-2.75);
box(world,13.6,.38,1.5,M.cream,0,4.78,-2.75);
for(const gx of[-6.35,6.35]){box(world,1.25,6.6,1.7,M.stone,gx,2.05,-2.7);box(world,1.6,.42,2.0,M.cream,gx,5.5,-2.7);
 box(world,1.25,6.6,1.5,M.stone,gx,2.05,2.75);box(world,1.6,.42,1.85,M.cream,gx,5.5,2.75)}
// dinding depan cutaway rendah: rim batu + rumput depan (air terbaca)
box(world,13.2,1.0,.9,M.stone,0,-.85,2.8); box(world,13.6,.3,1.2,M.cream,0,-.25,2.8);
box(world,56,.7,6,M.grass,0,-2.35,9.0);
// tepi kanal bawah/atas
for(const [x,y] of [[-15,.55],[15,3.25]]){box(world,18,1.5,.9,M.stone,x,y-.35,-2.75);box(world,18,.28,1.2,M.cream,x,y+.48,-2.75);
 box(world,18,.8,.8,M.stone,x,y-1.05,2.8)}
// papan tanda tinggi di dinding (tanpa angka karangan)
const gauge=new THREE.Group();gauge.position.set(3.65,0,-2.12);world.add(gauge);
box(gauge,.62,3.9,.1,M.white,0,1.65,0);
for(let i=0;i<9;i++)box(gauge,i%2?.34:.52,.09,.06,i%2?M.iron:M.red,0,.05+i*.4,.08);
// saluran/culvert lengkung di dinding belakang
const culvert=new THREE.Group();culvert.position.set(4.95,.55,-2.14);world.add(culvert);
const hole=new THREE.Mesh(new THREE.CircleGeometry(.72,24,0,Math.PI),mat(0x17242c));hole.position.y=.1;culvert.add(hole);
box(culvert,1.44,.75,.06,mat(0x17242c),0,-.25,0);
const arch=new THREE.Mesh(new THREE.TorusGeometry(.8,.14,8,20,Math.PI),M.cream);arch.position.set(0,.1,.06);arch.castShadow=true;culvert.add(arch);
for(const sx of[-.82,.82])box(culvert,.24,1.0,.16,M.cream,sx,-.25,.05);
// rumah penjaga kecil + pohon + semak + pagar (berisi, bukan kota)
function tree(x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);world.add(g);
 cyl(g,.13,.2,1.7,M.trunk,0,.8,0,0,0,.06);
 sph(g,1.15,M.leaf,0,2.25,0,1.1,.95,.8);sph(g,.85,M.leaf2,-.75,1.8,.15);sph(g,.8,M.leaf2,.78,1.9,-.1);
 sph(g,.62,mat(0x7aa356),.15,2.9,.2);return g}
tree(-12.5,1.05,-7.5,1.25);tree(-17,1.05,-5.5,.95);tree(12.8,3.95,-8.5,1.2);tree(18,3.95,-6,1);
tree(-8.6,4.6,-8.6,.9);tree(-2.5,4.6,-9.5,1.05);tree(2.8,4.6,-10.5,.85);tree(-13,1.05,-11,1.2);tree(20.5,3.95,-10,1.35);tree(-21,1.05,-9,1.3);
const house=new THREE.Group();house.position.set(10.6,3.95,-7.6);house.rotation.y=-.12;world.add(house);
box(house,3.4,2.4,2.4,M.cream,0,1.2,0);
const roof=box(house,4.0,.22,1.9,mat(0xffffff,{map:roofT}),0,2.95,.72,.62,0,0);
box(house,4.0,.22,1.9,mat(0xffffff,{map:roofT}),0,2.95,-.72,-.62,0,0);
box(house,.75,1.55,.1,M.red,-.8,.78,1.24);box(house,.8,.8,.1,mat(0x2c4a5c),.8,1.45,1.24);
box(house,.9,.1,.14,M.white,.8,1.9,1.26);box(house,.45,1.1,.45,M.stone,1.25,3.25,-.4);
for(let i=0;i<12;i++){const x=-19+i*1.35;if(x>-8)continue;cyl(world,.05,.05,.85,M.darkWood,x,1.5,-5.6)}
box(world,11,.09,.09,M.darkWood,-14,1.82,-5.6,0,0,0);
// bollard + tali + tong/karung tepi
for(const [x,y,z] of [[-7.4,4.6,-3.2],[7.2,4.6,-3.1],[-10,1.1,-3.4],[11,4,-3.4]]){
 cyl(world,.16,.2,.62,M.iron,x,y+.3,z);sph(world,.2,M.iron,x,y+.62,z,1,.65,1)}
for(let i=0;i<3;i++)cyl(world,.34,.3,.75,M.wood,-8.3+i*.75,4.98,-5.2);
// ---------- air ----------
function waterMesh(w,d,op=1){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),
 new THREE.MeshStandardMaterial({map:waterT,roughness:.25,transparent:op<1,opacity:op,side:THREE.DoubleSide}));
 m.rotation.x=-Math.PI/2;m.receiveShadow=true;world.add(m);return m}
const waterLow=waterMesh(19,5.2);waterLow.position.set(-15.5,.3,0);
const waterUp=waterMesh(19,5.2);waterUp.position.set(15.5,3.0,0);
const waterLock=waterMesh(12.4,5.0);waterLock.position.set(0,.3,0);
const waterFront=new THREE.Mesh(new THREE.PlaneGeometry(12.4,1),
 new THREE.MeshStandardMaterial({color:0xc4e6f4,map:waterT,transparent:true,opacity:.82,roughness:.3,side:THREE.DoubleSide}));
waterFront.position.set(0,0,2.42);world.add(waterFront);
const waterLine=box(world,12.4,.09,.08,mat(0xd9f2ff),0,.3,2.48);
// buih/pusaran/aliran
const foam=[];
for(let i=0;i<26;i++){const o=sph(world,.07+rnd()*.09,mat(0xeaf7ff,{roughness:.4}),0,-9,0,1.4,.45,1);o.castShadow=false;foam.push(o)}
const rings=[];
for(let i=0;i<5;i++){const o=new THREE.Mesh(new THREE.TorusGeometry(.5,.045,6,28),
 new THREE.MeshBasicMaterial({color:0xe4f5ff,transparent:true,opacity:.8}));
 o.rotation.x=Math.PI/2;world.add(o);rings.push(o)}
const stream=[];
for(let i=0;i<34;i++){const o=sph(world,.05+rnd()*.06,mat(i%3?0x7fc4e8:0xeaf7ff),0,-9,0,1,1.8,1);o.castShadow=false;stream.push(o)}
// ---------- pintu raksasa + balok ----------
function gate(gx,dir){ // dir -1 pintu bawah (kiri), +1 atas
 const doors=[];
 for(const side of[-1,1]){ // pivot di dinding belakang/depan
  const p=new THREE.Group();p.position.set(gx,0,side*2.45);world.add(p);
  const d=box(p,.28,4.9,2.55,M.wood,0,1.85,-side*1.27);
  for(const y of[.05,1.55,3.05,4.15])box(p,.38,.34,2.55,M.darkWood,dir*.05,y,-side*1.27);
  box(p,.4,.3,2.7,M.darkWood,dir*.08,2.1,-side*1.27,side*.72,0,0); // diagonal brace
  for(const y of[.05,3.05,4.15])box(p,.44,.13,2.5,M.iron,dir*.1,y,-side*1.27);
  cyl(p,.11,.11,5.2,M.iron,0,1.9,0);
  doors.push({p,side});
 }
 // balok panjang dari pivot belakang, digerakkan sebagai silinder dunia
 const beam=cyl(world,.11,.14,1,M.darkWood,0,-9,0,0,0,0,12);
 const beamEnd=sph(world,.15,M.red,0,-9,0);
 const brace=cyl(world,.035,.035,1,M.iron,0,-9,0);
 return {gx,dir,doors,beam,beamEnd,brace,open:0,end:V(0,0,0),pivot:V(gx,4.72,-2.45)};
}
const gateLow=gate(-6.1,-1), gateUp=gate(6.1,1);
function setGate(g,open){
 g.open=open;
 for(const {p,side} of g.doors) p.rotation.y = g.dir*side*open*1.32;
 // balok: tertutup menunjuk keluar kanal, terbuka berayun ke towpath belakang
 const closed=V(g.dir,0,-.16).normalize(), opened=V(g.dir*.18,0,-1).normalize();
 const d=closed.lerp(opened,ease(open)).normalize();
 g.end=g.pivot.clone().addScaledVector(d,3.35); g.end.y=5.72;
 const a=g.pivot.clone(); a.y=5.72;
 setCyl(g.beam,a,g.end); g.beamEnd.position.copy(g.end);
 setCyl(g.brace,V(g.gx,3.4,-2.45),a.clone().lerp(g.end,.72));
 g.beamDir=d;
}
// ---------- roda katup atas + katup merah + tuas bawah ----------
const wheelC=V(4.55,6.05,-3.55);
const wheelBase=new THREE.Group();world.add(wheelBase);
for(const dx of[-.85,.85])box(wheelBase,.2,1.7,.24,M.darkWood,wheelC.x+dx,5.35,wheelC.z,0,0,dx*.18);
box(wheelBase,2.1,.22,.5,M.stone,wheelC.x,4.72,wheelC.z);
const wheel=new THREE.Group();wheel.position.copy(wheelC);world.add(wheel);
const rim=new THREE.Mesh(new THREE.TorusGeometry(1.18,.1,10,36),M.darkWood);rim.castShadow=true;wheel.add(rim);
const rim2=new THREE.Mesh(new THREE.TorusGeometry(.72,.055,8,28),M.iron);wheel.add(rim2);
for(let i=0;i<8;i++){const a=i*Math.PI/4;const s=cyl(wheel,.055,.055,2.3,M.wood,0,0,0,0,0,a+Math.PI/2);if(i>3)s.visible=false;
 const peg=cyl(wheel,.065,.065,.55,M.red,Math.cos(a)*1.18,Math.sin(a)*1.18,.28,Math.PI/2,0,0)}
cyl(wheel,.2,.2,.5,M.iron,0,0,0,Math.PI/2,0,0);
// katup/sluice merah di rangka samping roda, terangkat bersama roda
const sluice=new THREE.Group();sluice.position.set(6.15,4.6,-3.7);world.add(sluice);
for(const dx of[-.42,.42])box(sluice,.13,2.0,.16,M.iron,dx,1,0);
box(sluice,1.0,.16,.2,M.iron,0,2.02,0);
const paddle=box(sluice,.78,1.05,.12,M.red,0,.55,.08);
const chain=cyl(world,.025,.025,1,M.iron,0,-9,0);
// tuas katup bawah
const leverP=V(-4.6,5.05,-3.55);
box(world,1.15,.55,.7,M.stone,leverP.x,4.82,leverP.z);
const leverArm=cyl(world,.06,.075,1,M.iron,0,-9,0);
const leverKnob=sph(world,.16,M.red,0,-9,0);
const lever2P=V(-4.35,5.05,-3.55);
function leverEnd(a){return V(leverP.x+Math.cos(a)*1.95,leverP.y+Math.sin(a)*1.95,leverP.z+.55)}
function setLever(a){const e=leverEnd(a);setCyl(leverArm,V(leverP.x,leverP.y,leverP.z+.55),e);leverKnob.position.copy(e);return e}
// ---------- perahu muatan ----------
const boat=new THREE.Group();world.add(boat);
{const sh=new THREE.Shape();
 sh.moveTo(-3.7,.78);sh.lineTo(-3.25,.05);sh.lineTo(-2.5,-.42);sh.lineTo(2.4,-.42);
 sh.lineTo(3.35,.08);sh.lineTo(3.85,.92);sh.lineTo(3.35,.72);sh.lineTo(-3.15,.66);sh.closePath();
 const hull=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.9,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:1}),M.wood);
 hull.position.z=-.95;hull.castShadow=true;hull.receiveShadow=true;boat.add(hull);
 const stripe=new THREE.Mesh(new THREE.ExtrudeGeometry((()=>{const s=new THREE.Shape();
  s.moveTo(-3.55,.62);s.lineTo(3.55,.62);s.lineTo(3.72,.86);s.lineTo(-3.68,.8);s.closePath();return s})(),
  {depth:.07,bevelEnabled:false}),M.red);stripe.position.z=.98;boat.add(stripe);
 box(boat,6.5,.14,1.75,M.wood,0,.7,0);box(boat,6.7,.12,.14,M.darkWood,0,.8,1.0);box(boat,6.7,.12,.14,M.darkWood,0,.8,-1.0);
 // kabin kecil belakang + cerobong
 box(boat,1.35,.95,1.35,M.cream,-2.35,1.2,-.1);box(boat,1.6,.16,1.6,mat(0xffffff,{map:roofT}),-2.35,1.78,-.1);
 box(boat,.5,.5,.08,mat(0x2c4a5c),-2.35,1.3,.62);cyl(boat,.09,.09,.6,M.iron,-2.85,2.0,-.35);
 // karung + tong + peti (muatan terbaca)
 const sack=mat(0xc8a878),sack2=mat(0xb08d5e);
 for(let i=0;i<9;i++){const sx=-.7+(i%3)*.82,sy=.98+Math.floor(i/6)*.55,sz=-.45+Math.floor(i/3)%2*.85;
  sph(boat,.42,i%2?sack:sack2,sx,sy,sz,1.05,.82,.9);cyl(boat,.07,.13,.2,sack2,sx,sy+.38,sz)}
 for(let i=0;i<3;i++)cyl(boat,.3,.27,.72,M.wood,2.05+i*.62,1.08,-.35+(i%2)*.7);
 box(boat,.85,.65,.8,M.wood,1.35,1.05,.45,0,.2,0);
 cyl(boat,.05,.07,2.5,M.darkWood,3.15,1.8,0,0,0,-.1); // tiang haluan
 const flag=box(boat,.72,.42,.04,M.red,3.55,2.82,0);boat.userData.flag=flag;
}
const tiller=cyl(world,.045,.045,1,M.darkWood,0,-9,0);
const pole=cyl(world,.04,.05,1,M.darkWood,0,-9,0);
// ---------- karakter 2,5D berartikulasi ----------
function drawHead(c,o){
 const x=c.getContext("2d");x.clearRect(0,0,320,320);x.save();x.translate(160,168);
 const look=o.look||0;
 // kepala sangat besar, pipi lebar, gradien + rim sisi bayangan saja
 const g=x.createRadialGradient(-38,-45,15,0,0,155);
 g.addColorStop(0,"#fff8ec");g.addColorStop(.68,"#f6e8d2");g.addColorStop(1,"#d9bfa6");
 x.fillStyle=g;x.beginPath();
 x.moveTo(0,-128);x.bezierCurveTo(82,-128,132,-72,128,8);x.bezierCurveTo(124,78,72,126,6,130);
 x.bezierCurveTo(-66,132,-122,82,-128,4);x.bezierCurveTo(-133,-74,-80,-128,0,-128);x.fill();
 x.strokeStyle="rgba(74,54,66,.72)";x.lineWidth=5;x.beginPath();
 x.arc(2,2,128,-.7,1.25);x.stroke(); // rim bayangan kanan saja
 x.fillStyle="rgba(190,150,140,.20)";x.beginPath();x.ellipse(92,42,34,76,-.25,0,7);x.fill();
 if(o.hair){x.fillStyle=o.hair;x.beginPath();x.ellipse(0,-104,126,52,0,Math.PI,0);x.fill();
  x.beginPath();x.ellipse(-72,-78,48,30,.4,0,7);x.fill()}
 const ex=look*17, ey=(o.lookY||0)*13, e=o.face||"tenang";
 const browY=e==="kaget"?-48:e==="fokus"?-36:-38, browA=e==="fokus"?.42:e==="kaget"?-.18:e==="lega"?-.08:.08;
 x.strokeStyle="#2b2430";x.lineCap="round";
 for(const s of[-1,1]){x.lineWidth=9;x.beginPath();x.moveTo(ex+s*20,browY+ey+(e==="fokus"?2:0));x.lineTo(ex+s*70,browY+ey-(e==="fokus"?6:2));x.stroke()}
 // mata
 for(const s of[-1,1]){const px=ex+s*45,py=-8+ey;
  if(o.blink||e==="tawa"||e==="menguap"){x.lineWidth=6;x.beginPath();x.arc(px,py+4,17,Math.PI*1.08,Math.PI*1.92);x.stroke()}
  else if(e==="kaget"){x.fillStyle="#fff";x.beginPath();x.ellipse(px,py,19,24,0,0,7);x.fill();
   x.strokeStyle="#2b2430";x.lineWidth=4;x.stroke();x.fillStyle="#211b26";x.beginPath();x.ellipse(px+look*5,py+2,7,10,0,0,7);x.fill()}
  else{x.fillStyle="#211b26";x.beginPath();x.ellipse(px+look*4,py,9,e==="lega"?8:14,0,0,7);x.fill();
}}
 // mulut kecil di kepala besar, berubah per paket + bukaan
 const mo=o.mouth??0; x.strokeStyle="#33252c";x.fillStyle="#5a2e30";x.lineWidth=6;
 const mx=ex*.7,my=58+ey*.4;
 if(e==="kaget"||e==="menguap"){x.beginPath();x.ellipse(mx,my+6,e==="menguap"?22:14,(e==="menguap"?30:19)+mo*8,0,0,7);x.fill()}
 else if(e==="tawa"){x.beginPath();x.arc(mx,my-8,34,.12*Math.PI,.88*Math.PI);x.closePath();x.fill();
  x.fillStyle="#fff";x.fillRect(mx-28,my-6,56,10)}
 else if(e==="fokus"){x.beginPath();x.moveTo(mx-24,my+6);x.quadraticCurveTo(mx,my-2-mo*10,mx+25,my+4);x.stroke();
  if(mo>.4){x.beginPath();x.ellipse(mx,my+10,13,7+mo*7,0,0,7);x.fill()}}
 else if(e==="lega"||e==="bangga"){x.beginPath();x.arc(mx,my-12,30,.18*Math.PI,.82*Math.PI);x.stroke()}
 else if(mo>.25){x.beginPath();x.ellipse(mx,my+4,15,6+mo*13,0,0,7);x.fill()}
 else{x.beginPath();x.moveTo(mx-20,my+2);x.quadraticCurveTo(mx+3,my+9,mx+23,my-2);x.stroke()}
 if(o.beard){x.fillStyle="rgba(70,58,54,.88)";x.beginPath();x.ellipse(0,112,76,34,0,0,Math.PI);x.fill()}
 // topi peran
 if(o.hat==="penjaga"){x.fillStyle="#263d5c";x.beginPath();x.ellipse(2,-112,118,42,0,Math.PI,0);x.fill();
  x.fillStyle="#1d3049";x.beginPath();x.ellipse(18,-104,132,20,.03,0,7);x.fill();
  x.fillStyle="#c83a2c";x.fillRect(-104,-116,214,13);
  x.fillStyle="#f0c75e";x.beginPath();x.arc(4,-126,11,0,7);x.fill()}
 else if(o.hat==="caping"){const hg=x.createLinearGradient(0,-170,0,-80);hg.addColorStop(0,"#e3c07a");hg.addColorStop(1,"#b98d4c");
  x.fillStyle=hg;x.beginPath();x.moveTo(-152,-82);x.quadraticCurveTo(0,-196,152,-82);x.quadraticCurveTo(0,-58,-152,-82);x.fill();
  x.strokeStyle="rgba(122,88,42,.55)";x.lineWidth=3;
  for(let i=-5;i<=5;i++){x.beginPath();x.moveTo(0,-158);x.quadraticCurveTo(i*18,-112,i*29,-76);x.stroke()}
  x.strokeStyle="#7a4a2c";x.lineWidth=5;x.beginPath();x.moveTo(-92,-82);x.quadraticCurveTo(0,44,92,-82);x.stroke()}
 else if(o.hat==="flat"){x.fillStyle=o.hatC||"#5c4a38";x.beginPath();x.ellipse(0,-110,112,38,0,Math.PI,0);x.fill();
  x.beginPath();x.ellipse(24,-102,120,16,0,0,7);x.fill()}
 else if(o.hat==="syal"){x.fillStyle=o.hatC||"#b9543e";x.beginPath();x.ellipse(0,-96,128,58,0,Math.PI,0);x.fill();
  x.beginPath();x.ellipse(112,-52,24,58,.25,0,7);x.fill()}
 x.restore();
}
function makeChar(cfg){
 const g=new THREE.Group();scene.add(g);
 const torso=new THREE.Group();torso.position.y=1.02;g.add(torso);
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(.45,.36,6,18),mat(cfg.color));
 body.position.y=.34;body.scale.set(1,1,.62);body.castShadow=true;torso.add(body);
 if(cfg.scarf){const s=new THREE.Mesh(new THREE.TorusGeometry(.34,.11,8,20),mat(0xc83a2c));
  s.position.set(0,.80,.05);s.rotation.x=Math.PI/2-.25;s.scale.set(1,.75,1);s.castShadow=true;torso.add(s);
  box(torso,.16,.42,.06,mat(0xb93428),.24,.5,.28,0,0,-.14)}
 if(cfg.belt){const b=cyl(torso,.46,.46,.13,mat(0x4a3421),0,.04,0);b.scale.z=.64}
 if(cfg.vest){box(torso,.72,.64,.08,mat(cfg.vest),0,.36,.26);box(torso,.1,.62,.1,mat(0xf0dfba),0,.36,.29)}
 if(cfg.buttons)for(let i=0;i<3;i++)sph(torso,.045,mat(0xf0c75e),0,.62-i*.2,.3);
 const hc=cnv(320,320), ht=tex(hc); ht.wrapS=ht.wrapT=THREE.ClampToEdgeWrapping;
 const head=new THREE.Mesh(new THREE.PlaneGeometry(1.40,1.40),
  new THREE.MeshBasicMaterial({map:ht,transparent:true,alphaTest:.05,side:THREE.DoubleSide}));
 head.position.y=2.42;g.add(head);
 const ink=mat(0x2a2330,{roughness:.8});
 const limbs={};
 for(const k of["aL1","aL2","aR1","aR2","lL1","lL2","lR1","lR2"]){
  const o=cyl(g,k[0]==="a"?.032:.038,k[0]==="a"?.028:.032,1,ink,0,-9,0,0,0,0,8);limbs[k]=o}
 const handL=sph(g,.105,mat(0xf6e3c8),0,-9,0,1,1.12,.7), handR=sph(g,.105,mat(0xf6e3c8),0,-9,0,1,1.12,.7);
 const footL=sph(g,.13,mat(0x33261d),0,-9,0,1.5,.5,.8), footR=sph(g,.13,mat(0x33261d),0,-9,0,1.5,.5,.8);
 // bayangan kontak lembut
 const sh=new THREE.Mesh(new THREE.CircleGeometry(.55,20),new THREE.MeshBasicMaterial({color:0x2c2a20,transparent:true,opacity:.2,depthWrite:false}));
 sh.rotation.x=-Math.PI/2;sh.position.y=.025;sh.scale.set(1.25,.55,1);g.add(sh);
 return {g,torso,head,hc,ht,limbs,handL,handR,footL,footR,cfg};
}
function limb(c,k1,k2,a,b,bend=0.22,dir=1){
 const mid=a.clone().lerp(b,.5), d=b.clone().sub(a);
 const perp=V(-d.y,d.x,0); if(perp.lengthSq()<.001)perp.set(dir,0,0); perp.normalize();
 if(perp.x*dir<0)perp.multiplyScalar(-1);
 const j=mid.addScaledVector(perp,bend*clamp(1.25-d.length()*.45,.15,1)); j.y-=bend*.25;
 setCyl(c.limbs[k1],a,j); setCyl(c.limbs[k2],j,b); return j;
}
// pose: tangan/kaki boleh target DUNIA (kontak persis), sisanya lokal
function pose(c,x,y,z,o={}){
 c.g.visible=true; c.g.position.set(x,y,z); c.g.scale.setScalar(o.scale||c.cfg.scale||1);
 const sc=o.scale||c.cfg.scale||1, lean=o.lean||0, crouch=o.crouch||0;
 c.torso.rotation.z=-lean; c.torso.position.y=1.02-crouch;
 const rot=(px,py)=>{const dy=py-(1.02-crouch);return V(px*Math.cos(lean)+dy*Math.sin(lean),(1.02-crouch)-px*Math.sin(lean)+dy*Math.cos(lean),0)};
 const shL=rot(-.36,1.74-crouch), shR=rot(.36,1.74-crouch);
 const hp=rot(0,2.42-crouch); c.head.position.set(hp.x,hp.y,.06);
 c.head.rotation.z=-(o.tilt??lean*.55);
 drawHead(c.hc,{...c.cfg,...o}); c.ht.needsUpdate=true;
 const toLocal=t=>Array.isArray(t)?V((t[0]-x)/sc,(t[1]-y)/sc,(t[2]-z)/sc):
   t&&t.isVector3?V((t.x-x)/sc,(t.y-y)/sc,(t.z-z)/sc):t;
 const t=o.t||0;
 let hL=o.handL?toLocal(o.handL):V(-.72,1.02+Math.sin(t*2.1)*.05,.12);
 let hR=o.handR?toLocal(o.handR):V(.72,1.02+Math.cos(t*1.9)*.05,.12);
 if(o.handLl)hL=A3(o.handLl); if(o.handRl)hR=A3(o.handRl);
 shL.z=.05;shR.z=.05;
 limb(c,"aL1","aL2",shL,hL,o.bendL??.2,-1); limb(c,"aR1","aR2",shR,hR,o.bendR??.2,1);
 c.handL.position.copy(hL); c.handR.position.copy(hR);
 let fL,fR;
 if(o.walk!==undefined){const p=o.walk,amp=o.walkAmp??.42;
  fL=V(Math.sin(p)*amp,Math.max(0,Math.cos(p))*.16,.05);
  fR=V(Math.sin(p+Math.PI)*amp,Math.max(0,Math.cos(p+Math.PI))*.16,-.05);
  if(o.walkDir){fL.x*=o.walkDir;fR.x*=o.walkDir}
 } else if(o.sit){fL=V(-.3,.28,.32);fR=V(.34,.22,.32)}
 else {fL=A3(o.footL||[-.3,0,.05]);fR=A3(o.footR||[.34,0,-.03])}
 const hipY=1.05-crouch;
 limb(c,"lL1","lL2",V(-.13,hipY,0),fL,.13,-1); limb(c,"lR1","lR2",V(.13,hipY,0),fR,.13,1);
 c.footL.position.copy(fL).y+=.04; c.footR.position.copy(fR).y+=.04;
 return c;
}
const keeper=makeChar({color:0x2e5d8f,hat:"penjaga",scarf:true,belt:true,buttons:true});
const captain=makeChar({color:0x8a5a34,hat:"caping",belt:true,beard:true});
const crowdCfg=[
 {color:0xb9543e,hat:"syal",hatC:0xe0a83c,scale:.92},{color:0x5d7d5a,hat:"flat",scale:1},
 {color:0x7a4d78,hair:"#33262e",scale:.86},{color:0xc7a24a,hat:"flat",hatC:0x37414a,scale:.96},
 {color:0x4d7d86,hat:"syal",hatC:0xb93428,scale:.9},{color:0xa86a44,hair:"#241d20",scale:.78}];
const crowd=crowdCfg.map(c=>makeChar(c));
// anjing
const dog=new THREE.Group();scene.add(dog);
{const fur=mat(0xc9a06a),dark=mat(0x6d4a2d);
 sph(dog,.34,fur,0,.48,0,1.55,.82,.72); sph(dog,.27,fur,.55,.72,0,1,.95,.85);
 sph(dog,.15,mat(0xe8d3ae),.82,.62,0,1.2,.7,.7); sph(dog,.055,mat(0x241d20),.98,.68,0);
 for(const s of[-1,1]){sph(dog,.13,dark,.45,.92,s*.17,.65,1.25,.35);
  sph(dog,.045,mat(0x241d20),.76,.8,s*.13)}
 for(const [x,z] of [[-.34,.16],[-.34,-.16],[.34,.16],[.34,-.16]])cyl(dog,.045,.04,.48,fur,x,.22,z);
 const tail=cyl(dog,.035,.055,.55,dark,-.62,.72,0,0,0,.8);dog.userData.tail=tail;
 const collar=new THREE.Mesh(new THREE.TorusGeometry(.22,.045,6,16),M.red);
 collar.position.set(.4,.68,0);collar.rotation.y=Math.PI/2;dog.add(collar)}
// ---------- timeline ----------
const AWAL=[1,10,17,25,31,40,44,54,66,73,77,87,92,101,108,120,128,133,143,151,159,165,172,180];
const BATAS=AWAL.map((k,i)=>i===0?0:data.words[k-1].start); BATAS.push(DURATION);
const blink=(t,o=0)=>((t+o)%3.4)<.13;
const talk=t=>Math.max(0,Math.sin(t*9.5))*.8;
let waterY=.3,boatX=0,boatY=.3,flow=0,flowDir=1,wheelA=.7,paddleUp=0;
function camMove(u,a,b,la,lb,fov=46,type="halus"){
 const p=type==="diam"?u*.1:type==="whip"?ease(clamp(u/.18,0,1))*.92+u*.08:
  type==="tahan"?ease(clamp(u/.55,0,1))*.9+u*.1:type==="aksi"?ease(u):u*.3+ease(u)*.7;
 camera.position.copy(A3(a).lerp(A3(b),p)); camera.fov=fov; camera.updateProjectionMatrix();
 camera.lookAt(A3(la).lerp(A3(lb),p));
}
function setWater(y,t){
 waterY=y; waterLock.position.y=y;
 const h=Math.max(.05,y+0.55); waterFront.scale.y=h; waterFront.position.y=y-h/2;
 waterLine.position.y=y+.02; waterT.offset.x=(t*.018)%1;
}
function setBoat(x,y,t,rock=0){boatX=x;boatY=y+Math.sin(t*2.2)*.025;
 boat.position.set(x,boatY,0);boat.rotation.z=Math.sin(t*1.7)*(.006+rock*.02);
 boat.rotation.x=Math.sin(t*2.3)*rock*.018;
 boat.userData.flag.rotation.y=Math.sin(t*6)*.35;}
function captainOn(t,o={}){pose(captain,boatX+(o.dx??-3.0),boatY+.77,.55,{t,blink:blink(t,1.2),...o})}
function keeperWheel(a,t,o={}){
 wheelA=a;wheel.rotation.z=a;
 const peg=ang=>V(wheelC.x+Math.cos(ang+a)*1.18,wheelC.y+Math.sin(ang+a)*1.18,wheelC.z+.5);
 const lean=.14+Math.sin(a*2)*.1;
 pose(keeper,2.68+Math.sin(a)*.12,4.79,-2.68,{t,face:"fokus",blink:blink(t),mouth:.35+Math.abs(Math.sin(t*4))*.5,
  lean,tilt:.08,look:1,lookY:-.2,handL:peg(Math.PI),handR:peg(Math.PI*.5),
  footL:[-.46,0,.08],footR:[.38,0,-.05],bendL:.14,bendR:.14,...o});
}
function keeperBeam(g,t,u,o={}){
 const d=g.beamDir, perp=V(-d.z,0,d.x); if(perp.z<0)perp.multiplyScalar(-1);
 const base=g.pivot.clone().lerp(g.end,.88).addScaledVector(perp,.62);
 const h1=g.pivot.clone().lerp(g.end,.8);h1.y=5.72; const h2=g.pivot.clone().lerp(g.end,.97);h2.y=5.72;
 pose(keeper,base.x,4.79,base.z,{t,face:"fokus",blink:blink(t),mouth:.5,lean:g.dir*-.22,tilt:-.05,
  look:g.dir,handL:h1,handR:h2,walk:u*13,walkAmp:.36,bendL:.12,bendR:.12,...o});
 return base;
}
function keeperLever(a,t,o={}){
 const e=setLever(a);
 pose(keeper,e.x+.82,4.79,-2.75,{t,face:"fokus",blink:blink(t),mouth:.45,
  lean:.18-Math.sin(a)*.12,crouch:(1-Math.sin(a))*.14,look:-.6,
  handL:e.clone().add(V(-.09,-.05,0)),handR:e.clone().add(V(.07,.06,.05)),
  footL:[-.44,0,.08],footR:[.42,0,-.04],bendL:.13,bendR:.13,...o});
 return e;
}
function showCrowd(t,mode="lihat",x0=8.6,y=4.11,z=-4.3){
 crowd.forEach((c,i)=>{const x=x0+i*1.05+(i%2)*.18, zz=z-(i%3)*.45;
  const wave=mode==="lambai", point=mode==="tunjuk";
  pose(c,x,y,zz,{t:t+i,face:wave?"lega":i%3?"tenang":"kaget",blink:blink(t,i*.7),
   mouth:wave?.5:.1,look:-.8,tilt:Math.sin(t*1.4+i)*.07,lean:Math.sin(t*1.1+i*2)*.05,
   handRl:wave?[.78,2.25+Math.sin(t*7+i*1.7)*.16,.15]:point&&i%2===0?[-.95,1.55,.2]:undefined,
   handLl:point&&i%2?[-.95,1.5,.2]:undefined,
   footL:[-.26,0,0],footR:[.3,0,0]})});
}
function showDog(x,y,z,t,run=0,dir=1){dog.visible=true;dog.position.set(x,y+Math.abs(Math.sin(t*10))*.07*run,z);
 dog.rotation.y=dir>0?0:Math.PI;dog.userData.tail.rotation.z=.8+Math.sin(t*9)*.35;
 dog.rotation.z=Math.sin(t*10)*.05*run}
function effects(t){
 // aliran saluran -> permukaan (atau keluar), buih + cincin pusaran
 const src=flowDir>0?V(4.95,.95,-1.95):V(-4.8,waterY+.1,-1.6);
 stream.forEach((o,i)=>{o.visible=flow>.03;if(!o.visible)return;
  const p=((t*1.15+i/stream.length)%1);
  if(flowDir>0)o.position.set(src.x+Math.sin(i*7)*.3-p*1.5,lerp(Math.max(src.y,waterY+.75),waterY+.06,p*p)+Math.sin(i*3)*.08,src.z+p*1.7+Math.cos(i*5)*.22);
  else o.position.set(src.x-p*1.2,waterY+.05+Math.sin(p*9+i)*.07,src.z+Math.sin(i*4+p*6)*.7);
  o.scale.setScalar((.7+flow*.7)*(1-p*.3))});
 foam.forEach((o,i)=>{o.visible=flow>.03;if(!o.visible)return;
  const cx=flowDir>0?3.7:-4.6, a=t*(1.2+flow)+i*2.4, r=.35+(i%7)*.24;
  o.position.set(cx+Math.cos(a)*r*1.5,waterY+.07,Math.sin(a)*r*.75+.2)});
 rings.forEach((o,i)=>{o.visible=flow>.03;const p=((t*.55+i/rings.length)%1);
  o.position.set(flowDir>0?3.7:-4.6,waterY+.06,.2);o.scale.set(.5+p*2.4,.35+p*1.1,1);
  o.material.opacity=.75*(1-p)*flow});
 paddle.position.y=.55+paddleUp*.72;
 setCyl(chain,V(wheelC.x+.8,wheelC.y+.5,wheelC.z),V(6.15,5.75+paddleUp*.72,-3.62));
 clouds.forEach((c,i)=>c.position.x+=0); // awan diam deterministik
}
function reset(){crowd.forEach(c=>c.g.visible=false);dog.visible=false;
 pole.visible=false;tiller.visible=false;flow=0;flowDir=1;
 skyDay.visible=true;skySet.visible=false;scene.fog.color.set(0xc7dbe4);
 sun.color.set(0xfff0d2);sun.intensity=2.7;setLever(.9);wheel.rotation.z=wheelA;
 keeper.g.visible=true;captain.g.visible=true}

function shot(i,u,t){
 reset(); const e=ease(u);
 if(i===1){ // hook: lambung + garis air naik, pull-back
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(1.15,1.95,e),t);setBoat(0,waterY,t,.4);flow=.7;
  tiller.visible=true;setCyl(tiller,V(boatX-3.6,boatY+.95,.2),V(boatX-2.72,boatY+1.65,.55));
  captainOn(t,{face:"kaget",mouth:.6,look:1,tilt:-.1+Math.sin(t*2)*.08,lean:.08,
   handR:V(boatX-2.72,boatY+1.65,.55),handLl:[-.8,1.35,.2]});
  pose(keeper,4.9,4.79,-3.2,{t,face:"bangga",blink:blink(t),look:-1,handRl:[.7,1.0,.15]});
  camMove(u,[-5.5,3.8,10.5],[-6.5,5.0,14.5],[-1.2,2.5,0],[-.2,2.9,0],44);
 } else if(i===2){ // crane ungkap bukit dua tingkat
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(1.95,2.25,e),t);setBoat(0,waterY,t,.3);flow=.5;
  captainOn(t,{face:"kaget",look:1});
  pose(keeper,3.2,4.79,-3.0,{t,face:"lega",blink:blink(t),mouth:talk(t)*.5,look:-.5,
   handRl:[.82,2.3+Math.sin(t*6)*.15,.15],handLl:[-.65,1.0,.1]});
  showDog(4.6,4.79,-3.1,t); showCrowd(t,"lihat");
  camMove(u,[-7,6,17],[-10,11,27],[0,3,0],[1,3.4,-1],50);
 } else if(i===3){ // isyarat + perahu mendekat kanal bawah
  setGate(gateLow,1);setGate(gateUp,0);setWater(.3,t);setBoat(lerp(-14.5,-10.5,e),.3,t,.2);
  const ph=Math.sin(t*5);
  pose(keeper,lerp(-8.2,-7.3,e),4.79,-3.0,{t,face:"bangga",blink:blink(t),mouth:talk(t),look:-1,
   handLl:[-.9,2.05+ph*.18,.2],handRl:[.85,1.9-ph*.18,.2],walk:u*10,walkAmp:.3});
  pole.visible=true;setCyl(pole,V(boatX-2.4,boatY+2.2,.7),V(boatX-1.2,boatY-.4,1.5));
  captainOn(t,{face:"fokus",look:1,lean:.16,handL:V(boatX-2.35,boatY+2.05,.72),handR:V(boatX-2.05,boatY+1.55,.9)});
  camMove(u,[-15,5.5,15],[-11,5.2,15.5],[-10.5,2.4,0],[-8,2.6,0],47);
 } else if(i===4){ // masuk ruang
  setGate(gateLow,1);setGate(gateUp,0);setWater(.3,t);setBoat(lerp(-8.5,-.4,e),.3,t,.25);
  pole.visible=true;setCyl(pole,V(boatX-2.3,boatY+2.0,.7),V(boatX-.8,boatY-.2,-1.9));
  captainOn(t,{face:"fokus",crouch:.16+Math.sin(u*Math.PI)*.14,look:1,lean:.14,
   handL:V(boatX-2.25,boatY+1.9,.68),handR:V(boatX-1.9,boatY+1.45,.3)});
  pose(keeper,-7.2,4.79,-3.1,{t,face:"tenang",blink:blink(t),look:1,handRl:[.9,1.6,.2]});
  camMove(u,[-9,10,16],[-4,8,14],[-4,1.8,0],[-.5,2.0,0],47);
 } else if(i===5){ // DORONG BALOK, pintu menutup bersama tangan
  const op=lerp(1,.07,e); setGate(gateLow,op);setGate(gateUp,0);setWater(.3,t);setBoat(0,.3,t,.15);
  captainOn(t,{face:"tenang",look:-1});
  const b=keeperBeam(gateLow,t,u);
  camMove(u,[-0.5,8.2,13.5],[-1.5,7.6,14.5],[-7.2,4.0,-1.5],[-7.2,3.9,-1.5],46,"aksi");
 } else if(i===6){ // hentakan rapat, kamera diam
  setGate(gateLow,lerp(.07,0,S(u,0,.35)));setGate(gateUp,0);setWater(.3,t);setBoat(0,.3,t,.1);
  captainOn(t,{face:"tenang",look:-1});
  if(u<.45)keeperBeam(gateLow,t,u*.4);
  else pose(keeper,-8.9,4.79,-2.55,{t,face:"lega",blink:blink(t),mouth:.2,look:1,tilt:.06,
   handLl:[-.7,1.05,.1],handRl:[.72,1.2,.15]});
  camMove(u,[-1.0,7.6,13],[-1.0,7.6,13],[-7.3,4.2,-1.5],[-7.3,4.2,-1.5],45,"diam");
 } else if(i===7){ // tuas katup bawah ditarik turun
  setGate(gateLow,0);setGate(gateUp,0);setWater(.3,t);setBoat(0,.3,t,.1);
  captainOn(t,{face:"tenang",look:-.5});
  keeperLever(lerp(.95,.12,e),t);
  camMove(u,[-6.8,7.0,6.2],[-5.6,7.3,7.4],[-3.6,5.8,-3],[-3.3,5.9,-3],42,"tahan");
 } else if(i===8){ // crane perahu rendah -> kanal atas + kerumunan
  setGate(gateLow,0);setGate(gateUp,0);setWater(.3,t);setBoat(0,.3,t,.12);
  captainOn(t,{face:"kaget",look:1,lookY:-1,tilt:-.12,handRl:[.8,1.5,.2]});
  pose(keeper,1.2,4.79,-3.1,{t,face:"bangga",blink:blink(t),look:1,handRl:[.95,1.9,.2]});
  showCrowd(t,"tunjuk"); showDog(2.6,4.79,-3.2,t);
  camMove(u,[-6,3.2,13],[-8,9.5,19],[0,1.6,0],[3.5,3.6,-1],49);
 } else if(i===9){ // RODA dua tangan menempel, berputar bersama
  setGate(gateLow,0);setGate(gateUp,0);setWater(.3,t);setBoat(0,.3,t,.1);
  captainOn(t,{face:"tenang",look:1}); paddleUp=S(u,.15,1)*.75;
  keeperWheel(lerp(.7,-.6,e),t);
  camMove(u,[.2,7.2,5.2],[1.4,7.0,6.4],[3.9,6.0,-3.2],[4.0,5.9,-3.2],42);
 } else if(i===10){ // tangan tetap di roda, katup terangkat
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(.3,.42,e),t);setBoat(0,waterY,t,.2);flow=S(u,.3,1)*.7;
  captainOn(t,{face:"kaget",look:1}); paddleUp=lerp(.75,1,e);
  keeperWheel(lerp(-.6,-1.0,e),t);
  camMove(u,[1.0,6.8,6.5],[2.2,7.6,8.5],[4.2,5.8,-3.2],[5.0,5.5,-3],43);
 } else if(i===11){ // makro saluran menyembur
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(.42,.85,e),t);setBoat(-.6,waterY,t,.5);flow=1;
  captain.g.visible=false;keeper.g.visible=false;
  camMove(u,[1.2,2.6,8.5],[2.4,2.2,6.8],[4.6,1.1,-1.6],[4.7,1.0,-1.6],42);
 } else if(i===12){ // top-down pusaran
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(.85,1.25,e),t);setBoat(0,waterY,t,1);flow=1;
  captainOn(t,{face:"kaget",look:1,lean:Math.sin(t*3)*.1,handRl:[.75,.75,.35],handLl:[-.7,.8,.3]});
  pose(keeper,3.4,4.79,-3.1,{t,face:"bangga",blink:blink(t),look:-.5,lookY:1});
  camMove(u,[-2.5,16.5,8.5],[1.5,15.5,9.5],[0,1,0],[.5,1.2,0],44);
 } else if(i===13){ // pintu atas tertutup, permukaan naik sejajar kamera
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(1.25,1.85,e),t);setBoat(0,waterY,t,.5);flow=.85;
  captainOn(t,{face:"tenang",look:1});
  const pat=u<.5;
  pose(keeper,4.7,4.79,-2.85,{t,face:"bangga",blink:blink(t),mouth:talk(t)*.6,look:pat?1:-.7,
   handR:pat?V(5.95,5.72,-2.55):undefined,handRl:pat?undefined:[.4,.65,.3],
   handLl:pat?[-.65,1.0,.1]:[-.95,1.15,.25],lean:pat?.12:-.06});
  camMove(u,[-6,3.6,13.5],[-5.4,3.9,13.5],[1.2,2.9,0],[1.2,3.1,0],46,"aksi");
 } else if(i===14){ // CU nakhoda menggeleng, tak ada mesin
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(1.85,2.12,e),t);setBoat(0,waterY,t,.35);flow=.7;
  captainOn(t,{face:"kaget",tilt:Math.sin(t*4.2)*.14,look:Math.sin(t*4.2),mouth:.4,
   handLl:[-.85,1.45,.25],handRl:[.85,1.45,.25]});
  keeper.g.visible=false;
  camMove(u,[-6.2,4.6,6.5],[-5.6,4.9,5.6],[-2.8,3.9,.2],[-2.8,4.15,.2],40,"tahan");
 } else if(i===15){ // mengapung naik bersama air, tracking vertikal
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(2.12,2.62,e),t);setBoat(0,waterY,t,.3);flow=.75;
  captainOn(t,{face:"lega",mouth:.3,look:1,tilt:.06,handRl:[.7,.8,.3],handLl:[-.68,.85,.25]});
  pose(keeper,2.6,4.79,-3.1,{t,face:"tenang",blink:blink(t),look:-.6,lookY:.6});
  camMove(u,[-7.5,4.2,12.5],[-6.8,4.5,12.5],[.2,3.2,0],[.2,3.4,0],45,"aksi");
 } else if(i===16){ // ECU tanda dinding, kamera terkunci, benda bergerak
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(2.62,2.88,e),t);setBoat(-1.6,waterY,t,.2);flow=0;
  captain.g.visible=false;keeper.g.visible=false;
  camMove(u,[1.2,3.3,6.2],[1.2,3.3,6.2],[3.4,2.4,-1.7],[3.4,2.4,-1.7],41,"diam");
 } else if(i===17){ // menunggu: menguap, anjing, air naik di latar
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(2.88,2.97,e),t);setBoat(0,waterY,t,.15);flow=.3;
  captainOn(t,{face:"lega",look:1});
  const yawn=S(u,.25,.55)*(1-S(u,.7,.95));
  pose(keeper,-1.2,4.79,-3.0,{t,face:yawn>.35?"menguap":"tenang",blink:blink(t),mouth:yawn,
   tilt:-.08*yawn,lean:-.06,handRl:[.45,1.85*yawn+.9*(1-yawn),.25],handLl:[-.6,1.0,.1],
   footL:[-.28,0,.1],footR:[.42,0,-.05]});
  showDog(.4,4.79,-3.0,t); showCrowd(t,"lihat",9.2);
  camMove(u,[-5.5,7.0,8.5],[-5.2,7.0,8.8],[-.6,5.4,-2],[-.6,5.4,-2],44,"diam");
 } else if(i===18){ // memeriksa dua permukaan sejajar
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(2.97,3.0,e),t);setBoat(0,waterY,t,.08);flow=(1-u)*.25;
  captainOn(t,{face:"lega",look:1});
  pose(keeper,5.0,4.79,-2.8,{t,face:u>.65?"lega":"fokus",blink:blink(t),crouch:.22*(1-S(u,.65,.9)),
   lean:.24*(1-S(u,.65,.9)),tilt:.18*(1-S(u,.65,.9))-Math.max(0,Math.sin((u-.65)*18))*.08,
   look:1,lookY:1,handRl:[.75,.7,.25],handLl:[-.6,.9,.1]});
  showCrowd(t,"lihat");
  camMove(u,[-4,5.2,15],[0,5.6,16.5],[2.5,3.4,0],[4.5,3.6,0],47);
 } else if(i===19){ // roda balik -> jalan -> dorong balok atas
  setGate(gateLow,0);flow=0;setWater(3.0,t);setBoat(0,3.0,t,.1);
  captainOn(t,{face:"lega",look:1});
  if(u<.38){setGate(gateUp,0);paddleUp=1-S(u,0,.38);keeperWheel(lerp(-1.0,.25,ease(u/.38)),t)}
  else if(u<.58){setGate(gateUp,0);paddleUp=0;wheel.rotation.z=.25;
   const p=ease((u-.38)/.2);
   pose(keeper,lerp(3.1,7.6,p),4.79,lerp(-2.92,-2.35,p),{t,face:"fokus",blink:blink(t),look:1,
    walk:u*34,walkAmp:.46,lean:.12,handLl:[-.7,1.1+Math.sin(u*34)*.2,.15],handRl:[.7,1.1-Math.sin(u*34)*.2,.15]})}
  else {setGate(gateUp,S(u,.58,1)*.95);paddleUp=0;wheel.rotation.z=.25;keeperBeam(gateUp,t,u)}
  camMove(u,[.5,7.3,8.5],[4.5,7.6,11.5],[4.2,5.4,-2.5],[6.6,5.0,-2],45,"aksi");
 } else if(i===20){ // keluar tingkat atas, crane-out
  setGate(gateLow,0);setGate(gateUp,1);setWater(3.0,t);setBoat(lerp(1.5,10.5,e),3.0,t,.2);
  pole.visible=true;setCyl(pole,V(boatX-2.3,boatY+2.1,.7),V(boatX-1.0,boatY-.3,1.6));
  captainOn(t,{face:"bangga",look:1,lean:.14,handL:V(boatX-2.25,boatY+1.95,.72),handR:V(boatX-1.95,boatY+1.5,.95)});
  pose(keeper,6.8,4.79,-3.0,{t,face:"lega",blink:blink(t),look:1,handRl:[.82,2.25+Math.sin(t*6)*.14,.15]});
  showCrowd(t,"lambai",10.5); showDog(8.0,4.79,-3.1,t);
  camMove(u,[-2,7,16],[-4,11,24],[5,3.6,0],[6,3.8,-1],50);
 } else if(i===21){ // whip ke tuas, arah balik
  setGate(gateLow,0);setGate(gateUp,0);setWater(3.0,t);setBoat(0,3.0,t,.1);
  captainOn(t,{face:"tenang",look:-1});
  keeperLever(lerp(.12,.95,e),t);
  camMove(u,[-9.5,7.4,10],[-6.2,7.1,7.0],[-3.4,5.8,-3],[-3.4,5.9,-3],43,"whip");
 } else if(i===22){ // air keluar, perahu turun bersama permukaan
  setGate(gateLow,0);setGate(gateUp,0);setWater(lerp(3.0,1.05,e),t);setBoat(0,waterY,t,.6);
  flow=1;flowDir=-1;
  captainOn(t,{face:"kaget",look:-1,lean:Math.sin(t*3)*.08,handRl:[.75,.78,.35],handLl:[-.72,.82,.3]});
  pose(keeper,-2.6,4.79,-3.0,{t,face:"bangga",blink:blink(t),look:-.4,lookY:.8,handRl:[.8,1.3,.2]});
  camMove(u,[-7.5,5.4,13.5],[-6.8,5.0,13.5],[.2,3.2,0],[.2,3.0,0],46,"aksi");
 } else if(i===23){ // tangan kosong, tertawa
  setGate(gateLow,0);setGate(gateUp,0);setWater(.85,t);setBoat(0,.85,t,.15);
  captainOn(t,{face:"lega",look:1});
  const sh=Math.sin(clamp(u/.5,0,1)*Math.PI);
  pose(keeper,1.6,4.79,-2.85,{t,face:u>.45?"tawa":"bangga",blink:blink(t),mouth:.7,
   tilt:Math.sin(t*5)*.06,look:0,crouch:-.05*sh,
   handLl:[-.95,1.75+sh*.25,.3],handRl:[.95,1.75+sh*.25,.3]});
  showDog(3.0,4.79,-2.9,t);
  camMove(u,[-2.6,7.2,6.8],[-1.8,7.1,5.8],[1.7,6.0,-2.6],[1.7,6.05,-2.6],41,"tahan");
 } else { // 24 sore: berjalan pergi, anjing mengikuti, perahu menjauh
  skyDay.visible=false;skySet.visible=true;scene.fog.color.set(0xe0b08a);
  sun.color.set(0xffc07a);sun.intensity=2.35;
  setGate(gateLow,1);setGate(gateUp,0);setWater(.3,t);setBoat(lerp(-6.5,-10,e),.3,t,.2);
  captainOn(t,{face:"lega",look:-1,handRl:[.8,2.1+Math.sin(t*6)*.13,.15]});
  const kx=lerp(-1,4.6,e);
  pose(keeper,kx,4.79,-3.0,{t,face:"lega",blink:blink(t),look:1,walk:u*22,walkAmp:.44,lean:.07,
   handLl:[-.68,1.08+Math.sin(u*22)*.22,.15],handRl:[.68,1.08-Math.sin(u*22)*.22,.15]});
  showDog(kx-1.5,4.79,-2.7,t,1,1); showCrowd(t,"lambai",10.8);
  camMove(u,[-7,8,19],[-13,12.5,32],[-2,3.4,0],[-2.5,3.6,-1],51);
 }
 effects(t);
}
const out=cnv(W,H),ox=out.getContext("2d");
const vignette=(()=>{const c=cnv(W,H),x=c.getContext("2d");
 const v=x.createRadialGradient(W/2,H*.46,H*.36,W/2,H*.5,H*.8);
 v.addColorStop(0,"rgba(30,24,16,0)");v.addColorStop(1,"rgba(24,18,12,.22)");
 x.fillStyle=v;x.fillRect(0,0,W,H);return c})();
window.meta=()=>({duration:DURATION,shots:24,batas:BATAS,words:data.words.length,cues:data.cues.length});
window.renderAt=(t,type="image/png",q)=>{
 t=clamp(t,0,DURATION-.001); let i=1; while(i<24&&t>=BATAS[i])i++;
 const u=clamp((t-BATAS[i-1])/Math.max(.001,BATAS[i]-BATAS[i-1]),0,1);
 shot(i,u,t); renderer.render(scene,camera);
 ox.globalAlpha=1;ox.drawImage(renderer.domElement,0,0);
 if(i===21&&u<.14){const qq=1-u/.14;ox.globalAlpha=.4*qq;ox.drawImage(renderer.domElement,-110*qq,0);
  ox.globalAlpha=.22*qq;ox.drawImage(renderer.domElement,-220*qq,0);ox.globalAlpha=1}
 ox.drawImage(vignette,0,0);
 const cue=data.cues.find(c=>t>=c.start&&t<c.end)||[...data.cues].reverse().find(c=>t>=c.start);
 if(cue){let px=72;ox.font=`800 ${px}px Arial, Helvetica, sans-serif`;
  while(ox.measureText(cue.text).width>960&&px>40){px-=4;ox.font=`800 ${px}px Arial, Helvetica, sans-serif`}
  ox.textAlign="center";ox.textBaseline="middle";ox.lineJoin="round";
  ox.strokeStyle="rgba(12,12,12,.93)";ox.lineWidth=13;ox.strokeText(cue.text,W/2,H*.755);
  ox.fillStyle="#ffffff";ox.fillText(cue.text,W/2,H*.755)}
 return out.toDataURL(type,q);
};
window.renderShot=i=>window.renderAt((BATAS[i-1]+BATAS[i])/2);
window.__ready=true;
