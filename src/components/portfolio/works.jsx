import { Link } from "react-router-dom";
import { TessaData } from "../../data/tessaData";
import Title from "../common/title";
import TouchLink from "../common/touchLink";

const Works = () => {
  return (
    <div className="flex flex-col items-center text-center my-20">
      <Title
        titleOne={`portfolio`}
        titleTwo={`highlighted works`}
        lineStatus={`uppercase`}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 w-[90%] lg:w-[80%] gap-7">
        {TessaData.works.map((item) => (
          <Link to={`/portfolio/${item.id}`} key={item.id}>
            <div className="bg-[#F5F5F5] pb-5 text-center mb-7 hover:shadow-2xl">
              <img
                src={item.imgs[0]}
                alt={item.name}
                className="w-full h-[260px] lg:h-[418px] mb-3"
              />
              <div>
                <p className="text-[#4B4B4B] text-[36px] font-['Dancing_Script'] capitalize">
                  {item.name}
                </p>
                <p className="text-[#BBA085] text-[28px] font-['Raleway'] font-medium uppercase">
                  {item.category}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-7">
        <TouchLink />
      </div>
    </div>
  );
};
export default Works;
