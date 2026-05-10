import { Link } from "react-router-dom";
import { TessaData } from "../../data/tessaData";
import Title from "../common/title";

const Stories = () => {
  return (
    <div className="flex flex-col items-center text-center md:px-10 lg:px-30 gap-3 my-15">
      <Title
        titleOne={`blog`}
        titleTwo={`latest stories`}
        lineStatus={`uppercase`}
      />
      <p className="font-light text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize w-[90%] lg:w-[80%] mb-10">
        Every wedding tells a unique story, filled with moments that deserve to
        be remembered forever. Through this blog, I share selected highlights
        from real wedding days captured with care, emotion, and attention to
        detail. From quiet morning preparations to joyful celebrations and
        candid in-between moments, each story reflects the genuine connection
        between couples and their loved ones. My goal is to preserve not just
        how the day looked, but how it truly felt timeless, emotional, and
        beautifully authentic.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 w-[90%] justify-between gap-10">
        {TessaData.stories.map((story) => (
          <Link to={`/blog/${story.id}`} key={story.id}>
            <img
              src={story.imgs[0]}
              alt={story.title}
              className="w-full h-[306px] lg::h-[386px] hover:scale-106 mb-4"
            />
            <p className="text-[48px] md:text-[38px] lg:text-[48px] text-[#5B5B5B] font-['Cormorant_Garamond'] uppercase text-left">
              {story.title}
            </p>
            <div className="flex items-center gap-2">
              <span className="font-light text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize">
                date:
              </span>
              <p className="text-[24px] md:text-[22px] lg:text-[24px] text-[#BBA085] font-['Dancing_Script'] capitalize">
                {story.date}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-light text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize">
                category:
              </span>
              <p className="text-[24px] md:text-[22px] lg:text-[24px] text-[#BBA085] font-['Dancing_Script'] capitalize">
                {story.category}
              </p>
            </div>
            <p className="font-light text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize text-left mt-2">
              {story.posts[0]}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Stories;
