import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig,Easing} from "remotion";
import {Pyramid3D} from "./Pyramid3D";

const C={ink:"#293548",orange:"#E77B48",teal:"#278E86"};
const scenes=[
 {tag:"SEBUAH KISAH DARI GIZA",title:"PIRAMIDA\nDI DEPAN MATA",story:"Pagi itu, Kha—seorang pekerja muda dalam kisah kita—melihat proyek raksasa yang sedang tumbuh di dataran Giza.",fact:"MESIR KUNO • ± 4.500 TAHUN LALU",accent:C.orange},
 {tag:"BABAK 1 • DI TAMBANG",title:"SEMUA BERMULA\nDARI BATU",story:"Kha mengikuti rombongan ke tambang. Batu kapur dipotong menjadi balok. Batu khusus seperti granit didatangkan dari tempat yang jauh.",fact:"BATU KAPUR DAN GRANIT",accent:"#D5A34F"},
 {tag:"BABAK 2 • PERJALANAN",title:"BATU-BATU ITU\nHARUS SAMPAI",story:"Balok ditarik memakai kereta luncur. Untuk jarak jauh, Sungai Nil menjadi jalur penting mengangkut bahan menuju lokasi pembangunan.",fact:"KERETA LUNCUR • SUNGAI NIL",accent:"#318FA9"},
 {tag:"BABAK 3 • TRIK DI PASIR",title:"BUKAN CUMA\nSOAL TENAGA",story:"Kha melihat pasir di depan kereta luncur dibasahi. Pasir yang lembap dapat mengurangi hambatan, sehingga balok lebih mudah ditarik.",fact:"PASIR LEMBAP DAPAT MENGURANGI GESEKAN",accent:C.teal},
 {tag:"BABAK 4 • MENUJU PUNCAK",title:"BAGAIMANA BATU\nBISA NAIK?",story:"Salah satu dugaan adalah penggunaan jalur landai atau ramp. Namun, bentuk dan susunan ramp yang tepat masih menjadi bahan penelitian.",fact:"METODE RAMP MASIH DIPERDEBATKAN",accent:"#8B70B8"},
 {tag:"BABAK 5 • KERJA BERSAMA",title:"SEDIKIT DEMI\nSEDIKIT...",story:"Lapisan demi lapisan disusun dengan teliti. Kha akhirnya mengerti: piramida bukan hasil satu orang, melainkan perencanaan, keterampilan, dan kerja banyak orang.",fact:"HASIL DARI ORGANISASI DAN KETERAMPILAN",accent:C.orange}
];
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};

export const PyramidExplainer:React.FC=()=>{
 const frame=useCurrentFrame();
 const {fps}=useVideoConfig();
 const idx=Math.min(5,Math.floor(frame/300));
 const local=frame-idx*300;
 const s=scenes[idx];
 const intro=interpolate(local,[0,22],[0,1],{...clamp,easing:Easing.out(Easing.back(1.05))});
 const outro=interpolate(local,[278,300],[1,0],clamp);
 const alpha=Math.min(intro,outro);
 const seconds=Math.floor(frame/fps);
 return <AbsoluteFill style={{background:"#CDA66D",fontFamily:"Arial,Helvetica,sans-serif",color:"#fff",overflow:"hidden"}}>
  <AbsoluteFill><Pyramid3D scene={idx} frame={frame}/></AbsoluteFill>
  <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(20,29,38,.34) 0%,rgba(20,29,38,0) 24%,rgba(20,29,38,0) 48%,rgba(20,29,38,.2) 62%,rgba(15,24,34,.92) 100%)"}}/>
  <div style={{position:"absolute",top:54,left:52,right:52,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:18,fontWeight:900,letterSpacing:2,textShadow:"0 2px 10px #17212b"}}><span>HISTORY IN MOTION</span><span>{String(idx+1).padStart(2,"0")} / 06</span></div>
  <div style={{position:"absolute",top:94,left:52,right:52,height:6,background:"rgba(255,255,255,.38)",borderRadius:8,overflow:"hidden"}}><div style={{height:"100%",width:(frame/1800*100)+"%",background:s.accent,borderRadius:8}}/></div>
  <div style={{position:"absolute",top:132,left:52,padding:"9px 14px",background:s.accent,borderRadius:5,fontSize:15,fontWeight:900,letterSpacing:1.3,boxShadow:"0 4px 16px rgba(0,0,0,.2)"}}>{s.tag}</div>
  <div style={{position:"absolute",left:52,right:52,bottom:82,opacity:alpha,transform:"translateY("+(1-intro)*24+"px)"}}>
   <div style={{fontSize:54,lineHeight:1.02,fontWeight:900,letterSpacing:-1.5,whiteSpace:"pre-line",textShadow:"0 3px 15px rgba(0,0,0,.55)",marginBottom:17}}>{s.title}</div>
   <div style={{padding:"18px 20px",background:"rgba(255,247,229,.96)",borderLeft:"7px solid "+s.accent,borderRadius:7,fontSize:24,lineHeight:1.32,fontWeight:600,color:C.ink,boxShadow:"0 8px 28px rgba(0,0,0,.22)"}}>{s.story}</div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:14,fontSize:15,fontWeight:900,letterSpacing:1.2,textShadow:"0 2px 8px #17212b"}}><span>{s.fact}</span><span>{seconds}s</span></div>
  </div>
 </AbsoluteFill>;
};
