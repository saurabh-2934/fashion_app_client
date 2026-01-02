import { Component } from "react";
import Cookies from "js-cookie";
import { Link, Navigate } from "react-router-dom";
import withRouter from "../Utils/withRouter";
import "./index.css";

class Login extends Component {
  state = { isError: false, errorMsg: "", email: "", password: "" };

  onEnterUsername = (event) => {
    this.setState({ email: event.target.value });
  };

  onEnterPass = (event) => {
    this.setState({ password: event.target.value });
  };

  onSubmitSuccess = (jwtToken) => {
    Cookies.set("jwt_token", jwtToken, {
      expires: 30,
      path: "/",
    });

    const { navigate } = this.props;
    navigate("/", { replace: true });
  };

  onSubmitForm = async (event) => {
    event.preventDefault();
    const { email, password } = this.state;

    const userDetails = { email, password };
    const url = "https://fashion-app-server-2.onrender.com/user/login";

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // 🔥 REQUIRED
      },
      body: JSON.stringify(userDetails),
    };
    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok) {
      this.setState({ isError: false, errorMsg: "" });
      this.onSubmitSuccess(data.jwtToken);
    } else {
      this.setState({ isError: true, errorMsg: data.error_msg });
    }
  };

  render() {
    const { isError, errorMsg } = this.state;

    const hideOrShow = isError ? "show" : "hide";
    const jwtToken = Cookies.get("jwt_token");
    if (jwtToken !== undefined) {
      return <Navigate to="/" replace />;
    }
    return (
      <div className="login-container">
        <div className="login-page">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpKyx_zZgK-ikiQ61LaksQ9XZZoaPx_70FKQ&s"
            alt="logo"
            className="logos"
          />
          <form className="forms" onSubmit={this.onSubmitForm}>
            <div className="inputContainer">
              <label htmlFor="username" className="label">
                USERNAME
              </label>
              <input
                type="text"
                id="username"
                placeholder="Enter username"
                className="input"
                onChange={this.onEnterUsername}
              />
            </div>
            <div className="inputContainer">
              <label htmlFor="pass" className="label">
                PASSWORD
              </label>
              <input
                type="password"
                id="pass"
                placeholder="Enter username"
                className="input"
                onChange={this.onEnterPass}
              />
            </div>
            <button type="submit" className="login-button">
              LogIn
            </button>
          </form>

          <div className="account-container">
            <Link to="/create-customer" className="link-account">
              create account
            </Link>
            <Link to="/forgot-password" className="link-account">
              forgot password
            </Link>
          </div>
          {<p className={`error ${hideOrShow}`}>{errorMsg}</p>}
        </div>
      </div>
    );
  }
}

export default withRouter(Login);
