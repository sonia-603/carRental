import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

function Footer() {
  const FooterLinks = [
    {
      title: "Home",
      link: "/#",
    },
    {
      title: "About",
      link: "/#about",
    },
    {
      title: "Contact",
      link: "/#contact",
    },
    {
      title: "Blog",
      link: "/#blog",
    },
  ];
  return (
    <div className="bg-gray-100 dark:bg-black mt-10 rounded-t-3xl">
      <div className="container">
        <div className="grid md:grid-cols-3 py-5">
          <div className="py-8 px-4">
            <h1 className="text-xl sm:text-3xl font-bold sm:text-left text-justify mb-3">
              Car Rental
            </h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit
              voluptatibus aliquam odit amet saepe consectetur quaerat veniam
              aut eum, maiores recusandae sed ipsum impedit quod inventore
              officia quidem! Cum, aliquid.
            </p>
            <br />
            <div className="flex items-center gap-4">
              <FaLocationArrow />
              <p>Delhi, India</p>
            </div>
            <div className="flex items-center gap-4">
              <FaMobileAlt />
              <p>+91 0123456789</p>
            </div>
            <div className="flex items-center gap-4 mt-5">
              <a href="#">
                <FaInstagram className="text-3xl hover:text-yellow-500 duration-300" />
              </a>
              <a href="#">
                <FaFacebook className="text-3xl hover:text-yellow-500 duration-300" />
              </a>
              <a href="#">
                <FaLinkedin className="text-3xl hover:text-yellow-500 duration-300" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">
            <div>
              <h1 className="text-xl sm:text-3xl font-bold sm:text-left mb-3 text-justify ">Important Links</h1>
              <ul className="flex flex-col gap-3">{FooterLinks.map((x, index) => {return(
                <div>
                    <li key={x?.title} className="cursor-pointer hover:text-yellow-500 duration-300">
                        <span className="mr-3">&#11162;</span>
                        <a href={x?.link}>{x?.title}</a>
                    </li>
                </div>
              )})}</ul>
            </div>
            <div>
              <h1 className="text-xl sm:text-3xl font-bold sm:text-left mb-3 text-justify ">Important Links</h1>
              <ul className="flex flex-col gap-3">{FooterLinks.map((x, index) => {return(
                <div>
                    <li key={x?.title} className="cursor-pointer hover:text-yellow-500 duration-300">
                        <span className="mr-3">&#11162;</span>
                        <a href={x?.link}>{x?.title}</a>
                    </li>
                </div>
              )})}</ul>
            </div><div>
              <h1 className="text-xl sm:text-3xl font-bold sm:text-left mb-3 text-justify ">Important Links</h1>
              <ul className="flex flex-col gap-3">{FooterLinks.map((x, index) => {return(
                <div>
                    <li key={x?.title} className="cursor-pointer hover:text-yellow-500 duration-300">
                        <span className="mr-3">&#11162;</span>
                        <a href={x?.link}>{x?.title}</a>
                    </li>
                </div>
              )})}</ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
