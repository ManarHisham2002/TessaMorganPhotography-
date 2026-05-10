import { TessaData } from "../../data/tessaData";
import Title from "../common/title";
const Process = () => {
  return (
    <div className="flex flex-col items-center text-center my-20">
      <Title
        titleOne={`process`}
        titleTwo={`what to expect`}
        lineStatus={`capitalize`}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 w-[95%] lg:w-[80%]">
        {TessaData.Process.map((item) => (
          <>
            <img
              src={item.img}
              alt={item.header}
              className="w-full h-[450px] md:h-full lg:h-[484px]"
            />
            {item.id === 4 ? (
              ""
            ) : (
              <div className="flex flex-col items-center p-5 pt-0 w-full h-[450px] md:h-full lg:h-[484px] mb-10 md:mb-0">
                <p className="w-full text-[85px] text-[#B58B61] font-['Cormorant'] font-semiBold relative before:content-[''] before:absolute before:bottom-0 before:left-[50%] before:-translate-x-1/2 before:w-[170px] before:h-[2px] before:bg-[#B58B61] mb-5">
                  {item.id + 1}
                </p>
                <p className="text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] font-light uppercase ">
                  {item.header}
                </p>
                <p className="text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] font-light capitalize">
                  {item.proce}
                </p>
              </div>
            )}
          </>
        ))}
      </div>
    </div>
  );
};
export default Process;
