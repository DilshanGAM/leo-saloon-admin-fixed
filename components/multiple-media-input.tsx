import { useState } from "react";
import { Input } from "./ui/input";
import toast from "react-hot-toast";

export default function MultipleMediaInput(){
    const [files, setFiles] = useState<any[]>([]);
    

    function addFile(e){

        let fileType = "UNKNOWN"

        if(e.target.files[0].type.includes("image")){
            fileType = "IMAGE"
        }
        //check if the file is a video
        if(e.target.files[0].type.includes("video")){
            fileType = "VIDEO"
        }

        if(fileType === "UNKNOWN"){
            toast.error("Unsupported file type. Please upload an image or video.");
            e.target.value = null;
            return;
        }
        
        const file = {
            method : "UPLOADED", //ON SYSTEM
            url : URL.createObjectURL(e.target.files[0]),
            file : e.target.files[0],
            name : e.target.files[0].name,
            type : fileType
        }

        setFiles([...files, file]);

        //null the file input value to allow re-uploading the same file
        e.target.value = null;


    }

    return (
        <>
        <Input type="file"
            onChange={addFile}
        />
        <div className="flex flex-wrap gap-2 mt-2">
            {files.map((file, index) => (
                <div key={index} className="bg-gray-200 p-2 rounded-md">
                    {file.type === "IMAGE" && (
                        <img src={file.url} alt={file.name} className="w-32 h-32 object-cover" />
                    )}
                    {file.type === "VIDEO" && (
                        <video src={file.url} controls className="w-32 h-32 object-cover" />
                    )}
                </div>
            ))}
        </div>
        </>
    )
}