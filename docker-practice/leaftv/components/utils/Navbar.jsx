"use client";
import React, { useEffect, useState } from "react";
import {
  BookMarkedIcon,
  Cat,
  Clapperboard,
  Menu,
  Search,
  Tv,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const route = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const NavItems = [
    {
      id: 1,
      name: "Movies",
      icon: <Clapperboard size={19} />,
      href: "/movie",
    },
    {
      id: 2,
      name: "Shows",
      icon: <Tv size={19} />,
      href: "/tv",
    },
    {
      id: 3,
      name: "Anime",
      icon: <Cat size={19} />,
      href: "/anime",
    },
    {
      id: 4,
      name: "Documentary",
      icon: <BookMarkedIcon size={19} />,
      href: "/documentary",
    },
    // {
    //   id: 5,
    //   // name: "Search",
    //   icon: <Search size={19} />,
    //   href: "/search",
    // },
  ];

  return (
    <header
      className={`   fixed py-3 top-0 left-0 z-50 w-full px-3 transition-all duration-300
    ${
      scrolled
        ? "bg-backgroundColor/90 backdrop-blur border-b border-borderColor"
        : "bg-transparent border-b border-transparent"
    }
 `}
    >
      <div className="xxl md:px-6 flex justify-between items-center  w-full">
        {/* Logo   */}
        <div className="flex text-heroColor  flex-1 items-center gap-3">
          <Link
            href={"/"}
            className="flex items-center gap-2 md:text-3xl text-2xl   cursor-pointer font-bold uppercase"
          >
            LeafTV
          </Link>
          {/* <Link
            href={"/search"}
            className="flex-1 cursor-pointer text-neutral-600 border border-borderColor/50 ml-4 max-w-lg bg-neutral-700/20 items-center  gap-2  px-3   w-full h-10 lg:flex hidden "
          >
            <span>
              <Search className="text-neutral-600" />
            </span>
            Search here...
          </Link> */}
        </div>

        <div className=" ml-4 lg:flex hidden">
          <ul className="flex items-center ">
            {NavItems.map((item) => (
              <Link
                href={item.href}
                onClick={(e) => {
                  if (item.href === route) {
                    e.preventDefault();
                  }
                }}
                className={`flex ${item.href === route && "text-heroColor font-bold"} items-center hover:text-heroColor gap-2 font-medium cursor-pointer  animate rounded px-4 py-2  ml-2`}
                key={item.id}
              >
                <span>{item.icon}</span>

                {item.name && item.name}
              </Link>
            ))}
            <Link
              href={"/search"}
              className="hover:bg-heroColor px-3 rounded py-2 "
            >
              <Search />
            </Link>
            <div>
              <img
                className="size-10 rounded ml-4 cursor-pointer"
                src="https://api.dicebear.com/9.x/bottts-neutral/svg?mouth=bite,diagram,grill01&eyes=frame2&backgroundColor=ed0000"
                alt="profile"
              />
            </div>
          </ul>
        </div>

        {/* Mobile Menu  */}
        <div className="flex lg:hidden items-center gap-4">
          <Link href={"/search"} className="cursor-pointer lg:hidden ">
            <Search />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 cursor-pointer hover:opacity-90 animate border border-borderColor bg-backgroundColor"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden absolute right-4 top-full mt-2 w-48 bg-backgroundColor border border-borderColor shadow-xl rounded-md z-50">
          <ul className="flex flex-col space-y-1">
            {NavItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  if (item.href === route) {
                    e.preventDefault();
                  }
                  setOpen(false);
                }}
              >
                <li
                  className={`flex gap-3 items-center px-4 py-3 hover:bg-[#0e0e0e] cursor-pointer text-[18px] ${
                    item.href === route && "text-heroColor font-bold"
                  } font-semibold `}
                >
                  {item.icon}
                  {item.name}
                </li>
              </Link>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
