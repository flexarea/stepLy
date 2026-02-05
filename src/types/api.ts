export type ApiResponse = {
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
};
