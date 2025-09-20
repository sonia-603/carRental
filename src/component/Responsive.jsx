import React from "react";
import { FaUserCircle } from "react-icons/fa";

function Responsive({ showMenu ,navlinks }) {
  return (
    <div
      className={`${
        showMenu ? "left-0" : "-left-full"
      } fixed top-0 z-50 bg-white dark:bg-gray-900 w-[75%] h-screen md:hidden rounded-r-xl shadow-md transition-all duration-300 ease-in-out flex-col justify-between px-8 pb-6 pt-16 `}
    >
      <div className="card">
        <div className="flex items-center justify-start gap-3">
          <FaUserCircle size={70} />
          <div>
            <h1>Hello User</h1>
          </div>
        </div>
        <nav className="mt-12">
          <ul className="space-y-4 text-xl ">
            {navlinks.map((x, i) => {
              return (
                <li key={x?.id} className="py-4">
                  <a href={x?.link}>{x?.name}</a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Responsive;
