'use client';

import { useState, useRef, useEffect } from 'react';
import Header from '@/components/header';
import HelpMenu from '@/components/helper-menu';
import ControlBar from './components/controlBar';

const MAX_REPLAYS = 1;
const LOOP_DETECTION_THRESHOLD = 1.0;

export default function HomePage() {
  const [progress, setProgress] = useState(0);
  const [pauseFlag, setPauseFlag] = useState<boolean>(false);

  const isDraggingRef = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const lastTimeRef = useRef(0);
  const shouldStopRef = useRef(false);
  const replayCountRef = useRef(0);

  // NEW REF: Remembers if video was playing before user started dragging
  const wasPlayingRef = useRef(false);

  // --- 1. Sync React State with Video Events ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setPauseFlag(false);
    const onPause = () => setPauseFlag(true);
    const onEnded = () => setPauseFlag(true);

    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  // --- 2. Core Logic: Seek & Drag ---
  const updateVideoTime = (clientX: number) => {
    const video = videoRef.current;
    const progressBar = progressBarRef.current;

    if (!video || !progressBar || !video.duration) return;

    const rect = progressBar.getBoundingClientRect();
    const clickX = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (clickX / rect.width) * 100;
    const newTime = (percentage / 100) * video.duration;

    setProgress(percentage);

    if (Number.isFinite(newTime)) {
      video.currentTime = newTime;
      lastTimeRef.current = newTime;
    }

    if (shouldStopRef.current) {
      shouldStopRef.current = false;
      replayCountRef.current = 0;
      video.loop = true;
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    isDraggingRef.current = true;

    const video = videoRef.current;
    if (video) {
      // 1. Capture state BEFORE pausing
      // If video is NOT paused and NOT ended, it is "playing"
      wasPlayingRef.current = !video.paused && !video.ended;

      // 2. Pause strictly for scrubbing performance
      video.pause();
    }

    updateVideoTime(e.clientX);
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) return;
    updateVideoTime(e.clientX);
  };

  // Global Drag Listeners
  useEffect(() => {
    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;

        // 3. Restore State
        // Only play if it was playing BEFORE drag started AND we aren't stopped
        if (wasPlayingRef.current && !shouldStopRef.current && videoRef.current) {
          videoRef.current.play();
        }
        // If wasPlayingRef is false, we do nothing, so it remains paused.
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        updateVideoTime(e.clientX);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // --- 3. Toggle & Restart ---
  const restartVideo = () => {
    const video = videoRef.current;
    if (video) {
      shouldStopRef.current = false;
      replayCountRef.current = 0;
      lastTimeRef.current = 0;
      setProgress(0);
      video.currentTime = 0;
      video.loop = true;
      video.play();
    }
  };

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (shouldStopRef.current) {
      restartVideo();
    } else if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  // --- 4. Animation Frame Loop ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number;

    const updateProgress = () => {
      if (!isDraggingRef.current && !shouldStopRef.current) {
        if (video.duration) {
          const currentTime = video.currentTime;

          if (Number.isFinite(currentTime) && video.duration > 0) {
            const progressPercent = (currentTime / video.duration) * 100;
            setProgress(progressPercent);

            const isLooping = currentTime < lastTimeRef.current &&
              currentTime < LOOP_DETECTION_THRESHOLD &&
              lastTimeRef.current > (video.duration - LOOP_DETECTION_THRESHOLD);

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
      rafId = requestAnimationFrame(updateProgress);
    };

    rafId = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section className='flex flex-col justify-center items-center bg-white mx-auto container'>
      <Header />
      <div className="py-3 max-w-3xl max-h-[400px] w-full">
        <h4 className='text-lg antialiased font-medium tracking-tighter py-2 mb-2 text-center text-gray-600'>
          How to forget wifi?
        </h4>

        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className='w-full h-full object-cover rounded-lg shadow-2xl shadow-gray-400/50'
        >
          <source src="/videos/forgetwifi.mp4" type="video/mp4" />
          <source src="/videos/forgetwifi.webm" type="video/webm" />
          <p>Your browser doesn't support video playback.</p>
        </video>

        {/* Progress Bar */}
        <div
          ref={progressBarRef}
          className="mt-6 relative cursor-pointer group touch-none select-none py-2"
          onMouseDown={handleMouseDown}
          onClick={handleProgressBarClick}
        >
          <div className="w-full h-1 bg-gray-300 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full will-change-[width]"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div
            className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full shadow-sm group-hover:scale-125 transition-transform will-change-[left]"
            style={{ left: `${progress}%`, marginLeft: '-6px' }}
          ></div>
        </div>

        <div className='flex items-center justify-center py-3'>
          <ControlBar
            onAction={restartVideo}
            handlePause={togglePlayPause}
            pauseFlag={pauseFlag}
          />
        </div>
      </div>
      <HelpMenu />
    </section>
  );
}
