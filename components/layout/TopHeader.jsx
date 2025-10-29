'use client'
import React from "react";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";

const TopHeader = () => {
  const { theme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200/60 dark:border-white/10 backdrop-blur bg-background/80">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-xl">
          AutoInsight
        </Link>
        <nav className="flex items-center gap-4">
           <Button variant="secondary" onClick={()=>setTheme(theme==='dark' ? 'light' : 'dark')}>
            {theme==='dark' ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
            {theme==='dark' ? 'Light' : 'Dark'} Mode
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default TopHeader;
