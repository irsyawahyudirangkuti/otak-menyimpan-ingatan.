import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from "remotion";

const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const smooth=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{...clamp,easing:Easing.inOut(Easing.cubic)});
const pulse=(f:number,s=0.12)=>0.5+0.5*Math.sin(f*s);

function Lightning({frame,color="#7ceaff",seed=0}:{frame:number;color?:string;seed?:number}){
 const paths=Array.from({length:7},(_,i)=>{const x=150+i*130+Math.sin(frame*.17+i*3+seed)*55;return `M ${x} 0 l ${-35+Math.sin(frame*.21+i)*60} 180 l ${45+Math.cos(frame*.19+i)*40} 110 l ${-65+Math.sin(frame*.13+i)*30} 170`;});
 return <g fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" opacity=".85" filter="url(#glow)">{paths.map((d,i)=><path key={i} d={d} opacity={.35+(i%3)*.2}/>)}</g>;
}
function Tesla({x=0,y=0,scale=1,lean=0,charge=0,frame=0}:{x?:number;y?:number;scale?:number;lean?:number;charge?:number;frame?:number}){
 return <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${lean})`}>
  <ellipse cx="0" cy="690" rx="205" ry="42" fill="#050a18" opacity=".65"/>
  <path d="M-155 330 Q-245 460 -220 690 L-150 720 L-80 560 L-35 735 L80 735 L95 520 L175 700 L240 680 Q230 430 140 330Z" fill="#101c3d" stroke="#91d9ff" strokeWidth="8"/>
  <path d="M-145 360 L-25 430 L-5 700 L-105 685Z" fill="#182b55"/><path d="M-10 430 L100 360 L145 680 L20 710Z" fill="#0b1530"/>
  <path d="M-170 370 Q-280 435 -335 585 L-285 625 Q-190 550 -115 485Z" fill="#d4a078" stroke="#f4c39c" strokeWidth="8"/>
  <path d="M145 365 Q255 400 300 510 L250 565 Q170 505 110 470Z" fill="#d4a078" stroke="#f4c39c" strokeWidth="8"/>
  <path d="M-112 120 Q-175 15 -90 -75 Q-10 -155 105 -75 Q185 -15 130 135 L110 335 Q0 390 -112 320Z" fill="#d9a47d" stroke="#f5c7a5" strokeWidth="8"/>
  <path d="M-145 125 Q-230 -35 -95 -145 Q-25 -205 90 -150 Q185 -110 160 40 L125 15 L95 -65 L45 -18 L-5 -65 L-70 10 L-120 5Z" fill="#dce7ee" stroke="#f4f6f8" strokeWidth="10"/>
  <path d="M-130 -15 Q-95 -120 -10 -135 M-75 -70 Q-15 -155 80 -110 M35 -80 Q125 -65 145 20" fill="none" stroke="#9eacb9" strokeWidth="13" strokeLinecap="round"/>
  <path d="M-85 115 Q-48 82 -15 115 M35 115 Q72 82 105 115" fill="none" stroke="#25364b" strokeWidth="13" strokeLinecap="round"/>
  <path d="M-65 145 Q-42 132 -18 145 M42 145 Q66 132 88 145" stroke="#111827" strokeWidth="10" fill="none"/>
  <ellipse cx="-42" cy="145" rx="13" ry="19" fill="#101b2d"/><ellipse cx="68" cy="145" rx="13" ry="19" fill="#101b2d"/>
  <path d="M-10 155 L-28 210 L8 214" fill="none" stroke="#9b684f" strokeWidth="9"/>
  <path d="M-60 255 Q0 280 62 245" stroke="#4c2d2c" strokeWidth="12" fill="none"/>
  <path d="M-20 330 L0 450 L28 330" fill="#e6f2f8"/><path d="M-15 350 L0 420 L17 350" fill="#273d62"/>
  <path d="M-260 555 Q-315 590 -320 660 Q-300 710 -245 680 L-205 620Z" fill="#d6a078"/>
  <path d="M235 500 Q300 500 330 570 L315 640 Q260 665 225 605Z" fill="#d6a078"/>
  {charge>0&&<g opacity={charge} filter="url(#glow)"><circle cx="300" cy="555" r={80+charge*35} fill="none" stroke="#70e9ff" strokeWidth="12"/><circle cx="300" cy="555" r={130+charge*40} fill="none" stroke="#229bff" strokeWidth="5" strokeDasharray="30 22" transform={`rotate(${frame*3} 300 555)`}/></g>}
 </g>;
}
function Einstein({x=0,y=0,scale=1,lean=0,charge=0,frame=0}:{x?:number;y?:number;scale?:number;lean?:number;charge?:number;frame?:number}){
 return <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${lean})`}>
  <ellipse cx="0" cy="690" rx="205" ry="42" fill="#050a18" opacity=".65"/>
  <path d="M-160 335 Q-240 470 -210 700 L-110 720 L-55 550 L-5 730 L105 730 L100 520 L185 690 L235 670 Q225 430 145 335Z" fill="#48213d" stroke="#e9b6da" strokeWidth="8"/>
  <path d="M-135 365 L-10 425 L5 700 L-105 690Z" fill="#6b3153"/><path d="M-5 425 L120 360 L150 680 L30 700Z" fill="#301a35"/>
  <path d="M-165 380 Q-280 430 -330 555 L-270 610 Q-180 545 -115 480Z" fill="#c99775" stroke="#e9b89a" strokeWidth="8"/>
  <path d="M145 370 Q260 405 320 510 L265 570 Q180 510 115 475Z" fill="#c99775" stroke="#e9b89a" strokeWidth="8"/>
  <path d="M-125 120 Q-175 10 -95 -75 Q-15 -145 105 -75 Q185 -5 130 140 L110 330 Q0 390 -115 320Z" fill="#c99a78" stroke="#f0c7a8" strokeWidth="8"/>
  <path d="M-150 95 Q-245 -10 -150 -125 Q-105 -205 -20 -150 Q35 -210 125 -145 Q215 -90 155 65 L125 10 Q90 -40 50 -10 L5 -65 L-55 -10 L-110 50Z" fill="#f1eee6" stroke="#fff" strokeWidth="10"/>
  <path d="M-150 25 Q-235 -55 -170 -125 M-95 -95 Q-45 -175 5 -145 M75 -115 Q155 -100 170 -25 M135 15 Q205 65 155 120" fill="none" stroke="#c8c5c1" strokeWidth="18" strokeLinecap="round"/>
  <path d="M-95 120 Q-52 82 -18 118 M28 118 Q70 82 105 120" fill="none" stroke="#5c493f" strokeWidth="13" strokeLinecap="round"/>
  <ellipse cx="-48" cy="145" rx="14" ry="19" fill="#171b29"/><ellipse cx="66" cy="145" rx="14" ry="19" fill="#171b29"/>
  <path d="M-10 155 L-27 210 L9 214" fill="none" stroke="#9b7158" strokeWidth="9"/>
  <path d="M-95 220 Q-45 190 0 225 Q45 190 100 220 Q80 305 10 290 Q-10 265 -30 290 Q-90 300 -95 220Z" fill="#e9e2d9" stroke="#fff" strokeWidth="6"/>
  <path d="M-35 335 L0 450 L38 335" fill="#eee8e3"/><path d="M-10 350 L0 420 L15 350" fill="#7b395b"/>
  {charge>0&&<g opacity={charge} filter="url(#glow)"><circle cx="300" cy="555" r={90+charge*35} fill="none" stroke="#e5b5ff" strokeWidth="10" strokeDasharray="18 12" transform={`rotate(${-frame*2} 300 555)`}/><ellipse cx="300" cy="555" rx={150+charge*30} ry={55+charge*18} fill="none" stroke="#b68cff" strokeWidth="7" transform={`rotate(${frame*2} 300 555)`}/></g>}
 </g>;
}
const title=["TWO MINDS. ONE ARENA.","THE STORM AWAKENS","TIME ITSELF BENDS","THE FINAL COLLISION","WHO WILL PREVAIL?"];
const sub=["NIKOLA TESLA  VS  ALBERT EINSTEIN","TESLA UNLEASHES THE VOLTAGE","EINSTEIN DISTORTS REALITY","A BATTLE BEYOND SCIENCE","YOU DECIDE"];
export const TeslaEinsteinDuel:React.FC=()=>{
 const f=useCurrentFrame();
 const scene=f<150?0:f<360?1:f<570?2:f<780?3:4;
 const start=[0,150,360,570,780][scene],len=[150,210,210,210,120][scene],t=f-start;
 const fade=Math.min(smooth(t,0,15),1-smooth(t,len-18,len));
 const shake=scene===3?Math.sin(f*1.7)*18*(1-smooth(t,195,210)):Math.sin(f*.4)*3;
 const zoom=scene===0?1.08:scene===1?1.08+smooth(t,0,210)*.2:scene===2?1.08+smooth(t,0,210)*.18:scene===3?1.35+Math.sin(t*.18)*.08:1.2;
 const teslaCharge=scene===1?smooth(t,15,110):scene===3?1:0;
 const einsteinCharge=scene===2?smooth(t,15,110):scene===3?1:0;
 const clash=scene===3?smooth(t,35,110):0;
 const flash=scene===3?Math.max(0,1-Math.abs(t-112)/13):0;
 const tx=scene===0?-105:scene===1?-30+smooth(t,120,210)*210:scene===2?-420:scene===3?-120+Math.sin(t*.08)*75: -90;
 const ex=scene===0?105:scene===1?420:scene===2?30-smooth(t,120,210)*210:scene===3?120-Math.sin(t*.08)*75:90;
 return <AbsoluteFill style={{background:"#080b18",overflow:"hidden",fontFamily:"Arial, sans-serif",color:"white"}}>
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
   <defs>
    <linearGradient id="bg" x2="0" y2="1"><stop stopColor="#080d20"/><stop offset=".55" stopColor="#18213c"/><stop offset="1" stopColor="#050713"/></linearGradient>
    <radialGradient id="blue"><stop stopColor="#83efff" stopOpacity=".9"/><stop offset="1" stopColor="#167bff" stopOpacity="0"/></radialGradient>
    <radialGradient id="purple"><stop stopColor="#f0c5ff" stopOpacity=".8"/><stop offset="1" stopColor="#873bff" stopOpacity="0"/></radialGradient>
    <filter id="glow"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="blur"><feGaussianBlur stdDeviation="22"/></filter>
   </defs>
   <rect width="1080" height="1920" fill="url(#bg)"/>
   <g opacity=".35" stroke="#7893c7" strokeWidth="2">{Array.from({length:18},(_,i)=><path key={i} d={`M${i*70-300} 0 L${i*90+200} 1920`}/>)}{Array.from({length:24},(_,i)=><path key={i} d={`M0 ${i*90} Q540 ${i*90-80} 1080 ${i*90}`}/>)}</g>
   <circle cx="190" cy="830" r="370" fill="url(#blue)" opacity={.42+teslaCharge*.35} filter="url(#blur)"/>
   <circle cx="890" cy="800" r="390" fill="url(#purple)" opacity={.4+einsteinCharge*.4} filter="url(#blur)"/>
   <g opacity={.8}><Lightning frame={f} color="#59dfff" seed={1}/>{scene>=2&&<Lightning frame={f+45} color="#d6a0ff" seed={3}/>}</g>
   <g transform={`translate(${shake} 0) scale(${zoom}) translate(${540*(1-1/zoom)} ${900*(1-1/zoom)})`}>
    <g transform={`translate(${tx} 470)`}><Tesla scale={scene===0?1.05:1.13} lean={scene===1?-7:scene===3?-16:0} charge={teslaCharge} frame={f}/></g>
    <g transform={`translate(${ex} 470)`}><Einstein scale={scene===0?1.05:1.13} lean={scene===2?7:scene===3?16:0} charge={einsteinCharge} frame={f}/></g>
   </g>
   {scene===1&&<g filter="url(#glow)" opacity={teslaCharge}><circle cx="260" cy="1050" r={140+teslaCharge*160} fill="none" stroke="#61eaff" strokeWidth="12" strokeDasharray="35 18" transform={`rotate(${f*2} 260 1050)`}/><path d="M300 1050 Q480 920 560 1100 T800 1080" stroke="#8cefff" strokeWidth="15" fill="none"/></g>}
   {scene===2&&<g filter="url(#glow)" opacity={einsteinCharge}><ellipse cx="810" cy="1020" rx={260+einsteinCharge*90} ry="110" fill="none" stroke="#d9a6ff" strokeWidth="12" transform={`rotate(${f*2} 810 1020)`}/><ellipse cx="810" cy="1020" rx="180" ry={270+einsteinCharge*70} fill="none" stroke="#b889ff" strokeWidth="9" transform={`rotate(${-f*2} 810 1020)`}/></g>}
   {scene===3&&<g filter="url(#glow)" opacity={clash}><path d={`M80 990 L${540+Math.sin(f)*45} 1170 L1000 930`} fill="none" stroke="#d8faff" strokeWidth={22+clash*20}/><circle cx="540" cy="1060" r={90+clash*260} fill="url(#blue)" opacity=".9"/><circle cx="540" cy="1060" r={70+clash*220} fill="none" stroke="#fff" strokeWidth="8" strokeDasharray="25 16"/></g>}
   {/* Animated combat choreography: moving attack projectiles, impact debris and perspective speed lines. */}
   {scene===1&&<g filter="url(#glow)">
     <path d={`M ${250+Math.sin(f*.12)*25} 1050 Q ${430+Math.sin(f*.2)*70} ${850+Math.cos(f*.15)*80} ${Math.min(930,300+(t/210)*650)} 1060`} fill="none" stroke="#9cf5ff" strokeWidth={10+teslaCharge*12} strokeLinecap="round" opacity={teslaCharge}/>
     <circle cx={Math.min(930,300+(t/210)*650)} cy={1060+Math.sin(f*.22)*24} r={22+teslaCharge*28} fill="#e8ffff" opacity={teslaCharge}/>
     {Array.from({length:12},(_,i)=><path key={i} d={`M ${Math.min(930,300+(t/210)*650)-90-i*9} ${1010+i*9} l -${65+i*5} ${-18+i*4}`} stroke="#70eaff" strokeWidth="4" opacity={teslaCharge*.65} />)}
   </g>}
   {scene===2&&<g filter="url(#glow)" transform={`translate(810 1020) rotate(${f*2})`} opacity={einsteinCharge}>
     <ellipse rx={110+einsteinCharge*100} ry={38+einsteinCharge*38} fill="none" stroke="#f0c9ff" strokeWidth="10" strokeDasharray="22 12"/>
     <ellipse rx={65+einsteinCharge*65} ry={155+einsteinCharge*80} fill="none" stroke="#a77bff" strokeWidth="7" transform={`rotate(60)`}/>
     <path d="M-220 0 Q-90 -130 0 0 T220 0" fill="none" stroke="#fff0ff" strokeWidth="7" strokeDasharray="18 15"/>
   </g>}
   {scene===3&&<g>
     {Array.from({length:34},(_,i)=>{const a=i*Math.PI*2/34+f*.09;const r=90+clash*420+((i*37)%90);const x=540+Math.cos(a)*r;const y=1080+Math.sin(a)*r;return <path key={i} d={`M ${x} ${y} l ${Math.cos(a)*(-18-i%5*8)} ${Math.sin(a)*(-18-i%5*8)}`} stroke={i%2?"#8beeff":"#e6b8ff"} strokeWidth={2+i%4} opacity={clash*.85}/>;})}
     <circle cx="540" cy="1080" r={180+clash*370} fill="none" stroke="#d8faff" strokeWidth={5} opacity={clash*.75} strokeDasharray="24 20"/>
   </g>}
   {/* Wind-driven debris keeps the arena alive between attacks. */}
   {Array.from({length:46},(_,i)=>{const x=(i*191+f*(2+i%6)*3)%1180-50;const y=(i*277-f*(1+i%4)*4+2100)%1920;return <path key={i} d={`M ${x} ${y} l ${8+i%9} ${-4+i%7}`} stroke={i%3===0?"#9beaff":"#b9c4da"} strokeWidth={1+i%3} opacity={.22+.35*pulse(f+i,.07)}/>;})}
   {flash>0&&<rect width="1080" height="1920" fill="#fff" opacity={flash*.82}/>} 
   {Array.from({length:65},(_,i)=>{const x=(i*173+f*(i%4+1)*4)%1080,y=(i*317-f*(i%5+1)*5+1920)%1920;return <circle key={i} cx={x} cy={y} r={i%4===0?4:2} fill={i%2?"#a5eaff":"#e2b5ff"} opacity={.2+.6*pulse(f+i,.08)}/>;})}
   <rect x="0" y="0" width="1080" height="1920" fill="url(#bg)" opacity=".05"/>
  </svg>
  <AbsoluteFill style={{pointerEvents:"none",justifyContent:"space-between",padding:"74px 54px 82px",boxSizing:"border-box"}}>
   <div style={{display:"flex",justifyContent:"space-between",fontSize:20,fontWeight:900,letterSpacing:5,textShadow:"0 2px 10px #000"}}><span>GENIUS ARENA</span><span>00:{String(Math.floor(f/30)).padStart(2,"0")}</span></div>
   <div style={{alignSelf:"stretch",textAlign:"center",marginTop:"auto",marginBottom:100,opacity:fade,transform:`translateY(${(1-fade)*35}px)`,textShadow:"0 5px 28px #000"}}>
    <div style={{fontSize:22,fontWeight:900,letterSpacing:7,color:"#b9dfff",marginBottom:20}}>{sub[scene]}</div>
    <div style={{fontSize:scene===4?58:68,fontWeight:1000,lineHeight:1.04,letterSpacing:-2}}>{title[scene]}</div>
   </div>
   <div style={{height:5,background:"rgba(255,255,255,.2)",borderRadius:8,overflow:"hidden"}}><div style={{height:"100%",width:(f/900*100)+"%",background:"linear-gradient(90deg,#49dfff,#c18aff)"}}/></div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
