import React, { useState, useEffect } from "react";
import { NavbarMenu } from "../data/navigation";
import Logo from "../assets/images/logo-full.svg";
import { MdMenu } from "react-icons/md";
import ResponsiveMenu from "./ResponsiveMenu";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      setScrolled(scrollPosition > 20);

      if (scrollPosition > 100 && open) {
        setOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md shadow-md border-b border-gray-100 py-4"
            : "bg-transparent border-transparent"
        }`}
      >
        <div
          className={`container mx-auto max-w-7xl flex justify-between items-center px-6 md:px-12 transition-all duration-300 ${
            scrolled ? "py-3" : "py-6"
          }`}
        >
          <div className="flex items-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <img
                src={Logo}
                alt="Tecnosupri"
                className="h-6 md:h-8 w-auto object-contain"
              />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <ul className="flex items-center gap-8 text-gray-600">
              {NavbarMenu.map((item) => {
                return (
                  <li key={item.id}>
                    <a
                      href={item.link}
                      className="inline-block py-1 px-3 hover:text-primary font-semibold"
                    >
                      {item.title}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href="#contato"
                  className="bg-primary text-white px-4 py-2 rounded-2xl font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 "
                >
                  Falar com Especialista
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile Menu */}
          <div
            className="lg:hidden  cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            <MdMenu className="text-4xl" />
          </div>
        </div>
      </nav>

      <ResponsiveMenu open={open} setOpen={setOpen} />
    </>
  );
};

export default Navbar;
