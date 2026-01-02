import Header from "../Header";
import Cookies from "js-cookie";
import { Navigate, Link } from "react-router-dom";
import "./index.css";

const Home = () => {
  const jwtToken = Cookies.get("jwt_token");
  if (jwtToken === undefined) {
    return <Navigate to="/login" />;
  }
  return (
    <>
      <Header />
      <div className="home-container">
        <div className="home-description">
          <h1 className="home-heading">Clothes That Get You Noticed</h1>
          <p className="homePara">
            Fashion is the air we breathe daily—it never stops changing. Clothes
            have always marked our history, and today, we are in a style
            revolution. Your fashion ensures you are seen and heard for exactly
            who you are. Celebrate the new, the exciting, and the season
            ahead—in your own unique way.
          </p>
          <Link to="/product" className="nav-link">
            <button type="button" className="shop-now">
              Shop Now
            </button>
          </Link>
        </div>
        <img
          src="https://plus.unsplash.com/premium_photo-1683121266311-04c92a01f5e6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Fashion Banner"
          className="fashion-image"
        />
      </div>
    </>
  );
};

export default Home;
