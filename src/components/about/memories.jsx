import Title from "../common/title";
import { randomWorks } from "../common/randomWorks";
import { TessaData } from "../../data/tessaData";
import MoveTo from "../common/moveTo";


const Memories = () => {
  const Items = randomWorks(TessaData.works, 2);
  return (
    <div className="my-35">
      <div className="px-10 lg:px-20 md:w-[50%]">
        <Title
          titleOne={`crafting memories`}
          titleTwo={`your story, my lens`}
          lineStatus={`capitalize`}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 bg-[#F5F5F5]">
        <div className="p-10 lg:p-20 pr-0">
          <p className="text-[28px] text-[#000000] font-['Cormorant_Garamond'] font-light capitalize w-[90%]">
            Your wedding day is a once-in-a-lifetime event, and choosing the
            right photographer is essential to preserving its magic for years to
            come. I would be honored to be a part of your special day.
          </p>
        </div>
        <div className="lg:pr-20">
          <div className="grid grid-cols-2 relative w-full h-full">
            <img
              src={Items[0].imgs[0]}
              alt={Items[0].name}
              className="md:absolute bottom-0 left-0 md:w-[50%] h-[482px]"
            />
            <img
              src={Items[1].imgs[0]}
              alt={Items[1].name}
              className="md:absolute top-0 right-0 md:w-[50%] h-[482px]"
            />
          </div>
        </div>
      </div>
      <div className="px-10 lg:px-20 mt-10">
        <MoveTo root={`/contact`} name={`book now`} />
      </div>
    </div>
  );
};
export default Memories;
