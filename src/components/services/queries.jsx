import Title from "../common/title";

const Queries = () => {
  const queries = [
    "WHAT IS YOUR PHOTOGRAPHY STYLE?",
    "HOW FAR IN ADVANCE CAN SHOULD WE BOOK YOUR SERVICES?",
    "CAN WE CUSTOMIZE A PHOTOGRAPHY PACKAGE TO FIT YOUR NEEDS?",
    "HOW SOON AFTER THE EVENT WILL I RECEIVE YOUR PHOTOS?",
  ];
  return (
    <div className="flex flex-col items-center text-center">
      <Title
        titleOne={`FAQ`}
        titleTwo={`any queries? `}
        lineStatus={`capitalize`}
      />
      <div className="w-[90%] lg:w-[70%]">
        <ul className="list-none text-left">
          {queries.map((query, index) => (
            <li key={index} className="flex gap-5 items-center mb-5">
              <div className="relative w-7 h-7 flex-shrink-0">
                <div className="absolute top-2/3 left-0 w-full h-[1px] bg-[#B58B61] -translate-y-1/2"></div>
                <div className="absolute left-1/2 top-0 h-full w-[1px] bg-[#B58B61] -translate-x-1/2"></div>
              </div>
              <p className="text-[28px] text-[#2D2D2D] font-['Cormorant_Garamond'] font-light uppercase border-b-1 border-[#D2D2D2] w-full">
                {query}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default Queries;
