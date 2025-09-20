import React, { useState, useEffect } from "react";
import Header from "./component/Header/Header";
import Hero from "./component/Hero/Hero";
import AOS from "aos";
import "aos/dist/aos.css";
import About from "./component/About/About";
import Service from "./component/Services/Service";
import CarList from "./component/CarList/CarList";
import Footer from "./component/Footer/Footer";
import Contact from "./component/Contact/Contact";

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);
  return (
    <div className="bg-white text-black dark:bg-black dark:text-white">
      <Header theme={theme} setTheme={setTheme} />
      <Hero />
      <About />
      <Service/>
      <CarList/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
