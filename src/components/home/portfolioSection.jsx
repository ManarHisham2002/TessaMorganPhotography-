import Title from "../common/title";
import { randomWorks } from "../common/randomWorks";
import { TessaData } from "../../data/tessaData";
import MoveTo from "../common/moveTo";


const PortfolioSection = () => {
  const photoShoot = randomWorks(TessaData.works, 1)[0];
  return (
    <div className="text-center my-20">
      <Title
        titleOne={`portfolio`}
        titleTwo={`featured story`}
        lineStatus={`capitalize`}
      />
      <div className="grid grid-cols-1 md:grid-cols-[45%_55%] items-end w-full">
        <div className="bg-[#F8F8F8] h-fit pl-5 md:pl-10 lg:pl-20 p-5 text-left">
          <p className="text-[110px] text-[#B58B61] font-['Cormorant'] font-semiBold h-[150px] mt-[-40px]">
            {photoShoot.id < 10 ? `0${photoShoot.id}` : photoShoot.id}
          </p>
          <p className="text-[46px] text-[#555555] font-['Ephesis'] capitalize">
            {photoShoot.name}
          </p>
          <p className="text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] font-light">
            {photoShoot.info}
          </p>
        </div>
        <div className="grid grid-cols-2 justify-between gap-5 md:pr-10">
          {photoShoot.imgs.slice(0, 2).map((img, index) => (
            <img
              key={index}
              src={img}
              alt={photoShoot.name}
              className="w-full h-[30vh] md:h-[500px] lg:h-[65vh]"
            />
          ))}
        </div>
      </div>
      <div className="flex justify-center md:justify-end items-end w-full pt-6 md:pr-10">
        <MoveTo root={`/portfolio/${photoShoot.id}`} name={`view gallary`} />
      </div>
    </div>
  );
};
export default PortfolioSection;
