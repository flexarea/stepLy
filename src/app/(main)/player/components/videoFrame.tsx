"use client";

import { useVideoPlayer } from "../hooks/useVideoPlayer";
import ControlBar from "./controlBar";
import ProgressBar from "./progressBar";
import { useState, useMemo } from "react";
import VideoStepper from "@/components/stepper/default";
import { ActionTimeStamps } from "@/types/video";
import { useVideoStepSync } from "../hooks/useVideoStepSync";
import { sortSteps } from "../utils";

interface VideoFrameProps {
  videoSrcMp4?: string;
  videoSrcWebm?: string;
  hlsSourceUrl?: string;
  title?: string;
  currentVideoId: string;
  actionTimeStamps: ActionTimeStamps;
}

export default function VideoFrame({
  videoSrcMp4,
  videoSrcWebm,
  hlsSourceUrl,
  title,
  currentVideoId,
  actionTimeStamps,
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

  const sortedSteps = useMemo(
    () => sortSteps(actionTimeStamps),
    [actionTimeStamps]
  );
  const currentStepIdx = useVideoStepSync(videoRef, sortedSteps);

  const [isLoading, setIsLoading] = useState<boolean>(true);


  return (
    <div className="py-3 max-h-[400px] max-w-3xl w-full">

      {title && (
        <h4 className="text-lg antialiased font-medium tracking-tighter py-1 text-center text-gray-600">
          {title}
        </h4>
      )}

      {actionTimeStamps && (
        <VideoStepper steps={sortedSteps} currentStepIndex={currentStepIdx} />
      )}

      <div className="relative w-full h-[500px]">
        {isLoading && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg" />
        )}

        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          onLoadStart={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          className="w-full h-full  object-cover rounded-lg shadow-2xl shadow-gray-400/50"
        >
          {!hlsSourceUrl && (
            <>
              {videoSrcMp4 && <source src={videoSrcMp4} type="video/mp4" />}
              {videoSrcWebm && <source src={videoSrcWebm} type="video/webm" />}
            </>
          )}
          <p>{"Your browser doesn't support video playback."}</p>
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
          currentVideoId={currentVideoId}
        />
      </div>
    </div>
  );
}
