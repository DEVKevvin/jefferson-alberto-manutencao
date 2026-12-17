document.documentElement.classList.add('js');
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.zap').forEach(a=>{a.href='https://wa.me/5511986388824?text='+encodeURIComponent('Olá! Vi o site e quero um orçamento.');a.target='_blank';a.rel='noopener'});

document.getElementById('pedido').onsubmit=e=>{
  e.preventDefault();
  const d=new FormData(e.target);
  const msg=`Olá! Sou ${d.get('nome')}, de ${d.get('local')}. Quero um orçamento de ${d.get('servico')}: ${d.get('texto')}`;
  location.href='https://wa.me/5511986388824?text='+encodeURIComponent(msg);
};

const S=[
['Drywall','Paredes, forros e divisórias com montagem limpa.','M8 10h48v44H8zM32 10v44M8 32h24'],
['Pintura interna e externa','Cor uniforme e recortes bem definidos.','M10 10h38v14H10zM48 17h8v17H30v8M26 42h8v16h-8z'],
['Cimento queimado','Visual moderno para paredes e pisos.','M8 44 40 12l8 8-32 32H8zM36 16l8 8M30 54h26'],
['Texturas especiais','Acabamentos que dão personalidade ao ambiente.','M8 18q8-10 16 0t16 0 16 0M8 34q8-10 16 0t16 0 16 0M8 50q8-10 16 0t16 0 16 0'],
['Reparos e manutenção','Aqueles consertos que não podem esperar.','M42 8a14 14 0 0 0-13 19L9 47l8 8 20-20a14 14 0 0 0 19-17l-9 9-9-3-3-9z']];
const g=document.getElementById('servicos');
g.innerHTML=S.map(s=>`<div class="surge"><article class="card"><svg viewBox="0 0 64 64"><path d="${s[2]}"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></article></div>`).join('');
g.querySelectorAll('.card').forEach(c=>{
  c.onpointermove=e=>{if(calmo)return;const r=c.getBoundingClientRect();c.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*24}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*24}deg)`};
  c.onpointerleave=()=>c.style.transform='';
});
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{threshold:.15});
document.querySelectorAll('.surge').forEach(e=>io.observe(e));

try{
const cv=document.getElementById('cena');
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
const cena=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);
cam.position.set(0,.4,11);
const casa=new THREE.Group();cena.add(casa);
const vidro=new THREE.MeshPhongMaterial({color:0x7fa187,emissive:0x1e3325,specular:0xffffff,shininess:120,transparent:true,opacity:.82});
const linha=new THREE.LineBasicMaterial({color:0xe4f3e5});
function peca(geo,x,y,z,ry=0){
  const m=new THREE.Mesh(geo,vidro);m.position.set(x,y,z);m.rotation.y=ry;
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo),linha));casa.add(m);
}
peca(new THREE.BoxGeometry(2.8,2,2.8),0,-.7,0);
peca(new THREE.ConeGeometry(2.4,1.5,4),0,1.05,0,Math.PI/4);
peca(new THREE.BoxGeometry(.4,.9,.4),.85,1.3,-.5);
peca(new THREE.BoxGeometry(.65,1.1,.1),0,-1.15,1.45);
peca(new THREE.BoxGeometry(.5,.5,.1),-.85,-.5,1.45);
peca(new THREE.BoxGeometry(.5,.5,.1),.85,-.5,1.45);
const aneis=[0,1,2].map(i=>{
  const a=new THREE.Mesh(new THREE.TorusGeometry(2.9+i*.35,.025,8,160),new THREE.MeshBasicMaterial({color:i==1?0xffffff:0xb9d8bd,transparent:true,opacity:.75}));
  a.rotation.set(1.2+i*.5,i*.7,0);cena.add(a);return a;
});
const pts=[];for(let i=0;i<900;i++)pts.push((Math.random()-.5)*14);
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
const po=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd5ead7,size:.04}));cena.add(po);
cena.add(new THREE.AmbientLight(0x9fbfa5,.8));
const l1=new THREE.PointLight(0xb9d8bd,2);l1.position.set(5,4,6);cena.add(l1);
const l2=new THREE.PointLight(0xffffff,1);l2.position.set(-6,1,3);cena.add(l2);
let mx=0,my=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function ajusta(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.position.z=w<h?15:11;cam.updateProjectionMatrix();R.render(cena,cam)}
addEventListener('resize',ajusta);
casa.rotation.set(.1,-.6,0);ajusta();
function anima(t){
  t/=1000;
  casa.rotation.y=t*.45+mx*1.2;casa.rotation.x=.1+my*.5;
  casa.position.y=Math.sin(t*1.4)*.18;
  aneis.forEach((a,i)=>{a.rotation.z=t*(.3+i*.15);a.rotation.x=1.2+i*.5+Math.sin(t+i)*.2});
  po.rotation.y=t*.04;
  R.render(cena,cam);requestAnimationFrame(anima);
}
if(!calmo)requestAnimationFrame(anima);
}catch(e){console.warn('3D indisponível',e)}
