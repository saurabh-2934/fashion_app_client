import React, { Component } from "react";
import Cookies from "js-cookie";

class ImageUpload extends Component {
  constructor(props) {
    super(props);

    this.fileInputRef = React.createRef();

    this.state = {
      imageUrl: "",
      error: "",
      loading: false,
    };
  }

  openFileDialog = () => {
    this.fileInputRef.current.click();
  };

  handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    //validation
    if (!file.type.startsWith("image/")) {
      return this.setState({ error: "Only image files allowed" });
    }

    if (file.size > 500 * 1024) {
      return this.setState({ error: "Image must be under 500KB" });
    }

    const formData = new FormData();

    formData.append("imageUrl", file); // MUST MATCH BACKEND

    this.setState({ loading: true, error: "" });

    try {
      const { onImageUploadSuccessFull } = this.props;
      const response = await fetch(
        "https://fashion-app-server-2.onrender.com/user/upload/profileimage",
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${Cookies.get("jwt_token")}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      this.setState(
        {
          imageUrl: data.imageUrl,
          loading: false,
        },
        onImageUploadSuccessFull()
      );
    } catch (err) {
      this.setState({
        error: err.message,
        loading: false,
      });
    }
  };

  render() {
    const { imageUrl, error, loading } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        {/* Hidden input */}
        <input
          type="file"
          accept="image/*"
          ref={this.fileInputRef}
          style={{ display: "none" }}
          onChange={this.handleFileChange}
        />

        {/* Upload button */}
        <button
          onClick={this.openFileDialog}
          disabled={loading}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
          }}>
          {loading ? "Uploading..." : "Upload Image"}
        </button>

        {/* Error */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Preview */}
        {imageUrl && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={imageUrl}
              alt="Profile"
              style={{ width: "150px", borderRadius: "8px" }}
            />
          </div>
        )}
      </div>
    );
  }
}

export default ImageUpload;
