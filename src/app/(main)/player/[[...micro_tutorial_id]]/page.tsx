"use client";

import VideoFrame from "../components/videoFrame";
import { supabaseClient } from "@/lib/client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { dbVideoData } from "@/types/video";
import { ActionTimeStamps } from "@/types/video";
import { getVideos } from "@/lib/db/videos";
import SearchBox from "@/components/searchBox";


const env = process.env.NODE_ENV

let constantVideoId: string;

if (env === "development") {
  constantVideoId = "69d28323-8282-42ec-ae2a-a33d1fac5f70";
} else {
  constantVideoId = "0ddd6683-943c-4153-b7a7-608c1241ec7f";
}

export default function PlayerInterface() {
  const param = useParams();
  const videoId = param.micro_tutorial_id;

  const [video, setVideo] = useState<dbVideoData | null>(null);
  const [videoDataArray, setVideoDataArray] = useState<any>([]);


  useEffect(() => {
    async function fetchVideo() {
      const videoData = await getVideos();
      //console.log(videoData)
      setVideoDataArray(videoData);
    }
    fetchVideo();
  }, []);


  /*
   *
   * */
  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabaseClient
        .from("videos")
        .select("*")
        .eq("id", videoId)
        .maybeSingle();
      if (error) {
        setVideo(null);
      }
      setVideo(data);
    }


    if (videoId) { fetchData() }

  }, [videoId]);



  return (
    <>
      <div className="py-3 max-h-[400px] max-w-3xl w-full">
        <SearchBox data={videoDataArray} />
      </div>
      {!video && (
        <div className="min-h-screen flex items-center justify-center">
          <div className="flex flex-col items-center text-center">

            <div className="relative inline-block mb-4">
              <p className="relative font-light text-sm px-6 py-2 bg-gray-100/70 backdrop-blur-sm rounded-full shadow-sm overflow-hidden">
                Use the search bar to find steps
              </p>

              <span className="absolute inset-0 rounded-full pointer-events-none shimmer-border"></span>
            </div>
            <img
              src="/images/3Dstairs.svg"
              className="h-[150px] w-auto"
              alt="Steps illustration"
            />
          </div>
        </div>
      )}

      {video && (

        <section className="flex flex-col justify-center items-center bg-white mx-auto container">
          <VideoFrame
            title={video.video_title}
            hlsSourceUrl={`https://customer-l0hpa50v33zzwms9.cloudflarestream.com/${video.cloudflare_video_id}/manifest/video.m3u8`}
            currentVideoId={video.id}
            actionTimeStamps={video.action_timestamp as unknown as ActionTimeStamps}
          />
        </section>
      )}
    </>
  )

}
