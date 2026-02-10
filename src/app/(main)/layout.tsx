import * as React from "react";
//import HelpMenu from "@/components/helper-menu";
import "@/styles/globals.css";
// !STARTERCONF This is for demo purposes, remove @/styles/colors.css import immediately
import "@/styles/colors.css";
import { SearchProvider } from "@/components/providers/searchProvider";

import Header from "@/components/header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex-1 flex flex-col items-center bg-white">
      <SearchProvider>
        <Header />
        {children}
        {/*<HelpMenu />*/}
      </SearchProvider>
    </main>
  );
}
