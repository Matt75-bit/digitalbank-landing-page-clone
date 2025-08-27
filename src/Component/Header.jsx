import { Link } from "react-router-dom";
import logo from '../assets/logo-dark.png'
import { useState } from "react";
import hamburgerIcon from "../assets/icon-hamburger.png"; 
import closeIcon from "../assets/icon-close.png"; 

export default function Header() {

    const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  }
    
    return (

        <>
            <header className="justify-between w-full hidden md:flex h-20 py-4 item-center px-25 shadow shadow-sm">
                <section>
                    <img src={logo} alt="logo" />
                </section>
                <nav className=" text-gray-400 flex gap-3">
                    <Link to="/" className="hover:border-b-2 border-green-500 px-5">Home</Link>
                    <Link to="/About" className="hover:border-b-2 border-green-500 px-5">About</Link>
                    <Link to="/Contact" className="hover:border-b-2 border-green-500 px-5">Contact</Link>
                    <Link to="/Blog" className="hover:border-b-2 border-green-500 px-5">Blog</Link>
                    <Link to="/Career" className="hover:border-b-2 border-green-500 px-5">Career</Link>
                </nav>
                <button className="bg-gradient-to-t from-cyan-400 to-green-500 px-6  font-bold text-white rounded-full hover:cursor-pointer">Request Invite</button>
            </header>

            <header className="flex md:hidden lg:hidden bg-white shadow-lg top-16 left-0 w-full px-6 py-4">

            {/* Hamburger / Close Icon */}
        <button
          className="md:hidden"
          onClick={toggleMenu}
        >
          <img
            src={isOpen ? closeIcon : hamburgerIcon}
            alt="menu"
            className="w-8 h-8"
          />
        </button>

                {/* Mobile Menu */}
      {isOpen && (
        
          <section className="flex flex-col gap-4 text-gray-700 font-medium">
            <Link to="/" className="hover:text-blue-500"> Home</Link>
            <Link to="/About" className="hover:text-blue-500"> About</Link>
             <Link to="/Contact" className="hover:text-blue-500"> Contact</Link>
             <Link to="/Blog" className="hover:text-blue-500"> Blog</Link>
             <Link to="/Career" className="hover:text-blue-500"> Career</Link>

          </section>
   
      )}
            </header>
        </>

    )
    
}