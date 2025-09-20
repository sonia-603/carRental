import React from "react";
import car2 from "../../assets/car2.png";
import car4 from "../../assets/car4.png";
import car5 from "../../assets/car5.png"
function CarList() {
  const carList = [
    {
      name: "KIA UX ",
      price: 100,
      image: car2,
      aosDelay: "0",
    },
    {
      name: "Safari",
      price: 200,
      image: car4,
      aosDelay: "500",
    },
    {
      name: "Mercedes Benz",
      price: 300,
      image: car5,
      aosDelay: "700",
    },
  ];
  return (
    <div className="">
      <div className="container ">
        <h1
          data-aos="fade-up"
          className="text-3xl sm:text-4xl font-semibold font-serif mb-3"
        >
          Loreum ipsum dolar
        </h1>
        <p data-aos="fade-up" className="text-sm pb-10">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dignissimos
          deleniti quidem dolor a eum, aut repellat rem reprehenderit dicta
          illum dolorem veritatis, consequatur quaerat nihil, ad iusto
          reiciendis nemo ipsa!
        </p>
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-16">
            {carList?.map((x, index) => {
              return (
                <div data-aos="fade-up" data-aos-delay={x?.aosDelay} className="space-y-3 border-2 border-gray-300 hover:border-yellow-500 rounded-xl p-5 relative group">
                  <div className="w-full h-[250px]">
                    <img src={x?.image} className="w-full h-full object-contain sm:translate-x-8 group-hover:translate-x-16 duration-800"/>
                  </div>
                  <div className="space-y-2">
                    <h1 className="text-yellow-500 font-semibold text-2xl">{x?.name}</h1>
                  </div>
                  <div className="flex items-center justify-between text-2xl font-semibold">
                    <p className="text-2xl">${x?.price}/day</p>
                    <a href="#">Details</a>
                  </div>
                  <p className="text-2xl absolute top-5">
                    12km
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarList;
