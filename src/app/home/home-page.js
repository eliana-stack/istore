"use client"
import { useState } from "react";
import NavDrawer from "../components/nav-drawer";
import Navbar from "../components/navbar";
import Slider from "../components/slider";
import Explore from "./sections/Explore-section";
import Footer from "./sections/Footer-section";
import Team from "./sections/Team-section";

export default function HomePage(){
    const [drawer , setDrawer] = useState(false)
    function ControlDrawer(){
        setDrawer(!drawer)
    }
    return(
        <div >
            <Navbar toggle={ControlDrawer}/>
           {drawer &&  <NavDrawer/>}
            <Slider/>  
            <Explore />
            <Footer />
            
        </div>
    )
}
