import NavLinks from "../common/nav";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <div className="w-full py-5 px-10 lg:px-25 bg-[#F8F8F8] flex flex-col items-center text-center gap-10">
      <NavLinks />
      <p className="font-['Cormorant_Garamond'] font-light text-[28px] text-[#2D2D2D] w-[90%] md:w-[85%] lg:w-[70%]">
        Our wedding photography services are dedicated to documenting your
        special day with professionalism and artistic vision. We focus on every
        detail to ensure your memories are preserved in the most authentic and
        elegant way.
      </p>
      <div className="flex justify-center items-center gap-7 text-[#B58B61]">
        <FaFacebook size={30} />
        <FaTwitter size={30} />
        <FaYoutube size={30} />
        <AiFillInstagram size={30} />
      </div>
      <p className="font-['Cormorant_Garamond'] font-medium text-[20px] text-[#2D2D2D]">
        Copyright 2024 All Rights Reserved
      </p>
    </div>
  );
};
export default Footer;
