'use client'

import BookMarkCard from "./components/BookMarkCard"
import { BookMarkCardProp } from "./components/BookMarkCard"
import { redirect } from "next/navigation"
import { useSession } from "next-auth/react"
import { useState, useEffect } from "react"
import { Session } from "next-auth"
import { useRouter } from "next/navigation"

type BookmarkResult = {
  video_id: string;
  videos: {
    video_title: string;
    id: string;
  };
}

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

export default function Bookmark() {

  const [sessionData, setSessionData] = useState<Session | null>()
  const [bookmarksResult, setbookmarkResult] = useState<BookmarkResult[] | null>([])

  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (!session) {
      redirect('/login?callbackUrl=/bookmark');
    } else {
      setSessionData(session)
    }
  }, [])


  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/bookmarks');
        const result: ApiResponse = await response.json();
        setbookmarkResult(result.data)
      } catch (error) {
        console.error('Error fetching bookmarks:', error);
      }
    }

    if (sessionData) {
      fetchData();
    }
  }, [sessionData])


  return (
    <div className="w-[81.5vw] flex flex-col gap-6">
      <h2 className="py-8">
        Boomark
      </h2>
      {bookmarksResult?.map((item: BookmarkResult) => (
        <BookMarkCard
          key={item.video_id}
          videoName={item.videos.video_title}
          videoLink={item.videos.id}
          handleClick={() => router.push(`/player/${item.videos.id}`)}
        />
      ))}
    </div>
  )

}

