'use client'

import HelpMenu from '@/components/helper-menu';
import VideoFrame from './components/videoFrame';
import { supabaseClient } from '@/lib/client';
import { VideoData } from '@/types/video';
import { useState, useEffect } from 'react';


export default function PlayerInterface() {

  const [video, setVideo] = useState<VideoData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchVideo() {
      const { data, error } = await supabaseClient
        .from("videos")
        .select("*")
        .eq("cloudflare_video_id", "2d7140924e8337a4a9da88543a3b0ec5")
        .maybeSingle();

      if (error) {
        setError(error.message);
      } else {
        console.log(data)
        setVideo(data);
      }
    }

    fetchVideo();
  }, []);

  return (
    <section className="flex flex-col justify-center items-center bg-white mx-auto container">
      <VideoFrame
        title={video?.video_title}
        hlsSourceUrl={`https://customer-l0hpa50v33zzwms9.cloudflarestream.com/${video?.cloudflare_video_id}/manifest/video.m3u8`}
      />

      <HelpMenu />
    </section>
  );
}

