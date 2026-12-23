"use client";
import React from "react";
import { useAos } from "../hooks/useAos";
import Link from "next/link";
const Feature = () => {
  useAos();
  return (
    <section className="text-gray-600 body-font">
      <div className="xl:container px-6 md:px-12 lg:px-6 py-24 mx-auto">
        <div className="text-center mb-20">
          <h2
            data-aos="fade-down"
            data-aos-duration="1000"
            className="sm:text-3xl text-2xl font-medium title-font text-gray-900 mb-4"
          >
            我们的优势
          </h2>
          <p
            data-aos="fade-down"
            data-aos-duration="1000"
            className="text-base leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto text-gray-500s"
          >
            精品小班教学，确保针对每一位学员全方位的知识覆盖.
          </p>
          <div className="flex mt-6 justify-center">
            <div className="w-16 h-1 rounded-full bg-indigo-500 inline-flex"></div>
          </div>
        </div>
        <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4 md:space-y-0 space-y-6">
          <div
            data-aos="fade-up"
            data-aos-duration="2000"
            className="p-4 md:w-1/3 flex flex-col text-center items-center"
          >
            <div className="w-20 h-20 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-5 flex-shrink-0">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-10 h-10"
                viewBox="0 0 24 24"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <div className="flex-grow">
              <h3 className="text-gray-900 text-lg title-font font-medium mb-3">
                课后作业
              </h3>
              <p className="leading-relaxed text-base">
                阶段性的课后作业考试，针对学习掌握情况进行一针见血的点评.
              </p>
              <Link
                className="mt-3 text-indigo-500 inline-flex items-center"
                href="/guides/daily-clock-in"
              >
                查看打卡练习
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>
          </div>
          <div
            data-aos="fade-up"
            data-aos-duration="2000"
            className="p-4 md:w-1/3 flex flex-col text-center items-center"
          >
            <div className="w-20 h-20 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-5 flex-shrink-0">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-10 h-10"
                viewBox="0 0 24 24"
              >
                <circle cx="6" cy="6" r="3"></circle>
                <circle cx="6" cy="18" r="3"></circle>
                <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"></path>
              </svg>
            </div>
            <div className="flex-grow">
              <h3 className="text-gray-900 text-lg title-font font-medium mb-3">
                课后答疑
              </h3>
              <p className="leading-relaxed text-base">
                针对性的课后答疑，确保用专业的知识、通俗的话语为你学习路上扫清障碍.
              </p>
              <Link
                className="mt-3 text-indigo-500 inline-flex items-center"
                href="#contact"
              >
                联系维护者
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>
          </div>
          <div
            data-aos="fade-up"
            data-aos-duration="2000"
            data-aos-anchor-placement="center-bottom"
            className="p-4 md:w-1/3 flex flex-col text-center items-center"
          >
            <div className="w-20 h-20 inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-500 mb-5 flex-shrink-0">
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-10 h-10"
                viewBox="0 0 24 24"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="flex-grow">
              <h3 className="text-gray-900 text-lg title-font font-medium mb-3">
                论文指导
              </h3>
              <p className="leading-relaxed text-base">
                周期性论文写作和指导点评，确保考前实现知识点内的论文覆盖.
              </p>
              <Link
                className="mt-3 text-indigo-500 inline-flex items-center"
                href="/guides/about-treatises"
              >
                阅读论文指南
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  className="w-4 h-4 ml-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
        {/* <button
          data-aos="zoom-in-up"
          data-aos-duration="3000"
          className="flex mx-auto mt-16 text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg"
        >
          Button
        </button> */}
      </div>
    </section>
  );
};

export default Feature;
