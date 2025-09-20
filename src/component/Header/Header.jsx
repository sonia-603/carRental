import React, { useState, useEffect } from "react";
import { BiSolidMoon, BiSolidSun } from "react-icons/bi";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";

import Responsive from "../Responsive.jsx";
function Header({ theme, setTheme }) {
  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  const navlinks = [
    {
      id: "1",
      name: "Home",
      link: "/",
    },
    {
      id: "2",
      name: "Cars",
      link: "/cars",
    },
    {
      id: "3",
      name: "About",
      link: "/about",
    },
    {
      id: "4",
      name: "Bookings",
      link: "/bookings",
    },
  ];

  return (
    <nav className="shadow-md relative z-40">
      <div className="container py-3 md:py-0">
        <div className="flex justify-between items-center ">
          <div>
            <h1 className="text-3xl font-bold font-serif">Car Rental</h1>
          </div>
          <div className="hidden md:block">
            <ul className="flex items-center gap-8 ">
              {navlinks.map((x, i) => {
                return (
                  <li key={x?.id} className="py-4">
                    <a
                      className="inline-block py-2 hover:border-b-2 hover:text-yellow-500 hover:border-yellow-500 transition-colors duration-300 text-lg font-medium"
                      href={x?.link}
                    >
                      {x?.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          
            <div className="cursor-pointer flex items-center gap-5">
              {theme === "dark" ? (
                <BiSolidSun
                  className="text-2xl"
                  onClick={() => setTheme("light")}
                />
              ) : (
                <BiSolidMoon
                  className="text-2xl"
                  onClick={() => setTheme("dark")}
                />
              )}
              {showMenu ? (
                <HiMenuAlt1
                  size={30}
                  onClick={toggleMenu}
                  className="cursor-pointer transition-all md:hidden"
                />
              ) : (
                <HiMenuAlt3
                  size={30}
                  onClick={toggleMenu}
                  className="cursor-pointer transition-all md:hidden"
                />
              )}
            </div>
     
        </div>
      </div>
      <Responsive showMenu={showMenu}navlinks={navlinks}  />
    </nav>
  );
}

export default Header;
