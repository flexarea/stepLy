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
