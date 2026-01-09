'use client'

import { RotateCcw, Bookmark, Pause, Play } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useState, useEffect } from 'react';
import { bookmarkDBResponse } from '@/types/video';

type ControlBarProps = {
  onAction: () => void
  handlePause: () => void
  pauseFlag: boolean
  currentVideoId: string
}
{/*TODO: refactor: move this to /types*/ }

type ApiResponse = {
  success: boolean;
  data: Array<{
    video_id: string;
    videos: {
      video_title: string;
      id: string;
    };
  }> | null;
  message?: string;
  status: number;
}

const tempVideoPlaceHolderId = "1b7d90ff-9cc9-4f38-9e14-f76b60ba2b88"

const ControlBar = ({ onAction, handlePause, pauseFlag, currentVideoId }: ControlBarProps) => {

  const { data: session, status } = useSession()
  const [bookmarked, setbookmarked] = useState<boolean>(false)

  const checkBookmarkResults = (dbBookmarkResults: bookmarkDBResponse[] | null): boolean => {
    if (!dbBookmarkResults) return false;
    return dbBookmarkResults.some(bookmark => bookmark.video_id === (currentVideoId ?? tempVideoPlaceHolderId));
  }

  //check if video is bookmarked
  useEffect(() => {
    // Reset bookmark state when video changes
    setbookmarked(false);

    async function fetchBookmark() {
      try {
        const response = await fetch("/api/bookmarks");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result: ApiResponse = await response.json();

        if (result.success && result.data) {
          const isBookmarked = checkBookmarkResults(result.data);
          setbookmarked(isBookmarked);
        }
      } catch (error) {
        console.error('Error fetching bookmark status:', error);
      }
    }

    if (status === "authenticated" && currentVideoId) {
      fetchBookmark();
    }
  }, [status, currentVideoId])

  const handleBookMark = async () => {
    if (status === "unauthenticated") {
      redirect('/login?callbackUrl=/');
      return;
    }
    const videoToBookmark = { video_id: currentVideoId }

    try {
      const response = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: videoToBookmark })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setbookmarked(true);
      } else {
        throw new Error(result.message || 'Failed to bookmark video');
      }
    } catch (error) {
      console.error('Error bookmarking video:', error);
    }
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
      {/*TODO: remove from bookmark when clicked again*/}
      <button
        className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
        title="Bookmark video"
        onClick={handleBookMark}
      >
        <Bookmark
          fill={bookmarked ? "#222222" : "none"}
          stroke={bookmarked ? "#222222" : "#9ca3af"}
          className="w-4 h-4 transition-all duration-200"
        />
      </button>
    </div>
  )
}

export default ControlBar;
