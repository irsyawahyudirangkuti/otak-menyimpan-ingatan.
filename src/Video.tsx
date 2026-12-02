import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig,Easing} from "remotion";
import {Pyramid3D} from "./Pyramid3D";
const C={ink:"#293548",paper:"#FFF4DF",orange:"#E77B48",teal:"#278E86"};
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
 const frame=useCurrentFrame();const {fps}=useVideoConfig();const idx=Math.min(5,Math.floor(frame/300));const local=frame-idx*300;const s=scenes[idx];
 const intro=interpolate(local,[0,22],[0,1],{...clamp,easing:Easing.out(Easing.back(1.1))});const outro=interpolate(local,[278,300],[1,0],clamp);const alpha=Math.min(intro,outro);
 return <AbsoluteFill style={{background:C.paper,fontFamily:"Arial,Helvetica,sans-serif",color:C.ink,overflow:"hidden"}}>
  <AbsoluteFill><Pyramid3D scene={idx} frame={frame}/></AbsoluteFill>
  <AbsoluteFill style={{background:"linear-gradient(180deg,rgba(18,32,47,.12) 0%,rgba(18,32,47,0) 32%,rgba(18,32,47,.05) 54%,rgba(18,32,47,.88) 100%)"}}/>
  <div style={{position:"absolute",top:55,left:58,right:58,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:19,fontWeight:900,letterSpacing:2,color:"#fff",textShadow:"0 2px 8px #273342"}}><span>GIZA CHRONICLES</span><span>{String(idx+1).padStart(2,"0")} / 06</span></div>
  <div style={{position:"absolute",top:108,left:58,right:58,height:7,background:"rgba(255,255,255,.35)",borderRadius:8,overflow:"hidden"}}><div style={{height:"100%",width:(frame/1800*100)+"%",background:s.accent,borderRadius:8}}/></div>
  <div style={{position:"absolute",left:58,right:58,bottom:110,opacity:alpha,transform:"translateY("+(1-intro)*38+"px)"}}>
   <div style={{display:"inline-block",padding:"11px 16px",background:s.accent,color:"#fff",fontSize:17,fontWeight:900,letterSpacing:1.5,borderRadius:6,marginBottom:18,boxShadow:"0 5px 18px rgba(0,0,0,.18)"}}>{s.tag}</div>
   <div style={{fontSize:61,lineHeight:1.01,fontWeight:900,letterSpacing:-1.8,color:"#fff",whiteSpace:"pre-line",textShadow:"0 3px 12px rgba(0,0,0,.4)"}}>{s.title}</div>
   <div style={{marginTop:18,padding:"19px 22px",background:"rgba(255,248,233,.96)",borderLeft:"8px solid "+s.accent,borderRadius:8,fontSize:25,lineHeight:1.35,fontWeight:600,color:C.ink,boxShadow:"0 8px 28px rgba(0,0,0,.2)"}}>{s.story}</div>
   <div style={{marginTop:15,fontSize:17,fontWeight:900,letterSpacing:1.1,color:"#fff",textShadow:"0 2px 8px #273342"}}>{s.fact}</div>
  </div>
  <div style={{position:"absolute",bottom:43,left:58,right:58,display:"flex",justifyContent:"space-between",fontSize:15,fontWeight:800,letterSpacing:1.8,color:"#fff",textShadow:"0 2px 8px #273342"}}><span>SEBUAH EXPLAINER BERBENTUK CERITA</span><span>{Math.floor(frame/fps)}s</span></div>
 </AbsoluteFill>;
};
