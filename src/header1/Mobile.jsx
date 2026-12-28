// Header.js
import { useState, useEffect } from "react";

import { Link } from "react-router-dom";

import Logo from "../assets/logo.png";

import UserInfo from "./UserInfo";
import Login from "./Login";

const Header = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("userNav");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
      }
    }
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full  shadow-md  items-center  p-2 bg-white">
      {/* Logo/Image */}
      <div className=" w-[80%] mx-auto flex items-center justify-between gap-3">
        {/* Login/Register */}

        <Link to='/'>
          <div className="flex">
            <img src={Logo} alt="Tân Sơn Nhất Travel" className="h-[100px] w-[130px] object-contain" />
          </div>
        </Link>
        <div className="text-center">{user ? <UserInfo /> : <Login />}</div>


      </div>
    </header>
  );
};

export default Header;
