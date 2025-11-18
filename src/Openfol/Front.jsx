import React, { useEffect } from "react";
import "./front.css";

const Front = () => {
  useEffect(() => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
      loader.style.top = "-100%";
    }, 4200);
  }, []);

  return (
    <div id="loader">
      <h1 className="text text1">IMAGINE</h1>
      <h1 className="text text2">BUILD</h1>
      <h1 className="text text3">TRANSFORM</h1>
    </div>
  );
};

export default Front;
