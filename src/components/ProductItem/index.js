import { BsCurrencyRupee } from "react-icons/bs";
import { CiSquarePlus, CiSquareMinus } from "react-icons/ci";

import "./index.css";

const ProductItem = (props) => {
  const {
    product,
    onClickDecrement,
    onClickIncrement,
    quantity,
    addItemToCart,
  } = props;

  const onClickAddCart = () => {
    addItemToCart();
  };

  const onClickDec = () => {
    onClickDecrement();
  };

  const onClickInc = () => {
    onClickIncrement();
  };
  return (
    <div className="specific-product-details">
      <img src={product.imageUrl} alt={product.title} className="imageItem" />
      <div className="product-description">
        <h1 className="product-heading">{product.title}</h1>
        <div className="price-container">
          <p className="product-price">
            <BsCurrencyRupee /> {product.price}/-
          </p>
          {product.isPrime && <p className="primeDeal">Prime Deals</p>}
        </div>
        <div className="review-container">
          <p className="rating-p">{product.rating} ★</p>
          <p className="reviews">{product.reviews} Reviews</p>
        </div>
        <p className="description">{product.description} Reviews</p>
        <p className="avilability">
          Avilable: <span className="span">In Stock</span>
        </p>
        <p className="avilability-2">
          Brand: <span className="span">{product.brand}</span>
        </p>
        <div className="qunatity-btns">
          <button type="button" className="btns" onClick={onClickDec}>
            <CiSquareMinus className="btn-icon" />
          </button>
          <p>{quantity}</p>
          <button type="button" className="btns">
            <CiSquarePlus className="btn-icon" onClick={onClickInc} />
          </button>
        </div>
        <button
          type="button"
          className="add-to-cart-btn"
          onClick={onClickAddCart}>
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
