import React, { useState, useEffect, useRef } from "react";

// Usage:
// 1) Place this file in your React project (e.g. src/components/BannerSlider.jsx)
// 2) Ensure Tailwind CSS is configured for the project (or convert classes to your CSS)
// 3) Import and use: <BannerSlider />

export default function BannerSlider() {
  // Slides array
  const slides = [
    {
      id: 1,
      title: "Stranger Things",
      subtitle:
        "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
      tag: "#1 in TV Shows Today",
      image: "https://tse2.mm.bing.net/th/id/OIP.gWKmuXYgSBHMs-1AWv7FhAHaEo?w=1920&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3", // user screenshot used as banner
    },
  ];

  return (
    <section className="w-full relative text-white">
      {/* Banner */}
      <div className="relative h-[70vh] w-full bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[0].image})` }}
        />

        {/* dark left gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="relative z-20 h-full flex flex-col justify-center pl-12 max-w-xl">
          <h1 className="text-5xl font-extrabold drop-shadow-xl mb-4">
            {slides[0].title}
          </h1>

          <p className="text-red-500 font-semibold mb-2">{slides[0].tag}</p>

          <p className="text-lg text-gray-200 max-w-md leading-relaxed mb-6">
            {slides[0].subtitle}
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-black font-semibold px-6 py-2 rounded-md flex items-center gap-2 shadow-md">
              ▶ Play
            </button>
            <button className="bg-gray-500/70 text-white px-6 py-2 rounded-md font-medium">
              More Info
            </button>
          </div>
        </div>

        {/* TV rating box */}
        <div className="absolute bottom-10 right-10 bg-black/60 px-4 py-1 rounded-md text-sm font-semibold">
          TV-14
        </div>
      </div>

      {/* Trending Now Section */}
      <div className="mt-6 px-12">
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[1, 2, 3, 4, 5, 6].map((id) => (
            <div
              key={id}
              className="w-40 h-24 bg-gray-700 rounded-md flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
