import React from 'react';
import { Composition } from 'remotion';
import * as VideoModule from './GeneratedVideo';

export const RemotionRoot: React.FC = () => {
  const duration = (VideoModule as any).durationInFrames || 150;
  const fps = (VideoModule as any).fps || 30;

  return (
    <Composition
      id="MainVideo"
      component={VideoModule.GeneratedVideo}
      durationInFrames={duration}
      fps={fps}
      width={1080}
      height={1920}
    />
  );
};
