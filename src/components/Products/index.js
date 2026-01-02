import { Component } from "react";
import Header from "../Header";
import PopupSlider from "../PopupSlider";
import { IoIosSearch } from "react-icons/io";
import { MdSort } from "react-icons/md";
import AllProducts from "../AllProducts";
import Cookies from "js-cookie";
import { Oval } from "react-loader-spinner";

import "./index.css";

const ctategoryList = [
  { id: 1, displayName: "Coat", category: "coat" },
  { id: 2, displayName: "Hat", category: "hat" },
  { id: 3, displayName: "Jeans", category: "jeans" },
  { id: 4, displayName: "Kurti", category: "kurti" },
  { id: 5, displayName: "Pant", category: "pant" },
  { id: 6, displayName: "Plazo", category: "plazo" },
  { id: 7, displayName: "Saree", category: "saree" },
  { id: 8, displayName: "Shirt", category: "shirt" },
  { id: 9, displayName: "Shut", category: "shut" },
];

const status = {
  INITIAL_STATUS: "INITIAL_STATUS",
  SUCCESS: "SUCCESS",
  IN_PROGRESS: "IN_PROGRESS",
  FAILURE: "FAILURE",
};
class Products extends Component {
  state = {
    isPopupClicked: false,
    category: "",
    rating: "",
    search_q: "",
    order: "",
    productList: [],
    current_status: status.INITIAL_STATUS,
  };

  componentDidMount() {
    this.getProducts();
  }
  getProducts = async () => {
    this.setState({ current_status: status.IN_PROGRESS });
    // Simulating an API call to fetch products
    const { category, rating, search_q, order } = this.state;

    const url = `https://fashion-app-server-2.onrender.com/products/all-products/?category=${category}&rating=${rating}&search_q=${search_q}&order=${order}`;
    const token = Cookies.get("jwt_token");
    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok === true) {
      const updatedData = data.data.map((product) => ({
        id: product.id,
        title: product.title,
        brand: product.brand,
        description: product.description,
        imgUrl: product.image_url,
        rating: product.rating,
        reviews: product.reviews,
        price: product.price,
        isPrime: product.is_prime_only,
      }));

      if (updatedData.length !== 0) {
        // if data fetched and length is not 0
        this.setState({
          productList: updatedData,
          current_status: status.SUCCESS,
        });
      } else {
        //if data looking for in 0
        this.setState({ current_status: status.FAILURE });
      }
    } else {
      this.setState({ current_status: status.FAILURE });
    }
  };

  onClickPopup = () => {
    this.setState((prev) => ({ isPopupClicked: !prev.isPopupClicked }));
  };

  callCategoryChange = (category) => {
    // Function to handle category change
    this.setState({ category }, this.getProducts);
  };
  callRatingChange = (rating) => {
    // Function to handle rating change
    this.setState({ rating }, this.getProducts);
  };

  onChangeInput = (event) => {
    this.setState({ search_q: event.target.value }, this.getProducts);
  };

  // onEnterKey = (event) => {
  //   if (event.key === "Enter") {
  //     console.log(this.state.search_q);
  //   }
  // };

  changeOrder = (order) => {
    this.setState({ order }, this.getProducts);
  };

  onClickClear = () => {
    this.setState(
      { category: "", rating: "", search_q: "", order: "" },
      this.getProducts
    );
  };

  renderLoaderView = () => (
    <div className="oval">
      <Oval height={50} width={50} color="#007bff" secondaryColor="#e0e0e0" />
    </div>
  );

  renderFailure = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-no-products-view.png"
        alt="no items"
        className="no-item"
      />
      <h1 className="failure-heading">No Products Found</h1>
      <p className="failure-para">
        We could not find any products. Try another product
      </p>
    </div>
  );

  renderLoader = () => {
    const { current_status, productList } = this.state;
    switch (current_status) {
      case status.SUCCESS:
        return <AllProducts productList={productList} />;
      case status.IN_PROGRESS:
        return this.renderLoaderView();
      case status.FAILURE:
        return this.renderFailure();
      default:
        return null;
    }
  };

  render() {
    const { isPopupClicked, order } = this.state;
    const isPopup = isPopupClicked ? "clicked-products-container" : "";
    const inPopupCl = isPopupClicked ? "popup-open-search-input" : "";

    return (
      <>
        <Header />

        {/* ---------- MOBILE ---------- */}
        <div className={`products-container-mob ${isPopup}`}>
          <PopupSlider
            ctategoryList={ctategoryList}
            onClickPopup={this.onClickPopup}
            changeCategory={this.callCategoryChange}
            changeRating={this.callRatingChange}
            onClickClear={this.onClickClear}
          />

          <div className={`search-input-container ${inPopupCl}`}>
            <input
              type="search"
              className="search-input"
              placeholder="Search"
              onChange={this.onChangeInput}
              onKeyDown={this.onEnterKey}
            />
            <button type="button" className="search-button">
              <IoIosSearch className="search-icon" />
            </button>
          </div>
        </div>

        <div className="products-heading-sortby-mob">
          <h1 className="product-head">All Products</h1>
          <div className="sort-by-container">
            <p>
              <MdSort className="sort-icon" /> Sort By
            </p>
            <select
              className="sort-by-select"
              value={order}
              onChange={(e) => this.changeOrder(e.target.value)}>
              <option value="">Select</option>
              <option value="DESC">Price (High to Low)</option>
              <option value="ASC">Price (Low to High)</option>
            </select>
          </div>
        </div>

        <div className="all-products-scroll">{this.renderLoader()}</div>

        {/* ---------- DESKTOP ---------- */}
        <div className="products-container-desktop">
          <PopupSlider
            ctategoryList={ctategoryList}
            onClickPopup={this.onClickPopup}
            changeCategory={this.callCategoryChange}
            changeRating={this.callRatingChange}
            onClickClear={this.onClickClear}
          />

          <div className="desktop-product-container">
            <div className="search-input-container">
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                onChange={this.onChangeInput}
                onKeyDown={this.onEnterKey}
              />
              <button type="button" className="search-button">
                <IoIosSearch className="search-icon" />
              </button>
            </div>

            <div className="products-heading-sortby-desktop">
              <h1 className="product-head">All Products</h1>
              <div className="sort-by-container">
                <p>
                  <MdSort className="sort-icon" /> Sort By
                </p>
                <select
                  className="sort-by-select"
                  value={order}
                  onChange={(e) => this.changeOrder(e.target.value)}>
                  <option value="">Select</option>
                  <option value="DESC">Price (High to Low)</option>
                  <option value="ASC">Price (Low to High)</option>
                </select>
              </div>
            </div>

            {/* ONLY THIS SCROLLS */}
            <div className="desktop-all-products-scroll">
              {this.renderLoader()}
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default Products;
