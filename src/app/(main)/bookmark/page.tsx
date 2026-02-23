"use client";

import BookMarkCard from "./components/BookMarkCard";
import { redirect } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { Session } from "next-auth";
import { useRouter } from "next/navigation";
import { ApiResponse } from "@/types/api";
import SearchBox from "@/components/searchBox";
import { getVideos } from "@/lib/db/videos";

type BookmarkResult = {
  video_id: string;
  videos: {
    video_title: string;
    id: string;
  };
};

export default function Bookmark() {
  const [sessionData, setSessionData] = useState<Session | null>();
  const [bookmarksResult, setbookmarkResult] = useState<
    BookmarkResult[] | null
  >([]);
  const [videoDataArray, setVideoDataArray] = useState<any>([]);



  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    async function fetchVideo() {
      const videoData = await getVideos();
      //console.log(videoData)
      setVideoDataArray(videoData);
    }
    fetchVideo();
  }, []);

  useEffect(() => {
    // Wait for session to finish loading
    if (status === "loading") return;

    if (status === "unauthenticated") {
      redirect("/login?callbackUrl=/bookmark");
    } else if (session) {
      setSessionData(session);
    }
  }, [session, status]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/bookmarks");
        const result: ApiResponse = await response.json();
        setbookmarkResult(result.data);
      } catch (error) {
        console.error("Error fetching bookmarks:", error);
      }
    }

    if (sessionData) {
      fetchData();
    }
  }, [sessionData]);

  return (
    <>
      <div className="py-3 max-h-[400px] max-w-3xl w-full">
        <SearchBox data={videoDataArray} />
      </div>
      <div className="w-[81.5vw] flex flex-col gap-6">
        <h2 className="py-8 text-xl">Boomark</h2>
        {bookmarksResult?.map((item: BookmarkResult) => (
          <BookMarkCard
            key={item.video_id}
            videoName={item.videos.video_title}
            videoLink={item.videos.id}
            handleClick={() => router.push(`/player/${item.videos.id}`)}
          />
        ))}
      </div>
    </>
  );
}
