import Title from "../common/title";
import { TessaData } from "../../data/tessaData";
import MoveTo from "../common/moveTo";
const ServiceSection = () => {
  return (
    <div className="flex flex-col justify-center items-center text-center my-20">
      <Title
        titleOne={`services`}
        titleTwo={`what i offer`}
        lineStatus={`capitalize`}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 w-[85%] md:w-[95%] lg:w-[85%] justify-center items-center gap-10 lg:gap-20">
        {TessaData.packages.map((service) => (
          <div
            key={service.title}
            className="bg-[#F8F8F8] flex flex-col justify-center items-center p-10"
          >
            <img src={service.icon} alt={service.title} />
            <p className="font-['Ephesis'] text-[50px] lg:text-[60px] text-[#585858] capitalize">
              {service.title}
            </p>
            <p className="text-[#5B5B5B] text-[20px] lg:text-[24px] font-['Cormorant_Garamond'] capitalize">
              per session
            </p>
            <p className="text-[#5B5B5B] text-[37px] lg:text-[50px] font-['Cormorant_Garamond'] font-light tracking-wide mb-3">
              $ {service.price}
            </p>
            <MoveTo root={`/services`} name={`more details`} />
          </div>
        ))}
      </div>
    </div>
  );
};
export default ServiceSection;
