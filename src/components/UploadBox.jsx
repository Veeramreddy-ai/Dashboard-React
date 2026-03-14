import React from "react";

function UploadBox({ onImageChange, fileName }) {

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    const imageUrl = URL.createObjectURL(selectedFile);
    onImageChange(imageUrl, selectedFile.name);
  };

  return (
    <div className="upload-container">
      <input type="file" accept="image/*" onChange={handleFileChange} />

      {fileName && (
        <p className="file-name">
          Uploaded file: {fileName}
        </p>
      )}
    </div>
  );
}

export default UploadBox;