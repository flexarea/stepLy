import BookMarkCard from "./components/BookMarkCard"
import { BookMarkCardProp } from "./components/BookMarkCard"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"

export default async function Bookmark() {
  const session = await getServerSession(authOptions);

  console.log("session from db", session)

  if (!session) {
    redirect('/login?callbackUrl=/bookmark');
  }

  const bookmarkExample: BookMarkCardProp =
  {
    videoName: "How to delete WiFi",
    videoLink: "fakelin.mp4"
  }
  return (
    <div className="w-[81.5vw] flex flex-col">
      <h2 className="py-8">
        Boomark
      </h2>
      <BookMarkCard
        videoName={bookmarkExample.videoName}
        videoLink={bookmarkExample.videoLink}
      />
    </div>
  )
}

