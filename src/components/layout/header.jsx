import NavLinks from "../common/nav";
const Header = ({className}) => {
  return (
    <div
      className={`py-5 px-10 lg:px-25 md:py-1 bg-[#F5F5F5]/80 ${className}`}
    >
      <NavLinks />
    </div>
  );
};
export default Header;
