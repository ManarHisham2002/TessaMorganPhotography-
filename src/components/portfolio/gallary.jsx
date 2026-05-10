import Title from "../common/title";
import { TessaData } from "../../data/tessaData";

const Gallary = ({ photoShoot }) => {
  const layoutGallary = [
    { type: "full", index: 1 },
    { type: "text" },
    { type: "row", indexes: [2, 3], reverse: false },
    { type: "row", indexes: [4, 5], reverse: true },
    { type: "full", index: 6 },
  ];
  return (
    <div className="flex flex-col items-center text-center gap-7 md:px-10 lg:px-30 my-20">
      <Title
        titleOne={`gallary`}
        titleTwo={photoShoot.name}
        lineStatus={`uppercase`}
      />
      <div className="flex flex-col md:flex-row justify-center items-center gap-7 lg:gap-20">
        <div className="flex items-center gap-2">
          <span className="font-light text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize">
            date:
          </span>
          <p className="text-[24px] text-[#BBA085] font-['Dancing_Script'] capitalize">
            {photoShoot.date}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-light text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize">
            category:
          </span>
          <p className="text-[24px] text-[#BBA085] font-['Dancing_Script'] capitalize">
            {photoShoot.category}
          </p>
        </div>
      </div>
      <div className="w-[100%] lg:w-[90%] flex flex-col justify-center gap-10">
        {layoutGallary.map((item, i) => {
          if (item.type === "full") {
            return (
              <img
                key={i}
                src={photoShoot.imgs[item.index]}
                alt={photoShoot.name}
                className="w-full h-[40vh] md:h-screen lg:h-[567px]"
              />
            );
          }

          if (item.type === "text") {
            return (
              <div key={i} className="flex justify-center">
                <p className="text-[22px] text-[#000000] font-['Cormorant_Garamond'] capitalize w-[90%] lg:w-[70%]">
                  {photoShoot.info}
                </p>
              </div>
            );
          }

          if (item.type === "row") {
            return (
              <div
                key={i}
                className={`grid gap-5 md:gap-10 lg:gap-0 justify-between ${
                  item.reverse
                    ? "grid-cols-[1fr_2fr] lg:grid-cols-[614px_438px]"
                    : "grid-cols-[2fr_1fr] lg:grid-cols-[438px_614px]"
                }`}
              >
                <img
                  src={photoShoot.imgs[item.indexes[0]]}
                  alt={photoShoot.name}
                  className="w-full h-[45vh] md:h-screen lg:h-[567px]"
                />
                <img
                  src={photoShoot.imgs[item.indexes[1]]}
                  alt={photoShoot.name}
                  className="w-full h-[45vh] md:h-screen lg:h-[567px]"
                />
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};
export default Gallary;
