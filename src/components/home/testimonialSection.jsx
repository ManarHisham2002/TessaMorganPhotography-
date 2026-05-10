import { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { TessaData } from "../../data/tessaData";

const TestimonialSection = () => {
  const testimonials = TessaData.works;
  const [index, setIndex] = useState(0);
  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };
  const prev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };
  const current = testimonials[index];
  return (
    <div>
      <p className="font-['Ephesis'] text-[#555555] text-[70px] text-center capitalize">
        client testimonials
      </p>
      <div className="bg-[#F8F8F8] flex justify-center md:justify-between items-center py-10 md:py-20 lg:px-35 snap-x snap-mandatory scroll-smooth">
        <p
          className="hidden md:block bg-[#E9E1D9] text-[#BBA085] flex justify-center items-center cursor-pointer"
          onClick={prev}
        >
          <IoIosArrowBack size={30} />
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-5 lg:px-10 w-[97%] md:w-[90%] snap-center">
          <div className="bg-[#FFFFFF] border-[#E9E1D9] border-2 flex flex-col justify-between text-center p-10 gap-10 h-full lg:h-[75vh]">
            <div className="flex flex-col items-center gap-5">
              <img
                src="/assets/icons/paragraph-icon.png"
                alt="paragraph icon"
                className="h-[40px]"
              />
              <p className="text-[#4F4F4F] font-[Cormorant_Garamond] text-[22px] md:text-[28px] ">
                {current.info}
              </p>
            </div>
            <p className="text-[#414141] font-[Cormorant_Garamond] text-[22px] md:text-[28px] uppercase font-light">
              {current.name}
            </p>
          </div>
          <div className="w-full h-[50vh] md:h-full lg:h-[75vh]">
            <img
              src={current.imgs[0]}
              alt={current.name}
              className="w-full h-full"
            />
          </div>
          <div className="flex md:hidden justify-center gap-20 mt-5">
            <p
              className="bg-[#E9E1D9] text-[#BBA085] flex justify-center items-center cursor-pointer p-2"
              onClick={prev}
            >
              <IoIosArrowBack size={25} />
            </p>

            <p
              className="bg-[#E9E1D9] text-[#BBA085] flex justify-center items-center cursor-pointer p-2"
              onClick={next}
            >
              <IoIosArrowForward size={25} />
            </p>
          </div>
        </div>
        <p
          className="hidden md:block bg-[#E9E1D9] text-[#BBA085] flex justify-center items-center cursor-pointer"
          onClick={next}
        >
          <IoIosArrowForward size={30} />
        </p>
      </div>
    </div>
  );
};
export default TestimonialSection;
