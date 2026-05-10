import { TessaData } from "../../data/tessaData";
import Title from "../common/title";

const Facts = () => {
  return (
    <div className="flex flex-col items-center text-center my-20">
      <Title
        titleOne={`get to know me`}
        titleTwo={`a few facts about myself`}
        lineStatus={`capitalize`}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 text-center w-[95%] md:w-[90%] lg:w-[80%]">
        {TessaData.Facts.map((item) => (
          <>
            <img
              src={item.img}
              alt={item.fact}
              className="w-full h-[466px] md:h-full lg:h-[466px]"
            />
            <div className="flex flex-col justify-center items-center p-5 pt-0 w-full h-full lg:h-[466px]">
              <p className="w-full text-[85px] text-[#B58B61] font-['Cormorant'] font-semiBold relative before:content-[''] before:absolute before:bottom-0 before:left-[50%] before:-translate-x-1/2 before:w-[170px] before:h-[2px] before:bg-[#B58B61] mb-5">
                {item.id + 1}
              </p>
              <p className="text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] font-light capitalize">
                {item.fact}
              </p>
            </div>
          </>
        ))}
      </div>
    </div>
  );
};
export default Facts;
