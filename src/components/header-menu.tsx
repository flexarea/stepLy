"use client"

import type React from "react"

import { useState } from "react"
import { Bell, Bookmark } from "lucide-react"

interface TooltipProps {
  text: string
  children: React.ReactNode
}

/**
 * Reusable tooltip component for icon hover states
 * Positioned above the trigger element with arrow
 */
function Tooltip({ text, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="relative" onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
      {children}

      {/* Tooltip with arrow - positioned above the icon */}
      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-50">
          <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">{text}</div>
          {/* Tooltip arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
        </div>
      )}
    </div>
  )
}

/**
 * Header menu component with notification and bookmark icons
 * Matches Supabase's clean icon-based navigation style
 */
export default function HeaderMenu() {
  const handleNotificationClick = () => {
    console.log("Notifications clicked")
    // Handle notification logic here
  }

  const handleBookmarkClick = () => {
    console.log("Bookmarks clicked")
    // Handle bookmark logic here
  }

  return (
    <div className="flex items-center gap-1">
      {/* Notification icon with tooltip */}
      <Tooltip text="Notifications">
        <button
          onClick={handleNotificationClick}
          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all relative"
        >
          <Bell size={18} />
          {/* Optional notification badge */}
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </Tooltip>

      {/* Bookmark icon with tooltip */}
      <Tooltip text="Bookmarks">
        <button
          onClick={handleBookmarkClick}
          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
        >
          <Bookmark size={18} />
        </button>
      </Tooltip>
    </div>
  )
}

