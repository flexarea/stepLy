// types.ts (or inside the file)
export type BookMarkCardProp = {
  videoName: string; // standard TS uses lowercase 'string'
  videoLink: string;
}

const BookMarkCard = ({ videoName, videoLink }: BookMarkCardProp) => {
  return (
    <div className="w-3/4 h-20 bg-white rounded-lg shadow-sm border border-gray-200 flex overflow-hidden hover:shadow-md transition-all cursor-pointer">

      {/* Image Section: Using a video tag as a static thumbnail */}
      <div className="w-32 h-full bg-gray-100 relative flex-shrink-0">
        <video
          className="w-full h-full object-cover"
          // #t=1.0 attempts to show the frame at 1 second mark
          src={`${videoLink}#t=1.0`}
          preload="metadata"
          muted
        />
        {/* Optional: Little Play Overlay 

        <div className="absolute inset-0 flex items-center justify-center bg-black/10">
          <div className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center shadow-sm">
            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-blue-600 border-b-[4px] border-b-transparent ml-0.5"></div>
          </div>
        </div>
        */}
      </div>

      {/* Content Section */}
      <div className="flex flex-col justify-center px-4 py-2 w-full overflow-hidden">
        <h5 className="text-sm font-semibold text-gray-700 truncate">
          {videoName}
        </h5>
        <p className="text-xs text-gray-400 truncate mt-1">
          {videoLink}
        </p>
      </div>

    </div>
  );
};

export default BookMarkCard;
