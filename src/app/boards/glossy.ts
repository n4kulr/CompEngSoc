import {
 BufferAttribute,CanvasTexture,Color,DirectionalLight,Group,HemisphereLight,Mesh,MeshBasicMaterial,MeshStandardMaterial,
 PCFShadowMap,PerspectiveCamera,PlaneGeometry,PMREMGenerator,Scene,SRGBColorSpace,TextureLoader,WebGLRenderer,
} from "three";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";

// The model is in board units: 7 x 3.66, origin at the centre, z up out of the board.
const BITS=[8,4,2,1];
const LED_X=[-2.6,-1.76,-.92,-.08];
const REST={x:-.46,y:-.1,z:.15};
const OFF=new Color("#75627e"), ON=new Color("#ffd21f"), GLOW=new Color("#ff9a00");

export type BoardScene=Awaited<ReturnType<typeof createBoardScene>>;

function label(w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void){
 const canvas=document.createElement("canvas");
 const scale=500;
 canvas.width=w*scale;
 canvas.height=h*scale;
 const context=canvas.getContext("2d")!;
 context.scale(scale/100,scale/100);
 const texture=new CanvasTexture(canvas);
 texture.colorSpace=SRGBColorSpace;
 texture.anisotropy=8;
 const mesh=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:texture,transparent:true}));
 const redraw=()=>{context.clearRect(0,0,w*100,h*100);draw(context);texture.needsUpdate=true};
 redraw();
 return {mesh,redraw};
}

function glowTexture(){
 const canvas=document.createElement("canvas");
 canvas.width=canvas.height=128;
 const context=canvas.getContext("2d")!;
 const gradient=context.createRadialGradient(64,64,20,64,64,64);
 gradient.addColorStop(0,"#ffd84acc");
 gradient.addColorStop(1,"#ffd84a00");
 context.fillStyle=gradient;
 context.fillRect(0,0,128,128);
 const texture=new CanvasTexture(canvas);
 texture.colorSpace=SRGBColorSpace;
 return texture;
}

