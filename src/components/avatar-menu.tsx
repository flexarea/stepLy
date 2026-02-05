"use client";

import { useState, useRef, useEffect } from "react";
import { User, Bookmark, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function AvatarMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [sessionStatus, setSessionStatus] = useState<string>("");
  const { data: session, status } = useSession();

  useEffect(() => {
    setSessionStatus(status);
  }, [status]);

  // Get user initial from session name or email
  const userInitial =
    session?.user?.name?.[0]?.toUpperCase() ||
    session?.user?.email?.[0]?.toUpperCase() ||
    null;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /*TODO:clear route param when rerouting to home*/
  const handleAuth = () => {
    if (status === "unauthenticated") {
      redirect("/login?callbackUrl=/");
    } else {
      signOut();
    }
  };

  const menuItems = [
    { icon: Bookmark, label: "Bookmarks", href: "/bookmark" },
    { icon: Settings, label: "Setting", href: "/settings" },
    {
      icon: LogOut,
      label: `${sessionStatus === "authenticated" ? "Sign Out" : "Sign In"}`,
      onClick: handleAuth,
    },
  ];

  return (
    <div className="relative" ref={menuRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 bg-dark rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-200"
      >
        {session && userInitial ? (
          <div className="w-5 h-5 text-white flex items-center justify-center text-sm font-semibold">
            {userInitial}
          </div>
        ) : (
          <User className="w-5 h-5 text-white" />
        )}
      </button>

      {/* Popup Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            if (item.href) {
              return (
                <Link
                  key={index}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="w-full px-4 py-2 text-left flex items-center gap-3 hover:text-blue-600 transition-colors duration-150 text-gray-700"
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            }
            return (
              <button
                key={index}
                onClick={() => {
                  if (item.onClick) {
                    item.onClick();
                  }
                  setIsOpen(false);
                }}
                className="w-full px-4 py-2 text-left flex items-center gap-3 hover:text-blue-600 transition-colors duration-150 text-gray-700"
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
