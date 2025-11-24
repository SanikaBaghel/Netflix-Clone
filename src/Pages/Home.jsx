import React from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import Trending from "../components/Trending";
import BannerSlider from "../components/BannerSlider";
const Home = () => {
  const trending = useSelector((state) => state.movies?.trending || []);


  return (
    <div style={{ backgroundColor: "#111", minHeight: "100vh", color: "white" }}>
      <Navbar />
       <BannerSlider/>
        <Trending />
       
    </div>
    
  );
};

export default Home;
