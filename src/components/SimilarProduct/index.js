import { BsCurrencyRupee } from "react-icons/bs";
import "./index.css";
import { useNavigate } from "react-router-dom";

const SimilarProduct = (props) => {
  const { product } = props;
  const navigate = useNavigate();
  return (
    <li
      className="similar-list"
      onClick={() => {
        navigate(`/product/${product.id}`);
      }}>
      <img
        src={product.imageUrl}
        alt={product.title}
        className="similarImage"
      />
      <div>
        <h2>{product.title}</h2>
        <p>by {product.brand}</p>
        <div className="price-rating-container">
          <p className="product-price">
            <BsCurrencyRupee /> {product.price}/-
          </p>
          <p className="rating-p">{product.rating} ★</p>
        </div>
        {product.isPrime && <p className="primeDeal">Prime Deals</p>}
      </div>
    </li>
  );
};

export default SimilarProduct;
