import React from "react";
import { Composition } from "remotion";
import { BrainMemory } from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="BrainMemory"
    component={BrainMemory}
    durationInFrames={1800}
    fps={30}
    width={1080}
    height={1920}
  />
);