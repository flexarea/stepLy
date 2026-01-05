'use client';

import { useVideoPlayer } from '../hooks/useVideoPlayer';
import ControlBar from './controlBar';
import ProgressBar from './progressBar';
import { useState } from 'react';

interface VideoFrameProps {
  videoSrcMp4?: string;
  videoSrcWebm?: string;
  hlsSourceUrl?: string;
  title?: string;
}

export default function VideoFrame({
  videoSrcMp4,
  videoSrcWebm,
  hlsSourceUrl,
  title,
}: VideoFrameProps) {
  const {
    videoRef,
    progressBarRef,
    progress,
    pauseFlag,
    handleMouseDown,
    handleProgressBarClick,
    restartVideo,
    togglePlayPause,
  } = useVideoPlayer(hlsSourceUrl);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  return (
    <div className="py-3 max-h-[400px] max-w-3xl w-full">
      {/*
        TODO: add search query result
      */}
      {title && (
        <h4 className="text-lg antialiased font-medium tracking-tighter py-2 mb-2 text-center text-gray-600">
          {title}
        </h4>
      )}


      <div className={`relative w-full h-full ${isLoading ? 'aspect-video' : 'aspect-auto'}`}>
        {

          isLoading &&
          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg" />
        }

        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          onLoadStart={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          className="w-full h-full object-cover rounded-lg shadow-2xl shadow-gray-400/50"
        >
          {!hlsSourceUrl && (
            <>
              {videoSrcMp4 && <source src={videoSrcMp4} type="video/mp4" />}
              {videoSrcWebm && <source src={videoSrcWebm} type="video/webm" />}
            </>
          )}
          <p>Your browser doesn't support video playback.</p>
        </video>
      </div>

      <ProgressBar
        ref={progressBarRef}
        progress={progress}
        onMouseDown={handleMouseDown}
        onClick={handleProgressBarClick}
      />

      <div className="flex items-center justify-center py-3">
        <ControlBar
          onAction={restartVideo}
          handlePause={togglePlayPause}
          pauseFlag={pauseFlag}
        />
      </div>
    </div>
  );
}
