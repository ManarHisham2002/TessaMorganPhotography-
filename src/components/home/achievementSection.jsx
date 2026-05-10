import { TessaData } from "../../data/tessaData";

const AchievementSection = () => {
  return (
    <div className="py-15 flex flex-col justify-center items-center text-center">
      <p className="font-['Cormorant_Garamond'] text-[40px] text-[#000000] mb-5 uppercase w-[90%] md:w-[80%] lg:w-[40%]">
        Helping couples achieve their wedding dreams
      </p>
      <div className="w-[90%] grid grid-cols-none md:grid-cols-2 lg:grid-cols-4 justify-center items-center text-center">
        {TessaData.achievements.map((item, index) => (
          <div key={index} className="mb-5">
            <p className="font-['Playfair_Display'] text-[128px] text-[#BBA085]">
              {item.rang}
            </p>
            <p className="font-['Ephesis'] text-[40px] text-[#535353] capitalize">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default AchievementSection;
