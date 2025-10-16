import React, { useRef } from "react";
import Webcam from "react-webcam";

const Attendance = () => {
  const webcamRef = useRef(null);

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    console.log("Captured image:", imageSrc);
   
  };

  return (
    <div className="container my-4">
      <h2 className="text-center mb-4">Mark Attendance</h2>
      <div className="text-center">
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          width={480}
          videoConstraints={{
            facingMode: "user", 
          }}
          style={{ borderRadius: "10px", border: "2px solid #ccc" }}
        />
        <div className="mt-3">
          <button onClick={capture} className="btn btn-primary">
            Capture & Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
