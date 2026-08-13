import React from 'react';

function Hero() {
    return ( 
        <div className='container border-bottom mb-5'>
            <div className='text-center mt-5 fs-4 p-4'>
                <h1 className='fs-3 mt-3'>Zerodha Products</h1>
                <h3 className='text-muted fs-4 mt-3'>Sleek, modern, and intuitive trading platforms</h3>
                <p className='text-muted mb-5 mt-3'>Check out our <a href=''style={{textDecoration:"none"}}>investment offerings<i class="fa fa-long-arrow-right" aria-hidden="true"></i></a></p>
            </div>
        </div>
     );
}

export default Hero;