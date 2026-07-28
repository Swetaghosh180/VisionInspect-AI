import { useEffect, useState } from "react";
import UploadCard from "./components/UploadCard";
import { uploadImage } from "./services/api";

function App() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [uploadMessage, setUploadMessage] = useState("");
  const handleUpload = async () => {
    if (!selectedImage) {
      setUploadMessage("Please select an image first.");
      return;
    }

    try {
      const result = await uploadImage(selectedImage);
      setUploadMessage(result.message);
    } catch (error) {
      console.error(error);
      setUploadMessage("Upload failed.");
    }
  };

  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(imageUrl);

    return () => {
      URL.revokeObjectURL(imageUrl);
    };
  }, [selectedImage]);

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <h1>VisionInspect AI</h1>

      <p>Smart Image Analyzer</p>

      <UploadCard
        onImageSelect={setSelectedImage}
        onError={setError}
      />

      {error && (
        <p
          style={{
            color: "red",
            fontWeight: "bold",
            marginTop: "15px",
          }}
        >
          {error}
        </p>
      )}

      <hr style={{ margin: "30px 0" }} />

      {selectedImage ? (
        <>
          <h2>Image Preview</h2>

          <img
            src={previewUrl}
            alt="Preview"
            style={{
              width: "350px",
              maxWidth: "100%",
              borderRadius: "10px",
              border: "2px solid #ccc",
              marginBottom: "20px",
            }}
          />

          <h3>Image Details</h3>

          <p>
            <strong>Name:</strong> {selectedImage.name}
          </p>

          <p>
            <strong>Type:</strong> {selectedImage.type}
          </p>

          <p>
            <strong>Size:</strong>{" "}
            {(selectedImage.size / 1024).toFixed(2)} KB
          </p>
        </>
      ) : (
        <p>No image selected.</p>
      )}
      <button
        onClick={handleUpload}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer",
        }}
      >
        Upload Image
      </button>

      <p>{uploadMessage}</p>
    </div>
  );
}

export default App;