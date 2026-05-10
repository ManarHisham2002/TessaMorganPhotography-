import { Link } from "react-router-dom";
import { randomWorks } from "../common/randomWorks";
import { TessaData } from "../../data/tessaData";

const RelatedWorks = () => {
  return (
    <div className="flex flex-col items-center md:px-10 lg:px-30 gap-3 mt-10 mb-15">
      <img
        src="/assets/icons/more-works-icon.png"
        alt="more works icon"
      />
      <p className="text-[48px] text-[#5B5B5B] font-['Cormorant_Garamond'] capitalize">
        more works
      </p>
      <div className="w-[100%] lg:w-[90%] grid grid-cols-2 lg:grid-cols-4 gap-5">
        {randomWorks(TessaData.works, 4).map((work) => (
          <Link to={`/portfolio/${work.id}`} key={work.id}>
            <img
              src={work.imgs[0]}
              alt={work.name}
              className="w-full h-[297px] hover:scale-105 hover:shadow-2xl"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default RelatedWorks;
