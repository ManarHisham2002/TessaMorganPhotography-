import { NavLink } from "react-router-dom";
const NavLinks = () => {
  const links = [
    {
      root: "/",
      name: "home",
    },
    {
      root: "/about",
      name: "about",
    },
    {
      root: "/services",
      name: "services",
    },
    {
      root: "/",
      name: (
        <img
          src="/assets/icons/Logo-Website.png"
          alt="tessa morgan photocraphy"
          className="w-55"
        />
      ),
    },
    {
      root: "/portfolio",
      name: "portfolio",
    },
    {
      root: "/blog",
      name: "blog",
    },
    {
      root: "/contact",
      name: "contact",
    },
  ];
  return (
    <ul className="list-none flex flex-col md:flex-row justify-between items-center gap-3 font-['Playfair_Display_SC',serif] text-[#353535] text-[20px] uppercase tracking-wide w-full">
      {links.map((link, index) => {
        return (
          <NavLink
            key={index}
            to={link.root}
            className={({ isActive }) =>
              isActive ? "text-[#B58B61]" : "hover:text-[#B58B61] transition"
            }
          >
            {link.name}
          </NavLink>
        );
      })}
    </ul>
  );
};
export default NavLinks;
