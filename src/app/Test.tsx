"use client";
import { useApp }  from "@/context/AppContext"
export function Test(){ 
    const ctx = useApp()
    
    return ( 
        <h1>testing provider {ctx.region} </h1>
    )    
    
    
}