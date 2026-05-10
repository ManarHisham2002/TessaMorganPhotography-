const Button = ({name}) => {
    return (
      <button className="bg-[#E9E1D9] text-[#484848] text-[24px] font-['Cormorant_Garamond'] font-light py-1 px-5 capitalize md:w-[47%] lg:w-[27%]">
        {name}
      </button>
    );
}
export default Button;