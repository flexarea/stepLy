import HelpMenu from '@/components/helper-menu';
import VideoFrame from './components/videoFrame';

/*
 * TODO: load video ID from database
 * */

export default function HomePage() {
  return (
    <section className="flex flex-col justify-center items-center bg-white mx-auto container">
      <VideoFrame
        title="How to forget wifi?"
        hlsSourceUrl="https://customer-l0hpa50v33zzwms9.cloudflarestream.com/0e36583fb492e3997dd314225b7d243a/manifest/video.m3u8"
      />

      <HelpMenu />
    </section>
  );
}

