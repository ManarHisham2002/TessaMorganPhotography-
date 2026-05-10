import MasterImg from "../components/common/masterImg";
import MoveTo from "../components/common/moveTo";

const NotFound = () => {
  return (
    <>
      <MasterImg />
      <div className="flex flex-col justify-center items-center text-center gap-10 my-20">
        <p className="font-medium text-[28px] text-[#BBA085] font-['Raleway'] uppercase tracking-wide w-full">
          error
        </p>
        <p
          className={`text-[48px] text-[#2D2D2D] font-['Cormorant_Garamond'] uppercase font-light w-[90%] md:w-[80%] lg:w-[70%]`}
        >
          sory, the page you are looking for doesn't exists.
        </p>
        <MoveTo
          root={`/`}
          style={`px-10`}
          name={`home`}
        />
      </div>
    </>
  );
};
export default NotFound;
