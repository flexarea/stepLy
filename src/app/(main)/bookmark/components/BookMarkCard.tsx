// types.ts (or inside the file)
export type BookMarkCardProp = {
  videoName: string; // standard TS uses lowercase 'string'
  videoLink: string;
  handleClick: () => void;
}

const BookMarkCard = ({ videoName, videoLink, handleClick }: BookMarkCardProp) => {
  return (
    <div className="w-3/4 h-20 bg-white rounded-lg shadow-sm border border-gray-200 flex overflow-hidden hover:shadow-md transition-all cursor-pointer"
      onClick={handleClick}
    >

      {/* Image Section: Using a video tag as a static thumbnail */}
      <div className="w-32 h-full bg-gray-100 relative flex-shrink-0">
        <div className="w-full h-full object-cover" />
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
