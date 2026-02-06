"use client";

import HelpMenu from "@/components/helper-menu";
import VideoFrame from "../components/videoFrame";
import { supabaseClient } from "@/lib/client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { dbVideoData } from "@/types/video";
import { Spinner } from "@/components/ui/spinner";
import { ActionTimeStamps } from "@/types/video";
import strict from "assert/strict";


const env = process.env.NODE_ENV

let constantVideoId: string;

if (env === "development") {
  constantVideoId = "69d28323-8282-42ec-ae2a-a33d1fac5f70";
} else {
  constantVideoId = "0cf2ef67-b995-4dd3-bb24-f45e87df78f0";
}

export default function PlayerInterface() {
  const param = useParams();

  const [video, setVideo] = useState<dbVideoData | null>(null);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabaseClient
        .from("videos")
        .select("*")
        .eq("id", param.micro_tutorial_id ?? constantVideoId)
        .maybeSingle();
      if (error) {
        setVideo(null);
      }
      setVideo(data);
    }

    fetchData();
  }, []);

  if (!video) {
    return <Spinner />;
  }

  return (
    <section className="flex flex-col justify-center items-center bg-white mx-auto container">
      <VideoFrame
        title={video.video_title}
        hlsSourceUrl={`https://customer-l0hpa50v33zzwms9.cloudflarestream.com/${video.cloudflare_video_id}/manifest/video.m3u8`}
        currentVideoId={video.id}
        actionTimeStamps={video.action_timestamp as unknown as ActionTimeStamps}
      />
    </section>
  );
}
