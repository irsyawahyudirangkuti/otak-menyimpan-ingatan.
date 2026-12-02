import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { ThreeElements } from "@react-three/fiber";
import * as THREE from "three";

type GroupProps = ThreeElements["group"];
const cyan = "#6CF4ED";
const violet = "#9C83FF";
const skin = "#B87962";

const Face: React.FC<{wire?: boolean; scan?: number; scale?: number}> = ({wire=false, scan=0, scale=1}) => {
  const marks: [number,number,number][] = [
    [-0.42,0.42,0.72],[0.42,0.42,0.72],[-0.48,0.05,0.72],[0.48,0.05,0.72],
    [-0.28,-0.45,0.67],[0,-0.55,0.77],[0.28,-0.45,0.67],[-0.34,-0.82,0.55],
    [0,-0.92,0.65],[0.34,-0.82,0.55],[0,0.1,0.82]
  ];
  return <group scale={scale}>
    <mesh scale={[1,1.28,0.78]} castShadow>
      <sphereGeometry args={[1,64,64]}/>
      <meshStandardMaterial color={skin} roughness={0.42} metalness={0.08}/>
    </mesh>
    <mesh position={[-0.34,0.28,0.68]} scale={[0.19,0.105,0.09]}>
      <sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#F5E8DD" roughness={0.25}/>
    </mesh>
    <mesh position={[0.34,0.28,0.68]} scale={[0.19,0.105,0.09]}>
      <sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#F5E8DD" roughness={0.25}/>
    </mesh>
    <mesh position={[-0.34,0.28,0.765]} scale={[0.07,0.075,0.035]}>
      <sphereGeometry args={[1,24,20]}/><meshStandardMaterial color="#17243B"/>
    </mesh>
    <mesh position={[0.34,0.28,0.765]} scale={[0.07,0.075,0.035]}>
      <sphereGeometry args={[1,24,20]}/><meshStandardMaterial color="#17243B"/>
    </mesh>
    <mesh position={[0,-0.02,0.78]} scale={[0.12,0.3,0.13]}>
      <sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#A96555" roughness={0.48}/>
    </mesh>
    <mesh position={[0,-0.55,0.7]} scale={[0.28,0.045,0.04]}>
      <sphereGeometry args={[1,32,16]}/><meshStandardMaterial color="#542F37" roughness={0.5}/>
    </mesh>
    {wire && <mesh scale={[1.006,1.286,0.786]}>
      <sphereGeometry args={[1,24,18]}/><meshBasicMaterial color={cyan} wireframe transparent opacity={0.45}/>
    </mesh>}
    {marks.map((p,i)=><mesh key={i} position={p} scale={0.035 + (i===10?0.012:0)}>
      <sphereGeometry args={[1,16,12]}/><meshBasicMaterial color={i%2?cyan:violet}/>
    </mesh>)}
    {scan>0 && <mesh position={[0,scan*1.6-0.8,0.88]} rotation={[0,0,0]}>
      <torusGeometry args={[0.88,0.012,8,96]}/><meshBasicMaterial color={cyan} transparent opacity={0.9}/>
    </mesh>}
  </group>;
};

const NeuralNetwork: React.FC<{frame:number}> = ({frame}) => {
  const nodes = Array.from({length:22},(_,i)=>({
    x: Math.sin(i*2.17)*1.75,
    y: Math.cos(i*1.31)*1.65,
    z: Math.sin(i*0.83)*0.75
  }));
  return <group rotation={[0,frame*0.004,0]}>
    {nodes.map((p,i)=><mesh key={i} position={[p.x,p.y,p.z]}>
      <icosahedronGeometry args={[0.075+(i%4)*0.012,2]}/>
      <meshStandardMaterial color={i%3===0?cyan:violet} emissive={i%3===0?cyan:violet} emissiveIntensity={1.2}/>
    </mesh>)}
    {nodes.map((p,i)=>nodes.slice(i+1).filter((_,j)=>(i+j)%5===0).map((q,j)=><mesh key={i+"-"+j} position={[(p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2]}>
      <boxGeometry args={[Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z),0.009,0.009]}/>
      <meshBasicMaterial color={cyan} transparent opacity={0.28}/>
    </mesh>))}
  </group>;
};

const Phone: React.FC = () => <group>
  <mesh position={[0,0,0]} rotation={[0,0,-0.08]}>
    <boxGeometry args={[1.7,3.25,0.16]}/><meshStandardMaterial color="#202C40" metalness={0.85} roughness={0.22}/>
  </mesh>
  <mesh position={[0,0,0.09]} rotation={[0,0,-0.08]}>
    <boxGeometry args={[1.52,3.02,0.025]}/><meshStandardMaterial color="#071321" metalness={0.3} roughness={0.25}/>
  </mesh>
  <group position={[0,0.1,0.12]} scale={0.62}><Face wire/></group>
  <mesh position={[0,-1.35,0.13]}><boxGeometry args={[0.55,0.035,0.01]}/><meshBasicMaterial color="#AAB9CC"/></mesh>
</group>;

const Scene: React.FC<{scene:number; frame:number}> = ({scene,frame}) => {
  const t = frame/30;
  return <>
    <ambientLight intensity={0.8}/>
    <pointLight position={[3,4,5]} intensity={95} color="#D8E9FF"/>
    <pointLight position={[-4,1,2]} intensity={65} color={violet}/>
    <pointLight position={[0,-3,-2]} intensity={45} color={cyan}/>
    {scene===0 && <group rotation={[0,Math.sin(t*0.5)*0.12,0]}><Face scale={1.25}/></group>}
    {scene===1 && <group rotation={[0,Math.sin(t)*0.12,0]}><Face scan={(frame%180)/180}/></group>}
    {scene===2 && <group rotation={[0,t*0.12,0]}><Face wire scale={1.15}/></group>}
    {scene===3 && <><Face wire scale={0.72}/><group position={[0,0,-1.2]}><NeuralNetwork frame={frame}/></group></>}
    {scene===4 && <group>
      <group position={[-1.1,0,0]} rotation={[0,-0.18,0]}><Face wire scale={0.72}/></group>
      <group position={[1.1,0,0]} rotation={[0,0.18,0]}><Face wire scale={0.72}/></group>
      <mesh position={[0,0,0]}><torusGeometry args={[0.35,0.025,12,64]}/><meshBasicMaterial color={cyan}/></mesh>
    </group>}
    {scene===5 && <group rotation={[0,Math.sin(t*0.4)*0.08,0]}><Phone/></group>}
  </>;
};

export const Face3D: React.FC<{scene:number; frame:number}> = ({scene,frame}) => (
  <div style={{width:"100%",height:"100%"}}>
    <ThreeCanvas width={900} height={900} camera={{position:[0,0,5.6],fov:38}} shadows>
      <color attach="background" args={["#080D19"]}/>
      <Scene scene={scene} frame={frame}/>
    </ThreeCanvas>
  </div>
);
