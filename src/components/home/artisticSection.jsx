const ArtisticSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] relative bg-[#F5F5F5]">
      <div className="h-full">
        <img
          src="/assets/images/home/artistic.png"
          alt="artistic img"
          className="w-full h-[80vh] md:h-full lg:h-[95vh] object-cover"
        />
      </div>
      <div className="absolute top-[7%] right-[2%] left-[2%] md:left-0 md:right-[30%] md:translate-x-1/3 lg:translate-x-[200%] bg-[#FFFFFF]/90 md:w-[600px] lg:w-[450px] p-4">
        <div className="border border-[#B58B61] flex flex-col items-center text-center p-10">
          <img
            src="/assets/icons/artistic-icon.png"
            alt="Creative, Passionate, Artistic icon"
            className="mb-4"
          />
          <p className="text-[#686868] font-['Ephesis'] text-[43px] md:text-[40px] lg:text-[50px] capitalize mb-4">
            Creative, Passionate, Artistic
          </p>
          <p className="text-[#414141] font-['Cormorant_Garamond'] text-[24px] md:text-[20px] lg:text-[28px] font-light">
            to capturing the beauty of your most meaningful moments. We turn
            your wedding day into a story you can relive forever.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArtisticSection;