import MoveTo from "../common/moveTo";

const QualityServices = () => {
  return (
    <>
      <div className="flex flex-col items-center my-15 md:my-50">
        <p className="text-[#555555] text-[44px] md:text-[54px] lg:text-[64px] font-['Ephesis'] capitalize md:ml-[15%] lg:ml-0">
          quality service
        </p>
        <div className="bg-[#F5F5F5] w-screen md:w-[702px] h-[430px] md:h-[482px] relative overflow-x-hidden md:overflow-x-visible">
          <img
            src="/assets/images/services/qualityServiceLeft.png"
            alt="quality service left img"
            className="absolute md:bottom-[10%] left-[-15%] md:left-[-10%] lg:left-[-20%] w-[208px] h-[430px] md:w-[308px] lg:w-[308px] md:h-[554px]"
          />
          <img
            src="/assets/images/services/qualityServiceBottom.png"
            alt="quality service bottom img"
            className="hidden md:block absolute top-[70%] left-0 md:left-[38%] lg:left-[30%] md:w-[480px] lg:w-[581px]"
          />
          <div className="absolute top-[5%] left-[38%] lg:left-[30%]">
            <p className="text-[#000000] text-[28px] font-['Cormorant_Garamond'] font-light capitalize w-full md:w-[506px] lg:w-[606px] mb-10">
              On your big day, you can count on me to turn fleeting moments into
              timeless treasures you will cherish for generations.
            </p>
            <MoveTo root={`/contact`} style={`w-[60%]`} name={`enquire now`} />
          </div>
        </div>
      </div>
    </>
  );
};
export default QualityServices;

