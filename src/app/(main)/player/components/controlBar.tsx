'use client'

import { RotateCcw, Bookmark, Pause, Play } from 'lucide-react';
import { supabaseClient } from '@/lib/client';

type ControlBarProps = {
  onAction: () => void
  handlePause: () => void
  pauseFlag: boolean
}

const ControlBar = ({ onAction, handlePause, pauseFlag }: ControlBarProps) => {

  /*
   * TODO: define handleBookMark to save video to bookmark of current session user
   * */
  const handleBookMark = () => {
  }

  return (
    <div className='flex justify-center w-full'>
      <button
        className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
        title="Pause video"
        onClick={handlePause}
      >
        {pauseFlag ?
          <Play className='w-4 h-4' /> :
          <Pause className='w-4 h-4' />
        }
      </button>
      <button
        onClick={onAction}
        className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
        title="Restart video"
      >
        <RotateCcw className='w-4 h-4' />
      </button>
      <button
        className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
        title="Bookmark video"
        onClick={handleBookMark}
      >
        <Bookmark className='w-4 h-4' />
      </button>
    </div>
  )
}

export default ControlBar;
