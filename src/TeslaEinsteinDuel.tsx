import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";
import {Canvas, useFrame} from "@react-three/fiber";
import * as THREE from "three";

const clamp = {extrapolateLeft:"clamp" as const, extrapolateRight:"clamp" as const};
const segments = [
  {title:"TWO MINDS. ONE ARENA.",sub:"NIKOLA TESLA VS ALBERT EINSTEIN",tag:"THE ULTIMATE GENIUS DUEL"},
  {title:"TESLA AWAKENS",sub:"A STORM OF ELECTRICITY",tag:"NIKOLA TESLA"},
  {title:"EINSTEIN BENDS REALITY",sub:"SPACE AND TIME BEGIN TO TWIST",tag:"ALBERT EINSTEIN"},
  {title:"SCIENCE COLLIDES",sub:"ELECTRICITY VS SPACETIME",tag:"THE FINAL CLASH"},
  {title:"WHO IS THE GREATER GENIUS?",sub:"YOU DECIDE.",tag:"TESLA  •  EINSTEIN"}
];

function Character({side, kind, energy}:{side:number;kind:"tesla"|"einstein";energy:number}) {
  const blue = kind==="tesla";
  const skin = "#d6a47d";
  return <group position={[side*2.05,-0.25,0]} rotation={[0,side===-1?0.12:-0.12,0]}>
    <mesh position={[0,-0.48,0]} castShadow><cylinderGeometry args={[0.55,0.8,1.25,12]}/><meshStandardMaterial color={blue?"#142e52":"#4a263c"} metalness={0.35} roughness={0.48}/></mesh>
    <mesh position={[0,0.55,0]} castShadow><sphereGeometry args={[0.53,24,20]}/><meshStandardMaterial color={skin} roughness={0.8}/></mesh>
    <mesh position={[0,0.96,0]} castShadow><sphereGeometry args={[0.55,20,12,0,Math.PI*2,0,Math.PI*0.48]}/><meshStandardMaterial color={blue?"#bfcbd4":"#eeeeea"} roughness={0.9}/></mesh>
    {blue ? <mesh position={[0,0.43,0.43]}><boxGeometry args={[0.54,0.16,0.16]}/><meshStandardMaterial color="#aebbc6"/></mesh> :
      <group position={[0,0.28,0.34]}><mesh><sphereGeometry args={[0.28,16,12]}/><meshStandardMaterial color="#d9d5c9"/></mesh><mesh position={[0,0.16,0.08]}><sphereGeometry args={[0.22,16,12]}/><meshStandardMaterial color="#d9d5c9"/></mesh></group>}
    <mesh position={[-0.2,0.62,0.48]}><sphereGeometry args={[0.045,10,10]}/><meshStandardMaterial color="#171717"/></mesh>
    <mesh position={[0.2,0.62,0.48]}><sphereGeometry args={[0.045,10,10]}/><meshStandardMaterial color="#171717"/></mesh>
    <mesh position={[0,0.43,0.49]}><boxGeometry args={[0.12,0.035,0.035]}/><meshStandardMaterial color="#694b3b"/></mesh>
    <mesh position={[0,0.02,0.46]}><boxGeometry args={[0.25,0.035,0.04]}/><meshStandardMaterial color="#633c36"/></mesh>
    <mesh position={[0,1.22,0]}><torusGeometry args={[0.63,0.035,8,32]}/><meshStandardMaterial color={blue?"#4cc9ff":"#e8c7a0"} emissive={blue?"#168cff":"#9b6bca"} emissiveIntensity={0.6+energy*1.2}/></mesh>
  </group>;
}
function Arena({frame,scene}:{frame:number;scene:number}) {
  useFrame(({clock})=>{});
  const pulse = 0.5+0.5*Math.sin(frame*0.13);
  const sparks = Array.from({length:18},(_,i)=>{
    const a=i*Math.PI*2/18+frame*0.018;
    const r=1.1+0.35*Math.sin(frame*0.06+i);
    return [Math.cos(a)*r,Math.sin(a)*r,0.5] as [number,number,number];
  });
  return <group>
    <ambientLight intensity={0.8}/>
    <pointLight position={[-4,3,5]} intensity={65} color="#39aaff"/>
    <pointLight position={[4,2,4]} intensity={60} color="#c27aff"/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.15,0]}><circleGeometry args={[8,64]}/><meshStandardMaterial color="#10172b" metalness={0.65} roughness={0.35}/></mesh>
    <gridHelper args={[16,32,"#26496a","#1a2b45"]} position={[0,-1.13,0]}/>
    <Character side={-1} kind="tesla" energy={pulse}/>
    <Character side={1} kind="einstein" energy={pulse}/>
    {scene>=1 && <group position={[-2,0.5,0.4]} rotation={[0,0,frame*0.02]}><mesh><torusGeometry args={[0.95+ pulse*0.12,0.035,8,64]}/><meshStandardMaterial color="#3fcaff" emissive="#168bff" emissiveIntensity={2}/></mesh></group>}
    {scene>=2 && <group position={[2,0.5,0.4]} rotation={[frame*0.01,frame*0.02,0]}><mesh><torusGeometry args={[1.05+pulse*0.18,0.045,8,64]}/><meshStandardMaterial color="#c58aff" emissive="#8a45ff" emissiveIntensity={2}/></mesh><mesh rotation={[0,0,Math.PI/2]}><torusGeometry args={[0.82,0.025,8,64]}/><meshStandardMaterial color="#f1d5ff" emissive="#a85cff" emissiveIntensity={1.8}/></mesh></group>}
    {scene>=3 && sparks.map((p,i)=><mesh key={i} position={p}><sphereGeometry args={[0.035+(i%3)*0.012,8,8]}/><meshBasicMaterial color={i%2?"#55d9ff":"#d7a2ff"}/></mesh>)}
    <mesh position={[0,0.35,0]} scale={scene>=3?1+pulse*0.25:0.01}><icosahedronGeometry args={[0.8,1]}/><meshBasicMaterial color="#d8f5ff" wireframe transparent opacity={scene>=3?0.55:0}/></mesh>
  </group>;
}
export const TeslaEinsteinDuel:React.FC=()=>{
 const frame=useCurrentFrame();
 const idx=Math.min(4, frame<150?0:frame<360?1:frame<570?2:frame<780?3:4);
 const local=frame-(idx===0?0:idx===1?150:idx===2?360:idx===3?570:780);
 const s=segments[idx];
 const enter=interpolate(local,[0,18],[0,1],{...clamp,easing:Easing.out(Easing.back(1.1))});
 const segmentLength=[150,210,210,210,120][idx];
 const exit=interpolate(local,[segmentLength-32,segmentLength],[1,0],clamp);
 const opacity=Math.min(enter,exit);
 return <AbsoluteFill style={{background:"#080d1b",color:"white",fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <AbsoluteFill><Canvas camera={{position:[0,1.1,9],fov:42}} dpr={1}><Arena frame={frame} scene={idx}/></Canvas></AbsoluteFill>
  <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(4,8,20,.68),transparent 35%,rgba(4,8,20,.08) 55%,rgba(4,8,20,.88))"}}/>
  <div style={{position:"absolute",top:55,left:44,right:44,display:"flex",justifyContent:"space-between",fontSize:17,fontWeight:900,letterSpacing:2}}><span>GENIUS ARENA</span><span>00:{String(Math.floor(frame/30)).padStart(2,"0")}</span></div>
  <div style={{position:"absolute",top:104,left:44,right:44,height:5,background:"rgba(255,255,255,.2)",borderRadius:8}}><div style={{height:5,width:(frame/900*100)+"%",background:"linear-gradient(90deg,#36c8ff,#c58aff)",borderRadius:8}}/></div>
  <div style={{position:"absolute",left:40,right:40,bottom:105,textAlign:"center",opacity,transform:"translateY("+(1-enter)*28+"px)"}}>
   <div style={{fontSize:16,fontWeight:900,letterSpacing:4,color:"#b8dfff",marginBottom:14}}>{s.tag}</div>
   <div style={{fontSize:idx===4?43:54,fontWeight:1000,lineHeight:1.02,letterSpacing:-1.5,textShadow:"0 4px 22px #000"}}>{s.title}</div>
   <div style={{fontSize:20,fontWeight:800,letterSpacing:2,marginTop:16,color:"#e3d6ff"}}>{s.sub}</div>
  </div>
  <div style={{position:"absolute",bottom:35,left:44,right:44,display:"flex",justifyContent:"space-between",fontSize:14,fontWeight:900,letterSpacing:2,color:"#9eb3d1"}}><span>TESLA</span><span>VS</span><span>EINSTEIN</span></div>
 </AbsoluteFill>;
};
