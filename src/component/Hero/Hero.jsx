import React from "react";
import car from "../../assets/car.png";
function Hero() {
  return (
    <div>
      <div className="container min-h-[500px] pt-30">
        <div className="place-items-center grid grid-cols-1 sm:grid-cols-2">
          <div
            data-aos="zoom-in"
            data-aos-duration="1500"
            className="order-1 sm:order-2"
          >
            <img src={car} className=" sm:scale-105 max-h-[600px]" />
          </div>
          <div className="order-2 sm:order-1 space-y-5 sm:pr-32">
            <p
              data-aos="fade-up"
              data-aos-delay="600"
              className="text-yellow-500 text-2xl font-serif"
            >
              Effortless
            </p>
            <h1
              data-aos="fade-up"
              data-aos-delay="600"
              className="text-5xl lg:text-7xl font-semibold font-serif "
            >
              Car Rental
            </h1>
            <p data-aos="fade-up" data-aos-delay="1000">
              With no commitment, unlimited options and hassle-free booking,
              your road to adventure`s just a Zoomcar away
            </p>
            <button
              data-aos="fade-up"
              data-aos-duration="2000"
              className="bg-yellow-500 p-2 rounded-md hover:bg-yellow-500/80 duration-300 cursor-pointer  "
            >
              Get started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
