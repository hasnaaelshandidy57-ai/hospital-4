import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@heroui/react";
import logo from "../../Assets/images/WhatsApp Image 2025-10-28 at 8.26.50 PM.jpeg"
import { NavLink, useNavigate } from "react-router-dom";


export default function App() {
  const navigate = useNavigate();
  return (
    <Navbar className="fixed top-0 left-0 w-full z-50 bg-white ">
      <NavbarBrand>
       <img onClick={()=> navigate("")} src={logo} className="w-[30%] cursor-pointer"  alt="" />
       
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4 " justify="center">
        <NavbarItem>
          <NavLink color="foreground" to={"/"}>
           Introduction
          </NavLink>
        </NavbarItem>
        <NavbarItem >
          <NavLink  to={"/Patient"}>
            patientInfo
          </NavLink>
        </NavbarItem>
        <NavbarItem>
          <NavLink color="foreground" to={"/chatbot"}>
            Integrations
          </NavLink>
        </NavbarItem>
        
          
      </NavbarContent>
      
    </Navbar>
  );
}
