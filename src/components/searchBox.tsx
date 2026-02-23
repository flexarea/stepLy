"use client";

import { useSearch } from "./providers/searchProvider";
import { dbVideoData } from "../types/video";
import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter } from "next/navigation";

interface SearchBoxProps {
  data: dbVideoData[]; // route decides what to pass in
}

export default function SearchBox({ data }: SearchBoxProps) {

  const router = useRouter();
  const { searchQuery, setSearchQuery } = useSearch();


  const [isOpen, setIsOpen] = useState<boolean>(false);
  const searchOutBoxRef = useRef<HTMLDivElement>(null);

  const [filteredVideoArray, setFilteredVideo] = useState<dbVideoData[]>([]);

  const handleResultClick = (videoObject: dbVideoData) => {
    setSearchQuery("")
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
    if (!searchQuery?.trim()) {
      setIsOpen(false)
      setFilteredVideo([])
      return;
    }
    setIsOpen(true);
    const time = setTimeout(() => {
      setFilteredVideo(handleSearch(data, searchQuery));
    }, 200)

    return () => clearTimeout(time)
  }, [searchQuery, data]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchOutBoxRef.current &&
        !searchOutBoxRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isOpen) return null;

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

