import React from "react";
import {Composition} from "remotion";
import {PyramidExplainer} from "./Video";
import {FireExplainer} from "./FireVideo";
import {TeslaEinsteinDuel} from "./TeslaEinsteinDuel";
export const RemotionRoot:React.FC=()=> <>
 <Composition id="PyramidExplainer" component={PyramidExplainer} durationInFrames={1800} fps={30} width={1080} height={1920}/>
 <Composition id="FireExplainer" component={FireExplainer} durationInFrames={1800} fps={30} width={1080} height={1920}/>
 <Composition id="TeslaEinsteinDuel" component={TeslaEinsteinDuel} durationInFrames={900} fps={30} width={1080} height={1920}/>
</>;
