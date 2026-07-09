import { section } from 'framer-motion/client'
import React from 'react'
import "../style/Tranding.css"
import fasion from "../assets/fasion.png"

const TrandingCollection = () => {
  return (
   <>
   
   <section>
<div className="container">
  <div className="tranding d-flex justify-content-between align-items-center">

  
   <div className="left-content">
  <h5 className="sale-tag">#SALE</h5>
  <h1 className="sale-percent">50%</h1>
</div>
 <div className='fasion'>
      <img src={fasion} alt="fasion" />
    </div>
    <div className="right-content text-end">
      <h3 className='org'>New Arrivals</h3>
      <h1 className='fch'>Top 2026 Trends</h1>

      <p>
        The best shoe for outing, dating. This shoe has more comfort
        <br />
        and a very trending look.
      </p>

      <button className="btn">Shop Now</button>

      <h1 className="mt-3">
        <span className="fs-5">$</span>72
      </h1>
    </div>

   

  </div>
</div>
   </section>
   
   </>
  )
}

export default TrandingCollection