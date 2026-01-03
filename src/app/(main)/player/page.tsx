import HelpMenu from '@/components/helper-menu';
import VideoFrame from './components/videoFrame';
import { supabaseClient } from '@/lib/client';
import { VideoData } from '@/types/video';
//import { useState, useEffect } from 'react';


export default async function PlayerInterface() {
  const { data: video } = await supabaseClient
    .from("videos")
    .select("*")
    .eq("cloudflare_video_id", "484f072f3fa0285f505152a8c5af2477")
    .maybeSingle();

  if (!video) {
    return <div>Video not found</div>;
  }

  return (
    <section className="flex flex-col justify-center items-center bg-white mx-auto container">
      <VideoFrame
        title={video.video_title}
        hlsSourceUrl={`https://customer-l0hpa50v33zzwms9.cloudflarestream.com/${video.cloudflare_video_id}/manifest/video.m3u8`}
      />
      <HelpMenu />
    </section>
  );
}
