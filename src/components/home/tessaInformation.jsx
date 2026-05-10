import { TessaData } from "../../data/tessaData";
import MoveTo from "../common/moveTo";

const TessaInformation = () => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 text-center gap-10 md:gap-0">
        <div>
          <img
            src={TessaData.imgs[1]}
            alt="tessa morgan img"
            className="w-full h-full"
          />
        </div>
        <div className="flex flex-col items-center gap-7 px-15 pt-7">
          <img src="/assets/icons/paragraph-icon.png" alt="paragraph icon" />
          <p className="font-['Cormorant_Garamond'] text-[38px] lg:text-[48px] text-[#4A4A4A]">
            Hello, My Name is Tessa
          </p>
          {TessaData.information.slice(0, 2).map((item, index) => (
            <p
              key={index}
              className="font-['Cormorant_Garamond'] font-light text-[28px] text-[#2D2D2D] capitalize"
            >
              {item}
            </p>
          ))}
          <img
            src="/assets/icons/bottom-paragraph-icon.png"
            alt="under paragraph icon"
          />
          <p className="font-['Ephesis'] text-[60px] text-[#545454]">Tessa.M</p>
          <MoveTo root={`/about`} name={`learn more`} />
        </div>
      </div>
    </>
  );
};
export default TessaInformation;
