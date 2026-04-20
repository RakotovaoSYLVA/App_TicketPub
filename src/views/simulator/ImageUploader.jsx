import React, { useRef } from 'react';

const ImageUploader = ({ adImage, setAdImage, onImageChange }) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      if (onImageChange) {
        onImageChange(url);
      } else if (setAdImage) {
        setAdImage(url);
      }
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      if (onImageChange) {
        onImageChange(url);
      } else if (setAdImage) {
        setAdImage(url);
      }
    }
  };

  const handleRemove = () => {
    if (onImageChange) {
      onImageChange(null);
    } else if (setAdImage) {
      setAdImage(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const currentImage = adImage;

  return (
    <div className="card">
      <span className="label">4 — Visuel publicitaire (optionnel)</span>
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        style={{ 
          border: "1px dashed #2a2a2a", 
          padding: "30px", 
          textAlign: "center", 
          cursor: "pointer", 
          transition: "all 0.15s" 
        }}
        onClick={() => fileInputRef.current?.click()}
        onMouseEnter={e => e.currentTarget.style.borderColor = "#FF0000"}
        onMouseLeave={e => e.currentTarget.style.borderColor = "#2a2a2a"}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFileSelect}
        />
        {currentImage ? (
          <div>
            <img src={currentImage} alt="Ad preview" style={{ maxHeight: 80, maxWidth: "100%", objectFit: "contain" }} />
            <div style={{ fontSize: 10, color: "#FF0000", marginTop: 8 }}>✓ Image chargée — visible dans l'onglet Aperçu</div>
            <button 
              className="btn-ghost" 
              style={{ marginTop: 8, fontSize: 10 }}
              onClick={(e) => { e.stopPropagation(); handleRemove(); }}
            >
              Retirer l'image
            </button>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 28, marginBottom: 8 }}>⬆</div>
            <div style={{ fontSize: 12, color: "#555" }}>Glissez une image ou cliquez pour sélectionner</div>
            <div style={{ fontSize: 10, color: "#333", marginTop: 4 }}>Format : 8cm × 7cm / PNG, JPG, SVG</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;