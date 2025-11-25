"use client"

import { useState, useRef, useEffect } from "react"
import { User, Bookmark, Settings, LogOut } from "lucide-react"
import Link from "next/link"

export default function AvatarMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const menuItems = [
    { icon: Bookmark, label: "Bookmarks", href: "/bookmark" },
    { icon: Settings, label: "Setting", href: "/settings" },
    { icon: LogOut, label: "Sign Out", onClick: () => console.log("Sign out clicked") },
  ]

  return (
    <div className="relative" ref={menuRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <User className="w-5 h-5 text-white" />
      </button>

      {/* Popup Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 animate-in fade-in-0 zoom-in-95 duration-200">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            if (item.href) {
              return (
                <Link
                  key={index}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-gray-700"
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              )
            }
            return (
              <button
                key={index}
                onClick={() => {
                  if (item.onClick) { item.onClick() }
                  setIsOpen(false)
                }}
                className="w-full px-4 py-2 text-left flex items-center gap-3 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 text-gray-700"
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

