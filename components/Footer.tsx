import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="info">
        <p>
          Copyright &copy; 2024 Apple Inc. All rights reserved. |{" "}
          <span>Built with Three.js & GSAP</span>
        </p>
        <p>
          Prices and availability may vary.{" "}
          <span>Apple.com</span>
        </p>
      </div>

      <hr />

      <div className="links">
        <ul>
          <li>Privacy Policy</li>
          <li>Terms of Use</li>
          <li>Sales Policy</li>
          <li>Legal</li>
          <li>Site Map</li>
        </ul>

        <ul>
          <li>Mac</li>
          <li>iPhone</li>
          <li>iPad</li>
          <li>Watch</li>
          <li>AirPods</li>
          <li>Vision Pro</li>
        </ul>

        <p>United States</p>
      </div>
    </footer>
  );
};

export default Footer;