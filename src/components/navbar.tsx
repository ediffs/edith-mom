"use client";
import Link from "next/link";
import { useFihCount } from "./fihContext";
import { useState, useEffect } from "react";

const items = [
  { id: "home", label: "Home", href: "/" },
  { id: "resume", label: "Resume", href: "/resume" },
  { id: "advocacy", label: "Advocacy", href: "/advocacy" },
];

export default function Navbar() {
  const regulator = 8120; // random number lowk
  const { count, setCount } = useFihCount();
  const windowSize = useWindowSize();
  const max = Math.floor((windowSize.width * windowSize.height) / regulator);
  // FIXME: make it so that on desktop the fih slider is somewhere more sexually accessible

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#2d2643] flex flex-col md:flex-row md:items-center md:justify-between px-4 py-2 gap-3">
      <div className="flex justify-between flex-1 gap-2">
        <Link
          href="/"
          className="flex text-lg md:text-3xl font-bold text-[#ff99c9] hover:text-cyan-400"
        >
          edith&apos;s site!
        </Link>
        {/* girlypop fih reset */}
        <div className="flex flex-1 max-w-lg justify-center items-center gap-2 px-4 py-2 rounded-lg bg-linear-to-br from-indigo-950 to-slate-900 shadow-md">
          <label htmlFor="numFih" className="text-sm md:text-xl text-[#ff99c9]">
            Fih:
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
      </div>
      <ul className="flex justify-center md:justify-end items-center gap-4 md:gap-8 text-[#ff99c9]">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              className="text-sm md:text-lg hover:text-cyan-400 py-2 px-3 md:px-4 rounded-lg transition-transform hover:scale-105 bg-linear-to-br from-indigo-950 to-slate-900 shadow-md"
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
  // initialize state with undefined width/height so server and client renders match
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    // only execute all the code below in client side
    function handleResize() {
      // set window width/height to state
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    // add event listener
    window.addEventListener("resize", handleResize);

    // call handler right away so state gets updated with initial window size
    handleResize();

    // remove event listener on cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []); // empty array ensures that effect is only run on mount
  return windowSize;
}
