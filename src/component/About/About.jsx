import React from "react";
import car from "../../assets/car3.png";
function About() {
  return (
    <div className="dark:bg-black bg-slate-100 duration:300 sm:min-h[600px] sm:place-items-center">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 place-items-center">
          <div data-aos="slide-right" data-aos-duration="1500">
            <img
              src={car}
              className="sm:scale-105 sm:-translate-x-11 max-h[300px] drop-shadow-[2px_10px_6px_rgba(0,0,0,0.5)]"
            />
          </div>
          <div className="space-y-5 sm:p-16 pb-5">
            <h1
              data-aos="fade-up"
              className="text-3xl sm:text-4xl font-bold font-serif"
            >
              About us
            </h1>
            <p data-aos="fade-up">
              We offer an extensive selection of vehicles—from compact city cars
              to spacious SUVs and premium sedans—ensuring the perfect ride for
              every occasion, budget, and travel style.
            </p>
            <p data-aos="fade-up">
              All our vehicles are regularly sanitized and maintained to the
              highest safety standards. Each rental comes with full insurance
              coverage for complete peace of mind during your journey.
            </p>
            <button
              data-aos="fade-up"
              className="button-outline hover:bg-yellow-500 hover:border-none "
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
