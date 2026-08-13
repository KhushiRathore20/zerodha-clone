import React from "react";

const Apps = () => {
  return (
    <div className="container mt-5">
      <h2>Apps</h2>

      <div className="row mt-4">
        <div className="col-4">
          <h4>Kite</h4>
          <p>Trading platform</p>
        </div>

        <div className="col-4">
          <h4>Coin</h4>
          <p>Mutual funds</p>
        </div>

        <div className="col-4">
          <h4>Console</h4>
          <p>Reports & analytics</p>
        </div>
      </div>
    </div>
  );
};

export default Apps;