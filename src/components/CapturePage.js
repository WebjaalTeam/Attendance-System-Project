import React, { useRef, useState } from "react";

const CapturePage = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [image, setImage] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
    } catch (err) {
      alert("Camera not available: " + err);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
    }
    setCameraActive(false);
  };

  const captureImage = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0, 200, 200);
    const dataURL = canvasRef.current.toDataURL("image/png");
    setImage(dataURL);
    stopCamera();
  };

  return (
    <div className="container py-4 text-center">
      <h2>Student Photo Capture</h2>

      {image ? (
        <img
          src={image}
          alt="captured"
          className="rounded-circle mt-3"
          style={{ width: "200px", height: "200px", objectFit: "cover" }}
        />
      ) : (
        <>
          {cameraActive ? (
            <div>
              <video
                ref={videoRef}
                width="200"
                height="200"
                autoPlay
                className="rounded-circle border"
              />
              <div className="mt-2">
                <button className="btn btn-success me-2" onClick={captureImage}>
                  Capture
                </button>
                <button className="btn btn-secondary" onClick={stopCamera}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={startCamera}>
              Open Camera
            </button>
          )}
        </>
      )}

      <canvas
        ref={canvasRef}
        width="200"
        height="200"
        style={{ display: "none" }}
      ></canvas>
    </div>
  );
};

export default CapturePage;
