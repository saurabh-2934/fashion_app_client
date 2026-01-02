import { Component } from "react";
import Header from "../Header";
import CartItem from "../CartItem";
import Cookies from "js-cookie";
import { Oval } from "react-loader-spinner";
import { Link } from "react-router-dom";
import withRouter from "../Utils/withRouter";

import "./index.css";

const apiStatus = {
  initial: "INITIAL",
  in_processing: "IN_PROCESSING",
  success: "SUCCESS",
  failure: "FAILURE",
};

class Cart extends Component {
  state = { cartList: [], status: apiStatus.initial };

  componentDidMount() {
    this.getCartData();
  }

  getCartData = async () => {
    this.setState({ status: apiStatus.in_processing });

    const url = `https://fashion-app-server-2.onrender.com/cart/get-cart`;
    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${Cookies.get("jwt_token")}`,
      },
    };

    const response = await fetch(url, options);
    if (response.ok) {
      const productCart = await response.json();

      // console.log(productCart.data);
      const newCartList = productCart.data.map((product) => ({
        id: product.id,
        productId: product.product_id,
        quantity: product.quantity,
        imageUrl: product.product.image_url,
        title: product.product.title,
        brand: product.product.brand,
        price: product.product.price,
      }));
      if (newCartList.length !== 0) {
        this.setState({ cartList: newCartList, status: apiStatus.success });
      } else {
        this.setState({ status: apiStatus.failure });
      }
    } else {
      this.setState({ status: apiStatus.failure });
    }
  };

  renderLoaderView = () => (
    <div className="oval">
      <Oval height={50} width={50} color="#007bff" secondaryColor="#e0e0e0" />
    </div>
  );

  conClickRemoveAll = async () => {
    const url = `https://fashion-app-server-2.onrender.com/cart/deleteAll`;

    const options = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${Cookies.get("jwt_token")}`,
      },
    };

    const response = await fetch(url, options);
    if (response.ok) {
      this.getCartData();
    }
  };

  onClickRemoveItem = async (id) => {
    const url = `https://fashion-app-server-2.onrender.com/cart/delete/${id}`;

    const options = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${Cookies.get("jwt_token")}`,
      },
    };

    const response = await fetch(url, options);
    if (response.ok) {
      this.getCartData();
    }
  };

  onIncrementAndDecrement = async (cart_id, action) => {
    const url = `https://fashion-app-server-2.onrender.com/quantity-update`;

    const update = { cart_id, action };

    const options = {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${Cookies.get("jwt_token")}`,
      },
      body: JSON.stringify(update),
    };
    const response = await fetch(url, options);
    if (response.ok) {
      this.getCartData();
    } else {
      console.log(response.json());
    }
  };

  renderNoData = () => (
    <div className="noData">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
        alt="no items"
        className="cart-pic"
      />
      <h2 className="cartHeading">Your Cart is Empty</h2>
      <Link to="/product" className="nav-link">
        <button type="button" className="shop-now">
          Shop Now
        </button>
      </Link>
    </div>
  );

  payNow = async (amount) => {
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
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
            response;
          console.log(
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
          );
          const responseDb = await fetch(
            "https://fashion-app-server-2.onrender.com/order/create-order",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${Cookies.get("jwt_token")}`,
              },
              body: JSON.stringify({
                razorpay_payment_id,
                razorpay_order_id,
                razorpay_signature,
              }),
            }
          );

          const dbData = await responseDb.json();

          if (responseDb.ok) {
            navigate("/payment-success", {
              replace: true,
              state: {
                order_id: dbData.order_id,
              },
            });
          } else {
            console.log(dbData.error_msg);
          }
        },

        theme: { color: "#3399cc" },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    }
  };

  onClickDecrement = (id) => {
    this.onIncrementAndDecrement(id, "Decrement");
  };

  onClickIncrement = (id) => {
    this.onIncrementAndDecrement(id, "Increment");
  };
  renderSuccessView = () => {
    const { cartList } = this.state;
    const totalPrice = cartList.reduce((accu, curr) => {
      return accu + curr.price * curr.quantity;
    }, 0);
    return (
      <div className="cartCotntainer">
        <h1 className="cartHeading">My Cart</h1>
        <div className="button-container-remove-all">
          <button
            type="button"
            className="removeAll"
            onClick={this.conClickRemoveAll}>
            Remove All
          </button>
        </div>
        <ul className="cart-list-container">
          {cartList.map((eachItem) => (
            <CartItem
              key={eachItem.id}
              cartData={eachItem}
              onClickRemoveItem={this.onClickRemoveItem}
              onClickIncrement={this.onClickIncrement}
              onClickDecrement={this.onClickDecrement}
            />
          ))}
        </ul>
        <div className="checkout-container">
          <h1 className="totatlAmt">
            Order Total:
            <span className="totalPrice"> {totalPrice}/-</span>
          </h1>
          <p className="total-cart-item">{cartList.length} items in the cart</p>
          <button
            type="button"
            className="checkout-button"
            onClick={() => this.payNow(totalPrice)}>
            Checkout
          </button>
        </div>
      </div>
    );
  };

  renderSwitchCase = () => {
    const { status } = this.state;
    switch (status) {
      case apiStatus.success:
        return this.renderSuccessView();

      case apiStatus.in_processing:
        return this.renderLoaderView();
      case apiStatus.failure:
        return this.renderNoData();
      default:
        return null;
    }
  };

  render() {
    return (
      <>
        <Header />
        {this.renderSwitchCase()}
      </>
    );
  }
}

export default withRouter(Cart);
