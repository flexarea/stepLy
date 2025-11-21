'use client';

import { useState, useRef, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import Header from '@/components/header';
import HelpMenu from '@/components/helper-menu';
import ControlBar from './components/controlBar';

const MAX_REPLAYS = 1;
const LOOP_DETECTION_THRESHOLD = 0.1;
const UPDATE_FPS = 30;
const UPDATE_INTERVAL = 1000 / UPDATE_FPS;

export default function HomePage() {
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pauseFlag, setPauseFlag] = useState<boolean>(false)
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lastTimeRef = useRef(0);
  const shouldStopRef = useRef(false);
  const replayCountRef = useRef(0)
  const isSeekingRef = useRef(false);

  const pauseVideo = () => {
    const video = videoRef.current;
    if (video) {
      if (video.paused) {
        /*check if video is not completed*/
        if (shouldStopRef.current) {
          setPauseFlag(false);
          restartVideo();
          return;
        }
        video.play(); //resume video

      } else {
        video.pause(); //pause video
      }
      setPauseFlag(!pauseFlag); //  switch pause flag
    }
  }

  // Core seeking logic
  const updateVideoTime = (clientX: number) => {
    const video = videoRef.current;
    const progressBar = progressBarRef.current;

    if (!video || !progressBar || !video.duration) return;

    // Get the progress bar's position and dimensions
    const rect = progressBar.getBoundingClientRect();

    // Calculate click position relative to the bar, clamped to bar boundaries
    const clickX = Math.max(0, Math.min(clientX - rect.left, rect.width));

    // Convert to percentage
    const percentage = (clickX / rect.width) * 100;

    // Convert percentage to video time
    const newTime = (percentage / 100) * video.duration;

    // Update video and progress
    video.currentTime = newTime;
    setProgress(percentage);
    lastTimeRef.current = newTime;

    // Reset replay logic if seeking after video stopped
    if (shouldStopRef.current) {
      shouldStopRef.current = false;
      replayCountRef.current = 0;
      video.loop = true;
      if (video.paused) {
        video.play();
        setPauseFlag(false);
      }
    }

    isSeekingRef.current = true; // Mark that we just seeked
    video.currentTime = newTime;

    setTimeout(() => {
      isSeekingRef.current = false; // Clear after 100ms
    }, 100);
  };

  // Handle clicking anywhere on the progress bar
  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return;
    updateVideoTime(e.clientX);
  }

  // start dragging circle
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }

  // Stop dragging
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle dragging
  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    updateVideoTime(e.clientX);
  }

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  const restartVideo = () => {
    const video = videoRef.current;
    if (video) {
      setPauseFlag(false);
      shouldStopRef.current = false;
      replayCountRef.current = 0;
      setProgress(0);
      setIsTransitioning(false);
      lastTimeRef.current = 0;
      video.currentTime = 0;
      video.loop = true;
      video.play();
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number;
    let lastUpdate = 0;

    const updateProgress = (timestamp: number) => {
      // Only update if not stopped
      if (!shouldStopRef.current) {
        /*Throttle updates to target FPS*/
        if (timestamp - lastUpdate >= UPDATE_INTERVAL) {
          if (video.duration) {
            const currentTime = video.currentTime;
            const progressPercent = (currentTime / video.duration) * 100;

            /*check if video looped (current time went backward or reset to near beginning)*/
            if (!isSeekingRef.current && currentTime < lastTimeRef.current && currentTime < video.duration * LOOP_DETECTION_THRESHOLD) {
              replayCountRef.current += 1;
              const newReplayCount = replayCountRef.current;

              /*Stop the video after MAX_REPLAYS*/
              if (newReplayCount >= MAX_REPLAYS) {
                video.pause();
                video.loop = false;
                shouldStopRef.current = true;
                setPauseFlag(true);
              } else {
                setIsTransitioning(true);
                setProgress(0);
                // Re-enable transition after a brief moment
                setTimeout(() => setIsTransitioning(false), 100);
              }
            } else {
              setProgress(progressPercent);
            }

            lastTimeRef.current = currentTime;
          }
          lastUpdate = timestamp;
        }
      }

      // Always continue the loop
      rafId = requestAnimationFrame(updateProgress);
    };

    rafId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className='flex flex-col justify-center items-center bg-white mx-auto container'>
      <Header />
      <div className="py-3 max-w-3xl max-h-[400px] w-full">
        <h4 className='text-lg antialiased font-medium tracking-tighter py-2 mb-2 text-center text-gray-600'>
          How to forget wifi?
        </h4>
        {/*<Stepper />*/}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className='w-full h-full object-cover rounded-lg shadow-2xl shadow-gray-400/50'
        >
          {/* Fallback for browsers that don't support video playback */}
          <source src="/videos/forgetwifi.mp4" type="video/mp4" />
          <source src="/videos/forgetwifi.webm" type="video/webm" />
          <p>Your browser doesn't support video playback.</p>
        </video>

        {/* Simple Progress Slider */}
        <div
          ref={progressBarRef}
          className="mt-6 relative"
          onClick={handleProgressBarClick}
        >
          <div className="w-full h-1 bg-gray-300 rounded-full">
            <div
              className={`h-full bg-blue-500 rounded-full ${isTransitioning ? '' : 'transition-all duration-100'}`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div
            onMouseDown={handleMouseDown}
            className={`absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full shadow-sm ${isTransitioning ? '' : 'transition-all duration-100'}`}
            style={{ left: `${progress}%`, marginLeft: '-6px' }}
          ></div>
        </div>
        <div className='flex items-center justify-center py-3'>
          <ControlBar
            onAction={restartVideo}
            handlePause={pauseVideo}
            pauseFlag={pauseFlag}
          />
        </div>
      </div>
      <HelpMenu />
    </section>
  );
}
