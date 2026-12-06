import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const mount=document.querySelector('#game');
const gltfLoader=new GLTFLoader();
const skeletonAssetBase='https://cdn.jsdelivr.net/gh/KayKit-Game-Assets/KayKit-Character-Pack-Skeletons-1.0@main/addons/kaykit_character_pack_skeletons/Characters/gltf/';
const medievalAssetBase='https://cdn.jsdelivr.net/gh/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0@main/addons/kaykit_medieval_hexagon_pack/Assets/gltf/';
const worldAssetCache=new Map();
const scene=new THREE.Scene();scene.background=new THREE.Color(0x87919a);scene.fog=new THREE.FogExp2(0x87919a,.027);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,180);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc5d9ed,0x342b27,2));
const sun=new THREE.DirectionalLight(0xffd6a0,2.2);sun.position.set(-12,24,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const mat=(c,r=.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const stone=mat(0x55565a),dark=mat(0x252b33),moss=mat(0x354438),gold=mat(0xb28a48),wood=mat(0x503b2c),leaf=mat(0x344d3b),bone=mat(0xd1c5a5);
function makeGroundTexture(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#5b594b';x.fillRect(0,0,512,512);for(let i=0;i<12000;i++){const px=Math.random()*512,py=Math.random()*512,r=.5+Math.random()*3;x.fillStyle=Math.random()>.5?'rgba(25,34,27,.24)':'rgba(190,171,130,.17)';x.beginPath();x.ellipse(px,py,r*1.7,r,Math.random()*3,0,Math.PI*2);x.fill()}for(let i=0;i<220;i++){const px=Math.random()*512,py=Math.random()*512,r=3+Math.random()*12;x.fillStyle=Math.random()>.5?'rgba(37,48,39,.34)':'rgba(116,105,83,.25)';x.beginPath();x.ellipse(px,py,r*1.5,r,Math.random()*3,0,Math.PI*2);x.fill()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(18,18);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t}const groundTexture=makeGroundTexture();const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({map:groundTexture,color:0xc1b99f,roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
function box(x,y,z,sx,sy,sz,m,group=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;group.add(o);return o}
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.28*s,2.4*s,7),wood);trunk.position.y=1.2*s;trunk.castShadow=true;g.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.ConeGeometry((1.25-i*.2)*s,2.4*s,7),leaf);crown.position.y=(2.4+i*.75)*s;crown.castShadow=true;g.add(crown)}}
for(let i=0;i<35;i++){let x=(Math.random()-.5)*65,z=(Math.random()-.5)*65;if(Math.abs(x)<9&&Math.abs(z)<10)continue;tree(x,z,.7+Math.random()*.65)}
function placeWorldModel(path,x,z,scale,rotation=0){if(!worldAssetCache.has(path))worldAssetCache.set(path,gltfLoader.loadAsync(medievalAssetBase+path));worldAssetCache.get(path).then(gltf=>{const model=gltf.scene.clone(true);model.scale.setScalar(scale);model.position.set(x,0,z);model.rotation.y=rotation;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(model)}).catch(error=>{console.warn('Modelo de cenário não carregado:',path,error)})}
const naturePath='decoration/nature/';
[[-19,-18],[-12,-22],[-3,-20],[8,-23],[19,-18],[-22,-5],[-19,9],[-22,20],[-12,22],[1,21],[13,23],[22,15],[20,1],[17,-22]].forEach(([x,z],i)=>placeWorldModel(naturePath+'tree_single_A.gltf',x,z,4.1,i*.37));
[[-15,-15],[15,-17],[-20,13],[20,18],[-7,23],[7,-23]].forEach(([x,z],i)=>placeWorldModel(naturePath+'rock_single_A.gltf',x,z,5.2,i*.51));
placeWorldModel('buildings/blue/building_home_A_blue.gltf',-15,-5,5.8,.45);
placeWorldModel('buildings/blue/building_tavern_blue.gltf',15,-14,5.2,Math.PI);
placeWorldModel('buildings/blue/building_blacksmith_blue.gltf',16,10,5.4,-.7);
// Ancient broken walls and gate
for(let i=0;i<7;i++){box(-8+i*2.5,1.2,-9,2.2,2.4,.8,stone);if(i%2===0)box(-8+i*2.5,2.8,-9,.5,.7,1,dark)}
for(let i=0;i<6;i++)box(9,1.1,-7+i*2,1,2.2,2,stone);
box(0,.25,-12,8,.5,1.2,dark);for(let i=0;i<4;i++)box(-5+i*3.3,.7,-12,.35,1.4,.35,gold);
for(let i=0;i<18;i++){const x=(Math.random()-.5)*40,z=(Math.random()-.5)*40;if(Math.abs(x)<5&&Math.abs(z)<6)continue;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.45+Math.random()*.8,0),i%2?stone:moss);rock.position.set(x,.25,z);rock.rotation.set(Math.random(),Math.random(),Math.random());rock.castShadow=true;scene.add(rock)}
// Jogador: cavaleiro KayKit rigado, com animações de movimento e combate.
const hero=new THREE.Group();scene.add(hero);function makeAuraTexture(){const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');const gr=x.createRadialGradient(64,128,8,64,128,62);gr.addColorStop(0,'rgba(65,220,255,.38)');gr.addColorStop(.42,'rgba(35,145,255,.18)');gr.addColorStop(1,'rgba(20,90,255,0)');x.fillStyle=gr;x.fillRect(0,0,128,256);return new THREE.CanvasTexture(c)}const aura=new THREE.Sprite(new THREE.SpriteMaterial({map:makeAuraTexture(),color:0x65eaff,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false}));aura.position.set(0,1.35,-.45);aura.scale.set(2.25,3.3,1);aura.renderOrder=1;hero.add(aura);const auraRing=new THREE.Mesh(new THREE.TorusGeometry(.72,.025,8,48),new THREE.MeshBasicMaterial({color:0x55dcff,transparent:true,opacity:.72,blending:THREE.AdditiveBlending}));auraRing.rotation.x=Math.PI/2;auraRing.position.y=.06;hero.add(auraRing);const auraLight=new THREE.PointLight(0x36cfff,.85,4);auraLight.position.set(0,1.15,0);hero.add(auraLight);
let heroMixer=null,heroActions={},heroActiveAction=null,heroActionHold=0,sword=null;
function setHeroAction(key){const clip=heroActions[key];if(key==='attack')heroActionHold=Math.max(.55,clip?.duration||.55);if(!clip||!heroMixer)return;if(heroActiveAction&&heroActiveAction.getClip()===clip)return;const next=heroMixer.clipAction(clip);next.reset();const once=key==='attack'||key==='hit'||key==='death';next.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat,once?1:Infinity);next.clampWhenFinished=once;next.play();if(heroActiveAction)heroActiveAction.crossFadeTo(next,.14,false);heroActiveAction=next}
function makeHeroFallback(){const torso=box(0,1.45,0,.72,.85,.42,mat(0x414c5a),hero);box(0,1.55,-.23,.55,.55,.12,mat(0x8b9298),hero);const head=new THREE.Mesh(new THREE.SphereGeometry(.23,8,7),mat(0xb7a88b));head.position.y=2.12;hero.add(head);const helm=new THREE.Mesh(new THREE.ConeGeometry(.27,.48,6),dark);helm.position.y=2.37;hero.add(helm);for(const x of [-.48,.48]){const arm=box(x,1.48,0,.22,.72,.24,mat(0x737b83),hero);arm.rotation.z=x*.3;box(x,.48,0,.27,.85,.3,dark,hero)}sword=box(.58,1.15,-.05,.12,.9,.12,gold,hero);sword.rotation.z=-.25;box(-.58,1.35,-.05,.12,.72,.58,mat(0x293b51),hero)}
const knightUrl='https://cdn.jsdelivr.net/gh/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0@main/addons/kaykit_character_pack_adventures/Characters/gltf/Knight.glb';
gltfLoader.load(knightUrl,gltf=>{const model=gltf.scene;model.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(model);const height=Math.max(.01,bounds.max.y-bounds.min.y);const scale=1.95/height;model.scale.setScalar(scale);model.position.y=-bounds.min.y*scale;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});hero.add(model);heroMixer=new THREE.AnimationMixer(model);const clips=gltf.animations||[];const find=re=>clips.find(c=>re.test(c.name));heroActions={idle:find(/^Idle$/i)||find(/Idle/i),walk:find(/Running_A|Walking_A|Walking|Running/i),attack:find(/1H_Melee_Attack_Slice_Horizontal|1H_Melee_Attack_Chop/i),hit:find(/Hit_A/i),death:find(/Death_A/i)};setHeroAction('idle');toast('Cavaleiro 3D carregado')},undefined,error=>{console.error('Falha ao carregar cavaleiro KayKit:',error);makeHeroFallback();toast('Modelo do cavaleiro indisponível: usando visual provisório')});
function setEnemyAction(e,key){if(key==='hit')e.actionHold=.38;const clip=e.actions?.[key];if(!clip||!e.mixer)return;const current=e.activeAction;if(current&&current.getClip()===clip)return;const next=e.mixer.clipAction(clip);next.reset();const once=key==='hit'||key==='death';next.setLoop(once?THREE.LoopOnce:THREE.LoopRepeat,once?1:Infinity);next.clampWhenFinished=once;next.play();if(current)current.crossFadeTo(next,.16,false);e.activeAction=next}
function skeleton(x,z,file){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const e={g,hp:3,alive:true,cooldown:1+Math.random()*2,mixer:null,actions:{},activeAction:null,loaded:false,actionHold:0};gltfLoader.load(skeletonAssetBase+file,gltf=>{const model=gltf.scene;model.updateMatrixWorld(true);const bounds=new THREE.Box3().setFromObject(model);const height=Math.max(.01,bounds.max.y-bounds.min.y);const scale=1.8/height;model.scale.setScalar(scale);model.position.y=-bounds.min.y*scale;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.add(model);e.mixer=new THREE.AnimationMixer(model);const clips=gltf.animations||[];const find=re=>clips.find(c=>re.test(c.name));e.actions={idle:find(/idle/i),walk:find(/walk|run/i),hit:find(/hit/i),death:find(/death/i)};e.loaded=true;setEnemyAction(e,'idle')},undefined,error=>{console.error('Falha ao carregar personagem KayKit:',error);const fallbackMat=mat(0xd1c5a5);const b=(x,y,z,sx,sy,sz)=>box(x,y,z,sx,sy,sz,fallbackMat,g);b(0,1.35,0,.42,.65,.28);const skull=new THREE.Mesh(new THREE.SphereGeometry(.22,8,7),fallbackMat);skull.position.y=1.9;g.add(skull);for(const side of [-1,1]){b(side*.32,1.35,0,.14,.58,.15);b(side*.32,.48,0,.17,.75,.18)}e.loaded=true;toast('Modelo remoto indisponível: usando inimigo provisório.')});return e}
const enemies=[skeleton(4,-3,'Skeleton_Warrior.glb'),skeleton(-5,-5,'Skeleton_Rogue.glb'),skeleton(7,5,'Skeleton_Mage.glb')];
const state={x:0,z:3,yaw:0,moveX:0,moveY:0,camYaw:0,camPitch:.28,hp:100,xp:0,attack:0,jumpY:0,jumpVelocity:0};
function toast(t){const el=document.querySelector('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),1800)}
function jump(){if(state.jumpY>.02)return;state.jumpVelocity=6.2;toast('Salto!')}\nfunction attack(){if(state.attack>0)return;state.attack=.42;setHeroAction('attack');let target=null,dist=3;for(const e of enemies){if(!e.alive)continue;const d=hero.position.distanceTo(e.g.position);if(d<dist){dist=d;target=e}}if(target){const aim=target.g.position.clone().sub(hero.position);hero.rotation.y=Math.atan2(aim.x,aim.z);target.hp-=1+(gearState.weapon?1:0);target.g.rotation.y+=.5;setEnemyAction(target,'hit');if(target.hp<=0){target.alive=false;setEnemyAction(target,'death');setTimeout(()=>scene.remove(target.g),1600);dropLoot();awardXP(25);recordSkeletonDefeat();saveGame();toast('Esqueleto derrotado · +25 EXP');refreshProgress()}else toast('Golpe certeiro!')}else toast('Golpe no vazio')}
document.querySelector('#attack').addEventListener('pointerdown',e=>{e.preventDefault();attack()});\ndocument.querySelector('#jump').addEventListener('pointerdown',e=>{e.preventDefault();jump()});
addEventListener('keydown',e=>{if(['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key===' ' )jump();if(e.key.toLowerCase()==='f')attack()});
const keys={};addEventListener('keydown',e=>keys[e.key.toLowerCase()]=true);addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let drag=false,lastX=0,lastY=0;renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.45){drag=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)}});renderer.domElement.addEventListener('pointermove',e=>{if(!drag)return;state.camYaw-=(e.clientX-lastX)*.006;state.camPitch=THREE.MathUtils.clamp(state.camPitch+(e.clientY-lastY)*.003,-.05,.8);lastX=e.clientX;lastY=e.clientY});renderer.domElement.addEventListener('pointerup',()=>drag=false);
const joy=document.querySelector('#joystick'),stick=document.querySelector('#stick');let joyId=null;joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);moveJoy(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)moveJoy(e)});function moveJoy(e){const r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.min(34,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);state.moveX=Math.cos(a)*len/34;state.moveY=Math.sin(a)*len/34;stick.style.transform='translate('+state.moveX*28+'px,'+state.moveY*28+'px)'}function endJoy(){joyId=null;state.moveX=state.moveY=0;stick.style.transform=''}joy.addEventListener('pointerup',endJoy);joy.addEventListener('pointercancel',endJoy);
const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+state.moveX,iz=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+state.moveY;const len=Math.hypot(ix,iz);if(len>.08){ix/=Math.max(1,len);iz/=Math.max(1,len);const ca=Math.cos(state.camYaw),sa=Math.sin(state.camYaw);const dx=ix*ca+iz*sa,dz=-ix*sa+iz*ca;state.x+=dx*dt*4;state.z+=dz*dt*4;hero.rotation.y=Math.atan2(dx,dz)}state.jumpVelocity-=16*dt;state.jumpY=Math.max(0,state.jumpY+state.jumpVelocity*dt);if(state.jumpY===0)state.jumpVelocity=0;hero.position.y=state.jumpY+(len>.08?Math.abs(Math.sin(performance.now()*.012))*.035:0);state.x=THREE.MathUtils.clamp(state.x,-22,22);state.z=THREE.MathUtils.clamp(state.z,-22,22);hero.position.x=state.x;hero.position.z=state.z;if(heroMixer)heroMixer.update(dt);if(heroActionHold>0)heroActionHold-=dt;else setHeroAction(len>.08?'walk':'idle');state.attack=Math.max(0,state.attack-dt);if(state.attack>0&&sword){sword.rotation.z=-.25-Math.sin((.42-state.attack)/.42*Math.PI)*1.25}else if(sword)sword.rotation.z=-.25;for(const e of enemies){if(e.mixer)e.mixer.update(dt);if(!e.alive)continue;e.cooldown-=dt;const delta=hero.position.clone().sub(e.g.position);const d=delta.length();if(e.actionHold>0){e.actionHold-=dt}else if(e.loaded&&d>1.7&&d<15){delta.normalize();e.g.position.addScaledVector(delta,dt*.9);e.g.rotation.y=Math.atan2(delta.x,delta.z);setEnemyAction(e,'walk')}else if(e.loaded){setEnemyAction(e,'idle')}if(d<1.7&&e.cooldown<=0){e.cooldown=1.7;setEnemyAction(e,'hit');const defense=(gearState.armor?2:0)+(gearState.shield?1:0)+(gearState.helmet?1:0);const incoming=Math.max(2,7-defense);state.hp=Math.max(0,state.hp-incoming);document.querySelector('#hpbar').style.width=state.hp+'%';toast(state.hp?'O esqueleto atingiu você!':'Você caiu. Recomece a exploração.');if(state.hp<=0){state.x=0;state.z=3;state.hp=100;document.querySelector('#hpbar').style.width='100%';saveGame();toast('Você se recuperou no início das ruínas.')}else saveGame();}}const target=new THREE.Vector3(state.x,1.5,state.z);const offset=new THREE.Vector3(Math.sin(state.camYaw)*8,4+state.camPitch*4,Math.cos(state.camYaw)*8);camera.position.lerp(target.clone().add(offset),.09);camera.lookAt(target);renderer.render(scene,camera)}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
document.querySelector('#sound').onclick=()=>toast('Áudio ambiente será adicionado na próxima etapa');

