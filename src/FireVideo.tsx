import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig,Easing} from "remotion";
import {FireScene3D} from "./FireScene3D";

const scenes=[
 {tag:"AFRIKA PRASEJARAH",title:"MALAM YANG\nGELAP DAN DINGIN",story:"Bayangkan sekelompok manusia purba berlindung di alam terbuka. Malam gelap, suhu turun, dan suara hewan terdengar dari kejauhan.",fact:"KEHIDUPAN MANUSIA PRASEJARAH",accent:"#e7a45b"},
 {tag:"AWAL MULA",title:"API DARI ALAM",story:"Api mungkin pertama kali dimanfaatkan dari sumber alami, seperti sambaran petir yang membakar pohon. Manusia belum tentu langsung bisa menyalakannya sendiri.",fact:"PETIR • KEBAKARAN ALAMI",accent:"#f28a42"},
 {tag:"MENJAGA BARA",title:"JANGAN BIARKAN\nAPI PADAM",story:"Bara yang tersisa harus dijaga. Sedikit demi sedikit, manusia belajar mengendalikan api dan membuatnya tetap menyala.",fact:"PENGENDALIAN API BERKEMBANG BERTAHAP",accent:"#f5b94f"},
 {tag:"HIDUP BERUBAH",title:"HANGAT, TERANG,\nLEBIH TERLINDUNGI",story:"Api memberi kehangatan dan cahaya. Api juga membantu manusia berkumpul, beraktivitas setelah gelap, dan menjauhkan sebagian hewan.",fact:"KEHANGATAN • CAHAYA • PERLINDUNGAN",accent:"#e9a34b"},
 {tag:"MAKANAN",title:"API MENGUBAH\nCARA MAKAN",story:"Memasak membuat banyak makanan lebih lunak dan lebih mudah dicerna. Panas juga dapat mengurangi sebagian mikroorganisme berbahaya.",fact:"MEMASAK MENGUBAH MAKANAN",accent:"#e8c16a"},
 {tag:"JEJAK SEJARAH",title:"BUKAN SATU\nPENEMU, BUKAN SATU HARI",story:"Tidak ada tanggal pasti atau satu orang penemu api. Jejak penggunaan api di Wonderwerk Cave, Afrika Selatan, berusia sekitar satu juta tahun.",fact:"WONDERWERK CAVE • ± 1 JUTA TAHUN",accent:"#f28a42"}
];
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
export const FireExplainer:React.FC=()=>{
 const frame=useCurrentFrame(); const {fps}=useVideoConfig();
 const idx=Math.min(5,Math.floor(frame/300)); const local=frame-idx*300; const s=scenes[idx];
 const intro=interpolate(local,[0,24],[0,1],{...clamp,easing:Easing.out(Easing.back(1.05))});
 const outro=interpolate(local,[280,300],[1,0],clamp); const alpha=Math.min(intro,outro);
 return <AbsoluteFill style={{background:"#182638",fontFamily:"Arial,Helvetica,sans-serif",color:"#fff",overflow:"hidden"}}>
  <AbsoluteFill><FireScene3D scene={idx} frame={frame}/></AbsoluteFill>
  <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(8,14,24,.45) 0%,rgba(8,14,24,0) 30%,rgba(8,14,24,.05) 49%,rgba(8,12,19,.9) 100%)"}}/>
  <div style={{position:"absolute",top:54,left:52,right:52,display:"flex",justifyContent:"space-between",fontSize:18,fontWeight:900,letterSpacing:2,textShadow:"0 2px 10px #101820"}}>
   <span>HISTORY IN MOTION</span><span>{String(idx+1).padStart(2,"0")} / 06</span>
  </div>
  <div style={{position:"absolute",top:94,left:52,right:52,height:6,background:"rgba(255,255,255,.3)",borderRadius:8,overflow:"hidden"}}>
   <div style={{height:"100%",width:(frame/1800*100)+"%",background:s.accent,borderRadius:8}}/>
  </div>
  <div style={{position:"absolute",top:132,left:52,padding:"9px 14px",background:s.accent,borderRadius:5,fontSize:15,fontWeight:900,letterSpacing:1.3,color:"#21170f"}}>{s.tag}</div>
  <div style={{position:"absolute",left:52,right:52,bottom:82,opacity:alpha,transform:"translateY("+(1-intro)*24+"px)"}}>
   <div style={{fontSize:55,lineHeight:1.02,fontWeight:900,letterSpacing:-1.5,whiteSpace:"pre-line",textShadow:"0 3px 15px rgba(0,0,0,.65)",marginBottom:17}}>{s.title}</div>
   <div style={{padding:"18px 20px",background:"rgba(255,247,229,.97)",borderLeft:"7px solid "+s.accent,borderRadius:7,fontSize:24,lineHeight:1.32,fontWeight:600,color:"#293548",boxShadow:"0 8px 28px rgba(0,0,0,.3)"}}>{s.story}</div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:14,fontSize:15,fontWeight:900,letterSpacing:1.1,textShadow:"0 2px 8px #17212b"}}><span>{s.fact}</span><span>{Math.floor(frame/fps)}s</span></div>
  </div>
 </AbsoluteFill>;
};
