import { Link } from "react-router-dom";
import { TessaData } from "../../data/tessaData";

const Carousel = () => {
  return (
    <div className="w-full overflow-x-auto scroll-smooth scrollbar-hide">
      <div className="flex gap-6 w-max px-5 py-10">
        {TessaData.works.map((item) => (
          <Link to={`/portfolio/${item.id}`} key={item.id}>
            <img
              className="w-[252px] h-[339px] lg:w-[302px] lg:h-[409px] object-cover flex-shrink-0 snap-start"
              src={item.imgs[0]}
              alt={item.name}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Carousel;
