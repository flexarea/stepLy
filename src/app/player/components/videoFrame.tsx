'use client';

import { useVideoPlayer } from '../hooks/useVideoPlayer';
import ControlBar from './controlBar';
import ProgressBar from './progressBar';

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

  return (
    <div className="py-3 max-w-3xl max-h-[400px] w-full">
      {title && (
        <h4 className="text-lg antialiased font-medium tracking-tighter py-2 mb-2 text-center text-gray-600">
          {title}
        </h4>
      )}

      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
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
