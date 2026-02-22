"use client";

import { useVideoPlayer } from "../hooks/useVideoPlayer";
import ControlBar from "./controlBar";
import ProgressBar from "./progressBar";
import { useState, useEffect, useRef, useMemo } from "react";
import { useSearch } from "@/components/providers/searchProvider";
import { getVideos } from "@/lib/db/videos";
import { dbVideoData } from "@/types/video";
import { useRouter } from "next/navigation";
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
  const searchOutBoxRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [videoDataArray, setVideoDataArray] = useState<any>([]);
  const [filteredVideoArray, setFilteredVideo] = useState<dbVideoData[]>([]);
  const { searchQuery, setSearchQuery } = useSearch();
  const router = useRouter();

  const handleResultClick = (videoObject: dbVideoData) => {
    setSearchQuery("");
    setIsOpen(false);
    router.push(`/player/${videoObject.id}`);
  };

  const handleSearch = (videoList: dbVideoData[], searchQuery: string) => {
    const matchQuery = videoList.filter((item: dbVideoData) => {
      return item.video_title.toLowerCase().includes(searchQuery.toLowerCase());
    });
    return matchQuery;
  };

  useEffect(() => {
    async function fetchVideo() {
      const videoData = await getVideos();
      //console.log(videoData)
      setVideoDataArray(videoData);
    }
    fetchVideo();
  }, []);

  useEffect(() => {
    if (!searchQuery?.trim()) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      setFilteredVideo(handleSearch(videoDataArray, searchQuery));
    }, 100)
    return () => clearTimeout(timer)

  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchOutBoxRef.current &&
        !searchOutBoxRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="py-3 max-h-[400px] max-w-3xl w-full">
      {isOpen && (
        <div
          className="flex flex-col items-center absolute left-[54%] w-[457px] h-[300px] bg-white/100 rounded-lg shadow-lg border z-50 -translate-x-1/2 overflow-auto"
          ref={searchOutBoxRef}
        >
          {filteredVideoArray.map((filteredVideo, index) => (
            <button
              key={index}
              className="py-3 w-full hover:bg-[oklch(96.7%_0.003_264.542)]"
              onClick={() => handleResultClick(filteredVideo)}
            >
              {filteredVideo.video_title}
            </button>
          ))}
        </div>
      )}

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
