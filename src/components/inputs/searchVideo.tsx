"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { useSearch } from "../providers/searchProvider";
import { useSearchParams, useRouter } from "next/navigation";
import { useTransition } from "react";

export default function SearchVideo() {
  const { searchQuery, setSearchQuery } = useSearch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value); // just update context, nothing else
  };

  return (
    <div className="w-full">
      <div className="relative max-w-md mx-auto">
        <Input
          className="w-full text-left pl-10"
          type="search"
          placeholder="search tutorial"
          value={searchQuery}
          onChange={handleChange}
        />
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>
    </div>
  );
}
