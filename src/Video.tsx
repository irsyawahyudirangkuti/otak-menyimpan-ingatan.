import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Face3D } from "./Face3D";

const C = { bg:"#080D19", cyan:"#6CF4ED", violet:"#9C83FF", white:"#F4F7FF", muted:"#A7B4C8" };
const scenes = [
  {kicker:"AI / COMPUTER VISION",title:"BAGAIMANA AI\nMENGENALI WAJAH?",sub:"Teknologi yang mengubah ciri wajah menjadi data.",tag:"01 / 06"},
  {kicker:"TAHAP 01",title:"KAMERA MENANGKAP\nWAJAH",sub:"Sistem mendeteksi area wajah dari gambar yang masuk.",tag:"02 / 06"},
  {kicker:"TAHAP 02",title:"WAJAH DIPETAKAN\nMENJADI FITUR",sub:"Titik-titik penting membantu menggambarkan struktur wajah.",tag:"03 / 06"},
  {kicker:"TAHAP 03",title:"AI MENGOLAH\nPOLA WAJAH",sub:"Model menghasilkan representasi numerik yang disebut face embedding.",tag:"04 / 06"},
  {kicker:"TAHAP 04",title:"DATA WAJAH\nDIBANDINGKAN",sub:"Sistem menghitung kemiripan dengan data referensi yang terdaftar.",tag:"05 / 06"},
  {kicker:"KESIMPULAN",title:"WAJAH MENJADI DATA,\nDATA MENJADI KECOCOKAN",sub:"Pengenalan wajah bekerja dengan mencari kecocokan pola, bukan memahami identitas seperti manusia.",tag:"06 / 06"}
];
const clamp = {extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
export const FaceRecognition: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const sceneIndex=Math.min(5,Math.floor(frame/300));
  const local=frame-sceneIndex*300;
  const scene=scenes[sceneIndex];
  const enter=interpolate(local,[0,24],[0,1],{...clamp,easing:Easing.out(Easing.cubic)});
  const exit=interpolate(local,[270,300],[1,0],clamp);
  const opacity=Math.min(enter,exit);
  const progress=frame/1800;
  return <AbsoluteFill style={{background:C.bg,color:C.white,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
    <AbsoluteFill style={{opacity:0.3,backgroundImage:"radial-gradient(#40516f 1px, transparent 1px)",backgroundSize:"42px 42px"}}/>
    <div style={{position:"absolute",top:66,left:68,right:68,display:"flex",justifyContent:"space-between",fontSize:22,letterSpacing:4,color:C.muted}}>
      <span>VISUAL INTELLIGENCE</span><span>{scene.tag}</span>
    </div>
    <div style={{position:"absolute",top:142,left:68,right:68,height:5,background:"#1B2940",borderRadius:8}}>
      <div style={{width:`${progress*100}%`,height:"100%",background:`linear-gradient(90deg,${C.cyan},${C.violet})`,borderRadius:8}}/>
    </div>
    <div style={{position:"absolute",top:190,left:90,right:90,height:920,opacity,transform:`scale(${interpolate(local,[0,300],[0.94,1.02],clamp)})`}}>
      <Face3D scene={sceneIndex} frame={frame}/>
    </div>
    <div style={{position:"absolute",bottom:180,left:78,right:78,opacity,transform:`translateY(${(1-enter)*30}px)`}}>
      <div style={{fontSize:23,color:C.cyan,letterSpacing:6,fontWeight:800,marginBottom:24}}>{scene.kicker}</div>
      <div style={{fontSize:64,lineHeight:1.08,fontWeight:900,letterSpacing:-2,whiteSpace:"pre-line"}}>{scene.title}</div>
      <div style={{marginTop:26,fontSize:28,lineHeight:1.4,color:C.muted,maxWidth:900}}>{scene.sub}</div>
    </div>
    <div style={{position:"absolute",bottom:62,left:78,right:78,display:"flex",justifyContent:"space-between",fontSize:18,letterSpacing:3,color:"#71819B"}}>
      <span>HOW AI SEES YOU</span><span>{Math.floor(frame/fps)}s</span>
    </div>
  </AbsoluteFill>;
};
