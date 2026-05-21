import React, { useState, useEffect } from "react";

function VillageMap({ className = "" }) {
  const [mapImage, setMapImage] = useState(null);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    const savedMap = localStorage.getItem("villageMap");
    if (savedMap) {
      setMapImage(savedMap);
    }
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target && event.target.result;
        setMapImage(imageData);
        localStorage.setItem("villageMap", imageData);
        setShowUpload(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveMap = () => {
    setMapImage(null);
    localStorage.removeItem("villageMap");
    setShowUpload(false);
  };

  return (
    <div className={`bg-base-200 rounded-lg relative ${className}`}>
      {mapImage ? (
        <>
          <img src={mapImage} alt="Village Map" className="w-full h-full object-contain rounded-lg" />
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="btn btn-sm btn-warning" onClick={() => setShowUpload(true)}>
              📷 Change Map
            </button>
            <button className="btn btn-sm btn-error" onClick={handleRemoveMap}>
              🗑️ Remove
            </button>
          </div>
        </>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center text-base-content/60 p-8">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <p className="text-lg font-semibold mb-4">Village Map</p>
            <button className="btn btn-primary btn-sm" onClick={() => setShowUpload(true)}>
              📤 Upload Village Map
            </button>
            <p className="text-xs mt-4 text-base-content/40">Upload an image of your village map (JPG, PNG)</p>
          </div>
        </div>
      )}

      {showUpload && (
        <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <div className="bg-base-100 p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <h3 className="text-lg font-bold mb-4">Upload Village Map</h3>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="file-input file-input-bordered w-full" />
            <div className="flex gap-2 mt-4">
              <button className="btn btn-ghost flex-1" onClick={() => setShowUpload(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VillageMap;
