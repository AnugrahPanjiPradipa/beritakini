"use client";

import Ads from "./components/Ads";
import Footer from "./components/Footer";
import Headline from "./components/Headline";
import Navbar from "./components/Navbar";
import PopularNews from "./components/PopularNews";
import RecomNews from "./components/RecomNews";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Headline />
      <PopularNews />
      <RecomNews />
      <Ads />
      <Footer />
    </div>
  );
}
