import { Component } from "react";
import Header from "../Header";
import withRouter from "../Utils/withRouter";
import Cookies from "js-cookie";
import ProductItem from "../ProductItem";
import SimilarProduct from "../SimilarProduct";
import { Oval } from "react-loader-spinner";

import "./index.css";

const apiStatus = {
  initial: "INITIAL",
  in_processing: "IN_PROCESSING",
  success: "SUCCESS",
  failure: "FAILURE",
};

class ProductDetails extends Component {
  state = {
    product: {},
    productList: [],
    status: apiStatus.initial,
    quantity: 1,
  };

  api_called = false;

  componentDidMount() {
    this.getData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.params.id !== this.props.params.id) {
      this.getData();
    }
  }

  getData = async () => {
    this.setState({ status: apiStatus.in_processing });
    const { id } = this.props.params;

    const url = `https://fashion-app-server-2.onrender.com/products/product-details/${id}`;

    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${Cookies.get("jwt_token")}`,
      },
    };

    const response = await fetch(url, options);
    const responseData = await response.json();
    if (response.ok) {
      const { specificProduct, similarProduct } = responseData.data;
      const product = {
        id: specificProduct.id,
        title: specificProduct.title,
        description: specificProduct.description,
        reviews: specificProduct.reviews,
        price: specificProduct.price,
        rating: specificProduct.rating,
        brand: specificProduct.brand,
        imageUrl: specificProduct.image_url,
        isPrime: specificProduct.is_prime_only,
      };

      const productList = similarProduct.map((eachProduct) => ({
        id: eachProduct.id,
        title: eachProduct.title,
        imageUrl: eachProduct.image_url,
        price: eachProduct.price,
        rating: eachProduct.rating,
        brand: eachProduct.brand,
        isPrime: eachProduct.is_prime_only,
      }));

      this.setState({ product, productList, status: apiStatus.success });
    } else {
      this.setState({ status: apiStatus.failure });
    }
  };

  renderLoaderView = () => (
    <div className="oval">
      <Oval height={50} width={50} color="#007bff" secondaryColor="#e0e0e0" />
    </div>
  );

  onClickDecrement = () => {
    const { quantity } = this.state;
    if (quantity > 1) {
      this.setState((prevState) => ({ quantity: prevState.quantity - 1 }));
    }
  };

  onClickIncrement = () => {
    this.setState((prevState) => ({ quantity: prevState.quantity + 1 }));
  };

  addItemToCart = async () => {
    const { id } = this.props.params;

    const url = `https://fashion-app-server-2.onrender.com/cart/add-item/${id}`;

    const { quantity } = this.state;

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${Cookies.get("jwt_token")}`,
      },
      body: JSON.stringify({ quantity }),
    };

    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok) {
      console.log(data.message);
    } else {
      console.log(data.error_msg);
    }
  };

  renderLoader = () => {
    const { status } = this.state;
    switch (status) {
      case apiStatus.success:
        return this.renderSuccessView();

      case apiStatus.in_processing:
        return this.renderLoaderView();

      default:
        return null;
    }
  };

  renderSuccessView = () => {
    const { product, productList, quantity } = this.state;
    return (
      <div className="product-details">
        <ProductItem
          product={product}
          onClickDecrement={this.onClickDecrement}
          onClickIncrement={this.onClickIncrement}
          addItemToCart={this.addItemToCart}
          quantity={quantity}
        />
        <h1 className="similarProductHeading">Similar Products</h1>
        <ul className="product-list-container">
          {productList.map((eachProduct) => (
            <SimilarProduct key={eachProduct.id} product={eachProduct} />
          ))}
        </ul>
      </div>
    );
  };
  render() {
    return (
      <>
        <Header />
        {this.renderLoader()}
      </>
    );
  }
}

export default withRouter(ProductDetails);
