import React from "react";
import {ThreeCanvas} from "@remotion/three";

const sand="#D9AD70",stone="#D8B77F",stone2="#B98C55",skin="#B9784D",cloth="#2B9A91",dark="#3D2A25",gold="#E9BE6B";
const Box:React.FC<{p:[number,number,number];s:[number,number,number];c:string}> = ({p,s,c}) => <mesh position={p} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={0.88}/></mesh>;
const Palm:React.FC<{x:number;z:number;scale?:number}> = ({x,z,scale={1}}) => <group position={[x,0,z]} scale={scale}><mesh position={[0,1.25,0]}><cylinderGeometry args={[.13,.2,2.5,8]}/><meshStandardMaterial color="#795137"/></mesh>{Array.from({length:7},(_,i)=><mesh key={i} position={[Math.cos(i*Math.PI/3)*.65,2.45+Math.sin(i*2)*.12,Math.sin(i*Math.PI/3)*.65]} rotation={[0,0,Math.cos(i*Math.PI/3)*-.5]}><coneGeometry args={[.22,.95,5]}/><meshStandardMaterial color="#347A50" roughness={.9}/></mesh>)}</group>;
const PyramidShape:React.FC<{x:number;z:number;size:number;h:number}> = ({x,z,size,h}) => <group position={[x,0,z]}><mesh position={[0,h/2,0]}><coneGeometry args={[size,h,4,1]}/><meshStandardMaterial color="#D9B77F" roughness={1}/></mesh><mesh position={[0,h/2,0]} rotation={[0,Math.PI/4,0]}><coneGeometry args={[size,h,4,1]}/><meshStandardMaterial color="#E8C994" roughness={1}/></mesh></group>;
const Worker:React.FC<{x:number;z:number;frame:number;scale?:number;shirt?:string;walk?:boolean}> = ({x,z,frame,scale={1},shirt=cloth,walk=true}) => {
 const step=walk?Math.sin(frame/5)*.48:Math.sin(frame/18)*.05;
 const arm=walk?Math.sin(frame/5+Math.PI)*.55:Math.sin(frame/16)*.14;
 return <group position={[x,0,z]} scale={scale}>
  <mesh position={[0,1.02,0]} castShadow><cylinderGeometry args={[.29,.37,.78,12]}/><meshStandardMaterial color={shirt} roughness={.8}/></mesh>
  <mesh position={[0,1.62,0]} castShadow><sphereGeometry args={[.3,20,16]}/><meshStandardMaterial color={skin}/></mesh>
  <mesh position={[0,1.78,-.035]}><sphereGeometry args={[.305,16,10,0,Math.PI*2,0,Math.PI*.55]}/><meshStandardMaterial color={dark}/></mesh>
  <mesh position={[-.105,1.64,.265]}><sphereGeometry args={[.035,10,8]}/><meshStandardMaterial color="#241B19"/></mesh><mesh position={[.105,1.64,.265]}><sphereGeometry args={[.035,10,8]}/><meshStandardMaterial color="#241B19"/></mesh>
  <mesh position={[0,1.52,.28]}><sphereGeometry args={[.035,8,8]}/><meshStandardMaterial color="#70412F"/></mesh>
  <mesh position={[0,.59,0]}><boxGeometry args={[.48,.12,.4]}/><meshStandardMaterial color="#9A603A"/></mesh>
  <group position={[-.39,1.28,0]} rotation={[0,0,arm]}><mesh position={[0,-.23,0]} rotation={[0,0,.12]}><cylinderGeometry args={[.085,.075,.48,10]}/><meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.48,.02]}><sphereGeometry args={[.09,10,8]}/><meshStandardMaterial color={skin}/></mesh></group>
  <group position={[.39,1.28,0]} rotation={[0,0,-arm]}><mesh position={[0,-.23,0]} rotation={[0,0,-.12]}><cylinderGeometry args={[.085,.075,.48,10]}/><meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.48,.02]}><sphereGeometry args={[.09,10,8]}/><meshStandardMaterial color={skin}/></mesh></group>
  <group position={[-.14,.37,0]} rotation={[step,0,0]}><mesh position={[0,-.17,0]}><cylinderGeometry args={[.105,.09,.42,10]}/><meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.4,.08]}><boxGeometry args={[.22,.1,.36]}/><meshStandardMaterial color="#68452F"/></mesh></group>
  <group position={[.14,.37,0]} rotation={[-step,0,0]}><mesh position={[0,-.17,0]}><cylinderGeometry args={[.105,.09,.42,10]}/><meshStandardMaterial color={skin}/></mesh><mesh position={[0,-.4,.08]}><boxGeometry args={[.22,.1,.36]}/><meshStandardMaterial color="#68452F"/></mesh></group>
 </group>;
};
const Quarry:React.FC<{frame:number}> = ({frame}) => <group>{Array.from({length:22},(_,i)=><Box key={i} p={[(i%6-2.5)*.72,.2+Math.floor(i/6)*.4,-1.1+Math.floor(i/6)*.48]} s={[.64,.34,.58]} c={[stone,stone2,"#E4C994"][i%3]}/>)}<Worker x={-1.7} z={1.1} frame={frame} scale={.8}/><Worker x={1.7} z={.8} frame={frame+12} scale={.8} shirt="#D7A44F"/></group>;
const Sledge:React.FC<{frame:number}> = ({frame}) => <group position={[-2.7+(frame%210)/210*5.4,0,.2]}><Box p={[0,.16,0]} s={[1.5,.16,.72]} c="#70452F"/><Box p={[0,.58,0]} s={[.8,.66,.68]} c={stone}/><mesh position={[-.88,.22,0]} rotation={[0,0,.08]}><cylinderGeometry args={[.018,.018,1.5,8]}/><meshStandardMaterial color="#8C6746"/></mesh><Worker x={-1.5} z={.1} frame={frame} scale={.78}/><Worker x={1.5} z={.1} frame={frame+9} scale={.78} shirt="#D6A34C"/></group>;
const Boat:React.FC<{frame:number}> = ({frame}) => <group position={[-2+(frame%220)/220*4,0,-1.6]}><mesh position={[0,.25,0]}><boxGeometry args={[2.4,.18,.62]}/><meshStandardMaterial color="#70452F"/></mesh><mesh position={[0,.68,0]}><coneGeometry args={[.65,.95,4]}/><meshStandardMaterial color="#F0D9AA"/></mesh><mesh position={[0,.7,-.03]}><cylinderGeometry args={[.025,.025,1.6,8]}/><meshStandardMaterial color="#70452F"/></mesh><Box p={[0,.43,0]} s={[.8,.36,.55]} c={stone}/></group>;
const Ramp:React.FC<{frame:number}> = ({frame}) => <group><PyramidShape x={.6} z={-1} size={2.1} h={3.3}/><mesh position={[-1.35,.72,.2]} rotation={[0,0,-.48]}><boxGeometry args={[3.5,.2,1.2]}/><meshStandardMaterial color="#A97748"/></mesh><Box p={[-1.5,1.55,.2]} s={[.55,.5,.55]} c={gold}/><Worker x={-2.4} z={1.1} frame={frame} scale={.78}/><Worker x={-1.6} z={1.1} frame={frame+8} scale={.78} shirt="#D7A44F"/></group>;
const PyramidBuild:React.FC<{frame:number}> = ({frame}) => <group>{Array.from({length:6},(_,layer)=>{const w=6-layer;return Array.from({length:w*w},(_,i)=>{const x=i%w,z=Math.floor(i/w);const rise=Math.max(0,1-(((frame-layer*23-i*5)%150+150)%150)/26)*.28;return <Box key={layer+"-"+i} p={[(x-(w-1)/2)*.55,layer*.34+.18+rise,(z-(w-1)/2)*.55]} s={[.53,.32,.53]} c={[stone,stone2,"#E8C994"][((x+z+layer)%3)]}/>})})}<Worker x={-2.1} z={1.2} frame={frame} scale={.8}/><Worker x={2.1} z={1.1} frame={frame+14} scale={.8} shirt="#D6A34C"/></group>;
const World:React.FC<{scene:number;frame:number}> = ({scene,frame}) => {
 const camX=scene===1?-1.4:scene===2?Math.sin(frame/55)*.7:scene===3?1.4:Math.sin(frame/90)*.25;
 return <><color attach="background" args={["#B9D8E3"]}/><fog attach="fog" args={["#D7C39F",9,24]}/><ambientLight intensity={1.15}/><directionalLight position={[4,8,5]} intensity={2.1} castShadow/><pointLight position={[-4,4,3]} intensity={16} color="#F3B56C"/>
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.08,0]} receiveShadow><planeGeometry args={[40,40]}/><meshStandardMaterial color={scene===2?"#CDA66D":"#D7B47C"}/></mesh>
 <PyramidShape x={-5} z={-7} size={2.2} h={3.8}/><PyramidShape x={-1.8} z={-8} size={1.45} h={2.7}/><PyramidShape x={5} z={-9} size={2.7} h={4.3}/><Palm x={-5.2} z={-1.5} scale={.9}/><Palm x={5.1} z={-2.5} scale={.75}/>
 {scene===0&&<><PyramidShape x={1.4} z={-3} size={2.2} h={4}/><Worker x={-1.4} z={1.8} frame={frame} scale={1.05}/></>}
 {scene===1&&<Quarry frame={frame}/>}
 {scene===2&&<><mesh position={[0,-.01,-2.8]}><boxGeometry args={[14,.06,2.8]}/><meshStandardMaterial color="#278EAA"/></mesh><Boat frame={frame}/><Sledge frame={frame}/></>}
 {scene===3&&<><Sledge frame={frame}/><Worker x={-2.5} z={1.4} frame={frame} scale={.82}/><mesh position={[0,.01,-1.4]}><boxGeometry args={[12,.04,1.4]}/><meshStandardMaterial color="#C49B68"/></mesh></>}
 {scene===4&&<Ramp frame={frame}/>}
 {scene===5&&<><PyramidShape x={0} z={-1} size={3.1} h={5.4}/><PyramidBuild frame={frame}/><Worker x={-2.4} z={1.3} frame={frame} scale={.9}/></>}
 <mesh position={[0,5,-9]}><sphereGeometry args={[.55,20,16]}/><meshBasicMaterial color="#F8D78C"/></mesh>
 </>;
};
export const Pyramid3D:React.FC<{scene:number;frame:number}> = ({scene,frame}) => {
 const camX=scene===1?-1.4:scene===2?Math.sin(frame/55)*.7:scene===3?1.2:Math.sin(frame/90)*.25;
 const camY=scene===4?3.4:2.7;
 return <div style={{width:"100%",height:"100%"}}><ThreeCanvas width={960} height={960} camera={{position:[camX+4.8,camY,8.8],fov:43}} shadows><World scene={scene} frame={frame}/></ThreeCanvas></div>;
};
