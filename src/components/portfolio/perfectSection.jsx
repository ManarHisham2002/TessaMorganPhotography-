import { Link } from "react-router-dom";
import MoveTo from "../common/moveTo";

const PerfectSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-[#F5F5F5] my-50">
      <div className="px-10 lg:px-20 mt-5">
        <p className="text-[#BBA085] text-[28px] font-['Raleway'] font-medium uppercase">
          you're perfect
        </p>
        <p className="text-[#6C6C6C] text-[64px] font-['Corinthia'] capitalize pl-5">
          stay beautfiul
        </p>
        <p className="text-[#4F4F4F] text-[28px] font-['Cormorant_Garamond'] font-light capitalize">
          At Tessa Morgan Wedding Photography, we believe every love story
          deserves to be told with honesty, elegance, and timeless beauty. Our
          approach focuses on capturing genuine emotions, soft details, and the
          quiet moments that make your day truly unforgettable. From the first
          glance to the final dance, we are here to preserve your memories in a
          way that feels natural, refined, and uniquely yours.
        </p>
        <div className="my-10">
          <MoveTo root={`/contact`} style={`w-[60%]`} name={`enquire now`} />
        </div>
      </div>
      <div className="pr-0 md:pr-10 lg:pr-20 relative">
        <img
          src="/assets/images/perfectSection.png"
          alt="perfect section img"
          className="relative md:absolute md:top-1/2 md:-translate-y-1/2 lg:w-[675px] md:h-[1050px] lg:h-[97vh]"
        />
      </div>
    </div>
  );
};
export default PerfectSection;
