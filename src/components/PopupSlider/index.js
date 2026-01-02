import { Component } from "react";
import { FaBars } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

import "./index.css";

class PopupSlider extends Component {
  state = { isPopupClicked: false };

  onClickPopup = () => {
    this.props.onClickPopup();
    this.setState((prev) => ({
      isPopupClicked: !prev.isPopupClicked,
    }));
  };

  onClickCategory = (category) => {
    const { changeCategory } = this.props;
    changeCategory(category);
  };

  onClickRating = (rating) => {
    const { changeRating } = this.props;
    changeRating(rating);
  };

  onClearButton = () => {
    const { onClickClear } = this.props;
    onClickClear();
  };

  render() {
    const { isPopupClicked } = this.state;
    const { ctategoryList } = this.props;
    const isPopup = isPopupClicked ? "popup-button-clicked" : "";

    return (
      <>
        {/* MOBILE */}
        <div className="slider-mob">
          <button
            type="button"
            className={`popup-button ${isPopup}`}
            onClick={this.onClickPopup}>
            <FaBars />
          </button>

          {isPopupClicked && (
            <div className="popup-container">
              <button
                type="button"
                className="close-button"
                onClick={this.onClickPopup}>
                <IoClose />
              </button>

              <div className="popup-content">
                {/* CATEGORY */}
                <div>
                  <h1 className="heading">Category</h1>
                  <ul className="category-container">
                    {ctategoryList.map((each) => (
                      <li
                        key={each.id}
                        onClick={() => this.onClickCategory(each.displayName)}>
                        {each.displayName}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* RATING */}
                <div>
                  <h1 className="heading">Rating</h1>
                  <ul className="rating-container">
                    {[4, 3, 2, 1].map((r) => (
                      <li key={r} onClick={() => this.onClickRating(r)}>
                        {r}★ & above
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="clear-filter-button"
                    onClick={this.onClearButton}>
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* DESKTOP */}
        <div className="desktop-view">
          <div className="popup-content">
            <div>
              <h1 className="heading">Category</h1>
              <ul className="category-container">
                {ctategoryList.map((each) => (
                  <li
                    key={each.id}
                    onClick={() => this.onClickCategory(each.displayName)}>
                    {each.displayName}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h1 className="heading">Rating</h1>
              <ul className="rating-container">
                {[4, 3, 2, 1].map((r) => (
                  <li key={r} onClick={() => this.onClickRating(r)}>
                    {r}★ & above
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="clear-filter-button"
                onClick={this.onClearButton}>
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default PopupSlider;
