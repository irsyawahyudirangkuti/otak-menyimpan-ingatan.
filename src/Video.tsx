import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig,Easing} from "remotion";
import {Pyramid3D} from "./Pyramid3D";
const P={ink:"#26334A",cream:"#FFF6E6",gold:"#E5A847",teal:"#20A99D",coral:"#E87555",purple:"#7864B5",blue:"#3187A8"};
const S=[
{label:"MESIR KUNO • PROYEK RAKSASA",title:"BAGAIMANA\nPIRAMIDA DIBANGUN?",sub:"Bukan sulap. Ini gabungan teknik, tenaga manusia, dan perencanaan.",fact:"± 4.500 TAHUN LALU",chip:"GIZA • MESIR",color:P.coral},
{label:"01 / BATU DIAMBIL",title:"SEMUA DIMULAI\nDARI BATU",sub:"Batu kapur dipotong dari tambang. Sebagian batu khusus didatangkan dari lokasi yang lebih jauh.",fact:"BATU KAPUR • GRANIT",chip:"PENAMBANGAN",color:P.gold},
{label:"02 / PERJALANAN BATU",title:"BALOK DIPINDAHKAN\nKE LOKASI",sub:"Balok dapat ditarik dengan kereta luncur di atas tanah yang disiapkan. Jalur Sungai Nil juga membantu pengangkutan.",fact:"KERETA LUNCUR + SUNGAI NIL",chip:"TRANSPORTASI",color:P.blue},
{label:"03 / NAIK KE ATAS",title:"BAGAIMANA BATU\nDIANGKAT?",sub:"Jalur landai atau ramp adalah salah satu penjelasan yang didukung bukti, meski bentuk persisnya masih diperdebatkan.",fact:"RAMP • METODE YANG DIPERDEBATKAN",chip:"PENGANGKATAN",color:P.teal},
{label:"04 / DISUSUN LAPIS DEMI LAPIS",title:"BALOK DISUSUN\nMENJADI PIRAMIDA",sub:"Pekerja menempatkan dan merapikan balok secara bertahap. Presisi dan koordinasi menjadi kunci.",fact:"PERENCANAAN + KETELITIAN",chip:"KONSTRUKSI",color:P.purple},
{label:"HASIL AKHIR",title:"MONUMEN YANG\nBERTAHAN RIBUAN TAHUN",sub:"Piramida Agung Giza menjadi bukti kemampuan teknik dan organisasi masyarakat Mesir Kuno.",fact:"BUKAN DIBANGUN DALAM SEMALAM",chip:"GIZA • MESIR",color:P.coral}
];
const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const MotionLines:React.FC<{frame:number;color:string}> = ({frame,color}) => <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}><path d="M -80 520 C 180 360, 280 680, 500 520 S 900 340, 1160 510" fill="none" stroke={color} strokeWidth="4" strokeDasharray="12 18" strokeDashoffset={-frame*2} opacity=".55"/><circle cx={120+(frame%240)*3.2} cy={490+Math.sin(frame/15)*28} r="8" fill={color}/><path d="M 70 1450 L 1010 1450" stroke={color} strokeWidth="2" opacity=".25"/>{Array.from({length:12},(_,i)=><circle key={i} cx={70+i*85} cy="1450" r={i<frame%300/25?5:2} fill={color}/>)}</svg>;
export const PyramidExplainer:React.FC = () => {
 const frame=useCurrentFrame();const {fps}=useVideoConfig();const idx=Math.min(5,Math.floor(frame/300));const local=frame-idx*300;const s=S[idx];
 const enter=interpolate(local,[0,24],[0,1],{...clamp,easing:Easing.out(Easing.back(1.15))});const exit=interpolate(local,[278,300],[1,0],clamp);const opacity=Math.min(enter,exit);
 return <AbsoluteFill style={{background:P.cream,color:P.ink,fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
 <AbsoluteFill style={{background:"radial-gradient(circle at 75% 25%,rgba(255,255,255,.85),transparent 38%),linear-gradient(145deg,#FFF5E4 0%,#F1D19B 100%)"}}/>
 <MotionLines frame={frame} color={s.color}/>
 <div style={{position:"absolute",top:54,left:62,right:62,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:20,fontWeight:900,letterSpacing:3}}><span style={{background:P.ink,color:P.cream,padding:"13px 20px",borderRadius:7}}>HISTORY IN MOTION</span><span>{String(idx+1).padStart(2,"0")} / 06</span></div>
 <div style={{position:"absolute",top:126,left:62,right:62,height:8,background:"rgba(38,51,74,.13)",borderRadius:8,overflow:"hidden"}}><div style={{height:"100%",width:(frame/1800*100)+"%",background:s.color,borderRadius:8}}/></div>
 <div style={{position:"absolute",top:178,left:52,right:52,height:930,opacity,transform:"translateY("+(1-enter)*24+"px)"}}>
 <div style={{position:"absolute",top:14,left:12,zIndex:2,background:s.color,color:"#fff",padding:"12px 18px",borderRadius:7,fontWeight:900,fontSize:19,letterSpacing:2}}>{s.chip}</div>
 <Pyramid3D scene={idx} frame={frame}/>
 <div style={{position:"absolute",right:18,bottom:30,background:"rgba(255,246,230,.94)",border:"2px solid "+s.color,padding:"14px 18px",borderRadius:10,fontWeight:900,fontSize:17,color:P.ink,letterSpacing:1}}>{s.fact}</div></div>
 <div style={{position:"absolute",left:66,right:66,bottom:198,opacity,transform:"translateY("+(1-enter)*35+"px)"}}>
 <div style={{fontSize:20,fontWeight:900,letterSpacing:3,color:s.color,marginBottom:17}}>{s.label}</div>
 <div style={{fontSize:57,lineHeight:1.03,fontWeight:900,letterSpacing:-1.8,whiteSpace:"pre-line"}}>{s.title}</div>
 <div style={{marginTop:19,fontSize:25,lineHeight:1.38,fontWeight:500,maxWidth:940,color:"#4E5A6D"}}>{s.sub}</div></div>
 <div style={{position:"absolute",bottom:58,left:66,right:66,display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:17,fontWeight:800,letterSpacing:2,color:"#59677A"}}><span>MESIR KUNO • GIZA</span><span>{Math.floor(frame/fps)} SEC</span></div>
 </AbsoluteFill>;
};
