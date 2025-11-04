import React from 'react'
import img3 from "../Assets/images/WhatsApp Image 2025-10-31 at 3.25.40 PM (1).jpeg"
import img4 from "../Assets/images/WhatsApp Image 2025-10-31 at 3.25.40 PM (3).jpeg"

export default function NextIntro() {
    
  return <>
  <div className="container my-10 py-10 h-screen bg-babyblue  max-sm:my-3 ">
   <div className=" flex max-sm:w-full max-sm:flex-wrap ">
    
    <div className='md:w-[50%]  mt-15 p-20 max-sm:w-full max-sm:my-0 '>
       <h2 className='text-azraq'>Our AI never sleeps - so your health is always supported</h2>
    <h2 className='text-white '>Smart insights. Faster decisions. Better outcomes.
We use AI to make medicine more human.</h2>

    </div>
<div className='mt-15 md:w-[50%] max-sm:w-full max-sm:mt-2 ' >
      <img src={img3}alt="" className='md:absolute max-sm:mb-2 md:right-50  md:w-[25%]' />
      <img src={img4} alt="" className='md:relative md:z-50 md:top-70 md:right-45 '/>
</div>
   </div>

  </div>
  
  </>
}
