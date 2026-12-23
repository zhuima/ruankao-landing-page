"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export default function MobileMenu() {
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const trigger = useRef<HTMLButtonElement>(null);
  const mobileNav = useRef<HTMLDivElement>(null);

  // close the mobile menu on click outside
  useEffect(() => {
    const clickHandler = ({ target }: { target: EventTarget | null }): void => {
      if (!mobileNav.current || !trigger.current) return;
      if (
        !mobileNavOpen ||
        mobileNav.current.contains(target as Node) ||
        trigger.current.contains(target as Node)
      )
        return;
      setMobileNavOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // close the mobile menu if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }: { keyCode: number }): void => {
      if (!mobileNavOpen || keyCode !== 27) return;
      setMobileNavOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });

  return (
    <div className="visible my-auto lg:hidden p-2 text-xl text-gray-800 rounded-sm hover:bg-gray-100 active:bg-turbo-gray-100 cursor-pointer">
      {/* Hamburger button */}
      {/* <button
        ref={trigger}
        className={`hamburger ${mobileNavOpen && "active"}`}
        aria-controls="mobile-nav"
        aria-expanded={mobileNavOpen}
        onClick={() => setMobileNavOpen(!mobileNavOpen)}
      >
        <span className="sr-only">Menu</span>
        <svg
          className="w-6 h-6 fill-current text-gray-300 hover:text-gray-200 transition duration-150 ease-in-out"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect y="4" width="24" height="2" rx="1" />
          <rect y="11" width="24" height="2" rx="1" />
          <rect y="18" width="24" height="2" rx="1" />
        </svg>
      </button> */}

      <button
        ref={trigger}
        aria-controls="mobile-nav"
        aria-expanded={mobileNavOpen}
        className="relative w-10 h-10 bg-white focus-visible:outline-indigo-600"
        onClick={() => setMobileNavOpen(!mobileNavOpen)}
      >
        <span className="sr-only">{mobileNavOpen ? "关闭导航" : "打开导航"}</span>
        <div className="absolute block w-5 transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
          <span
            aria-hidden="true"
            className={`block absolute h-0.5 w-5 bg-current transform transition duration-500 ease-in-out ${
              mobileNavOpen ? "rotate-45" : "-translate-y-1.5"
            }`}
          ></span>
          <span
            aria-hidden="true"
            className={`block absolute  h-0.5 w-5 bg-current   transform transition duration-500 ease-in-out ${
              mobileNavOpen && "opacity-0"
            }`}
          ></span>
          <span
            aria-hidden="true"
            className={`block absolute  h-0.5 w-5 bg-current transform  transition duration-500 ease-in-out ${
              mobileNavOpen ? "-rotate-45" : "translate-y-1.5"
            }`}
          ></span>
        </div>
      </button>

      {/*Mobile navigation */}
      <nav
        id="mobile-nav"
        ref={mobileNav}
        aria-hidden={!mobileNavOpen}
        className="absolute top-full z-20 left-0 w-full px-4 sm:px-6 overflow-hidden transition-all duration-300 ease-in-out"
        style={
          mobileNavOpen
            ? { maxHeight: mobileNav.current?.scrollHeight, opacity: 1 }
            : { maxHeight: 0, visibility: "hidden" }
        }
      >
        <ul className="bg-gray-800 px-4 py-2">

          <li>
            <div data-nosnippet="">
              <a
                href="https://www.gamsgo.com/share/5zGER"
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="my-2 flex w-full flex-wrap items-center justify-center gap-2 rounded-sm bg-orange-700 px-3 py-2 text-base font-medium text-white hover:bg-orange-800"
                onClick={() => setMobileNavOpen(false)}
              >
                <span>GamsGo · 数字订阅优惠</span>
                <span className="rounded border border-orange-200 bg-orange-50 px-1.5 py-0.5 text-xs text-orange-800">推广</span>
              </a>
            </div>
          </li>

          <li>
            <Link
              href="/countdown"
              className="font-medium w-full inline-flex items-center justify-center border border-transparent px-4 py-2 my-2 rounded-sm text-white bg-indigo-600 hover:bg-indigo-700 transition duration-150 ease-in-out"
              onClick={() => setMobileNavOpen(false)}
            >
              <span>倒计时工具</span>
            </Link>
          </li>
          <li>
            <Link
              href="/docs"
              className="font-medium w-full inline-flex items-center justify-center border border-transparent px-4 py-2 my-2 rounded-sm text-white bg-indigo-600 hover:bg-indigo-700 transition duration-150 ease-in-out"
              onClick={() => setMobileNavOpen(false)}
            >
              <span>知识库</span>
            </Link>
          </li>
          <li>
            <Link
              href="/videos"
              className="font-medium w-full inline-flex items-center justify-center border border-transparent px-4 py-2 my-2 rounded-sm text-white bg-indigo-600 hover:bg-indigo-700 transition duration-150 ease-in-out"
              onClick={() => setMobileNavOpen(false)}
            >
              <span>视频教程</span>
            </Link>
          </li>
          <li>
            <Link
              href="/guides"
              className="font-medium w-full inline-flex items-center justify-center border border-transparent px-4 py-2 my-2 rounded-sm text-white bg-indigo-600 hover:bg-indigo-700 transition duration-150 ease-in-out"
              onClick={() => setMobileNavOpen(false)}
            >
              <span>资源</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
