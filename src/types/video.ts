// src/types/video.ts

//CLOUDFLARE
export type VideoData = {
  video_title: string;
  cloudflare_video_id: string;
  file_size?: number;
  thumbnail_path?: string;
  action_timestamp?: JSON;
};

//SUPABASE
export type dbVideoData = {
  id: string;
  video_title: string;
  file_size: string;
  created_at: string;
  cloudflare_video_id: string;
  action_timestamp: JSON;
};

export type videoTutorialMetadata = {
  path: string;
  VideoName: string;
  videoTitle: string;
};

export type bookmarkData = {
  user_id: string;
  video_id: string;
};
export type bookmarkDBResponse = {
  video_id: string;
  videos: {
    video_title: string;
    id: string;
  };
};

export type ActionTimeStamps = Readonly<Record<number, string>> | null;
