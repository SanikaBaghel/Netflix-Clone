import React from "react";
import "./BannerSlider.css"; // <-- Add CSS file

export default function BannerSlider() {
  const slides = [
    {
      id: 1,
      title: "Stranger Things",
      subtitle:
        "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
      tag: "#1 in TV Shows Today",
      image: "https://wallpaperaccess.com/full/2018178.jpg",
    },
  ];

  return (
    <section className="banner-section">
      <div className="banner-container">
        {/* Background Image */}
        <div
          className="banner-bg"
          style={{ backgroundImage: `url("${slides[0].image}")` }}
        ></div>

        {/* Gradient Overlay */}
        <div className="banner-overlay"></div>

        {/* Content */}
        <div className="banner-content">
          <h1 className="banner-title">{slides[0].title}</h1>

          <p className="banner-tag">{slides[0].tag}</p>

          <p className="banner-subtitle">{slides[0].subtitle}</p>

          <div className="banner-buttons">
            <button className="btn-play">▶ Play</button>
            <button className="btn-info">More Info</button>
          </div>
        </div>

        {/* Rating */}
        <div className="banner-rating">TV-14</div>
      </div>

    </section>
  );
}
