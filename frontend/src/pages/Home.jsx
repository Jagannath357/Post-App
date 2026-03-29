import React from "react";
import NavBar from "../utility_pages/NavBar";
import Footer from "../utility_pages/Footer";
import Hero from "../assets/images/image2.png";
import Hero2 from "../assets/images/image1.png";
import Feature from "../components/Feature";
import Contact from "./Contact";
const Home = () => {
  return (
    <div>
      <NavBar />
      <section className="hero-container flex justify-center items-center w-vw h-[75dvh] mt-16 bg-gradient-to-r from-emerald-400 to-blue-300">
        <div className="w-[80%] h-full flex items-center justify-center gap-2">
          <div className="w-2/3 sm:w-[50%] text-white flex flex-col gap-4 md:gap-7 max-sm:w-full font-serif">
            <h1 className=" font-bold text-white max-sm:text-3xl sm:text-3xl md:text-4xl lg:text-5xl">
              Transform Your Emotions to
              <span className="text-amber-600"> Beautiful Charts</span>
            </h1>
            <p className="text-xl text-rose-600">
              Create stunning, interactive visualizations in minutes. No coding
              required. Perfect for businesses, analysts, and data enthusiasts.
            </p>
            <div className="flex gap-5 max-xsm:flex-col sm:flex-col md:flex-row">
              <button
                type="button"
                className="px-4 py-2 border-2 text-blue-700 bg-white rounded-lg"
              >
                Start Free Trial {"-->"}
              </button>
              <button
                type="button"
                className="px-4 py-2 border-2 border-white hover:bg-white hover:text-blue-700 rounded-lg"
              >
                Watch Demo
              </button>
            </div>
          </div>
          {/* <div className="w-1/2 h-full max-sm:hidden">
            <img
              src={Hero}
              alt="Hero Image"
              className="w-full h-full object-cover"
            />
          </div> */}
        </div>
      </section>
      <section className="w-vw flex justify-center items-center dark:bg-slate-500 py-4">
        <Feature />
      </section>
      <section className="w-full flex justify-center items-center dark:bg-slate-500">
        <Contact />
      </section>
      <Footer />
    </div>
  );
};

export default Home;
