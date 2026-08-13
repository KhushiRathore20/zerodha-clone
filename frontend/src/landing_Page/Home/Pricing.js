import React from 'react';

function Pricing() {
    return ( 
        <div className='container mb-5'>
            <div className='row'>
                 <div className='col-5'>
                    <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                     <a href='' style={{textDecoration:"none"}}>See pricing  <i class="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
                 </div>
                 <div className='col-7 d-flex justify-content-between mb-5'>
                    <div className='d-flex align-items-center'>
                          <img src='Media\images\pricing-eq.svg'/>
                          <p className='ms-3 mb-0'>Free account<br/>opening</p>
                    </div>
                    <div className='d-flex align-items-center'>
                        <img src='Media\images\pricing-eq.svg'/>
                        <p className='ms-3 mb-0'>Free equity delivery<br/>and direct mutual funds</p>
                    </div>
                    <div className='d-flex align-items-center'>
                         <img src='Media\images\other-trades.svg'/>
                        <p className='ms-3 mb-0'>Intraday and<br/>F&O</p>
                    </div>
                    
                 </div>

            </div>
        </div>
     );
}

export default Pricing;