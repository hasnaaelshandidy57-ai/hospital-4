import React from 'react'
import {Input} from "@heroui/react";
import {Button} from "@heroui/react";

export default function PatientInfo() {
  return<>
  const navigate = useNavigate();
  
  
  <div className="container my-10 py-10 h-screen bg-babyblue  max-sm:my-3 ">
   <div className=" flex max-sm:w-full max-sm:flex-nowrap md:justify-evenly items-center  ">
    
    <div className='md:w-[50%]  mt-15 p-11 max-sm:w-[full] max-sm:my-0   '>
       <h2 className='text-azraq'>Welcome to MediVersa Hospital</h2>
    <h2 className='text-white md:my-9 '>Please Fill in you information below to complete your regesteration</h2>

    </div>
    <div className="icon flex items-center justify-center relative max-sm:me-4  ">
        <i className="fa-solid fa-expand md:text-9xl max-sm:text-6xl absolute "></i>
        <i className='loader relative top'></i>
    </div>

   </div>
<div className="flex   md:flex-nowrap gap-4 md:my-2">
       <label for="fname" className='max-sm:w-[50%] md:w-[14%] border-0 bg-azraq-300 text-white rounded-lg px-4 py-2 md:ms-50'>National id</label>
      <Input type="password" placeholder="Enter your id" className='md:w-[30%] max-sm:w-[50%]'  />
    </div>
<div className="flex   md:flex-nowrap gap-4  md:my-4 max-sm: my-15">
       <Button  className='bg-azraq-400 max-sm:w-[50%]  text-white text-2xl w-[13%] md:ms-50 md:mt-9  hover:bg-gray-500 hover:text-white transition-all duration-1000 hover:border-1  shadow-gray-700 shadow-2xl'>Submit</Button>
       <Button className='bg-white max-sm:w-[50%] text-azraq-500 text-2xl w-[13%] md:ms-50 md:mt-9 hover:bg-gray-500 hover:text-white transition-all duration-1000 hover:border-1 border-1 border-white shadow-gray-700 shadow-2xl'>Clear Form</Button>
       <Button onPress= {()=> navigate("FormPage")}  className='bg-azraq-400 max-sm:w-[50%]  text-white text-2xl w-[13%] md:ms-50 md:mt-9  hover:bg-gray-500 hover:text-white transition-all duration-1000 hover:border-1  shadow-gray-700 shadow-2xl'>Submit</Button>
    </div>


  </div>
  
  
  
  
  
  </>

}
