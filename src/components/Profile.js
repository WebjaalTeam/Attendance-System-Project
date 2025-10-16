import React, { useState, useRef } from "react";

const ProfileManager = () => {
  const initialProfile = {
    name: "",
    email: "",
    department: "",
    phone: "",
    roll: "",
    image: null,
  };

  const [profiles, setProfiles] = useState([]);
  const [form, setForm] = useState(initialProfile);
  const [editingIndex, setEditingIndex] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);


  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err) {
      alert("Camera not available: " + err.message);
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
    ctx.drawImage(videoRef.current, 0, 0, 150, 150);
    const dataURL = canvasRef.current.toDataURL("image/png");
    setForm({ ...form, image: dataURL });
    stopCamera();
  };


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleSave = () => {
 
    if (!/^\d{10}$/.test(form.phone)) {
      alert("Phone number must be exactly 10 digits!");
      return;
    }


    if (!/^\d{9}$/.test(form.roll)) {
      alert("Roll number must be exactly 9 digits!");
      return;
    }

    if (editingIndex !== null) {
      const updatedProfiles = [...profiles];
      updatedProfiles[editingIndex] = form;
      setProfiles(updatedProfiles);
      setEditingIndex(null);
    } else {
      setProfiles([...profiles, form]);
    }
    setForm(initialProfile);
  };


  const handleEdit = (index) => {
    setForm(profiles[index]);
    setEditingIndex(index);
  };


  const handleDelete = (index) => {
    const updatedProfiles = profiles.filter((_, i) => i !== index);
    setProfiles(updatedProfiles);
  };


  const handleLinkCapture = (index) => {
    const studentName = profiles[index].name || "Student";
    alert("Opening camera for " + studentName);

    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        const videoElement = document.createElement("video");
        videoElement.srcObject = stream;
        videoElement.autoplay = true;
        videoElement.width = 300;
        videoElement.height = 200;
        videoElement.play();

        const popup = window.open("", "CameraPopup", "width=400,height=400");
        popup.document.body.appendChild(videoElement);

        const captureBtn = popup.document.createElement("button");
        captureBtn.textContent = "Capture Photo";
        popup.document.body.appendChild(captureBtn);

        const canvas = popup.document.createElement("canvas");
        canvas.width = 150;
        canvas.height = 150;

        captureBtn.addEventListener("click", () => {
          const ctx = canvas.getContext("2d");
          ctx.drawImage(videoElement, 0, 0, 150, 150);
          const imageData = canvas.toDataURL("image/png");

          const updatedProfiles = [...profiles];
          updatedProfiles[index].image = imageData;
          setProfiles(updatedProfiles);

          stream.getTracks().forEach((track) => track.stop());
          popup.close();
        });
      })
      .catch((err) => {
        alert("Camera not available: " + err.message);
      });
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Profile Manager</h2>

     
      <div className="card p-3 mb-4">
        <h5>{editingIndex !== null ? "Edit Profile" : "Add New Profile"}</h5>
        <div className="row">
       
          <div className="col-md-4 text-center">
            {form.image ? (
              <img
                src={form.image}
                alt="profile"
                className="rounded-circle mb-2"
                style={{ width: "150px", height: "150px", objectFit: "cover" }}
              />
            ) : (
              <img
                src="https://via.placeholder.com/150"
                alt="placeholder"
                className="rounded-circle mb-2"
              />
            )}

            {cameraActive ? (
              <div>
                <video
                  ref={videoRef}
                  width="150"
                  height="150"
                  autoPlay
                  className="rounded-circle border"
                />
                <div className="mt-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-success me-2"
                    onClick={captureImage}
                  >
                    Capture
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={stopCamera}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-primary"
                onClick={startCamera}
              >
                Open Camera
              </button>
            )}

            <canvas
              ref={canvasRef}
              width="150"
              height="150"
              style={{ display: "none" }}
            ></canvas>
          </div>

          {/* Profile Form Inputs */}
          <div className="col-md-8">
            <div className="row">
              <div className="col-md-6 mb-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6 mb-2">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6 mb-2">
                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  className="form-control"
                  value={form.department}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6 mb-2">
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  className="form-control"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6 mb-2">
                <input
                  type="text"
                  name="roll"
                  placeholder="Roll Number"
                  className="form-control"
                  value={form.roll}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button className="btn btn-success mt-2" onClick={handleSave}>
              {editingIndex !== null ? "Update Profile" : "Add Profile"}
            </button>
          </div>
        </div>
      </div>


      <div className="card p-3">
        <h5>All Profiles</h5>
        {profiles.length === 0 ? (
          <p>No profiles yet.</p>
        ) : (
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Phone</th>
                <th>Roll</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map((p, i) => (
                <tr key={i}>
                  <td>
                    <img
                      src={p.image || "https://via.placeholder.com/50"}
                      alt="profile"
                      className="rounded-circle"
                      width="50"
                      height="50"
                    />
                  </td>
                  <td>{p.name}</td>
                  <td>{p.email}</td>
                  <td>{p.department}</td>
                  <td>{p.phone}</td>
                  <td>{p.roll}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(i)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger me-2"
                      onClick={() => handleDelete(i)}
                    >
                      Delete
                    </button>
                    <button
                      className="btn btn-sm btn-info"
                      onClick={() => handleLinkCapture(i)}
                    >
                      Capture via Link
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProfileManager;
