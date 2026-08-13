import React from 'react';

function Hero() {
    return (
        <div className="container ">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h2>Charges</h2>
        <h4 className='text-muted mt-2 fs-4'>List of all charges and taxes</h4>
        <div className="row p-5 mt-5">

        </div>
        <div className="col-4 p-5">
          <img src='Media\images\pricing-eq.svg'/>
          <h2>
            Free equity delivery
          </h2>
          <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>
        <div className="col-4 p-5">
            <img src='Media\images\other-trades.svg'/>
            <h2 >Intraday and F&O trades
            </h2>
            <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>
        <div className="col-4 p-5">
            <img src='Media\images\pricing-eq.svg'/>
            <h2 >Free direct MF
            </h2>
            <p className='text-muted'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p> 
        </div>
      </div>
    </div>
      );
}

export default Hero;