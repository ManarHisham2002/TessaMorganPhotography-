import { TessaData } from "../../data/tessaData";
import Title from "../common/title";
import TouchLink from "../common/touchLink";

const Packages = () => {
  return (
    <div className="flex flex-col items-center text-center my-20">
      <Title
        titleOne={`services`}
        titleTwo={`photography packages`}
        lineStatus={`uppercase`}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-[365px_365px_365px] gap-10 md:gap-5 px-5">
        {TessaData.packages.map((pack, index) => (
          <div
            key={index}
            className={`relative flex flex-col items-center h-full after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[35%] after:w-[1px] after:bg-[#B58B61]`}
          >
            <img src={pack.img} alt={pack.title} className="w-full" />
            <div className="flex flex-col justify-between h-full">
              <p className="font-['Ephesis'] text-[50px] lg:text-[60px] text-[#555555] capitalize">
                {pack.title}
              </p>
              <ul className="list-none text-left pl-10">
                {pack.details.map((item, index) => (
                  <li
                    key={index}
                    className="text-[20px] lg:text-[24px] text-[#2D2D2D] font-['Cormorant_Garamond'] font-light capitalize mb-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-[20px] lg:text-[24px] text-[#BBA085] font-['Raleway'] font-medium uppercase">
                per session
              </p>
              <p className="text-[64px] text-[#4F4F4F] font-['Cormorant_Garamond'] uppercase">
                ${pack.price}
              </p>
            </div>
            {index === 2 && (
              <div className="block md:block absolute right-0 top-[10%] h-[65%] md:h-[55%] w-[1px] bg-[#B58B61]"></div>
            )}
            {index !== 2 && (
              <div className="block md:hidden absolute right-0 top-[10%] h-[65%] w-[1px] bg-[#B58B61]"></div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-15">
        <TouchLink />
      </div>
    </div>
  );
};
export default Packages;
