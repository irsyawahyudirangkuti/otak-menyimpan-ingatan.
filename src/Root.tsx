import React from "react";
import { Composition } from "remotion";
import { FaceRecognition } from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="FaceRecognition"
    component={FaceRecognition}
    durationInFrames={1800}
    fps={30}
    width={1080}
    height={1920}
  />
);