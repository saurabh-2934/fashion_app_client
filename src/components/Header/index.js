import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { AiFillHome } from "react-icons/ai";
import { FaShopify, FaShoppingCart } from "react-icons/fa";
import { MdAccountCircle } from "react-icons/md";
import { LuLogOut } from "react-icons/lu";

import "./index.css";
const Header = () => {
  const navigate = useNavigate();
  const onLogout = () => {
    Cookies.remove("jwt_token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="header-container">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpKyx_zZgK-ikiQ61LaksQ9XZZoaPx_70FKQ&s"
        alt="logo"
        className="logo"
      />
      <ul className="header-list-mob">
        <li className="header-link-mob">
          <Link to="/account" className="nav-link">
            <MdAccountCircle className="mob-icon" />
          </Link>
        </li>
        <li className="header-link-mob">
          <Link to="/" className="nav-link">
            <AiFillHome className="mob-icon" />
          </Link>
        </li>
        <li className="header-link-mob">
          <Link to="/product" className="nav-link">
            <FaShopify className="mob-icon" />
          </Link>
        </li>
        <li className="header-link-mob">
          <Link to="/cart" className="nav-link">
            <FaShoppingCart className="mob-icon" />
          </Link>
        </li>
        <li className="header-link-mob">
          <button type="button" className="logout-btn-mob" onClick={onLogout}>
            <LuLogOut className="mob-icon" />
          </button>
        </li>
      </ul>
      <ul className="header-list-lap">
        <li className="header-link">
          <Link to="/account" className="nav-link">
            Your Account
          </Link>
        </li>
        <li className="header-link">
          <Link to="/" className="nav-link">
            Home
          </Link>
        </li>
        <li className="header-link">
          <Link to="/product" className="nav-link">
            Product
          </Link>
        </li>
        <li className="header-link">
          <Link to="/cart" className="nav-link">
            Cart
          </Link>
        </li>
        <li className="header-link">
          <button type="button" className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Header;