/** Draws only while something is moving, so an idle page costs nothing. */
export async function createBoardScene(host:HTMLElement,start:number){
 const mono=getComputedStyle(host).fontFamily;
 const [gltf,print]=await Promise.all([
  new GLTFLoader().loadAsync("/board/glossy/board.glb"),
  new TextureLoader().loadAsync("/board/glossy/print.webp"),
  document.fonts.load(`700 30px ${mono}`),
 ]);
 const renderer=new WebGLRenderer({alpha:true,antialias:true});
 const canvas=renderer.domElement;
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=PCFShadowMap;

 const scene=new Scene();
 const pmrem=new PMREMGenerator(renderer);
 scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;
 scene.environmentIntensity=.22;
 pmrem.dispose();
 const camera=new PerspectiveCamera(14.6,1,1,60);
 camera.position.z=22;
 const key=new DirectionalLight("#fff6ea",1.75);
 key.position.set(-4,7,9);
 key.castShadow=true;
 key.shadow.mapSize.set(2048,2048);
 Object.assign(key.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:1,far:22});
 key.shadow.radius=3;
 key.shadow.normalBias=.015;
 scene.add(key,new HemisphereLight("#f3e6ff","#5b3a78",.55));

 // glTF is y-up; stand the board back up so it faces the camera.
 const model=gltf.scene;
 model.rotation.x=Math.PI/2;
 const board=new Group();
 board.add(model);
 scene.add(board);
 const part=(name:string)=>{
  const found=model.getObjectByName(name);
  if(!(found instanceof Mesh)) throw new Error(`board.glb has no ${name}`);
  return found as Mesh;
 };
 model.traverse(object=>{object.castShadow=object.receiveShadow=true});

 const face=part("face");
 const position=face.geometry.getAttribute("position");
 const uv=new Float32Array(position.count*2);
 for(let i=0;i<position.count;i++){
  uv[i*2]=position.getX(i)/7+.5;
  uv[i*2+1]=.5-position.getZ(i)/3.66;
 }
 face.geometry.setAttribute("uv",new BufferAttribute(uv,2));
 print.colorSpace=SRGBColorSpace;
 print.anisotropy=8;
 face.material=new MeshStandardMaterial({map:print,roughness:.95});

 // Matte plastics, so the key light doesn't grey them out.
 for(const [name,color] of [["chip","#2a2030"],["lcd","#211829"],["cap","#3d3046"]])
  part(name).material=new MeshStandardMaterial({color,roughness:.9});

 const halo=glowTexture();
 const leds=BITS.map((bit,i)=>{
  const material=new MeshStandardMaterial({roughness:.2});
  part("led"+bit).material=material;
  const glow=new Mesh(new PlaneGeometry(1.05,1.05),new MeshBasicMaterial({map:halo,transparent:true,depthWrite:false}));
  glow.position.set(LED_X[i],.75,.016);
  board.add(glow);
  return {bit,material,glow:glow.material,level:start&bit?1:0};
 });

 let count=start;
 const screen=label(1.86,.74,c=>{
  c.fillStyle="#0d0a11";
  c.fillRect(0,0,186,74);
  c.font=`700 30px ${mono}`;
  c.textBaseline="middle";
  const left=`${count.toString(2).padStart(4,"0")} = `, right=String(count);
  const x=(186-c.measureText(left+right).width)/2;
  c.fillStyle="#f6f1e9";
  c.fillText(left,x,38);
  c.fillStyle="#ffe15a";
  c.fillText(right,x+c.measureText(left).width,38);
 });
 screen.mesh.position.set(1.86,.75,.152);
 const marking=label(1.76,.52,c=>{
  c.font=`700 21px ${mono}`;
  c.textAlign="center";
  c.textBaseline="middle";
  c.fillStyle="#e5d9e8";
  c.fillText("74HC161",88,27);
 });
 marking.mesh.position.set(-1.34,-.75,.262);
 board.add(screen.mesh,marking.mesh);

 const cap=part("cap");
 const tilt={x:0,y:0}, aim={x:0,y:0};
 let press=0, held=false, frame=0, last=0, tap=0;

 function draw(now:number){
  const dt=Math.min((now-last)/1000,.05);
  last=now;
  let moving=false;
  const ease=(from:number,to:number,speed:number)=>{
   if(Math.abs(to-from)<.001) return to;
   moving=true;
   return from+(to-from)*(1-Math.exp(-speed*dt));
  };
  tilt.x=ease(tilt.x,aim.x,7);
  tilt.y=ease(tilt.y,aim.y,7);
  press=ease(press,held||now<tap?1:0,45);
  if(now<tap) moving=true;
  board.rotation.set(REST.x-tilt.y*.14,REST.y+tilt.x*.3,REST.z-tilt.x*.05);
  cap.position.y=-.09*press;
  for(const led of leds){
   led.level=ease(led.level,count&led.bit?1:0,45);
   led.material.color.lerpColors(OFF,ON,led.level);
   led.material.emissive.copy(GLOW).multiplyScalar(led.level*.3);
   led.glow.opacity=led.level*.6;
  }
  renderer.render(scene,camera);
  frame=moving?requestAnimationFrame(draw):0;
 }
 function wake(){
  if(frame) return;
  last=performance.now();
  frame=requestAnimationFrame(draw);
 }
 function resize(){
  const {clientWidth:w,clientHeight:h}=host;
  if(!w||!h) return;
  renderer.setSize(w,h,false);
  camera.aspect=w/h;
  camera.updateProjectionMatrix();
  // Setting the size clears the canvas, so redraw before the browser paints.
  cancelAnimationFrame(frame);
  last=performance.now();
  draw(last);
 }
 const observer=new ResizeObserver(resize);
 host.append(canvas);
 observer.observe(host);
 resize();
 canvas.addEventListener("webglcontextrestored",wake);

 return {
  setCount(next:number){
   if(next===count) return;
   count=next;
   tap=performance.now()+90;
   screen.redraw();
   wake();
  },
  /** Lean towards a point, each axis from -1 to 1. */
  lean(x:number,y:number){aim.x=x;aim.y=y;wake()},
  hold(down:boolean){held=down;wake()},
  dispose(){
   cancelAnimationFrame(frame);
   observer.disconnect();
   canvas.remove();
   renderer.dispose();
   renderer.forceContextLoss();
  },
 };
}
