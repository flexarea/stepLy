'use client'

import { RotateCcw, Bookmark, Pause, Play } from 'lucide-react';

type ControlBarProps = {
  onAction: () => void
  handlePause: () => void
  pauseFlag: boolean
}

const ControlBar = ({ onAction, handlePause, pauseFlag }: ControlBarProps) => {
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
      >
        <Bookmark className='w-4 h-4' />
      </button>
    </div>
  )
}

export default ControlBar;
