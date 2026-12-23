/*
 * @Author: zhuima zhuima314@gmail.com
 * @Date: 2023-07-06 15:11:36
 * @LastEditors: zhuima zhuima314@gmail.com
 * @LastEditTime: 2024-06-06 08:45:32
 * @FilePath: /ruankao-website/app/layout.tsx
 * @Description:
 *
 * Copyright (c) 2023 by ${git_name_email}, All Rights Reserved.
 */
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Feedback from "@/components/feedback";
import ScrollToTop from "@/components/ScrollToTopButton";
import StickyBanner from "@/components/stickybanner";
import { site, siteName } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site),
  title: siteName,
  themeColor: "#4f46e5",
  colorScheme: "light",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6679652085033280`}
          strategy="lazyOnload"
          crossOrigin="anonymous"
        ></Script>
      </head>

      <body className="font-sans">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-indigo-700 focus:px-4 focus:py-2 focus:text-white">跳到正文</a>
        <StickyBanner />
        <NextTopLoader />
        <Header />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Analytics />
        <Feedback />
        <Footer />
        <ScrollToTop />
      </body>
      {/* Clarity Script */}
      <Script strategy="lazyOnload" id="clarity-script">
        {`
 (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "ksu044b2eg");
        `}
      </Script>
    </html>
  );
}
