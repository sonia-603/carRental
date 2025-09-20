import React from "react";
import car from "../../assets/car.png";
function Contact() {
  return (
    <div className="sm:mt-0 md:mt-14 text-center ">
      <div className="container max-w-full md:max-w-[900px] mx-auto ">
        <div className="card bg-yellow-500 grid grid-cols-2 pl-5 pt-14 pr-5 h-[400px] rounded-2xl ">
          <div>
            <h1 className="text-3xl  font-bold sm:text-center text-justify mb-3">
              Let`s Connect
            </h1>
            {/* <img
              src={car}
              alt="Car illustration"
              className="scale-120 max-h-[300px] drop-shadow-[2px_10px_6px_rgba(0,0,0,0.5)] "
            /> */}
          </div>

          <form className="flex flex-col gap-4 px-2">
            <input
              type="text"
              placeholder="Name"
              className="bg-white p-3 rounded-md w-full  text-black font-semibold  focus:outline-none  "
            />
            <input
              type="email"
              placeholder="Email"
              className="bg-white  p-3 rounded-md w-full text-black font-semibold  focus:outline-none  "
            />
            <textarea
              placeholder="Message"
              className=" bg-white  p-3 rounded-md w-full text-black font-semibold  focus:outline-none "
              rows="4"
            />
            <button
              type="submit"
              className="self-center rounded-lg w-[100px] bg-yellow-300 px-3 py-2 hover:bg-yellow-400 transition-colors"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
