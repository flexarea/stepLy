"use client"

import HelpMenu from '@/components/helper-menu';
import VideoFrame from '../components/videoFrame';
import { supabaseClient } from '@/lib/client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { dbVideoData } from '@/types/video';
import { Spinner } from '@/components/ui/spinner';
import VideoStepper from '@/components/stepper/default';
import { ActionTimeStamps } from '@/components/stepper/default';

const constantVideoId = "0a6e73dc-279f-4398-a545-55a21f431ec6"

export default function PlayerInterface() {
  const param = useParams()

  const [video, setVideo] = useState<dbVideoData | null>(null)

  useEffect(() => {
    async function fetchData() {

      const { data, error } = await supabaseClient
        .from("videos")
        .select("*")
        .eq("id", param.micro_tutorial_id ?? constantVideoId)
        .maybeSingle();
      if (error) {
        setVideo(null)
      }
      setVideo(data)
    }

    fetchData();

  }, [])

  if (!video) {
    return <Spinner />;
  }

  return (
    <section className="flex flex-col justify-center items-center bg-white mx-auto container">
      <VideoStepper
        actionTimestamps={video.action_timestamp as unknown as ActionTimeStamps}
      />
      <VideoFrame
        title={video.video_title}
        hlsSourceUrl={`https://customer-l0hpa50v33zzwms9.cloudflarestream.com/${video.cloudflare_video_id}/manifest/video.m3u8`}
        currentVideoId={video.id}
      />
      <HelpMenu />
    </section>
  );
}
