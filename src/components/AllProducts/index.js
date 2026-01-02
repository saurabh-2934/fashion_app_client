import { Link } from "react-router-dom";
import { MdCurrencyRupee } from "react-icons/md";

import "./index.css";

const AllProducts = (props) => {
  const { productList } = props;
  return (
    <div className="all-products-section">
      <ul className="products-list-container">
        {productList.map((product) => (
          <li key={product.id} className="product-item">
            <Link to={`/product/${product.id}`} className="product-link">
              <img src={product.imgUrl} alt={product.title} />
              <h2 className="title">{product.title}</h2>
              <p>by {product.brand}</p>
              <div className="rating-price-container">
                <p className="price">
                  <MdCurrencyRupee />
                  {product.price}
                </p>
                <p className={`rating-p`}>{product.rating} ★</p>
              </div>
              {product.isPrime && <p className="primeDeal">Prime Deals</p>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllProducts;
