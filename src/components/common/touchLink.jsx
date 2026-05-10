import { Link } from "react-router-dom";

const TouchLink = () => {
  return (
    <Link
      to={`/contact`}
      className={`border-[#BBA085] border-2 text-[#454545] text-[24px]  font-['Cormorant_Garamond'] py-3 px-5 uppercase`}
    >
      get in touch
    </Link>
  );
};
export default TouchLink;
