"use client"

import { useState } from "react";

export default function Dropdown({title , children, closeIcon, openIcon}){
    const [open , setOpen] =useState(false);
    function Toggle(){
        setOpen(!open)
    }

    return(
        <div>
            <div className="flex justify-between">
                <a href="#" className="flex justify-between gap-1 items-center hover:text-blue-400">{title}</a>
                <button onClick={Toggle}>
                  {open ?  <img className="w-4" src={closeIcon}/>: <img className= "w-4" src={openIcon}/>}
                </button>
            </div>
            {open && (
                <div className="p-2 w-full flex-col justify-center items-center px-2">
               {children}
            </div>
            )}
        </div>
    )
}