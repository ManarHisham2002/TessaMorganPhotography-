import Button from "../common/button";
import Input from "../common/input";
import Textarea from "../common/textarea";
import Title from "../common/title";
const FormContact = () => {
  return (
    <div className="text-center my-15">
      <Title
        titleOne={`contact`}
        titleTwo={`get in touch`}
        lineStatus={`uppercase`}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 bg-[#F8F8F8] w-full">
        <div className="flex flex-col justify-evenly text-left p-10 lg:p-20 gap-7">
          {["your name", "contact number", "event type", "event date"].map(
            (item, index) => (
              <Input
                label={item}
                type={"text"}
                style={"bg-[#FFFFFF] shadow px-5"}
                key={index}
              />
            ),
          )}
          <Textarea
            label={"tell me about event plan"}
            row={4}
            style={"bg-[#FFFFFF] shadow px-5"}
          />
          <Button name={`submit`} />
        </div>
        <div className="flex justify-end">
          <img
            src="/assets/images/contact/get-in-touch-img.png"
            alt="form get in touch img"
            className="h-full"
          />
        </div>
      </div>
    </div>
  );
};
export default FormContact;
