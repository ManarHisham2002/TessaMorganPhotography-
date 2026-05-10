const Title = ({titleOne, titleTwo, lineStatus}) => {
  return (
    <div>
      <p className="font-medium text-[28px] text-[#BBA085] font-['Raleway'] uppercase tracking-wide w-full">
        {titleOne}
      </p>
      <p
        className={`text-[44px] md:text-[54px] lg:text-[64px] text-[#5B5B5B] font-['Cormorant_Garamond'] ${lineStatus} mb-10 w-full`}
      >
        {titleTwo}
      </p>
    </div>
  );
};
export default Title;
