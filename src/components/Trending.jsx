import React, { useRef } from "react";
import "./Trending.css";

const movies = [
  {
    id: 1,
    title: "Dude",
    img:"https://images.justwatch.com/poster/330850989/s718/dude-2025.jpg",
    url: "https://www.youtube.com/watch?v=video1"   // Add actual YouTube link
  },
  {
    id: 2,
    title: "Jolly LLB 3",
    img: "https://www.vegamovies-nl.plus/wp-content/uploads/2025/09/Jolly-LLB-3-200x300.jpg",
    url: "https://www.youtube.com/watch?v=video2"
  },
  {
    id: 3,
    title: "Stranger Things",
    img: "https://wallpaperaccess.com/full/825392.jpg",
    url: "https://www.youtube.com/watch?v=b9EkMc79ZSU"
  },
  {
    id: 4,
    title: "Kurukshetra",
    img: "https://tse1.mm.bing.net/th/id/OIP.8ccC89rHG4pSzSfK2PkaKgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    url: "https://www.youtube.com/watch?v=video3"
  },
  {
    id: 5,
    title: "Mirzapur",
    img: "https://tse4.mm.bing.net/th/id/OIP.TwHm93DY-FPMAp-KiKdQrAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3",
    url: "https://www.youtube.com/watch?v=video4"
  },
  {
    id: 6,
    title: "Idli Kadhai",
    img: "https://tse4.mm.bing.net/th/id/OIP.FWUwk7MSkn8YsX5FUI9klgEsC0?rs=1&pid=ImgDetMain&o=7&rm=3",
    url: "https://www.youtube.com/watch?v=video4"
  },
  {
    id: 7,
    title: "Squid Games",
    img:"https://tse4.mm.bing.net/th/id/OIP.3QaO5Mz161fB_ml9wQCwYAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    url: "https://www.youtube.com/watch?v=video4"
  },
  {
    id: 8,
    title: "Queen Of Tears",
    img:"https://th.bing.com/th/id/R.67f86cba3c1667af43780121d8c74585?rik=wDUd7qMUF0K2lw&riu=http%3a%2f%2fwww.teampcheng.com%2fblog%2fwp-content%2fuploads%2f2024%2f03%2fQueen-of-Tears-Main-KA.jpg&ehk=HL8LfvRoAmn1Rk7IchQw7tIRxHiZVQNux4WrwLkU9og%3d&risl=&pid=ImgRaw&r=0",
    url: "https://www.youtube.com/watch?v=video4"
  }
];

export default function Trending() {
  const sliderRef = useRef();

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const openMovie = (url) => {
    window.open(url, "_blank"); // opens YouTube video
  };

  return (
    <div className="trending-container">
      <h2>Trending Now</h2>

      <button className="left-btn" onClick={scrollLeft}>
        &#10094;
      </button>

      <div className="trending-slider" ref={sliderRef}>
        {movies.map((movie, index) => (
          <div
            className="movie-card"
            key={movie.id}
            onClick={() => openMovie(movie.url)}
          >
            <span className="ranking">{index + 1}</span>
            <img src={movie.img} alt={movie.title} />
          </div>
        ))}
      </div>

      <button className="right-btn" onClick={scrollRight}>
        &#10095;
      </button>
    </div>
  );
}
