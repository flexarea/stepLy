"use client";

import { useSearch } from "./providers/searchProvider";
import { dbVideoData } from "../types/video";
import { useState, useEffect, useRef } from "react";
import { getVideos } from "@/lib/db/videos";
import { useRouter } from "next/navigation";
import { clear } from "console";

export default function SearchVideo() {

  const router = useRouter();
  const { searchQuery, setSearchQuery } = useSearch();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const searchOutBoxRef = useRef<HTMLDivElement>(null);

  const [filteredVideoArray, setFilteredVideo] = useState<dbVideoData[]>([]);
  const [videoDataArray, setVideoDataArray] = useState<any>([]);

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
    if (searchQuery?.trim()) {
      setIsOpen(true);
      const time = setTimeout(() => {
        setFilteredVideo(handleSearch(videoDataArray, searchQuery));
      }, 300)

      return () => clearTimeout(time)
    } else {
      // handle empty query
      setIsOpen(false)
      setFilteredVideo([])
    }
  }, [searchQuery]);

  if (!isOpen) return;

  return (
    <div
      role="list box"
      className="flex flex-col items-center absolute left-[54%] w-[457px] h-[300px] bg-white/100 rounded-lg shadow-lg border z-50 -translate-x-1/2 overflow-auto"
      aria-label="Search result"
      ref={searchOutBoxRef}
    >
      {filteredVideoArray.map((filteredVideo, index) => (
        <button
          key={index}
          role="option"
          aria-selected={false}
          className="py-3 w-full hover:bg-[oklch(96.7%_0.003_264.542)]"
          onClick={() => handleResultClick(filteredVideo)}
        >
          {filteredVideo.video_title}
        </button>
      ))}
    </div>
  );
}
