import React from "react";
import { FaCameraRetro } from "react-icons/fa";
import { GiNotebook } from "react-icons/gi";
import { SlNote } from "react-icons/sl";

function Service() {
  const skillData = [
    {
      name: "Best Price",
      icon: (
        <FaCameraRetro className="text-5xl text-yellow-500 group-hover:text-black duration-300" />
      ),
      aosDelay: "0",
      link: "#",
      description: "lorem ipsum",
    },
    {
      name: "Fast and Safe",
      icon: (
        <GiNotebook className="text-5xl text-yellow-500 group-hover:text-black duration-300" />
      ),
      aosDelay: "500",
      link: "#",
      description: "lorem ipsum",
    },
    {
      name: "Experience Drivers",
      icon: (
        <SlNote className="text-5xl text-yellow-500 group-hover:text-black duration-500" />
      ),
      aosDelay: "1000",
      link: "#",
      description: "lorem ipsum",
    },
  ];
  return (
    <div className="py-14 sm:min-h[600px] sm:place-items-center sm:grid">
      <div className="container">
        <div className="pb-12">
          <h1 className="text-3xl text-center font-bold font-serif sm:text-4xl">
            Why Choose Us
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {skillData?.map((skill, index) => {
            return (
              <div
                key={skill?.name}
                data-aos="fade-up"
                data-aos-delay={skill?.aosDelay}
                className="card text-center group space-y-3 sm:space-y-6 p-4 sm:py-16 bg-black dark:bg-neutral-700 dark:text-white hover:bg-yellow-500 duration-200 text-white hover:text-black rounded-lg"
              >
                <i className="grid place-items-center">{skill?.icon}</i>
                <h1>{skill?.name}</h1>
                <p>{skill?.description}</p>
                <a href={skill?.link}>Learn More</a>
              </div> 
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Service;
