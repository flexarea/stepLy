import BookMarkCard from "./components/BookMarkCard"
import { BookMarkCardProp } from "./components/BookMarkCard"

export default function Bookmark() {
  const bookmarkExample: BookMarkCardProp =
  {
    videoName: "How to delete WiFi",
    videoLink: "fakelink.mp4"
  }
  return (
    <div className="w-[81.5vw] flex flex-col">
      <h2 className="py-8">
        Bookmark
      </h2>
      <BookMarkCard
        videoName={bookmarkExample.videoName}
        videoLink={bookmarkExample.videoLink}
      />
    </div>
  )
}

