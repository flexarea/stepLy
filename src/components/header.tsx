"use client";
import Link from "next/link";

import FeedbackButton from "./feedback-button";
import HeaderMenu from "./header-menu";
import AvatarMenu from "./avatar-menu";
import SearchVideo from "./inputs/searchVideo";

export default function Header() {
  return (
    <div className="w-full border-b border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side: Feedback button and title */}
          <div className="flex items-center space-x-4">
            <Link href={"/player"}>
              <h1 className="text-2xl text-black font-bold tracking-tight">
                stepLy <span className="font-light text-sm">.beta</span>
              </h1>
            </Link>
            <FeedbackButton />
          </div>

          {/* Center: Search bar */}

          <div className="flex-1 max-w-md mx-8">
            <SearchVideo />
          </div>

          {/* Right side: Menu items */}
          <div className="flex items-center space-x-2">
            <HeaderMenu />
            <AvatarMenu />
          </div>
        </div>
      </div>
    </div>
  );
}
