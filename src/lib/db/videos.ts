import { supabaseClient } from "../client"

export const getVideos = async () => {
  const { data, error } = await supabaseClient
    .from("videos")
    .select("*")

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.error('Error fetching jobs:', error);
    }
    return {
      success: false,
      message: 'Failed fetching job',
      status: 500,
    };
  }
  return data;
}

{/*
  TODO:Delete if not used
*/}
export const getBookmarkVideos = async (userId: string | undefined) => {
  if (!userId) {
    return {
      success: false,
      message: 'User ID is required',
      status: 400,
      data: null,
    };
  }
  const { data, error } = await supabaseClient
    .from("bookmarks")
    .select("video_id, videos(video_title, id)")
    .eq("user_id", userId)

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.error('Error fetching bookmarks:', error);
    }
    return {
      success: false,
      message: 'Failed fetching bookmarks',
      status: 500,
      data: null,
    };
  }
  return {
    success: true,
    data,
    status: 200,
  };
}
