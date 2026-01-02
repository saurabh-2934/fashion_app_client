import { Component } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

import "./index.css";

class ForgotPassword extends Component {
  state = {
    email: "",
    isOtpSend: false,
    otp: [],
    time: 1,
    isError: false,
    errorMsg: "",
    isSuccess: false,
    successMsg: "",
    isOtpVrified: false,
    isPassChanged: false,
    newPassword: "",
  };
  onChangePassword = async (event) => {
    event.preventDefault();

    const { email, newPassword } = this.state;
    const url =
      "https://fashion-app-server-2.onrender.com/forgot-password/change-password";
    const changePassReq = {
      email,
      newPassword,
    };

    const options = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(changePassReq),
    };
    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok) {
      console.log(data.message);
      this.setState({ isPassChanged: true });
    } else {
      this.setState({ isError: true, errorMsg: data.error_msg });
    }
  };

  onChangePassInput = (event) => {
    this.setState({ newPassword: event.target.value });
  };

  verifyOtp = async () => {
    const { otp, email } = this.state;
    if (otp.join("").length === 4) {
      const otpOtpions = {
        email,
        otp: otp.join(""),
      };
      const url =
        "https://fashion-app-server-2.onrender.com/forgot-password/verify-otp";
      const options = {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(otpOtpions),
      };
      const response = await fetch(url, options);
      const data = await response.json();
      if (response.ok) {
        this.setState({
          isSuccess: true,
          successMsg: data.message,
          isError: false,
        });
      } else {
        this.setState({ isError: true, errorMsg: data.error_msg });
      }
    }
  };

  onEnterUsername = (event) => {
    this.setState({ email: event.target.value });
  };

  onSendOtpSuccessfull = (msg) => {
    this.setState({ time: 60 });
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        time: prevState.time - 1,
      }));
    }, 1000);
    this.setState({ isOtpSend: true, successMsg: msg, isError: false });
  };

  onSendOtp = async () => {
    const { email } = this.state;

    this.setState({ isError: false, errorMsg: "" });

    const url =
      "https://fashion-app-server-2.onrender.com/forgot-password/send-email";
    const options = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json", // 🔥 REQUIRED
      },
      body: JSON.stringify({ email }),
    };

    const response = await fetch(url, options);
    const data = await response.json();
    if (response.ok) {
      this.onSendOtpSuccessfull(data.message);
    } else {
      this.setState({ isError: true, errorMsg: data.error_msg });
    }
  };

  componentDidUpdate() {
    if (this.state.time === 0) {
      clearInterval(this.timer);
    }
  }
  handleChange = (e) => {
    const nextInput = e.target.nextElementSibling;
    if (e.target.value && nextInput) {
      nextInput.focus();
    }
    this.setState((prevState) => {
      const newOtp = [...prevState.otp]; // ✅ copy array
      newOtp[e.target.id] = e.target.value; // ✅ set at specific index
      return { otp: newOtp };
    });
  };

  handleKeyDown = (e) => {
    const prev = e.target.previousElementSibling;
    if (e.key === "Backspace" && !e.target.value && prev) {
      prev.focus();
    }
  };

  render() {
    const {
      isOtpSend,
      time,
      otp,
      isError,
      errorMsg,
      isSuccess,
      successMsg,
      email,
      isPassChanged,
    } = this.state;
    const visibility = time > 0 ? "visibility" : "";
    const currTime = time > 0 ? time : "";
    const vOtp = otp.join("").length !== 4 ? "visibility" : "";
    return (
      <div className="login-container">
        <div className="forgot-password-page">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpKyx_zZgK-ikiQ61LaksQ9XZZoaPx_70FKQ&s"
            alt="logo"
            className="logos"
          />
          {!isPassChanged ? (
            <form className="forms" onSubmit={this.onChangePassword}>
              <div className="inputContainer">
                <label htmlFor="username" className="label">
                  USERNAME
                </label>
                <input
                  type="email"
                  id="username"
                  value={email}
                  placeholder="Enter username"
                  className="input"
                  onChange={this.onEnterUsername}
                  disabled={isOtpSend}
                />
              </div>
              {isSuccess ? (
                <input
                  type="text"
                  placeholder="Enter new password"
                  className="inputPassword"
                  onChange={this.onChangePassInput}
                />
              ) : (
                <div>
                  {isOtpSend ? (
                    <div className="otp-link-container">
                      <div className="resend-otp">
                        <button
                          type="button"
                          className={`otp-links ${visibility}`}
                          disabled={time > 0}
                          onClick={this.onSendOtp}>
                          Resend otp
                        </button>
                        <p>{currTime}</p>
                      </div>
                      <button
                        type="button"
                        className={`otp-links ${vOtp}`}
                        disabled={otp.length !== 4}
                        onClick={this.verifyOtp}>
                        Verify otp
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="otp-links"
                      onClick={this.onSendOtp}>
                      Send otp
                    </button>
                  )}
                  {isOtpSend && (
                    <div
                      style={{
                        display: "flex",
                        gap: "5px",
                        marginBottom: "10px",
                      }}>
                      <input
                        id="0"
                        className="otp-box"
                        maxLength="1"
                        onChange={this.handleChange}
                        onKeyDown={this.handleKeyDown}
                      />
                      <input
                        id="1"
                        className="otp-box"
                        maxLength="1"
                        onChange={this.handleChange}
                        onKeyDown={this.handleKeyDown}
                      />
                      <input
                        id="2"
                        className="otp-box"
                        maxLength="1"
                        onChange={this.handleChange}
                        onKeyDown={this.handleKeyDown}
                      />
                      <input
                        id="3"
                        className="otp-box"
                        maxLength="1"
                        onChange={this.handleChange}
                        onKeyDown={this.handleKeyDown}
                      />
                    </div>
                  )}
                </div>
              )}
              {isError && <p className="errorOtp">{errorMsg}</p>}
              {isSuccess && <p className="successMsg">{successMsg}</p>}
              {isSuccess && (
                <button type="submit" className="login-button">
                  Submit
                </button>
              )}
            </form>
          ) : (
            <div className="successContainer">
              <FaCheckCircle className="check" />
              <h3>Password changed successfully!</h3>
            </div>
          )}
          <Link to="/login" className="link-account">
            Back to login
          </Link>
        </div>
      </div>
    );
  }
}

export default ForgotPassword;
