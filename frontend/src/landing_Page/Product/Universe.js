import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 p-3 mt-5 ">
          <img
            src="Media\images\zerodhafundhouse.png"
            alt="ZerodhafundHouse"
            className="img-fluid"
            style={{ maxWidth: "65%", height: "auto" }}
          />
          <p className="text-muted  text-small">
            Our asset management venture <br />
            that is creating simple and transparent index
            <br />
            funds to help you save your goals.
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media\images\sensibull-logo.svg"
            alt="Sensibull"
            className="img-fluid"
            style={{ maxWidth: "65%", height: "auto" }}
          />
          <p className="text-muted  text-small">
            Option trading platform that lets you
            <br />
            create strategies, analyze position, and examine
            <br />
            data points like open interest,Fll/Dll, and more
          </p>
        </div>
        <div className="col-4 p-3 mt-5 ">
          <img
            src="Media\images\tijori.svg"
            alt="Tijori"
            className="img-fluid"
            style={{ maxWidth: "65%", height: "auto" }}
          />
          <p className="text-muted  text-small">
            Investment research platform
            <br />
            that offers detailed insights on stock
            <br />
            sectors, supply chains, and more
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media/images/streak-logo.png"
            alt="Streak"
            className="img-fluid"
            style={{ maxWidth: "65%", height: "auto" }}
          />
          <p className="text-muted  text-small">
            Investment research platform
            <br />
            that offers detailed insights on stock
            <br />
            sectors, supply chains, and more
          </p>
        </div>
        <div className="col-4 p-3 mt-5 ">
          <img
            src="Media\images\smallcase-logo.png"
            alt="Small-case"
            className="img-fluid"
            style={{ maxWidth: "65%", height: "auto" }}
          />
          <p className="text-muted  text-small">
            Investment research platform
            <br />
            that offers detailed insights on stock
            <br />
            sectors, supply chains, and more
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="Media\images\ditto-logo.png"
            alt="Ditto"
            className="img-fluid"
            style={{ maxWidth: "65%", height: "auto" }}
          />
          <p className="text-muted  text-small">
            Investment research platform
            <br />
            that offers detailed insights on stock
            <br />
            sectors, supply chains, and more
          </p>
        </div>
        <div>
          <button
            className="p-3 btn btn-primary fs-5 mb-5 "
            style={{ width: "20%", margin: "0 auto" }}
          >
            Sign up for free{" "}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Universe;
