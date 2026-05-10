import { useParams } from "react-router-dom";
import { TessaData } from "../../data/tessaData";
import Title from "../common/title";

const Story = () => {
  const { id } = useParams();
  const storyDetail = TessaData.stories.find((p) => p.id === Number(id));
  return (
    <div className="flex flex-col items-center md:px-10 lg:px-30 my-15">
      <div className="w-[90%] lg:w-[80%] text-center">
        <Title
          titleOne={`blog`}
          titleTwo={storyDetail.title}
          lineStatus={`uppercase`}
        />
      </div>
      <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-20 mb-7">
        <div className="flex items-center gap-2">
          <span className="font-light text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize">
            date:
          </span>
          <p className="text-[24px] text-[#BBA085] font-['Dancing_Script'] capitalize">
            {storyDetail.date}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-light text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize">
            category:
          </span>
          <p className="text-[24px] text-[#BBA085] font-['Dancing_Script'] capitalize">
            {storyDetail.category}
          </p>
        </div>
      </div>
      <div className="w-[90%] lg:w-[80%] flex flex-col gap-5">
        <img
          src={storyDetail.imgs[0]}
          alt={storyDetail.title}
          className="w-full h-[304px] lg:h-[484px]"
        />
        {storyDetail.posts.slice(0, 2).map((post, index) => (
          <p
            key={index}
            className="font-light text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize w-[90%]"
          >
            {post}
          </p>
        ))}
        <div className="flex flex-col gap-5">
          <p className="font-light text-[128px] md:text-[126px] lg:text-[128px] text-[#BBA085] font-['Cormorant_Garamond'] capitalize">
            ،،
          </p>
          <p className="font-light text-[48px] md:text-[46px] lg:text-[48px] text-[#4F4F4F] font-['Cormorant_Garamond'] capitalize mt-[-70px]">
            A blog post related quotation
          </p>
          <p className="font-light text-[48px] md:text-[46px] lg:text-[48px] text-[#4F4F4F] font-['Cormorant_Garamond'] capitalize w-[90%]">
            {storyDetail.quote}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {storyDetail.imgs.slice(1).map((img, index) => (
              <img
                src={img}
                alt={storyDetail.title}
                className="w-full h-[324px]"
                key={index}
              />
            ))}
          </div>
          <p className="font-light text-[28px] md:text-[26px] lg:text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] capitalize w-[90%]">
            {storyDetail.posts[3]}
          </p>
        </div>
      </div>
    </div>
  );
};
export default Story;
