const Hero = () => {
  return (
    <div className="bg-[url(/assets/images/Master-Mobile.png)] md:bg-[url(/assets/images/Master.png)] bg-no-repeat bg-cover h-screen">
      <div className="h-full flex flex-col justify-end md:justify-center items-center text-center pb-40 md:pb-0">
        <p className="font-['Ephesis'] text-[#BBA085] text-[28px] md:text-[42px] lg:text-[62px] capitalize tracking-wide">
          Your Dream Wedding Awaits
        </p>
        <p className="font-['Cormorant_Garamond'] text-[32px] md:text-[60px] lg:text-[80px] text-[#FFFFFF] capitalize font-semibold">
          Artistic Wedding Photography
        </p>
      </div>
    </div>
  );
};
export default Hero;
