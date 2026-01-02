import { CiSquarePlus, CiSquareMinus } from "react-icons/ci";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";

import "./index.css";

const CartItem = (props) => {
  const { cartData, onClickRemoveItem, onClickIncrement, onClickDecrement } =
    props;
  const onDecrement = () => {
    onClickDecrement(cartData.id);
  };

  const onIncrement = () => {
    onClickIncrement(cartData.id);
  };
  const onClickDelete = () => {
    onClickRemoveItem(cartData.id);
  };
  return (
    <li className="cart-list">
      <img src={cartData.imageUrl} alt={cartData.title} className="imageCart" />
      <div className="cart-functionality">
        <div>
          <h3 className="cart-heading">{cartData.title}</h3>
          <p className="cart-brand">by {cartData.brand}</p>
        </div>
        <div className="qunatity-btns">
          <button type="button" className="btns" onClick={onDecrement}>
            <CiSquareMinus className="btn-icon" />
          </button>
          <p>{cartData.quantity}</p>
          <button type="button" className="btns" onClick={onIncrement}>
            <CiSquarePlus className="btn-icon" />
          </button>
        </div>
        <div className="price-delete-container">
          <h3 className="price-cart">
            <FaIndianRupeeSign /> {cartData.price * cartData.quantity}/-
          </h3>
          <button type="button" className="deleteBtn" onClick={onClickDelete}>
            <MdDelete />
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
