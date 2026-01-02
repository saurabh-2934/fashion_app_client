import { Component } from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./index.css";
import { Link } from "react-router-dom";

class CreateAccount extends Component {
  state = {
    isError: false,
    errorMsg: "No error",
    name: "",
    email: "",
    password: "",
    mobile: "",
    isSuccess: false,
  };

  onChangeEmail = (event) => {
    this.setState({ email: event.target.value });
  };

  onChangeMob = (event) => {
    this.setState({ mobile: event.target.value });
  };

  onChangeName = (event) => {
    this.setState({ name: event.target.value });
  };

  onChangePass = (event) => {
    this.setState({ password: event.target.value });
  };

  onSubmitForm = async (event) => {
    event.preventDefault();
    const { name, email, password, mobile } = this.state;

    const newUser = {
      name,
      email,
      password,
      mobile,
    };

    const url =
      "https://fashion-app-server-2.onrender.com/user/create-new-user";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    };

    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok) {
      this.setState({ isError: false, errorMsg: "", isSuccess: true });
    } else {
      this.setState({
        isError: true,
        errorMsg: data.error_msg,
        isSuccess: false,
      });
    }
  };

  render() {
    const { isError, errorMsg, isSuccess } = this.state;
    const hideOrShow = isError ? "show" : "hide";
    return (
      <div className="login-container">
        <div className="create-page">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpKyx_zZgK-ikiQ61LaksQ9XZZoaPx_70FKQ&s"
            alt="logo"
            className="logos"
          />
          {isSuccess ? (
            <div className="successContainer">
              <FaCheckCircle className="check" />
              <h3>account created successfuly!</h3>
            </div>
          ) : (
            <form className="forms" onSubmit={this.onSubmitForm}>
              <div className="inputContainer">
                <label htmlFor="name" className="label">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your full name"
                  className="input"
                  onChange={this.onChangeName}
                />
              </div>
              <div className="inputContainer">
                <label htmlFor="email" className="label">
                  Email
                </label>
                <input
                  type="text"
                  id="email"
                  placeholder="Enter your email"
                  className="input"
                  onChange={this.onChangeEmail}
                />
              </div>
              <div className="inputContainer">
                <label htmlFor="password" className="label">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter password"
                  className="input"
                  onChange={this.onChangePass}
                />
              </div>
              <div className="inputContainer">
                <label htmlFor="mob" className="label">
                  Mobile number
                </label>
                <input
                  type="text"
                  id="mob"
                  placeholder="Enter your mobile number"
                  className="input"
                  onChange={this.onChangeMob}
                />
              </div>

              <button type="submit" className="login-button">
                create account
              </button>
            </form>
          )}
          <Link to="/login" className="link-account">
            login
          </Link>
          {<p className={`error ${hideOrShow}`}>{errorMsg}</p>}
        </div>
      </div>
    );
  }
}

export default CreateAccount;
