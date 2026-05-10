import Input from "../common/input";
import Textarea from "../common/textarea";
import Button from "../common/button";

const ContactSection = () => {
  return (
    <div className="flex justify-center items-center my-20 h-full lg:h-[97vh]">
      <div className="bg-[#F8F8F8] grid grid-cols-1 md:grid-cols-2 w-[100%] md:w-[90%] lg:w-[80%] gap-7 md:gap-0">
        <div className="flex flex-col gap-10 p-10 lg:p-20">
          <div>
            <p className="text-[#BBA085] text-[24px] lg:text-[28px] font-['Raleway'] font-medium uppercase">
              contact
            </p>
            <p className="text-[#5B5B5B] text-[44px] md:text-[54px] lg:text-[64px] font-['Cormorant_Garamond'] capitalize">
              get in touch
            </p>
          </div>
          <div className="flex flex-col gap-7">
            <Input
              type={"text"}
              placeholder={"name"}
              style={"border-b-2 border-[#C6C6C6] placeholder:uppercase"}
            />
            <Input
              type={"email"}
              placeholder={"email"}
              style={"border-b-2 border-[#C6C6C6] placeholder:uppercase"}
            />
            <Textarea
              row={3}
              placeholder={"messege"}
              style={"border-b-2 border-[#C6C6C6] placeholder:uppercase"}
            />
            <Button name={`send`} />
          </div>
        </div>
        <div className="w-full h-full lg:h-[95vh]">
          <img
            src="/assets/images/home/contact.png"
            alt="contact form img"
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};
export default ContactSection;
