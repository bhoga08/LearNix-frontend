
import React from "react";
import "./Loader.css";

const Loader = ({ message = "Preparing your learning space..." }) => {
  return (
    <div className="learnix-loader-overlay">
      <div className="learnix-loader-content">

        <div className="loader-logo">
          <span>L</span>
          <div className="loader-ring"></div>
        </div>

        <h2>
          Learn<span>ix</span>
        </h2>

        <p>{message}</p>

        <div className="loader-progress">
          <div className="loader-progress-bar"></div>
        </div>

        <small>Making learning easier for you</small>

      </div>
    </div>
  );
};

export default Loader;
