'use client';

import { useState, useRef, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import SearchVideo from '@/components/inputs/searchVideo';
import Stepper from '@/components/stepper';
import AvatarMenu from '@/components/avatar-menu';
import HelpMenu from '@/components/helper-menu';
import FeedbackButton from '@/components/feedback-button';
import HeaderMenu from '@/components/header-menu';

export default function HomePage() {
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastTimeRef = useRef(0);
  const shouldStopRef = useRef(false);

  const restartVideo = () => {
    const video = videoRef.current;
    if (video) {
      shouldStopRef.current = false;
      setReplayCount(0);
      setProgress(0);
      setIsTransitioning(false);
      video.currentTime = 0;
      video.loop = true;
      video.play();
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      if (shouldStopRef.current) {
        return;
      }
      
      if (video.duration) {
        const currentTime = video.currentTime;
        const progressPercent = (currentTime / video.duration) * 100;
        
        // Check if video looped (current time went backwards or reset to near beginning)
        if (currentTime < lastTimeRef.current && currentTime < video.duration * 0.1) {
          const newReplayCount = replayCount + 1;
          console.log(newReplayCount);
          setReplayCount(newReplayCount);
          
          if (newReplayCount >= 4) {
            // Stop the video after 4 replays
            video.pause();
            video.loop = false;
            shouldStopRef.current = true;
            return;
          }
          
          setIsTransitioning(true);
          setProgress(0);
          // Re-enable transition after a brief moment
          setTimeout(() => setIsTransitioning(false), 100);
        } else {
          setProgress(progressPercent);
        }
        
        lastTimeRef.current = currentTime;
      }
    };

    // Use setInterval for ~60fps (16ms interval) instead of requestAnimationFrame
    const intervalId = setInterval(updateProgress, 16);

    return () => {
      clearInterval(intervalId);
    };
  }, [replayCount]);

  return (
      <section className='flex flex-col justify-center items-center bg-white mx-auto container'>
      <div className="w-full flex justify-between items-center py-8">
        <div className="flex items-center">
          <FeedbackButton />
        </div>

        <div className="flex-1 flex justify-center">
          <h1 className="text-4xl font-bold tracking-tighter bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
            stepLy
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <HeaderMenu />
          <AvatarMenu />
        </div>
      </div>
        <div className='w-full py-3'>
          <SearchVideo />
        </div>
        <div className="py-3 max-w-3xl max-h-[400px] w-full">
          <h4 className='text-lg antialiased font-medium tracking-tighter py-2 mb-3 text-center text-gray-600'>
            How to forget wifi?
          </h4>
          <Stepper />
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
          <div className="mt-6 relative">
            <div className="w-full h-1 bg-gray-300 rounded-full">
              <div 
                className={`h-full bg-blue-500 rounded-full ${isTransitioning ? '' : 'transition-all duration-100'}`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div 
              className={`absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full shadow-sm ${isTransitioning ? '' : 'transition-all duration-100'}`}
              style={{ left: `${progress}%`, marginLeft: '-6px' }}
            ></div>
          </div>
          <div className='flex items-center justify-center py-3'>
            <button 
              onClick={restartVideo}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              title="Restart video"
            >
              <RotateCcw className='w-4 h-4' />
            </button>
          </div>
        </div>
        <HelpMenu />
      </section>
  );
}