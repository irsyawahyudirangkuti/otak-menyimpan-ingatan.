import React, {useMemo} from "react";
import {ThreeCanvas} from "@remotion/three";
import {useLoader} from "@react-three/fiber";
import {useCurrentFrame} from "remotion";
import * as THREE from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {staticFile} from "remotion";

const Fire:React.FC<{frame:number}> = ({frame}) => {
  const t=frame/30;
  const flicker=0.88+0.12*Math.sin(t*13)+0.07*Math.sin(t*23);
  return <group position={[0,-1.65,0.3]}>
    <mesh position={[0,-0.2,0]} rotation={[0,0,0.4]}><cylinderGeometry args={[0.11,0.15,1.2,8]}/><meshStandardMaterial color="#4a2412"/></mesh>
    <mesh position={[0.28,-0.2,0]} rotation={[0,0,-0.4]}><cylinderGeometry args={[0.11,0.15,1.15,8]}/><meshStandardMaterial color="#613116"/></mesh>
    {[0,1,2].map(i=><mesh key={i} position={[(i-1)*0.12,0.18+(i%2)*0.12,0]} scale={[0.23*flicker,0.48*flicker,0.2*flicker]}>
      <coneGeometry args={[1,2.1,9]}/><meshStandardMaterial color={i===1?"#ffd36b":"#ff702d"} emissive={i===1?"#ffb12e":"#f04b17"} emissiveIntensity={1.8} transparent opacity={0.92}/>
    </mesh>)}
    <pointLight position={[0,0.35,0.2]} color="#ff8a32" intensity={5+2*Math.sin(t*12)} distance={8}/>
    {Array.from({length:12},(_,i)=><mesh key={i} position={[Math.sin(i*2.4+t*0.8)*0.55,0.55+((i*0.31+t*0.42)%2.1),Math.cos(i*2.4)*0.25]}>
      <sphereGeometry args={[0.025+(i%3)*0.01,8,6]}/><meshBasicMaterial color={i%2?"#ffb347":"#ffe7a0"}/>
    </mesh>)}
  </group>;
};

const AnimatedWorld:React.FC<{scene:number;frame:number}> = ({scene,frame})=>{
  const nara=useLoader(GLTFLoader,staticFile("models/nara.glb"));
  const forest=useLoader(GLTFLoader,staticFile("models/forest.glb"));
  const char=useMemo(()=>nara.scene.clone(true),[nara]);
  const woods=useMemo(()=>forest.scene.clone(true),[forest]);
  const t=frame/30, walk=Math.sin(t*7)*0.18;
  const armL=char.getObjectByName("arm_L"), armR=char.getObjectByName("arm_R");
  const legL=char.getObjectByName("leg_L"), legR=char.getObjectByName("leg_R");
  if(armL) armL.rotation.x=Math.sin(t*7)*0.22+(scene>=2?-0.42:0);
  if(armR) armR.rotation.x=-Math.sin(t*7)*0.22+(scene>=2?0.28:0);
  if(legL) legL.rotation.x=walk;
  if(legR) legR.rotation.x=-walk;
  char.position.set(scene===0?-1.0:scene===5?0.15:-0.65,-0.2,scene===0?0.5:0.3);
  char.rotation.y=scene===0?0.25:scene===5?-0.15:0.1;
  char.scale.setScalar(0.88);
  woods.position.set(0,-1.7,-2.8);
  woods.scale.setScalar(0.95);
  return <group>
    <primitive object={woods}/>
    <group position={[0,0,0]}>
      <primitive object={char}/>
    </group>
    {(scene>=1)&&<Fire frame={frame}/>}
  </group>;
};

export const FireScene3D:React.FC<{scene:number;frame:number}> = ({scene,frame})=>(
  <div style={{width:"100%",height:"100%"}}>
    <ThreeCanvas width={900} height={1600} camera={{position:[0,1.2,8.8],fov:38}} shadows>
      <color attach="background" args={[scene===0?"#152234":scene>=1?"#171d2a":"#182638"]}/>
      <fog attach="fog" args={[scene===0?"#182638":"#30251f",7,23]}/>
      <ambientLight intensity={scene===0?0.35:0.65}/>
      <directionalLight position={[-4,7,5]} intensity={scene===0?0.7:1.25} color={scene===0?"#8ca8c7":"#ffd59b"}/>
      <pointLight position={[0,1,3]} color="#ff9a42" intensity={scene>=1?scene===1?2.4:1.7:0.15} distance={13}/>
      <AnimatedWorld scene={scene} frame={frame}/>
    </ThreeCanvas>
  </div>
);
