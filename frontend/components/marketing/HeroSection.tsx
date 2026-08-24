"use client";

import Link from "next/link";
import { useAnalytics } from "@/hooks/useAnalytics";

export default function HeroSection() {
  const { trackEvent } = useAnalytics();

  return (
    <section className="relative z-10 overflow-hidden w-full bg-[#F5F4F0] dark:bg-[#0b1329] text-[#0B132B] dark:text-slate-100 flex flex-col justify-between border-b border-[#E2E0D8] dark:border-slate-800 pt-8 lg:pt-10 min-h-[calc(100vh-80px)]">
      
      {/* Main Content Area */}
      <div className="w-full flex-1 flex flex-col relative z-20">
        
        {/* Mobile Background Graphic Assembly (< lg absolute inside padded content) */}
        <div className="lg:hidden absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Top Right Graphic Cluster */}
          <div className="absolute right-4 top-4 bottom-0 w-32 z-0">
            
            
            {/* 4x4 Dot Matrix Grid (Right of Orange Bar) */}
            <div className="absolute right-0 top-0 grid grid-cols-4 gap-1.5 z-10">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className="w-[3px] h-[3px] rounded-full bg-[#0B132B] dark:bg-slate-400 opacity-70"
                />
              ))}
            </div>
          </div>

          {/* Indian Parliament Building Cutout (Anchored exactly above the CTA bar) */}
          <div className="absolute -right-8 sm:-right-12 bottom-0 z-20 w-[125%] sm:w-[100%] max-w-[460px] flex justify-end items-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/parliament_cutout.png"
              alt="Indian Parliament"
              className="w-full object-contain mix-blend-multiply dark:mix-blend-normal dark:filter dark:brightness-90 select-none block align-bottom origin-bottom-right"
            />
          </div>
        </div>

        {/* Padding Wrapper for Content */}
        <div className="px-5 sm:px-10 lg:px-16 flex-1 flex flex-col relative h-full">
          {/* Main Section Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center relative flex-1">
            
            {/* Left Column (Copy, Headline, Paragraph, Stamp & CTA Buttons) */}
            <div className="lg:col-span-7 z-30 flex flex-col justify-center relative pt-1 lg:pt-0 pb-16 lg:pb-0">
              {/* Top Accent Line */}
              <div className="w-6 lg:w-8 h-[2px] lg:h-[2.5px] bg-[#EA4A1B] mb-3 lg:mb-2" />
              
              {/* Subtitle */}
              <p className="font-mono text-[10px] sm:text-[13px] font-bold tracking-[0.2em] text-[#334155] dark:text-slate-300 uppercase mb-5 sm:mb-3 leading-relaxed">
                BUILT FOR THE <br className="block sm:hidden" />
                INDIAN DEMOCRACY
              </p>

              {/* Headline */}
              <h1 className="font-black text-[46px] sm:text-[54px] lg:text-[72px] xl:text-[80px] leading-[0.88] lg:leading-[0.92] tracking-[-0.04em] lg:tracking-[-0.03em] uppercase mb-5 sm:mb-4 select-none">
                <span className="text-[#0B132B] dark:text-white block">KNOW YOUR</span>
                <span className="text-[#EA4A1B] block">ELECTED</span>
                <span className="text-[#0B132B] dark:text-white block">REPRESENTATIVES</span>
              </h1>

              {/* Divider Line */}
              <div className="relative my-5 sm:my-3 w-full max-w-[85%] lg:max-w-lg">
                <div className="h-[1px] bg-[#D6D4CC] dark:bg-slate-800" />
                <div className="absolute left-0 top-0 w-12 h-[2px] lg:h-[2.5px] bg-[#EA4A1B]" />
              </div>

              {/* Paragraph Text */}
              <p className="font-mono text-[9px] sm:text-[11px] lg:text-[13px] text-[#475569] dark:text-slate-300 tracking-[0.06em] lg:tracking-[0.05em] leading-[1.8] lg:leading-relaxed max-w-[290px] sm:max-w-md uppercase mb-10 lg:mb-4">
                RAJNITI IS AN OPEN-SOURCE PLATFORM TO EXPLORE INDIAN MPs AND MLAs —
                THEIR POLITICAL HISTORY, EDUCATION, FAMILY BACKGROUND, CRIMINAL RECORDS,
                AND MORE. 100% FREE AND COMMUNITY-DRIVEN.
              </p>

              {/* Ashoka Chakra Stamp Badge */}
              <div className="relative lg:absolute lg:-right-6 xl:right-2 lg:top-1/2 lg:-translate-y-1/2 flex items-center justify-start mb-8 lg:mb-0 z-30">
                <div className="relative flex-shrink-0 w-24 h-24 sm:w-28 sm:h-28 lg:w-36 lg:h-36 xl:w-40 xl:h-40">
                  <svg
                    className="w-full h-full text-[#0B132B] dark:text-slate-200 animate-spin-slow motion-reduce:animate-none"
                    viewBox="0 0 200 200"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="textPathTop"
                        d="M 25,100 A 75,75 0 1,1 175,100"
                        fill="none"
                      />
                      <path
                        id="textPathBottom"
                        d="M 175,100 A 75,75 0 0,1 25,100"
                        fill="none"
                      />
                    </defs>

                    {/* Top curved text */}
                    <text className="text-[10px] font-mono font-medium tracking-[0.26em] uppercase fill-current">
                      <textPath href="#textPathTop" startOffset="50%" textAnchor="middle">
                        POWER TO THE PEOPLE •
                      </textPath>
                    </text>

                    {/* Bottom curved text */}
                    <text className="text-[10px] font-mono font-medium tracking-[0.26em] uppercase fill-current">
                      <textPath href="#textPathBottom" startOffset="50%" textAnchor="middle">
                        KNOWLEDGE IS DEMOCRACY •
                      </textPath>
                    </text>

                    {/* Center Ashoka Chakra (24 Spokes) */}
                    <g transform="translate(100, 100)">
                      <circle r="28" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <circle r="2.5" fill="currentColor" />
                      {Array.from({ length: 24 }).map((_, i) => {
                        const rad = (((i * 360) / 24) * Math.PI) / 180;
                        return (
                          <line
                            key={i}
                            x1={Math.cos(rad) * 6}
                            y1={Math.sin(rad) * 6}
                            x2={Math.cos(rad) * 28}
                            y2={Math.sin(rad) * 28}
                            stroke="currentColor"
                            strokeWidth="1.2"
                          />
                        );
                      })}
                    </g>
                  </svg>
                </div>
              </div>

              {/* Desktop CTA Action Bar Container */}
              <div className="hidden lg:flex border border-[#D6D4CC] dark:border-slate-800 bg-[#F5F4F0] dark:bg-[#0b1329] flex-row items-stretch max-w-xl shadow-xs z-30 mb-3">
                <Link
                  href="/politicians"
                  onClick={() =>
                    trackEvent("cta_click", {
                      cta_name: "explore_politicians",
                      cta_url: "/politicians",
                      page_location: "home_hero",
                    })
                  }
                  className="bg-[#EA4A1B] text-white hover:bg-[#d03e12] transition-colors flex items-center justify-center sm:justify-start gap-3 sm:gap-4 px-4 sm:px-7 py-3.5 sm:py-4 text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase flex-1 group no-underline"
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 stroke-[2.5]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>EXPLORE POLITICIANS</span>
                </Link>

                <a
                  href="https://github.com/imsks/rajniti"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("external_link_click", {
                      link_text: "View on GitHub",
                      link_url: "https://github.com/imsks/rajniti",
                      page_location: "home_hero",
                    })
                  }
                  className="bg-transparent text-[#0B132B] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors flex items-center justify-between sm:justify-center gap-3 sm:gap-4 px-4 sm:px-7 py-3.5 sm:py-4 text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase border-l border-[#D6D4CC] dark:border-slate-800 no-underline flex-1 sm:flex-initial"
                >
                  <span className="border-b border-current pb-0.5">
                    <span className="hidden sm:inline">VIEW </span>ON GITHUB
                  </span>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </div>
                </a>
              </div>

              {/* Desktop Bottom Left Flag Tag Accent */}
              <div className="hidden lg:flex mt-2 items-center gap-1.5 opacity-80">
                <span className="w-2.5 h-2.5 bg-[#EA4A1B] inline-block" />
                <span className="w-2.5 h-2.5 bg-[#138808] inline-block" />
              </div>
            </div>

            {/* Desktop Right Column Graphic Assembly (lg: only, extends to absolute bottom edge -bottom-8) */}
            <div className="hidden lg:flex lg:col-span-5 absolute right-0 top-0 -bottom-8 w-1/2 items-end justify-end overflow-visible pointer-events-none z-10">
              {/* Solid Vibrant Orange Column Bar */}
              <div className="absolute right-0 top-0 w-36 bottom-0 bg-[#EA4A1B] z-0" />

              {/* 5x5 Matrix of Dots */}
              <div className="absolute top-10 right-40 grid grid-cols-5 gap-2.5 z-10">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-[#0B132B] dark:bg-slate-400 opacity-70"
                  />
                ))}
              </div>

              {/* Indian Parliament Building Cutout */}
              <div className="absolute -right-28 xl:-right-36 bottom-0 z-20 w-[145%] max-w-none flex justify-end items-end pointer-events-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/parliament_cutout.png"
                  alt="Indian Parliament"
                  className="w-full max-w-[1150px] xl:max-w-[1350px] object-contain mix-blend-multiply dark:mix-blend-normal dark:filter dark:brightness-90 select-none block align-bottom origin-bottom-right"
                />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Full-Width Bottom CTA Action Bar */}
      <div className="lg:hidden w-full border-t border-[#D6D4CC] dark:border-slate-800 bg-[#F5F4F0] dark:bg-[#0b1329] grid grid-cols-2 divide-x divide-[#D6D4CC] dark:divide-slate-800 relative z-30">
        
        {/* Mobile Left Action: EXPLORE POLITICIANS */}
        <Link
          href="/politicians"
          onClick={() =>
            trackEvent("cta_click", {
              cta_name: "explore_politicians",
              cta_url: "/politicians",
              page_location: "home_hero",
            })
          }
          className="bg-transparent group hover:bg-black/5 transition-colors flex items-center justify-center gap-2.5 py-4 no-underline"
        >
          <svg
            className="w-3.5 h-3.5 stroke-[2.5] text-[#EA4A1B] transition-transform group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M5 12h14M12 5l7 7-7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[9.5px] font-mono font-bold tracking-[0.15em] uppercase text-[#EA4A1B] mt-0.5">
            EXPLORE POLITICIANS
          </span>
        </Link>

        {/* Mobile Right Action: ON GITHUB */}
        <a
          href="https://github.com/imsks/rajniti"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("external_link_click", {
              link_text: "View on GitHub",
              link_url: "https://github.com/imsks/rajniti",
              page_location: "home_hero",
            })
          }
          className="bg-transparent hover:bg-black/5 transition-colors flex items-center justify-center gap-3 py-4 no-underline"
        >
          <span className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#0B132B] dark:text-white border-b border-[#0B132B] dark:border-white pb-0.5 mt-0.5">
            ON GITHUB
          </span>
          <div className="w-6 h-6 rounded-full bg-[#0B132B] dark:bg-white text-white dark:text-[#0B132B] flex items-center justify-center flex-shrink-0">
            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </div>
        </a>

        {/* Mobile Flag Tag Accent on Bottom Right Edge */}
        <div className="absolute -bottom-[2px] right-2 flex items-center gap-[2px] opacity-100 pb-1.5 z-40">
          <span className="w-[12px] h-[5px] bg-[#EA4A1B] inline-block" />
          <span className="w-[12px] h-[5px] bg-white inline-block border border-gray-300" />
          <span className="w-[12px] h-[5px] bg-[#138808] inline-block" />
        </div>
      </div>

    </section>
  );
}