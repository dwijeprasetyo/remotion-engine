import React from 'react';
import { Composition } from 'remotion';
import { GeneratedVideo } from './GeneratedVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={GeneratedVideo}
      durationInFrames={480}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
