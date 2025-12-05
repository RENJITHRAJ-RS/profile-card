import React from "react";

import images from "./images/mypic.jpg";

 // internal image



function App() {

  // Variables
  const personName = "John Doe";
  const description = "A passionate web developer who enjoys creating modern web apps.";

  // Internal CSS
  const cardStyle = {
    width: "350px",
    padding: "20px",
    borderRadius: "15px",
    backgroundColor: "#eef1f6",
    border: "2px solid #ccc",
    textAlign: "center"
  };

  const imageStyle = {
    borderRadius: "10px",
    marginBottom: "15px"
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div style={cardStyle}>
        
        {/* Internal Image */}
        <img
          src={images}
          alt="Internal Pic"
          width="300"
          style={imageStyle}
        />

        {/* External Image */}
        <img
          src="https://picsum.photos/300"
          alt="External Pic"
          width="300"
          style={imageStyle}
        />

        <h2>{personName}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default App;
