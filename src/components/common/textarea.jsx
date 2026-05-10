const Textarea = ({ label, row, placeholder, style }) => {
  return (
    <div>
      <p className="text-[#494949] text-[24px] lg:text-[28px] font-['Cormorant_Garamond'] font-light capitalize">
        {label}
      </p>
      <textarea
        rows={row}
        type="text"
        className={`text-[#2D2D2D] text-[24px] lg:text-[28px] font-['Cormorant_Garamond'] font-light ${style} w-full focus:outline-none capitalize`}
        placeholder={placeholder}
      />
    </div>
  );
};
export default Textarea;
