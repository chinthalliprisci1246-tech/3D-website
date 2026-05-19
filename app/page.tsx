import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductViewer from "@/components/ProductViewer";
import Showcase from "@/components/Showcase";
import Performance from "@/components/Performance";
import Highlights from "@/components/Highlight";
import Footer from "@/components/Footer";
import Features from "@/components/Features";

const Home = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductViewer />
      <Showcase />
      <Performance />
      <Features/>
      <Highlights />
      <Footer />
    </main>
  );
};

export default Home;
