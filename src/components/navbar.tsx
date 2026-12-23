"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFihCount } from "./fihContext";
import { useState, useEffect, useCallback } from "react";

const items = [
  { id: "home", label: "Home", href: "/" },
  { id: "linkdump", label: "Linkdump", href: "/linkdump" },
  { id: "croakerverse", label: "croakerverse", href: "/croakerverse" },
];

export default function Navbar() {
  // fih setup
  const { count, setCount } = useFihCount();
  const windowSize = useWindowSize();
  const reducer = 8120; // untested
  const max = Math.floor((windowSize.width * windowSize.height) / reducer);

  // for reader view
  const [isVisible, setIsVisible] = useState(true);

  const handleScroll = useCallback(() => {
    const scroll = window.scrollY;

    const shouldBeVisible = scroll <= 240;
    if (shouldBeVisible === isVisible) return;


    setIsVisible(shouldBeVisible);
  }, [isVisible]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // reader navbar setup
  const pathname = usePathname();
  const readerNavbar = pathname.match("/croakerverse");

  // used in both versions of nav
  const navFihChunk = (
    <div className="flex flex-1 max-w-sm justify-center items-center gap-2 px-4 py-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">
    <label htmlFor="numFih" className="text-sm md:text-xl text-[#ff99c9]">
      Fih
    </label>
    <input
      type="range"
      inputMode="numeric"
      className="w-full bg-[#2e2a5a] border border-[#ff99c9] focus:outline-cyan cursor-pointer accent-[#ff99c9] hover:accent-cyan-400"
      min="0"
      max={max}
      value={count}
      onChange={(e) => setCount(Number(e.target.value))}
      id="numFih"
    />
    </div>
    );

  // reader navbar
  if (readerNavbar && isVisible) return (
  <nav className="fixed top-0 left-0 w-full bg-[#2d2643] flex flex-col items-center md:flex-row md:items-center md:justify-between px-4 py-2 gap-3 z-10">
    <div className="flex justify-between flex-1 gap-2">
      <Link
        href="/"
        className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
      >
        Escape
      </Link>
        {navFihChunk}
    </div>
    </nav>
  );

  // regular navbar
  if(!readerNavbar) return (
    <nav className="fixed top-0 left-0 w-full bg-[#2d2643] flex flex-col md:flex-row md:items-center md:justify-between px-4 py-2 gap-3 z-10">
      <div className="flex justify-between flex-1 gap-2">
        <Link
          href="/"
          className="pt-1 flex text-lg md:text-3xl font-bold text-[#ff99c9] hover:text-cyan-400"
        >
          Edith&apos;s Site!
        </Link>
        {/* girlypop fih reset */}
        {navFihChunk}
      </div>
      <ul className="flex justify-center md:justify-end items-center gap-4 md:gap-8">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="text-[#ff99c9] text-sm md:text-lg active:text-cyan-400 hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
}
