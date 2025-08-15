"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { MessageSquare, Bug, Lightbulb, X } from "lucide-react"

interface FeedbackPopupProps {
  isOpen: boolean
  onClose: () => void
  buttonRef: React.RefObject<HTMLButtonElement>
}

/**
 * Feedback popup component that displays feedback options
 * Positioned as a dropdown below the feedback button
 */
function FeedbackPopup({ isOpen, onClose, buttonRef }: FeedbackPopupProps) {
  const [position, setPosition] = useState({ top: 0, left: 0 })

  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect()
      setPosition({
        top: buttonRect.bottom + 8, // 8px gap below button
        left: buttonRect.left,
      })
    }
  }, [isOpen, buttonRef])

  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (buttonRef.current && !buttonRef.current.contains(event.target as Node)) {
        const popup = document.getElementById("feedback-popup")
        if (popup && !popup.contains(event.target as Node)) {
          onClose()
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isOpen, onClose, buttonRef])

  if (!isOpen) return null

  const handleOptionClick = (type: "issue" | "idea") => {
    console.log(`Feedback type selected: ${type}`)
    // Here you would typically open a form or redirect to feedback system
    onClose()
  }

  return (
    <>
      {/* Backdrop overlay with blur effect - creates the blurry background when feedback popup is open */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={onClose} />

      <div
        id="feedback-popup"
        className="fixed bg-white rounded-lg shadow-xl border border-gray-200 p-6 z-50 w-80"
        style={{
          top: `${position.top}px`,
          left: `${position.left}px`,
        }}
      >
        {/* Header with close button */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">What would you like to share?</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Feedback options */}
        <div className="space-y-3">
          <button
            onClick={() => handleOptionClick("issue")}
            className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
          >
            <div className="p-2 rounded-lg bg-red-100 group-hover:bg-red-200 transition-colors">
              <Bug size={20} className="text-red-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Report an Issue</div>
              <div className="text-sm text-gray-500">Found a bug or problem?</div>
            </div>
          </button>

          <button
            onClick={() => handleOptionClick("idea")}
            className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all group"
          >
            <div className="p-2 rounded-lg bg-yellow-100 group-hover:bg-yellow-200 transition-colors">
              <Lightbulb size={20} className="text-yellow-600" />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Share an Idea</div>
              <div className="text-sm text-gray-500">Suggest an improvement</div>
            </div>
          </button>
        </div>
      </div>
    </>
  )
}

/**
 * Main feedback button component
 * Styled to match Supabase's design with clean hover states
 */
export default function FeedbackButton() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setIsPopupOpen(true)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
      >
        <MessageSquare size={16} />
        Feedback
      </button>

      <FeedbackPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} buttonRef={buttonRef} />
    </>
  )
}

