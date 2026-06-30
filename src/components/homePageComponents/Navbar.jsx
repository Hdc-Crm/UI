/** @format */
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "@/context/AuthContext";

const Navbar = () => {
<<<<<<< HEAD
  return (
    <header className=" fixed top-0 left-0 w-full bg-white shadow-md flex items-center justify-between py-2 px-10 z-50">
      <div className="flex items-center gap-4">
        <img src="\logo.jpeg" alt="Logo" className="h-10 w-10" />
        <h1 className="text-2xl font-bold ">CRM</h1>
      </div>

      <div className=" flex justify-between items-center flex-wrap gap-8">
        <nav className="flex items-center gap-8 [&>a]:hover:underline font-medium text-gray-800">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="outline" className="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">Login</Button>
          </Link>
          {/* <Link to="/signup">
            <Button>Sign Up</Button>
          </Link> */}
=======
  const { isAuthenticated, user } = useContext(AuthContext);
  const [active, setActive] = useState("");
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full bg-white shadow-md flex items-center justify-between py-3 px-10 z-50">
        
        {/* Logo */}
        <div className="flex items-center gap-4">
          <img src="/logo.jpeg" alt="Logo" className="h-10 w-10" />
          <h1 className="text-2xl font-bold">CRM</h1>
>>>>>>> 3bbe0e069bc4c24ec5aa164fc094083c31c3ca1c
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          
          {/* Contact Button */}
          <button
            onClick={() => {
              setActive("contact");
              setShowContact(true);
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300
              ${
                active === "contact"
                  ? "text-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                  : "text-gray-700 hover:text-blue-600 hover:shadow-[0_0_8px_rgba(59,130,246,0.6)]"
              }`}
          >
            Contact
          </button>

          {/* Auth Section */}
          {isAuthenticated && (
            <>
              <span className="text-gray-700 font-medium">
                Welcome, {user?.name}
              </span>
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Dashboard
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Contact Popup */}
      {showContact && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center w-80">
            <h2 className="text-xl font-bold mb-3">Contact Us</h2>
            
            <p className="text-lg mb-4">📞 9801237892</p>

            <a
              href="tel:9801237892"
              className="block mb-3 text-blue-600 font-medium hover:underline"
            >
              Call Now
            </a>

            <button
              onClick={() => setShowContact(false)}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;