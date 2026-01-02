import { Component } from "react";
import Header from "../Header";
import boxImg from "../../Images/box.png";
import primeImg from "../../Images/prime.png";
import { BsCurrencyRupee } from "react-icons/bs";
import Cookies from "js-cookie";
import withRouter from "../Utils/withRouter";

import "./index.css";

const primeList = [
  {
    id: 0,
    type: "Prime Lite",
    price: 799,
  },
  {
    id: 1,
    type: "Prime",
    price: 1499,
  },
];

class PrimeMembership extends Component {
  state = { primeId: primeList[0].id };

  onClickPrime = (id) => {
    this.setState({ primeId: id });
  };

  payNow = async (amount, primeType) => {
    const { navigate } = this.props;

    const response = await fetch(
      "https://fashion-app-server-2.onrender.com/order/checkout",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: "Fashion Store",
        description: "Order Payment",
        order_id: data.order_id,

        handler: async (response) => {
          const { razorpay_order_id } = response;
          const responseDb = await fetch(
            "https://fashion-app-server-2.onrender.com/user/get-membership",
            {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${Cookies.get("jwt_token")}`,
              },
              body: JSON.stringify({ primeType }),
            }
          );
          if (responseDb.ok) {
            navigate("/payment-success", {
              replace: true,
              state: {
                order_id: razorpay_order_id,
              },
            });
          } else {
            console.log("Error msg");
          }
        },

        theme: { color: "#3399cc" },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    }
  };

  render() {
    const { primeId } = this.state;
    const totalAmount =
      primeList[primeId].price + primeList[primeId].price * 0.1;
    return (
      <>
        <Header />
        <div className="prime-membership-page-container">
          <div className="prime-page-1">
            <img src={primeImg} alt="prime" className="prime-image" />
            <img src={boxImg} alt="box" className="box-image" />
          </div>
          <div className="price-container">
            <div className="we-want-u">
              <h1 className="we-want-heading">Join for unlock the benefits</h1>
            </div>
            <div
              className={`prime-lite-price ${
                primeId === 0 ? "clickedPrime" : ""
              }`}
              onClick={() => this.onClickPrime(0)}>
              <h1 className="prime-heading">Prime Lite</h1>
              <p className="prime-para">
                <BsCurrencyRupee />
                799/year
              </p>
              <ul className="list-prime">
                <li className="prime-des">Unlimited FREE delivery</li>
                <li className="prime-des">Same-day, 1-day delivery</li>
              </ul>
            </div>
            <div
              className={`prime-lite-price ${
                primeId === 1 ? "clickedPrime" : ""
              }`}
              onClick={() => this.onClickPrime(1)}>
              <h1 className="prime-heading">Prime</h1>
              <p className="prime-para">
                <BsCurrencyRupee />
                1499/year
              </p>
              <ul className="list-prime">
                <li className="prime-des">Unlimited FREE delivery</li>
                <li className="prime-des">Same-day, 1-day delivery</li>
                <li className="prime-des">Up to 10% off with Prime offers</li>
                <li className="prime-des">Early access to shopping events</li>
              </ul>
            </div>
            <div className="apply-payment">
              <p className="prime-des">Price: {primeList[primeId].price}</p>
              <p className="prime-des">
                GST 10% includes: {primeList[primeId].price * 0.1}
              </p>
              <h1>Grand Total: {totalAmount}</h1>
              <button
                type="button"
                className="join-button"
                onClick={() =>
                  this.payNow(totalAmount, primeList[primeId].type)
                }>
                Join {primeList[primeId].type}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default withRouter(PrimeMembership);
