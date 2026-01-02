// src/utils/withRouter.js
import { useNavigate, useParams, useLocation } from "react-router-dom";

const withRouter = (WrappedComponent) => {
  function WithRouter(props) {
    const navigate = useNavigate();
    const params = useParams();
    const location = useLocation();

    return (
      <WrappedComponent
        {...props}
        navigate={navigate}
        params={params}
        location={location}
      />
    );
  }

  return WithRouter;
};

export default withRouter;
