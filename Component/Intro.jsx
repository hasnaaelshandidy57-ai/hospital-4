import React from 'react'
import img1 from "../Assets/images/WhatsApp Image 2025-10-31 at 3.25.40 PM.jpeg"
import img2 from "../Assets/images/WhatsApp Image 2025-10-31 at 3.25.39 PM.jpeg"
import {Button} from "@heroui/react";
import NextIntro from "../Component/NextIntro"
import { useNavigate } from 'react-router-dom';
export default function Intro() {
  const navigate = useNavigate();
  return <>
  <div className="container my-10 py-10 h-screen bg-babyblue  max-sm:my-3 ">
   <div className=" flex max-sm:w-full max-sm:flex-wrap ">
    
    <div className='md:w-[50%]  mt-15 p-11 max-sm:w-full max-sm:my-0'>
       <h2 className='text-azraq'>We don't replace doctors - we empower them</h2>
    <h2 className='text-white '>Every click brings you closer to faster, more accurate, and more compassionate care.
Our system learns every day to serve you better.</h2>
<Button onPress= {()=> navigate("/nextintro")} className='my-30 mx-25 px-15 text-3xl font-bold bg-blue-900 text-white py-6 shadow-blue-950 shadow-2xl max-sm:mx-12.5 max-sm:my-2'>Next</Button>
    </div>
<div className='mt-15 md:w-[50%] max-sm:w-full max-sm:mt-2 ' >
      <img src={img1}alt="" className='md:absolute max-sm:mb-2' />
      <img src={img2} alt="" className='md:relative md:z-50 md:top-75 md:right-52 '/>
</div>
   </div>

  </div>
  
  </>
}
