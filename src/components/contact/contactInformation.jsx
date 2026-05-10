import { MdOutlineMailOutline } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { MdPhoneAndroid } from "react-icons/md";

const ContactInformation = () => {
  const information = [
    {
      icon: <MdOutlineMailOutline size={50} className="text-[#B58B61]" />,
      name: "email",
      text: "contact@TessaMorgan.xyz",
    },
    {
      icon: <IoLocationOutline size={50} className="text-[#B58B61]" />,
      name: "address",
      text: "5396 North Reese Avenue, Fresno CA 93722",
    },
    {
      icon: <MdPhoneAndroid size={50} className="text-[#B58B61]" />,
      name: "contact",
      text: "+1 901 247 5467",
    },
  ];
  return (
    <div className="my-20 bg-[url(/assets/images/contact/contact-information.png)] bg-no-repeat bg-cover h-full lg:h-[90vh] px-10 lg:px-20 flex justify-end">
      <div className="bg-[#FFFFFF]/90 flex flex-col justify-evenly item-center gap-7 lg:gap-0 py-7 lg:py-7">
        {information.map((info, index) => (
          <div
            className="flex flex-col justify-center items-center text-center"
            key={index}
          >
            {info.icon}
            <p className="text-[#2D2D2D] text-[24px] lg:text-[28px] font-['Cormorant_Garamond'] font-light uppercase">
              {info.name}
            </p>
            <p className="text-[#000000] text-[24px] lg:text-[28px] font-['Cormorant_Garamond'] font-light capitalize w-[90%] lg:w-[70%]">
              {info.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ContactInformation;
