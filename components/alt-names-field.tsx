"use client"
import { useState } from "react";
import { Input } from "./ui/input";
import toast from "react-hot-toast";

export default function AltNamesField(props : { altNames: string[], setAltNames: (altNames :string[])=>void, className?: string }) {

    const [value, setValue] = useState("");

    function handleAddAltName(){
        if(value.trim() != ""){
            props.setAltNames([...props.altNames, value.trim()]);
            setValue("");
        }

    }

    return (
        <div>
            <Input placeholder="Alternative Names" 
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={props.className}
            onKeyDown={
                (e)=>{
                    if(e.key === "Enter"){
                        handleAddAltName();
                    }
                }
            }
            />
            {
                props.altNames.map((altName, index) => (
                    <div key={index} className="flex items-center gap-2 mt-2">
                        <span>{altName}</span>
                    </div>
                ))
            }
        </div>
    )
}