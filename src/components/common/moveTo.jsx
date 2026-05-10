import { Link } from "react-router-dom";

const MoveTo = ({root, name, style}) => {
    return (
      <Link
        to={root}
        className={`bg-[#E9E1D9] text-[#484848] text-[24px] font-['Cormorant_Garamond'] font-light py-2 px-5 capitalize ${style}`}
      >
        {name}
      </Link>
    );
}
export default MoveTo;
