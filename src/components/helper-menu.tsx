"use client"

import { useState, useRef, useEffect } from "react"
import { HelpCircle, Building2, MessageCircle, BookOpen, FileText, Shield, ScrollText } from "lucide-react"

export default function HelpMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const handleMenuClick = (action: string) => {
    console.log(`${action} clicked`)
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50" ref={menuRef}>
      {/* Help Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center"
        title="Help & Support"
      >
        <HelpCircle className="w-6 h-6" />
      </button>

      {/* Popup Menu */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 animate-in fade-in-0 zoom-in-95 duration-200">
          {/* Main Menu Items */}
          <button
            onClick={() => handleMenuClick("Enterprise")}
            className="w-full px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 flex items-center gap-3"
          >
            <Building2 className="w-4 h-4" />
            Enterprise
          </button>

          <button
            onClick={() => handleMenuClick("Contact Support")}
            className="w-full px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 flex items-center gap-3"
          >
            <MessageCircle className="w-4 h-4" />
            Contact Support
          </button>

          <button
            onClick={() => handleMenuClick("Help Center")}
            className="w-full px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 flex items-center gap-3"
          >
            <BookOpen className="w-4 h-4" />
            Help Center
          </button>

          <button
            onClick={() => handleMenuClick("Blog")}
            className="w-full px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 flex items-center gap-3"
          >
            <FileText className="w-4 h-4" />
            Blog
          </button>

          {/* Divider */}
          <div className="my-2 border-t border-gray-200"></div>

          {/* Legal Items */}
          <button
            onClick={() => handleMenuClick("Terms and Services")}
            className="w-full px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 flex items-center gap-3"
          >
            <ScrollText className="w-4 h-4" />
            Terms and Services
          </button>

          <button
            onClick={() => handleMenuClick("Privacy Policy")}
            className="w-full px-4 py-3 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-150 flex items-center gap-3"
          >
            <Shield className="w-4 h-4" />
            Privacy Policy
          </button>
        </div>
      )}
    </div>
  )
}