let potionCooldown=0, whirlwindCooldown=0, dashCooldown=0;
function usePotion(){
  if(potionCooldown>0){toast('Poção recarregando');return}
  if(state.hp>=100){toast('Sua vida já está completa');return}
  if(inventory.potion<=0){toast('Você não tem poções');return}
  inventory.potion--;state.hp=Math.min(100,state.hp+35);potionCooldown=8;
  document.querySelector('#hpbar').style.width=state.hp+'%';
  renderInventory();saveGame();toast('Poção usada · +35 de vida');
}
function whirlwind(){
  if(whirlwindCooldown>0){toast('Golpe giratório recarregando');return}
  whirlwindCooldown=5;state.attack=.5;setHeroAction('attack');
  let hits=0;
  for(const e of enemies){
    if(!e.alive||hero.position.distanceTo(e.g.position)>4)continue;
    e.hp-=1+(gearState.weapon?1:0);hits++;setEnemyAction(e,'hit');
    if(e.hp<=0){
      e.alive=false;setEnemyAction(e,'death');dropLoot();awardXP(25);recordSkeletonDefeat();
      setTimeout(()=>scene.remove(e.g),1600);
    }
  }
  document.querySelector('.xp i').style.width=state.xp+'%';saveGame();
  refreshProgress()
  toast(hits?'Golpe giratório · '+hits+' inimigo(s) atingido(s)':'Nenhum inimigo ao alcance');
}
function dash(){
  if(dashCooldown>0){toast('Investida recarregando');return}
  dashCooldown=3;
  const forward=new THREE.Vector3(Math.sin(hero.rotation.y),0,Math.cos(hero.rotation.y));
  state.x=THREE.MathUtils.clamp(state.x+forward.x*3,-22,22);
  state.z=THREE.MathUtils.clamp(state.z+forward.z*3,-22,22);
  toast('Investida!');
}
document.querySelector('#skill-potion')?.addEventListener('click',usePotion);
document.querySelector('#skill-spin')?.addEventListener('click',whirlwind);
document.querySelector('#skill-dash')?.addEventListener('click',dash);
addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(e.key==='1')usePotion();
  if(e.key==='2')whirlwind();
  if(e.key==='3')dash();
});

