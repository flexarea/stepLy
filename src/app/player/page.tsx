// page.tsx
import Header from '@/components/header';
import HelpMenu from '@/components/helper-menu';
import VideoFrame from './components/videoFrame';

export default function HomePage() {
  return (
    <section className="flex flex-col justify-center items-center bg-white mx-auto container">
      <Header />

      <VideoFrame
        title="How to forget wifi?"
        videoSrcMp4="/videos/forgetwifi.mp4"
        videoSrcWebm="/videos/forgetwifi.webm"
      />

      <HelpMenu />
    </section>
  );
}
