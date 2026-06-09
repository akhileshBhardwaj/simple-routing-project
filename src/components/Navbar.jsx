import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [menuToggle, setMenuToggle] = useState(false);

  return (
    <nav className="flex items-center justify-between h-15  lg:px-4 px-3 bg-gray-900 text-white ">
      <div>
        <a href="#" className="text-2xl font-bold text-yellow-400 ">
          Tour <span className="text-emerald-500">&</span> Travel
        </a>
      </div>

      <div className="hidden lg:block ">
        <ul className="flex gap-x-4  lg:gap-x-6">
          <li>
            <NavLink to="/" className={({isActive})=> (isActive? "text-emerald-500": "" ) }>Home</NavLink>
          </li>
          <li>
            <NavLink to="/blog" className={({isActive})=> (isActive? "text-emerald-500": "" ) }>Blog</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({isActive})=> (isActive? "text-emerald-500": "" ) } >Contact</NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({isActive})=> (isActive? "text-emerald-500": "" ) }>About</NavLink>
          </li>
        </ul>
      </div>

      <div className=" hidden lg:block">
        <button className="py-[6px] px-4 border border-emerald-500 text-emerald-500 rounded">Contact us</button>
      </div>

      <div className=" lg:hidden">
        <button
          onClick={() => setMenuToggle(!menuToggle)}
          className="py-2 px-4 border rounded"
        >
          <FiMenu />
        </button>
      </div>

      {/* Mobile menu */}

      {menuToggle && (
        <div
          className={`fixed inset-0 z-10 bg-gray-900 text-white p-3 lg:hidden  transition-all duration-500 ease-in-out ${
            menuToggle
              ? "translate-x-0 opacity-100"
              : "-translate-x-full opacity-0"
          } `}
        >
          <div className="flex items-center justify-between  ">
            <div>
              <a href="#" className="text-2xl font-bold text-yellow-400 ">
                Tour <span className="text-emerald-500">&</span> Travel
              </a>
            </div>

            <div className="  lg:hidden">
              <button
                onClick={() => setMenuToggle(false)}
                className="py-2 px-4 border rounded"
              >
                <RxCross2 />
              </button>
            </div>
          </div>

          <div className="lg:hidden ">
            <ul className="flex flex-col mt-5 gap-y-5 gap-x-4 ">
              <li>
                <NavLink to="/" onClick={() => setMenuToggle(false)} >Home</NavLink>
              </li>
              <li>
                <NavLink to="/blog" onClick={() => setMenuToggle(false)}>Blog</NavLink>
              </li>
              <li>
                <NavLink to="/contact" onClick={() => setMenuToggle(false)}>Contact</NavLink>
              </li>
              <li>
                <NavLink to="/about" onClick={() => setMenuToggle(false)}>About</NavLink>
              </li>
              <li>
                <button className="py-[6px] w-full md:w-fit px-4 border rounded">
                  Contact us
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
