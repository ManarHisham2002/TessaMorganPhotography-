import Title from "../common/title";
import { TessaData } from "../../data/tessaData";
import MoveTo from "../common/moveTo";

const MyStory = () => {
  return (
    <div className="text-center my-15">
      <Title
        titleOne={`about`}
        titleTwo={`my story`}
        lineStatus={`uppercase`}
      />
      <div className="grid grid-cols-1 md:grid-cols-[45%_55%] text-left gap-10 md:gap-0">
        <div>
          <img
            src={TessaData.imgs[1]}
            alt="tessa morgan img"
            className="w-full h-full"
          />
        </div>
        <div className="flex flex-col items-center gap-7 px-15">
          {TessaData.information.slice(2).map((data, index) => (
            <p
              key={index}
              className="font-['Cormorant_Garamond'] font-light text-[28px] text-[#2D2D2D] capitalize"
            >
              {data}
            </p>
          ))}
          <img
            src="/assets/icons/under-pargraph-tessa-about.png"
            alt="under paragraph icon"
          />
          <MoveTo
            root={`/portfolio`}
            name={`view portfolio`}
          />
        </div>
      </div>
    </div>
  );
};
export default MyStory;
