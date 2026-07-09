import React from 'react'
import "../style/Brands.css"

import puma from "../assets/puma_logo.png"
import nike from "../assets/nike_logo.png"
import  reebok from "../assets/reebok_logo.webp"
import jorden from "../assets/jorden_logo.png"

const BrandSection = () => {
  return (
<>

<section>
<div className='p-5'>

    <h2 className='container'>Trusted Brands </h2>
</div>

<div className='container'>
  <div className='img'>
<img src={puma}alt="puma" />
    
    <img src={nike} alt="nike" />
    <img src={reebok} alt="reebok" />
    <img src={jorden} alt="jorden" />
    </div>
</div>

</section>



</>
  )
}

export default BrandSection