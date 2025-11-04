import React from 'react'

import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout/Layout'
import PatientInfo from './Component/PatientInfo'
import Project from './Component/Project'
import Intro from './Component/Intro'
import NextIntro from './Component/NextIntro'
import FormPage from './Component/FormPage'
 const router = createBrowserRouter([
{path:"" ,element: <Layout/>,children:[
  {path:"", element:<Intro/>},
  {path:"home",element:<Navigate to ={"/"}/>},
{path:"patient", element :<PatientInfo/>},
{path:"chatbot",element:<Project/>},
{path:"/nextintro",element:<NextIntro/>},
{path :"FormPage" ,element :<FormPage/>},
]}
 ])
export default function App() {
  return <>
  <RouterProvider router ={router}></RouterProvider>
 
  
  </>
}
