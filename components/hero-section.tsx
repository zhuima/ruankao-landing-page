"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { official } from "@/lib/site";
import Typed from "typed.js";
import { useAos } from "../hooks/useAos";
const HeroSection = () => {
  useAos();
  // Create reference to store the DOM element containing the animation
  const el = useRef(null);

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["成功上岸.", "一次通关.", "旗开得胜."],
      typeSpeed: 200,
      backSpeed: 300,
      backDelay: 500,
      loop: true,
    });

    return () => {
      // Destroy Typed instance during cleanup to stop animation
      typed.destroy();
    };
  }, []);

  return (
    <section className="xl:container mx-auto grid items-center gap-8 px-6 pb-6 pt-12 md:px-12 lg:grid-cols-[1.25fr_1fr] lg:px-6 lg:pt-16">
      <div>
        <h1 className="text-[clamp(1.2rem,6.35vw,2rem)] font-extrabold tracking-tight text-blue-900 sm:text-4xl xl:text-5xl">
          2027 年上半年<span className="whitespace-nowrap">软考备考指南</span>
        </h1>
        <p className="mt-5 max-w-xl leading-7 text-slate-700">
          软考（Ruankao）全称为计算机技术与软件专业技术资格（水平）考试。这里按初级、中级和高级整理了历年试题分析、论文练习和视频课程。
        </p>
        <p className="mt-3 text-lg font-semibold text-indigo-700" aria-hidden="true">
          祝你<span ref={el} />
        </p>
        <nav className="mt-6 flex flex-wrap gap-3 text-sm font-medium" aria-label="备考导航">
          <Link className="rounded-lg bg-indigo-600 px-4 py-3 text-white hover:bg-indigo-700" href="/docs">浏览知识库</Link>
          <Link className="rounded-lg border border-slate-300 px-4 py-3 hover:border-indigo-500" href="/guides">备考资料</Link>
          <Link className="rounded-lg border border-slate-300 px-4 py-3 hover:border-indigo-500" href="/videos">视频教程</Link>
        </nav>
      </div>
      <section className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-7">
        <h2 className="text-xl font-bold text-indigo-950">软考官方入口</h2>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          本站为独立备考资料站。报名与考试安排请以
          <a className="text-indigo-700 underline underline-offset-2" href={official.site}>中国计算机技术职业资格网</a>
          和所在考区公告为准。
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            ["网上报名", official.registration], ["准考证打印", official.ticket],
            ["成绩查询", official.results], ["证书查询", official.certificate],
          ].map(([label, href]) => (
            <a key={href} href={href} className="flex items-center justify-between rounded-lg border border-indigo-100 bg-white px-3 py-3 text-sm font-medium text-indigo-800 hover:border-indigo-400 sm:text-base">
              {label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </section>
  );
};

export default HeroSection;
