// hooks/useVideoPlayer.ts
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Hls from "hls.js";
import {
  calculateProgressFromClick,
  calculateNewTime,
  safePlay,
} from "../utils";

const MAX_REPLAYS = 1;
const LOOP_DETECTION_THRESHOLD = 1.0;

export const useVideoPlayer = (hlsSourceUrl?: string) => {
  // State
  const [progress, setProgress] = useState(0);
  const [pauseFlag, setPauseFlag] = useState<boolean>(false);

  // Refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const isDraggingRef = useRef(false);
  const lastTimeRef = useRef(0);
  const shouldStopRef = useRef(false);
  const replayCountRef = useRef(0);
  const wasPlayingRef = useRef(false);

  // --- Initialize HLS.js ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hlsSourceUrl) return;

    // Check if HLS is supported natively (Safari)
    /*
		if (video.canPlayType('application/vnd.apple.mpegurl')) {
			console.log('NATIVE HLS - setting src directly');
			video.src = hlsSourceUrl;
			return;
		}
		 * */

    // Check if HLS.js is supported
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        preserveManualLevelOnError: true,
      });

      hlsRef.current = hls;
      hls.loadSource(hlsSourceUrl);
      hls.attachMedia(video);

      // Force highest quality variant
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        hls.loadLevel = hls.levels.length - 1; // not currentLevel
      });

      // Handle HLS errors
      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              console.error("HLS: Fatal network error, trying to recover...");
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              console.error("HLS: Fatal media error, trying to recover...");
              hls.recoverMediaError();
              break;
            default:
              console.error("HLS: Fatal error, destroying instance...");
              hls.destroy();
              break;
          }
        }
      });

      return () => {
        if (hlsRef.current) {
          hlsRef.current.destroy();
          hlsRef.current = null;
        }
      };
    } else {
      console.error("HLS.js is not supported in this browser");
    }
  }, [hlsSourceUrl]);

  // --- Sync React State with Video Events ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setPauseFlag(false);
    const onPause = () => setPauseFlag(true);
    const onEnded = () => setPauseFlag(true);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onEnded);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onEnded);
    };
  }, []);

  // --- Logic: Seek & Drag ---
  const updateVideoTime = useCallback((clientX: number) => {
    const video = videoRef.current;
    const progressBar = progressBarRef.current;

    if (!video || !progressBar || !video.duration) return;

    const rect = progressBar.getBoundingClientRect();
    const percentage = calculateProgressFromClick(clientX, rect);
    const newTime = calculateNewTime(percentage, video.duration);

    setProgress(percentage);
    video.currentTime = newTime;
    lastTimeRef.current = newTime;

    if (shouldStopRef.current) {
      shouldStopRef.current = false;
      replayCountRef.current = 0;
      video.loop = true;
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    isDraggingRef.current = true;

    const video = videoRef.current;
    if (video) {
      wasPlayingRef.current = !video.paused && !video.ended;
      video.pause();
    }
    updateVideoTime(e.clientX);
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) return;
    updateVideoTime(e.clientX);
  };

  // --- Global Drag Listeners ---
  useEffect(() => {
    const handleMouseUp = () => {
      const video = videoRef.current;
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        if (wasPlayingRef.current && !shouldStopRef.current && video) {
          safePlay(video);
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        updateVideoTime(e.clientX);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [updateVideoTime]);

  // --- Controls ---
  const restartVideo = () => {
    const video = videoRef.current;
    if (video) {
      shouldStopRef.current = false;
      replayCountRef.current = 0;
      lastTimeRef.current = 0;
      setProgress(0);
      video.currentTime = 0;
      video.loop = true;
      safePlay(video);
    }
  };

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldStopRef.current) {
      restartVideo();
    } else if (video.paused) {
      safePlay(video);
    } else {
      video.pause();
    }
  };

  // --- Animation Frame Loop ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number;

    const updateLoop = () => {
      if (!isDraggingRef.current && !shouldStopRef.current) {
        if (video.duration) {
          const currentTime = video.currentTime;

          if (Number.isFinite(currentTime) && video.duration > 0) {
            const progressPercent = (currentTime / video.duration) * 100;
            setProgress(progressPercent);

            // Loop Detection Logic
            const isLooping =
              currentTime < lastTimeRef.current &&
              currentTime < LOOP_DETECTION_THRESHOLD &&
              lastTimeRef.current > video.duration - LOOP_DETECTION_THRESHOLD;

            if (isLooping) {
              replayCountRef.current += 1;
              if (replayCountRef.current >= MAX_REPLAYS) {
                video.pause();
                video.loop = false;
                shouldStopRef.current = true;
                setProgress(100);
                video.currentTime = video.duration;
                lastTimeRef.current = video.duration;
              } else {
                lastTimeRef.current = currentTime;
              }
            } else {
              lastTimeRef.current = currentTime;
            }
          }
        }
      }
      rafId = requestAnimationFrame(updateLoop);
    };

    rafId = requestAnimationFrame(updateLoop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return {
    videoRef,
    progressBarRef,
    progress,
    pauseFlag,
    handleMouseDown,
    handleProgressBarClick,
    restartVideo,
    togglePlayPause,
  };
};