// Atualiza recargas sem depender de ações do jogador.
const skillClock=new THREE.Clock();
function updateSkillCooldowns(){
  const elapsed=Math.min(skillClock.getDelta(),.1);
  potionCooldown=Math.max(0,potionCooldown-elapsed);
  whirlwindCooldown=Math.max(0,whirlwindCooldown-elapsed);
  dashCooldown=Math.max(0,dashCooldown-elapsed);
  requestAnimationFrame(updateSkillCooldowns);
}
requestAnimationFrame(updateSkillCooldowns);

/* Equipamentos visuais provisórios: peças 3D acopladas ao personagem.
   Podem ser trocadas individualmente pelo painel de equipamento. */
const gearRoot=new THREE.Group();hero.add(gearRoot);
const gearMaterials={
 steel:new THREE.MeshStandardMaterial({color:0x526273,metalness:.78,roughness:.3}),
 dark:new THREE.MeshStandardMaterial({color:0x202a38,metalness:.55,roughness:.4}),
 gold:new THREE.MeshStandardMaterial({color:0xc49a4c,metalness:.8,roughness:.25}),
 leather:new THREE.MeshStandardMaterial({color:0x493326,roughness:.85}),
 wing:new THREE.MeshStandardMaterial({color:0xddd6c2,roughness:.8,side:THREE.DoubleSide})
};
const gearParts={};
function gearMesh(name,geometry,material,pos,rot=[0,0,0]){
 const mesh=new THREE.Mesh(geometry,material);mesh.position.set(...pos);mesh.rotation.set(...rot);
 mesh.castShadow=true;mesh.receiveShadow=true;gearRoot.add(mesh);gearParts[name]=mesh;return mesh;
}
function buildGear(){
 // Couraça frontal e placas de ombro.
 gearMesh('armor',new THREE.CylinderGeometry(.37,.31,.66,8,1,true),gearMaterials.steel,[0,1.12,.12],[0,0,0]);
 gearMesh('armorTrim',new THREE.TorusGeometry(.34,.045,6,8),gearMaterials.gold,[0,1.43,.12],[0,0,0]);
 gearMesh('shoulderL',new THREE.SphereGeometry(.22,8,6),gearMaterials.gold,[-.43,1.43,.06]);
 gearMesh('shoulderR',new THREE.SphereGeometry(.22,8,6),gearMaterials.gold,[.43,1.43,.06]);
 // Elmo com crista.
 gearMesh('helmet',new THREE.SphereGeometry(.27,10,8,0,Math.PI*2,0,Math.PI*.58),gearMaterials.steel,[0,1.83,.02]);
 gearMesh('helmRidge',new THREE.ConeGeometry(.09,.34,5),gearMaterials.gold,[0,2.08,.02]);
 // Escudo à esquerda e espada à direita.
 gearMesh('shield',new THREE.CylinderGeometry(.32,.28,.09,6),gearMaterials.dark,[-.53,.94,.16],[Math.PI/2,0,-.12]);
 gearMesh('shieldBoss',new THREE.SphereGeometry(.105,8,6),gearMaterials.gold,[-.53,.94,.22]);
 const blade=gearMesh('blade',new THREE.BoxGeometry(.085,.78,.055),gearMaterials.steel,[.51,1.02,.16],[0,0,-.12]);
 gearMesh('bladeGuard',new THREE.BoxGeometry(.32,.07,.1),gearMaterials.gold,[.51,.64,.16]);
 gearMesh('bladeGrip',new THREE.CylinderGeometry(.045,.045,.22,6),gearMaterials.leather,[.51,.49,.16]);
 // Asas emplumadas em duas camadas, atrás do tronco.
 for(const side of [-1,1]){
   const wing=new THREE.Group();wing.position.set(side*.22,1.34,-.22);wing.rotation.z=side*.22;gearRoot.add(wing);
   for(let j=0;j<5;j++){
     const feather=new THREE.Mesh(new THREE.CapsuleGeometry(.075,.42+j*.045,3,5),gearMaterials.wing);
     feather.position.set(side*(.18+j*.105),.12+j*.13,-.025*j);
     feather.rotation.z=side*(-.45-j*.09);feather.castShadow=true;wing.add(feather);
   }
   gearParts[side<0?'wingL':'wingR']=wing;
 }
}
buildGear();
const saveKey='ashenfall-save-v1';
function readSave(){try{return JSON.parse(localStorage.getItem(saveKey)||'{}')}catch(error){return {}}}
const savedGame=readSave();
const gearState={helmet:false,armor:false,wings:false,weapon:true,shield:true,...(savedGame.gear||{})};
const loot={bone:0,coin:0,...(savedGame.loot||{})};
const inventory={potion:3,...(savedGame.inventory||{})};
const unlockedGear={helmet:false,armor:false,wings:false,weapon:true,shield:true,...(savedGame.unlockedGear||{})};
if(Number.isFinite(savedGame.xp))state.xp=THREE.MathUtils.clamp(savedGame.xp,0,99);
if(Number.isFinite(savedGame.hp))state.hp=THREE.MathUtils.clamp(savedGame.hp,1,100);
let playerLevel=Math.max(1,Number(savedGame.level)||1);let questProgress=Math.max(0,Number(savedGame.questProgress)||0);let questDone=!!savedGame.questDone;
function saveGame(){try{localStorage.setItem(saveKey,JSON.stringify({gear:gearState,loot,inventory,unlockedGear,xp:state.xp,hp:state.hp,level:playerLevel,questProgress,questDone}))}catch(error){console.warn('Não foi possível salvar a progressão local:',error)}}
function updateGearStats(){
 const damage=1+(gearState.weapon?1:0);
 const defense=(gearState.armor?2:0)+(gearState.shield?1:0)+(gearState.helmet?1:0);
 const d=document.querySelector('#gear-damage'),f=document.querySelector('#gear-defense');
 if(d)d.textContent=damage;if(f)f.textContent=defense;
}
function updateLoot(){
 const bone=document.querySelector('#loot-bone'),coin=document.querySelector('#loot-coin');
 if(bone)bone.textContent=loot.bone;if(coin)coin.textContent=loot.coin;
}
let inventoryCategory='all',inventorySelection='potion';
const itemInfo={potion:{name:'Poção de vida',icon:'⚗️',type:'Consumível',description:'Recupera até 35 pontos de vida. Recarga de 8 segundos.',category:'consumable'},helmet:{name:'Elmo de ferro',icon:'⛑️',type:'Equipamento · Cabeça',description:'Reduz o dano recebido.',category:'gear'},armor:{name:'Armadura de ferro',icon:'🛡️',type:'Equipamento · Peitoral',description:'Uma couraça reforçada que aumenta sua defesa.',category:'gear'},wings:{name:'Asas antigas',icon:'🪽',type:'Equipamento · Costas',description:'Relíquia antiga envolta em energia.',category:'gear'},weapon:{name:'Espada de aço',icon:'⚔️',type:'Equipamento · Arma',description:'Aumenta o dano causado aos esqueletos.',category:'gear'},shield:{name:'Escudo reforçado',icon:'🔰',type:'Equipamento · Mão secundária',description:'Reduz o dano recebido.',category:'gear'},bone:{name:'Fragmento ósseo',icon:'🦴',type:'Material',description:'Pode ser vendido ao comerciante.',category:'material'},coin:{name:'Moedas antigas',icon:'🪙',type:'Moeda',description:'Use na ferraria para comprar itens.',category:'material'}};
const itemArt={
 helmet:'<path d="M19 48Q17 20 48 13Q79 20 77 48L70 57H26Z"/><path d="M25 43H71M48 14V7L57 16M27 57L22 66H74L69 57"/><path d="M38 28L48 22L58 28"/>',
 armor:'<path d="M31 17L42 11H54L65 17L79 31L68 45L62 38V78H34V38L28 45L17 31Z"/><path d="M34 38L48 46L62 38M48 46V78M38 21L48 29L58 21"/><path d="M40 55H56"/>',
 wings:'<path d="M46 43Q23 6 10 20Q13 48 39 58Q17 54 18 76Q39 72 48 56Q57 72 78 76Q83 54 57 58Q83 48 86 20Q73 6 50 43Z"/><path d="M46 49L26 25M43 57L25 55M52 49L72 25M55 57L73 55"/>',
 weapon:'<path d="M58 10L78 5L72 25L47 57L39 49Z"/><path d="M34 54L47 67M25 64L39 50M31 72L49 54"/><path d="M59 14L68 23"/>',
 shield:'<path d="M48 8L78 19V43Q75 68 48 84Q21 68 18 43V19Z"/><path d="M48 15V76M26 25L70 25M31 54L48 68L65 54"/><path d="M48 29L55 40L48 51L41 40Z"/>',
 potion:'<path d="M39 12H57V25L65 34V73Q48 86 31 73V34L39 25Z"/><path d="M39 19H57M34 53Q48 44 62 53V72Q48 82 34 72Z"/><path d="M42 60L48 54L54 60"/>',
 bone:'<path d="M27 27Q16 13 9 24Q4 34 18 39L61 69Q66 84 78 77Q89 68 75 59L35 30Q36 16 27 27Z"/><path d="M22 35L68 68"/>',
 coin:'<circle cx="48" cy="48" r="34"/><circle cx="48" cy="48" r="25"/><path d="M57 32Q47 24 39 33Q33 40 48 47Q63 54 56 64Q49 72 37 63M48 25V71"/>'
};
function itemIcon(id,extra=''){return '<svg class="item-art '+extra+'" viewBox="0 0 96 96" aria-hidden="true"><defs><linearGradient id="metal-'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f3e3b0"/><stop offset=".42" stop-color="#a9c5d4"/><stop offset="1" stop-color="#526f87"/></linearGradient></defs><g fill="url(#metal-'+id+')" stroke="#e4f6ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+(itemArt[id]||itemArt.coin)+'</g></svg>'}
function inventoryOwned(){const a=[];if(inventory.potion>0)a.push({id:'potion',count:inventory.potion});for(const slot of ['helmet','armor','wings','weapon','shield'])if(unlockedGear[slot])a.push({id:slot,count:1});if(loot.bone>0)a.push({id:'bone',count:loot.bone});if(loot.coin>0)a.push({id:'coin',count:loot.coin});return a}
function inventoryAction(){if(inventorySelection==='potion'){usePotion();return}if(['helmet','armor','wings','weapon','shield'].includes(inventorySelection)){setGear(inventorySelection,!gearState[inventorySelection]);return}if(inventorySelection==='bone')toast('Leve os fragmentos ao comerciante para vender.');if(inventorySelection==='coin')toast('Use suas moedas na ferraria.')}
function renderInventory(){
 const root=document.querySelector('#bag-items');if(!root)return;const owned=inventoryOwned();
 const visible=owned.filter(o=>inventoryCategory==='all'||(inventoryCategory==='gear'&&itemInfo[o.id].category==='gear')||(inventoryCategory==='material'&&itemInfo[o.id].category==='material')||(inventoryCategory==='consumable'&&itemInfo[o.id].category==='consumable'));
 if(!visible.some(o=>o.id===inventorySelection))inventorySelection=visible[0]?.id||'';root.innerHTML='';
 if(!visible.length)root.innerHTML='<div class="inventory-empty">Nenhum item nesta categoria.</div>';
 for(const entry of visible){const info=itemInfo[entry.id],card=document.createElement('button');card.type='button';card.className='inventory-slot'+(entry.id===inventorySelection?' selected':'')+(['helmet','armor','wings','weapon','shield'].includes(entry.id)&&gearState[entry.id]?' equipped':'');
 card.innerHTML=itemIcon(entry.id)+'<span class="item-name">'+info.name+'</span><small>×'+entry.count+'</small>';card.addEventListener('click',()=>{inventorySelection=entry.id;renderInventory()});root.appendChild(card)}
 const info=itemInfo[inventorySelection],detail=document.querySelector('#inventory-detail');if(detail){if(!info)detail.innerHTML='<b>Mochila vazia</b><p>Derrote inimigos para encontrar itens.</p>';else{const isGear=info.category==='gear',equipped=isGear&&gearState[inventorySelection];detail.innerHTML=''+itemIcon(inventorySelection,'detail-art')+'<div class="detail-copy"><small>'+info.type+'</small><b>'+info.name+'</b><p>'+info.description+'</p></div><button id="inventory-action">'+(inventorySelection==='potion'?'USAR POÇÃO':isGear?(equipped?'REMOVER':'EQUIPAR'):'DETALHES')+'</button>';detail.querySelector('#inventory-action').addEventListener('click',inventoryAction)}}
 const paper=document.querySelector('#inventory-equipment');if(paper){const slots=[['helmet','CABEÇA'],['armor','PEITORAL'],['wings','COSTAS'],['weapon','ARMA'],['shield','ESCUDO']];paper.innerHTML=slots.map(([id,label])=>'<div class="paper-slot '+(gearState[id]?'is-equipped':'')+'"><small>'+label+'</small>'+(unlockedGear[id]?itemIcon(id):'<span class="slot-locked">?</span>')+'<b>'+(gearState[id]?'EQUIPADO':unlockedGear[id]?'DISPONÍVEL':'BLOQUEADO')+'</b></div>').join('')}
  const count=document.querySelector('#inventory-count');if(count)count.textContent=owned.length+' tipos de item';
}
function dropLoot(){
 loot.bone+=1;if(Math.random()<.55)loot.coin+=1;
 if(Math.random()<.2)inventory.potion+=1;
 const locked=Object.keys(unlockedGear).filter(slot=>!unlockedGear[slot]);
 if(locked.length&&Math.random()<.35){
  const slot=locked[Math.floor(Math.random()*locked.length)];unlockedGear[slot]=true;
  toast('Equipamento encontrado: '+({helmet:'Elmo',armor:'Armadura',wings:'Asas',weapon:'Espada',shield:'Escudo'}[slot]));
 }else toast('Itens encontrados · fragmento ósseo');
 updateLoot();renderInventory();saveGame();
}
function applyInitialGear(){
 for(const slot of Object.keys(gearState)){
  const names={helmet:['helmet','helmRidge'],armor:['armor','armorTrim','shoulderL','shoulderR'],wings:['wingL','wingR'],weapon:['blade','bladeGuard','bladeGrip'],shield:['shield','shieldBoss']};
  for(const name of names[slot])if(gearParts[name])gearParts[name].visible=gearState[slot];
  const button=document.querySelector('[data-gear="'+slot+'"]');
  if(button){button.disabled=!unlockedGear[slot];button.classList.toggle('equipped',gearState[slot]);button.setAttribute('aria-pressed',String(gearState[slot]))}
 }
 updateGearStats();updateLoot();renderInventory();
 const hp=document.querySelector('#hpbar'),xp=document.querySelector('.xp i');
 if(hp)hp.style.width=state.hp+'%';if(xp)xp.style.width=state.xp+'%';
 saveGame();
}
function setGear(slot,on){
 if(!unlockedGear[slot]){toast('Você ainda não encontrou este equipamento');return}
 gearState[slot]=on;
 const names={helmet:['helmet','helmRidge'],armor:['armor','armorTrim','shoulderL','shoulderR'],wings:['wingL','wingR'],weapon:['blade','bladeGuard','bladeGrip'],shield:['shield','shieldBoss']};
 for(const name of names[slot]||[]){if(gearParts[name])gearParts[name].visible=on}
 const button=document.querySelector('[data-gear="'+slot+'"]');
 if(button){button.classList.toggle('equipped',on);button.setAttribute('aria-pressed',String(on))}
 updateGearStats();renderInventory();saveGame();
 toast((on?'Equipado: ':'Removido: ')+({helmet:'Elmo',armor:'Armadura',wings:'Asas',weapon:'Espada',shield:'Escudo'}[slot]));
}
document.querySelectorAll('[data-gear]').forEach(button=>{
 const slot=button.dataset.gear;
 button.addEventListener('click',()=>setGear(slot,!gearState[slot]));
});
applyInitialGear();
const inventoryPanel=document.querySelector('#inventory-panel');
document.querySelector('#inventory-toggle')?.addEventListener('click',()=>{inventoryPanel.hidden=!inventoryPanel.hidden;if(!inventoryPanel.hidden)renderInventory()});
document.querySelector('#inventory-close')?.addEventListener('click',()=>inventoryPanel.hidden=true);
document.querySelectorAll('[data-inventory-category]').forEach(button=>button.addEventListener('click',()=>{inventoryCategory=button.dataset.inventoryCategory;document.querySelectorAll('[data-inventory-category]').forEach(b=>b.classList.toggle('active',b===button));renderInventory()}));

/* Comerciante da ferraria e economia local */
const merchant=new THREE.Group();merchant.position.set(12.2,0,9.2);scene.add(merchant);
const merchantBody=new THREE.Mesh(new THREE.CylinderGeometry(.28,.34,.95,8),mat(0x51402f));merchantBody.position.y=.72;merchant.add(merchantBody);
const merchantHead=new THREE.Mesh(new THREE.SphereGeometry(.23,8,7),mat(0xb99a78));merchantHead.position.y=1.38;merchant.add(merchantHead);
const merchantHood=new THREE.Mesh(new THREE.ConeGeometry(.3,.42,8),mat(0x273b38));merchantHood.position.y=1.66;merchant.add(merchantHood);
const merchantSign=new THREE.Mesh(new THREE.BoxGeometry(.8,.45,.08),gold);merchantSign.position.set(0,1.95,.05);merchant.add(merchantSign);
const shopPanel=document.querySelector('#shop-panel');
const shopHint=document.querySelector('#shop-hint');
function refreshShop(){
 const coins=document.querySelector('#shop-coins'),bones=document.querySelector('#shop-bones');
 if(coins)coins.textContent=loot.coin;if(bones)bones.textContent=loot.bone;
 document.querySelectorAll('[data-buy]').forEach(b=>b.disabled=loot.coin<Number(b.dataset.price));
 const sell=document.querySelector('[data-sell-bones]');if(sell)sell.disabled=loot.bone<1;
}
function buyItem(item,price){
 if(loot.coin<price){toast('Moedas insuficientes');return}
 loot.coin-=price;
 if(item==='potion')inventory.potion++;
 else {unlockedGear[item]=true;renderInventory();applyInitialGear()}
 saveGame();updateLoot();renderInventory();refreshShop();
 toast(item==='potion'?'Poção comprada': 'Novo equipamento desbloqueado!');
}
function sellBones(){
 if(loot.bone<1){toast('Você não tem fragmentos para vender');return}
 const amount=loot.bone;loot.bone=0;loot.coin+=amount*2;
 updateLoot();refreshShop();saveGame();toast('Fragmentos vendidos · +'+amount*2+' moedas');
}
document.querySelectorAll('[data-buy]').forEach(button=>button.addEventListener('click',()=>buyItem(button.dataset.buy,Number(button.dataset.price))));
document.querySelector('[data-sell-bones]')?.addEventListener('click',sellBones);
document.querySelector('#shop-close')?.addEventListener('click',()=>{shopPanel.hidden=true});
function updateShopProximity(){
 const near=Math.hypot(state.x-merchant.position.x,state.z-merchant.position.z)<3.4;
 shopHint.hidden=!near;
 if(!near)shopPanel.hidden=true;
 requestAnimationFrame(updateShopProximity);
}
document.querySelector('#shop-open')?.addEventListener('click',()=>{if(shopHint.hidden)return;shopPanel.hidden=false;refreshShop()});
updateShopProximity();

/* Sistema de missões e níveis */
const elder=new THREE.Group();elder.position.set(-3.8,0,1.4);scene.add(elder);
const elderRobe=new THREE.Mesh(new THREE.CylinderGeometry(.3,.38,1.05,8),mat(0x38434b));elderRobe.position.y=.78;elder.add(elderRobe);
const elderHead=new THREE.Mesh(new THREE.SphereGeometry(.22,8,7),mat(0xb99a78));elderHead.position.y=1.48;elder.add(elderHead);
const elderHood=new THREE.Mesh(new THREE.ConeGeometry(.29,.4,8),mat(0x4b3b32));elderHood.position.y=1.72;elder.add(elderHood);
const elderStaff=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,1.8,6),wood);elderStaff.position.set(.42,.9,0);elderStaff.rotation.z=-.08;elder.add(elderStaff);
const levelLabel=document.querySelector('.playername span');
function refreshProgress(){
 if(levelLabel)levelLabel.textContent='NV. '+String(playerLevel).padStart(2,'0');
 const bar=document.querySelector('.xp i');if(bar)bar.style.width=state.xp+'%';
 const title=document.querySelector('.quest b'),desc=document.querySelector('.quest span');
 if(title)title.textContent=questDone?'O pedido do ancião · concluído':'A promessa do ancião';
 if(desc)desc.textContent=questDone?'Missão concluída. Explore o vale e continue lutando.':'Derrote '+Math.max(0,3-questProgress)+' esqueletos ('+questProgress+'/3).';
}
function awardXP(amount){
 state.xp+=amount;
 while(state.xp>=100){state.xp-=100;playerLevel++;loot.coin+=3;toast('Nível '+playerLevel+' alcançado · +3 moedas!')}
 refreshProgress();updateLoot();saveGame();
}
function recordSkeletonDefeat(){
 if(questDone)return;
 questProgress=Math.min(3,questProgress+1);refreshProgress();
 if(questProgress>=3){
  questDone=true;loot.coin+=10;inventory.potion+=2;awardXP(50);
  toast('Missão concluída · +10 moedas e 2 poções!');
 }else saveGame();
}
const elderHint=document.querySelector('#elder-hint'),dialogPanel=document.querySelector('#dialog-panel');
function openElderDialog(){
 const text=document.querySelector('#dialog-text'),action=document.querySelector('#quest-action');
 if(questDone){text.textContent='Você cumpriu sua promessa. O vale respira um pouco mais tranquilo. Continue fortalecendo-se, viajante.';action.textContent='FECHAR';}
 else if(questProgress===0){text.textContent='As ruínas despertaram os mortos. Derrote três esqueletos que rondam o vale. Trago uma recompensa: moedas antigas, poções e experiência.';action.textContent='ACEITAR MISSÃO';}
 else{text.textContent='Os mortos ainda rondam as ruínas. Você derrotou '+questProgress+' de 3 esqueletos. Volte quando terminar.';action.textContent='ENTENDI';}
 dialogPanel.hidden=false;
}
document.querySelector('#elder-talk')?.addEventListener('click',openElderDialog);
document.querySelector('#dialog-close')?.addEventListener('click',()=>dialogPanel.hidden=true);
document.querySelector('#quest-action')?.addEventListener('click',()=>{
 if(questProgress===0&&!questDone)toast('Missão aceita · derrote 3 esqueletos');
 dialogPanel.hidden=true;refreshProgress();saveGame();
});
function updateElderProximity(){
 const near=Math.hypot(state.x-elder.position.x,state.z-elder.position.z)<3.2;
 elderHint.hidden=!near;
 requestAnimationFrame(updateElderProximity);
}
updateElderProximity();refreshProgress();
