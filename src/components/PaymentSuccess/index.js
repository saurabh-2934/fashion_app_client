import { useLocation } from "react-router-dom";
import Header from "../Header";
import { FaCircleCheck } from "react-icons/fa6";

import "./index.css";

const PaymentSuccess = () => {
  const { state } = useLocation();
  const order_id = state?.order_id;
  return (
    <>
      <Header />
      <div className="payemt-success">
        <div className="payment-description">
          <FaCircleCheck className="check-success" />
          <h1 className="success-heading">Payment is Successful</h1>
          <p className="success-para">Your order_id: {order_id}</p>
        </div>
      </div>
    </>
  );
};

export default PaymentSuccess;
