import { Component } from "react";
import { Link } from "react-router-dom";
import Header from "../Header";
import { MdAccountCircle } from "react-icons/md";
import Cookies from "js-cookie";

import ImageUpload from "../ImageUpload";

import "./index.css";

class Account extends Component {
  state = { userDeails: {} };

  isApiCalled = false;
  componentDidMount() {
    if (!this.isApiCalled) {
      this.getData();
      this.isApiCalled = true;
    }
  }

  getData = async () => {
    const url = "https://fashion-app-server-2.onrender.com/user/user-details";
    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${Cookies.get("jwt_token")}`,
      },
    };

    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok) {
      const newData = {
        id: data.data.id,
        name: data.data.name,
        email: data.data.email,
        mobile: data.data.mobile,
        profileImg: data.data.profile_img,
        primeUser: data.data.prime_user,
      };
      this.setState({ userDeails: newData });
    } else {
      console.log(data.error_msg);
    }
  };

  onImageUploadSuccessFull = () => {
    this.getData();
  };

  render() {
    const { userDeails } = this.state;
    return (
      <>
        <Header />
        <div className="account-container-profile">
          <div className="profile-section">
            {userDeails.profileImg ? (
              <img
                src={userDeails.profileImg}
                alt={userDeails.name}
                className="profile_img"
              />
            ) : (
              <div>
                <MdAccountCircle className="profile-icon" />
                <ImageUpload
                  onImageUploadSuccessFull={this.onImageUploadSuccessFull}
                />
              </div>
            )}
            <div className="description">
              <h1 className="name">Welcome {userDeails.name}</h1>
              <p className="para">email: {userDeails.email}</p>
              <p className="para">Moobile: {userDeails.mobile}</p>
              {userDeails.primeUser ? (
                <p className="primeView">
                  Prime User
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Check.svg/1200px-Check.svg.png"
                    alt="check"
                    className="check"
                  />
                </p>
              ) : (
                <p>
                  <Link to="/get-prime-membership" className="prime-link">
                    Get your prime membership
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default Account;
